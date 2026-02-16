# Detaljna Analiza Sajta: Stan.Store

**URL:** https://www.stan.store  
**Datum analize:** 15. februar 2026.

---

## 1. ANALITIČKI ALATI

Stan Store koristi ozbiljan stack analitičkih alata:

### Google Analytics 4 (GA4)
Prikupljaju podatke preko `analytics.google.com/g/collect`, što znači da koriste najnoviju verziju Google Analytics-a. Merenje ID je povezan sa njihovim Google Ads nalogom (AW-10854378575).

### Google Tag Manager (GTM)
Svi pikseli i skripte se učitavaju kroz GTM, što im daje centralizovanu kontrolu nad svim tracking kodovima bez potrebe za direktnim izmenama koda sajta.

### Microsoft Clarity
**Projekt ID:** hkx2zp0ttt  
Alat za heatmape i session recordings. Sa čak 22 mrežna zahteva ka `h.clarity.ms`, jasno je da aktivno snimaju sesije korisnika — gde klikću, kako skroluju, gde zastaju. Ovo im daje vizuelni uvid u ponašanje posetilaca.

### Northbeam
Napredna marketing atribuciona platforma za praćenje cross-channel konverzija. Northbeam im pomaže da razumeju koji marketinški kanali zapravo donose kupce, posebno u svetu gde iOS privacy promene otežavaju praćenje. Ovo je premium alat koji koriste ozbiljni SaaS biznisi.

### Sopstvena analitika
Custom analitički sistem na domenu `api.analytics.stanwith.me`, što ukazuje da prate specifične metrike koje im standardni alati ne pokrivaju.

### StatusPage monitoring
Koriste Atlassian StatusPage (`status.stan.store`) za monitoring uptime-a, ugrađen preko iframe-a na sajtu.

---

## 2. OGLAŠAVANJE I REMARKETING

Stan Store se aktivno oglašava na više platformi:

### Google Ads
**Ads ID:** AW-10854378575  
Na sajtu se učitavaju:
- `pagead/viewthroughconversion` — view-through konverzijsko praćenje
- `1p-user-list` — kreiranje remarketing lista (first-party data)
- `ccm/form-data` — prikupljanje podataka iz formi za enhanced conversions
- `ga-audiences` — Google Analytics audiences za remarketing

Koriste i Search/Display kampanje i remarketing kampanje za ponovni targeting posetilaca.

### Facebook/Meta Ads
Facebook Pixel je aktivan (učitan sa `connect.facebook.net`). Prate konverzije i kreiraju custom audiences za remarketing na Facebooku i Instagramu.

### TikTok Ads
Sa čak **16 mrežnih zahteva** ka `analytics.tiktok.com`, TikTok je očigledno jedan od njihovih glavnih oglašivačkih kanala. Ovo ima smisla jer je njihova ciljna publika kreatori sadržaja koji su jako aktivni na TikToku.

### LinkedIn Ads
Koriste LinkedIn Insight Tag (zahtevi ka `px.ads.linkedin.com` i `snap.licdn.com`). Ovo im služi za B2B targeting kreatora i preduzetnika na LinkedIn-u.

### UTM Parametri
URL sadrži `utm_campaign=home&utm_medium=header&utm_source=blog`, što znači da aktivno prate odakle dolazi svaki posetilac i koriste strukturirano UTM tagovanje za sve kampanje.

---

## 3. FUNNEL ANALIZA (Tok konverzije)

Sajt ima jasan i dobro osmišljen konverzioni funnel:

### Korak 1 — Hero sekcija
Jak naslov "Meet Your All·in·One Creator Store" i prvi CTA dugme **"Continue"** koji vodi ka registraciji.

### Korak 2 — Social proof kreatora
Prikazuju 5 poznatih kreatora sa brojem pratilaca:
- **Abigail Peugh** — 100K+ pratilaca (Business Coach)
- **Millie Adrian** — 150K+ pratilaca (Social Media Coach)
- **Eddie Abbew** — 554K+ pratilaca (Fitness Coach)
- **Sarah Perl** — 2.4M+ pratilaca (Spirituality Creator)
- **Tatiana Londono** — 2.8M+ pratilaca (Real Estate Coach)

Ovo je klasičan **authority proof** — pokazuju da velike ime koriste njihovu platformu.

### Korak 3 — Korisnički testimonijali
Sekcija "See What People Are Saying" prikazuje screenshots postova sa društvenih mreža (Instagram, Twitter, TikTok) gde korisnici svedoče o zaradama ($1k nedeljno, $32k nedeljno, $1.7M+). Koristi **"real social proof"** umesto klasičnih pisanih testimonijala — mnogo uverljivije.

### Korak 4 — Value proposition
**"0% Transaction Fees, Always"** — jasna diferencijacija od konkurencije.

### Korak 5 — Proizvod demo
Vizuelni prikaz dashboarda (My Store) sa mogućnostima: Funnels, Appointments, Income, Referrals, Audience, Analytics, Integrations.

### Korak 6 — Pricing anchoring
Sekcija "A Simpler Solution" koristi jaku psihološku tehniku:
- Prikazuju da bi korisnik inače platio **$443/mo** za 7+ različitih alata
- Sa Stan-om plaća samo **$29/mo**
- Ovo je klasičan **price anchoring**

