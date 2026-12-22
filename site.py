# Builds the Midnight Ghost Studio site: index.html (EN) and fr/index.html (FR)
# from one template and two content dictionaries.  Run:  python site.py
import json, html, os

BASE = "https://midnightghost.shop"
WEB3 = "c2a3f2ca-a6af-4b78-9f56-8e1c0d5e480c"
E = html.escape

GHOST = ('<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" rx="44" fill="#12102a"/>'
         '<g transform="translate(6 2) scale(.94)"><circle cx="58" cy="150" r="28" fill="none" stroke="#a593ff" stroke-width="9"/>'
         '<circle cx="152" cy="150" r="28" fill="none" stroke="#a593ff" stroke-width="9"/><path d="M58 150 L102 150 L88 106 Z M88 106 L140 108 L102 150 M140 108 L152 150 M140 108 L136 96 L148 93" fill="none" stroke="#a593ff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'
         '<path d="M73 64 A26 26 0 0 1 125 60 C127 80 119 95 104 102 L94 104 Q84 110 75 103 Q66 96 56 103 Q46 109 36 97 C50 92 64 86 73 64 Z" fill="#ecebf7"/>'
         '<path d="M114 84 Q128 88 138 96" fill="none" stroke="#ecebf7" stroke-width="9" stroke-linecap="round"/><ellipse cx="103" cy="60" rx="4.5" ry="7.5" fill="#12102a"/><ellipse cx="116" cy="60" rx="4.5" ry="7.5" fill="#12102a"/></g></svg>')

# pencil wireframes for the process cards
WIRES = [
 '<svg viewBox="0 0 200 150"><rect x="8" y="8" width="184" height="134" rx="6"/><line x1="24" y1="30" x2="120" y2="30"/><line x1="24" y1="48" x2="170" y2="48"/><line x1="24" y1="62" x2="160" y2="62"/><line x1="24" y1="76" x2="140" y2="76"/><rect x="24" y="96" width="14" height="14"/><line x1="46" y1="103" x2="110" y2="103"/><rect x="24" y="118" width="14" height="14"/><line x1="46" y1="125" x2="130" y2="125"/><circle cx="160" cy="114" r="16"/><path d="M152 114 l6 6 l11-13"/></svg>',
 '<svg viewBox="0 0 200 150"><rect x="8" y="8" width="184" height="134" rx="6"/><line x1="8" y1="26" x2="192" y2="26"/><rect x="20" y="38" width="90" height="56"/><path d="M20 94 L50 64 L70 80 L86 68 L110 94"/><line x1="122" y1="44" x2="180" y2="44"/><line x1="122" y1="58" x2="176" y2="58"/><line x1="122" y1="70" x2="168" y2="70"/><rect x="122" y="80" width="44" height="14" rx="7"/><rect x="20" y="106" width="50" height="26"/><rect x="76" y="106" width="50" height="26"/><rect x="132" y="106" width="48" height="26"/></svg>',
 '<svg viewBox="0 0 200 150"><rect x="8" y="8" width="184" height="134" rx="6"/><path d="M28 40 l-12 12 l12 12"/><path d="M60 40 l12 12 l-12 12"/><line x1="50" y1="36" x2="38" y2="68"/><line x1="90" y1="40" x2="176" y2="40"/><line x1="100" y1="54" x2="170" y2="54"/><line x1="100" y1="68" x2="150" y2="68"/><rect x="20" y="86" width="40" height="48" rx="6"/><rect x="70" y="92" width="60" height="42" rx="4"/><rect x="140" y="82" width="44" height="52" rx="4"/></svg>',
 '<svg viewBox="0 0 200 150"><rect x="8" y="8" width="184" height="134" rx="6"/><path d="M100 30 C120 50 120 80 100 104 C80 80 80 50 100 30 Z"/><circle cx="100" cy="62" r="8"/><path d="M86 96 l-14 18 l20 -6"/><path d="M114 96 l14 18 l-20 -6"/><line x1="92" y1="118" x2="92" y2="132"/><line x1="100" y1="116" x2="100" y2="136"/><line x1="108" y1="118" x2="108" y2="132"/><line x1="30" y1="40" x2="46" y2="40"/><line x1="150" y1="56" x2="170" y2="56"/><line x1="34" y1="90" x2="54" y2="90"/></svg>',
]


# Drop 01: products (views share one card) and lookbook photos; images built by drop-web.py
DROP = [  # (cat, [views: (img, en_view, fr_view)], en_name, fr_name)
 ("apparel", [("ghost-hoodie-front","Front","Devant"),("ghost-hoodie-back","Back","Dos"),("ghost-hoodie-side","Side","Profil")], "Ghost hoodie", "Sweat Ghost"),
 ("apparel", [("ride-hoodie-black","Black","Noir"),("ride-hoodie-white","White","Blanc")], "Ride hoodie", "Sweat Ride"),
 ("apparel", [("ghost-tee-black-front","Black · front","Noir · devant"),("ghost-tee-black-back","Black · back","Noir · dos"),("ghost-tee-white-front","White · front","Blanc · devant"),("ghost-tee-white-back","White · back","Blanc · dos"),("ghost-tee-white-side","White · side","Blanc · profil")], "Ghost tee", "T-shirt Ghost"),
 ("apparel", [("ride-tee-white-front","White · front","Blanc · devant"),("ride-tee-white-back","White · back","Blanc · dos"),("ride-tee-black-front","Black · front","Noir · devant"),("ride-tee-black-back","Black · back","Noir · dos")], "Ride tee · game edition", "T-shirt Ride · édition jeu"),
 ("apparel", [("rider-beanie-black","Black","Noir"),("rider-beanie-white","White","Blanc")], "Rider beanie", "Bonnet Rider"),
 ("apparel", [("night-socks-black","Black","Noir"),("night-socks-white","White","Blanc")], "Night socks", "Chaussettes Night"),
 ("apparel", [("dad-cap","Embroidered","Brodée")], "Dad cap", "Casquette"),
 ("glow", [("keychain-day","Day","Jour"),("keychain-glow","Lights off","Lumières éteintes")], "Glow keychain", "Porte-clés phosphorescent"),
 ("glow", [("band-day","Day","Jour"),("band-lit","In headlights","Dans les phares")], "Reflective snap band", "Bracelet réfléchissant"),
 ("everyday", [("mug-black","Black","Noir"),("mug-white","White","Blanc")], "Mug", "Mug"),
 ("everyday", [("tote-black","Black","Noir"),("tote-natural","Natural","Naturel")], "Tote bag", "Tote bag"),
 ("everyday", [("phone-case","Gloss","Brillant")], "Phone case", "Coque de téléphone"),
 ("everyday", [("notebook","A5 · dotted","A5 · pointillé")], "Night notes notebook", "Carnet Night notes"),
 ("everyday", [("mouse-pad","Game edition","Édition jeu")], "Mouse pad", "Tapis de souris"),
 ("everyday", [("bike-bottle","750 ml","750 ml")], "Bike bottle", "Gourde vélo"),
 ("everyday", [("pen-set","3 colours","3 couleurs")], "Pen set", "Set de stylos"),
 ("everyday", [("sticker-pack","6 die-cut","6 découpés")], "Sticker pack", "Pack de stickers"),
 ("everyday", [("pin-set","Set of 3","Lot de 3")], "Enamel pins", "Pin's émaillés"),
]
LOOK = ["look-hoodie-black-m","look-hoodie-white-w","look-ride-hoodie-w","look-hoodie-black-w","look-ride-tee-w","look-hoodie-white-m"]

GD = {'en': {'kick': 'Our product · Ghostdesk', 'h': 'A restaurant system that runs on our servers', 'lede': "Till, kitchen screen, delivery, recipe costing, stock and profit in one place, on any POS terminal, tablet or phone, plus a control panel for the studio. Built and hosted by Midnight Ghost Studio on Cloudflare's global network: nothing to install, nothing to maintain.", 'cards': [('Know your real food cost', 'Every recipe is costed to the gram, waste included. You see the margin of each dish and a suggested price for your target.'), ('Kitchen display', 'Each ticket reaches the kitchen in seconds with dine-in, takeaway or delivery, table and notes. New → Preparing → Ready, with a timer and a sound.'), ("Delivery, your own and the platforms'", 'Phone and website orders with a customer address book, zones, fees and couriers on a dispatch board; Uber Eats, Deliveroo, Wolt and Glovo with their commissions in your P&L.'), ('Stock that counts itself', 'Each sale deducts its ingredients. Purchases update the average cost, low items are flagged and one click drafts the reorder.'), ('Keeps selling offline', 'If the internet drops, the till keeps working. Sales wait on the device and sync the moment you are back, never twice.'), ('Refunds with a trail', 'Refunds need a reason and put the ingredients back in stock. Every refund, price change and team change lands in the activity log.'), ('Profit and loss without spreadsheets', 'Revenue, VAT, cost of goods, expenses, platform commissions and net profit by day, week or month; menu engineering and an end-of-day Z-report.'), ('No passwords to leak', 'Everyone signs in with a one-time code sent by email. Each role sees only what it needs: cashiers never see your profit.'), ('Connects to your tools', 'Webhooks to Slack, Discord, Zapier or Make, a daily email summary, a health check for uptime monitors, and backups on demand.'), ('Any POS terminal or tablet', 'Android POS terminals such as Sunmi, PAX or iMin, Android tablets, iPads and handhelds, portrait or landscape. The till fits the screen with big touch buttons, runs full screen as an app and keeps the screen on.'), ('Scanner and receipt printer', 'A USB or Bluetooth barcode scanner adds the item to the cart. Receipts print on 80 or 58 mm thermal printers or on A4, automatically after payment if you want. Older devices get a light mode.'), ('An account for every person', 'Owners, managers and cashiers each get their own account in the right restaurant, with a welcome email. Move someone to another branch or turn an account off in one tap.')], 'shots': [('dashboard', 'Dashboard: revenue, orders, food cost, profit'), ('kitchen', 'Kitchen display: tickets by status, with timers'), ('delivery', 'Delivery: dispatch board with couriers'), ('platform', 'Studio panel: every restaurant, support and billing')], 'srv_h': 'The server side', 'srv': ['Cloudflare edge network, 300+ cities', 'Database in Western Europe, 7-day restore', 'Strict security policy and signed webhooks', 'English · French · Georgian', 'Security and updates monitored by us'], 'demo': 'Open the live demo', 'setup': 'Set it up for my restaurant', 'nav': 'Ghostdesk'}, 'fr': {'kick': 'Notre produit · Ghostdesk', 'h': 'Un logiciel de restaurant qui tourne sur nos serveurs', 'lede': 'Caisse, écran cuisine, livraison, coût des recettes, stock et rentabilité au même endroit, sur tout terminal de caisse, tablette ou téléphone, plus un panneau de pilotage pour le studio. Conçu et hébergé par Midnight Ghost Studio sur le réseau mondial de Cloudflare : rien à installer, rien à maintenir.', 'cards': [('Votre vrai coût matière', 'Chaque recette est calculée au gramme, pertes comprises. Vous voyez la marge de chaque plat et un prix conseillé selon votre objectif.'), ('Écran cuisine', 'Chaque ticket arrive en cuisine en quelques secondes : sur place, à emporter ou livraison, table et notes. Nouveau → En préparation → Prêt, avec minuteur et son.'), ('La livraison, la vôtre et celle des plateformes', "Commandes par téléphone et site avec carnet d'adresses clients, zones, frais et livreurs sur un tableau de dispatch ; Uber Eats, Deliveroo, Wolt et Glovo avec leurs commissions dans votre compte de résultat."), ('Un stock qui se compte seul', 'Chaque vente déduit ses ingrédients. Les achats mettent à jour le coût moyen, les produits bas sont signalés et un clic prépare la commande.'), ('La caisse marche hors ligne', "Si internet coupe, la caisse continue. Les ventes attendent sur l'appareil et se synchronisent dès le retour, jamais en double."), ('Des remboursements tracés', "Un remboursement exige un motif et remet les ingrédients en stock. Remboursements, changements de prix et d'équipe vont au journal d'activité."), ('Un compte de résultat sans tableur', "Chiffre d'affaires, TVA, coût matière, charges, commissions des plateformes et bénéfice net ; ingénierie de menu et rapport Z de fin de journée."), ('Aucun mot de passe à voler', "Chacun se connecte avec un code à usage unique reçu par e-mail. Chaque rôle ne voit que ce qu'il faut : le caissier ne voit jamais vos marges."), ('Relié à vos outils', 'Webhooks vers Slack, Discord, Zapier ou Make, résumé quotidien par e-mail, test de santé pour la surveillance et sauvegardes à la demande.'), ('Tous les terminaux et tablettes', 'Terminaux de caisse Android comme Sunmi, PAX ou iMin, tablettes Android, iPad et terminaux portables, en portrait ou en paysage. La caisse tient dans l’écran avec de grands boutons tactiles, s’ouvre en plein écran comme une application et garde l’écran allumé.'), ('Lecteur et imprimante à tickets', 'Un lecteur de codes-barres USB ou Bluetooth ajoute l’article au panier. Les tickets s’impriment sur imprimante thermique 80 ou 58 mm ou en A4, automatiquement après le paiement si vous le souhaitez. Mode léger pour les appareils modestes.'), ('Un compte pour chaque personne', 'Propriétaires, managers et caissiers ont chacun leur compte dans le bon restaurant, avec un e-mail de bienvenue. Changez quelqu’un d’établissement ou désactivez un compte en un geste.')], 'shots': [('dashboard', 'Tableau de bord : CA, commandes, coût matière, résultat'), ('kitchen', 'Écran cuisine : tickets par statut, avec minuteur'), ('delivery', 'Livraison : tableau de dispatch et livreurs'), ('platform', 'Panneau du studio : tous les restaurants, support et facturation')], 'srv_h': 'Côté serveur', 'srv': ['Réseau Cloudflare, plus de 300 villes', "Base en Europe de l'Ouest, restauration sur 7 jours", 'Politique de sécurité stricte et webhooks signés', 'Français · anglais · géorgien', 'Sécurité et mises à jour surveillées par nous'], 'demo': 'Ouvrir la démo', 'setup': "L'installer dans mon restaurant", 'nav': 'Ghostdesk'}}

