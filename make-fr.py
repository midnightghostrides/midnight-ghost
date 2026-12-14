# Builds the French page (src-fr.html) and French share card (og-fr.html)
# from the English sources. Every English string must be found exactly once,
# so if src.html changes, this script stops and says which string to update.
# Run by build.sh; no need to run it by hand.
import json, re, sys
from pathlib import Path

HERE = Path(__file__).parent
BASE = "https://midnight-ghost.vercel.app"
NB = " "


def T(x):
    """French typography: non-breaking spaces before : ; ? ! and inside « »."""
    for a, b in ((" :", NB + ":"), (" ;", NB + ";"), (" ?", NB + "?"), (" !", NB + "!"), ("« ", "«" + NB), (" »", NB + "»")):
        x = x.replace(a, b)
    return x


def swap(s, pairs):
    for en, fr in pairs:
        n = s.count(en)
        if n != 1:
            sys.exit(f"make-fr: expected 1 match, found {n}: {en[:80]!r}")
        s = s.replace(en, T(fr))
    return s


def block(s, start, end, new):
    i = s.find(start)
    j = s.find(end, i + len(start))
    if i < 0 or j < 0 or s.count(start) != 1:
        sys.exit(f"make-fr: block not found: {start!r}")
    return s[:i] + T(new) + s[j + len(end):]


# ---------- AI video lab block ----------
LAB_FR = {
    "AI video lab: from a flat logo to a 3D ride": "Labo vidéo IA : d’un logo plat à une balade en 3D",
    "Ride 001 was made end to end by the AI agent, then rebuilt. The first version kept the logo flat: a tube-drawn bike with no spokes, pedals or chain, and a ghost floating beside it. The brief was rewritten, every shot regenerated in four variants, the best picked by frame review, and only then animated.": "Ride 001 a été réalisé de bout en bout par l’agent IA, puis refait. La première version gardait le logo à plat : un vélo dessiné en tubes, sans rayons, pédales ni chaîne, et un fantôme qui flottait à côté. Le brief a été réécrit, chaque plan régénéré en quatre variantes, la meilleure choisie image par image, et seulement ensuite animée.",
    "Before · after: the same street shot in v1 and v2": "Avant · après : le même plan de rue en v1 et en v2",
    "1 · Mascot</b>Flat vector logo, the character reference": "1 · Mascotte</b>Logo vectoriel plat, la référence du personnage",
    "2 · v1 key frame</b>Higgsfield: logo dropped into a scene, still flat": "2 · Image clé v1</b>Higgsfield : le logo posé dans une scène, encore plat",
    "3 · v1 motion</b>Kling: it moves, but the bike has no real parts": "3 · Mouvement v1</b>Kling : ça bouge, mais le vélo n’a pas de vraies pièces",
    "4 · First 3D pass</b>Nano Banana 3: a real bike, but the ghost floats": "4 · Premier passage 3D</b>Nano Banana 3 : un vrai vélo, mais le fantôme flotte",
    "5 · Refined key frame</b>Seated, contact shadows, volumetric light": "5 · Image clé affinée</b>Assis sur la selle, ombres de contact, lumière volumétrique",
    "6 · v2 motion</b>Kling 4.0: pedalling, spinning spokes, moving shadows": "6 · Mouvement v2</b>Kling 4.0 : il pédale, les rayons tournent, les ombres bougent",
    "28 key frames and 5 clips for one 18-second reel.": "28 images clés et 5 clips pour une bande de 18 secondes.",
    "The result: Ride 001 in 3D": "Le résultat : Ride 001 en 3D",
    "Ride 001 · 3D reel · 18 s · sound on</b>Nano Banana 3 key frames, Kling 4.0 motion, ElevenLabs music and night sounds": "Ride 001 · bande 3D · 18 s · avec le son</b>Images clés Nano Banana 3, mouvement Kling 4.0, musique et sons de nuit ElevenLabs",
    "Shorts · 9:16": "Shorts · 9:16",
    "B-roll · the ride": "Plans de coupe · la balade",
}


def lab_fr(s):
    i, j = s.find("<!-- lab:start -->"), s.find("<!-- lab:end -->")
    if i < 0 or j < 0:
        sys.exit("make-fr: lab block not found")
    part = s[i:j]
    for en, fr in LAB_FR.items():
        if part.count(en) != 1:
            sys.exit(f"make-fr: lab string not found once: {en[:60]!r}")
        part = part.replace(en, T(fr))
    return s[:i] + part + s[j:]


SOCIAL_FR = {
    "Social media: where the ghost rides": "Réseaux sociaux : là où roule le fantôme",
    "Long rides on YouTube, short clips on TikTok. Same handle everywhere: @midnightghostrides.": "Les longues balades sur YouTube, les clips courts sur TikTok. Le même identifiant partout : @midnightghostrides.",
    "<b>YouTube · English</b><span>Full night rides and 3D reels. Ride 001 is live.": "<b>YouTube · anglais</b><span>Balades de nuit complètes et bandes 3D. Ride 001 est en ligne.",
    "<b>YouTube · French</b><span>The French twin channel: Fantôme de Minuit.": "<b>YouTube · français</b><span>La chaîne jumelle en français : Fantôme de Minuit.",
    "Short vertical rides and 3D clips, AI-labelled.": "Balades verticales courtes et clips 3D, signalés comme IA.",
}


def social_fr(s):
    i, j = s.find("<!-- social:start -->"), s.find("<!-- social:end -->")
    if i < 0 or j < 0:
        sys.exit("make-fr: social block not found")
    part = s[i:j]
    for en, frx in SOCIAL_FR.items():
        if part.count(en) != 1:
            sys.exit(f"make-fr: social string not found once: {en[:60]!r}")
        part = part.replace(en, T(frx))
    return s[:i] + part + s[j:]

