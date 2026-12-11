EN = [
("Intelligent Systems &amp; AI Engineering","AI models and agents built into real workflows: governed, reviewed by a human and measured.","Evidence: the Midnight Ghost brand, built by AI agents through MCP tools."),
("Digital Platforms &amp; Product Engineering","Modern platforms designed for speed, accessibility and easy upkeep.","Evidence: a restaurant platform with bookings, an owner board and invoices."),
("Web Development","Fast, accessible, search-ready sites in several languages, handed over with documentation.","Evidence: this bilingual site, with hreflang, JSON-LD and llms.txt."),
("Application Development","Web applications, from internal tools to customer-facing products.","Evidence: a booking system with guest self-service and PDF invoices."),
("Game Development","Multiplayer server frameworks, gameplay systems and live operations.","Evidence: FiveM roleplay servers and a Grand Theft Auto VI credit."),
("AI Music, Voice &amp; Audio","Generative music and voice pipelines for products and video.","Status: exploring, nothing published yet."),
("Cybersecurity &amp; Risk Management","Security monitoring, hardening and risk-aware AI workflows.","Evidence: network and security monitoring work; security headers on every site."),
("Cloud Infrastructure &amp; Managed Services","Cloud deployments, databases and servers kept online and observable.","Evidence: production sites on Vercel with Postgres; server and IIS administration."),
("IT Outsourcing &amp; Managed Support","Running a company’s IT: support, systems, policy, vendors and budgets.","Evidence: CompTIA A+ certified; system administration, IT policy and contractor management."),
("CCTV &amp; Surveillance Integration","IP camera systems, access control and remote viewing tied into the network.","Evidence: CCTV, IP cameras, card readers and intercoms installed in the field."),
("Structured Cabling &amp; Network Installation","Cat5/Cat6 and fibre, LAN and Wi-Fi, patch panels, every run tested.","Evidence: cabling for new commercial buildings."),
("Research &amp; Development","Agents, tools and prototypes tried in the open before they reach a client.","Evidence: public experiments on GitHub."),
("Business &amp; Technology Advisory","Vendor-neutral advice on roadmaps, requirements and budgets.","Evidence: system requirements, costs and timelines agreed with managers."),
]
FR = [
("Systèmes intelligents et ingénierie IA","Des modèles et des agents IA intégrés à de vrais workflows : encadrés, relus par un humain et mesurés.","Preuve : la marque Midnight Ghost, construite par des agents IA via des outils MCP."),
("Plateformes numériques et ingénierie produit","Des plateformes modernes conçues pour la vitesse, l’accessibilité et un entretien simple.","Preuve : une plateforme de restaurant avec réservations, tableau du gérant et factures."),
("Développement web","Des sites rapides, accessibles et bien référencés, en plusieurs langues, livrés avec leur documentation.","Preuve : ce site bilingue, avec hreflang, JSON-LD et llms.txt."),
("Développement d’applications","Des applications web, des outils internes aux produits destinés aux clients.","Preuve : un système de réservation avec espace client et factures PDF."),
("Développement de jeux","Frameworks de serveurs multijoueurs, systèmes de gameplay et exploitation en direct.","Preuve : des serveurs de jeu de rôle FiveM et un crédit sur Grand Theft Auto VI."),
("Musique, voix et audio par IA","Des chaînes de génération de musique et de voix pour les produits et la vidéo.","Statut : en exploration, rien de publié pour l’instant."),
("Cybersécurité et gestion des risques","Supervision de la sécurité, durcissement et workflows IA attentifs aux risques.","Preuve : supervision des réseaux et de la sécurité ; en-têtes de sécurité sur chaque site."),
("Infrastructure cloud et services gérés","Déploiements cloud, bases de données et serveurs maintenus en ligne et observables.","Preuve : sites en production sur Vercel avec Postgres ; administration de serveurs et d’IIS."),
("Infogérance et support informatique","Gérer l’informatique d’une entreprise : support, systèmes, politique, fournisseurs et budgets.","Preuve : certification CompTIA A+ ; administration système, politique informatique et gestion des prestataires."),
("Intégration de vidéosurveillance","Systèmes de caméras IP, contrôle d’accès et visionnage à distance reliés au réseau.","Preuve : vidéosurveillance, caméras IP, lecteurs de badges et interphones installés sur le terrain."),
("Câblage structuré et installation réseau","Cat5/Cat6 et fibre, LAN et Wi-Fi, panneaux de brassage, chaque liaison testée.","Preuve : câblage de bâtiments commerciaux neufs."),
("Recherche et développement","Agents, outils et prototypes testés en public avant d’arriver chez un client.","Preuve : des expériences publiques sur GitHub."),
("Conseil en stratégie et technologie","Des conseils indépendants des fournisseurs sur les feuilles de route, les besoins et les budgets.","Preuve : besoins, coûts et délais des systèmes définis avec les responsables."),
]
def cards(L, ev_cls=True):
    return "\n".join(f'    <li class="svc{" soon" if ("exploring" in e or "exploration" in e) else ""}"><span class="no">{i:02d}</span><h3>{t}</h3><p>{d}</p><p class="proof">{e}</p></li>' for i,(t,d,e) in enumerate(L,1))