T = {}
T["en"] = dict(
 join_label="Join the game: Midnight Ghost Ride",
 drop_kick="Drop 01 · <b>Merch</b>", drop_h='Merch that <em class="s">rides</em> after dark',
 drop_lede="One character, a whole line: things people wear on the street, things they use every day, and two that light up when the lights go out. Every piece has mock-ups from each side and print files ready for production.",
 drop_f=[("all","All"),("apparel","Apparel"),("everyday","Everyday"),("glow","Glows at night")], drop_lights="Lights off",
 drop_look="Worn on the street", drop_n="{n} products · {v} mock-ups", drop_open="Open", drop_views="views",
 drop_close="Close", drop_prev="Previous", drop_next="Next", drop_cta="Want a line like this for your brand?", drop_btn="Start a merch project",
 drop_link="See the whole drop ↓",
 lang="en", locale="en_US", path="/", other="/fr/", other_label="FR", other_name="Version française",
 title="Midnight Ghost Studio · Websites, web apps & AI for growing businesses",
 desc="An independent studio that designs and builds fast websites, web apps and AI assistants for restaurants, shops and growing brands. Clear starting prices, multilingual, live in weeks.",
 og_alt="Midnight Ghost Studio: a ghost riding a bicycle through a city at night",
 skip="Skip to content",
 nav=[("01","Work","#work"),("02","Services","#services"),("03","Ghostdesk","#ghostdesk"),("04","Process","#process"),("05","Pricing","#pricing"),("06","Start","#start")],
 shift="NIGHT SHIFT", cta="Start a project", exits="Exits", close="Close",
 kick="Night shift · <b>Web, app &amp; AI studio</b>",
 h1='Midnight<br>Ghost <span class="s">Studio</span>',
 sub="We design and build websites, web apps and AI assistants that bring you customers while you sleep. One small team, from first sketch to launch day.",
 cta2="See the work",
 proof=[("7","languages on one live client site"),("1","team from sketch to launch"),("€1.5k","fixed starting price")],
 scroll="SCROLL",
 film_label="One project, told as one night ride",
 shots=[
  ("21:00","The brief","You tell us what keeps you up at night: no website, a site nobody finds, or bookings stuck on the phone. We turn it into a clear plan and a fixed quote."),
  ("23:30","The design","We shape the look, the words and the path every visitor takes to call you, book a table or buy. You see it all before a line of code is written."),
  ("01:00","The build","Real code, fast on every phone, in every language your customers speak. Tested on real devices and ready for Google."),
  ("03:00","The smart part","If you want it: an assistant that answers customers day and night from your own menu, prices and FAQ, plus automations that save hours every week."),
  ("05:40","The launch","Live on your domain, found on Google and in AI answers, with a short handover so you can update it yourself. And we stay on call."),
 ],
 kmh="KM/H", km="KM",
 work_kick="Exit 01 · <b>Work</b>", work_h='Work that’s <em class="s">live</em> tonight',
 work_lede="Real projects, running right now. Flip the switch to see the problem each one started with.",
 switch="Show the brief", brief_h="The brief", built_h="What we built", result_h="The result",
 cases=[
  dict(id="clients", kick="Restaurant website · Nice, France", h="Pain et Pinot", img="pp-home", url="painetpinot.fr",
       p="A Georgian restaurant and wine bar needed tourists and locals to find it, read the menu in their own language and book a table.",
       m=["7 languages","Online booking","Menu with allergens","Works offline"], links=[("Visit painetpinot.fr ↗","https://painetpinot.fr")],
       b=["A new restaurant, no website, guests from all over Europe, and every booking taken by phone.",
          "A seven-language site with the full menu and the 14 EU allergens, a table booking form, and an app guests can save to their phone.",
          "Guests read the menu and book in their own language, and AI assistants can find and recommend it too."]),
  dict(id="case", kick="Brand identity · YouTube", h="Midnight Ghost", img="brand", url="youtube.com/@midnightghostrides",
       p="A complete identity for a bilingual night-ride channel: logo, colours, type, banners, templates, and two channels set up end to end.",
       m=["Logo & brand book","English + French","5 design templates","2 channels live"], links=[("Watch the channel ↗","https://www.youtube.com/@midnightghostrides")],
       b=["A new channel about night bike rides, in English and French, with no name, no look and no audience yet.",
          "A ghost-on-a-bike mark, a night palette, banners, end screens and thumbnail templates in both languages.",
          "Two channels that look like one brand, ready for every upload."]),
  dict(id="play", kick="Browser game · Interactive", h="Midnight Ghost Ride", img="game", url="midnightghost.shop/ride",
       p="An endless night-ride game that runs in any browser and installs like an app. Brands can ride along: Pain et Pinot has its own rooftop sign and delivery mission.",
       m=["Plays on any phone","Live leaderboards","Installs as an app","Brand placement"], links=[("Play now ↗","/ride/")],
       b=["Give fans something to do between videos, and give partner brands a fun place to appear.",
          "A fast arcade game with a daily challenge, goals, unlockable colours and a score card people share.",
          "Free to play in one tap, no download, with a partner restaurant delivering khinkali inside the game."]),
  dict(id="reel", kick="3D animated brand film", h="Ride 001", img="film", url="youtube.com/@midnightghostrides",
       p="A flat logo turned into a cinematic 3D short: the ghost rides through old-town streets, over a bridge and up to the moon.",
       m=["18-second film","Cuts for Shorts & Reels","Music & night sounds","28 key frames"], links=[("Watch the film ↗","/lab/ride-001-reel.mp4")],
       b=["The mascot existed only as a flat logo. The channel needed an intro that felt like a film.",
          "Every shot designed, picked frame by frame and animated, then scored with music and night sounds.",
          "A reusable 3D character and a reel cut for YouTube, Shorts and TikTok."]),
  dict(id="merch", kick="Merch & product design", h="Drop 01", img="merch", url="Drop 01 · design preview",
       p="Eighteen print-ready products built around one brand: hoodies, tees, caps, mugs, stickers, a glow-in-the-dark keychain and more.",
       m=["18 products","Front, back & side views","Print-on-demand ready"], links=[("See the whole drop ↓","#drop")],
       b=["Turn a channel’s character into things fans actually want to wear and use.",
          "A full collection with mock-ups from every side, plus print files ready for production.",
          "A shop-ready line that keeps the brand in people’s hands between videos."]),
 ],
 svc_kick="Exit 02 · <b>Services</b>", svc_h='What we <em class="s">build</em> for you',
 svc_lede="Pick a tab. Every service comes with a clear scope, a starting price and an honest timeline.",
 svc_dt=("Starting price","Timeline","Best for"), svc_cta="Get a quote",
 services=[
  dict(f="websites.md", h="# Websites that bring in customers", c="// for restaurants, shops, studios and local services",
       l=[("design + copy","a look and words that sound like you"),("mobile first","fast on every phone"),("languages","as many as your customers speak"),("found","Google, maps and AI assistants"),("convert","booking, call and contact buttons"),("handover","you edit text and photos yourself")],
       price="€1,500", price_s="Landing page. Full website from €4,000.", time="1–5 weeks", time_s="Depends on pages and languages.", who="Restaurants, shops, local services and new brands."),
  dict(f="apps.md", h="# Web apps & booking systems", c="// when your website needs to do real work",
       l=[("bookings","tables, rooms, appointments, classes"),("dashboards","orders and bookings in one place"),("documents","quotes and invoices as PDF"),("client area","logins for customers or your team"),("installable","works like a phone app, even offline"),("secure","hosting, backups and security built in")],
       price="€8,000", price_s="Starting price for a custom app.", time="4–10 weeks", time_s="Planned in phases so you launch early.", who="Growing businesses replacing spreadsheets and phone calls."),
  dict(f="ai.md", h="# AI assistants & automation", c="// AI that does useful work, checked by a person",
       l=[("assistant","answers customers 24/7 in their language"),("your facts","built on your menu, prices and FAQ"),("handoff","passes tricky questions to you"),("automations","emails, quotes, posts and reports"),("AI search","so ChatGPT & co can recommend you"),("reviewed","tested before launch, measured after")],
       price="€8,000", price_s="Starting price for an assistant or automation.", time="3–8 weeks", time_s="Starts with one task that saves you time.", who="Busy teams answering the same questions every day."),
  dict(f="brand.md", h="# Brand, design & 3D film", c="// look like the business you’re becoming",
       l=[("identity","logo, colours, fonts, brand book"),("social kit","banners, covers, post templates"),("3D film","animated intros and short reels"),("merch","product designs and print files"),("languages","every asset in each language you need")],
       price="On quote", price_s="Priced after a short call. Often added to a website.", time="2–6 weeks", time_s="Depends on how many assets you need.", who="New businesses and brands getting ready to launch."),
  dict(f="ads.md", h="# Meta Ads & campaign analysis", c="// Facebook and Instagram ads that start from real numbers",
       l=[("sales analysis","what each past campaign really sold"),("audience","who buys: age, region, platform"),("audit","where the budget goes and why results differ"),("campaign","goal, targeting, budget and schedule"),("ad copy","texts in your customers’ languages"),("tracking","Pixel, links and cookie consent checked")],
       price="On quote", price_s="Priced after a short call. The ad budget is separate.", time="1–2 weeks", time_s="Analysis first, then the campaign.", who="Events, restaurants and shops already paying for ads, or about to."),
  dict(f="interactive.md", h="# Games & interactive", c="// give people a reason to stay and share",
       l=[("browser games","play instantly, no download"),("challenges","daily runs, goals and leaderboards"),("brand spots","put your product inside the game"),("share cards","scores people post on social")],
       price="On quote", price_s="Priced after a short call.", time="4–8 weeks", time_s="A playable first version early on.", who="Brands, events and creators who want attention."),
 ],
 pro_kick="Exit 03 · <b>Process</b>", pro_h='Four steps, <em class="s">no surprises</em>',
 pro_lede="You always know what happens next, what it costs and when it will be ready.",
 steps=[
  ("Call & brief","Week 0","A free 30-minute call. We agree goals, pages, budget and date, then you get a fixed quote.","brief","Sketch the plan"),
  ("Design","Weeks 1–2","You see the look and the words first, with two rounds of changes included.","pp-home","Draw every screen"),
  ("Build","Weeks 2–4","We build it for real, translate it and test it on phones, tablets and laptops.","pp-menu","Write the code"),
  ("Launch & care","Launch day","Live on your domain, set up on Google, a short handover, then support when you need it.","game","Go live"),
 ],
 pr_kick="Exit 04 · <b>Pricing</b>", pr_h='Clear prices, <em class="s">fast lanes</em>',
 pr_lede="Every project starts from a fixed price. After a free call you get an exact quote, before any work begins.",
 from_="From", popular="Most chosen",
 lanes=[
  dict(h="Landing page", f="One strong page for a launch, an event or a new business.", p="€1,500", t="1–2 weeks",
       i=["One-page design & copy","Mobile-first and fast","Contact or booking button","Google-ready set-up","One language, more on request"], c="Start with a landing page"),
  dict(h="Business website", f="A complete site for a restaurant, shop or service business.", p="€4,000", t="3–5 weeks",
       i=["Up to 8 pages","Up to 3 languages","Booking or contact forms","Menu, catalogue or service pages","Google, maps & AI-search set-up","Edit-it-yourself handover"], c="Plan my website"),
  dict(h="AI & app project", f="Booking systems, dashboards, AI assistants and automations.", p="€8,000", t="4–10 weeks",
       i=["Everything in Business website","Custom web app or AI assistant","Logins, dashboards and PDFs","Installable, works offline","Tested before launch, measured after"], c="Talk about my project"),
 ],
 pay_h="Pay the way you like", pay_p="Secure checkout by Stripe: card, Apple Pay or Google Pay, pay later in instalments with Klarna, PayPal, or SEPA bank transfer.",
 care="Monthly care plan for hosting, updates and small changes, quoted with your project. Prices are starting points: your quote is fixed before work begins.",
 est_h="Where does your project start?", est_hint="Move the slider and pick what you need. We’ll point you to the right lane.",
 pages="Pages", addons_l="Add-ons",
 addons=[("lang","Extra languages"),("book","Online booking"),("shop","Online shop"),("ai","AI assistant"),("dash","Client logins / dashboard"),("brand","Brand identity")],
 stops=["Landing","Website","AI & app"], est_res="Your starting point", est_note="Your exact price comes after a free 30-minute call.",
 est_brand="+ brand identity, quoted separately", est_send="Send this to us",
 lane_names=["Landing page","Business website","AI & app project"],
 st_kick="Exit 05 · <b>Start a project</b>", st_h='Let’s start <em class="s">tonight</em>',
 st_lede="Answer a few questions. Your brief writes itself as you type and lands straight in our inbox.",
 q_name="What’s your name?", q_email="Your email, so we can reply", q_need="What do you need?",
 needs=["Website","Web app","AI assistant","Brand & design","Meta Ads","Not sure yet"],
 q_budget="Budget", budgets=["€1.5k–4k","€4k–8k","€8k+","Not sure"],
 q_msg="Tell us about the project", ph_msg="What does your business do, and what should the new site or app achieve?",
 send="Send the brief", sending="Sending…",
 st_note="Sent securely, straight to the studio inbox. Your email is only used to reply. Replies usually within two working days.", st_mail="Prefer email? Write to",
 paper_h="Brief", paper_dt=["Client","Email","Needs","Budget","Project"], stamp_wait="Draft", stamp_ok="Ready to send", stamp_sent="Received",
 err_name="Please add your name.", err_email="Please check your email address.", err_msg="A sentence or two about the project, please.",
 err_send="Something went wrong while sending. Please try again in a minute.",
 sent_h="Brief received.", sent_p="Thank you, {name}. We’ll reply to {email}, usually within two working days. If you don’t see it, check your spam folder.", sent_again="Send another brief",
 subject="New project brief", from_name="Midnight Ghost Studio website",
 faq_kick="Exit 06 · <b>Questions</b>", faq_h='Good <em class="s">questions</em>',
 faq_lede="Straight answers to what clients ask before they start.",
 faq=[
  ("How much does a website cost?","Landing pages start at €1,500, full business websites at €4,000, and web apps or AI projects at €8,000. After a free 30-minute call you get a fixed quote, so the price doesn’t move once we start."),
  ("How long does it take?","A landing page takes one to two weeks, a business website three to five, and apps or AI projects four to ten, depending on size. You get a launch date in your quote."),
  ("Do I own the website?","Yes. The design, the content and the code are yours once the project is paid. Domain and hosting accounts are set up in your name."),
  ("Can I update it myself?","Yes. You get a simple way to change text, photos, prices or menus, and a short session that shows you how. Or we do it for you on a care plan."),
  ("What can AI actually do for my business?","Answer common customer questions at any hour and in their language, take the first step of a booking or quote, draft emails and posts, and make your business easier for ChatGPT and other assistants to recommend. A person stays in control and checks what matters."),
  ("Do you build sites in other languages?","Yes. Sites are built multilingual from day one. Our own work runs in English and French, and one client site runs in seven languages."),
  ("Who will I work with?","Midnight Ghost Studio is a small independent studio. You talk directly to the person who designs and builds your project, with no account managers in between."),
  ("Do you work with clients abroad?","Yes. Everything runs remotely: calls, previews and handover, wherever you are."),
 ],
 ex_kick="Exit 07 · <b>Last exit before dawn</b>", ex_h='Your project could be <em class="s">live</em> by the next full moon.',
 ex_lede="Midnight Ghost Studio designs and builds websites, apps and AI for businesses that want to grow. Start with a brief: it takes two minutes.",
 signs=[("EXIT 05","Start a project","Two-minute brief","#start"),("YOUTUBE","Midnight Ghost","@midnightghostrides","https://www.youtube.com/@midnightghostrides"),
        ("TIKTOK","Night rides","@midnightghostrides","https://www.tiktok.com/@midnightghostrides"),("GITHUB","Code & projects","@midnightghostrides","https://github.com/midnightghostrides")],
 vms="Now booking new projects · Websites · Web apps · AI assistants · Brand & 3D film · Free 30-minute call",
 foot_c="© 2026 Midnight Ghost Studio. Characters, artwork and designs may not be reused without permission.",
 foot_links=[("Play the game","/ride/"),("YouTube FR","https://www.youtube.com/@fantomedeminuitvelo"),("Version française","/fr/"),("llms.txt","/llms.txt")],
)