PLAY_FR = {
    "<h2>Play: Midnight Ghost Ride</h2>": "<h2>Jouer : Midnight Ghost Ride</h2>",
    "An endless night ride, built end to end with an AI agent: one HTML file, art and synth sound drawn in code, no libraries. Jump barriers and running cats, duck bats and drones, launch off ramps, chain moon orbs into combos and grab shields, magnets and double jumps. Every 500 points: ghost mode and a new zone, from rain to a blackout lit only by your headlight. Race a replay of your best run, deliver khachapuri for Pain et Pinot, play the Daily Ride, unlock rider colors and install it as an app.":
        "Une balade nocturne sans fin, construite de A à Z avec un agent IA : un seul fichier HTML, graphismes et son synthétisé dessinés en code, sans bibliothèque. Saute les barrières et les chats qui courent, esquive chauves-souris et drones, décolle sur les tremplins, enchaîne les orbes de lune en combos et attrape boucliers, aimants et doubles sauts. Tous les 500 points : mode fantôme et une nouvelle zone, de la pluie à une panne de courant où seul ton phare éclaire la route. Affronte le fantôme de ta meilleure course, livre des khachapuris pour Pain et Pinot, joue la course du jour, débloque des couleurs et installe-le comme une appli.",
    'title="Midnight Ghost Ride, playable game"': 'title="Midnight Ghost Ride, jeu jouable"',
    "</kbd> jump</span>": "</kbd> sauter</span>",
    "</kbd> duck</span>": "</kbd> se baisser</span>",
    "</kbd> mute</span>": "</kbd> couper le son</span>",
    "Phone: tap to jump, swipe down to duck": "Téléphone : touche pour sauter, glisse vers le bas pour se baisser",
    ">Play full screen<": ">Jouer en plein écran<",
    ">Also on GitHub Pages<": ">Aussi sur GitHub Pages<",
}


def play_fr(s):
    i, j = s.find("<!-- play:start -->"), s.find("<!-- play:end -->")
    if i < 0 or j < 0:
        sys.exit("make-fr: play block not found")
    part = s[i:j]
    for en, frx in PLAY_FR.items():
        if part.count(en) != 1:
            sys.exit(f"make-fr: play string not found once: {en[:60]!r}")
        part = part.replace(en, T(frx))
    return s[:i] + part + s[j:]



CLIENT_FR = {
    '<h2>Client work: Pain et Pinot</h2>': '<h2>Travail client : Pain et Pinot</h2>',
    'A full website for a Georgian restaurant and wine bar, built end to end and live at painetpinot.fr.': 'Un site complet pour un restaurant géorgien et bar à vins, construit de A à Z et en ligne sur painetpinot.fr.',
    '<b>The site</b>': '<b>Le site</b>',
    'Seven languages: story, wine cellar, table booking form and FAQ. Next.js and TypeScript.': 'Sept langues : histoire, cave à vins, formulaire de réservation et FAQ. Next.js et TypeScript.',
    'Every dish with photo, price and the 14 EU allergens. Installable as an app that works offline, readable by AI assistants through llms.txt.': 'Chaque plat avec photo, prix et les 14 allergènes européens. Installable comme une appli qui marche hors ligne, lisible par les assistants IA grâce à llms.txt.',
    '<b>In the game</b>': '<b>Dans le jeu</b>',
    'The client rides along in Midnight Ghost Ride: a rooftop sign in its cream and brick red, topped by a steaming pixel Adjarian khachapuri.': 'Le client roule aussi dans Midnight Ghost Ride : une enseigne sur un toit, crème et rouge brique, surmontée d’un khachapuri adjarien en pixels tout fumant.',
    'alt="Pain et Pinot home page"': 'alt="Page d’accueil de Pain et Pinot"',
    'alt="Pain et Pinot menu page"': 'alt="La carte de Pain et Pinot"',
    'alt="Pain et Pinot sign with a pixel khachapuri on a rooftop in Midnight Ghost Ride"': 'alt="Enseigne Pain et Pinot avec un khachapuri en pixels sur un toit dans Midnight Ghost Ride"',
}


def client_fr(s):
    i, j = s.find("<!-- client:start -->"), s.find("<!-- client:end -->")
    if i < 0 or j < 0:
        sys.exit("make-fr: client block not found")
    part = s[i:j]
    for en, frx in CLIENT_FR.items():
        if part.count(en) != 1:
            sys.exit(f"make-fr: client string not found once: {en[:60]!r}")
        part = part.replace(en, T(frx))
    return s[:i] + part + s[j:]

MERCH_FR = {
    '<h2>Merch: Drop 01</h2>': '<h2>Merch : Drop 01</h2>',
        'Design preview of the first Midnight Ghost drop: hoodies, tees, beanie and socks, plus everyday things to ride, work and drink coffee with: mugs, pens, stickers, pins, totes, phone cases, bottles, caps, keychains, notebooks, mouse pads and reflective bands. Tap the small pictures to see more views. Not on sale yet: the shop opens soon.': 'Aperçu du premier drop Midnight Ghost : hoodies, t-shirts, bonnet et chaussettes, plus des objets du quotidien pour rouler, travailler et boire un café : mugs, stylos, stickers, pins, tote bags, coques de téléphone, gourdes, casquettes, porte-clés, carnets, tapis de souris et bandes réfléchissantes. Touche les petites images pour voir d’autres vues. Pas encore en vente : la boutique ouvre bientôt.',
    'Ceramic 11 oz mug with the pixel ghost wrapped round the side. Coffee before the night ride.': 'Mug en céramique de 33 cl, le fantôme pixel tout autour. Un café avant la balade de nuit.',
    'Click pens in black, white and violet, each with a little pixel ghost on the clip.': 'Stylos à bouton noir, blanc et violet, chacun avec un petit fantôme pixel sur l’agrafe.',
    'Weatherproof vinyl for your bike, laptop or helmet: game badge, skyline, ghost, moon and rider.': 'Vinyle résistant aux intempéries pour ton vélo, ton ordi ou ton casque : badge du jeu, ville, fantôme, lune et cycliste.',
    'Gold-edged enamel pins: the ghost, the moon and the rider.': 'Pins émaillés bordés d’or : le fantôme, la lune et le cycliste.',
    'Heavy cotton tote with the game badge or the night skyline.': 'Tote bag en coton épais avec le badge du jeu ou la ville de nuit.',
    'Glossy case with the night skyline and the riding ghost.': 'Coque brillante avec la ville de nuit et le fantôme à vélo.',
    "Squeeze bottle with a cyan cap, sized for a bike's bottle cage.": 'Gourde souple au bouchon cyan, faite pour le porte-bidon du vélo.',
    'Black dad cap with the embroidered pixel ghost.': 'Casquette noire avec le fantôme pixel brodé.',
    'Acrylic ghost for your keys. Switch the lights off and it glows.': 'Fantôme en acrylique pour tes clés. Éteins la lumière : il brille.',
    'Dotted A5 notebook for routes, ideas and ride logs.': 'Carnet A5 en pointillés pour les itinéraires, les idées et les carnets de route.',
    "Wide pad with the Midnight Ghost Ride skyline: bet you can't hit 500.": "Grand tapis avec la ville de Midnight Ghost Ride : bet you can't hit 500.",
    'Snap it round your arm or ankle: it shines bright in car headlights on night rides.': 'Clipse-la au bras ou à la cheville : elle brille dans les phares des voitures pendant les balades de nuit.',
    '"mcol">3 colours<': '"mcol">3 couleurs<',
    '"mcol">6 die-cut<': '"mcol">6 découpés<',
    '"mcol">Set of 3<': '"mcol">Lot de 3<',
    '"mcol">Natural · Black<': '"mcol">Naturel · Noir<',
    '"mcol">Gloss<': '"mcol">Brillante<',
    '"mcol">Glow in the dark<': '"mcol">Brille dans le noir<',
    '"mcol">A5 dotted<': '"mcol">A5 pointillés<',
    '"mcol">Game edition<': '"mcol">Édition jeu<',
    '"mcol">Snap band<': '"mcol">Bande clipsable<',
    'Design previews. Print files are ready for print-on-demand.': 'Aperçus de design. Les fichiers d’impression sont prêts pour l’impression à la demande.',
    'Heavyweight black fleece. Pixel ghost on the chest, the night-ride skyline on the back, rider mark on the side.': 'Molleton noir épais. Fantôme pixel sur la poitrine, la ville de nuit dans le dos, le logo du cycliste sur le côté.',
    'Pixel ghost and MIDNIGHT GHOST on the chest, woven neck label. The black one carries the skyline on the back.': 'Fantôme pixel et MIDNIGHT GHOST sur la poitrine, étiquette tissée au col. Le noir porte la ville de nuit dans le dos.',
    'Cuffed knit with the round rider patch: ghost on a bike under the moon.': 'Bonnet à revers avec l’écusson rond : le fantôme à vélo sous la lune.',
    'All-over ghosts, moons and bikes, cyan and pink cuff stripes.': 'Fantômes, lunes et vélos partout, rayures cyan et rose au revers.',
    "Game badge on the chest or the back: neon skyline, rider, and the dare: bet you can't hit 500.": "Badge du jeu sur la poitrine ou dans le dos : ville néon, cycliste et le défi : bet you can't hit 500.",
    'Pixel rider and MIDNIGHT GHOST RIDE, straight from the game.': 'Le cycliste pixel et MIDNIGHT GHOST RIDE, tout droit sortis du jeu.',
    '"mcol">Black · White<': '"mcol">Noir · Blanc<',
    '"mcol">White · Black<': '"mcol">Blanc · Noir<',
    '"mcol">Black<': '"mcol">Noir<',
}

