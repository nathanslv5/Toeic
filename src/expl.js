// ===== EXPLICATIONS DÉTAILLÉES =====
// EX['partie-index'] = une entrée par question : [pourquoi c'est juste, pourquoi l'option 2 est fausse, option 3, option 4]
// (options dans l'ordre des données : la 1re est la bonne réponse)
const EX={};
const ex1=(i,a)=>{EX['1-'+i]=[a]};

// ---------- PARTIE 1 ----------
ex1(0,["« Elle tient des documents » : c'est exactement ce que montre la photo (une pile de feuilles dans les mains).","Piège classique : la machine est bien sur la photo, mais personne ne la répare.","Elle ne met pas de papier dans un tiroir : mot « paper » attendu, mais action fausse.","Elle est immobile devant la photocopieuse, elle ne sort pas du bureau."]);
ex1(1,["« Des véhicules sont garés le long de la rue » : description de l'état visible. « vehicles » = synonyme de « cars », typique du TOEIC.","« are being planted » = action en cours ; or personne n'est visible. Sans personne, une forme « being + participe » est presque toujours fausse.","Aucun conducteur n'est visible.","La photo ne montre personne : « crowded with people » est faux."]);
ex1(2,["Se serrer la main = se saluer (« greeting each other ») : la bonne réponse reformule le geste.","Les ordinateurs sont ouverts, pas en train d'être fermés.","Ils n'arrangent pas de chaises.","Il n'y a ni tableau ni personne qui écrit."]);
ex1(3,["« have been stacked » (passif du present perfect) = résultat d'une action déjà faite : les chaises sont empilées. Idéal quand personne n'est présent.","La cantine est vide : personne ne mange.","Aucun employé ne passe la serpillière.","« are being carried » = action en cours, impossible sans personne."]);
ex1(4,["« Il peint un mur » : la façade est un mur extérieur.","Il est SUR l'échelle, il n'en descend pas.","Il peint, il ne lave pas de fenêtre.","Piège du mot vu : l'échelle existe, mais elle est debout, pas « couchée par terre »."]);
ex1(5,["« docked at a pier » = amarrés à un quai : c'est ce que montre la photo.","Les bateaux sont à quai, pas en pleine mer.","Personne ne nage.","« is being repaired » = action en cours ; aucune réparation visible."]);
ex1(6,["« Elle tape sur un clavier » : action visible.","Elle ne branche aucun câble.","Elle regarde l'écran, elle ne l'éteint pas.","Elle ne règle pas sa chaise."]);
ex1(7,["« reach for » = tendre le bras pour attraper : c'est le geste de la cliente. « item » = article (mot très fréquent au TOEIC).","Elle n'est pas à la caisse.","Les rayons sont pleins, pas vides.","Aucun camion déchargé."]);
ex1(8,["« address an audience » = s'adresser à un public. Le verbe « address » piège souvent : ici il ne s'agit pas d'une adresse postale.","Le public est assis, pas en file d'attente.","Les sièges sont déjà installés et occupés.","La salle est pleine, pas vide."]);
ex1(9,["« has been left against a post » = a été laissé contre un poteau (état). « post » = synonyme de lampadaire.","Personne ne roule : il n'y a personne.","« is being installed » = action en cours, impossible sans personne.","Aucune réparation en cours."]);
ex1(10,["« review a plan » = examiner un plan : ils regardent un plan.","Ils portent leurs casques, ils ne les enlèvent pas.","Ils ne coulent pas de béton.","Ils ne chargent pas de camion."]);
ex1(11,["« The table has been set » = la table est dressée (« set the table »). Present perfect passif = état, parfait sans personne.","Aucun serveur visible.","« are being washed » : personne n'est là pour laver.","« is being opened » : action en cours, impossible sans personne."]);
ex1(12,["« water the plants » = arroser les plantes.","Planter n'est pas arroser : mot attendu (« plants/flowers »), action fausse.","Elle ne balaie pas.","Elle n'accroche pas de tableau."]);
ex1(13,["« luggage » (indénombrable) sur un tapis roulant (« conveyor belt ») : c'est la photo.","Ils attendent leurs bagages, ils n'embarquent pas.","Aucune valise n'est ouverte.","Ils ne sont pas au comptoir d'enregistrement."]);
ex1(14,["« push a cart » = pousser un chariot.","Il ne soulève pas de carton vers une étagère.","Il ne balaie pas.","Il pousse un chariot à la main, il ne conduit pas de chariot élévateur (« forklift »)."]);
ex1(15,["Elles regardent un document ensemble : description directe.","Elles ne se serrent pas la main.","Elles ne mettent pas leurs manteaux.","Personne ne répond au téléphone."]);
ex1(16,["« board a bus » = monter dans un bus.","Le bus n'est pas lavé.","Ils montent (pas descendent) dans un bus (pas un train) : double erreur.","Le chauffeur n'est pas dehors à vérifier des billets."]);
ex1(17,["« have been arranged » = ont été rangés (état) : parfait quand personne n'est présent.","Personne ne lit.","Les livres sont sur les étagères, pas empilés par terre.","« are being assembled » : action en cours, impossible sans personne."]);
ex1(18,["« chop vegetables » = couper des légumes.","Il ne fait pas la vaisselle.","Il ne goûte pas de soupe.","Les légumes sont déjà là ; personne ne les livre."]);
ex1(19,["« talk on the phone » = parler au téléphone.","Il n'ouvre pas de porte.","Il marche, il n'est pas assis.","Il n'accroche pas de manteau."]);
ex1(20,["« have been set up » = ont été installés (état), parasols ouverts sur la plage.","Personne ne nage.","« are being folded » : action en cours, impossible sans personne ; et ils sont ouverts.","La plage est vide."]);
ex1(21,["« try on » = essayer un vêtement.","Elle ne plie pas de vêtements.","Elle n'est pas à la caisse.","Le miroir est là, mais elle ne le nettoie pas (piège du mot vu)."]);
ex1(22,["« spread out » = étalés, éparpillés.","L'ordinateur est fermé et personne ne l'ouvre.","Personne ne range (« file ») les papiers.","Le bureau n'est pas déplacé."]);
ex1(23,["« walk across a bridge » = traverser un pont à pied (la passerelle).","Ils ne nagent pas : la rivière est là, mais l'action est fausse.","Ils ne pêchent pas.","Ils ne rament pas."]);
ex1(24,["« pour a beverage » = verser une boisson : « beverage » est le mot générique typique du TOEIC pour café, thé, etc.","Elle ne lave pas de tasses.","Elle sert, elle ne boit pas.","Elle ne nettoie pas le comptoir."]);
ex1(25,["« unload a truck » = décharger un camion.","Ils ne réparent pas le camion.","Le camion n'est pas en train d'être garé.","Les caisses ne sont pas peintes."]);
ex1(26,["« line a path » = border une allée (verbe « line »). Description d'un état.","Les bancs sont vides.","Aucune réparation en cours (personne).","L'allée n'est pas en train d'être goudronnée."]);
ex1(27,["« read a newspaper » = lire un journal.","Il lit, il n'achète pas : mot attendu « newspaper », action fausse.","Il ne nettoie pas ses lunettes.","Il n'écrit pas."]);
ex1(28,["« hand something to someone » = tendre quelque chose à quelqu'un. « clerk » = vendeur/employé.","Le client ne choisit pas de sac.","La vendeuse ne remplit pas de rayons (« stock shelves »).","Les sacs ne sont pas empilés par terre."]);
ex1(29,["« parked in a row » = garés en rangée.","Personne ne roule.","Aucune réparation en cours.","Aucun chargement sur un camion."]);
ex1(30,["« write on a whiteboard » = écrire sur un tableau blanc.","Elle écrit, elle n'efface pas (« erase ») : action contraire.","Les collègues sont assis.","Elle ne distribue pas de documents (« hand out »)."]);
ex1(31,["« connect some cables » = brancher des câbles.","Il est à genoux, pas sur une échelle.","Les câbles sont branchés, pas jetés.","Rien n'est sorti de la pièce."]);
ex1(32,["« mow the lawn » = tondre la pelouse.","Il ne plante pas d'arbre.","L'herbe est tondue, pas arrosée (« watered »).","Personne ne ratisse de feuilles (« rake »)."]);
ex1(33,["« wait to cross a street » = attendre pour traverser.","Personne ne monte dans un taxi.","La rue n'est pas refaite.","Aucun policier ne fait la circulation."]);