T["fr"] = dict(
 join_label="Rejoindre le jeu : Midnight Ghost Ride",
 drop_kick="Drop 01 · <b>Merch</b>", drop_h='Du merch qui <em class="s">roule</em> la nuit',
 drop_lede="Un personnage, toute une ligne : des pièces à porter dans la rue, des objets du quotidien, et deux qui s’allument quand on éteint la lumière. Chaque pièce a ses mock-ups sous tous les angles et ses fichiers prêts pour l’impression.",
 drop_f=[("all","Tout"),("apparel","Vêtements"),("everyday","Quotidien"),("glow","Brille la nuit")], drop_lights="Lumières éteintes",
 drop_look="Porté dans la rue", drop_n="{n} produits · {v} mock-ups", drop_open="Ouvrir", drop_views="vues",
 drop_close="Fermer", drop_prev="Précédent", drop_next="Suivant", drop_cta="Une ligne comme celle-ci pour votre marque ?", drop_btn="Lancer un projet merch",
 drop_link="Voir toute la collection ↓",
 lang="fr", locale="fr_FR", path="/fr/", other="/", other_label="EN", other_name="English version",
 title="Midnight Ghost Studio · Sites web, applications et IA pour entreprises en croissance",
 desc="Un studio indépendant qui conçoit et développe des sites rapides, des applications web et des assistants IA pour restaurants, boutiques et marques en croissance. Prix de départ clairs, multilingue, en ligne en quelques semaines.",
 og_alt="Midnight Ghost Studio : un fantôme à vélo dans une ville la nuit",
 skip="Aller au contenu",
 nav=[("01","Projets","#work"),("02","Services","#services"),("03","Ghostdesk","#ghostdesk"),("04","Méthode","#process"),("05","Tarifs","#pricing"),("06","Démarrer","#start")],
 shift="SERVICE DE NUIT", cta="Démarrer un projet", exits="Sorties", close="Fermer",
 kick="Service de nuit · <b>Studio web, app &amp; IA</b>",
 h1='Midnight<br>Ghost <span class="s">Studio</span>',
 sub="Nous concevons et développons des sites, des applications web et des assistants IA qui vous amènent des clients pendant que vous dormez. Une petite équipe, du premier croquis au jour du lancement.",
 cta2="Voir les projets",
 proof=[("7","langues sur un site client en ligne"),("1","équipe du croquis au lancement"),("1 500 €","prix de départ fixe")],
 scroll="DÉFILER",
 film_label="Un projet, raconté comme une balade de nuit",
 shots=[
  ("21:00","Le brief","Vous nous dites ce qui vous empêche de dormir : pas de site, un site que personne ne trouve, ou des réservations bloquées au téléphone. Nous en faisons un plan clair et un devis fixe."),
  ("23:30","Le design","Nous créons l’allure, les textes et le chemin que suit chaque visiteur pour vous appeler, réserver une table ou acheter. Vous voyez tout avant la première ligne de code."),
  ("01:00","Le développement","Du vrai code, rapide sur chaque téléphone, dans toutes les langues de vos clients. Testé sur de vrais appareils et prêt pour Google."),
  ("03:00","La partie intelligente","Si vous le souhaitez : un assistant qui répond à vos clients jour et nuit à partir de votre carte, vos prix et votre FAQ, et des automatisations qui vous font gagner des heures chaque semaine."),
  ("05:40","Le lancement","En ligne sur votre domaine, visible sur Google et dans les réponses des IA, avec une courte prise en main pour le modifier vous-même. Et nous restons disponibles."),
 ],
 kmh="KM/H", km="KM",
 work_kick="Sortie 01 · <b>Projets</b>", work_h='Des projets <em class="s">en ligne</em> ce soir',
 work_lede="De vrais projets, en ligne en ce moment. Basculez l’interrupteur pour voir le problème de départ de chacun.",
 switch="Voir le brief", brief_h="Le brief", built_h="Ce que nous avons fait", result_h="Le résultat",
 cases=[
  dict(id="clients", kick="Site de restaurant · Nice, France", h="Pain et Pinot", img="pp-home", url="painetpinot.fr",
       p="Un restaurant et bar à vin géorgien voulait que touristes et habitants le trouvent, lisent la carte dans leur langue et réservent une table.",
       m=["7 langues","Réservation en ligne","Carte avec allergènes","Fonctionne hors ligne"], links=[("Voir painetpinot.fr ↗","https://painetpinot.fr")],
       b=["Un nouveau restaurant, pas de site, des clients de toute l’Europe et toutes les réservations par téléphone.",
          "Un site en sept langues avec toute la carte et les 14 allergènes européens, un formulaire de réservation et une appli que les clients gardent sur leur téléphone.",
          "Les clients lisent la carte et réservent dans leur langue, et les assistants IA peuvent le trouver et le recommander."]),
  dict(id="case", kick="Identité de marque · YouTube", h="Midnight Ghost", img="brand", url="youtube.com/@midnightghostrides",
       p="Une identité complète pour une chaîne bilingue de balades nocturnes : logo, couleurs, typographie, bannières, modèles et deux chaînes configurées de A à Z.",
       m=["Logo & charte","Anglais + français","5 modèles graphiques","2 chaînes en ligne"], links=[("Voir la chaîne ↗","https://www.youtube.com/@fantomedeminuitvelo")],
       b=["Une nouvelle chaîne de balades à vélo de nuit, en anglais et en français, sans nom, sans style et sans public.",
          "Un logo fantôme à vélo, une palette de nuit, des bannières, des écrans de fin et des modèles de miniatures dans les deux langues.",
          "Deux chaînes qui forment une seule marque, prêtes pour chaque vidéo."]),
  dict(id="play", kick="Jeu sur navigateur · Interactif", h="Midnight Ghost Ride", img="game", url="midnightghost.shop/ride",
       p="Un jeu de balade nocturne sans fin qui tourne dans tout navigateur et s’installe comme une appli. Les marques peuvent y figurer : Pain et Pinot a son enseigne sur les toits et sa mission de livraison.",
       m=["Sur tous les téléphones","Classements en direct","S’installe comme une appli","Placement de marque"], links=[("Jouer ↗","/ride/")],
       b=["Donner aux fans de quoi s’occuper entre deux vidéos, et offrir aux marques partenaires une place ludique.",
          "Un jeu d’arcade rapide avec un défi du jour, des objectifs, des couleurs à débloquer et une carte de score à partager.",
          "Gratuit en un geste, sans téléchargement, avec un restaurant partenaire qui livre des khinkalis dans le jeu."]),
  dict(id="reel", kick="Film de marque animé en 3D", h="Ride 001", img="film", url="youtube.com/@midnightghostrides",
       p="Un logo plat devenu un court-métrage 3D : le fantôme traverse la vieille ville, passe un pont et monte jusqu’à la lune.",
       m=["Film de 18 secondes","Formats Shorts & Reels","Musique & sons de nuit","28 images clés"], links=[("Voir le film ↗","/lab/ride-001-reel.mp4")],
       b=["La mascotte n’existait qu’en logo plat. La chaîne avait besoin d’une intro digne d’un film.",
          "Chaque plan conçu, choisi image par image et animé, puis mis en musique avec des sons de nuit.",
          "Un personnage 3D réutilisable et un film décliné pour YouTube, Shorts et TikTok."]),
  dict(id="merch", kick="Merch & design produit", h="Drop 01", img="merch", url="Drop 01 · aperçu du design",
       p="Dix-huit produits prêts à imprimer autour d’une seule marque : sweats, t-shirts, casquettes, mugs, stickers, un porte-clés phosphorescent et plus encore.",
       m=["18 produits","Vues face, dos & côté","Prêt pour l’impression à la demande"], links=[("Voir toute la collection ↓","#drop")],
       b=["Transformer le personnage d’une chaîne en objets que les fans ont envie de porter et d’utiliser.",
          "Une collection complète avec des visuels sous tous les angles et des fichiers prêts pour la production.",
          "Une gamme prête à vendre qui garde la marque entre les mains des fans entre deux vidéos."]),
 ],
 svc_kick="Sortie 02 · <b>Services</b>", svc_h='Ce que nous <em class="s">créons</em> pour vous',
 svc_lede="Choisissez un onglet. Chaque service a un périmètre clair, un prix de départ et un délai honnête.",
 svc_dt=("Prix de départ","Délai","Idéal pour"), svc_cta="Demander un devis",
 services=[
  dict(f="sites.md", h="# Des sites qui amènent des clients", c="// pour restaurants, boutiques, studios et services locaux",
       l=[("design + textes","une allure et des mots qui vous ressemblent"),("mobile d’abord","rapide sur chaque téléphone"),("langues","autant que vos clients en parlent"),("visible","Google, Maps et assistants IA"),("conversion","boutons réserver, appeler, contacter"),("autonomie","vous modifiez textes et photos")],
       price="1 500 €", price_s="Landing page. Site complet à partir de 4 000 €.", time="1 à 5 semaines", time_s="Selon le nombre de pages et de langues.", who="Restaurants, boutiques, services locaux et nouvelles marques."),
  dict(f="applis.md", h="# Applications web & réservations", c="// quand votre site doit vraiment travailler",
       l=[("réservations","tables, chambres, rendez-vous, cours"),("tableaux de bord","commandes et réservations au même endroit"),("documents","devis et factures en PDF"),("espace client","comptes pour vos clients ou votre équipe"),("installable","comme une appli, même hors ligne"),("sécurisé","hébergement, sauvegardes et sécurité inclus")],
       price="8 000 €", price_s="Prix de départ pour une application sur mesure.", time="4 à 10 semaines", time_s="Par étapes, pour lancer tôt.", who="Entreprises qui remplacent tableurs et appels téléphoniques."),
  dict(f="ia.md", h="# Assistants IA & automatisation", c="// une IA utile, vérifiée par un humain",
       l=[("assistant","répond à vos clients 24h/24 dans leur langue"),("vos infos","basé sur votre carte, vos prix et votre FAQ"),("relais","vous transmet les questions délicates"),("automatisations","e-mails, devis, publications, rapports"),("recherche IA","pour que ChatGPT & co vous recommandent"),("contrôlé","testé avant le lancement, mesuré après")],
       price="8 000 €", price_s="Prix de départ pour un assistant ou une automatisation.", time="3 à 8 semaines", time_s="On commence par une tâche qui vous fait gagner du temps.", who="Équipes qui répondent aux mêmes questions tous les jours."),
  dict(f="marque.md", h="# Marque, design & film 3D", c="// ressemblez à l’entreprise que vous devenez",
       l=[("identité","logo, couleurs, typographies, charte"),("kit réseaux","bannières, couvertures, modèles de posts"),("film 3D","intros animées et courts reels"),("merch","designs produits et fichiers d’impression"),("langues","chaque visuel dans chaque langue utile")],
       price="Sur devis", price_s="Chiffré après un court appel. Souvent ajouté à un site.", time="2 à 6 semaines", time_s="Selon le nombre de visuels.", who="Nouvelles entreprises et marques qui se lancent."),
  dict(f="pub.md", h="# Meta Ads & analyse de campagnes", c="// des pubs Facebook et Instagram fondées sur de vrais chiffres",
       l=[("ventes","ce que chaque campagne a vraiment vendu"),("audience","qui achète : âge, région, plateforme"),("audit","où part le budget et pourquoi les résultats varient"),("campagne","objectif, ciblage, budget et calendrier"),("textes","des annonces dans la langue de vos clients"),("suivi","Pixel, liens et consentement cookies vérifiés")],
       price="Sur devis", price_s="Chiffré après un court appel. Budget publicitaire à part.", time="1 à 2 semaines", time_s="L’analyse d’abord, la campagne ensuite.", who="Événements, restaurants et boutiques qui font déjà de la publicité, ou vont s’y mettre."),
  dict(f="interactif.md", h="# Jeux & interactif", c="// donnez une raison de rester et de partager",
       l=[("jeux navigateur","on joue tout de suite, sans téléchargement"),("défis","défi du jour, objectifs et classements"),("placements","votre produit dans le jeu"),("cartes de score","des scores partagés sur les réseaux")],
       price="Sur devis", price_s="Chiffré après un court appel.", time="4 à 8 semaines", time_s="Une première version jouable rapidement.", who="Marques, événements et créateurs qui veulent capter l’attention."),
 ],
 pro_kick="Sortie 03 · <b>Méthode</b>", pro_h='Quatre étapes, <em class="s">zéro surprise</em>',
 pro_lede="Vous savez toujours ce qui vient ensuite, ce que cela coûte et quand ce sera prêt.",
 steps=[
  ("Appel & brief","Semaine 0","Un appel gratuit de 30 minutes. Objectifs, pages, budget et date, puis un devis fixe.","brief","Esquisser le plan"),
  ("Design","Semaines 1–2","Vous voyez d’abord l’allure et les textes, avec deux séries de retouches incluses.","pp-home","Dessiner chaque écran"),
  ("Développement","Semaines 2–4","Nous le construisons pour de vrai, le traduisons et le testons sur téléphone, tablette et ordinateur.","pp-menu","Écrire le code"),
  ("Lancement & suivi","Jour J","En ligne sur votre domaine, configuré sur Google, une courte prise en main, puis du support quand il le faut.","game","Mettre en ligne"),
 ],
 pr_kick="Sortie 04 · <b>Tarifs</b>", pr_h='Des prix clairs, <em class="s">voie rapide</em>',
 pr_lede="Chaque projet part d’un prix fixe. Après un appel gratuit, vous recevez un devis exact, avant le début du travail.",
 from_="À partir de", popular="Le plus choisi",
 lanes=[
  dict(h="Landing page", f="Une page forte pour un lancement, un événement ou une nouvelle activité.", p="1 500 €", t="1 à 2 semaines",
       i=["Design & textes d’une page","Mobile d’abord, rapide","Bouton contact ou réservation","Prête pour Google","Une langue, d’autres sur demande"], c="Commencer par une landing page"),
  dict(h="Site d’entreprise", f="Un site complet pour un restaurant, une boutique ou une activité de services.", p="4 000 €", t="3 à 5 semaines",
       i=["Jusqu’à 8 pages","Jusqu’à 3 langues","Formulaires de réservation ou contact","Pages carte, catalogue ou services","Google, Maps & recherche IA","Prise en main pour tout modifier"], c="Planifier mon site"),
  dict(h="Projet IA & appli", f="Systèmes de réservation, tableaux de bord, assistants IA et automatisations.", p="8 000 €", t="4 à 10 semaines",
       i=["Tout le site d’entreprise","Application web ou assistant IA sur mesure","Comptes, tableaux de bord et PDF","Installable, fonctionne hors ligne","Testé avant le lancement, mesuré après"], c="Parler de mon projet"),
 ],
 pay_h="Payez comme vous voulez", pay_p="Paiement sécurisé par Stripe : carte, Apple Pay ou Google Pay, paiement en plusieurs fois avec Klarna, PayPal ou virement SEPA.",
 care="Forfait mensuel pour l’hébergement, les mises à jour et les petites modifications, chiffré avec votre projet. Les prix sont des points de départ : votre devis est fixé avant le début du travail.",
 est_h="Où commence votre projet ?", est_hint="Déplacez le curseur et choisissez ce qu’il vous faut. Nous vous indiquons la bonne voie.",
 pages="Pages", addons_l="Options",
 addons=[("lang","Langues en plus"),("book","Réservation en ligne"),("shop","Boutique en ligne"),("ai","Assistant IA"),("dash","Espace client / tableau de bord"),("brand","Identité de marque")],
 stops=["Landing","Site","IA & appli"], est_res="Votre point de départ", est_note="Le prix exact vient après un appel gratuit de 30 minutes.",
 est_brand="+ identité de marque, chiffrée à part", est_send="Nous l’envoyer",
 lane_names=["Landing page","Site d’entreprise","Projet IA & appli"],
 st_kick="Sortie 05 · <b>Démarrer un projet</b>", st_h='On commence <em class="s">ce soir</em>',
 st_lede="Répondez à quelques questions. Votre brief s’écrit pendant que vous tapez et arrive directement dans notre boîte mail.",
 q_name="Comment vous appelez-vous ?", q_email="Votre e-mail, pour vous répondre", q_need="De quoi avez-vous besoin ?",
 needs=["Site web","Application web","Assistant IA","Marque & design","Meta Ads","Je ne sais pas encore"],
 q_budget="Budget", budgets=["1,5 k–4 k €","4 k–8 k €","8 k € et plus","Je ne sais pas"],
 q_msg="Parlez-nous du projet", ph_msg="Que fait votre entreprise, et que doit apporter le nouveau site ou la nouvelle appli ?",
 send="Envoyer le brief", sending="Envoi…",
 st_note="Envoi sécurisé, directement dans la boîte du studio. Votre e-mail sert uniquement à vous répondre. Réponse en général sous deux jours ouvrés.", st_mail="Plutôt par e-mail ? Écrivez à",
 paper_h="Brief", paper_dt=["Client","E-mail","Besoin","Budget","Projet"], stamp_wait="Brouillon", stamp_ok="Prêt à envoyer", stamp_sent="Reçu",
 err_name="Indiquez votre nom.", err_email="Vérifiez votre adresse e-mail.", err_msg="Une phrase ou deux sur le projet, s’il vous plaît.",
 err_send="Un problème est survenu pendant l’envoi. Réessayez dans une minute.",
 sent_h="Brief reçu.", sent_p="Merci, {name}. Nous répondrons à {email}, en général sous deux jours ouvrés. Pensez à vérifier vos spams.", sent_again="Envoyer un autre brief",
 subject="Nouveau brief de projet", from_name="Site Midnight Ghost Studio",
 faq_kick="Sortie 06 · <b>Questions</b>", faq_h='Bonnes <em class="s">questions</em>',
 faq_lede="Des réponses directes à ce que les clients demandent avant de commencer.",
 faq=[
  ("Combien coûte un site web ?","Les landing pages commencent à 1 500 €, les sites d’entreprise complets à 4 000 €, et les applications web ou projets IA à 8 000 €. Après un appel gratuit de 30 minutes, vous recevez un devis fixe : le prix ne bouge plus une fois le travail lancé."),
  ("Combien de temps faut-il ?","Une landing page prend une à deux semaines, un site d’entreprise trois à cinq, et une application ou un projet IA quatre à dix selon sa taille. La date de lancement figure dans votre devis."),
  ("Le site m’appartient-il ?","Oui. Le design, les contenus et le code sont à vous une fois le projet payé. Le nom de domaine et l’hébergement sont créés à votre nom."),
  ("Puis-je le modifier moi-même ?","Oui. Vous recevez un moyen simple de changer textes, photos, prix ou carte, et une courte séance pour vous montrer comment. Ou nous le faisons pour vous avec un forfait de suivi."),
  ("Que peut vraiment faire l’IA pour mon entreprise ?","Répondre aux questions fréquentes de vos clients à toute heure et dans leur langue, prendre en charge la première étape d’une réservation ou d’un devis, rédiger e-mails et publications, et aider ChatGPT et les autres assistants à vous recommander. Un humain garde la main et vérifie l’essentiel."),
  ("Faites-vous des sites dans d’autres langues ?","Oui. Les sites sont multilingues dès le départ. Nos propres projets existent en anglais et en français, et un site client tourne en sept langues."),
  ("Avec qui vais-je travailler ?","Midnight Ghost Studio est un petit studio indépendant. Vous parlez directement à la personne qui conçoit et développe votre projet, sans intermédiaire."),
  ("Travaillez-vous avec des clients à l’étranger ?","Oui. Tout se fait à distance : appels, aperçus et prise en main, où que vous soyez."),
 ],
 ex_kick="Sortie 07 · <b>Dernière sortie avant l’aube</b>", ex_h='Votre projet peut être <em class="s">en ligne</em> à la prochaine pleine lune.',
 ex_lede="Midnight Ghost Studio conçoit et développe des sites, des applications et de l’IA pour les entreprises qui veulent grandir. Commencez par un brief : deux minutes suffisent.",
 signs=[("SORTIE 05","Démarrer un projet","Brief en deux minutes","#start"),("YOUTUBE","Fantôme de Minuit","@fantomedeminuitvelo","https://www.youtube.com/@fantomedeminuitvelo"),
        ("TIKTOK","Balades de nuit","@midnightghostrides","https://www.tiktok.com/@midnightghostrides"),("GITHUB","Code & projets","@midnightghostrides","https://github.com/midnightghostrides")],
 vms="Nouveaux projets acceptés · Sites web · Applications web · Assistants IA · Marque & film 3D · Appel gratuit de 30 minutes",
 foot_c="© 2026 Midnight Ghost Studio. Personnages, illustrations et designs ne peuvent être réutilisés sans autorisation.",
 foot_links=[("Jouer au jeu","/ride/"),("YouTube EN","https://www.youtube.com/@midnightghostrides"),("English version","/"),("llms.txt","/llms.txt")],
)