MERCH_VIEWS_FR = {'Front': 'Face', 'Back': 'Dos', 'Side': 'Profil', 'Black': 'Noir', 'White': 'Blanc', 'Black, back': 'Noir, dos', 'White, back': 'Blanc, dos', 'Natural': 'Naturel', 'Set': 'Lot', 'Pack': 'Pack', 'Day': 'Jour', 'Lights off': 'Lumière éteinte', 'Cover': 'Couverture', 'Top': 'Dessus', 'In headlights': 'Dans les phares'}


def merch_fr(s):
    i, j = s.find("<!-- merch:start -->"), s.find("<!-- merch:end -->")
    if i < 0 or j < 0:
        sys.exit("make-fr: merch block not found")
    part = s[i:j]
    for en, frx in MERCH_FR.items():
        if part.count(en) < 1:
            sys.exit(f"make-fr: merch string not found: {en[:60]!r}")
        part = part.replace(en, T(frx))
    for en, frx in MERCH_VIEWS_FR.items():
        part = part.replace(f'title="{en}"', f'title="{frx}"').replace(f'class="vh">{en}<', f'class="vh">{frx}<').replace(f', {en.lower()}"', f', {frx.lower()}"')
    return s[:i] + part + s[j:]


# ---------- role data (shared by the table and the JSON-LD) ----------
ROLES = [
    ["Construire"],
    ["AI Engineer", "Construit des produits sur des modèles : API, appels d’outils, recherche documentaire et déploiement.", "Interfaces typées, gestion des erreurs, pensée système."],
    ["Agent Engineer", "Conçoit des agents qui planifient et agissent via des outils comme des serveurs MCP, des navigateurs et des API.", "Boucles d’événements, machines à états, contrats d’interface."],
    ["Retrieval (RAG) Engineer", "Relie les modèles aux connaissances d’une organisation : découpage, embeddings, recherche et classement.", "Structures de données et algorithmes de recherche."],
    ["LLMOps / MLOps Engineer", "Fait tourner les modèles en production et surveille coût, latence, qualité et versions.", "Profilage, budgets de performance, discipline de livraison."],
    ["Machine Learning Engineer", "Entraîne et affine les modèles, et construit les chaînes de données qui les alimentent.", "Code numérique ; PyTorch et CUDA reposent sur le C++."],
    ["AI Infrastructure Engineer", "Gère des clusters GPU et des serveurs d’inférence, et optimise les noyaux de calcul.", "C++ et optimisation bas niveau, utilisés tels quels."],
    ["Qualité et sécurité"],
    ["AI Evaluation Engineer", "Écrit des suites de tests qui mesurent la performance des modèles et des agents.", "Tests unitaires et suites de non-régression."],
    ["AI Red Teamer", "Attaque les systèmes d’IA pour trouver défaillances, jailbreaks et failles d’injection de prompt.", "Culture de la sécurité, validation des entrées."],
    ["AI Safety Researcher", "Étudie et oriente le comportement des modèles, et la façon de les garder fiables.", "Débogage rigoureux et raisonnement formel."],
    ["Produit et design"],
    ["AI Solutions Architect", "Conçoit la place de l’IA dans les systèmes existants d’une organisation.", "Expérience de l’architecture et de l’intégration."],
    ["Forward Deployed Engineer", "Travaille au sein de l’équipe d’un client pour livrer des solutions d’IA sous contraintes réelles.", "Livrer du logiciel face aux délais et au code existant."],
    ["AI Product Manager", "Décide quelles fonctions d’IA construire et comment les mesurer.", "Sait ce qui est simple techniquement et ce qui est difficile."],
    ["AI Interaction Designer", "Conçoit la façon dont les gens travaillent avec l’IA : parcours, étapes de relecture et passages de relais.", "Interfaces et gestion d’événements héritées de WinForms et WPF."],
    ["Création et gouvernance"],
    ["AI Workflow Designer", "Enchaîne agents IA et outils en chaînes de production reproductibles.", "Réflexes d’automatisation et de script.", 1],
    ["AI Creative Technologist", "Utilise le code et les outils génératifs pour produire des visuels de marque et des médias.", "Générer des graphismes par le code.", 1],
    ["AI Governance Lead", "Pilote la politique, les risques et la conformité de l’IA, comme l’AI Act européen.", "Rigueur des processus et documentation."],
]

