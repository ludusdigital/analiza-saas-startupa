# Detaljna analiza sajta CodeFast (codefa.st)

**Datum analize:** 15. februar 2026.  
**URL:** https://codefa.st  
**Tip sajta:** Landing page za online kurs (info-produkt)  
**Tech stack:** Next.js, React, Tailwind CSS

---

## 1. ANALITIKA I TRACKING ALATI

Sajt koristi **tri glavna analitička alata** plus vlastiti analytics widget:

### 1.1 Google Analytics 4 (GA4)
- **Measurement ID:** G-SHPN0DPZNW
- **Praćeni eventi:**
  - `begin_checkout` (sa currency parametrom USD) — prati koliko posjetilaca pokrene checkout
  - `gtm.scrollDepth` — prati koliko duboko korisnici skrolaju stranicu
  - `gtm.historyChange` — prati navigaciju unutar stranice
  - `gtm.dom` / `gtm.load` — standardni eventi učitavanja
- **Napomena:** Nema Google Tag Manager-a (GTM container), koristi se direktno gtag.js

### 1.2 Facebook Pixel (Meta Pixel)
- **Pixel ID:** 410683368646128
- **Verzija:** 2.9.265
- **Status:** Aktivan, prikuplja podatke
- **Funkcije:**
  - Praćenje konverzija iz Facebook/Instagram oglasa
  - Kreiranje Custom Audiences za retargeting
  - Izgradnja Lookalike Audiences na osnovu kupaca
  - Praćenje korisničkih interakcija na sajtu

### 1.3 Microsoft Clarity
- **Project ID:** reqf5z9yv4
- **Funkcije:**
  - Heatmape (klikovi, skrol, kretanje miša)
  - Session recordings (snimci korisničkih sesija)
  - Analiza ponašanja korisnika na stranici
  - Identifikacija problematičnih zona (rage clicks, dead clicks)

### 1.4 DataFast (vlastiti proizvod)
- **Tip:** Real-time analytics widget u footeru
- **Prikazuje:**
  - Broj aktivnih korisnika u posljednjih 30 minuta
  - Graf aktivnosti po vremenskim intervalima
  - Zemlje porijekla posjetilaca
- **Dual funkcija:** Služi i kao analitički alat i kao social proof element

---

## 2. OGLAŠAVANJE I KANALI AKVIZICIJE

### 2.1 Facebook / Instagram Ads ✅
- Facebook Pixel je aktivan → jasno ukazuje na korištenje Meta oglasa
- Piksel omogućava retargeting posjetilaca koji nisu kupili
- Praćenje konverzija za optimizaciju kampanja

### 2.2 Google Ads ❌
- Nema Google Ads conversion taga
- Nema remarketing taga
- GA4 je prisutan ali bez specifičnog Google Ads tracking-a
- **Zaključak:** Ne oglašava se aktivno na Google-u

### 2.3 Twitter / X (organski marketing) ✅
- Nema Twitter Pixel-a (ne koristi plaćene Twitter oglase)
- Kompletni Twitter Card meta tagovi (kreator: @marc_louvion)
- Autor tvrdi da ima 135k pratilaca na Twitter-u
- **Zaključak:** Organski Twitter marketing je vjerovatno primarni kanal akvizicije

### 2.4 Affiliate program ✅
- Aktivan affiliate program na `/affiliates`
- Nudi do **$150 po referalu**
- Link u footeru: "Affiliate (Earn up to $150)"
- Forma plaćenog marketinga gdje drugi promoviraju kurs za proviziju

### 2.5 Ostale platforme ❌
- **TikTok Pixel:** Ne koristi
- **LinkedIn Pixel:** Ne koristi
- **Reddit Pixel:** Ne koristi
- **Snapchat Pixel:** Ne koristi