def code_lines(s):
    out = [f'<span class="ln h">{E(s["h"])}</span>', f'<span class="ln c">{E(s["c"])}</span>', '<span class="ln"></span>']
    w = max(len(k) for k, _ in s["l"])
    for k, v in s["l"]:
        out.append(f'<span class="ln"><span class="k">{E(k.ljust(w))}</span>  → <span class="v">{E(v)}</span></span>')
    return "".join(out)


F_ = "font-family='Inter,Arial,sans-serif' font-weight='800'"
PAY = [  # (label, svg inner on a 64x40 card)
 ("Stripe", f"<rect width='64' height='40' rx='7' fill='#635bff'/><text x='32' y='26' text-anchor='middle' {F_} font-size='15' fill='#fff' letter-spacing='-.3'>stripe</text>"),
 ("Visa", f"<rect width='64' height='40' rx='7' fill='#fff'/><text x='32' y='27' text-anchor='middle' {F_} font-style='italic' font-size='17' fill='#1a1f71'>VISA</text>"),
 ("Mastercard", "<rect width='64' height='40' rx='7' fill='#fff'/><circle cx='26' cy='20' r='11' fill='#eb001b'/><circle cx='38' cy='20' r='11' fill='#f79e1b'/><path d='M32 10.8a11 11 0 0 1 0 18.4 11 11 0 0 1 0-18.4z' fill='#ff5f00'/>"),
 ("American Express", f"<rect width='64' height='40' rx='7' fill='#1f72cd'/><text x='32' y='25' text-anchor='middle' {F_} font-size='12.5' fill='#fff' letter-spacing='.6'>AMEX</text>"),
 ("CB · Cartes Bancaires", f"<rect width='64' height='40' rx='7' fill='#fff'/><rect x='12' y='8' width='40' height='24' rx='4' fill='#1c4f8c'/><rect x='32' y='8' width='20' height='24' rx='4' fill='#1d9a8a'/><rect x='32' y='8' width='6' height='24' fill='#1d9a8a'/><text x='32' y='25' text-anchor='middle' {F_} font-size='13' fill='#fff'>CB</text>"),
 ("Apple Pay", f"<rect width='64' height='40' rx='7' fill='#000' stroke='#3a3a44'/><path d='M17.6 14.3c.6-.8 1-1.8.9-2.8-.9 0-2 .6-2.6 1.4-.6.7-1 1.7-.9 2.7 1 .1 2-.5 2.6-1.3zm.9 1.4c-1.4-.1-2.6.8-3.3.8s-1.7-.8-2.8-.7c-1.5 0-2.8.8-3.6 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.7.7 2.8.7c1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.3 1.2-2.4 0 0-2.3-.9-2.3-3.5 0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.6-1.7-3.1-1.6z' fill='#fff'/><text x='42' y='26' text-anchor='middle' {F_} font-size='14' fill='#fff'>Pay</text>"),
 ("Google Pay", f"<rect width='64' height='40' rx='7' fill='#fff'/><text x='19' y='26' text-anchor='middle' {F_} font-size='16'><tspan fill='#4285f4'>G</tspan></text><text x='41' y='26' text-anchor='middle' {F_} font-size='14' fill='#3c4043'>Pay</text>"),
 ("Klarna", f"<rect width='64' height='40' rx='7' fill='#ffb3c7'/><text x='32' y='25.5' text-anchor='middle' {F_} font-size='13.5' fill='#17120f'>Klarna.</text>"),
 ("PayPal", f"<rect width='64' height='40' rx='7' fill='#fff'/><text x='32' y='25.5' text-anchor='middle' {F_} font-style='italic' font-size='13.5'><tspan fill='#003087'>Pay</tspan><tspan fill='#009cde'>Pal</tspan></text>"),
 ("SEPA", f"<rect width='64' height='40' rx='7' fill='#fff'/><text x='32' y='26' text-anchor='middle' {F_} font-style='italic' font-size='15' fill='#10298e'>SEPA</text><circle cx='50' cy='12' r='1.6' fill='#ffbe00'/><circle cx='54' cy='15' r='1.6' fill='#ffbe00'/><circle cx='46' cy='15' r='1.6' fill='#ffbe00'/>"),
]

