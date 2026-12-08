#!/usr/bin/env python3
"""Génère un MP3 par unité de Listening (P1 à P4) avec Kokoro (voix neuronales libres).

Usage : python3 gen_audio.py SRC_DIR OUT_DIR [--model kokoro-v1.0.onnx --voices voices-v1.0.bin] [--fake] [--only 1-0,3-2]

- SRC_DIR : dossier contenant data.js … data4.js (lu avec node).
- OUT_DIR : dossier audio/ publié (MP3 dans p1/ … p4/ + index.json).
- Seuls les extraits nouveaux ou modifiés sont régénérés (le nom de fichier contient
  une empreinte du texte, des voix et des pauses) ; les fichiers obsolètes sont supprimés.
- --fake remplace Kokoro par des bips (test du pipeline sans modèle).
"""
import argparse, hashlib, json, os, random, re, subprocess, sys
import numpy as np

GEN = 'kokoro-v1.0/1'          # changer pour tout régénérer
GAP_LINE_R = 0.5               # écrit : entre deux lignes
GAP_PARA = 0.9                 # écrit : entre deux paragraphes / documents
VOC_VOICE = 'af_heart'         # prononciation du vocabulaire
SR = 24000
SPEED = 1.0
GAP_LETTER = 1.0               # après « A. », « B. »…
GAP_ANSWER = 2.0               # entre deux réponses
GAP_QUESTION = 1.5             # P2 : entre la question et « A. »
GAP_LINE = 0.45                # P3 : entre deux répliques
GAP_SENT = 0.3                 # P4 : entre deux phrases
LEAD, TAIL = 0.3, 0.6
BITRATE = '64k'

# Voix Kokoro v1.0 retenues (les mieux notées de chaque catégorie)
VOICES = {
    ('en-US', 'W'): ['af_heart', 'af_bella', 'af_sarah', 'af_aoede', 'af_kore'],
    ('en-US', 'M'): ['am_michael', 'am_fenrir', 'am_puck'],
    ('en-GB', 'W'): ['bf_emma', 'bf_isabella', 'bf_alice'],
    ('en-GB', 'M'): ['bm_george', 'bm_fable', 'bm_lewis'],
}
LETTERS = 'ABCD'
# Phonèmes des lettres : « A » seul serait lu comme l'article /ə/.
LETTER_PH = {'A': 'ˈeɪ', 'B': 'bˈiː', 'C': 'sˈiː', 'D': 'dˈiː'}