### 2.6 SEO i organski promet
- **Strukturirani podaci:** Schema.org "Course" tip implementiran
- **Open Graph tagovi:** Kompletni (title, description, image, URL, site_name)
- **Twitter Card:** Kompletni (summary_large_image)
- **Kanonski URL:** Pravilno postavljen (https://codefa.st/)
- **Zaključak:** SEO je korektno postavljen za indeksiranje i dijeljenje na društvenim mrežama

---

## 3. PRODAJNI FUNNEL

### Struktura funnela (Single-Page Funnel)

```
┌─────────────────────────────────────────────────────┐
│  KORAK 1: DOLAZAK NA STRANICU                       │
│  (Twitter, Facebook Ads, Affiliate, SEO)            │
│  → Promo banner u navigaciji: "-43% VALENTINE"      │
├─────────────────────────────────────────────────────┤
│  KORAK 2: EDUKACIJA / WARMING UP                    │
│  → Vrijednosna propozicija                          │
│  → Kurikulum (12h videa, 215 lekcija)               │
│  → Priča autora (storytelling)                      │
│  → Social proof (testimonijali, brojevi)            │
│  → Pareto princip framing                           │
├─────────────────────────────────────────────────────┤
│  KORAK 3: PRICING ODLUKA                            │
│  → Tier 1: CodeFast Course — $169 (sniženo sa $299) │
│  → Tier 2: Bundle (Course + ShipFast) — $299 ($648) │
│  → CTA dugme pokreće GA4 "begin_checkout" event     │
├─────────────────────────────────────────────────────┤
│  KORAK 4: CHECKOUT                                  │
│  → Stripe / Lemon Squeezy / PayPal                  │
│  → Jednokratno plaćanje (bez pretplate)             │
└─────────────────────────────────────────────────────┘
```

### Karakteristike funnela
- **Tip:** Jednokračni (single-page) funnel
- **Nema lead magneta** (email capture prije kupovine)
- **Nema email sekvence** prije kupovine
- **Direktan pristup:** Landing page → Checkout
- **Svi CTA linkovi** na stranici vode ka `#pricing` sekciji

---

## 4. TEHNIKE ZA POBOLJŠANJE KONVERZIJE

### 4.1 Urgency (Hitnost)
| Element | Detalji |
|---------|---------|
| Countdown tajmer | Odbrojava dane, sate, minute i sekunde do kraja promocije |
| Promo banner u navigaciji | "-43% off with code VALENTINE 💘" — uvijek vidljiv |
| Valentinova promocija | Sezonska promocija sa jasnim datumom isteka |

### 4.2 Price Anchoring (Sidro cijena)
| Paket | Originalna cijena | Akcijska cijena | Ušteda |
|-------|-------------------|-----------------|--------|
| CodeFast Course | ~~$299~~ | **$169** | -43% |
| Bundle (Course + ShipFast) | ~~$648~~ | **$299** | -54% |

- Precrtane originalne cijene vizualno naglašavaju uštedu
- Bundle čini osnovni paket pristupačnijim u poređenju

### 4.3 Social Proof (Društveni dokaz)
- **Broj studenata:** "4,189 entrepreneurs love the course" — pojavljuje se **4 puta** na stranici
- **6 detaljnih testimonial sekcija** sa:
  - Slikama studenata
  - Citatima o uspjehu
  - Linkovima na njihove realne projekte
  - Konkretnim prihodima (npr. "$162.5", "$400 MRR", "8.7K visitors")
- **9+ video testimonijala** u posebnoj sekciji
- **DataFast widget** — real-time prikaz broja korisnika na sajtu
- **Link ka 100+ recenzija** na posebnoj stranici (/review)

### 4.4 Storytelling autora
- Lična priča Marca Lou-a (izbačen iz škole i fakulteta)
- Naučio kodirati sam, zaradio $200,000 sa 25 malih biznisa
- **Stripe dashboard screenshot** kao vizualni dokaz prihoda
- Kurs je nastao tokom 9 mjeseci sa 50 beta studenata
- Gradi povjerenje i identifikaciju sa ciljnom publikom

### 4.5 Pareto Princip Framing
- Vizualno prikazuje da prosječan kurs traje:
  - JavaScript: 64 sata
  - React: 72 sata
  - MongoDB: 32 sata
  - Tailwind, itd: 16+ sati
- Poruka: "You'll only use 20% of what you learn"
- Pozicionira CodeFast (12h) kao pametniji, efikasniji izbor

### 4.6 Timeline vizualizacija
| Dan | Aktivnost |
|-----|-----------|
| Dan 1 | Nauči osnove kodiranja |
| Dan 4 | Login korisnika i baza podataka |
| Dan 9 | Postavi subscription plaćanja |
| Dan 14 | Lansiraj svoju ideju! |

- Čini cilj (lansiranje SaaS-a za 2 sedmice) opipljivim i dostižnim

### 4.7 Risk Reversal (Smanjenje rizika)
- **Refund politika** jasno istaknuta u FAQ sekciji
- **"Access forever (no subscription)"** ispod svakog pricing plana
- **PayPal opcija** kao alternativa za dodatno povjerenje
- Poruka: "135k people trust me on Twitter. I'm not running away with the money 😊"

### 4.8 Multiple CTA dugmad
Stranica ima **8+ CTA elemenata** koji svi vode ka pricing sekciji:
1. "Get instant access" (hero sekcija)
2. "Get instant access" (flywheel sekcija)
3. "Learn in weeks, not years" (Pareto sekcija)
4. "Learn to code, now" (Tier 1 dugme)
5. "Get CodeFast + ShipFast" (Tier 2 dugme)
6. "Take the red pill 💊" (Matrix referenca sekcija)
7. "Get CodeFast" (navigacija)
8. "-43% off with code VALENTINE" (promo banner)

### 4.9 Sticky navigacija
- Navigacija je fiksirana na vrhu ekrana
- CTA link "Get CodeFast" je uvijek vidljiv
- Promo banner sa popustom ostaje prisutan tokom skrolanja

### 4.10 Bundle ponuda (Upsell)
- Drugi pricing tier: CodeFast + ShipFast za $299
- ShipFast je opisan kao "codebase used by 5,000+ developers"
- Služi kao upsell i istovremeno čini osnovni paket pristupačnijim
- Cross-sell sa drugim Marcovim proizvodom

### 4.11 Flywheel koncept
- Vizualni dijagram: Learn → Build → Launch → Get feedback → Learn...
- Poruka: "Code like an entrepreneur — build your idea in 14 days"
- Naglasak na kontinuiranom učenju kroz praksu

### 4.12 Video preview
- Dugme "Watch a preview 👀" za pregled kursa
- Smanjuje neizvjesnost oko kvaliteta sadržaja

---

## 5. SEO I META PODACI

| Element | Vrijednost |
|---------|------------|
| Title | CodeFast \| Learn to code in weeks, not months. |
| OG Title | CodeFast \| Learn to code in weeks, not months. |
| OG Description | CodeFast is the best coding course to learn how to turn your idea into an online business, fast. |
| Twitter Card | summary_large_image |
| Twitter Creator | @marc_louvion |
| Schema.org Type | Course |
| Canonical URL | https://codefa.st/ |

---

## 6. CROSS-PROMOTION EKOSISTEM

Marc promovira 10+ vlastitih proizvoda u footeru:

| Proizvod | URL |
|----------|-----|
| ShipFast | shipfa.st |
| DataFast | datafa.st |
| TrustMRR | trustmrr.com |
| ByeDispute | byedispute.com |
| IndiePage | indiepa.ge |
| ZenVoice | zenvoice.io |
| GamifyList | gamifylist.com |
| WorkbookPDF | workbookpdf.com |
| HabitsGarden | habitsgarden.com |
| Newsletter for makers | newsletter.marclou.com |

---

## 7. SUMARNI PREGLED

| Kategorija | Status | Detalji |
|------------|--------|---------|
| Google Analytics 4 | ✅ Aktivan | G-SHPN0DPZNW, scroll depth, begin_checkout |
| Facebook Pixel | ✅ Aktivan | ID: 410683368646128, retargeting spreman |
| Microsoft Clarity | ✅ Aktivan | Heatmape i session recordings |
| DataFast Widget | ✅ Aktivan | Real-time analytics + social proof |
| Google Ads | ❌ Nije detektovan | Nema conversion taga |
| Twitter Ads | ❌ Nije detektovan | Organski marketing putem Twitter-a |
| TikTok / LinkedIn / Reddit Ads | ❌ Nisu detektovani | — |
| Affiliate program | ✅ Aktivan | Do $150 po referalu |
| Exit-intent popup | ❌ Nema | — |
| A/B testing | ❌ Nije detektovan | Nema Optimizely, VWO, Google Optimize |
| Email marketing alat | ❌ Nije detektovan na stranici | Nema Mailchimp, ConvertKit, itd. |
| Chat widget | ❌ Nema | Nema Crisp, Intercom, Drift |
| Cookie consent | ❌ Nema | — |

---

## 8. ZAKLJUČAK I PREPORUKE

### Šta radi dobro:
CodeFast ima izuzetno optimiziran prodajni sajt za info-produkt. Kombinacija tri analitička alata (GA4 za kvantitativne podatke, Facebook Pixel za oglašavanje/retargeting, Clarity za kvalitativnu analizu ponašanja) daje sveobuhvatan pregled performansi. Koristi gotovo svaku poznatu konverzijsku taktiku — urgency, social proof, price anchoring, storytelling, risk reversal — i ima jasan single-page funnel bez nepotrebne frikcije.

### Potencijalne oblasti za poboljšanje:
1. **Lead magnet / Email funnel** — Nema načina da "uhvati" posjetioce koji nisu spremni kupiti odmah. Email sekvenca bi mogla značajno povećati konverzije.
2. **A/B testiranje** — Nema detektovanog alata za A/B testove. Testiranje različitih naslova, CTA tekstova i pricing struktura moglo bi optimizirati konverziju.
3. **Exit-intent popup** — Ne koristi exit-intent popup za hvatanje korisnika koji napuštaju stranicu.
4. **Google Ads** — Nema Google Ads tracking-a. Dodavanje Google Ads konverzijskog praćenja moglo bi otvoriti novi kanal akvizicije.
5. **Cookie consent** — Nema vidljivog cookie consent banera, što može biti problem sa GDPR usklađenošću s obzirom na Facebook Pixel i Clarity.
6. **Chat widget** — Nema live chat-a za odgovaranje na pitanja potencijalnih kupaca u realnom vremenu.

---

*Izvještaj generisan: 15. februar 2026.*