// ---------- PARTIE 2 ----------
const ex2=(i,a,b,c)=>{EX['2-'+i]=[[a,b,c]]};
const SON='Piège du son proche : ',REP='Piège du mot répété : ',WH='Question en Wh- : ';
ex2(0,"Where = où → la réponse donne un lieu (« à deux rues d'ici »).",REP+"« post office » appelle « sent » (envoyer), mais ça ne dit pas où est la poste.",WH+"« Where » demande un lieu, pas une heure.");
ex2(1,"When = quand → « juste après le déjeuner » est un moment.","Réponse de lieu (Where), pas de moment.","Réponse de personne (Who), pas de moment.");
ex2(2,"Who = qui → un nom de personne : « Ms. Patel s'en occupe ».","Répond à « When is it due? », pas à « Who ».","Répond à « How long is it? ».");
ex2(3,"Why = pourquoi → une cause : « un problème à la douane ».","Répond à « How was it sent? » (moyen), pas à « Why ».",WH+"on ne répond jamais Yes/No à une question en Why. « shipped » reprend « shipment ».");
ex2(4,"Question à choix (« coffee OR tea ») → on choisit une option : « Du thé, volontiers ».","Yes/No ne répond pas à un choix entre deux éléments.","Répond à « Where? ».");
ex2(5,"Question négative (« Tu n'as pas encore fini ? ») → « Presque » répond sur l'avancement.",SON+"« present » (cadeau) vs « presentation ».","Répond à « Where? ».");
ex2(6,"How often = à quelle fréquence → « environ deux fois par an ».",REP+"« office » répété, mais ça décrit le bureau.","Répond à « How do you get there? » (moyen de transport).");
ex2(7,"Demande polie (Could you…?) → acceptation + action : « Bien sûr, je vous l'envoie ».",REP+"« updated » répété sans répondre à la demande.",REP+"« schedule » répété ; ne dit pas s'il va l'envoyer.");
ex2(8,"Phrase affirmative (un problème) → on réagit par une solution : « J'appelle le technicien ».",SON+"« third » repris dans « Third in line » (3e de la file).",SON+"« order » (out of order = en panne) vs « ordered » (commandé).");
ex2(9,"Which hotel = quel hôtel → on désigne l'hôtel : « celui près du centre de congrès ».","Répond à « How long? » (durée).",WH+"pas de Yes/No ; « stay » répète « staying ».");
ex2(10,"Question négative (« M. Kim n'a-t-il pas déjà approuvé… ? ») → « Il l'examine encore » = non, sans dire « no ».",SON+"« contractor » (entrepreneur) vs « contract ».",REP+"« approve of » = être d'accord avec, sens différent.");
ex2(11,"How much = combien (prix) → « gratuit pour les employés ».","Répond à « How long? ».",SON+"« Of course » imite « course ».");
ex2(12,"Suggestion négative (« Ne devrions-nous pas embaucher… ? ») → « Bonne idée ».",SON+"« Higher » (plus élevé) imite « hire ».",REP+"« staff » répété dans « staff room ».");
ex2(13,"Why don't we…? = suggestion (pas une vraie question de cause) → on accepte : « Oui, arrêtons-nous dix minutes ».","Piège : « Because » répond à un vrai Why ; ici c'est une proposition. « broke » imite « break ».",REP+"« take » répété.");
ex2(14,"Question fermée → « Non, elle est réservée jusqu'à 17 h » : Non + justification.",REP+"« conference » répété sans répondre.",SON+"« able » imite « available ».");
ex2(15,"Who = qui → « l'entreprise de livraison, je pense ».",SON+"« left » = parti/laissé vs « left » = gauche.",WH+"pas de Yes/No avec Who.");
ex2(16,"When → « dans le courant de la semaine prochaine ».","Répond à « How much? ».","Répond à « Where? ».");
ex2(17,"Question indirecte (« Sais-tu où… ») → on donne le lieu : « dans le dossier partagé ».",REP+"« Sales » répété, sans indiquer où.",SON+"« figure out » (comprendre) vs « figures » (chiffres).");
ex2(18,"Proposition → objection polie : « J'ai un rendez-vous client à ce moment-là » (= pas demain matin).",SON+"« proposed » reprend « proposal ».",SON+"« review » répété au sens de « critique ».");
ex2(19,"What did you think of…? = ton avis → « Elle semble très organisée ».","Répond à « When? ».","« I think so too » répond à une opinion déjà exprimée, pas à une demande d'avis.");
ex2(20,"Has…signed? → « Pas encore, elle n'est pas en ville ».",SON+"« sign » (panneau) vs « signed » (signé).",SON+"« agree » imite « agreement ».");
ex2(21,"How do I get to…? = comment y aller → un moyen : « Prends le train express ».","Répond à « When? ».","Décrit l'aéroport sans dire comment y aller.");
ex2(22,"Question tag (« …, n'est-ce pas ? ») → « Oui, je pars mardi ».",SON+"« fair » (juste, correct) vs « trade fair » (salon).",REP+"« trade » répété.");
ex2(23,"Where should I put…? → un lieu : « Sur mon bureau, ça ira ».",SON+"« filed » (classés) imite « files ».","Répond à « When? ».");
ex2(24,"Why → cause : « C'est un jour férié ».",SON+"« Close to » (près de) vs « closed » (fermé).",SON+"« store » verbe (stocker) vs « store » nom (magasin).");
ex2(25,"Would you mind…? = Ça vous dérange de… ? → « Not at all » = pas du tout, donc OUI j'ouvre. Piège de logique classique.",REP+"« window » répété.",SON+"« mind » répété avec un autre sens.");
ex2(26,"Which applicant → on désigne la personne : « celui qui a de l'expérience en vente ».",SON+"« applications » (nombre de candidatures) ne désigne personne.",SON+"« apply » imite « applicant ».");
ex2(27,"Information (échéance vendredi) → réaction logique : « Alors je ferais mieux de commencer aujourd'hui ».",SON+"« quarterly » = trimestriel ; « quatre fois par an » ne réagit pas.",REP+"« report » répété.");
ex2(28,"Can I pay by…? → « Désolé, nous n'acceptons que les espèces » = non poli.",SON+"« on credit » (à crédit) répète « credit ».",SON+"« card » répété dans « greeting card » (carte de vœux).");
ex2(29,"How long = combien de temps → « environ trois semaines ».",SON+"« long » répété au sens de longueur.","Répond à « What will be renovated? ».");
ex2(30,"Who should I contact…? → « Quelqu'un du service financier ».","Répond à « How much? ».",REP+"« contact » répété.");
ex2(31,"Question négative → « Elle a été repoussée à juin » corrige l'information.",SON+"« branch » = agence vs branche d'arbre.","Contradictoire : la question parle d'une ouverture future en mai.");
ex2(32,"Choix train/voiture → réponse indirecte : « Ma voiture est au garage » (donc le train).",REP+"« conference » répété.",SON+"« driver » imite « driving ».");
ex2(33,"What time → réponse indirecte typique : « Je vais vérifier sur leur site ».","Répond à « Where? ».",SON+"« Close » verbe (fermer) au lieu de l'heure.");
ex2(34,"Problème (badge perdu) → suggestion : « Tu as regardé à l'accueil ? ».",SON+"« secure » imite « security ».",SON+"« found » s'oppose à « can't find » mais n'aide pas.");
ex2(35,"Choix (moi ou toi) → « Je m'en occupe, merci ».",SON+"« print » répété au sens de caractères.",SON+"« contractor » imite « contract », et Yes/No ne répond pas à un choix.");
ex2(36,"Where → « Dans le tiroir du haut ».","Répond à « Did he sign it? ».",WH+"pas de Yes/No avec Where.");
ex2(37,"When → « Lundi prochain, je crois ».","Répond à « Where will she work? ».","Donne une opinion, pas une date.");
ex2(38,"Who → « M. Allen, du marketing ».","Avis sur une présentation passée, pas une personne.","Répond à « Where? ».");
ex2(39,"Why hasn't…? → cause du retard : « J'attends encore les chiffres définitifs ».","Répond à « How should I send it? ».",REP+"« report » répété.");
ex2(40,"How many → un nombre : « une trentaine d'inscrits ».","Répond à « When? ».",SON+"« Many times » répète « many » au sens de fréquence.");
ex2(41,"Choix → « Côté couloir, s'il vous plaît ».","Yes/No ne répond pas à un choix.",REP+"« window » répété.");
ex2(42,"Question négative → « Oui, il devrait arriver demain ».",SON+"« order » = ordre, pas commande.","Décrit la couleur du toner, hors sujet.");
ex2(43,"Demande d'aide → « Bien sûr, c'est très simple ».",SON+"« scan the area » = balayer du regard.",SON+"« shown » répète « show ».");
ex2(44,"Information → conséquence logique : « Il faudra prendre l'escalier ».",SON+"« serve » imite « service ».","Un étage ne réagit pas à la panne.");
ex2(45,"Which department → « Le service relations clients ».",WH+"pas de Yes/No ; « complained » répète « complaints ».",SON+"« complaint form » répète le mot.");
ex2(46,"Are you going…? → « Je ne le manquerais pour rien au monde » = oui, avec force.","Au passé, comme si le dîner avait déjà eu lieu.",REP+"« team » répété (sport).");
ex2(47,"What's the budget → « On ne l'a pas encore fixé » : réponse « je ne sais pas encore », très fréquente.",REP+"« project » répété.",REP+"« new » répété.");
ex2(48,"How was your trip? → avis : « Très productif, merci ».","Répond à « How did you travel? ».","Répond à « When? ».");
ex2(49,"Has anyone seen…? → « Il y en a un près de l'entrée ».","Parle de la pluie, pas du parapluie perdu.",SON+"« saw » au sens de voir un film.");
ex2(50,"Why don't you ask…? = suggestion → refus justifié : « Elle est en vacances cette semaine ».","« Because » ne répond pas à une suggestion.",SON+"« asked » répété.");
ex2(51,"When → « D'ici la fin du mois ».","Répond à « What is being renovated? ».",SON+"« finished first » = arrivés premiers.");
ex2(52,"Should I…? → « Oui, une pour dix personnes ».","Parle d'une réunion passée.",SON+"« book » nom (livre) vs verbe (réserver).");
ex2(53,"Where → « Il y a un distributeur là-bas ».","Répond à « When does it leave? ».","Répond à « How much? ».");
ex2(54,"Constat positif → explication : « La nouvelle campagne fonctionne ».",SON+"« figure out » vs « figures ».","Répond à « How often? ».");
ex2(55,"Offre → « Ce serait très utile » = accepter.","Parle du train, ne répond pas à l'offre.",SON+"« rode » (passé de ride) imite « ride ».");
ex2(56,"Who will replace…? → « Ils ne l'ont pas encore annoncé ».","Répond à « When? ».",SON+"« tired » imite « retires ».");
ex2(57,"How long have you…? → durée : « Presque cinq ans ».",SON+"« long » au sens de longueur.","Répond à « How hard? ».");
ex2(58,"Question négative → « Elle a rouvert hier » corrige l'information.",SON+"« close » répété.","Répond à « What do they sell? ».");
ex2(59,"Demande d'aide → « Bien sûr, où vont-ils ? » (accord + question de suivi).","Décrit les cartons au lieu de répondre.",SON+"« carried » répète « carry ».");
ex2(60,"What time → « Elle a été déplacée à 15 h ».",WH+"pas de Yes/No ; « called » répète « call ».",SON+"« long distance » associé à Berlin, mais pas une heure.");
ex2(61,"Why → cause : « Il y a un marathon en centre-ville ».","Répond à « How? ».",REP+"« traffic » répété.");
ex2(62,"Annonce d'un projet → encouragement : « Tu serais parfait pour ce poste ».",SON+"« position » = emplacement.",SON+"« apply paint » = appliquer de la peinture.");
ex2(63,"Offre (Would you like me to…?) → « Oui, vingt, s'il vous plaît ».",REP+"« agenda » répété (à l'ordre du jour).",SON+"« like » répété hors sujet.");
ex2(64,"Where → réponse indirecte : « Regarde l'e-mail des RH ».","Répond à « When? ».",SON+"« held up » = retardé.");
ex2(65,"Did you get my message? → « Oui, je serai là pour la réceptionner ».","Commente le message au lieu d'y répondre.",SON+"« Delivered » répète « delivery ».");
ex2(66,"How about…? = proposition → « Jeudi me convient ».",REP+"« lunch » répété.",SON+"« About » répété ; répond à « How long? ».");
ex2(67,"Which color → « Ce que le client préfère » (réponse indirecte).","Répond à « How many? ».",WH+"pas de Yes/No.");
ex2(68,"Problème → solution : « J'en prends à la réserve ».",SON+"« printed » répète « printer ».",SON+"« newspaper » contient « paper ».");
ex2(69,"Question négative (« Tu n'es pas censé être en vacances ? ») → explication : « Je suis venu finir un rapport ».",REP+"« vacation » répété.",REP+"« vacation » répété.");
ex2(70,"When → « Mercredi, dans la journée ».",SON+"« expected » répète « expect ».",SON+"« ship » imite « shipment » et répond à « How? ».");
ex2(71,"Who → « Le directeur financier ».","Répond à « How much? ».","Répond à « Where? ».");
ex2(72,"How do you like…? = ton avis → « Il est bien plus grand que l'ancien ».",WH+"pas de Yes/No.",SON+"« like » au sens de vouloir.");
ex2(73,"Is it going to rain? → « La météo dit que oui ».",SON+"« train » imite « rain ».",REP+"« afternoon » répété.");
ex2(74,"Tâche à faire → engagement : « Je t'envoie mes suggestions dans une heure ».",SON+"« final » imite « finalize ».",SON+"« list price » = prix catalogue.");
ex2(75,"Why → « Le directeur devait prendre un avion ».","Répond à « When? ».",REP+"« early » répété.");
ex2(76,"Demande → « Bien sûr, je la surveille ».",SON+"« Leave » répété.",REP+"« bag » répété.");
ex2(77,"Where → « Il y a un café au rez-de-chaussée ».","Répond à « How do you take it? ».",SON+"« close » = proche dans le temps.");
ex2(78,"Do you know who…? → le nom : « Bella's Kitchen, je crois ».","Le « Yes » semble répondre, mais la question porte sur QUI.",REP+"« event » répété.");
ex2(79,"What did she say? → contenu : « Elle veut quelques modifications ».","Répond à « When? ».",SON+"« proposed » répète « proposal ».");
ex2(80,"Has it been approved? → « Le conseil vote demain » = pas encore.",SON+"« approve of » répété.",REP+"« budget » répété.");
ex2(81,"Choix → « La vidéo est plus simple pour moi ».","Yes/No ne répond pas à un choix.",SON+"« personal » imite « in person ».");
ex2(82,"Why → « Il a déménagé au troisième étage ».",SON+"« employee » imite « empty ».",REP+"« empty » répété.");
ex2(83,"Offre d'aide → « Merci, je n'y manquerai pas ».",REP+"« else » répété.",REP+"« need » répété au passé.");
ex2(84,"How soon = dans combien de temps → « jeudi au plus tard ».","Répond à « How many languages? ».",REP+"« soon » répété.");
ex2(85,"Haven't we met before? → « Oui, au salon de Lyon ».",SON+"« meeting room » imite « met ».",SON+"« Before » répété.");
ex2(86,"Who's responsible…? → « C'est d'habitude le travail de Tom ».",WH+"pas de Yes/No ; « responsible » répété.",REP+"« supplies » répété.");
ex2(87,"Annonce → réaction : « J'ai hâte » (look forward to).",SON+"« market » imite « marketing ».",SON+"« present » (cadeau) imite « presenting ».");
ex2(88,"Where → proposition de lieu : « Et si on allait à Riverside Park ? ».","Répond à « When? ».",REP+"« picnic » répété.");
ex2(89,"Did you remember to…? → « Oh, j'y vais tout de suite » = j'ai oublié.",REP+"« room » répété.",SON+"« remember » répété.");
ex2(90,"What's the password? → « Il est imprimé sur la carte près de la porte ».",REP+"« guest » répété.",WH+"pas de Yes/No.");
ex2(91,"When should I submit…? → « Dans les trente jours suivant ton voyage ».","Répond à « How did you travel? ».",SON+"« expensive » imite « expenses ».");
ex2(92,"Would you mind if I…? → « No, go ahead » = non, ça ne me dérange pas, vas-y.",SON+"« closed » répété avec un autre sens.",SON+"« floor » imite « door ».");
ex2(93,"Why → « Le projecteur rend mieux dans le noir ».",SON+"« left » imite « lights off ».",SON+"« light » répété.");
ex2(94,"Choix → réponse indirecte : « Ce n'est qu'à dix minutes à pied » (donc à pied).",REP+"« taxi » répété.","« Yes, we shall » ne répond pas à un choix.");
ex2(95,"How often → « Une fois par mois ».","Avis sur le contenu.","Répond à « Since when? ».");
ex2(96,"Information → confirmation : « Oui, ça a été annoncé hier ».",SON+"« hear » répété.",REP+"« office » répété.");
ex2(97,"Who has the key? → « Demande à la réceptionniste ».",REP+"« cabinet » répété.",WH+"pas de Yes/No ; « key » répété.");
ex2(98,"Is this seat taken? → « Non, asseyez-vous » (la place est libre).",SON+"« took » répète « taken ».",REP+"« seat » répété.");
ex2(99,"Can we postpone…? → « Mon agenda est plutôt libre à ce moment-là » = oui, indirectement.",SON+"« met » imite « meeting ».",SON+"« post » imite « postpone ».");
ex2(100,"Who → « Sandra, des Ressources humaines ».",SON+"« train » = train vs « train » = former.","Répond à « How many? ».");
ex2(101,"Where → « Sur le disque partagé ».","Répond à « How often? » (quarterly = trimestriel).",REP+"« report » répété.");
ex2(102,"Why → « À cause de la tempête de neige ».","Répond à « Where? ».",REP+"univers de l'avion, hors sujet.");
ex2(103,"How long → « Environ trois semaines ».",SON+"« long » au sens de longueur.","Répond à « What? ».");
ex2(104,"Choix → « L'e-mail, ça ira ».","Yes/No ne répond pas à un choix.",REP+"« print » répété.");
ex2(105,"Question négative → « Elle n'est pas encore arrivée » (donc oui, commandée).",SON+"« newspaper » contient « paper ».",SON+"« orders » répété.");
ex2(106,"Information → réaction : « Je vais vérifier mon agenda ».",REP+"« Friday » répété au passé.","Répond à « Where? ».");
ex2(107,"When → « Pas avant le mois prochain ».","Répond à « Where? ».",REP+"« open » répété.");
ex2(108,"Offre → « Ce serait très utile ».",SON+"« view » imite « review ».","Décrit la présentation au lieu d'accepter.");
ex2(109,"Which supplier → « Celui de Denver ».",REP+"« Prices » répété.",WH+"pas de Yes/No ; « offered » répété.");
ex2(110,"Question négative → « L'avocat les lit encore » = non, pas encore.",SON+"« sign » (panneau) vs « signed ».",SON+"« contracted » (attraper une maladie) vs « contracts ».");
ex2(111,"How do I get to…? → « Prends le bus numéro douze ».","Répond à « How many? ».",SON+"« get » répété.");
ex2(112,"Demande → « Bien sûr, je le fais tout de suite ».",REP+"« budget » répété.",SON+"« sent » répète « send ».");
ex2(113,"Is it open on weekends? → « Seulement le samedi ».",REP+"« garage » répété.",SON+"« park » imite « parking ».");
ex2(114,"Why don't we…? = suggestion → « C'est une bonne idée ».",SON+"« Higher » imite « hire ».",SON+"« hired » répète « hire ».");
ex2(115,"What time → « Vers dix heures du matin ».","Répond à « How? ».",REP+"« shipment » répété.");
ex2(116,"Who → « Les déménageurs, je crois ».",SON+"« left » (gauche) vs « left » (laissé).",REP+"« boxes » répété.");
ex2(117,"Question tag → « Oui, sur deux projets ».",SON+"« works » répète « worked ».",SON+"« Before » répété.");
ex2(118,"Where → « En salle de conférence B ».","Répond à « When? ».","Répond à « Who? ».");
ex2(119,"Can I pay by credit card? → « Désolé, nous n'acceptons que les espèces ».",REP+"« credit » répété.","Répond à « How much? ».");