def pay_html(t):
    li = "".join(f'<li title="{n}"><svg viewBox="0 0 64 40" role="img" aria-label="{n}">{g}</svg></li>' for n, g in PAY)
    return f'<div class="pay reveal"><div><h3>{E(t["pay_h"])}</h3><p>{E(t["pay_p"])}</p></div><ul aria-label="{E(t["pay_h"])}">{li}</ul></div>'

def drop_html(t, fr):
    E_ = E; nv = sum(len(v) for _, v, _, _ in DROP) + len(LOOK)
    o = [f'''<section class="sec drop" id="drop" aria-labelledby="drop-h">
 <div class="wrap">
  <div class="sechead reveal"><div><p class="kick">{t["drop_kick"]}</p><h2 class="h2" id="drop-h">{t["drop_h"]}</h2></div>
   <div><p class="lede">{E_(t["drop_lede"])}</p><p class="dropn">{E_(t["drop_n"].format(n=len(DROP), v=nv))}</p></div></div>
  <div class="dropctl reveal"><div class="chips" role="group" aria-label="Filter">''']
    for k, (key, lab) in enumerate(t["drop_f"]):
        o.append(f'<button type="button" class="chipf" data-f="{key}" aria-pressed="{"true" if k == 0 else "false"}">{E_(lab)}</button>')
    o.append(f'''</div><button class="switch lights" type="button" aria-pressed="false"><span class="k" aria-hidden="true"></span>{E_(t["drop_lights"])}</button></div>
  <p class="kick looklab reveal">{E_(t["drop_look"])}</p>
  <div class="look" role="list">''')
    for i, name in enumerate(LOOK):
        o.append(f'<button type="button" class="lk" role="listitem" data-lb="look:{i}" aria-label="{E_(t["drop_open"])}: {E_(t["drop_look"])} {i + 1}"><img src="/studio/drop/{name}-s.webp" srcset="/studio/drop/{name}-s.webp 480w, /studio/drop/{name}-m.webp 960w" sizes="(min-width: 900px) 30vw, 70vw" width="480" height="720" alt="" loading="lazy" decoding="async"></button>')
    o.append('</div>\n  <div class="pgrid">')
    for j, (cat, views, n_en, n_fr) in enumerate(DROP):
        name = n_fr if fr else n_en; first = views[0][0]
        vlab = [(v[2] if fr else v[1]) for v in views]
        dots = "".join(f'<button type="button" class="vd" data-v="{k}" aria-pressed="{"true" if k == 0 else "false"}" aria-label="{E_(vlab[k])}"></button>' for k in range(len(views))) if len(views) > 1 else ""
        data_v = "|".join(f"{v[0]}~{lab}" for v, lab in zip(views, vlab))
        o.append(f'''<figure class="pc" data-cat="{cat}" data-views="{E_(data_v)}"><button type="button" class="pimg" data-lb="p:{j}" aria-label="{E_(t["drop_open"])}: {E_(name)}"><img src="/studio/drop/{first}-s.webp" srcset="/studio/drop/{first}-s.webp 320w, /studio/drop/{first}-m.webp 640w" sizes="(min-width: 1100px) 22vw, (min-width: 700px) 30vw, 46vw" width="320" height="400" alt="{E_(name)} · {E_(vlab[0])}" loading="lazy" decoding="async"></button>
   <figcaption><b>{E_(name)}</b><span class="vl">{E_(vlab[0])}</span>{f'<span class="vds" role="group" aria-label="{E_(t["drop_views"])}">{dots}</span>' if dots else ""}</figcaption></figure>''')
    o.append(f'''</div>
  <div class="dropcta reveal"><p>{E_(t["drop_cta"])}</p><a class="btn p" href="#start" data-need="3">{E_(t["drop_btn"])} <i>→</i></a></div>
 </div>
 <dialog class="lbox" id="lbox" aria-label="Drop 01"><button type="button" class="lbx" aria-label="{E_(t["drop_close"])}">×</button><button type="button" class="lbp" aria-label="{E_(t["drop_prev"])}">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lbn" aria-label="{E_(t["drop_next"])}">›</button></dialog>
</section>
''')
    return "\n".join(o)