FAQ = [
    ("Qui est Midnight Ghost ?", "Midnight Ghost est AI Workflow Designer et le créateur des chaînes bilingues de balades nocturnes Midnight Ghost (anglais) et Fantôme de Minuit (français). Ce portfolio présente le travail de marque et de chaîne qui les accompagne."),
    ("Le parcours de compétences Midnight Ghost est-il une certification officielle ?", "Non. C’est un parcours auto-évalué, inspiré des échelles de certification informatique par niveaux comme celles de CompTIA. Il n’est délivré ni par CompTIA ni par aucun organisme d’examen ; chaque niveau présente les preuves de projet qui le justifient. Par ailleurs, Midnight Ghost détient la vraie certification CompTIA A+, indiquée dans la section Expérience."),
    ("Quels métiers de l’IA vont au-delà de l’écriture de prompts ?", "Par exemple AI Engineer, Agent Engineer, Retrieval (RAG) Engineer, LLMOps Engineer, AI Evaluation Engineer, AI Red Teamer, AI Solutions Architect, Forward Deployed Engineer, AI Product Manager, AI Workflow Designer et AI Governance Lead. Le prompt n’est qu’une petite compétence dans chacun d’eux."),
    ("Qu’est-ce qui se transmet du C et du C++ au travail avec l’IA ?", "La rigueur sur la mémoire et les types correspond aux fenêtres de contexte et au coût en tokens ; le débogage, à l’évaluation des réponses du modèle ; l’architecture logicielle, à la conception d’agents et d’outils ; les tests unitaires, aux evals d’IA ; la lecture des erreurs du compilateur, à celle des modes d’échec des modèles."),
    ("Qu’a livré l’étude de cas Midnight Ghost ?", "Une marque bilingue complète : emblème du cycliste, palette et typographie, bannières, écrans de fin, filigrane et incrustations générés par le code, cinq modèles Canva, et deux chaînes YouTube configurées avec mots-clés, tags, langues et liens croisés."),
]

TITLE = "Midnight Ghost · Portfolio AI Workflow Designer et systèmes de marque"
DESC = "Midnight Ghost, AI Workflow Designer et créateur de systèmes de marque. Portfolio : parcours de compétences en quatre niveaux appuyé par des projets réels, la génération Y du C et C++ aux agents IA, et 16 métiers de l’IA au-delà de l’écriture de prompts."