// ---------- PARTIE 3 ----------
const ex3=(i,...q)=>{EX['3-'+i]=q};
const NM='Jamais mentionné dans la conversation.',VU='Mot entendu dans la conversation mais dans un autre sens : ';
ex3(0,["Elle le dit dès la 1re phrase : « I'm placing the order for office supplies this afternoon ».","« printer » est entendu, mais personne ne répare d'imprimante.",VU+"« video calls » concerne l'usage des casques.","Piège : rien sur un recrutement."],
["« You'll need your manager to approve that purchase first » : achat soumis à approbation.",NM,"Les casques ne sont pas cassés : ils en veulent de nouveaux.","Au contraire, ils sont « more expensive »."],
["« send you her approval by email before noon ».","Le papier sera commandé par la femme, pas acheté par lui.","Il ira voir Ms. Garcia, pas un fournisseur.",NM]);
ex3(1,["« I'd like to book a table » : book = réserver.",NM,NM,NM],
["« We'll take six o'clock » : il choisit 18 h.","Piège : 19 h était l'heure demandée, mais c'est complet (« fully booked at seven »).","Piège : 20 h 30 est proposé puis refusé (« a bit late »).",NM],
["« There's a minimum charge of three hundred dollars » = consommation minimum.",NM,"Le groupe fait 8 personnes et la salle convient.",NM]);
ex3(2,["« the ten fifteen train to Boston is delayed. Do you know why? »",NM,NM,NM],
["« I have a job interview at one o'clock. Will I still make it? »",NM+" C'est un train, pas un avion.",NM,NM],
["« the express bus leaves… at ten thirty, and your train ticket is valid on it ».","Inutile : son billet de train est valable dans le bus.",NM,NM]);
ex3(3,["« the latest sales numbers for our new water bottle » = ventes d'un nouveau produit.",NM,NM,NM],
["« The packaging is too plain » (trop simple) et « shoppers just don't notice it » = pas accrocheur (eye-catching).","Le prix n'est jamais évoqué.","Rien n'indique un défaut.","Au contraire : « Online sales are strong »."],
["« I'll set up a meeting with them on Thursday » : set up a meeting = organiser une réunion.","Le prix n'est pas discuté.",NM,NM]);
ex3(4,["« this is Mei from accounting » : elle travaille à la comptabilité.","Piège : l'homme parle d'ordinateurs, mais c'est un collègue interne.","C'est l'homme qui est à l'informatique, pas elle.",NM],
["« it's due for replacement anyway » = il doit être remplacé de toute façon.","Il évoque un problème de mémoire, pas de logiciel.","5 ans : plus sous garantie.",NM],
["« save everything to the shared drive » = sauvegarder (back up) ses fichiers.",NM,NM,"Rien sur un redémarrage."]);
ex3(5,["« We'd love for you to give the keynote speech » : il invite une intervenante.","Piège : l'hôtel est le lieu de la conférence, il ne réserve pas de chambre.",NM,"L'atelier à Chicago est à elle ; il ne le reporte pas."],
["Elle a un autre engagement cette semaine-là, donc elle n'est pas disponible. Il répond d'ailleurs « That's a shame ».","Aucune question d'argent.","Elle ne dit pas préférer Chicago.","Elle n'a rien accepté : elle répondra vendredi."],
["« I'll let you know by Friday » = donner sa réponse.","La vidéo n'est qu'une possibilité, pas décidée.","Elle va à Chicago pour un atelier, pas à cause de ce délai.",NM]);
ex3(6,["« the movers are coming on Monday to take our furniture to the new office ».",NM,"Le site sera mis à jour AUJOURD'HUI, ce n'est pas un lancement.",NM],
["« I was going to update the website today ».",NM,"Elle enverra un e-mail aux clients demain, pas de rendez-vous.","Les déménageurs sont déjà prévus."],
["« Could you also order new business cards? »","Les meubles sont déménagés, pas commandés.",NM,"« right after lunch » = quand elle le fera, pas ce qu'elle commande."]);
ex3(7,["« I'm checking out of room five twelve » + « room service » : vocabulaire d'hôtel.","Piège : l'aéroport est sa prochaine destination.","« room service » n'est pas un restaurant.","« bill » = la note (facture), pas une banque."],
["« There's a charge for room service on Tuesday, but I didn't order anything ».",NM,NM,"Il doit être à l'aéroport à midi, rien sur un retard."],
["« Could you also call a taxi for me? »",NM,"La nouvelle somme lui est donnée oralement.",NM]);
ex3(8,["« the client wants to add a rooftop garden » (jardin sur le toit).","Le délai est la CONSÉQUENCE possible, pas la demande du client.",NM,NM],
["« Will that affect the deadline? We promised the plans by the end of the month ».","Aiko est une collègue à emprunter, pas une embauche.",NM,NM],
["« I'll ask her manager if she can join you » = parler à un responsable.",NM,"C'est Paul qui recalcule les plans.",NM]);
ex3(9,["« the left side stopped working » : produit défectueux (faulty) à échanger.",NM,NM,NM],
["« I'd prefer an exchange rather than a refund ».","Piège : le remboursement (refund) est justement ce qu'elle NE veut PAS.",NM,NM],
["« I can waive the difference » : waive = renoncer à faire payer.",NM,"Ce modèle est épuisé (« out of that model »).",NM]);
ex3(10,["« I have an interview with Ms. Hall at eleven ».",NM,"Piège : elle ira dans la salle du service juridique, mais rencontre les RH.","Leur salle est en peinture ; elle ne vient pas peindre."],
["Les RH utilisent aujourd'hui la salle du service juridique (« using the legal department's meeting room ») → Legal Department = étage 4.","Rez-de-chaussée = accueil, où elle se trouve déjà.",NM,"Piège : les RH sont normalement au 3e, mais pas aujourd'hui."],
["« you'll need this visitor badge ».","Il lui indique l'ascenseur à l'oral, sans plan.",NM,NM]);
ex3(11,["« update you on the warehouse project ».",NM,NM,NM],
["« the delivery of the forklifts has been delayed by the manufacturer ».","Les étagères ont été installées, pas abîmées.",NM,NM],
["« Please get a quote » : quote = devis (prix).","Il ne demande pas de nouveau planning.",NM,NM]);
ex3(12,["« the draft of the annual report ».","« board members » sont les lecteurs du rapport, pas une élection.","L'impression est évoquée, pas un achat d'imprimante.",NM],
["« some of the charts are hard to read when printed in black and white ».",NM,"Au contraire : « The content is great ».","Rien sur une panne."],
["« if you send me the original files ».",NM,NM,NM]);
ex3(13,["« I'd like to make an appointment… for a checkup ».",NM,NM,NM],
["Dr Evans est complet ; « Doctor Chang has an opening tomorrow at nine » et il accepte (« Tomorrow works »).","Piège : c'est le médecin demandé, mais il est complet jusqu'au mois prochain.",NM,"La réceptionniste prend le rendez-vous, il ne vient pas la voir."],
["« arrive fifteen minutes early to fill out some forms ».",NM,NM,NM]);
ex3(14,["« I need to be at the Grand Hotel… by noon for a meeting ».","Piège : il va à un hôtel, mais pour une réunion.",NM,NM],
["Il est 10 h 25 → prochaine navette à 10 h 30 → arrivée 11 h 10.","10 h 40 correspond à la navette de 10 h, déjà partie.","11 h 40 = navette suivante, pas la prochaine.","12 h 10 = trop tard pour midi."],
["« they only accept cards » : paiement par carte uniquement.","Piège : « sold on board » = vendus à bord, pas au guichet.",NM,NM]);
ex3(15,["« They want to move our meeting from Tuesday to Monday ».",NM,NM,NM],
["« I'm presenting at the sales conference all day ».",NM,NM,NM],
["« let's suggest a video call on Monday evening ».",NM,NM,"Il propose d'y aller seul, mais ce n'est pas ce qu'elle suggère."]);
ex3(16,["« the apartment on Pine Street » + « rent » : location.",NM,NM,NM],
["« Water and heating are included, but electricity isn't ».","Piège : l'eau et le chauffage sont inclus, pas l'électricité.",NM,NM],
["« Could you text me the exact address? »",NM,NM,"Text = SMS, pas e-mail, et il s'agit de l'adresse."]);
ex3(17,["« the new cafeteria menu » : toute la conversation porte sur la cantine.",NM,NM,"L'appli n'est qu'un détail, pas le sujet principal."],
["« the line was really long ».",NM,NM,NM],
["« pre-orders through the company app » = commander à l'avance.",NM,NM,NM]);
ex3(18,["« the printer… is jammed again » (bourrage).",NM,NM,NM],
["Garantie expirée = la réparation serait payante, d'où l'idée de la remplacer.",NM,NM,NM],
["« I'll ask procurement for a few quotes » (devis).","Il renonce à la réparation.",NM,NM]);
ex3(19,["« Welcome to Fresh Market » + gluten-free bread, rayons : supermarché.","Piège : « near the bakery » désigne un rayon du magasin.",NM,NM],
["« We reorganized the store last weekend ».",NM,NM,NM],
["« for orders over fifty dollars » = minimum d'achat.",NM,NM,NM]);
ex3(20,["« candidates for the sales position… interview three of them ».",NM,"« sales » désigne le poste, pas un événement.",NM],
["« she's willing to relocate » = prête à déménager.",NM,"Au contraire : « impressive experience ».",NM],
["« I'll send them invitations this afternoon ».",NM,"C'est Ms. Ramos qui habite une autre ville.",NM]);
ex3(21,["Virements internationaux (transfers), guichet, limite par jour : banque.",NM,NM,NM],
["« there's a limit of one thousand euros per day, and I need to send three thousand ».",NM,NM,NM],
["« Please have your passport ready ».",NM,NM,NM]);
ex3(22,["« a hundred copies of this flyer ».",NM,NM,NM],
["Couleur + papier normal (« regular paper is fine ») → Color = 25 $.","Il veut de la couleur, pas du noir et blanc.","Le papier glacé est trop cher pour lui.","Ce sont des flyers, pas des posters."],
["« They'll be ready tomorrow at noon ».",NM,"Samedi = date de l'événement.",NM]);
ex3(23,["« our website was down for two hours » : down = hors service, indisponible.",NM,NM,NM],
["« the hosting company did an unplanned upgrade ».",NM,NM,"Piège : on pourrait l'imaginer, mais la cause donnée est la mise à jour."],
["« an apology with a discount code… Let's offer fifteen percent ».",NM,"Ce n'est pas un remboursement mais une réduction.",NM]);
ex3(24,["« are you coming to the safety training on Friday? »",NM,NM,NM],
["« The regulations changed in January, so everyone has to take the updated version ».","Piège : il l'a justement FAITE l'an dernier.",NM,NM],
["« Lunch is provided afterward » : provided = fourni.",NM,NM,NM]);
ex3(25,["« I'd like to add a second checked bag » (bagage en soute).",NM,NM,"Elle part bien à Madrid."],
["« forty dollars, compared with sixty at the airport » : moins cher maintenant.",NM,NM,NM],
["« I'll e-mail you a link to the seat map ».",NM,NM,NM]);
ex3(26,["« if we'd like a booth at the trade show » (un stand).",NM,NM,NM],
["Le salon a rapporté beaucoup de clients, donc il vaut son prix. Elle conclut : « So it's worth it ».",NM,"Il défend le prix, il ne demande pas de baisse.",NM],
["« I'll confirm our registration today ».",NM,NM,NM]);
ex3(27,["« We ordered fifty… but we received only forty » : commande incomplète.",NM,NM,NM],
["« the remaining ten were shipped separately ».",NM,NM,NM],
["« please let me know if there's any further delay ».",NM,"Il accepte d'attendre mercredi.",NM]);
ex3(28,["« I have to travel for work on Tuesdays » : conflit d'horaires avec le cours.",NM,NM,NM],
["« we have a Thursday evening group at the same level ».",NM,"Il n'y a même pas de frais pour changer.",NM],
["« you'll get a confirmation e-mail ».",NM,NM,NM]);
ex3(29,["« I'm one of the speakers this afternoon ».","Le technicien l'aidera ; ce n'est pas lui.",NM,"C'est Hannah, la coordinatrice."],
["« test my slides on the projector before my session ».",NM,"Piège : « lunch » est l'horaire où la salle est libre.",NM],
["« I'll come at twelve thirty ».","13 h 30 est la fin du créneau libre.",NM,NM]);
ex3(30,["« we're opening a second café in the university district ».",NM,NM,"Piège : un 2e café dans le quartier, ils ne déménagent pas."],
["« Nicole, would you be interested? » (par le poste de manager).",NM,NM,NM],
["« I can cover the weekend shifts » (assurer les week-ends).",NM,NM,NM]);
ex3(31,["« I'm here for a training session at the conference center ».",NM,NM,"« ticket » = ticket de parking."],
["De 9 h à 13 h = 4 heures → tranche « 3 to 6 hours » = 12 $.","3 $ = jusqu'à 1 heure.","7 $ = 1 à 3 heures : trop court.","18 $ = journée entière."],
["« don't forget to get it stamped at the reception » (faire tamponner).","Au contraire : « You'll pay when you leave ».",NM,NM]);
ex3(32,["« won't be available for six weeks » : retard.",NM,"Le blanc est une alternative, pas un nouveau modèle.",NM],
["« I'd rather wait for the black ones ».","Il refuse le blanc.","Elle garde la commande.",NM],
["« our office is all dark furniture » : il veut des meubles assortis.","Aucun prix comparé.","Au contraire, il accepte d'attendre six semaines.",NM]);
ex3(33,["« the feedback from yesterday's product demo ».","Le budget sera demandé plus tard.",NM,NM],
["« several said the instructions were confusing ».",NM,"Au contraire : « loved the new features ».",NM],
["« I'll ask Mr. Kwan about the budget this afternoon ».","Un rédacteur indépendant réécrira le manuel.",NM,NM]);
ex3(34,["« I'd like to open a business account ».",NM,NM,NM],
["« I left the registration certificate at the office ».","Piège : il a son passeport.",NM,NM],
["« The account will be activated once we receive it ».",NM,NM,NM]);
ex3(35,["« the keynote speaker… has canceled ».",NM,"Les affiches sont correctes mais portent son nom.",NM],
["« said she might be available ».","Rien n'est accepté : ils vont l'appeler.","Elle est de Kingston University.",NM],
["« ask the design team to prepare new posters just in case ».",NM,NM,NM]);
ex3(36,["« it stopped heating yesterday ».",NM,NM,NM],
["« Usually about three weeks ».","Piège : « three » est entendu, mais avec weeks.","Il l'a acheté le mois dernier.","Piège : un an est la durée de la garantie."],
["« I'll do the exchange ».",NM,"Trop long : « I can't wait three weeks ».",NM]);
ex3(37,["« the job opening for a delivery driver ».",NM,NM,"Il conduit des camions, pas des bus."],
["« Do you have a commercial driver's license? »",NM,NM,NM],
["« Please come in for an interview on Thursday at two ».","Jeudi = l'entretien, pas le 1er jour de travail.",NM,NM]);
ex3(38,["« I'd like to book a table for six people » : réserver.","Piège : il s'agit d'un dîner au restaurant, pas d'un traiteur.",NM,NM],
["« Does the private room have a projector? » = un équipement.",NM,NM,NM],
["« send a confirmation e-mail with our set menu options ».","C'est elle qui montrera une vidéo.",NM,NM]);
ex3(39,["« I can't open any of the files on the shared server ».","Rien sur une imprimante.",NM,NM],
["« I have to send the sales figures… before eleven », alors que le serveur revient à midi.",NM,"Elle a appelé l'informatique ; il n'a raté aucun appel.",NM],
["« save a copy on your laptop… You could send that version ».","Il doit envoyer au manager, pas l'appeler.",NM,NM]);
ex3(40,["« the trade show starts in two weeks… the booth ».",NM,"L'usine envoie les échantillons, personne ne la visite.",NM],
["Échantillons expédiés le 20 pour un salon le 22 : très peu de marge. « cutting it close » = c'est juste.",NM,NM,NM],
["« Kevin, could you call the factory this afternoon? » / « Sure ».","Les banderoles sont déjà imprimées.","La location des meubles est déjà confirmée.",NM]);
ex3(41,["« fifty copies of this brochure ».","Poster est une ligne du tarif, pas sa commande.","Piège : les cartes de visite, il va les chercher ailleurs.",NM],
["Couleur + papier glacé → « Color, glossy paper » = 0,80 $.","Il veut de la couleur.","Couleur sur papier normal : il veut du glacé.","Format poster : ce n'est pas sa commande."],
["« I have to pick up some business cards across the street » : un autre magasin.","Piège : proposé, mais il répond « I'll come back ».",NM,NM]);
ex3(42,["« My bus was stuck in traffic ».",NM,NM,NM],
["« I need to prepare for a presentation on the way ».",NM,NM,NM],
["Le 9 h 40 est bondé ; il recommande « the following train » = 11 h 05 → quai 3.","Quai du train de 8 h 15, déjà manqué.","Quai du 9 h 40, bondé.","12 h 30 n'est pas le train suivant."]);
ex3(43,["« We'd like to invite you for an interview ».",NM,NM,"Elle sera à une conférence ; lui ne l'inscrit à rien."],
["« I'll be at a conference in Madrid until Tuesday evening » : elle voyage.",NM,NM,NM],
["« bring a copy of your professional certificates ».",NM,NM,NM]);
ex3(44,["« I'm checking in… reservation… room for three nights » : hôtel.",NM,NM,"La clim est en réparation, mais on est à l'hôtel."],
["« the air conditioning in that room is being repaired ».","La réservation est bien trouvée.",NM,NM],
["« We'll upgrade you to a suite » = une meilleure chambre.","Le petit-déjeuner est inclus, pas réduit.",NM,NM]);
ex3(45,["Lignes de production, bouteilles, machine de capsulage : usine.",NM,"« inspection report » = contrôle qualité en usine.",NM],
["« five percent of the bottles… have loose caps » : produits défectueux.",NM,NM,"Le rapport existe : l'inspection a eu lieu."],
["« let's stop line two ».","On vérifie les réglages, pas d'achat.",NM,NM]);

// ---------- PARTIE 4 ----------
const ex4=(i,...q)=>{EX['4-'+i]=q};
const NM4='Jamais mentionné dans le message.';
ex4(0,["« Due to heavy fog » : le brouillard = mauvais temps.",NM4,NM4,"Piège : « heavy » est entendu, mais avec fog (brouillard), pas traffic."],
["« at Gate twelve, not Gate nine as originally scheduled ».","Seattle reste la destination.",NM4,NM4],
["« Meal vouchers are available there as well » : bons repas.",NM4,NM4,NM4]);
ex4(1,["« I'm calling to remind you of your appointment ».",NM4,NM4,"Dr Hughes est son médecin habituel."],
["« our clinic has moved to a new location ».",NM4,NM4,NM4],
["« please call us back… before five p.m. today ».",NM4,"Piège : la bibliothèque sert seulement de repère.",NM4]);
ex4(2,["« largely thanks to the new online chat service ».",NM4,NM4,NM4],
["« wait times are still too long in the evening ».",NM4,"Piège : le problème concerne le SOIR, pas le matin.",NM4],
["« we need volunteers for evening shifts… let Martin know by Wednesday ».",NM4,NM4,NM4]);
ex4(3,["« Northside Heating… inspect your heating system » : service de chauffage.",NM4,NM4,NM4],
["« Book an inspection before November thirtieth and get twenty percent off any repair ».","Piège : l'inspection n'est pas dite gratuite ; c'est la réparation qui est réduite.",NM4,NM4],
["« every customer this month receives a free smart thermostat ».",NM4,NM4,NM4]);
ex4(4,["« I'm Ellen, and I'll be your guide ».",NM4,"Piège : les animaux de la galerie de l'océan ne font pas d'elle une biologiste.","La boutique est mentionnée à la fin seulement."],
["« the ocean gallery, which opened just last month ».",NM4,"Piège : c'est l'exposition sur l'espace qui est au 2e étage.",NM4],
["« flash is not permitted in the ocean gallery ».",NM4,NM4,NM4]);
ex4(5,["« will open a new factory in Springfield ».",NM4,NM4,"Anna Ruiz est déjà présidente."],
["« because of the region's skilled workforce and its access to the highway ».",NM4,"Piège : c'est l'autoroute (highway), pas un aéroport.",NM4],
["« Voltis will hold a job fair… on June third ».","L'usine ouvrira au printemps prochain.",NM4,"Piège : la construction commence en MARS."]);
ex4(6,["« training on our new expense software ».",NM4,NM4,NM4],
["« First, please download the app ».",NM4,NM4,NM4],
["« paper expense forms will no longer be accepted after the first of next month ».","Piège : la cafétéria est citée pour le déjeuner.",NM4,NM4]);
ex4(7,["« thank you for choosing Maxwell's Department Store » + « shoppers ».",NM4,NM4,NM4],
["« For the next two hours only, all winter coats… are fifty percent off ».",NM4,NM4,NM4],
["« close early today… for inventory » = faire l'inventaire (compter le stock).",NM4,NM4,NM4]);
ex4(8,["« the design file you sent has a low resolution » : problème de fichier.",NM4,NM4,NM4],
["« Could you send us a higher-quality version by tomorrow? »",NM4,NM4,NM4],
["« Otherwise, the order may be delayed by a few days ».","Retard, pas annulation.",NM4,NM4]);
ex4(9,["« This is Ted Collins with your weekend weather ».","Les organisateurs sont cités, il n'en fait pas partie.",NM4,NM4],
["Fortes pluies « the following day », le lendemain du vendredi → samedi (Rain). Le festival passe en intérieur « on that day ».","Vendredi est « beautiful ».","Dimanche : « Things will dry out after that ».","Lundi est le jour le plus chaud."],
["« by Monday we'll see the warmest temperatures of the week ».",NM4,NM4,NM4]);
ex4(10,["« I'd like to introduce Priya Nair… our new head of quality control ».",NM4,NM4,NM4],
["« she reduced product defects by more than thirty percent ».",NM4,NM4,NM4],
["« Priya will spend her first week visiting each department ».",NM4,"Elle mettra à jour les procédures d'inspection, pas les fournisseurs.",NM4]);
ex4(11,["« turned his small bicycle repair shop into a chain of twelve stores » : chef d'entreprise.","Il répare et vend des vélos, il n'est pas coureur.","L'animateur est celui qui parle.",NM4],
["« the key to his success was listening to customers ».",NM4,NM4,NM4],
["« his advice for business owners who want to expand ».",NM4,"Piège : vélos ÉLECTRIQUES, pas voitures.",NM4]);
ex4(12,["« welcome to the Larson Chocolate factory ».",NM4,NM4,NM4],
["« Before we begin, please put on the hairnets and protective coats ».",NM4,NM4,NM4],
["« ends in our tasting room ».","L'entrée est l'endroit où ils ont reçu l'équipement.","La boutique est « next door », à côté.",NM4]);
ex4(13,["« Due to maintenance work on the tracks ».",NM4,NM4,NM4],
["« should get off at the next stop, Kingsley ».","Le train ne s'arrête pas à Fairview.","Navette gratuite, pas de nouveau billet.",NM4],
["« normal service to resume tomorrow morning ».","Ce soir, le train ne s'arrête justement pas.","Piège : 15 minutes = fréquence de la navette.",NM4]);
ex4(14,["« our energy costs rose… To reduce them, we're making a few changes ».",NM4,NM4,NM4],
["« replace the old air-conditioning units on the second floor next month ».","Les lumières s'éteindront automatiquement (dès lundi).","Piège : la cuisine sert de repère pour la boîte à idées.","On demande d'éteindre les ordinateurs, pas de les changer."],
["« The best idea will win a two-hundred-dollar gift card ».",NM4,NM4,NM4]);
ex4(15,["« Planning a business trip…? » + bureau, wifi, business center.",NM4,NM4,NM4],
["« Book three nights or more and get the fourth night free ».",NM4,NM4,NM4],
["« valid until the end of March ».",NM4,NM4,"Fin mars, pas avril."]);
ex4(16,["« welcome to today's customer service workshop ».",NM4,NM4,NM4],
["« she'll be leading the last session of the morning » → 11:30.","9:30 est la nouvelle heure de M. Diaz.","Piège : 10:30 était son horaire d'origine.","9:00 = accueil par Ms. Yoon."],
["« Coffee and pastries are available at the back » = rafraîchissements.",NM4,NM4,NM4]);
ex4(17,["« report a power outage… pay your bill… solar panel program » : fournisseur d'électricité.","« Electric » ne veut pas dire magasin d'électronique.",NM4,NM4],
["« to report a power outage, please press one ».","2 = facture et compte.","3 = programme de panneaux solaires.","Rester en ligne = parler à un conseiller."],
["« offers rebates of up to two thousand dollars » (remises).",NM4,NM4,NM4]);
ex4(18,["« present this year's Employee of the Year award ».",NM4,"Piège : il est question de fournisseurs, mais personne n'est présenté.",NM4],
["« Carla found three new suppliers in less than a week ».",NM4,"Piège : elle encadre (mentor) les nouveaux, mais ce n'est pas ce qu'elle a fait en juillet.",NM4],
["« she's also a mentor to many of our new staff ».",NM4,"Au contraire : onze ans d'ancienneté.","Elle est au service logistique."]);
ex4(19,["« approve a plan to build a new bicycle lane ».",NM4,NM4,NM4],
["« the lane will make cycling safer ».",NM4,NM4,NM4],
["« drivers are advised to use Elm Street instead ».",NM4,NM4,NM4]);
ex4(20,["« my flight… has been canceled because of the snowstorm ».",NM4,"C'est elle qui manquera l'ouverture ; le salon a lieu.",NM4],
["« Daniel… could you set up our booth tonight? »",NM4,"Les cartons sont déjà expédiés.",NM4],
["« you can pick them up at the loading dock » (quai de chargement).",NM4,"Piège : c'est elle qui est à l'aéroport.",NM4]);
ex4(21,["« to remind you of your appointment ».",NM4,NM4,NM4],
["« our clinic has moved to a new building ».","L'heure est simplement rappelée.",NM4,"Le parking est mentionné, pas son prix."],
["« call us at least twenty-four hours in advance » = un jour avant.",NM4,"Piège : la bibliothèque n'est qu'un repère.",NM4]);
ex4(22,["« mainly because of the new mobile app ».",NM4,NM4,NM4],
["« the checkout process takes too long » : checkout = paiement en ligne.",NM4,NM4,NM4],
["« I'd also like each of you to read the customer survey results ».",NM4,NM4,NM4]);
ex4(23,["« I'll be your guide ».",NM4,"Piège : « Harbor » évoque un port, pas un capitaine.",NM4],
["« Photography is allowed everywhere except in the planetarium ».",NM4,NM4,NM4],
["« you'll receive a coupon for ten percent off » (bon de réduction).",NM4,NM4,NM4]);
ex4(24,["« we create modern, comfortable workspaces » : aménagement de bureaux.",NM4,NM4,NM4],
["« prepare a free plan within one week ».","Les meubles sont vendus ; seule l'installation est offerte.","Piège : « within one week » est le délai, pas un essai.",NM4],
["« this month only… free installation ».",NM4,NM4,NM4]);
ex4(25,["« has been delayed by her flight ».",NM4,NM4,NM4],
["Ms. Okafor anime la session supply chain → Supply Chain Trends est déplacée.",NM4,NM4,"La clôture reste à sa place, juste après."],
["« coffee and snacks are available in the lobby » = rafraîchissements.",NM4,NM4,NM4]);