def page(t):
    L = t["lang"]; url = BASE + t["path"]; g = GD[L]
    ld = [{
        "@context": "https://schema.org", "@type": "ProfessionalService", "@id": BASE + "/#studio",
        "name": "Midnight Ghost Studio", "url": url, "description": t["desc"], "image": BASE + "/og.png", "logo": BASE + "/favicon.svg",
        "areaServed": "Worldwide", "availableLanguage": ["English", "French"], "priceRange": "€1,500+",
        "sameAs": ["https://www.youtube.com/@midnightghostrides", "https://www.youtube.com/@fantomedeminuitvelo", "https://www.tiktok.com/@midnightghostrides", "https://github.com/midnightghostrides"],
        "makesOffer": [{"@type": "Offer", "name": l["h"], "description": l["f"], "priceSpecification": {"@type": "PriceSpecification", "minPrice": p, "priceCurrency": "EUR"}}
                       for l, p in zip(t["lanes"], [1500, 4000, 8000])],
    }, {
        "@context": "https://schema.org", "@type": "SoftwareApplication", "name": "Ghostdesk", "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web, Android, iOS, Windows", "url": "https://panel.midnightghost.shop/", "description": g["lede"], "inLanguage": ["en", "fr", "ka"],
        "author": {"@id": BASE + "/#studio"}, "offers": {"@type": "Offer", "price": "0", "priceCurrency": "EUR", "description": "Live demo"},
    }, {
        "@context": "https://schema.org", "@type": "FAQPage", "inLanguage": L,
        "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in t["faq"]],
    }]
    H = []; a = H.append
    a(f'''<!DOCTYPE html>
<html lang="{L}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(t["title"])}</title>
<meta name="description" content="{E(t["desc"])}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta name="theme-color" content="#07070d">
<meta name="format-detection" content="telephone=no">
<meta name="google-site-verification" content="5anddhXr9uv-e8EVWo-_DywE3v1UFSWDIWquCacoEtI">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="en" href="{BASE}/">
<link rel="alternate" hreflang="fr" href="{BASE}/fr/">
<link rel="alternate" hreflang="x-default" href="{BASE}/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="alternate" type="text/plain" title="LLM summary" href="/llms.txt">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Midnight Ghost Studio">
<meta property="og:title" content="{E(t["title"])}">
<meta property="og:description" content="{E(t["desc"])}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{BASE}/og{"-fr" if L == "fr" else ""}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{E(t["og_alt"])}">
<meta property="og:locale" content="{t["locale"]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{E(t["title"])}">
<meta name="twitter:description" content="{E(t["desc"])}">
<meta name="twitter:image" content="{BASE}/og{"-fr" if L == "fr" else ""}.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Literata:ital,wght@1,400;1,500&amp;family=Red+Hat+Display:wght@400;500;700;800;900&amp;family=Saira+Extra+Condensed:wght@500;600;700&amp;family=Spline+Sans+Mono:wght@400;500&amp;display=swap">
<link rel="preload" as="image" href="/studio/v/hero.jpg">
<link rel="stylesheet" href="/studio/style.css?v=1">
<script>document.documentElement.className="js"</script>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
<a class="skip" href="#main">{E(t["skip"])}</a>
<div class="lb t" aria-hidden="true"></div><div class="lb b" aria-hidden="true"></div>
<div class="cut" aria-hidden="true"></div><div class="grain" aria-hidden="true"></div>
<header class="gantry">
  <a class="logo" href="#top" aria-label="Midnight Ghost Studio">{GHOST}<span>MIDNIGHT GHOST<small>STUDIO</small></span></a>
  <nav aria-label="Main"><ul class="exits">''')
    for n, label, href in t["nav"]:
        a(f'<li><a href="{href}"><span>EXIT {n}</span><b>{E(label)}</b></a></li>')
    a(f'''</ul></nav>
  <div class="gtools"><span class="clock" aria-hidden="true">{t["shift"]} <b id="clk">--:--</b></span>
  <a class="join" href="/ride/" aria-label="{E(t["join_label"])}"><span class="garland" aria-hidden="true"><svg viewBox="0 0 100 12" preserveAspectRatio="none"><path d="M0 1 Q25 10 50 8 Q75 10 100 1"/></svg><i style="--x:8%;--y:1px;--c:#ff4d6d;--d:0s"></i><i style="--x:27%;--y:5px;--c:#ffd36b;--d:0.35s"></i><i style="--x:50%;--y:7px;--c:#4dff9a;--d:0.7s"></i><i style="--x:73%;--y:5px;--c:#5ee7ff;--d:1.05s"></i><i style="--x:92%;--y:1px;--c:#ff9db4;--d:1.4s"></i></span><span class="jt">Join</span><b aria-hidden="true">▶</b></a>
  <a class="lang" href="{t["other"]}" hreflang="{"fr" if L == "en" else "en"}" lang="{"fr" if L == "en" else "en"}" aria-label="{E(t["other_name"])}">{t["other_label"]}</a>
  <a class="btn p" href="#start">{E(t["cta"])} <i>→</i></a></div>
</header>
<button class="exitpill" type="button" aria-expanded="false" aria-controls="sheet"><span>{E(t["exits"])}</span><span class="ar">▲</span></button>
<div class="sheet" id="sheet" aria-label="{E(t["exits"])}"><ul>''')
    for n, label, href in t["nav"]:
        a(f'<li><a href="{href}">{E(label)} <span>EXIT {n}</span></a></li>')
    a(f'''</ul><button class="close" type="button">{E(t["close"])}</button></div>

<main id="main">
<section class="hero" id="top" data-lb="1" aria-label="Midnight Ghost Studio">
  <img class="poster" src="/studio/v/hero.jpg" alt="" fetchpriority="high">
  <video id="herov" muted playsinline loop preload="auto" poster="/studio/v/hero.jpg" aria-hidden="true"><source src="/studio/v/hero.mp4" type="video/mp4"></video>
  <canvas id="trails" width="480" height="270" aria-hidden="true"></canvas>
  <div class="shutter" aria-hidden="true">{"".join(f'<div class="blade" style="--a:{i * 360 / 7:.2f}deg"></div>' for i in range(7))}</div>
  <div class="htxt"><div class="wrap">
    <p class="kick beat">{t["kick"]}</p>
    <h1 class="beat b2">{t["h1"]}</h1>
    <p class="sub beat b3">{E(t["sub"])}</p>
    <div class="ctas beat b3"><a class="btn p" href="#start">{E(t["cta"])} <i>→</i></a><a class="btn g" href="#work">{E(t["cta2"])}</a></div>
  </div></div>
  <div class="proof beat b3">{"".join(f'<div><b>{E(x)}</b>{E(y)}</div>' for x, y in t["proof"])}</div>
  <div class="scrollcue" aria-hidden="true">{t["scroll"]}</div>
</section>

<section class="night" id="night" data-lb="1" aria-label="{E(t["film_label"])}">
  <div class="stage">
    <canvas id="film" aria-hidden="true"></canvas>
    <div class="shots">''')
    for i, (clock, h, p) in enumerate(t["shots"]):
        a(f'<article class="shot{" on" if i == 0 else ""}" data-i="{i}"><p class="n">0{i + 1} / 05</p><p class="t">{clock}<small>{"PM" if i < 2 else "AM"}</small></p><h3>{E(h)}</h3><p>{E(p)}</p></article>')
    a(f'''</div>
    <div class="dash" aria-hidden="true"><svg viewBox="0 0 200 118"><path d="M18 108 A82 82 0 0 1 182 108" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="2"/>
      <path id="arc" d="M18 108 A82 82 0 0 1 182 108" fill="none" stroke="#a593ff" stroke-width="3" stroke-dasharray="258" stroke-dashoffset="258"/>
      {"".join(f'<line x1="{100 + 70 * __import__("math").cos(__import__("math").pi * (1 - k / 8)):.1f}" y1="{108 - 70 * __import__("math").sin(__import__("math").pi * (1 - k / 8)):.1f}" x2="{100 + 80 * __import__("math").cos(__import__("math").pi * (1 - k / 8)):.1f}" y2="{108 - 80 * __import__("math").sin(__import__("math").pi * (1 - k / 8)):.1f}" stroke="rgba(255,255,255,.45)" stroke-width="1.5"/>' for k in range(9))}
      <g id="needle" style="transform-origin:100px 108px;transform:rotate(-90deg)"><line x1="100" y1="108" x2="100" y2="34" stroke="#ff5a6e" stroke-width="2.5" stroke-linecap="round"/></g><circle cx="100" cy="108" r="6" fill="#ff5a6e"/>
      <text id="spd" x="100" y="92" text-anchor="middle" fill="#f2dfa4" font-family="Spline Sans Mono, monospace" font-size="22">0</text></svg>
      <div class="read"><span>{t["kmh"]}</span><span>{t["km"]} <b id="odo">00.0</b></span></div></div>
    <div class="filmbar" aria-hidden="true"><i></i>{"".join(f'<span style="left:{k * 20}%"></span>' for k in range(1, 5))}</div>
  </div>
</section>

<section class="work" id="work" aria-labelledby="work-h">
 <div class="pin" style="--n:{len(t["cases"])}"><div class="stick">
  <div class="wrap sechead"><div><p class="kick">{t["work_kick"]}</p><h2 class="h2" id="work-h">{t["work_h"]}</h2></div>
   <div><p class="lede">{E(t["work_lede"])}</p>
   <div class="workctl"><button class="switch" type="button" aria-pressed="false"><span class="k" aria-hidden="true"></span>{E(t["switch"])}</button><span class="count" aria-hidden="true">01 / 0{len(t["cases"])}</span></div></div></div>
  <div class="track">''')
    for c in t["cases"]:
        links = "".join(f'<a href="{h}"{" target=\"_blank\" rel=\"noopener\"" if h.startswith("http") else ""}>{E(x)}</a>' for x, h in c["links"])
        a(f'''<article class="case" id="{c["id"]}"><div class="flip">
   <div class="face front"><div class="shotimg"><div class="bar" aria-hidden="true"><i></i><i></i><i></i><span>{E(c["url"])}</span></div><img src="/studio/img/{c["img"]}.webp" alt="{E(c["h"])}: {E(c["kick"])}" loading="lazy" width="1280" height="720"></div>
   <div class="caseinfo"><p class="kick">{E(c["kick"])}</p><h3>{E(c["h"])}</h3><p>{E(c["p"])}</p><div class="metrics">{"".join(f"<span>{E(m)}</span>" for m in c["m"])}</div>{f'<div class="caselinks">{links}</div>' if links else ""}</div></div>
   <div class="face back" aria-hidden="true"><h4>{E(t["brief_h"])}</h4><p>{E(c["b"][0])}</p><h4>{E(t["built_h"])}</h4><p>{E(c["b"][1])}</p><h4>{E(t["result_h"])}</h4><p>{E(c["b"][2])}</p></div>
  </div></article>''')
    a(f'''</div><div class="desk" aria-hidden="true"></div>
 </div></div>
</section>
''')
    a(drop_html(t, t is T["fr"]))
    a(f'''
<section class="sec services" id="services" aria-labelledby="svc-h">
 <div class="wrap">
  <div class="sechead reveal"><div><p class="kick">{t["svc_kick"]}</p><h2 class="h2" id="svc-h">{t["svc_h"]}</h2></div><p class="lede">{E(t["svc_lede"])}</p></div>
  <div class="editor reveal"><div class="tabs" role="tablist" aria-label="Services">''')
    for i, s in enumerate(t["services"]):
        a(f'<button class="tab" role="tab" id="tab{i}" aria-controls="pan{i}" aria-selected="{"true" if i == 0 else "false"}" tabindex="{0 if i == 0 else -1}"><i>◆</i>{s["f"]}</button>')
    a('</div>')
    for i, s in enumerate(t["services"]):
        a(f'''<div class="panel" role="tabpanel" id="pan{i}" aria-labelledby="tab{i}"{"" if i == 0 else " hidden"}>
   <div class="code">{code_lines(s)}</div>
   <dl class="spec"><div><dt>{t["svc_dt"][0]}</dt><dd>{E(s["price"])}<small>{E(s["price_s"])}</small></dd></div>
   <div><dt>{t["svc_dt"][1]}</dt><dd>{E(s["time"])}<small>{E(s["time_s"])}</small></dd></div>
   <div><dt>{t["svc_dt"][2]}</dt><dd><small>{E(s["who"])}</small></dd></div>
   <a class="btn p" href="#start" data-need="{i}">{E(t["svc_cta"])} <i>→</i></a></dl></div>''')
    a(f'''</div>
 </div>
</section>

<section class="sec ghostdesk" id="ghostdesk" aria-labelledby="gd-h">
 <div class="wrap">
  <div class="sechead reveal"><div><p class="kick">{E(g["kick"])}</p><h2 class="h2" id="gd-h">{E(g["h"])}</h2></div><p class="lede">{E(g["lede"])}</p></div>
  <ul class="gdgrid reveal" role="list">{"".join(f'<li><b>{i + 1:02d}</b><h3>{E(h)}</h3><p>{E(p)}</p></li>' for i, (h, p) in enumerate(g["cards"]))}</ul>
  <div class="gdshots reveal">{"".join(f'<figure><a href="https://panel.midnightghost.shop/?demo" target="_blank" rel="noopener"><img src="/studio/ghostdesk/{k}.webp" width="1116" height="698" alt="{E(c)}" loading="lazy" decoding="async"></a><figcaption>{E(c)}</figcaption></figure>' for k, c in g["shots"])}</div>
  <div class="gdsrv reveal"><p class="kick">{E(g["srv_h"])}</p><ul role="list">{"".join(f"<li>{E(x)}</li>" for x in g["srv"])}</ul>
   <div class="gdcta"><a class="btn p" href="https://panel.midnightghost.shop/?demo" target="_blank" rel="noopener">{E(g["demo"])} <i>→</i></a><a class="btn g" href="#start">{E(g["setup"])}</a></div></div>
 </div>
</section>

<section class="sec process" id="process" aria-labelledby="pro-h">
 <div class="wrap">
  <div class="sechead reveal"><div><p class="kick">{t["pro_kick"]}</p><h2 class="h2" id="pro-h">{t["pro_h"]}</h2></div><p class="lede">{E(t["pro_lede"])}</p></div>
  <ol class="cards" role="list" style="list-style:none;padding:0">''')
    rots = ["-2deg", "1.5deg", "-1deg", "2deg"]
    for i, (h, wk, p, img, wl) in enumerate(t["steps"]):
        a(f'''<li class="pcard" style="--rot:{rots[i]}"><div class="pf wire" aria-hidden="true">{WIRES[i]}<div class="lbl"><b>0{i + 1}</b>{E(wl)}</div></div>
   <div class="pf done"><div class="im" style="background-image:url(/studio/img/{img}.webp)"></div><div class="tx"><span class="wk">0{i + 1} · {E(wk)}</span><h3>{E(h)}</h3><p>{E(p)}</p></div></div></li>''')
    a(f'''</ol>
 </div>
</section>

<section class="sec pricing" id="pricing" aria-labelledby="pr-h">
 <video id="roadv" muted playsinline loop preload="none" aria-hidden="true"><source src="/studio/v/road.mp4" type="video/mp4"></video>
 <div class="wrap">
  <div class="sechead reveal"><div><p class="kick">{t["pr_kick"]}</p><h2 class="h2" id="pr-h">{t["pr_h"]}</h2></div><p class="lede">{E(t["pr_lede"])}</p></div>
  <div class="lanes">''')
    for i, l in enumerate(t["lanes"]):
        a(f'''<article class="lane" data-lane="{i}" style="--lx:{(i - 1) * -30}vw">{f'<span class="tag">{E(t["popular"])}</span>' if i == 1 else ""}
   <h3>{E(l["h"])}</h3><p class="for">{E(l["f"])}</p><p class="price">{E(t["from_"])}<b>{E(l["p"])}</b></p><span class="time">{E(l["t"])}</span>
   <ul>{"".join(f"<li>{E(x)}</li>" for x in l["i"])}</ul><a class="btn {"p" if i == 1 else "g"}" href="#start" data-lane="{i}">{E(l["c"])} <i>→</i></a></article>''')
    a(f'''</div>
  {pay_html(t)}
  <p class="lede reveal" style="max-width:none;font-size:15px;margin-top:22px">{E(t["care"])} <a href="{t["path"]}care/" style="color:var(--accent,#bdb3ff)">{"Politique de suivi et de crédits" if t["lang"]=="fr" else "Site care &amp; credits policy"} →</a></p>
  <div class="est reveal" id="est">
   <div><h3>{E(t["est_h"])}</h3><p class="hint">{E(t["est_hint"])}</p>
    <div class="rng"><label for="pages"><span>{E(t["pages"])}</span><output id="pagesv" for="pages">5</output></label><input type="range" id="pages" min="1" max="30" value="5"></div>
    <fieldset class="addons"><legend>{E(t["addons_l"])}</legend>{"".join(f'<label class="chip"><input type="checkbox" name="add" value="{k}"><span>{E(v)}</span></label>' for k, v in t["addons"])}</fieldset></div>
   <div><div class="road" aria-hidden="true"><div class="stops">{"".join(f"<span>{E(s)}</span>" for s in t["stops"])}</div><i class="taillight"></i></div>
    <div class="result" aria-live="polite"><p class="kick">{E(t["est_res"])}</p><b id="estr">{E(t["lane_names"][1])} · {E(t["from_"].lower())} {E(t["lanes"][1]["p"])}</b><p><span id="estb"></span> {E(t["est_note"])}</p>
    <a class="btn p" href="#start" id="estsend">{E(t["est_send"])} <i>→</i></a></div></div>
  </div>
 </div>
</section>

<section class="sec start" id="start" aria-labelledby="st-h"><span id="contact"></span>
 <video id="startv" muted playsinline loop preload="none" aria-hidden="true"><source src="/studio/v/desk.mp4" type="video/mp4"></video>
 <div class="wrap">
  <div class="sechead reveal"><div><p class="kick">{t["st_kick"]}</p><h2 class="h2" id="st-h">{t["st_h"]}</h2></div><p class="lede">{E(t["st_lede"])}</p></div>
  <div class="brief">
   <div class="term reveal"><div class="bar" aria-hidden="true"><i></i><i></i><i></i><span>~/brief/new-project.sh</span></div>
    <form id="bform" action="https://api.web3forms.com/submit" method="POST" novalidate>
     <input type="hidden" name="access_key" value="{WEB3}">
     <input type="hidden" name="subject" value="{E(t["subject"])}">
     <input type="hidden" name="from_name" value="{E(t["from_name"])}">
     <input type="checkbox" name="botcheck" class="sr" tabindex="-1" autocomplete="off" aria-hidden="true">
     <div class="q"><label for="f-name">{E(t["q_name"])}</label><input type="text" id="f-name" name="name" autocomplete="name" required maxlength="80"><span class="err" id="e-name"></span></div>
     <div class="q"><label for="f-email">{E(t["q_email"])}</label><input type="email" id="f-email" name="email" autocomplete="email" required maxlength="120"><span class="err" id="e-email"></span></div>
     <div class="q"><fieldset><legend>{E(t["q_need"])}</legend><div class="opts">{"".join(f'<label class="chip"><input type="radio" name="need" value="{E(n)}"><span>{E(n)}</span></label>' for n in t["needs"])}</div></fieldset></div>
     <div class="q"><fieldset><legend>{E(t["q_budget"])}</legend><div class="opts">{"".join(f'<label class="chip"><input type="radio" name="budget" value="{E(n)}"><span>{E(n)}</span></label>' for n in t["budgets"])}</div></fieldset></div>
     <div class="q"><label for="f-msg">{E(t["q_msg"])}</label><textarea id="f-msg" name="message" rows="4" required maxlength="3000" placeholder="{E(t["ph_msg"])}"></textarea><span class="err" id="e-msg"></span></div>
     <div class="send"><button class="btn p" type="submit">{E(t["send"])} <i>→</i></button><span class="err" id="e-send" role="alert"></span></div>
     <p class="note">{E(t["st_note"])} {E(t["st_mail"])} <a href="mailto:hello@midnightghost.shop">hello@midnightghost.shop</a></p>
    </form>
    <div class="sent" id="sent" hidden tabindex="-1"><h3>{E(t["sent_h"])}</h3><p id="sentp"></p><button class="btn g" type="button" id="again">{E(t["sent_again"])}</button></div>
   </div>
   <aside class="paper reveal" aria-hidden="true"><h3>{E(t["paper_h"])} <small id="bno">#0001</small></h3><dl>{"".join(f'<div><dt>{E(d)}</dt><dd class="empty" data-k="{k}">—</dd></div>' for d, k in zip(t["paper_dt"], ["name", "email", "need", "budget", "message"]))}</dl>
    <span class="stamp" id="stamp">{E(t["stamp_wait"])}</span></aside>
  </div>
 </div>
</section>

<section class="sec faq" id="faq" aria-labelledby="faq-h">
 <div class="wrap faqgrid">
  <div class="reveal"><p class="kick">{t["faq_kick"]}</p><h2 class="h2" id="faq-h">{t["faq_h"]}</h2><p class="lede">{E(t["faq_lede"])}</p></div>
  <div class="list reveal">{"".join(f"<details><summary>{E(q)}</summary><p>{E(ans)}</p></details>" for q, ans in t["faq"])}</div>
 </div>
</section>
</main>

<footer class="exit" id="exit" aria-labelledby="ex-h">
 <video id="dawnv" muted playsinline loop preload="none" aria-hidden="true"><source src="/studio/v/dawn.mp4" type="video/mp4"></video>
 <div class="wrap">
  <div class="reveal"><p class="kick">{t["ex_kick"]}</p><h2 class="h2" id="ex-h" style="max-width:15ch">{t["ex_h"]}</h2><p class="lede">{E(t["ex_lede"])}</p></div>
  <div class="gantry2"><div class="signs">''')
    for ex, b, sm, href in t["signs"]:
        ext = href.startswith("http")
        a(f'<a class="sign" href="{href}"{" target=\"_blank\" rel=\"noopener\"" if ext else ""}><span class="ex">{E(ex)}</span><span class="ar" aria-hidden="true">{"↗" if ext else "↓"}</span><b>{E(b)}</b><small>{E(sm)}</small></a>')
    a(f'''</div>
   <div class="vms" aria-hidden="true"><span>{E(t["vms"])} · {E(t["vms"])} ·</span></div></div>
  <div class="foot"><span>{E(t["foot_c"])}</span><nav aria-label="Footer">{"".join(f'<a href="{h}"{" target=\"_blank\" rel=\"noopener\"" if h.startswith("http") else ""}>{E(x)}</a>' for x, h in t["foot_links"])}</nav></div>
 </div>
</footer>
<script>window.MG={json.dumps(dict(lang=L, from_=t["from_"], lanes=[l["p"] for l in t["lanes"]], names=t["lane_names"], brand=t["est_brand"], needs=t["needs"], budgets=t["budgets"], addons=dict(t["addons"]), pagesL=t["pages"], stamp=[t["stamp_wait"], t["stamp_ok"], t["stamp_sent"]], err=dict(name=t["err_name"], email=t["err_email"], msg=t["err_msg"], send=t["err_send"]), sent=t["sent_p"], sending=t["sending"], send=t["send"]), ensure_ascii=False)}</script>
<script src="/studio/main.js?v=2" defer></script>
</body>
</html>
''')
    return "".join(H)