Stavke koje zamenjuju:
| Funkcija | Zamenjuje | Cena |
|---|---|---|
| Audience Analytics | Google Analytics | $10 |
| Instagram AutoDMs | ManyChat | $15 |
| Email List / Newsletter Builder | — | $29 |
| Social Media Template Library | — | $30 |
| Exclusive Creator Community Access | — | $97 |
| 1:1 Creator Strategy Coaching | — | $99 |

### Korak 7 — Tehnički benefiti
- **"No Coding Required"** — uklanja tehničku barijeru
- **"1-Tap Checkout"** — maksimizacija konverzija za krajnje kupce
- **"Integrates with Your Favorite Apps"** — prikazuje kompatibilnost

### Korak 8 — Finalni CTA
**"Try Stan for 14 Days Free"** sa **"Start My Trial"** dugmetom koji vodi na `/register`. Besplatan trial od 14 dana smanjuje barijeru za ulaz.

### Korak 9 — Footer
Footer sadrži linkove za **Referral Program** i **Ambassador Program**, plus linkove za sve društvene mreže (YouTube, Twitter, Instagram, TikTok, LinkedIn).

---

## 4. TAKTIKE ZA POBOLJŠANJE KONVERZIJE

### Promotional Banner (Dare to Post kampanja)
Na vrhu sajta je sticky banner sa kampanjom "Post daily for 30 days. Split the $100k prize" i **"JOIN NOW"** CTA-om. Ovo je **gamification strategija** koja podstiče angažman i kreira urgentnost.

### Cookie Consent sa Targeting kategorijama
Koriste cookie banner sa 4 kategorije:
- Functionality Cookies
- Performance Cookies
- Targeting Cookies
- Essential Cookies

Ovo im omogućava legalno korišćenje svih tracking piksela.

### Višestruki CTA-ovi
Na stranici postoje najmanje **3 "Start My Trial"** dugmeta i **2 "JOIN NOW"** dugmeta, što osigurava da korisnik uvek ima pristup akciji bez obzira gde se nalazi na stranici.

### Referral i Ambassador Program
U footeru imaju linkove za oba programa, što koristi **word-of-mouth marketing** za organski rast.

### Društvene mreže
Aktivni na 5 platformi: YouTube, Twitter, Instagram, TikTok, LinkedIn — konzistentno sa multi-channel advertising strategijom.

### Testimonijali sa društvenih mreža
Umesto klasičnih "citat" testimonijala, koriste **screenshot-ove realnih postova** sa društvenih mreža, što deluje autentičnije i uverljivije.

---

## 5. TEHNIČKI STACK

### Frontend
- **Vue.js** — Single Page Application (SPA) za brzo i fluidno korisničko iskustvo
- **17 async** i **2 defer** skripte — stranica ne blokira rendering dok se tracking kodovi učitavaju
- Samo **1 od 42 slika** koristi lazy loading (prostor za optimizaciju)

### Infrastruktura
- **i.stan.store** — CDN za slike
- **assets.stanwith.me** — CDN za staticke fajlove
- **geo.assets.stanwith.me** — geo-distribuirani asseti
- **Google Cloud Run** (`mpc2-prod-26-is5qnl632q-uc.a.run.app`) — server-side event processing

### Integracije
- **ConvertKit** — email marketing integracija
- **Stripe** — payment processing (vidljiv u checkout demo-u)
- **YouTube** — video embedovi

---

## 6. REZIME TECH STACK-A

| Kategorija | Alati |
|---|---|
| Analitika | Google Analytics 4, Microsoft Clarity, Northbeam, Custom analytics |
| Tag Management | Google Tag Manager |
| Oglašavanje | Google Ads, Facebook Ads, TikTok Ads, LinkedIn Ads |
| Remarketing | Google remarketing lists, Facebook Custom Audiences, TikTok retargeting, LinkedIn retargeting |
| Atribucija | Northbeam (multi-touch attribution) |
| Email Marketing | ConvertKit |
| Monitoring | StatusPage (uptime) |
| Framework | Vue.js (SPA) |
| CDN/Assets | stanwith.me (custom), i.stan.store (slike) |
| Plaćanja | Stripe |

---

## 7. KLJUČNI ZAKLJUČCI

1. **Ozbiljan advertising budget** — Prisustvo Northbeam-a (premium atribucioni alat) i oglašavanje na 4 platforme (Google, Facebook, TikTok, LinkedIn) ukazuje na značajan budžet za plaćeno oglašavanje.

2. **TikTok je dominantan kanal** — Sa 16 mrežnih zahteva (više nego bilo koji drugi piksel), TikTok je verovatno njihov primarni akvizicioni kanal.

3. **Psihološke tehnike prodaje** — Price anchoring ($443 vs $29), social proof sa realnim kreatorima, testimonijali sa screenshotovima, besplatan trial od 14 dana.

4. **Funnel je optimizovan** — Jasna putanja od hero sekcije do signup-a, sa višestrukim CTA dugmadima na celoj stranici.

5. **Prostor za poboljšanje** — Nedostaje A/B testiranje (Optimizely, VWO), live chat, exit-intent popup, i veći broj slika sa lazy loading-om (samo 1 od 42).