// ---------- PARTIE 5 ----------
const ex5=(i,a,b,c,d)=>{EX['5-'+i]=[[a,b,c,d]]};
ex5(0,"« Soumettez vos notes de frais vendredi au plus tard. » by + date = au plus tard (une échéance) ; « at the latest » le confirme.","until = action qui DURE jusqu'à (« work until 6 »), pas une échéance.","since = depuis : demande un present perfect et un point passé.","within + durée (within two days), pas + jour précis.");
ex5(1,"« Ms. Tanaka a été récompensée pour sa contribution. » Passif : was + participe passé (recognized).","-ing : « was recognizing » = actif, elle reconnaîtrait quelqu'un, sans complément.","Nom : « was recognition » n'a pas de sens.","Base verbale impossible après was.");
ex5(2,"« L'équipe a travaillé avec assiduité. » Un adverbe (-ly) modifie le verbe worked.","Adjectif : il qualifie un nom, pas un verbe.","Nom : ne peut pas suivre un verbe intransitif.","Comparatif d'adjectif, sans « than » et toujours un adjectif.");
ex5(3,"« Malgré la forte pluie, le concert a eu lieu. » Despite + groupe nominal (the heavy rain).","Although doit être suivi d'un sujet + verbe (although it rained).","Because : sens contraire (la pluie n'a pas causé la tenue du concert) et il faudrait because of.","However = cependant : adverbe de liaison, ne se place pas devant un nom.");
ex5(4,"« Le directeur a demandé que le rapport soit révisé. » Après ask/request/require that → base verbale (be), sans accord ni temps.","is : indicatif, refusé après « asked that » au TOEIC.","was : même erreur, le subjonctif ne se met pas au passé.","being ne peut pas être le verbe conjugué de la subordonnée.");
ex5(5,"« Nos ventes ont augmenté de façon significative. » Adverbe après le verbe intransitif increased.","Adjectif : ne modifie pas un verbe.","Nom : increase ne prend pas de complément d'objet ici.","Verbe : deux verbes conjugués à la suite, impossible.");
ex5(6,"« au moins trois ans d'expérience ». Après la préposition of → nom.","Adjectif (expérimenté) : pas de nom après.","-ing : « years of experiencing » est incorrect ici.","Adjectif (expérientiel), sens et nature faux.");
ex5(7,"« La salle est trop petite pour accueillir tous les participants. » too … to + base verbale.","Nom : to + nom est impossible ici.","-ing impossible après to (infinitif).","Participe passé impossible après to.");
ex5(8,"« M. Lopez, qui a rejoint l'entreprise… » Relatif SUJET pour une personne = who.","which = choses.","whom = COMPLÉMENT, or il faut un sujet devant joined.","whose = possession, doit être suivi d'un nom.");
ex5(9,"« Ni le directeur ni les assistants… » Paire figée neither … nor.","or va avec either (either … or).","and va avec both.","but ne forme aucune paire avec neither.");
ex5(10,"« Le colis devrait arriver sous deux jours ouvrés. » within + durée = dans un délai de.","among = parmi (3 éléments ou plus).","between = entre deux points (between Monday and Friday).","along = le long de (espace).");
ex5(11,"« Si nous avions plus de personnel, nous pourrions ouvrir le dimanche. » Conditionnel 2 : if + prétérit / could + base.","have : conditionnel 1 → « we can open », pas could.","Jamais will après if (condition).","Jamais would dans la partie en if.");
ex5(12,"« plus instructive que celle de l'an dernier ». more + adjectif long + than.","most = superlatif, incompatible avec than.","much renforce un comparatif (much more), il ne le remplace pas.","many + nom pluriel dénombrable.");
ex5(13,"« Les clients peuvent suivre leurs commandes en ligne. » Après un modal (can) → base verbale.","-ing impossible après un modal.","Participe passé impossible après can.","Pas de -s après un modal.");
ex5(14,"« pour leur travail et leur dévouement ». Parallélisme : work (nom) AND dedication (nom).","Adjectif : il manque un nom.","Verbe : ne peut pas être coordonné au nom work.","-ing : rompt le parallélisme avec un nom.");
ex5(15,"« Contactez-nous ». Pronom complément après le verbe = us.","our = déterminant, doit être suivi d'un nom.","ours = pronom possessif (le nôtre).","ourselves = réfléchi : le sujet (vous) n'est pas « nous ».");
ex5(16,"« Le budget doit être approuvé AVANT d'être appliqué. » before = logique chronologique.","during + nom, pas + proposition.","unless = à moins que : sens absurde.","despite + nom, pas + proposition.");
ex5(17,"« Nous avons hâte de travailler à nouveau avec vous. » look forward TO + -ing (to est ici une préposition).","Base verbale : erreur classique, to n'est pas l'infinitif ici.","Participe passé impossible après une préposition.","Forme conjuguée impossible après une préposition.");
ex5(18,"« bien plus facile ». much/far/a lot renforcent un comparatif.","very ne se place jamais devant un comparatif (very easier ✗).","more easier = double comparatif.","many + nom pluriel, pas devant un adjectif.");
ex5(19,"« Chacun des candidats a été interviewé. » Each (of) → singulier, et passif au passé (was interviewed).","were = pluriel ; le sujet réel est each (singulier).","are = pluriel et présent.","have been = pluriel.");
ex5(20,"« L'hôtel fournit aux clients une navette. » provide SOMEONE WITH something.","provide something FOR someone : ordre inversé ici.","to : on dit provide something to someone, pas provide someone to.","by = agent du passif.");
ex5(21,"« sera chargée de la formation ». be responsible for = être responsable de.","Nom : « be responsibility » incorrect.","Adverbe (de manière responsable) ne suit pas be.","responsive = réactif : sens faux.");
ex5(22,"« réduit sa consommation DE 15 % ». by + chiffre = l'écart.","at 15 % = à un niveau de 15 % (le niveau final).","on : aucune construction avec un chiffre ici.","of : « a reduction of 15 % » avec un NOM, pas avec le verbe.");
ex5(23,"« plus élevés que prévu ». than → comparatif higher.","highest = superlatif, incompatible avec than.","Adjectif simple : il manque le comparatif.","highly = hautement (adverbe), sens différent.");
ex5(24,"« reporté jusqu'à nouvel ordre ». Expression figée until further notice.","by further notice n'existe pas.","since + point passé.","for + durée.");
ex5(25,"« Si vous avez besoin d'aide, appelez la réception. » Should you need = If you need (inversion formelle).","Would you need ne remplace pas une condition.","Could you need : pas d'inversion conditionnelle avec could.","Might : même chose.");
ex5(26,"« Les bénéfices ont fortement augmenté. » Adverbe après rose (intransitif).","Adjectif.","Nom.","Verbe (aiguiser).");
ex5(27,"« fermé lundi en raison du jour férié ». due to + groupe nominal.","because + sujet + verbe (ou because OF + nom).","so that = afin que + proposition.","even though = bien que + proposition.");
ex5(28,"« Les documents ont été examinés par le service juridique hier. » Passif (by…) + yesterday → prétérit passif.","Actif : les documents ne relisent rien.","Present perfect actif + yesterday = double erreur.","Prétérit progressif actif : même problème de voix.");
ex5(29,"« travaille ici depuis 2015 ». since + point de départ.","for + durée (for nine years).","from 2015 demande « to/until ».","during + période (during 2015) : sens faux.");
ex5(30,"« Le directeur AVAIT lu la proposition quand la réunion a commencé. » By the time + passé → plus-que-parfait.","Present perfect : incompatible avec un repère passé.","Présent : incohérent avec started.","Futur : incohérent avec started.");
ex5(31,"« Il est essentiel que chaque employé suive… » It is essential/important/vital that → base verbale.","follows : indicatif refusé après essential that.","Passé impossible.","-ing ne peut pas être le verbe principal.");
ex5(32,"« son service exceptionnel ». Adjectif devant le nom service.","Nom : nom + nom n'a pas de sens ici.","Adverbe : modifie un adjectif, pas un nom.","Préposition (sauf).");
ex5(33,"« s'inscrire à l'avance ». Expression figée in advance.","on advance n'existe pas.","at advance n'existe pas.","by advance n'existe pas.");
ex5(34,"« …ce qui créera 50 emplois. » Après une virgule, relatif pour une chose → which.","what = ce que, sans antécédent ; jamais après une virgule.","who = personnes.","that ne s'emploie jamais après une virgule.");
ex5(35,"« Éteignez les lumières AVANT de partir. »","unless = à moins que : illogique.","so = donc : illogique.","despite + nom.");
ex5(36,"« si long que personne ne l'a fini ». so + adjectif + that.","which n'introduit pas une conséquence.","as : construction as … as.","than : il faut un comparatif.");
ex5(37,"« l'un des consultants les plus respectés ». one of the + superlatif + nom pluriel.","more = comparatif, alors que « the » appelle un superlatif.","Verbe/nom : ne qualifie pas consultants.","-ing (respectant) : sens faux.");
ex5(38,"« …, ce qui a causé un retard. » which reprend toute la proposition précédente.","who = personnes.","it : deux propositions sans liaison (comma splice).","what ne reprend pas une idée après une virgule.");
ex5(39,"« Nous avons le plaisir de vous informer… » be pleased TO + base verbale.","-ing impossible après to (infinitif).","Nom : on ne peut pas faire « information you ».","Adjectif.");
ex5(40,"« pas rentable ». cost-effective = adjectif composé (rentable).","Nom.","Adverbe.","Nom pluriel.");
ex5(41,"« D'ici la fin de l'année, nous aurons embauché 20 personnes. » By + futur antérieur.","Until + action qui dure, pas un résultat.","In the end = finalement : sens faux.","Since ne va pas avec un futur.");
ex5(42,"« veut que le personnel suive… » want someone TO do something.","Base verbale sans to : construction de make/let, pas want.","-ing incorrect après want + objet.","Participe passé : sens passif absurde.");
ex5(43,"« réservé aux clients de l'hôtel ». available FOR + bénéficiaires.","of : pas de construction available of.","with : sens faux.","at + lieu.");
ex5(44,"« a suggéré de déplacer la réunion ». suggest + -ing.","suggest + to : erreur fréquente des francophones (« suggérer de »).","Base verbale seule impossible.","Participe passé.");
ex5(45,"« officiellement annoncés ». Adverbe entre l'auxiliaire et le participe.","Adjectif.","Verbe (présider).","Nom pluriel.");
ex5(46,"« améliorer son efficacité ». Après un possessif (its) → nom.","Adjectif.","Adverbe.","Comparatif d'adjectif.");
ex5(47,"« doit se rendre à Paris ». be scheduled to = être prévu pour.","Base verbale après is : impossible.","is scheduling = il planifie (actif) : il faudrait un complément.","Forme conjuguée après is.");
ex5(48,"« aux clients DONT les achats dépassent 100 $ ». whose + nom = possession.","who + verbe, pas + nom.","which = choses.","whom = complément.");
ex5(49,"« À moins que le temps change… » unless/if + présent pour un futur.","Jamais will après unless (subordonnée de condition).","Passé : incohérent avec « will be held ».","-ing ne peut pas être le verbe.");
ex5(50,"« Les employés qui souhaitent… » Sujet humain du verbe wish → who.","whom = complément.","which = choses.","whose + nom.");
ex5(51,"« trop cher pour que nous l'achetions ». too + adjectif + for … to.","so … that (so expensive that we can't).","such + nom (such a high price).","enough se place APRÈS l'adjectif.");
ex5(52,"« dès qu'elle reviendra ». as soon as = dès que.","as long as = tant que / pourvu que.","as well as = ainsi que.","so as to + verbe = afin de.");
ex5(53,"« environ 500 appels ». Adverbe devant un nombre.","Adjectif : il faudrait un nom (an approximate number).","Nom.","-ing.");
ex5(54,"« bien accueilli ». well + participe passé.","good = adjectif, ne modifie pas un participe.","better : il faudrait than.","best : superlatif, sens faux.");
ex5(55,"« y compris le directeur ». including = préposition (y compris).","Base verbale.","included : se place après le nom (the director included).","Nom.");
ex5(56,"« se sont félicités les uns les autres ». one another / each other.","each seul ne suffit pas.","other seul est incorrect.","another = un autre.");
ex5(57,"« Avant d'entrer ». Préposition (before) + -ing.","Base verbale impossible après before.","Participe passé.","to + verbe impossible après before.");
ex5(58,"« à la fin de ce mois ». at the end of.","in the end = finalement (sans of).","on the end : non.","to the end = jusqu'au bout.");
ex5(59,"« Reportez-vous au document joint ». refer TO = se reporter à.","look demande at (look at).","see se construit sans to.","consult n'a pas de préposition (consult the document).");
ex5(60,"« pour la gêne occasionnée ». the + NOM.","Adjectif.","Adjectif.","Adverbe.");
ex5(61,"« une solide réputation pour ». Sens.","repetition = répétition.","reception = accueil.","resolution = résolution.");
ex5(62,"« évaluera toutes les candidatures ». Sens.","evacuate = évacuer.","elevate = élever.","eliminate = éliminer (pas « toutes » soigneusement).");
ex5(63,"« a lancé une nouvelle gamme ». launch a product.","landed = atterri.","lasted = a duré.","loaned = a prêté.");
ex5(64,"« comme preuve d'achat ». proof (nom) of purchase.","Verbe.","Participe passé (prouvé).","-ing (imperméabilisation).");
ex5(65,"« sera effectué ». carry out = effectuer (phrasal verb).","take out = sortir.","make out = discerner.","put out = éteindre.");
ex5(66,"« estimer les coûts ». Sens.","esteem = estimer (au sens d'apprécier quelqu'un).","establish = établir.","estate = nom (propriété).");
ex5(67,"« idéalement situé ». Adverbe devant le participe located.","Adjectif.","Nom.","Nom pluriel.");
ex5(68,"« un nombre croissant de clients ». growing = en hausse.","grown = adulte (grown children).","Base verbale.","Forme conjuguée.");
ex5(69,"« depuis plus de vingt ans ». for + durée.","since + point de départ.","during + période, sans durée chiffrée.","by + échéance.");
ex5(70,"« la fusion proposée ». Participe passé à valeur d'adjectif.","Nom : « proposal merger » ne veut rien dire.","-ing (qui propose) : sens actif faux.","Base verbale.");
ex5(71,"« sans lunettes de protection ». without + nom.","unless + proposition.","except = sauf : sens faux.","besides = en plus de.");
ex5(72,"« a décidé d'accepter ». decide + to + base.","consider + -ing.","suggest + -ing.","enjoy + -ing.");
ex5(73,"« D'ici le printemps, l'entreprise aura terminé… » By + date future → futur antérieur.","Present perfect : pas de futur.","Présent : incohérent avec By next spring.","Prétérit.");
ex5(74,"« Le nombre de candidats a fortement augmenté. » The number of → singulier (has).","have : piège de « a number of » (= plusieurs), qui prend un pluriel.","are risen n'existe pas.","were risen n'existe pas.");
ex5(75,"« Ms. Lee préfère gérer elle-même les réclamations. » Réfléchi d'insistance en fin de phrase.","her = complément : « handle complaints her » n'a pas de sens.","hers = la sienne (possessif).","she = sujet, ne peut pas être en fin de phrase.");
ex5(76,"« Il reste peu de temps. » little + indénombrable (time) ; « so we must hurry » montre le sens négatif.","few + dénombrable pluriel.","many + dénombrable, et sens positif contraire à « hurry ».","a few + dénombrable.");
ex5(77,"« L'équipe commerciale et l'équipe marketing… » both … and.","or va avec either.","nor va avec neither.","but ne va pas avec both.");
ex5(78,"« chaque employé ». every + nom SINGULIER (employee).","all + pluriel (all employees).","most + pluriel.","many + pluriel.");
ex5(79,"« a rappelé aux employés de rendre… » remind someone TO do.","-ing après remind + objet : incorrect.","Base verbale sans to.","Participe passé.");
ex5(80,"« une vaste expérience ». Adjectif devant le nom.","Adverbe.","Verbe.","Nom.");
ex5(81,"« entre la poste et la banque ». between A and B.","among = parmi (groupe), pas A and B.","beside = à côté de (un seul repère).","through = à travers.");
ex5(82,"« Lisez attentivement les instructions ». Adverbe qui modifie read.","Adjectif.","Nom ou verbe.","-ing / adjectif (bienveillant).");
ex5(83,"« La conférence qui aura lieu le mois prochain… » Infinitif passif à valeur future.","holding = actif : la conférence ne tient rien.","holds : deux verbes conjugués (holds + will focus).","hold : même problème.");
ex5(84,"« doivent présenter une pièce d'identité ». must + base verbale.","Nom.","Nom.","Adverbe (actuellement).");
ex5(85,"« un candidat qui parle trois langues ». Sujet humain → who.","which = choses.","whom = complément.","whose + nom.");
ex5(86,"« promu PARCE QU'il avait dépassé ses objectifs ». Cause + proposition.","despite + nom, et sens d'opposition.","due to + nom, pas + proposition.","although = bien que : opposition illogique.");
ex5(87,"« Nous n'avons pas encore reçu… » yet → present perfect.","Prétérit + yet : refusé au TOEIC.","Présent simple : sens d'habitude.","Futur + yet : incohérent.");
ex5(88,"« à 9 h précises ». at + heure.","on + jour.","in + mois/année/période.","by 9:00 = au plus tard à 9 h, incompatible avec sharp.");
ex5(89,"« vendus dans toute l'Europe et l'Asie ».","upon = sur (formel).","beneath = sous.","onto = sur (mouvement).");
ex5(90,"« a augmenté régulièrement ». Adverbe après risen.","Adjectif.","Nom.","Participe passé (stabilisé).");
ex5(91,"« Si le colis n'est pas arrivé à midi… » Après if : présent ou present perfect, jamais will.","will interdit après if.","would interdit dans la partie en if.","Il manque l'auxiliaire (has).");
ex5(92,"« sera disponible pour tous les utilisateurs ». be + adjectif.","Nom.","Verbe (to no avail).","Mot inexistant.");
ex5(93,"« le candidat le plus qualifié ». the + most + adjectif.","more = comparatif (il faudrait than).","much ne forme pas de superlatif.","very ne suit pas « the » pour former un superlatif.");
ex5(94,"« Moins d'employés que prévu ». fewer + dénombrable pluriel + than.","less + indénombrable : piège classique.","little + indénombrable, et pas de comparatif.","few : pas de comparatif devant than.");
ex5(95,"« ouvert aux clients et non-clients ». open to.","at + lieu.","by + agent.","with = avec : sens faux.");
ex5(96,"« terminé en avance sur le planning ». ahead of schedule.","in front of = devant (espace).","prior TO : il manque to.","before of n'existe pas.");
ex5(97,"« organiser une réunion ». ask someone to + base.","Nom.","-ing impossible après to.","Participe passé.");
ex5(98,"« La directrice, ainsi que ses assistants, visite… » along with / as well as / together with ne changent pas l'accord : sujet = the director (singulier).","are : piège, accord avec assistants.","were : pluriel et passé, alors que tomorrow.","have been : pluriel et temps faux.");
ex5(99,"« pas satisfaits de leur achat ». be satisfied with.","satisfying = satisfaisant (qui satisfait).","Nom.","Base verbale.");
ex5(100,"« n'a pas encore décidé s'il faut s'étendre ». whether + to + base.","either va avec or.","that + to : impossible.","if not : jamais if + to.");
ex5(101,"« quand ils travaillent au labo ». when + -ing (proposition réduite).","during + nom (during work).","upon + -ing = dès (sens ponctuel), peu naturel ici.","along = le long de.");
ex5(102,"« a annoncé des bénéfices records trois années de suite ». Bilan jusqu'à aujourd'hui + sujet singulier.","Présent : un bilan sur trois ans appelle le present perfect.","-ing ne peut pas être le verbe principal.","have = pluriel ; company est singulier.");
ex5(103,"« si bien préparée que… » so + adverbe (well) + that.","such + nom.","too + adj + to, pas + that.","very + that : impossible.");
ex5(104,"« un événement si réussi que… » such a + (adj) + nom + that.","so + adjectif seul (so successful), pas devant « a ».","too ne se construit pas avec a + nom + that.","very + that impossible.");
ex5(105,"« a besoin de plus d'informations ». information est indénombrable → more.","many + dénombrable.","few + dénombrable.","a few + dénombrable.");
ex5(106,"« envoyer leur CV ». Adjectif possessif devant un nom.","Pronom complément.","Pronom sujet.","Pronom possessif (les leurs).");
ex5(107,"« terminée au plus tard fin juin ». by = au plus tard (échéance).","until = action continue jusqu'à.","since = depuis.","during + période, pas une échéance.");
ex5(108,"« assistera à la cérémonie ». will + base verbale.","Nom (présence).","Nom (participant).","-ing après will.");
ex5(109,"« son propre budget ». its = possessif de it.","it's = it is : erreur très fréquente.","it = pronom, pas possessif.","itself = réfléchi.");
ex5(110,"« plusieurs changements importants ». Adjectif devant le nom.","Adverbe.","Nom.","Verbe.");
ex5(111,"« avait vécu à Tokyo cinq ans avant de partir à Paris ». Antériorité dans le passé → plus-que-parfait.","Present perfect : il n'y vit plus.","Présent : incohérent.","Futur : incohérent.");
ex5(112,"« payable dès réception de la facture ». upon receipt.","under = sous.","onto = sur (mouvement).","about = au sujet de.");
ex5(113,"« le personnel dont le travail implique… » whose + nom.","who + verbe.","which = choses.","whom = complément.");
ex5(114,"« du lundi au mercredi ». from … through (US) / from … to.","since + point passé.","at : non.","by : échéance.");
ex5(115,"« a décidé de garder le magasin ouvert ». decide to.","-ing après decide : faux.","Base sans to.","Participe passé.");
ex5(116,"« Évitez d'utiliser l'ascenseur ». avoid + -ing.","avoid + to : faux.","Base verbale.","Participe passé.");
ex5(117,"« traduit en espagnol ». translate into.","onto = sur.","to : pas avec translate.","at : non.");
ex5(118,"« plus vite que prévu ». fast → faster (adjectif court).","fastest = superlatif.","Adjectif sans comparatif.","more fast : on ne dit pas more avec un adjectif court.");
ex5(119,"« obligatoire pour tous ». Adjectif attribut après is.","Nom/verbe.","Adverbe.","-ing.");
ex5(120,"« sous 24 heures ». within = dans un délai de.","during + période (pas une limite).","for 24 hours = pendant 24 heures.","since + point passé.");
ex5(121,"« a envoyé son assistant ». Possessif devant un nom.","Sujet.","Pronom possessif.","Réfléchi.");
ex5(122,"« lors de sa prochaine réunion » → futur.","Prétérit, alors que next meeting.","Present perfect : même problème.","-ing ne peut pas être le verbe principal.");
ex5(123,"« Non seulement… mais aussi… » not only … but (also).","and : ne complète pas not only.","so : sens faux.","or : sens faux.");
ex5(124,"« entreront en vigueur le 1er mai ». take effect.","affect = verbe (affecter).","Adjectif (effective from May 1 serait correct, mais pas après take).","Adverbe.");
ex5(125,"« le premier dimanche de chaque mois ». on + jour.","in + mois/année.","at + heure.","by = échéance.");
ex5(126,"« devrait recevoir le prix ». be expected to.","is expecting = attend (actif) : sens faux.","Nom.","Forme conjuguée après is.");
ex5(127,"« À la suite de la fusion ». Following + nom = préposition.","Base verbale.","Participe passé : sens passif faux.","Forme conjuguée.");
ex5(128,"« seront contactés sous peu ». Adverbe en fin de phrase.","Adjectif.","Verbe.","Nom (pénurie).");
ex5(129,"« ont déconseillé de signer ». against = préposition → -ing.","to + base après une préposition : faux.","Base verbale.","Participe passé.");
ex5(130,"« considérablement plus simple ». Adverbe qui renforce un comparatif.","Adjectif.","-ing (vu que).","Nom.");
ex5(131,"« Aucune des propositions n'a été acceptée. » Neither of → singulier au TOEIC.","were : accord avec proposals, refusé ici.","have been : pluriel.","are : pluriel et présent.");
ex5(132,"« de tout le pays ». from across the country.","along = le long de.","among = parmi.","over to : non.");
ex5(133,"« pour confirmer votre rendez-vous ». to + base.","Nom.","Participe passé.","-ing.");
ex5(134,"« soit par téléphone, soit par e-mail ». either … or.","nor va avec neither.","but : non.","so : non.");
ex5(135,"« pas adapté à un usage extérieur ». Adjectif attribut.","Verbe ou nom (costume).","Adverbe.","Nom.");
ex5(136,"« un repas offert ». complimentary = gratuit, offert.","complementary = complémentaire : sens différent, piège d'orthographe.","Nom/verbe (compliment).","-ing.");
ex5(137,"« dans une salle plus grande ». a + comparatif.","largest demande « the ».","large than : il faut larger.","more large : on dit larger.");
ex5(138,"« Adressez vos questions à Ms. Brown ». Impératif → base verbale.","Nom.","Adverbe.","Nom (directeur).");
ex5(139,"« Quand Ms. Lin est arrivée, la présentation avait déjà commencé. » By the time + passé → plus-que-parfait.","Present perfect : incompatible avec arrived.","Présent.","Futur.");
ex5(140,"« a félicité le personnel pour son travail ». praise someone for.","of : non.","about : non.","with : non.");
ex5(141,"« ont exprimé leur intérêt ». have + participe passé.","Nom.","Adjectif.","Adverbe.");
ex5(142,"« pendant que les travaux sont en cours ». while + sujet + verbe.","during + nom seulement (during the renovation).","meanwhile = pendant ce temps (adverbe).","despite + nom.");
ex5(143,"« arriveraient à l'heure ». on time.","timely = adjectif.","timing = minutage.","timed = chronométré.");
ex5(144,"« travaille plus dur que quiconque ». hard → harder + than.","hardest = superlatif.","hardly = à peine : sens contraire, piège classique.","more hard : on dit harder.");
ex5(145,"« rejeté à l'unanimité ». Adverbe entre was et le participe.","Adjectif.","Nom.","Nom.");
ex5(146,"« s'engage à réduire ». committed TO + -ing (to = préposition).","Base verbale : erreur fréquente.","Participe passé.","Nom : possible en anglais, mais « its impact » appelle un verbe.");
ex5(147,"« a été nommée ». has been + participe passé (passif).","-ing : actif, sens faux.","Nom.","Base verbale.");
ex5(148,"« Dites-nous si vous viendrez ». whether = si (interrogation indirecte).","either va avec or.","unless = à moins que.","so that = afin que.");
ex5(149,"« pendant le week-end ». over the weekend.","among = parmi.","onto = sur.","beyond = au-delà.");
ex5(150,"« un service fiable ». Adjectif devant le nom.","Adverbe.","Nom.","Verbe (rely on).");
ex5(151,"« reporté à mardi prochain ». reschedule for + date.","at + heure.","in + mois/année.","since + point passé.");
ex5(152,"« bien plus efficaces ». far/much + comparatif.","very jamais devant un comparatif.","too more : impossible.","so more : impossible.");
ex5(153,"« Ceux qui souhaitent… » Those (who are) wishing.","Them = complément, pas sujet.","They + -ing sans verbe : phrase incomplète.","Whose + nom.");
ex5(154,"« en détail ». in detail.","on detail : non.","at detail : non.","with detail : non.");
ex5(155,"« avait travaillé vingt ans quand il a pris sa retraite ». Antérieur à retired → plus-que-parfait.","Present perfect : incompatible avec retired.","Présent.","Présent progressif.");
ex5(156,"« impressionnés par la qualité ». -ed = ce que ressent la personne (nous).","impressive = impressionnant : c'est la qualité qui l'est, pas nous.","impressing : sens actif faux.","Nom.");
ex5(157,"« Les résultats étaient surprenants. » -ing = la chose qui provoque l'effet.","surprised = surpris : des résultats ne ressentent rien.","Nom/verbe.","Adverbe : ne peut pas être attribut.");
ex5(158,"« a insisté pour que le délai soit respecté ». insist that + base verbale.","is : indicatif refusé.","was : passé refusé.","will be : futur refusé.");
ex5(159,"« plus de livres que toute autre bibliothèque ». than → more.","most = superlatif.","many sans comparatif.","much + indénombrable.");
ex5(160,"« une mise à jour ». an + nom singulier.","Participe passé : il faut un nom.","-ing : peu naturel après an.","Pluriel après an : impossible.");
ex5(161,"« susceptibles de changer ». be subject to change.","subjected = soumis (à une épreuve).","-ing.","subjective = subjectif.");
ex5(162,"« pour annuler sa commande ». to + base.","Nom.","Participe passé.","-ing.");
ex5(163,"« inscrivez-vous tôt ». Adverbe.","Nom.","earlier than : il manque le comparé.","Superlatif : sens faux.");
ex5(164,"« Seuls les employés qui ont suivi la formation… » who + verbe.","which = choses.","whose + nom.","whom = complément.");
ex5(165,"« facilement accessible ». Adverbe devant un adjectif.","Adjectif.","Nom.","Comparatif.");
ex5(166,"« approuvé avec quelques modifications ».","among = parmi.","beside = à côté de.","above = au-dessus.");
ex5(167,"« remplacera Ms. Lee ». will + base verbale.","Nom.","Adjectif.","-ing.");
ex5(168,"« Plusieurs clients se sont plaints. » A number of = plusieurs → pluriel.","has : piège de « the number of ».","is : passif incorrect.","was : idem.");
ex5(169,"« sauf pendant l'heure de pointe ». except = sauf.","unless + proposition.","besides = en plus de.","without = sans.");
ex5(170,"« vise à améliorer ». be intended to + base.","-ing.","Base sans to.","Participe passé.");
ex5(171,"« quand vous arriverez ». when + proposition.","during + nom.","then = ensuite (adverbe).","by + échéance.");
ex5(172,"« actuellement responsable ». Adverbe.","Adjectif (current).","currency = monnaie.","currents = courants.");
ex5(173,"« Veuillez vous abstenir d'utiliser… » refrain FROM.","avoid + -ing directement, sans from.","prevent someone from : il manque le complément.","stop + -ing, sans from.");
ex5(174,"« a dépassé son objectif ». its = possessif (team = it).","it's = it is.","it : pas un possessif.","itself : réfléchi.");
ex5(175,"« une fois que les deux parties seront d'accord ». once = une fois que.","unless = à moins que : illogique.","despite + nom.","whereas = alors que (opposition).");
ex5(176,"« plusieurs ingénieurs ». several + pluriel.","much + indénombrable.","a little + indénombrable.","every + singulier.");
ex5(177,"« plus facile à utiliser ». user-friendly.","Nom.","Nom.","friendlier : double comparatif avec « more ».");
ex5(178,"« faire visiter les locaux aux stagiaires ». to + base.","-ing.","Participe passé.","Forme conjuguée.");
ex5(179,"« dans la grande salle ». in + pièce.","on + surface.","onto = sur (mouvement).","by = près de.");
ex5(180,"« suspendus jusqu'à nouvel ordre ». were + participe passé (passif).","-ing : actif, sens faux.","Base.","Nom.");
ex5(181,"« Son souci du détail ». Possessif + nom ; expression attention to detail.","Adjectif.","Adverbe.","Verbe.");
ex5(182,"« doit être terminée l'an prochain ». be scheduled to.","-ing : actif.","Base.","Forme conjuguée.");
ex5(183,"« Paris, Londres et Berlin ». Énumération → and.","but = opposition.","nor = négatif.","so = conséquence.");
ex5(184,"« s'est considérablement améliorée ». Adverbe après le verbe.","Adjectif.","Nom.","Verbe.");
ex5(185,"« pendant la présentation ». during + nom.","while + proposition.","when + proposition.","meanwhile = adverbe.");
ex5(186,"« Assurez-vous que toutes les portes sont fermées. » ensure that.","insure = assurer (contrat d'assurance).","assure = rassurer quelqu'un (assure someone that).","sure = adjectif, pas un verbe.");
ex5(187,"« a relu le contrat elle-même ». Réfléchi d'insistance.","her : complément, sens faux.","hers = la sienne.","she = sujet.");
ex5(188,"« des critiques favorables ». Adjectif devant le nom.","Adverbe.","Nom.","-ing.");
ex5(189,"« prendra le poste de chef de projet ». assume a role.","Nom.","-ing.","Participe passé.");
ex5(190,"« fermé le lundi et les jours fériés ». and.","nor : il faudrait neither.","but = opposition.","yet = pourtant.");
ex5(191,"« félicitée par le comité ». Passif : was + participe passé.","-ing : actif, sens faux.","Base/nom.","Forme conjuguée.");
ex5(192,"« le bruit causé par les travaux ». Participe passé (sens passif).","causing : le bruit ne cause pas les travaux.","Base.","Forme conjuguée.");
ex5(193,"« Veuillez noter que… » be aware that.","Nom.","award = prix.","awarded = récompensé.");
ex5(194,"« le déjeuner est facturé à part ». Passif.","-ing.","Base.","Forme conjuguée.");
ex5(195,"« Si j'avais su, je serais parti plus tôt. » Conditionnel 3 : if + had + participe passé / would have + participe passé.","knew = conditionnel 2, incompatible avec would have left.","have known : faux après if pour le passé.","would interdit dans la partie en if.");
ex5(196,"« a promis de terminer ». promise + to.","suggest + -ing.","avoid + -ing.","consider + -ing.");
ex5(197,"« afin de finir à temps ». in order to + base.","so that + proposition (so that they could finish).","because of + nom.","due to + nom.");
ex5(198,"« l'un des rares à connaître ». one of THE few.","one of a few : non.","an : faux.","any : faux.");
ex5(199,"« soit en ligne, soit au guichet ». either … or.","both … and.","neither … nor.","whether … or : interrogation indirecte, ne suit pas purchase.");
ex5(200,"« la rapidité de la livraison ». the + nom + of.","Adjectif.","Adverbe.","Passé de speed.");
ex5(201,"« pas autorisés à utiliser ». permitted to + base.","-ing.","Participe passé.","Nom.");
ex5(202,"« reprendra après une courte pause ». after.","behind = derrière (espace).","past = au-delà de (heure, lieu).","beyond = au-delà de.");
ex5(203,"« Les références du candidat ont été vérifiées. » Possessif + nom pluriel (sujet de were).","Verbe.","Participe passé.","-ing.");
ex5(204,"« de loin le plus expérimenté ». by far + superlatif.","very + the most : impossible.","so : non.","too : non.");
ex5(205,"« par quelqu'un qui a dix ans d'expérience ». Phrase affirmative → someone.","anyone : phrases négatives ou interrogatives.","no one : sens contraire.","everyone : illogique pour un poste.");
ex5(206,"« si intéressant que personne n'est parti ». so + adjectif + that.","such + nom.","too + to.","enough se place après l'adjectif.");
ex5(207,"« Étant donné la forte demande ». Given = préposition (compte tenu de).","Giving : sens actif faux.","Base.","Passé.");
ex5(208,"« dirige le service depuis octobre dernier ». since → present perfect.","Prétérit + since : faux.","Présent + since : erreur typique des francophones (« depuis » + présent).","Futur.");
ex5(209,"« tourne 24 h/24 ». around the clock.","over : non.","about : non.","through : non.");
ex5(210,"« a dû reporter sa réunion ». had to + base.","-ing.","Participe passé.","Forme conjuguée.");
ex5(211,"« seront distribués ». will be + participe passé.","-ing.","Nom.","Base.");
ex5(212,"« choisir entre standard et express ». choose between A and B.","among = parmi plusieurs.","either : il faudrait either … or sans between.","both … and : sens faux avec choose.");
ex5(213,"« a augmenté de 3 millions ». by + écart.","at = niveau atteint.","on : non.","in : non.");
ex5(214,"« au plus tard vendredi ». no later than.","not later than : rare et refusé au TOEIC.","no more late : non.","not more late : non.");
ex5(215,"« la personne dont la suggestion… » whose + nom.","who + verbe.","which = choses.","whom = complément.");
ex5(216,"« devrait augmenter la production de 30 % ». to + base.","-ing.","Participe passé.","Adverbe.");
ex5(217,"« nos réponses rapides ». Possessif devant adjectif + nom.","Pronom complément.","Sujet.","Pronom possessif.");
ex5(218,"« mis en suspens ». on hold.","in hold : non.","at hold : non.","under hold : non.");
ex5(219,"« une aide supplémentaire ». Adjectif.","Nom.","Adverbe.","Verbe.");
ex5(220,"« s'est vendu en un jour » (sell out = être complet). Récit au passé.","Présent : incohérent avec was.","-ing.","Nom.");
ex5(221,"« sont encouragés à soutenir ». be encouraged to.","-ing.","Base sans to.","Participe passé.");
ex5(222,"« relue par le juridique AVANT d'être envoyée ».","after : illogique.","since : sens faux.","unless : sens faux.");
ex5(223,"« peuvent utiliser gratuitement ». may + base verbale.","Modal + -ing : faux.","Modal + to : faux.","Modal + participe passé : faux.");