ld = {"@context": "https://schema.org", "@graph": [
    {"@type": "WebSite", "@id": f"{BASE}/#website", "url": f"{BASE}/", "name": "Midnight Ghost", "alternateName": "Fantôme de Minuit", "inLanguage": ["en", "fr"], "publisher": {"@id": f"{BASE}/#person"}},
    {"@type": "ProfilePage", "@id": f"{BASE}/fr/#page", "url": f"{BASE}/fr/", "name": TITLE, "isPartOf": {"@id": f"{BASE}/#website"}, "mainEntity": {"@id": f"{BASE}/#person"},
     "primaryImageOfPage": f"{BASE}/og-fr.png", "datePublished": "2026-12-09", "dateModified": "2026-12-11", "inLanguage": "fr", "translationOfWork": {"@id": f"{BASE}/#page"}},
    {"@type": "Person", "@id": f"{BASE}/#person", "name": "Midnight Ghost", "alternateName": "Fantôme de Minuit", "url": f"{BASE}/", "image": f"{BASE}/apple-touch-icon.png", "jobTitle": "AI Workflow Designer",
     "description": "Créateur des chaînes bilingues de balades nocturnes Midnight Ghost / Fantôme de Minuit ; conception de workflows IA, systèmes de marque et opérations de chaîne.",
     "hasCredential": {"@type": "EducationalOccupationalCredential", "name": "CompTIA A+", "credentialCategory": "certification", "recognizedBy": {"@type": "Organization", "name": "CompTIA", "url": "https://www.comptia.org/"}},
     "knowsAbout": ["Support informatique CompTIA A+ : matériel, systèmes d’exploitation, réseaux, dépannage et sécurité", "Conception de workflows IA", "Agents IA", "Model Context Protocol", "Systèmes d’identité de marque", "Optimisation de chaînes YouTube", "Publication bilingue anglais et français", "Design génératif par le code", "Infrastructure informatique", "Câblage réseau structuré", "Vidéosurveillance et contrôle d’accès", "Supervision réseau", "Administration de serveurs", "Développement de serveurs de jeu", "Développement de jeu AAA", "Graphisme", "C++", "C#"],
     "knowsLanguage": ["en", "fr"],
     "contactPoint": {"@type": "ContactPoint", "contactType": "demandes générales", "url": f"{BASE}/fr/#contact", "availableLanguage": ["French", "English"]},
     "sameAs": ["https://www.youtube.com/@midnightghostrides", "https://www.youtube.com/@fantomedeminuitvelo", "https://www.tiktok.com/@midnightghostrides", "https://github.com/midnightghostrides", "https://midnightghostrides.github.io"]},
    {"@type": "DefinedTermSet", "@id": f"{BASE}/fr/#ai-roles", "name": "Métiers de l’IA au-delà de l’écriture de prompts", "url": f"{BASE}/fr/#roles", "inLanguage": "fr",
     "hasDefinedTerm": [{"@type": "DefinedTerm", "name": r[0], "description": r[1]} for r in ROLES if len(r) > 1]},
    {"@type": "FAQPage", "@id": f"{BASE}/fr/#faq", "inLanguage": "fr",
     "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]},
]}

s = (HERE / "src.html").read_text(encoding="utf-8")

# ---------- head ----------
s = swap(s, [
    ('<html lang="en">', '<html lang="fr">'),
    ("<title>Midnight Ghost · AI Workflow Designer & Brand Systems Portfolio</title>", f"<title>{TITLE}</title>"),
    ('content="A professional portfolio for Midnight Ghost,', 'content="Portfolio professionnel de Midnight Ghost, présenté comme une balade de nuit, des premiers cours de C et C++ aux métiers actuels de l’IA. Parcours de compétences inspiré des certifications et appuyé par des projets réels, frise de la génération Y des développeurs et tableau des métiers de l’IA au-delà de l’écriture de prompts. Couleurs de nuit, lilas et or lunaire, avec un fantôme à vélo pour emblème." data-en="'),
    ('<meta name="description" content="Midnight Ghost, AI Workflow Designer and CompTIA A+ certified IT professional: 15+ years of hands-on IT, a GTA VI credit, 13 service areas and a bilingual brand case study.">', '<meta name="description" content="Midnight Ghost, AI Workflow Designer certifié CompTIA A+ : plus de 15 ans d’informatique de terrain, un crédit sur GTA VI, 13 domaines de services et une marque bilingue.">'),
    ('<link rel="canonical" href="https://midnight-ghost.vercel.app/">', '<link rel="canonical" href="https://midnight-ghost.vercel.app/fr/">'),
    ('<link rel="alternate" type="text/markdown" title="Full text for AI assistants" href="/llms-full.txt">', '<link rel="alternate" type="text/markdown" title="Texte intégral pour les assistants IA" href="/fr/llms-full.txt">'),
    ('<meta property="og:title" content="Midnight Ghost · AI Workflow Designer & Brand Systems">', '<meta property="og:title" content="Midnight Ghost · AI Workflow Designer et systèmes de marque">'),
    ('<meta property="og:description" content="AI workflow design on top of 15+ years of IT. CompTIA A+ certified, credited on GTA VI, 13 service areas.">', '<meta property="og:description" content="La conception de workflows IA sur plus de 15 ans d’informatique. Certifié CompTIA A+, crédité sur GTA VI, 13 domaines de services.">'),
    ('<meta property="og:url" content="https://midnight-ghost.vercel.app/">', '<meta property="og:url" content="https://midnight-ghost.vercel.app/fr/">'),
    ('<meta property="og:image" content="https://midnight-ghost.vercel.app/og.png">', '<meta property="og:image" content="https://midnight-ghost.vercel.app/og-fr.png">'),
    ('content="Midnight Ghost portfolio: a ghost riding a bicycle under a crescent moon"', 'content="Portfolio Midnight Ghost : un fantôme à vélo sous un croissant de lune"'),
    ('<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="fr_FR">', '<meta property="og:locale" content="fr_FR">\n<meta property="og:locale:alternate" content="en_US">'),
    ('<meta name="twitter:title" content="Midnight Ghost · AI Workflow Designer & Brand Systems">', '<meta name="twitter:title" content="Midnight Ghost · AI Workflow Designer et systèmes de marque">'),
    ('<meta name="twitter:description" content="AI workflow design on top of 15+ years of IT. CompTIA A+ certified, credited on GTA VI, 13 service areas.">', '<meta name="twitter:description" content="La conception de workflows IA sur plus de 15 ans d’informatique. Certifié CompTIA A+, crédité sur GTA VI, 13 domaines de services.">'),
    ('<meta name="twitter:image" content="https://midnight-ghost.vercel.app/og.png">', '<meta name="twitter:image" content="https://midnight-ghost.vercel.app/og-fr.png">'),
])
# drop the English text kept in data-en by the claude:search swap
s = re.sub(r' data-en="[^"]*"', "", s, count=1)
i = s.index('<script type="application/ld+json">') + len('<script type="application/ld+json">')
j = s.index("</script>", i)
s = s[:i] + "\n" + json.dumps(ld, ensure_ascii=False, separators=(",", ":")) + "\n" + s[j:]

# ---------- page text ----------
s = swap(s, [
    ('<div class="links"><a href="#pathway">Pathway</a><a href="#play">Play</a><a href="#merch">Merch</a><a href="#generation">Generation</a><a href="#roles">AI roles</a><a href="#case">Case study</a><a href="#clients">Clients</a><a href="#social">Social</a><a href="#experience">Experience</a><a href="#services">Services</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></div>',
     '<div class="links"><a href="#pathway">Parcours</a><a href="#play">Jouer</a><a href="#merch">Boutique</a><a href="#generation">Génération</a><a href="#roles">Métiers IA</a><a href="#case">Étude de cas</a><a href="#clients">Clients</a><a href="#social">Réseaux</a><a href="#experience">Expérience</a><a href="#services">Services</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></div>'),
    ('<div class="lang" role="group" aria-label="Language"><a href="/" aria-current="true" lang="en" hreflang="en">EN</a><a href="/fr/" lang="fr" hreflang="fr" title="Version française">FR</a></div>',
     '<div class="lang" role="group" aria-label="Langue"><a href="/" lang="en" hreflang="en" title="English version">EN</a><a href="/fr/" aria-current="true" lang="fr" hreflang="fr">FR</a></div>'),
    ("AI workflow and brand systems. A millennial path that started with C and C++ and now runs through AI agents. CompTIA A+ certified.", "Workflows IA et systèmes de marque. Un parcours de la génération Y, commencé avec le C et le C++, qui passe aujourd’hui par les agents IA. Certifié CompTIA A+."),
    ('aria-label="Certificate-style summary of the Midnight Ghost credential pathway"', 'aria-label="Résumé façon certificat du parcours de compétences Midnight Ghost"'),
    ('<div class="k">Portfolio credential pathway</div>', '<div class="k">Parcours de compétences du portfolio</div>'),
    ('<div class="role">AI Workflow Designer · Brand Systems · Creator Ops</div>', '<div class="role">AI Workflow Designer · Systèmes de marque · Creator Ops</div>'),
    ("Self-assessed pathway, modelled on tiered IT certification ladders. Not issued by CompTIA or any exam body; every tier is backed by the project evidence listed on this page. The CompTIA A+ certification under Experience is separate and real.",
     "Parcours auto-évalué, inspiré des échelles de certification informatique par niveaux. Non délivré par CompTIA ni par aucun organisme d’examen ; chaque niveau s’appuie sur les preuves de projet présentées sur cette page. La certification CompTIA A+ indiquée dans Expérience est distincte et bien réelle."),
    ("<h2>Four tiers, each backed by shipped work</h2>", "<h2>Quatre niveaux, chacun prouvé par un travail livré</h2>"),
    ("Like a certification ladder, each tier lists its domains and the evidence for it. All evidence comes from building the Midnight Ghost and Fantôme de Minuit channels in English and French.",
     "Comme une échelle de certification, chaque niveau liste ses domaines et ses preuves. Toutes les preuves viennent de la création des chaînes Midnight Ghost et Fantôme de Minuit, en anglais et en français."),
    ("<h2>The generation that learned on C++ and now works with AI</h2>", "<h2>La génération qui a appris sur C++ et travaille aujourd’hui avec l’IA</h2>"),
    ("Millennials, born between 1981 and 1996, were the last generation to learn computing from the metal up. A first lesson meant a C or C++ compiler, pointers that crashed the program, and memory you had to free yourself. Then came C# and .NET, with garbage collection and Visual Studio, and the job changed for the first time.",
     "Les milléniaux, nés entre 1981 et 1996, sont la dernière génération à avoir appris l’informatique en partant de la machine. Un premier cours, c’était un compilateur C ou C++, des pointeurs qui faisaient planter le programme et une mémoire qu’il fallait libérer soi-même. Puis sont arrivés C# et .NET, avec le ramasse-miettes et Visual Studio : le métier changeait pour la première fois."),
    ("It kept changing. The web, smartphones and the cloud each rewrote what a developer did, and this generation rebuilt its skills every few years. Each wave moved the work one layer higher, from managing memory to designing systems.",
     "Il n’a plus cessé de changer. Le web, les smartphones puis le cloud ont chacun réécrit le travail du développeur, et cette génération a refait ses compétences tous les quelques ans. Chaque vague a déplacé le travail d’un cran vers le haut, de la gestion de la mémoire à la conception de systèmes."),
    ("AI is the next layer. Models now write much of the code, so the valuable skill is no longer typing syntax. It is knowing how a system should behave, testing whether it does, and directing tools to get there.",
     "L’IA est le cran suivant. Les modèles écrivent désormais une grande partie du code : la compétence qui compte n’est plus de taper la syntaxe. C’est savoir comment un système doit se comporter, vérifier qu’il le fait, et diriger les outils pour y arriver."),
    ("That is why this generation is well placed. The habits drilled in by strict compilers turn out to be the habits AI work needs.",
     "Voilà pourquoi cette génération est bien placée. Les réflexes forgés par des compilateurs exigeants sont justement ceux dont le travail avec l’IA a besoin."),
    (">What carries over from C and C++</h3>", ">Ce qui se transmet du C et du C++</h3>"),
    ("<h2>AI titles that are more than “prompter”</h2>", "<h2>Des métiers de l’IA qui vont bien au-delà du « prompteur »</h2>"),
    ("Writing prompts is one small skill inside these jobs. Here are real roles in the AI field, grouped by what they do, with what a C# or C++ background brings to each. Two of them match this portfolio's evidence.",
     "Écrire des prompts n’est qu’une petite compétence au sein de ces métiers. Voici de vrais postes du domaine de l’IA, regroupés par mission, avec ce qu’un parcours C# ou C++ apporte à chacun. Les intitulés restent en anglais, comme dans la plupart des offres d’emploi. Deux d’entre eux correspondent aux preuves de ce portfolio."),
    ("<th>Title</th><th>The job</th><th>What a C#/C++ start brings</th>", "<th>Intitulé</th><th>Le métier</th><th>Ce qu’apporte un départ en C#/C++</th>"),
    ("<h2>Case study: a bilingual night-ride brand, from brief to live channels</h2>", "<h2>Étude de cas : une marque bilingue de balades nocturnes, du brief aux chaînes en ligne</h2>"),
    ("One brief, two languages, two YouTube channels. Directed by Midnight Ghost and produced with an AI agent working through code, Canva and YouTube Studio, with every account step that needed a human done by hand.",
     "Un brief, deux langues, deux chaînes YouTube. Dirigé par Midnight Ghost et réalisé avec un agent IA travaillant par le code, Canva et YouTube Studio ; chaque étape de compte qui demandait un humain a été faite à la main."),
    ('font-weight:600">Brand palette</div>', 'font-weight:600">Palette de la marque</div>'),
    ("<h2>Questions people ask</h2>", "<h2>Questions fréquentes</h2>"),
    ("<h2>Get in touch</h2>", "<h2>Prendre contact</h2>"),
    ("For AI workflow projects, brand work, collaborations or channel questions, send a message. It goes straight to Midnight Ghost's inbox, and replies come by email, usually within a few days.",
     "Pour un projet de workflow IA, un travail de marque, une collaboration ou une question sur les chaînes, envoyez un message. Il arrive directement chez Midnight Ghost, et la réponse vient par e-mail, en général sous quelques jours."),
    ("Messages are delivered by Web3Forms. Your email address is used only to reply to you.", "Messages acheminés par Web3Forms. Votre adresse e-mail sert uniquement à vous répondre."),
    ('<input type="hidden" name="subject" value="New message from midnight-ghost.vercel.app">', '<input type="hidden" name="subject" value="New message (French page) from midnight-ghost.vercel.app">'),
    ('<input type="hidden" name="page_language" value="English">', '<input type="hidden" name="page_language" value="French">'),
    ('<label for="c-name">Name</label>', '<label for="c-name">Nom</label>'),
    ('<label for="c-email">Email</label>', '<label for="c-email">E-mail</label>'),
    ('<label for="c-topic">Topic</label>', '<label for="c-topic">Sujet</label>'),
    ("<option>Project or job offer</option>", '<option value="Project or job offer">Projet ou offre d’emploi</option>'),
    ("<option>Collaboration</option>", '<option value="Collaboration">Collaboration</option>'),
    ("<option>Brand or design work</option>", '<option value="Brand or design work">Marque ou design</option>'),
    ("<option>About the channels</option>", '<option value="About the channels">À propos des chaînes</option>'),
    ("<option>Something else</option>", '<option value="Something else">Autre chose</option>'),
    ('<button type="submit" id="c-send">Send message</button>', '<button type="submit" id="c-send">Envoyer le message</button>'),
    ("<h3>Message received</h3>", "<h3>Message bien reçu</h3>"),
    ('<p>Thank you, <span id="cd-name"></span>. Your message about <strong id="cd-topic"></strong> has reached Midnight Ghost.</p>',
     '<p>Merci, <span id="cd-name"></span>. Votre message sur le sujet « <strong id="cd-topic"></strong> » est bien arrivé chez Midnight Ghost.</p>'),
    ("<p>A reply will come to <strong id=\"cd-email\"></strong>, usually within a few days. If you don't see it, please check your spam folder.</p>",
     '<p>La réponse sera envoyée à <strong id="cd-email"></strong>, en général sous quelques jours. Si vous ne la voyez pas, pensez à vérifier vos spams.</p>'),
    ('<button type="button" id="c-again" class="cagain">Send another message</button>', '<button type="button" id="c-again" class="cagain">Envoyer un autre message</button>'),
    ("<span>YouTube EN:", "<span>YouTube anglais :"),
    ("<span>YouTube FR:", "<span>YouTube français :"),
    ('<span><a href="/fr/" lang="fr" hreflang="fr">Version française</a></span>', '<span><a href="/" lang="en" hreflang="en">English version</a></span>'),
    ('<span>GitHub: <a href="https://github.com/midnightghostrides">', '<span>GitHub : <a href="https://github.com/midnightghostrides">'),
    ('<span>Site: <a href="https://midnightghostrides.github.io">', '<span>Site web : <a href="https://midnightghostrides.github.io">'),
    ('<span class="copy">© 2026 Midnight Ghost · Fantôme de Minuit. All rights reserved. Characters, artwork, merch designs and photos may not be reused without permission.</span>', '<span class="copy">© 2026 Midnight Ghost · Fantôme de Minuit. Tous droits réservés. Personnages, illustrations, designs de merch et photos : aucune réutilisation sans autorisation.</span>'),
    ('<span>Updated <time datetime="2026-12-11">11 December 2026</time></span>', '<span>Mis à jour le <time datetime="2026-12-11">11 décembre 2026</time></span>'),
    # script text
    ("${t.ok?'Demonstrated':'In progress'}</span></div>`).join('');", "${t.ok?'Démontré':'En cours'}</span></div>`).join('');"),
    ("${t.ok?'Demonstrated':'In progress'}</span></div><h3>", "${t.ok?'Démontré':'En cours'}</span></div><h3>"),
    ("<h4>Domains</h4>", "<h4>Domaines</h4>"),
    ("${t.ok?'Evidence':'Planned evidence'}", "${t.ok?'Preuves':'Preuves prévues'}"),
    ("MIDNIGHT GHOST · PATHWAY", "MIDNIGHT GHOST · PARCOURS"),
    ("<i>Millennials aged 15: first lessons</i>", "<i>Milléniaux à 15 ans : premiers cours</i>"),
    ("'<span class=\"match\">Portfolio match</span>'", "'<span class=\"match\">Profil du portfolio</span>'"),
    ('data-l="Title"', 'data-l="Intitulé"'),
    ('data-l="The job"', 'data-l="Le métier"'),
    ('data-l="C#/C++ brings"', 'data-l="Apport C#/C++"'),
    ("st.textContent='Sending…'", "st.textContent='Envoi en cours…'"),
    ("||'friend';", "||'à vous';"),
    ("'Sorry, the message did not go through. Please try again in a minute.'", "'Désolé, le message n’est pas parti. Réessayez dans une minute.'"),
])
# ---------- experience timeline ----------
JOBS = [
    ("IA et automatisation", "AI Workflow Designer", "Midnight Ghost · Fantôme de Minuit, chaînes bilingues", "Dirige des agents IA pour concevoir, construire et publier une marque en deux langues, des graphismes générés par le code jusqu’aux chaînes entièrement configurées, avec une relecture humaine à chaque étape de compte.", ["Agents IA", "Outils MCP", "Python → SVG → PNG", "Systèmes de marque", "Automatisation"], 1),
    ("Crédit jeu AAA", "Contributeur, Grand Theft Auto VI", "Cité dans les crédits officiels du jeu", "Crédité pour une contribution au projet GTA VI, l’une des plus grandes productions de divertissement jamais réalisées. Ce crédit prolonge des années de travail sur des serveurs de jeu et des backends multijoueurs de l’univers GTA.", ["GTA VI", "Développement de jeu AAA", "Multijoueur"], 0),
    ("Backend de jeu", "Responsable du développement de projets, serveurs de jeu", "Serveurs multijoueurs de jeu de rôle sur FiveM (GTA V)", "A créé, scripté et exploité des serveurs de jeu de bout en bout : fonctions backend pour un jeu de rôle multijoueur immersif, configuration, mises à jour et exploitation au quotidien.", ["JavaScript", "FiveM", "Backend de serveur de jeu", "Gestion de serveurs"], 0),
    ("Intégration de systèmes", "Directeur adjoint", "Entreprise d’intégration technologique", "A mené des projets d’intégration associant vidéosurveillance, domotique, systèmes voix et données et développement web, et a encadré des services et des assistants.", ["Vidéosurveillance", "Domotique", "Systèmes voix et données", "Développement web", "Encadrement d’équipe"], 0),
    ("Infrastructure réseau", "Responsable des opérations informatiques", "Société de services informatiques, bâtiments commerciaux neufs", "A installé du câblage Cat5, Cat6 et fibre optique ; monté des réseaux filaires (LAN) et sans fil (WLAN) ; posé le câblage voix, données, vidéo, coaxial et audio ; raccordé et entretenu les panneaux de brassage ; installé caméras de vidéosurveillance et IP, contrôle d’accès, lecteurs de badges et interphones ; et testé chaque liaison.", ["Cat5 / Cat6", "Fibre optique", "LAN / WLAN", "Panneaux de brassage", "Caméras IP", "Contrôle d’accès"], 0),
    ("Supervision de sécurité", "Spécialiste de la supervision", "Société de sécurité", "A surveillé les réseaux et les systèmes de sécurité avec des outils de supervision réseau, et a installé et entretenu les écrans de contrôle.", ["Outils de supervision réseau", "Ingénierie des écrans de contrôle", "Opérations de sécurité"], 0),
    ("Administration système", "Administrateur systèmes informatiques", "Service informatique d’entreprise", "A planifié et piloté les systèmes d’information : serveurs et IIS, traitement des données, politiques et procédures informatiques, besoins et budgets des systèmes, ainsi que le personnel et les prestataires qui construisaient et exploitaient réseaux et logiciels.", ["Administration de serveurs", "IIS", "Réseaux", "Politique informatique", "Budget informatique"], 0),
    ("Design", "Graphiste indépendant", "Établissement d’accueil, en indépendant", "A conçu graphismes et mises en page détaillées pour l’imprimé et le numérique, de l’esquisse à la création finale.", ["Photoshop", "Illustrator", "InDesign", "Imprimé et numérique"], 0),
]
jobs_html = "\n".join(
    f'    <li class="job{" now" if n else ""}"><div class="when">{w}</div><div><h3>{t}</h3><p class="org">{o}</p><p>{d}</p><ul class="tags">{"".join(f"<li>{x}</li>" for x in tg)}</ul></div></li>'
    for w, t, o, d, tg, n in JOBS)
s = block(s, '<section class="band" id="experience">', "</div></section>", f'''<section class="band" id="experience"><div class="wrap">
  <h2>Expérience : l’informatique de terrain avant la couche IA</h2>
  <p class="lead" style="margin-top:14px">Plus de quinze ans d’informatique pratique ont précédé Midnight Ghost : graphisme, administration système, supervision des réseaux et de la sécurité, câblage structuré et vidéosurveillance, intégration de systèmes, backends de serveurs de jeu et un crédit sur Grand Theft Auto VI. Chaque rôle a ajouté une couche sur laquelle s’appuie aujourd’hui la conception de workflows IA.</p>
  <div class="found"><span class="badge">A+</span><div><h3>Certifié CompTIA A+</h3><p>Le socle de tout le reste : matériel PC et mobile, systèmes d’exploitation, réseaux, bases de la virtualisation et du cloud, dépannage, sécurité et procédures opérationnelles.</p></div></div>
  <ol class="xp">
{jobs_html}
  </ol>
  <p class="fine">Formation universitaire technique en informatique. Les rôles sont décrits par le travail accompli ; les employeurs ne sont pas nommés.</p>
</div></section>''')

# ---------- services ----------
from svc_data import FR as SVC_FR, cards as svc_cards
s = block(s, '<section class="band dark" id="services">', "</div></section>", f'''<section class="band dark" id="services"><div class="wrap">
  <h2>Services : treize domaines d’intervention</h2>
  <p class="lead" style="margin-top:14px">De l’ingénierie IA jusqu’au câble dans le mur. Chaque domaine indique le travail qui le prouve ; quand il n’y a encore rien à montrer, il le dit.</p>
  <ol class="svcs">
{svc_cards(SVC_FR)}
  </ol>
</div></section>''')

# the FAQ block
faq_html = "\n".join(f"    <details open><summary>{q}</summary><p>{a}</p></details>" for q, a in FAQ)
s = block(s, '<div class="faq">\n', "\n  </div>\n</div></section>", '<div class="faq">\n' + faq_html + "\n  </div>\n</div></section>")

# ---------- script data ----------
s = block(s, "const tiers=[", "\n];", """const tiers=[
 {n:"Creator Ops+",lvl:"Niveau 1 · Fondamentaux",ok:1,d:["Configuration de chaîne et métadonnées","Publication bilingue, anglais et français","Recherche et visibilité","Paramètres d’importation par défaut"],e:["Deux chaînes YouTube configurées de bout en bout","16 mots-clés de chaîne en anglais et 15 en français","Tags, catégorie, langues et modération par défaut sur les deux","Liens croisés entre les chaînes, filigrane sur chaque vidéo"]},
 {n:"Brand Systems+",lvl:"Niveau 2 · Design",ok:1,d:["Identité et emblème","Système de couleurs et de typographie","Systèmes de modèles","Localisation"],e:["Emblème du fantôme à vélo et charte de marque","Bannières 2560×1440 et écrans de fin 1920×1080, EN et FR","Incrustations de direction par langue et cartes de lieu vierges","Cinq modèles Canva : miniatures, couvertures verticales, avatar"]},
 {n:"AI Workflow+",lvl:"Niveau 3 · Spécialiste",ok:1,d:["Diriger un agent IA","Graphismes générés par le code","Outils de design pilotés par API","Relecture humaine dans la boucle"],e:["Chaîne Python → SVG → PNG rendue dans Chrome sans interface","Designs Canva créés et modifiés via son connecteur","Réglages de Studio appliqués par automatisation du navigateur, vérifiés après enregistrement","Corrections repérées en relecture : une faute dans un identifiant, du texte qui se chevauche"]},
 {n:"AI Orchestration",lvl:"Niveau 4 · Expert",ok:0,d:["Évaluer la production d’IA à grande échelle","Déploiement multiplateforme","Boucle de retour par les statistiques","Automatisation des visuels par vidéo"],e:["Prochaine étape : chaînes TikTok dans les deux langues","Miniatures et incrustations automatisées pour chaque balade"]}
];""")
s = block(s, "const ev=[", "];", """const ev=[[1985,"C++","Première version commerciale"],[1995,"Java et JavaScript","Le web se programme"],[2000,"C# et .NET","Arrivée du code managé"],[2005,"YouTube","La vidéo pour tous"],[2006,"AWS","L’ère du cloud"],[2007,"iPhone","Les applis mobiles"],[2012,"AlexNet","Percée de l’apprentissage profond"],[2017,"Transformer","« Attention Is All You Need »"],[2020,"GPT-3","Les modèles de langage changent d’échelle"],[2022,"ChatGPT","L’IA devient grand public"],[2024,"MCP et agents","Les modèles utilisent de vrais outils"],[2026,"Ce portfolio","Des agents livrent une marque",1]];""")
s = block(s, "const pairs=[", "];", """const pairs=[["Pointeurs, types et limites mémoire","Fenêtres de contexte, tokens et coût"],["Débogage et traces d’appel","Évaluer et tracer les réponses du modèle"],["Architecture de classes et de systèmes","Concevoir agents, outils et flux de données"],["Tests unitaires et de non-régression","Evals d’IA et jeux de tests red team"],["Lire attentivement les erreurs du compilateur","Lire attentivement les modes d’échec des modèles"]];""")
s = block(s, "const roles=[", "\n];", "const roles=" + json.dumps(ROLES, ensure_ascii=False) + ";")
s = block(s, "const route=[", "];", """const route=[["A","Brief","Des balades de nuit d’un lieu à un autre, en anglais et en français, sans paroles."],["1","Identité","Emblème du cycliste, palette, Fraunces et Inter, charte de marque."],["2","Kit","Bannières, écrans de fin, filigrane et incrustations générés par le code."],["3","Modèles","Miniatures, couvertures verticales et avatar créés dans Canva, EN et FR."],["B","En ligne","Les deux chaînes habillées, reliées, trouvables et prêtes pour les vidéos.",1]];""")
s = block(s, "const facts=[", "];", """const facts=[["2","chaînes, une par langue"],["5","modèles Canva"],["31","mots-clés de chaîne"],["4","couleurs de marque"]];""")
s = block(s, "const sw=[", "];", """const sw=[["#12102A","Nuit"],["#ECEBF7","Fantôme"],["#9D8CFF","Lilas"],["#F2DFA4","Lune"]];""")

s = lab_fr(s)
s = social_fr(s)
s = play_fr(s)
s = merch_fr(s)
s = client_fr(s)

leftover = [w for w in ("Demonstrated", "Fifteen years", "Hands-on IT before", "thirteen practice", "Evidence:", "Freelance Graphic", "Send message", "Get in touch", "Updated", "Pathway<") if w in s]
if leftover:
    sys.exit(f"make-fr: English text left: {leftover}")
(HERE / "src-fr.html").write_text(s, encoding="utf-8", newline="\n")

# ---------- French share card ----------
og = (HERE / "og.html").read_text(encoding="utf-8")
og = swap(og, [("<html>", '<html lang="fr">'),
               ("<p>AI Workflow Designer · Brand Systems · From C++ to AI agents</p>", "<p>AI Workflow Designer · Systèmes de marque · Du C++ aux agents IA</p>")])
(HERE / "og-fr.html").write_text(og, encoding="utf-8", newline="\n")
print("make-fr: src-fr.html and og-fr.html written")
