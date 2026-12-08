import re,subprocess,sys
src=open('app.html').read()
data=open('data.js').read()+'\n'+''.join(open(f).read()+'\n' for f in ['data2.js','data3.js','data4.js','data5.js','data6.js','data7.js','data8.js','voc34.js','expl.js'])
pics=open('pics.js').read()
assert src.count("/*DATA*/\n/*DATA2*/\n/*PICS*/")==1
full=src.replace("/*DATA*/\n/*DATA2*/\n/*PICS*/",pics+"\n"+data)
def chk(s,name):
    open('/tmp/c.js','w').write('\n'.join(re.findall(r'<script>(.*?)</script>',s,re.S)))
    r=subprocess.run(['node','--check','/tmp/c.js'],capture_output=True,text=True)
    if r.returncode: print(name,r.stderr[:800]); sys.exit(1)
chk(full,'index'); open('index.html','w').write(full)
s=full
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:70],s.count(a)); s=s.replace(a,b)
rep('<title>TOEIC 785+</title>','''<title>TOEIC 785+</title>
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="TOEIC 785">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="theme-color" content="#ffffff">''')
rep("partCards();route();setStat();cloudInit();","partCards();route();setStat();")
s,n=re.subn(r"\(async\(\)=>\{try\{if\(!window\.claude\|\|!window\.claude\.use\)return;const t=await window\.claude\.use\('tts'\).*?\}\)\(\);\n","",s,count=1,flags=re.S); assert n==1
rep("'Progression gardée sur cet appareil. Connexion à ton compte Claude…'","'Progression enregistrée sur cet appareil, même hors ligne. Télécharge une sauvegarde de temps en temps par sécurité.'")
rep(" Pour un rendu vraiment naturel, utilise la version de l\\'app dans Claude avec « Voix de Claude ».","")
rep("""<button class="btn ghost" id="bkOpen">Restaurer un code</button></div>""","""<button class="btn ghost" id="bkOpen">Restaurer un code</button><button class="btn ghost" id="bkFile">Télécharger une sauvegarde</button><label class="btn ghost" style="display:inline-flex;align-items:center;cursor:pointer">Importer un fichier<input type="file" id="bkIn" accept=".json,application/json" hidden></label></div>""")
rep("partCards();route();setStat();","""$('#bkFile').onclick=()=>{try{const b=new Blob([JSON.stringify(S)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='TOEIC785-sauvegarde-'+today()+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);$('#bkMsg').textContent='Sauvegarde créée : garde-la dans Fichiers ou iCloud Drive.'}catch(e){$('#bkMsg').textContent='Téléchargement impossible : utilise le code de secours.'}};
$('#bkIn').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||typeof o!=='object'||!o.st)throw 0;S=Object.assign(def(),o);save();partCards();dash();$('#bkMsg').textContent='Progression restaurée depuis le fichier.'}catch(x){$('#bkMsg').textContent='Fichier invalide.'}};r.readAsText(f);e.target.value=''};
if('serviceWorker' in navigator){addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})})}
partCards();route();setStat();""")
chk(s,'standalone'); open('standalone/index.html','w').write(s)
sw=open('standalone/sw.js').read(); v=int(re.search(r"toeic785-v(\d+)",sw).group(1))
if len(sys.argv)>1 and sys.argv[1]=='bump': open('standalone/sw.js','w').write(sw.replace(f"toeic785-v{v}",f"toeic785-v{v+1}")); v+=1
print('build ok, sw v%d'%v)