// ---------- PARTIE 6 ----------
const ex6=(i,...q)=>{EX['6-'+i]=q};
const HS='Hors sujet : aucun lien avec ce qui précède ni avec ce qui suit.';
ex6(0,["« du lundi 6 au vendredi 10 mai ». from … through = du … au, bornes incluses.","since = depuis : demande un point passé.","during + période, pas « from … during ».","among = parmi."],
["« les employés SONT PRIÉS d'utiliser… » Passif : on leur demande.","Il manque le verbe conjugué.","Actif : « les employés ont demandé d'utiliser » n'a pas de sens.","Actif présent : même problème."],
["Elle prolonge l'idée du parking sud (« il se remplit vite ») avant d'annoncer le garage.",HS+" L'âge du parking nord n'apporte rien.",HS,"Il ne s'agit pas d'une réunion."],
["« any inconvenience » : après any → nom.","Adjectif.","Adverbe.","Participe passé."]);
ex6(1,["everyone → verbe au singulier (renews).","renew : pluriel.","-ing : il manque un verbe conjugué.","Nom."],
["On AJOUTE une offre (nouveaux membres) → In addition.","However = opposition : pas de contraste ici.","Otherwise = sinon.","Instead = à la place : rien n'est remplacé."],
["« has been upgraded » = a été modernisée (passif).","Base.","-ing.","Forme conjuguée."],
["Conclusion chaleureuse avant l'invitation « Visit our front desk ».","Contredit l'anniversaire et la fête.","Règle interne sans lien.","Contredit l'offre de séance gratuite."]);
ex6(2,["« ne seront plus acceptés » : passif be + participe passé.","acceptable = adjectif : « no longer be acceptable » est possible mais moins naturel ; le TOEIC attend le passif.","-ing : actif.","Nom."],
["« …, ce qui accélère » : which reprend toute la proposition.","who = personnes.","what ne reprend pas un antécédent.","it : deux propositions sans liaison."],
["Elle annonce la vidéo de formation qui suit (se familiariser avec le système).","Comparaison hors sujet.","Les managers approuvent, ils ne voyagent pas forcément.",HS],
["« contacter directement » : adverbe.","direct peut être adverbe à l'oral, mais le TOEIC attend directly.","Nom.","Participe passé."]);
ex6(3,["inventory = stock : « recevoir du nouveau stock ».","invention = invention.","investment = investissement.","invitation = invitation."],
["On s'excuse juste après avoir annoncé le retard.","Détail sans lien.","Contradiction : rien n'est remboursé.","Hors sujet."],
["« nous l'expédierons immédiatement » : adverbe.","Adjectif.","Nom.","Comparatif d'adjectif."],
["Should you prefer = If you prefer (inversion formelle).","Had you preferred = conditionnel 3 (passé).","Were you to prefer : construction différente.","Would ne forme pas cette inversion."]);
ex6(4,["has + participe passé (present perfect).","Base.","-ing.","Forme conjuguée."],
["Elle fait le pont entre la cuisine (2018) et les 15 employés d'aujourd'hui.","Généralité hors sujet.","Contredit l'ouverture d'une 2e boutique.",HS],
["« The new shop, which opens on Saturday » : relatif sujet pour une chose.","who = personnes.","where demande une proposition complète.","what n'a pas d'antécédent."],
["« depuis le début » → action passée.","Présent.","-ing.","Futur."]);
ex6(5,["be eligible for = avoir droit à.","Nom.","Adverbe.","Verbe (élire)."],
["Ajoute un autre avantage (congés), dans la suite du salaire et de la prime.","Fait passé sans intérêt dans une lettre d'offre.","Hors sujet.",HS],
["« à l'accueil, où un membre des RH vous attendra » : where reprend un lieu.","which + proposition sans préposition : il faudrait « at which ».","when = moment.","what : pas d'antécédent."],
["« avant le 20 août » : échéance → by.","until = action continue.","since = depuis.","on = le jour même seulement, trop strict."]);
ex6(6,["« temporairement indisponible » : adverbe devant l'adjectif.","Adjectif.","Adjectif (temporel).","Verbe."],
["On s'excuse après l'annonce d'une coupure.",HS,HS,HS],
["in order to + base verbale.","Nom.","Adjectif.","Adverbe."],
["around the clock = 24 h/24.","over : non.","about : non.","through : non."]);
ex6(7,["the + superlatif (the easiest way).","Adjectif simple : « the easy way » change le sens (la solution de facilité).","Adverbe.","Nom."],
["Continue la liste des fonctions de l'app.","Hors sujet.","Généralité.","Hors sujet."],
["« Aucune carte n'est demandée » : passif is + participe passé.","-ing : actif.","Nom.","Forme conjuguée."],
["without charge = sans frais.","unless + proposition.","except = sauf.","beyond = au-delà."]);
ex6(8,["has + participe passé.","Nom.","-ing.","Adjectif."],
["Ajoute un avantage du nouveau bureau (proche de la gare).","Parle de l'ancien bureau : incohérent.","Information inutile.","Généralité sans lien."],
["Vider les bureaux AVANT le passage des déménageurs.","after : trop tard.","during : pendant le déménagement, illogique.","while + proposition."],
["Enchaînement chronologique : télétravail lundi, puis ouverture mardi.","However = opposition : pas de contraste.","Otherwise = sinon.","In contrast = au contraire."]);
ex6(9,["« cette année, nous avons collecté » : bilan passé.","Présent.","Futur : incohérent avec this year et thanks to.","Présent progressif."],
["Commente le chiffre précédent (+20 %).",HS,"Règle hors sujet.",HS],
["be delighted to = être ravi de.","delightful = charmant (pour une chose).","Nom.","-ing."],
["« votre générosité » : après your → nom.","Adjectif.","Adverbe.","Pluriel inutile."]);
ex6(10,["« up from six » = contre six auparavant.","over : non.","above : non.","more : non."],
["will be extended : passif (la durée SERA prolongée).","will extend : la durée ne prolonge rien elle-même.","-ing.","Nom."],
["Explique la raison des changements annoncés.","Fait historique hors sujet.","Généralité.","Hors sujet."],
["« consultez notre site à tout moment » : adverbe.","whenever + proposition.","sometime = un jour.","ever : non."]);
ex6(11,["« plusieurs d'entre vous ont signalé » : fait passé qui justifie le changement.","Présent.","-ing.","Futur."],
["instead of = au lieu de.","rather than (pas rather of).","despite + nom, sans of.","unless + proposition."],
["Information pratique sur la réunion.","Contradiction : elle est repeinte maintenant.",HS,"Contredit « latest version » à apporter."],
["« avant jeudi soir » : échéance → by.","until = action continue.","within + durée.","since = depuis."]);
ex6(12,["« …, ce qui le rend idéal » : participe présent (making).","Base.","Participe passé.","Infinitif : sens de but faux."],
["Ajoute un argument technique (recharge rapide).",HS,"Contradiction : véhicule électrique.",HS],
["is being expanded = est en cours d'agrandissement (passif progressif).","-ing : actif.","Nom.","Base."],
["depending on = selon.","Base.","Participe passé.","dependent on = dépendant de : forme adjective, moins naturelle ici."]);

