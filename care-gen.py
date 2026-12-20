# Builds the site-care & credits policy page: care/index.html (EN) and fr/care/index.html (FR).
# Every site the studio builds links here from its footer credit line.
import os, html
HERE = os.path.dirname(os.path.abspath(__file__))

C = {
 "en": dict(path="care", other="/fr/care/", other_l="FR", title="Site care & credits policy",
  kick="Midnight Ghost Studio · policy",
  lede="Every website we build carries the same promise: the brand stays yours, and we keep watching the site after launch, for security and for anything new worth adding.",
  secs=[
   ("01", "Your brand, your copyright", [
     "The name, logo, texts, photos, menus and prices belong to you, the client. The footer of your site shows “© year · your business”.",
     "Next to it a short credit line reads “Site by Midnight Ghost Studio”, linking to this page. It tells visitors who built and looks after the site. It never claims your brand.",
     "We may show your site in our portfolio. Ask us and we take it down."]),
   ("02", "Security monitoring", [
     "We check that the site is online and that its HTTPS certificate is valid.",
     "We apply security fixes to the framework and its packages, and watch the domain and DNS so nothing expires by surprise.",
     "We make sure contact and booking forms still reach you.",
     "If something breaks, we fix it and tell you what happened."]),
   ("03", "Updates and what's new", [
     "We follow new browser, phone and Google requirements and adapt your site when they change.",
     "When a new feature would help your business, such as a language, online payment or a better booking flow, we suggest it with a clear price before any work.",
     "Small text, photo and price changes are part of the monthly care plan."]),
   ("04", "Scope", [
     "This policy applies to sites under a Midnight Ghost Studio care plan. What it covers and its price are written in your quote, and the quote prevails.",
     "Concept and demo sites we make to show an idea are marked “unofficial concept”. They are not monitored and we remove them on request."]),
  ],
  contact="Questions about a site we built: ", back="← midnightghost.shop", backhref="/"),
 "fr": dict(path="fr/care", other="/care/", other_l="EN", title="Politique de suivi et de crédits",
  kick="Midnight Ghost Studio · politique",
  lede="Chaque site que nous créons suit la même règle : la marque reste la vôtre, et nous continuons à surveiller le site après sa mise en ligne, pour la sécurité et pour les nouveautés utiles.",
  secs=[
   ("01", "Votre marque, vos droits", [
     "Le nom, le logo, les textes, les photos, les cartes et les prix vous appartiennent. Le pied de page de votre site affiche « © année · votre établissement ».",
     "À côté, une courte ligne « Site par Midnight Ghost Studio » renvoie vers cette page. Elle indique qui a créé le site et qui en assure le suivi. Elle ne revendique jamais votre marque.",
     "Nous pouvons présenter votre site dans notre portfolio. Sur simple demande, nous le retirons."]),
   ("02", "Surveillance de la sécurité", [
     "Nous vérifions que le site est en ligne et que son certificat HTTPS est valide.",
     "Nous appliquons les correctifs de sécurité du framework et de ses dépendances, et surveillons le domaine et le DNS pour que rien n’expire par surprise.",
     "Nous vérifions que les formulaires de contact et de réservation vous parviennent toujours.",
     "En cas de panne, nous la corrigeons et nous vous expliquons ce qui s’est passé."]),
   ("03", "Mises à jour et nouveautés", [
     "Nous suivons les nouvelles exigences des navigateurs, des téléphones et de Google, et nous adaptons votre site quand elles changent.",
     "Quand une nouveauté peut servir votre activité, comme une langue, le paiement en ligne ou une meilleure réservation, nous vous la proposons avec un prix clair avant tout travail.",
     "Les petites modifications de textes, photos et prix sont comprises dans le forfait mensuel."]),
   ("04", "Champ d’application", [
     "Cette politique s’applique aux sites sous forfait de suivi Midnight Ghost Studio. Son contenu et son prix figurent dans votre devis, qui prévaut.",
     "Les sites de démonstration réalisés pour présenter une idée portent la mention « concept non officiel ». Ils ne sont pas surveillés et nous les retirons sur demande."]),
  ],
  contact="Une question sur un site que nous avons créé : ", back="← midnightghost.shop", backhref="/fr/"),
}