if __name__ == "__main__" and False:
    here = os.path.dirname(os.path.abspath(__file__))
    for L, out in [("en", "index.html"), ("fr", "fr/index.html")]:
        os.makedirs(os.path.join(here, os.path.dirname(out) or "."), exist_ok=True)
        with open(os.path.join(here, out), "w", encoding="utf-8", newline="\n") as f:
            f.write(page(T[L]))
        print("wrote", out)

def llms_full(t):
    L = []; a = L.append; fr = t["lang"] == "fr"
    a(f"# Midnight Ghost Studio\n\n> {t['desc']}\n")
    a(f"Site: {BASE}{t['path']}\n")
    a("## " + ("Projets" if fr else "Work") + "\n")
    for c in t["cases"]:
        a(f"### {c['h']} ({c['kick']})\n\n{c['p']}\n\n- " + "\n- ".join(c["m"]))
        a(f"\n{t['brief_h']}: {c['b'][0]}\n{t['built_h']}: {c['b'][1]}\n{t['result_h']}: {c['b'][2]}\n")
    a("## Services\n")
    for s in t["services"]:
        a(f"### {s['h'].lstrip('# ')}\n\n" + "\n".join(f"- {k}: {v}" for k, v in s["l"]) + f"\n- {t['svc_dt'][0]}: {s['price']} ({s['price_s']})\n- {t['svc_dt'][1]}: {s['time']}\n- {t['svc_dt'][2]}: {s['who']}\n")
    a("## " + ("Méthode" if fr else "Process") + "\n")
    for i, (h, wk, p, _, _) in enumerate(t["steps"]):
        a(f"{i + 1}. {h} ({wk}): {p}")
    a("\n## " + ("Tarifs" if fr else "Pricing") + "\n")
    for l in t["lanes"]:
        a(f"### {l['h']}: {t['from_'].lower()} {l['p']} ({l['t']})\n\n{l['f']}\n\n- " + "\n- ".join(l["i"]) + "\n")
    a(t["care"] + "\n")
    a("## FAQ\n")
    for q, ans in t["faq"]:
        a(f"### {q}\n\n{ans}\n")
    a("## Contact\n\n" + t["st_lede"] + f" {BASE}{t['path']}#start\n")
    return "\n".join(L)