// ---------- PARTIE 7 ----------
const ex7=(i,...q)=>{EX['7-'+i]=q};
const NT='Le document n\'en parle pas.';
ex7(0,["« communicate with drivers and suppliers » : la réponse reprend presque mot pour mot.",NT,NT,"Piège : on UTILISE un logiciel (« using our software system »), on ne le conçoit pas."],
["Question NOT : « Knowledge of Spanish is a plus » = un atout, pas une exigence.","Exigé : « at least two years of experience in logistics ».","Exigé : « excellent organizational skills ».","Exigé : « fluency in English »."],
["« the week of April 22 » = fin avril.","Piège : le 15 avril est la date limite de candidature.","Début avril : trop tôt.",NT]);
ex7(1,["Objet « Service interruption » + « my internet connection has stopped working » : problème technique.","Elle est satisfaite depuis six ans et veut un technicien, pas résilier.",NT,"Aucun technicien n'est déjà venu."],
["« I have been a Skyline customer for six years ».",NT,"Ce sont ses CLIENTS qui sont en Asie.","Elle est cliente, pas employée."],
["« I have already restarted my router several times ».","Elle DEMANDE un technicien.",NT,NT],
["« I am available any weekday morning ».","Piège : le jeudi soir est le moment de la panne.",NT,"Piège : 19 h – 22 h est l'horaire de la panne."]);
ex7(2,["« the projector in Room B isn't working ».","Les clients arrivent à 10 h ; rien ne dit qu'ils sont en retard.","Piège : la salle D est réservée jusqu'à 9 h 45, mais par d'autres.","Le câble a été vérifié, pas perdu."],
["Il répond à la proposition d'Anna (salle D libre après 9 h 45, avant les clients à 10 h). « That works » = ça me va.","Le projecteur ne marche toujours pas (« still nothing »).","Le câble a été vérifié sans résultat.","La réunion n'a pas commencé."],
["« I'll let reception know so they can direct the clients there ».",NT,NT,"Ils vont en salle D, pas en B."]);
ex7(3,["1re phrase : « the Greenville Public Library reopened on Saturday ».",NT,NT,"Le financement est évoqué, mais pas de conflit."],
["« most of which came from a city bond » (emprunt municipal).",NT,NT,NT],
["« registration is required » : inscription obligatoire.","Piège : les ateliers sont « Free ».",NT,NT],
["La phrase (« auparavant fermée le dimanche ») commente l'ouverture 7 jours sur 7 → juste après, en [3].","[1] suit la description des espaces : aucun lien avec les jours d'ouverture.","[2] suit la fréquentation attendue.","[4] suit les ateliers : trop loin de l'idée des horaires."]);
ex7(4,["« Bulk discount (orders over $1,500) » et le sous-total est de 1 745 $.",NT,"La livraison est prévue, pas en retard.",NT],
["« Chairs require assembly ».",NT,"Les chaises coûtent 1 450 $.","Livraison prévue du 3 au 5 mars."]);
ex7(5,["Question croisée : il est inscrit à l'atelier B et veut « the other workshop » = atelier A (négociation) → Room Maple (document 1).","Piège : Cedar est la salle de l'atelier B, celui qu'il QUITTE.","La terrasse sert au déjeuner.",NT],
["« my manager has asked me to improve my negotiation techniques ».","Au contraire : il demande s'il reste de la place dans l'AUTRE atelier.",NT,NT],
["Il part « right after the panel » (14 h) : il manque le dernier événement, la remise des prix (16 h 30).","Le déjeuner (12 h 30) a lieu avant le panel.","L'ouverture (9 h) a lieu avant.","Il assiste au panel puis part."],
["« our big contract talks in November ».","Le panel PARLE de l'Asie ; rien sur le siège de son entreprise.",NT,"Le marketing des réseaux sociaux est le thème de l'atelier B."]);
ex7(6,["Coupure d'eau de 9 h à 13 h : interruption temporaire d'un service.",NT,NT,NT],
["« Residents of the ground floor may notice some noise » (la plomberie est au sous-sol).",NT,"La direction signe l'avis.",NT]);
ex7(7,["Document 2 : « Vehicle: Midsize ».","Prix affiché, pas sa réservation.","Prix affiché, pas sa réservation.",NT],
["« my flight has been rescheduled ».",NT,NT,"Elle décale, elle n'annule pas."],
["Midsize 52 $ − 10 % de réduction fidélité (doc 2 : « loyalty member ») = 46,80 $. Le GPS est supprimé (doc 3).","Piège : prix sans la réduction fidélité.","Prix d'une Compact.","Piège : 52 $ + GPS 8 $ ; or elle ne veut plus de GPS."],
["Prise le 13 (nouvelle date), retour le 15 (inchangé) → 2 jours.","Piège : 3 jours = l'ancienne réservation (du 12 au 15).",NT,NT]);
ex7(8,["« As part of our new security policy, all employees must change their network passwords ».",NT,"Une vidéo est disponible, mais pas de formation programmée.",NT],
["Question NOT : les majuscules ne sont jamais citées.","Exigé : « at least twelve characters ».","Exigé : « including one number ».","Exigé : « and one symbol »."],
["« will be temporarily locked out of the system » = ne pourront plus y accéder.",NT,NT,"Ils devront contacter le support, pas suivre une session."]);
ex7(9,["« Coworking Space… flexible desks, private offices » : espace de travail partagé.","Piège : le café est offert aux membres, ce n'est pas un café.",NT,NT],
["« Monthly membership: $250 (includes 5 hours of meeting room use) ».","Le bureau privé est une formule à part (dès 800 $).",NT,NT],
["« New members who sign up before May 31 get their first week free ».","La visite se réserve en ligne, sans avantage associé.",NT,NT]);
ex7(10,["« just finishing the inspection. The fabric samples look great ».",NT,NT,NT],
["Livraison le 18, défilé le 17 : il faut la livraison anticipée du 15 (avec supplément).","Le défilé est maintenu.","Elle ne discute pas le supplément.","Au contraire : « The fabric samples look great »."],
["« Got it. I'll arrange it before I leave » : il demande la livraison du 15.",NT,NT,NT]);
ex7(11,["« will launch a range of plant-based frozen meals » : nouveaux produits.",NT,NT,NT],
["« The decision follows a customer survey… nearly 60 percent… ».",NT,NT,NT],
["« Brightwater will invest $12 million in its Dayton factory ».",NT,NT,NT],
["« will first be available in supermarkets in the Midwest ».","Piège : national seulement ENSUITE (« before being distributed nationally »).",NT,NT]);
ex7(12,["« as we thank our clients for another successful year ».",NT,NT,NT],
["« The Market Outlook for Next Year » = perspectives économiques.","Le jazz est l'animation de la soirée.","L'hôtel est le lieu.",NT],
["« Each invitation admits two guests ».",NT,NT,"Elle est destinée aux clients."]);
ex7(13,["« for April through September » : saisonnier.","Expérience préférée, aucun diplôme exigé.","Piège : d'avril à septembre seulement.",NT],
["« My classes end in mid-May » : il étudie encore.","Il y a travaillé l'été dernier.",NT,NT],
["Question croisée : en avril il ne travaille que le week-end (doc 2) et le week-end paie 20 $/h (doc 1).","Piège : 18 $ = tarif en semaine.",NT,NT],
["« I have had my driver's license for three years » ; le permis est exigé.","L'annonce demande 25 kg, et il n'en parle pas.","Il est encore étudiant.","Il a travaillé dans une pépinière, pas chez Greenleaf."]);
ex7(14,["« our renovated swimming pool and fitness center will reopen ».",NT,NT,"Le coach existe déjà ; rien sur un recrutement."],
["« now open 24 hours a day » = jour et nuit.","Piège : la réouverture a lieu un lundi, rien ne dit qu'il ferme le lundi.","Piège : la règle des moins de 14 ans concerne la PISCINE et exige seulement un adulte.","La séance de coaching est gratuite, rien sur un tarif."],
["« book a free 30-minute session… at the front desk ».",NT,NT,"Piège : à l'entrée de la piscine, on trouve les serviettes."]);
ex7(15,["Elle répond à son intérêt (« Thank you for your interest in renting a booth ») en donnant tarifs et conditions.","Aucun paiement n'a encore été fait.",NT,NT],
["« Corner booths, which receive more visitor traffic » = plus de visiteurs.","Toutes les tailles indiquées sont 3 × 3 m.","Tous les stands ont le même mobilier.",NT],
["« Exhibitors who register before January 15 will receive a 10% discount ».",NT,NT,NT],
["« Therefore » (donc) annonce une conséquence de l'attribution dans l'ordre des paiements → juste après, en [4].","[1] suit la présentation de l'événement : pas de cause à « Therefore ».","[2] suit les prix des stands d'angle.","[3] suit la réduction : « réservez tôt pour un bon emplacement » ne découle pas d'une réduction."]);
ex7(16,["« The seafood pasta was outstanding… portions were generous » : c'est la nourriture qu'elle loue le plus.",NT,NT,NT],
["« we waited almost 30 minutes for our table ».",NT,NT,"Au contraire : « Paul, was friendly »."],
["« offered us free coffee » = boisson offerte.","Le café est offert, ce n'est pas une remise sur l'addition.",NT,NT],
["Elle y est allée un samedi et reviendra en semaine « when it's less busy » : le week-end est plus chargé.","Elle avait justement une réservation.","Le dessert a été recommandé, ce n'est pas la spécialité.",NT]);
ex7(17,["« I will be visiting our Glasgow branch » : déplacement professionnel.",NT,NT,"Elle demande à la suivre plus tard."],
["Doc 3 : répétée le 20 octobre « at the same time » ; doc 1 : 14 h – 17 h.","Piège : date d'origine, pendant son déplacement.","Piège : bon jour, mais horaire de la formation « data protection ».","C'est la session anti-fraude."],
["Doc 3 : la salle 3 est en travaux, « that session will take place in Room 4 ».","Elle est complète, pas annulée.","Elle reste le vendredi.","Piège : « The Friday session is full »."],
["« Room 3 is now under renovation ».",NT,NT,NT]);
ex7(18,["« Due to rising paper and delivery costs » = coûts de production.",NT,NT,NT],
["« will increase from $15 to $18 ».","Ancien prix.","Prix de l'abonnement numérique.","Piège : 18 + 9, deux abonnements additionnés."],
["« their first three months for free ».",NT,NT,NT]);
ex7(19,["« lunch for our board meeting ».",NT,NT,NT],
["« vegetarian options for four of them ».","Piège : 1 = le repas sans gluten.","Piège : 14 = le total des personnes.",NT],
["Croisement : doc 1 « 9th floor » + doc 2 « above the 5th floor requires an additional $10 fee ».",NT,"Livraison à 11 h 30 pour midi : c'est leur proposition, pas une demande.","L'entrée de service est une consigne d'accès."],
["« As a returning customer » = déjà client.",NT,"14 = les participants à la réunion, pas l'effectif.","Piège : Grant Street est l'entrée de service de l'immeuble, pas une adresse propre."]);
ex7(20,["« the 15th annual City Half Marathon » : 15e édition.","« Runners of all levels ».","Départ et arrivée à Lakeside Park.","Sunday, April 27."],
["Après le 31 mars, le tarif passe à 60 $ (10 avril > 31 mars).","Piège : tarif avant le 31 mars.",NT,"21 = la distance en km."],
["« Part of the registration fee will be donated to the Children's Hospital ».",NT,NT,NT]);
ex7(21,["« The packaging machine on line 3 stopped again ».","Il est question d'un retard possible, pas d'un colis perdu.",NT,NT],
["Il vient vérifier la machine (« until I check it ») : technicien.","Briggs prévient l'entrepôt ; Zhang ne fait pas partie de l'entrepôt.",NT,NT],
["Réponse à la proposition de Zhang (« move today's orders to line 2 ») : la ligne 2 est pleine, donc c'est impossible.",NT,NT,NT],
["« I'll let the warehouse know the shipment may be late ».","Il l'a déjà redémarrée deux fois.","Impossible : la ligne 2 est pleine.",NT]);
ex7(22,["« Excellent » pour la rapidité et l'amabilité, + « staff were very welcoming… under 15 minutes ».","Rapport qualité/prix : seulement « Fair ».","Piège : les vitres arrière avaient encore des taches.",NT],
["« still some spots on the back windows ».","Au contraire : moins de 15 minutes.",NT,"Au contraire : « very welcoming »."],
["« I may try the standard wash next time » = formule moins chère.","Il parle d'une autre FORMULE, pas d'une autre station.",NT,NT]);
ex7(23,["Doc 2 : « Item: Model B × 2 ».","Modèle eau froide seulement.","Piège : le modèle C est celui qu'ils veulent MAINTENANT.","N'existe pas."],
["Ils passent au modèle C (eau gazeuse) et en veulent toujours deux : 2 × 390 $ = 780 $.","Piège : 2 × 240 $ = commande d'origine.","Une seule unité.","Prix d'un modèle B."],
["« Free installation for orders of two or more units » et ils en commandent deux.",NT,"Le prix du modèle ne compte pas, c'est le nombre d'unités.",NT],
["« May 6 is a holiday for us » : bureau fermé.",NT,NT,NT]);
// nouvelles unités (data5.js)
ex7(24,["Toute la discussion prépare la présentation Hartley Foods (horaires, chiffres, salle).",NT,"Les chiffres viennent de la comptabilité ; personne n'est embauché.",NT],
["« I'm still waiting for figures from accounting » : un autre service.",NT,NT,NT],
["Réponse à « could you also book the large meeting room? » : « Considère que c'est fait » = je la réserve.","C'est M. Becker qui finit sa partie.","Personne ne lui demande d'appeler Hartley.","Elle vient d'envoyer les chiffres, mais le message de 9 h 09 répond à la demande de salle."]);
ex7(25,["« The annual safety inspection… will take place on Thursday, June 12 ».",NT,NT,NT],
["« any damaged tools are reported to your supervisor before Wednesday ».","Les inspecteurs visitent ; on ne demande pas de les rencontrer.",NT,"M. Martins reçoit les questions, ce n'est pas une obligation."],
["« must do so by Monday, June 9 ».",NT,"Piège : le 12 est le jour de l'inspection.",NT],
["« The staff cafeteria will close one hour early on the day of the inspection ».","L'usine fonctionne ; les inspecteurs visitent la production.",NT,"8 h = début de la visite des inspecteurs."]);
ex7(26,["« Corner Books will move to a larger space » : déménagement d'une librairie.","Le centre commercial est la nouvelle adresse, pas le sujet.",NT,"Les clubs de lecture sont des projets d'événements."],
["« will include a café and a children's reading area ».",NT,"Piège : c'est l'ANCIENNE adresse.","Piège : ouverture le 5 avril ; c'est la fermeture qui a lieu en mars."],
["« Now we'll finally have the room to host them » (les événements).",NT,NT,NT],
["« all books will be twenty percent off during the opening week ».",NT,NT,NT]);