def load_listening(src):
    js = r"""const fs=require('fs'),d=process.argv[1];
const code=['data.js','data2.js','data3.js','data4.js','data5.js','data6.js','data7.js','data8.js','voc34.js'].filter(f=>fs.existsSync(d+'/'+f)).map(f=>fs.readFileSync(d+'/'+f,'utf8')).join('\n')+'\n;JSON.stringify({P1,P2,P3,P4,P5,P6,P7,VOC})';
process.stdout.write(require('vm').runInNewContext(code,{}));"""
    out = subprocess.run(['node', '-e', js, src], capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def rng_for(uid):
    return random.Random(int(hashlib.sha1(('toeic:' + uid).encode()).hexdigest(), 16))


def accent(r):
    return 'en-US' if r.random() < 0.55 else 'en-GB'


def pick(r, acc, sex, used):
    pool = [v for v in VOICES[(acc, sex)] if v not in used]
    if not pool:  # plus de voix libre pour cet accent : on change d'accent
        acc = 'en-GB' if acc == 'en-US' else 'en-US'
        pool = [v for v in VOICES[(acc, sex)] if v not in used] or VOICES[(acc, sex)]
    v = r.choice(pool)
    used.add(v)
    return v, acc


def sentences(t):
    return [s.strip() for s in re.split(r'(?<=[.!?])\s+(?=[A-Z"“])', t) if s.strip()]


FEM_NAMES = {'anna', 'sofia', 'megan', 'laura', 'priya', 'susan', 'nora', 'elena', 'irene', 'diane', 'rachel',
             'lisa', 'amy', 'jenna', 'sandra', 'emma', 'julia', 'maria', 'sarah', 'kate', 'linda', 'grace', 'olivia'}


ACRO = {'HR', 'ID', 'IT', 'UK', 'US', 'USA', 'TV', 'PC', 'CEO', 'PDF', 'FAQ'}


def speakable(t):
    """Nettoie un texte écrit pour la synthèse (symboles, points de suite, adresses…)."""
    t = re.sub(r'—\[\d\]—', ' ', t)
    t = re.sub(r'([★☆]+)', lambda m: f"{m.group(1).count('★')} out of {len(m.group(1))} stars.", t)
    t = re.sub(r'\.{3,}', ',', t)
    t = re.sub(r'(?<=\d)\s*–\s*(?=\d)', ' to ', t)
    cap = 2 if not re.search(r'[a-z]', t) else 4   # ligne en capitales : on la lit comme du texte
    t = re.sub(r'\b[A-Z]{%d,}\b' % cap, lambda m: m.group(0) if m.group(0) in ACRO else m.group(0).capitalize(), t)
    t = re.sub(r'\s+,', ',', t)
    t = re.sub(r'(?<=\d(?:\.|:)\d\d)\s*[–]\s*', ' to ', t)
    t = re.sub(r'(?<=[ap]\.m\.)\s*[–]\s*', ' to ', t)
    t = t.replace('−', 'minus ').replace('×', 'times').replace('•', '').replace('#', 'number ')
    t = re.sub(r'(\d) x (\d)', r'\1 by \2', t)
    t = re.sub(r'/(month|day|hour|week|year|person|night)\b', r' per \1', t)
    t = re.sub(r'\b([\w.-]+)@([\w-]+)\.(com|org|net)\b', lambda m: f"{m.group(1).replace('.', ' dot ')} at {m.group(2).replace('-', ' ')} dot {m.group(3)}", t)
    t = re.sub(r'\b([\w-]+)\.(com|org|net)\b', lambda m: f"{m.group(1).replace('-', ' dash ')} dot {m.group(2)}", t)
    t = re.sub(r'\s+—\s+|—', ', ', t).replace('–', ', ')
    return re.sub(r'[ \t]+', ' ', t).strip()


def reading_segs(text, R):
    """Segments d'un texte écrit : une voix de narration, une nouvelle voix par DOCUMENT,
    une voix par personne dans les messageries."""
    segs, used, people = [], set(), {}
    def narrator():
        v, a = pick(R, accent(R), R.choice('MW'), used); return v
    cur = narrator()
    for para in re.split(r'\n\s*\n', text.strip()):
        for line in para.split('\n'):
            line = line.strip()
            if not line: continue
            m = re.match(r'^DOCUMENT \d+\s*—', line)
            if m and segs:
                cur = narrator()
            c = re.match(r"^([A-Z][\w.' -]+?) \((\d{1,2}:\d{2}[^)]*)\):\s*(.*)$", line)
            if c:
                who = c.group(1)
                if who not in people:
                    sex = 'W' if who.split()[0].lower() in FEM_NAMES else 'M'
                    people[who], _ = pick(R, accent(R), sex, used)
                v, line = people[who], c.group(3)
            else:
                v = cur
            line = speakable(line)
            if not line: continue
            if line[-1] not in '.!?:,;"”': line += '.'
            for s in sentences(line):
                segs.append((v, s, False, GAP_LINE_R))
        if segs:
            segs[-1] = segs[-1][:3] + (GAP_PARA,)
    return segs


def vocab_words(voc):
    ws = []
    for th, txt in voc.items():
        for x in txt.split(';'):
            k = x.find('=')
            ws.append(x[:k] if k >= 0 else x[:-1])
    return list(dict.fromkeys(ws))


def plan(data):
    """Liste des unités : id, segments [(voix, texte, phonèmes?, pause après)], ordre, accents."""
    units = []
    for i, r in enumerate(data['P1']):
        uid = f'1-{i}'; R = rng_for(uid)
        opts = r[1:5]; order = list(range(len(opts))); R.shuffle(order)
        v, acc = pick(R, accent(R), R.choice('MW'), set())
        segs = []
        for k, o in enumerate(order):
            segs.append((v, LETTERS[k], True, GAP_LETTER))
            segs.append((v, opts[o], False, GAP_ANSWER))
        units.append(dict(id=uid, p=1, segs=segs, o=order, a=[acc]))
    for i, r in enumerate(data['P2']):
        uid = f'2-{i}'; R = rng_for(uid)
        opts = r[1:4]; order = list(range(len(opts))); R.shuffle(order)
        used = set(); s1 = R.choice('MW')
        v1, a1 = pick(R, accent(R), s1, used)
        v2, a2 = pick(R, accent(R), R.choice('MW'), used)
        segs = [(v1, r[0], False, GAP_QUESTION)]
        for k, o in enumerate(order):
            segs.append((v2, LETTERS[k], True, GAP_LETTER))
            segs.append((v2, opts[o], False, GAP_ANSWER))
        units.append(dict(id=uid, p=2, segs=segs, o=order, a=sorted({a1, a2})))
    for i, r in enumerate(data['P3']):
        uid = f'3-{i}'; R = rng_for(uid)
        lines = [(l[0], l[3:].strip()) for l in r['t'].split('|')]
        cast, used, accs = {}, set(), []
        for who, _ in lines:
            if who not in cast:
                sex = 'W' if who == 'W' else 'M'
                cast[who], a = pick(R, accent(R), sex, used); accs.append(a)
        segs = [(cast[w], t, False, GAP_LINE) for w, t in lines]
        units.append(dict(id=uid, p=3, segs=segs, a=sorted(set(accs)), cast=cast))
    for i, r in enumerate(data['P4']):
        uid = f'4-{i}'; R = rng_for(uid)
        v, acc = pick(R, accent(R), R.choice('MW'), set())
        segs = [(v, s, False, GAP_SENT) for s in sentences(r['t'])]
        units.append(dict(id=uid, p=4, segs=segs, a=[acc]))
    for i, r in enumerate(data.get('P5', [])):
        uid = f'5-{i}'; R = rng_for(uid)
        v, acc = pick(R, accent(R), R.choice('MW'), set())
        txt = speakable(r[0].replace('___', r[1]))
        units.append(dict(id=uid, p=5, segs=[(v, s, False, GAP_SENT) for s in sentences(txt)], a=[acc]))
    for i, r in enumerate(data.get('P6', [])):
        uid = f'6-{i}'; R = rng_for(uid)
        txt = re.sub(r'\[(\d)\]', lambda m: r['q'][int(m.group(1)) - 1][0], r['t'])
        segs = reading_segs(txt, R)
        units.append(dict(id=uid, p=6, segs=segs, a=sorted({'en-GB' if s[0][0] == 'b' else 'en-US' for s in segs})))
    for i, r in enumerate(data.get('P7', [])):
        uid = f'7-{i}'; R = rng_for(uid)
        segs = reading_segs(r['t'], R)
        units.append(dict(id=uid, p=7, segs=segs, a=sorted({'en-GB' if s[0][0] == 'b' else 'en-US' for s in segs})))
    for w in vocab_words(data.get('VOC', {})):
        slug = re.sub(r'[^a-z0-9]+', '-', w.lower()).strip('-')[:40] or 'w'
        units.append(dict(id='w:' + w, p='v', segs=[(VOC_VOICE, speakable(w), False, 0)], a=['en-US'], word=w, slug=slug))
    for u in units:
        h = hashlib.sha1(json.dumps([GEN, SPEED, BITRATE, LEAD, TAIL, u['segs']], ensure_ascii=False).encode()).hexdigest()[:10]
        u['f'] = f"v/{u['slug']}-{h[:8]}.mp3" if u['p'] == 'v' else f"p{u['p']}/{u['id']}-{h}.mp3"
    return units


class FakeTTS:
    def __call__(self, text, voice, phon):
        n = int(SR * (0.25 if phon else 0.055 * len(text)))
        f = 180 + (hash(voice) % 200)
        t = np.arange(n) / SR
        return (0.3 * np.sin(2 * np.pi * f * t)).astype(np.float32)


class KokoroTTS:
    def __init__(self, model, voices):
        from kokoro_onnx import Kokoro
        self.k = Kokoro(model, voices)
        try:
            have = set(self.k.get_voices())
            miss = [v for l in VOICES.values() for v in l if v not in have]
            if miss: sys.exit('Voix absentes du fichier voices : ' + ', '.join(miss))
        except AttributeError:
            pass
        self.phon_ok = True

    def __call__(self, text, voice, phon):
        lang = 'en-gb' if voice.startswith('b') else 'en-us'
        if phon and self.phon_ok:
            try:
                s, sr = self.k.create(LETTER_PH[text], voice=voice, speed=SPEED, lang=lang, is_phonemes=True)
                assert sr == SR
                return np.asarray(s, dtype=np.float32)
            except TypeError:
                self.phon_ok = False
                print('! is_phonemes non pris en charge : lettres lues comme texte', file=sys.stderr)
        if phon:
            text = {'A': 'Eh.', 'B': 'B.', 'C': 'C.', 'D': 'D.'}[text]
        s, sr = self.k.create(text, voice=voice, speed=SPEED, lang=lang)
        assert sr == SR
        return np.asarray(s, dtype=np.float32)


def trim(x, pad=0.04):
    if not len(x): return x
    a = np.abs(x); th = max(1e-4, 0.02 * float(a.max()))
    idx = np.nonzero(a > th)[0]
    if not len(idx): return x[:0]
    p = int(pad * SR)
    return x[max(0, idx[0] - p): idx[-1] + p]


def render(u, tts):
    sil = lambda s: np.zeros(int(round(s * SR)), dtype=np.float32)
    parts = [sil(LEAD)]
    for j, (v, t, phon, gap) in enumerate(u['segs']):
        clip = trim(tts(t, v, phon))
        if phon and len(clip) < 0.12 * SR:
            raise RuntimeError(f"{u['id']} : lettre {t} trop courte ({len(clip)/SR:.2f} s)")
        parts.append(clip)
        parts.append(sil(gap if j < len(u['segs']) - 1 else TAIL))
    y = np.concatenate(parts)
    peak = float(np.abs(y).max()) or 1.0
    return (y * min(1.0, 0.89 / peak)).astype(np.float32)


def encode(y, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + '.tmp.mp3'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', 'pipe:0',
                    '-c:a', 'libmp3lame', '-b:a', BITRATE, tmp], input=y.tobytes(), check=True)
    os.replace(tmp, path)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('out')
    ap.add_argument('--model', default='kokoro-v1.0.onnx'); ap.add_argument('--voices', default='voices-v1.0.bin')
    ap.add_argument('--fake', action='store_true'); ap.add_argument('--only', default='')
    a = ap.parse_args()
    units = plan(load_listening(a.src))
    only = set(filter(None, a.only.split(',')))
    tts = None
    made = 0
    for n, u in enumerate(units, 1):
        path = os.path.join(a.out, u['f'])
        if os.path.exists(path) or (only and u['id'] not in only):
            continue
        tts = tts or (FakeTTS() if a.fake else KokoroTTS(a.model, a.voices))
        y = render(u, tts)
        encode(y, path); made += 1
        u['_s'] = len(y) / SR
        print(f"[{n}/{len(units)}] {u['f']} {len(y)/SR:.1f} s", flush=True)
    keep = {u['f'] for u in units}
    for d in ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'v']:
        dd = os.path.join(a.out, d)
        for f in (os.listdir(dd) if os.path.isdir(dd) else []):
            if f'{d}/{f}' not in keep:
                os.remove(os.path.join(dd, f)); print('supprimé', d, f)
    man = {'gen': GEN, 'u': {}, 'w': {}}
    for u in units:
        if not os.path.exists(os.path.join(a.out, u['f'])): continue
        if u['p'] == 'v':
            man['w'][u['word']] = u['f']; continue
        e = {'f': u['f'], 'a': u['a']}
        if 'o' in u: e['o'] = u['o']
        man['u'][u['id']] = e
    with open(os.path.join(a.out, 'index.json'), 'w') as fh:
        json.dump(man, fh, ensure_ascii=False, separators=(',', ':'))
    print(f'{made} extrait(s) généré(s) ; index.json : {len(man["u"])} unités, {len(man["w"])} mots')


if __name__ == '__main__':
    main()