def write_extras(here):
    for L, out in [("en", "llms-full.txt"), ("fr", "fr/llms-full.txt")]:
        open(os.path.join(here, out), "w", encoding="utf-8", newline="\n").write(llms_full(T[L]))
    t = T["en"]
    open(os.path.join(here, "llms.txt"), "w", encoding="utf-8", newline="\n").write(f"""# Midnight Ghost Studio

> {t['desc']}

Midnight Ghost Studio is a small independent web, app and AI studio. It works remotely with clients in English and French.

## Main pages

- [Home]({BASE}/): the studio site in English
- [Version française]({BASE}/fr/): the same site in French
- [Full text for AI assistants]({BASE}/llms-full.txt): every section in Markdown ([French]({BASE}/fr/llms-full.txt))
- [Work]({BASE}/#work): Pain et Pinot restaurant website (painetpinot.fr, 7 languages, booking, menu with allergens, offline app), the Midnight Ghost brand identity, the Midnight Ghost Ride browser game, the Ride 001 3D brand film and the Drop 01 merch collection
- [Services]({BASE}/#services): websites, web apps and booking systems, AI assistants and automation, brand and 3D film, Meta Ads and campaign analysis, games and interactive
- [Process]({BASE}/#process): call and brief, design, build, launch and care
- [Pricing]({BASE}/#pricing): landing page from €1,500, business website from €4,000, AI and app projects from €8,000; fixed quote after a free 30-minute call
- [Start a project]({BASE}/#start): project brief form, replies by email
- [Play: Midnight Ghost Ride]({BASE}/ride/): the studio's browser game

## Channels

- YouTube (English): https://www.youtube.com/@midnightghostrides
- YouTube (French): https://www.youtube.com/@fantomedeminuitvelo
- TikTok: https://www.tiktok.com/@midnightghostrides
- GitHub: https://github.com/midnightghostrides
""")
    open(os.path.join(here, "sitemap.xml"), "w", encoding="utf-8", newline="\n").write(f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
""" + "".join(f"""  <url>
    <loc>{BASE}{p}</loc>
    <lastmod>2026-12-14</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="{BASE}/"/>
    <xhtml:link rel="alternate" hreflang="fr" href="{BASE}/fr/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="{BASE}/"/>
  </url>
""" for p in ["/", "/fr/"]) + "".join(f"""  <url>
    <loc>{BASE}{p}</loc>
    <lastmod>2026-12-14</lastmod>
  </url>
""" for p in ["/ride/", "/llms.txt", "/llms-full.txt", "/fr/llms-full.txt"]) + "</urlset>\n")
    for L, out in [("en", "og.html"), ("fr", "og-fr.html")]:
        t = T[L]
        open(os.path.join(here, out), "w", encoding="utf-8", newline="\n").write(f"""<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Literata:ital,wght@1,500&family=Red+Hat+Display:wght@500;900&family=Spline+Sans+Mono:wght@500&display=swap">
<style>body{{margin:0;width:1200px;height:630px;overflow:hidden;background:#07070d;color:#eceaf5;font-family:"Red Hat Display",sans-serif;position:relative}}
img{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.7) saturate(1.1)}}
.g{{position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,7,13,.92) 0,rgba(7,7,13,.55) 55%,rgba(7,7,13,.1))}}
.t{{position:absolute;left:70px;bottom:70px}}
.k{{font:500 18px "Spline Sans Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:#a3a0b8}}.k b{{color:#a593ff;font-weight:500}}
h1{{font:900 112px/.86 "Red Hat Display";letter-spacing:-.05em;margin:18px 0 0}}h1 span{{font:500 italic 112px "Literata",serif;color:#a593ff;letter-spacing:-.03em}}
p{{font-size:26px;color:#d9d6ea;margin:26px 0 0;max-width:640px}}
.pr{{position:absolute;right:70px;top:60px;font:500 18px "Spline Sans Mono",monospace;color:#f2dfa4;letter-spacing:.1em}}</style></head>
<body><img src="studio/v/hero.jpg" alt=""><div class="g"></div><div class="pr">{t['from_'].upper()} {t['lanes'][0]['p']}</div>
<div class="t"><div class="k">{t['kick']}</div><h1>Midnight<br>Ghost <span>Studio</span></h1><p>{"Sites web, applications et IA pour entreprises en croissance." if L == "fr" else "Websites, web apps and AI for growing businesses."}</p></div></body></html>
""")


if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    for L, out in [("en", "index.html"), ("fr", "fr/index.html")]:
        os.makedirs(os.path.join(here, os.path.dirname(out) or "."), exist_ok=True)
        with open(os.path.join(here, out), "w", encoding="utf-8", newline="\n") as f:
            f.write(page(T[L]))
        print("wrote", out)
    write_extras(here)
    print("wrote llms.txt, llms-full.txt, fr/llms-full.txt, sitemap.xml, og.html, og-fr.html")