// ---------- Développement des raisons courtes (affichées en phrases complètes) ----------
const EXF={
'Nom.':"est un nom (une chose, une idée) : il ne peut ni modifier un verbe, ni qualifier un autre nom comme un adjectif, ni servir de verbe.",
'Nom pluriel.':"est un nom pluriel : il ne peut ni modifier un verbe, ni qualifier un nom, ni servir de verbe.",
'Adjectif.':"est un adjectif : il qualifie un nom (devant lui, ou après be/seem) ; il ne peut ni modifier un verbe, ni remplacer un nom ou un verbe.",
'Adverbe.':"est un adverbe : il modifie un verbe, un adjectif ou un autre adverbe, jamais un nom ; il ne peut pas non plus être sujet ou complément.",
'Verbe.':"est un verbe : il ne peut pas occuper la place d'un nom, d'un adjectif ou d'un adverbe.",
'Base.':"est la base verbale (infinitif sans to) : elle ne s'emploie qu'après to, un modal (can, will, must…), make/let, ou à l'impératif.",
'Base verbale.':"est la base verbale (infinitif sans to) : elle ne s'emploie qu'après to, un modal (can, will, must…), make/let, ou à l'impératif.",
'Base sans to.':"est la base verbale sans to : la construction demande ici « to + verbe ».",
'-ing.':"est en -ing : pour en faire un verbe conjugué il faudrait l'auxiliaire be, et il ne peut suivre ni to (infinitif) ni un modal.",
'-ing : actif.':"est en -ing, donc actif : or le sujet SUBIT l'action ici, il faut le participe passé (passif).",
'-ing : actif, sens faux.':"est en -ing, donc actif : or le sujet SUBIT l'action ici, il faut le participe passé (passif).",
'Participe passé.':"est un participe passé : il ne s'emploie qu'après have (temps composés) ou be (passif), ce qui ne correspond pas à cette place.",
'Forme conjuguée.':"est déjà conjugué (présent avec -s) : impossible ici, la phrase demande une autre forme (base, to + verbe, -ing…).",
'Forme conjuguée après is.':"est un verbe conjugué : il ne peut pas suivre directement is.",
'Présent.':"est au présent : ce temps ne correspond pas aux indices de temps de la phrase.",
'Présent progressif.':"est au présent progressif : ce temps ne correspond pas aux indices de temps de la phrase.",
'Futur.':"est au futur : ce temps ne correspond pas aux indices de temps de la phrase.",
'Prétérit.':"est au prétérit (passé simple) : ce temps ne correspond pas aux indices de temps de la phrase.",
"Comparatif d'adjectif.":"est un comparatif d'adjectif : il n'y a pas de « than » et la place ne demande pas d'adjectif.",
'Sujet.':"est un pronom sujet : il se place devant un verbe conjugué, pas à cet endroit.",
'Pronom complément.':"est un pronom complément (après un verbe ou une préposition) : il ne peut pas précéder un nom.",
'Pronom possessif.':"est un pronom possessif (le mien, le sien…) : il remplace un nom, il ne peut pas être suivi d'un nom.",
'Réfléchi.':"est un pronom réfléchi (myself, herself…) : il renvoie au sujet de la phrase, ce qui ne convient pas ici.",
'Nom/verbe.':"est un nom ou une base verbale : aucun des deux ne convient à cette place.",
'Pluriel inutile.':"est un pluriel inutile : le nom attendu est singulier (et indénombrable).",
'Hors sujet.':"Hors sujet : cette phrase n'a de lien ni avec ce qui précède ni avec ce qui suit.",
'Généralité.':"Simple généralité : elle ne s'enchaîne pas logiquement avec les phrases autour."};
function exR(r,w){if(!r)return r;const f=EXF[r];if(f)return /^(Hors|Simple)/.test(f)?f:'« '+w+' » '+f;
 let m=r.match(/^([\w' -]+) : non\.$/);if(m)return "« "+m[1]+" » ne forme pas cette expression : c'est une tournure figée à apprendre telle quelle (voir la bonne réponse).";
 m=r.match(/^Répond à « (.+) »\.$/);if(m)return "Cette réponse irait avec une question « "+m[1]+" », pas avec celle qui est posée.";
 return r}

// ---------- EXTENSION THÈMES (data6.js) ----------
ex2(120,"Question fermée sur le GPS → « Non, j'utiliserai mon téléphone » : non + justification.",REP+"« rental car » appelle « compact car », mais ça ne répond pas.",REP+"« rent » au passé, sans répondre à la question.");
ex2(121,"When → « Mardi prochain à 10 h ».","Répond à « Where? ».",SON+"« clean » imite « cleaning » (détartrage).");
ex2(122,"Where → « Il y a une pharmacie en face ». fill a prescription = faire exécuter une ordonnance.","Répond à « How often? » (posologie).",REP+"« prescription » appelle « doctor », mais pas un lieu.");
ex2(123,"Should we…? → « Parlons-en d'abord à notre conseiller financier » : réponse indirecte typique.",SON+"« funded » (financé) imite « fund ».","Répond à « How much? ».");
ex2(124,"Has she finished…? → « Elle l'envoie cet après-midi » = presque fini.",SON+"« Return » = rapporter (au magasin), pas « tax return » (déclaration).",REP+"« tax » répété, hors sujet.");
ex2(125,"Is it supposed to rain? → « La météo annonce du soleil » = non.","Associe la pluie au parapluie, sans répondre pour demain.","Parle du passé (ce matin), pas de demain.");
ex2(126,"How much → « Gratuits le dimanche » : réponse indirecte sur le prix.","Répond à « What time? ».","Répond à « Which exhibit? ».");
ex2(127,"Offre → « Oui, si elle est disponible ».",SON+"« viewed » (visité) imite « view » (vue).",REP+"« lake » répété, hors sujet.");
ex2(128,"Who → « Ms. Ortega et son assistant ».","Répond à « How long? ».",REP+"« trip » répété.");
ex2(129,"Why → « Le conducteur n'a pas eu le temps de faire le plein ».",REP+"« car » répété ; ne donne pas de raison.",SON+"« gas station » associé au réservoir, mais donne une direction.");
ex2(130,"Can I…without an appointment? → « Seulement en cas d'urgence ».",SON+"« see » au sens de se revoir.",REP+"« doctor » répété.");
ex2(131,"Which bank → réponse indirecte : « Je les comparerais en ligne ».",SON+"« interesting » imite « interest rate ».","Répond à « Where? », et ne dit pas laquelle est la meilleure.");
ex2(132,"Did you check…? → « Oui, ce sera calme toute la semaine ».","Répond à « How long? ».",REP+"« booked » répété avec un autre objet.");
ex2(133,"How long → « Environ quatre-vingt-dix minutes ».",SON+"« long » au sens de longueur.","Parle du guide, pas de la durée.");
ex2(134,"Question négative → « La pièce a été annulée » (donc non).",REP+"« theater » répété.",SON+"« play » = jouer (au tennis) vs « play » = pièce de théâtre.");
ex3(46,["« I have a reservation… a compact car for three days » + « counter » : comptoir de location.","« parking » n'est jamais le lieu de la scène.",NM,NM],
["Plus de petites voitures : on lui donne une intermédiaire « at the same price » → le prix de la compacte, 35 $.","Piège : prix normal de la Midsize, or elle est au prix de la compacte.","Prix de la Full-size.","Prix du monospace."],
["« she'll need to show her driver's license ».","Au contraire : « Not at all » (aucun problème).",NM,"Il y a des frais (fee), pas une caution (deposit)."]);
ex3(47,["« Could I see the doctor today? » : prendre rendez-vous.",NM,NM,NM],
["« there's an opening at four fifteen » / « Four fifteen is fine ».","Piège : « this morning » est complet.",NM,"Piège : « ten minutes early » donne 16 h 05, pas 10 h 15."],
["« please come ten minutes early ».",NM,"Seulement sa carte d'assurance ; le formulaire se remplit sur place.",NM]);
ex3(48,["Ordonnance, médicament générique, assurance : elle travaille en pharmacie.","Le médecin a prescrit ; elle ne l'est pas.",NM,"Piège : elle PARLE d'assurance mais n'en vend pas."],
["« There's a generic version that… costs much less » = moins cher.",NM,NM,NM],
["Il est sûr que Laura acceptera le changement de médicament : « won't mind » = ça ne la dérangera pas.",NM,"C'est lui qui vient chercher le médicament.","Au contraire, il affirme qu'elle sera d'accord."]);
ex3(49,["Il conseille obligations, fonds, portefeuille : conseiller financier.",NM,NM,"Rien sur les impôts ou la comptabilité."],
["« I'd like to start saving for retirement ».",NM,NM,NM],
["« I'll prepare a written plan and e-mail it to you by Friday ».",NM,NM,NM]);
ex3(50,["Elle prépare sa déclaration d'impôts (tax return) : comptable.","Il est question de voyages d'affaires, mais elle ne les organise pas.",NM,NM],
["« I'm missing the receipts for your business travel ».",NM,NM,NM],
["« If you scan them and e-mail them to me… » / « I'll do it tomorrow morning ».","Elle accepte les copies, il n'a pas à venir.",NM,"Piège : les voyages sont passés."]);
ex3(51,["« We planned the company picnic ».","Piège : le marathon occupe le parc le dimanche.",NM,NM],
["Pluie le samedi (jour prévu), parc réservé le dimanche ; « the day after » = lundi, jour férié.","Vendredi n'est pas évoqué.","Piège : forte pluie ce jour-là.","Piège : le parc est réservé pour le marathon."],
["« the park is reserved for a marathon ».","Piège : c'est le samedi qu'il pleut.",NM,NM]);
ex3(52,["« are there still tickets for the four o'clock tour? » : une visite guidée.",NM,NM,NM],
["Le tour de 17 h 30 n'existe qu'en espagnol ; elle ne le prendra donc pas.","Elle ne parle pas d'apprendre.",NM,NM],
["« It's included in the price of the entrance ticket ».",NM,"Au contraire : « eight languages ».","Piège : « eight » = le nombre de langues."]);
ex3(53,["« I'll need to stay one more night » : prolonger le séjour.",NM,NM,NM],
["3 nuits réservées + 1 (« I've added the fourth night ») = 4.","Piège : la réservation d'origine.",NM,NM],
["« Just call the front desk when you land ».",NM,"Piège : 30 = la fréquence de la navette (toutes les 30 minutes).",NM]);
ex4(26,["« Residents are advised to secure outdoor furniture » (bien fixer les meubles de jardin).",NM4,"Seulement le temps de l'orage.",NM4],
["Le vent dure encore un jour : mieux vaut ne pas faire de voile pour le moment.","Le concert aura lieu avec le soleil.",NM4,NM4],
["Orages mardi, vent un jour de plus (mercredi), puis « the sun returns just in time for the outdoor concert » → jeudi, ensoleillé.","Lundi : « beautiful start », avant l'orage.","Mardi : orages.","Mercredi : encore du vent."]);
ex4(27,["« Welcome aboard the City Lights river cruise » : sur un bateau.",NM4,"Piège : l'ancienne douane, devenue musée, se voit du bateau.",NM4],
["« please remain seated at that point, as the bridge is quite low ».",NM4,"Le pont inférieur sert aux boissons.",NM4],
["« half-price entry to the art museum ».","Les boissons sont VENDUES.",NM4,NM4]);
ex4(28,["« a large scratch on the rear door » : dégât sur le véhicule.",NM4,NM4,NM4],
["« you bought our full insurance, so you won't have to pay anything ».","Piège : la rayure n'était PAS sur la fiche d'inspection.",NM4,NM4],
["« I just need you to sign a short damage report ».","Elle peut signer en ligne.",NM4,NM4]);
ex4(29,["Hausse de l'action après des bénéfices records : résultats financiers.","« Electronics » désigne l'entreprise, pas un magasin.",NM4,NM4],
["« the stock could fall again if component prices keep rising ».",NM4,NM4,NM4],
["« how small investors can build a balanced portfolio ».",NM4,NM4,NM4]);
ex4(30,["« nine to one on Saturdays » = le matin.",NM4,NM4,NM4],
["« please call our on-call dentist at 555-0187 ».",NM4,NM4,"La réservation en ligne sert aux rendez-vous normaux."],
["« your first cleaning is free! » (détartrage).",NM4,NM4,NM4]);
ex4(31,["« deductions for working from home… which expenses you can deduct » : déductions fiscales.",NM4,"Piège : un déjeuner est servi, mais ce n'est pas le sujet.",NM4],
["« please register on the intranet by Wednesday ».",NM4,NM4,"L'atelier est gratuit."],
["Il plaisante : certains se demandaient surtout s'il y aurait un repas.",NM4,NM4,NM4]);
ex5(224,"« avec le plein d'essence » : a full tank of gas.","bank = banque.","tag = étiquette.","Pluriel impossible après « a ».");
ex5(225,"« kilométrage illimité » : unlimited mileage.","milestone = étape importante.","Orthographe fautive.","Pluriel inutile : mileage est indénombrable.");
ex5(226,"« prescrira un médicament plus fort » : prescribe.","describe = décrire.","subscribe = s'abonner.","inscribe = graver.");
ex5(227,"« augmenter son dividende annuel ». Possessif + adjectif + nom.","Verbe (diviser).","division = service, division.","-ing.");
ex5(228,"« en cas de contrôle fiscal » : tax audit.","audition = audition (casting).","auditor = la personne (auditeur).","audible = audible.");
ex5(229,"« les fortes pluies » : heavy rainfall (nom).","Adjectif : il faut un nom après heavy.","Pluriel inutile (indénombrable).","Participe passé.");
ex5(230,"« n'est pas autorisée » : be permitted (passif).","Nom.","-ing : actif.","Base ou nom.");
ex5(231,"« navette gratuite » : shuttle.","shuffle = mélanger.","shutter = volet.","Participe passé.");
ex5(232,"« dans les deux semaines suivant leur retour » : within + durée.","among = parmi.","until = jusqu'à (action continue).","between = entre deux points.");
ex5(233,"« les formalités nécessaires » : paperwork (indénombrable).","Forme inexistante.","Forme inexistante.","Pas de pluriel : indénombrable.");
ex5(234,"« plus de visiteurs que prévu » : than → more.","most = superlatif.","much + indénombrable.","many sans comparatif.");
ex5(235,"« répartir ses économies » : decided to + base verbale.","Adjectif.","Nom.","Adverbe.");
ex5(236,"« ciel dégagé » : adjectif devant le nom skies.","Adverbe.","Nom (liquidation).","-ing.");
ex5(237,"« AVANT de quitter le parking ».","during + nom.","despite + nom.","whereas = alors que.");
ex5(238,"« plus tard que prévu » : late → later + than.","latest = superlatif.","lately = récemment : sens différent.","late sans comparatif devant than.");
ex6(13,["« Your reservation… is confirmed » : passif.","-ing : actif.","Nom.","Forme conjuguée après is."],
["Justifie les documents demandés : sans eux, pas de voiture.","Hors sujet.","Généralité.","Formule hors contexte."],
["otherwise = sinon : sinon, des frais de carburant.","however = opposition.","therefore = donc : illogique.","meanwhile = pendant ce temps."],
["Formule de clôture avant « Safe travels ».","Détail inutile.","Aucune facture n'est en jeu.","Contradiction : la réservation est confirmée."]);
ex6(14,["will + base verbale (offer).","-ing.","Participe passé.","Forme conjuguée."],
["« afin que les patients puissent… » : but → so that.","even though = bien que : illogique.","as if = comme si.","in case of + nom."],
["Plus d'heures d'ouverture → plus de médecins : enchaînement logique.","Détail sans rapport.","Généralité.","Contredit les nouveaux horaires du soir."],
["For questions = pour toute question.","To : non.","By : non.","On : non."]);
ex7(27,["Réunion, cotisations, bénévole : nouvelles du club.","Aucune banque n'est citée.",NT,"Le planificateur est un invité."],
["« volatile » = instable (marchés qui varient beaucoup). Question de synonyme : remplace le mot dans la phrase et vérifie le sens.","valuable = précieux : faux ami de forme.","popular = populaire.","closed = fermé."],
["« members who pay before November 1 will receive a free copy ».","Piège : la réunion est le 14 octobre, sans livre offert.",NT,"Le bénévolat concerne le site web."],
["« contact the club secretary, Joan Patel ».","Piège : c'est le poste à pourvoir.","Piège : l'invité est Owen Brooks.",NT]);
ex7(28,["« I need help preparing my first tax return ».",NT,NT,"Elle EST traductrice, elle ne propose rien."],
["« please bring your rent agreement and your bills ».",NT,NT,NT],
["Disponible tous les après-midi sauf jeudi ; il propose mardi 14 h ou jeudi 15 h → mardi.","Piège : elle n'est pas libre le jeudi.","Elle a dit « l'après-midi ».",NT],
["« strict » = exigeant, précis : les règles sont rigoureuses.","Sens contraire.","recent = récent.","unknown = inconnu."]);
ex7(29,["Doc 1 : « All rooms include breakfast ».","Seulement la chambre Deluxe.","Seulement la chambre Standard.","Piège : la voiture passe par un partenaire."],
["Doc 3 : « my conference has been extended by one day ».",NT,NT,"Au contraire, il prolonge la location."],
["Croisement : il reste maintenant 3 nuits (8 → 11) ; doc 1 : navette gratuite dès 3 nuits.",NT,NT,NT],
["Chambre Deluxe = 190 $. La remise de 15 % concerne la VOITURE, pas la chambre.","Prix de la Standard.","Piège : 190 $ − 15 %, alors que la remise s'applique à la voiture.",NT]);
ex7(30,["Les piscines restent ouvertes jusqu'à 21 h au lieu de 19 h.",NT,"« Admission prices will not change ».",NT],
["« responds to a petition signed by more than 2,000 residents ».",NT,NT,NT],
["« covered by the parks budget » = payé par. Synonyme : remplace « covered » par « paid for » dans la phrase.","hidden = caché (autre sens de cover).","protected = protégé.","reported = relaté (couvrir un événement)."],
["Les candidatures concernent l'embauche des 12 étudiants → juste après, en [2].","[1] suit la pétition : pas d'embauche encore évoquée.","[3] suit le coût.","[4] suit les prix d'entrée."]);
ex7(31,["« next week's site visit in Lyon » : déplacement professionnel.",NT,NT,NT],
["Cinq personnes avec du matériel : une petite voiture ne suffit pas (won't do = ne fera pas l'affaire).",NT,NT,NT],
["« Our corporate rate » = tarif négocié par l'entreprise.","C'est le minivan interne qui est pris par l'équipe commerciale.",NT,NT],
["« They'll drop it off Monday at 8 ».",NT,NT,NT]);
ex7(32,["« Impressionist paintings » = peintures.",NT,NT,NT],
["Ses cours finissent à 17 h ; le musée ferme à 18 h, sauf le jeudi (21 h) → jeudi.","Fermé le lundi (ouvert du mardi au dimanche).","Visite guidée le samedi à 11 h, mais pas le soir.","Le mardi, fermeture à 18 h : trop juste."],
["Tarif étudiant : 10 $.","Tarif adulte.","Gratuit seulement pour les moins de 12 ans.","Piège : 15 = le nombre d'étudiants."],
["« Could the guided tour be arranged at that time as well? » = visite guidée à un autre horaire.",NT,NT,NT]);
ex7(33,["« Due to a forecast of heavy snow… precautions ».",NT,NT,NT],
["« move their cars to the north side of the lot on Friday evening ».","Le sel est pour ceux qui le souhaitent.",NT,"Les lumières s'allument toutes seules."],
["« treat their own balconies » = traiter (mettre du sel), appliquer un produit.","pay for (I'll treat you = je t'invite) : autre sens.","invite : autre sens.","discuss : faux."],
["Question NOT : aucune navette n'est mentionnée.","Mentionné : « emergency lights ».","Mentionné : « Snow will be cleared ».","Mentionné : « rear stairs, which may become icy »."]);
// ---------- PARTIE 1 : nouvelles photos ----------
ex1(34,["« hand something to someone » = tendre quelque chose à quelqu'un : l'employée tend les clés au client.","Piège du thème : on est dans une agence de location, mais personne ne gare de voiture.","Elle ne tape pas sur un clavier.","« are being made » = en train d'être fabriquées : personne ne fabrique de clés."]);
ex1(35,["« fill up » = faire le plein : il tient le pistolet de la pompe près de la voiture. « vehicle » est le synonyme de « car », typique du TOEIC.","Il ne lave pas la voiture.","Aucune réparation, et ce n'est pas un garage.","Il est à l'extérieur, il ne monte pas dans la voiture."]);
ex1(36,["« hold an umbrella » = tenir un parapluie : les trois personnes en tiennent un.","Aucune porte sur la photo.","Personne ne vend de parapluies.","Rien n'indique un arrêt de bus : piège d'interprétation."]);
ex1(37,["« point at » = montrer du doigt : il désigne un tableau.","Le tableau est déjà accroché : il ne l'accroche pas.","Le banc est vide : personne n'est assis.","« is being taken down » = en train d'être décroché : action fausse."]);
ex1(38,["« pull a suitcase » = tirer une valise : elle la tire derrière elle.","Elle est dans le terminal, elle n'embarque pas.","Elle ne soulève pas la valise.","Personne ne charge de bagages dans un avion."]);
ex1(39,["« has been made » (present perfect passif) = le lit est fait. Parfait quand la photo ne montre personne.","Personne ne plie de draps.","Les oreillers sont sur le lit, pas sur un canapé, et personne ne les dispose.","Le lit est vide : personne ne dort."]);
ex1(40,["« use a machine » = utiliser une machine. Le TOEIC remplace souvent l'objet précis (ATM) par un mot général.","Il ne répare rien : il appuie sur les touches.","On ne voit pas d'argent dans ses mains.","« is being installed » : la machine est déjà en place."]);
ex1(41,["« stir a pot » = remuer le contenu d'une marmite.","Il ne lave pas la marmite.","Il porte son tablier, il ne l'enlève pas.","Une seule marmite, sur la cuisinière, pas sur une étagère."]);
ex1(42,["« climb a ladder » = monter à une échelle.","Il ne peint pas de fenêtre.","L'échelle est appuyée contre la maison, pas couchée par terre.","Il est sur l'échelle, pas sur le toit : piège d'interprétation."]);
ex1(43,["« jog along a path » = courir le long d'un sentier.","Les arbres existent, mais personne ne les plante.","Il court, il n'est pas assis.","« is being swept » = en train d'être balayé : personne ne balaie."]);
ex1(44,["« load paper into a printer » = mettre du papier dans l'imprimante.","Elle ne répare rien.","Elle ne lit pas : elle place la feuille.","« is being carried out » : l'imprimante reste sur la table."]);
ex1(45,["« examine a patient » = examiner un patient : il l'ausculte avec un stéthoscope.","Le patient est assis sur une table d'examen, pas allongé dans un lit d'hôpital.","Il ausculte, il n'écrit pas d'ordonnance.","Le patient est assis, pas debout dans une salle d'attente."]);

// Corrections écrites avec les questions (data7.js, data8.js…)
if(typeof EXQ!=='undefined')Object.assign(EX,EXQ);