CSS = """
*{box-sizing:border-box;margin:0;padding:0}
body{background:#07070d;color:#e9e6f5;font:17px/1.65 'Red Hat Display',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
body::before{content:"";position:fixed;inset:0;background:radial-gradient(60% 50% at 80% 0%,rgba(157,140,255,.18),transparent 70%),radial-gradient(40% 40% at 0% 100%,rgba(255,92,138,.10),transparent 70%);pointer-events:none}
.wrap{position:relative;max-width:820px;margin:auto;padding:28px 22px 80px}
nav{display:flex;justify-content:space-between;align-items:center;font:500 13px 'Spline Sans Mono',monospace;letter-spacing:.04em}
nav a{color:#bdb3ff;text-decoration:none}nav .l{border:1px solid rgba(255,255,255,.2);border-radius:99px;padding:5px 12px;color:#e9e6f5}
.kick{margin-top:64px;font:500 12px 'Spline Sans Mono',monospace;letter-spacing:.14em;text-transform:uppercase;color:#9d8cff}
h1{font:700 clamp(38px,7vw,68px)/1 'Saira Extra Condensed','Red Hat Display',sans-serif;text-transform:uppercase;margin:14px 0 20px;letter-spacing:.01em}
.lede{font-size:clamp(18px,2.2vw,21px);opacity:.85;max-width:44ch}
.badge{display:flex;align-items:center;gap:12px;margin:34px 0 10px;padding:16px 18px;border:1px solid rgba(157,140,255,.35);border-radius:14px;background:rgba(157,140,255,.06);font:500 13px 'Spline Sans Mono',monospace}
.badge i{width:10px;height:10px;border-radius:50%;background:#46e39a;box-shadow:0 0 0 0 rgba(70,227,154,.6);animation:p 2s infinite;flex:none}
@keyframes p{70%{box-shadow:0 0 0 10px rgba(70,227,154,0)}100%{box-shadow:0 0 0 0 rgba(70,227,154,0)}}
section{margin-top:44px;padding-top:28px;border-top:1px solid rgba(255,255,255,.1);display:grid;grid-template-columns:60px 1fr;gap:6px 18px}
section b{font:600 14px 'Spline Sans Mono',monospace;color:#9d8cff;padding-top:6px}
h2{font:700 26px/1.15 'Red Hat Display',sans-serif;margin-bottom:12px}
ul{list-style:none;grid-column:2}li{padding-left:20px;position:relative;margin:8px 0;opacity:.88}
li::before{content:"";position:absolute;left:0;top:.72em;width:8px;height:2px;background:#ff5c8a}
.contact{margin-top:56px;padding:22px;border-radius:14px;background:#11111c;font-size:16px}
.contact a{color:#bdb3ff}
@media(max-width:560px){section{grid-template-columns:1fr}ul{grid-column:1}}
@media(prefers-reduced-motion:reduce){.badge i{animation:none}}
"""

def page(lang, c):
    e = html.escape
    secs = "".join(f'<section><b>{n}</b><div><h2>{e(h)}</h2></div><ul>' + "".join(f"<li>{e(x)}</li>" for x in items) + "</ul></section>" for n, h, items in c["secs"])
    badge = "Monitored: uptime · HTTPS · security updates · forms" if lang == "en" else "Surveillé : disponibilité · HTTPS · mises à jour de sécurité · formulaires"
    return f'''<!DOCTYPE html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(c["title"])} · Midnight Ghost Studio</title>
<meta name="description" content="{e(c["lede"])}">
<link rel="canonical" href="https://midnightghost.shop/{c["path"]}/">
<link rel="alternate" hreflang="en" href="https://midnightghost.shop/care/"><link rel="alternate" hreflang="fr" href="https://midnightghost.shop/fr/care/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;700&family=Saira+Extra+Condensed:wght@700&family=Spline+Sans+Mono:wght@500;600&display=swap">
<style>{CSS}</style></head>
<body><div class="wrap">
<nav><a href="{c["backhref"]}">{e(c["back"])}</a><a class="l" href="{c["other"]}" hreflang="{c["other_l"].lower()}">{c["other_l"]}</a></nav>
<p class="kick">{e(c["kick"])}</p><h1>{e(c["title"])}</h1><p class="lede">{e(c["lede"])}</p>
<div class="badge"><i></i>{e(badge)}</div>
{secs}
<p class="contact">{e(c["contact"])}<a href="mailto:hello@midnightghost.shop">hello@midnightghost.shop</a></p>
</div></body></html>'''

if __name__ == "__main__":
    for lang, c in C.items():
        d = os.path.join(HERE, c["path"]); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(page(lang, c))
    print("ok care pages")
