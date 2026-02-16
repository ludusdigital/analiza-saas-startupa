# Detaljna analiza sajta TrustMRR.com

> **Datum analize:** Februar 2026
> **URL:** https://trustmrr.com/
> **Autor sajta:** Marc Lou
> **Tehnički stek:** Next.js, Vercel hosting

---

## 1. ANALITIKA

Sajt koristi minimalističan pristup analitici — detektovan je **samo jedan analitički alat**:

### DataFast (datafa.st)

- **Tip:** Privacy-first web analitika (alternativa Google Analytics-u)
- **Kreator:** Isti autor sajta (Marc Lou)
- **Implementacija:** Skripta učitana sa `datafa.st/js/script.js` sa website ID-jem i domain atributima
- **Napomena:** Koristi `data-allow-localhost: true`, što znači da prati i lokalni development
- **Real-time widget:** DataFast je integrisan i kao javni real-time widget direktno na homepage-u — iframe prikazuje live mapu posetilaca sa anonimiziranim korisničkim imenima (npr. "salmon butterfly from Germany"), prikazujući koje stranice posećuju u realnom vremenu

### Šta NIJE detektovano:

| Kategorija | Alati koji NISU prisutni |
|---|---|
| Web analitika | Google Analytics, Plausible, Fathom, PostHog, Mixpanel, Amplitude |
| Tag menadžeri | Google Tag Manager |
| Advertising pikseli | Facebook Pixel, Google Ads remarketing, LinkedIn Insight Tag |
| Session recording | Hotjar, Microsoft Clarity, FullStory, LogRocket, Mouseflow, Lucky Orange |
| A/B testiranje | Optimizely, VWO, Google Optimize, LaunchDarkly |
| Chat widgeti | Intercom, Crisp, Zendesk, Drift, Tawk.to, LiveChat |
| Heatmape | Nijedan alat za heatmape |
| Push notifikacije | Nijedan servis za web push |

---

## 2. OGLAŠAVANJE

TrustMRR **ne koristi tradicionalno oglašavanje** (Google Ads, Facebook Ads, retargeting piksele). Umesto toga, ima sopstveni model prodaje oglasnog prostora.

### 2.1 Sponzorski carousel (gornji banner)

- **Pozicija:** Horizontalni scrolling traka na samom vrhu svake stranice
- **Format:** Brendirane kartice sponzora sa logom i imenom
- **Tracking:** Svaki link koristi UTM parametre (`utm_source=trustmrr&utm_medium=referral&utm_campaign=sponsor_card`)
- **CTA za oglašivače:** "Advertise" dugme u carousel-u

### 2.2 Sponzorski carousel (donji banner)

- **Pozicija:** Iznad footer-a na svim stranicama
- **Format:** Identičan gornjoj traci, sa delimično različitim setom sponzora

### 2.3 Detektovani sponzori (15+)

| Sponzor | Domen |
|---|---|
| Chargeback.io | chargeback.io |
| MedShotsAI | medshotsai.com |
| DataFast | datafa.st |
| Postopus | postopus.com |
| CodeFast | codefa.st |
| VisiLead | visilead.co |
| Claw Patrol | clawpatrol.ai |
| Brand.dev | brand.dev |
| StartClaw | startclaw.com |
| Replymer | replymer.com |
| StartupSubmit | startupsubmit.app |
| GojiberryAI | gojiberry.ai |
| CrowdReply | crowdreply.io |
| Insight Analytics | insightanalytics.io |
| ProvenTools | proventools.net |
| Rank Press | rankpress.com |
| Late | getlate.dev |

### 2.4 Plaćeni listing tiers (marketplace)

| Tier | Cena | Trajanje | Benefiti |
|---|---|---|---|
| **Free** | $0 | Neograničeno | Standardna pozicija na marketplace-u |
| **Pro** | $99 | 30 dana | ~2x veća vidljivost |
| **Premium** | $499 | 30 dana | Top pozicija, custom boja kartice, promocija u newsletter-u |

### 2.5 Newsletter sponzorstvo

- Premium listing uključuje promociju u nedeljnom newsletter-u (1,000+ pretplatnika)

---

## 3. FUNNELI I KORISNIČKE PUTANJE

### 3.1 Funnel za prodavce startupa (Sellers)

```
Homepage / Leaderboard / Marketplace
        ↓
  "Add startup" ili "Sell startup" CTA
        ↓
  Login (Google SSO ili passwordless email — 4-digit kod)
        ↓
  Povezivanje payment provider-a (read-only API ključ)
  (Stripe, LemonSqueezy, Polar, DodoPayment, RevenueCat)
        ↓
  Automatska verifikacija prihoda
        ↓
  Postavljanje cene, opisa, kategorija
        ↓
  Listanje na marketplace-u
        ↓
  [Opciono] Plaćeni boost (Pro $99 / Premium $499)
```

### 3.2 Funnel za kupce startupa (Buyers)

```
Homepage / Marketplace browse (1,439+ startupa)
        ↓
  Filter i pretraga po kategoriji, ceni, prihodu
        ↓
  Klik na startup profil
        ↓
  Pregled verifikovanih prihoda, grafikona, AI insights
        ↓
  "Contact Seller" (narandžasto sticky dugme)
        ↓
  Slanje ponude (ime + email, bez naloga)
  Ponude prolaze AI moderaciju
        ↓
  Chat thread otvoren u dashboard-u
        ↓
  LOI (Letter of Intent) → Due Diligence → APA (Asset Purchase Agreement)
        ↓
  Escrow (Escrow.com) → Transfer → Closing
        ↓
  TrustMRR naplaćuje 3% marketplace fee
```

### 3.3 Newsletter funnel

```
Posetilac dolazi na sajt
        ↓
  Newsletter popup na homepage-u ILI /newsletter stranica
        ↓
  Email unos → "Send me the data" CTA
        ↓
  Nedeljni email:
    • 5 najbrže rastućih startupa
    • 3 startup deala
    • 1 underdog spotlight
```

### 3.4 Engagement / Gamification funnel

```
"$1 vs $1,000,000 Startup" igra (/game)
        ↓
  Kviz: korisnik pogađa koji startup zarađuje više
        ↓
  Viralna deljenja → Otkrivanje novih startupa → Povratak na sajt
```

---

## 4. ELEMENTI ZA POBOLJŠANJE KONVERZIJE I PRODAJE

### 4.1 Social Proof i FOMO elementi

- **Sticky banner na startup profilima:** Prikazuje "98 buyers saw this recently" i "1 offer received" — stvara urgenciju
- **Real-time DataFast widget:** Live mapa posetilaca na homepage-u sa anonimiziranim podacima
- **Sponzorski carousel animacija:** Kontinuirano se pomera, stvarajući utisak živahnog ekosistema
- **Newsletter social proof:** "1,000+ entrepreneurs are already subscribed. Just saying 🤫"

### 4.2 SEO optimizacija

- **Framework:** Next.js sa server-side rendering-om (odlično za SEO)
- **Hosting:** Vercel (brz CDN, edge functions)
- **Canonical URL-ovi:** Prisutni na svim stranicama
- **Open Graph meta tagovi:** og:title, og:description, og:image za svaku stranicu
- **Twitter Card tagovi:** Potpuna implementacija
- **Dinamički title tagovi:** Npr. "ProvenTools - $414 last 30 days | TrustMRR"
- **Meta opis i ključne reči:** Prisutni (MRR, revenue transparency, startup revenue, Stripe verified, itd.)
- **Interni linking:** 20 kategorija, tech stack stranice, country stranice, breadcrumb navigacija

### 4.3 Monetizacioni modeli

| Model | Opis |
|---|---|
| **Marketplace fee** | 3% na svaku uspešnu akviziciju |
| **Listing boost** | Pro ($99/30 dana) i Premium ($499/30 dana) |
| **Sponzorske kartice** | Gornji i donji carousel na svim stranicama |
| **Newsletter sponzorstvo** | Deo Premium listing paketa |
| **Buyer alerts pretplata** | $199/godišnje za prilagođene notifikacije o novim listinzima |

### 4.4 Besplatni alati kao lead magneti

| Alat | URL | Svrha |
|---|---|---|
| Pravni dokumenti (NDA, LOI, APA) | /legal-docs | SEO i privlačenje kupaca/prodavaca |
| Co-founders matching | /cofounders | Besplatan, AI moderisan, gradi zajednicu |
| $1 vs $1,000,000 igra | /game | Viralnost i engagement |
| Open Revenue feed | /open | Agregira verificirane revenue tweetove osnivača |
| Startup Olympics | /championship | Gamifikacija po zemljama |
| Statistics stranica | /stats | Prikaz živih podataka (48M+ transakcija, $1.3B+ prihoda) |
| Top 100 leaderboard | / | Glavni sadržaj homepage-a |

### 4.5 Passwordless autentifikacija

- **Google SSO** — jednim klikom
- **Email magic link** — 4-cifreni kod, bez lozinke
- Smanjena frikcija pri registraciji

### 4.6 Cross-product ekosistem

Marc Lou promoviše čitav portfolio proizvoda kroz footer, stvarajući mrežni efekat:

| Proizvod | URL |
|---|---|
| Newsletter | newsletter.marclou.com |
| CodeFast | codefa.st |
| ShipFast | shipfa.st |
| DataFast | datafa.st |
| ByeDispute | byedispute.com |
| IndiePage | indiepa.ge |
| ZenVoice | zenvoice.io |
| GamifyList | gamifylist.com |
| Unicorne | unicor.ne |
| WorkbookPDF | workbookpdf.com |
| HabitsGarden | habitsgarden.com |

### 4.7 Newsletter popup sa persistencijom

- Popup za newsletter pretplatu na homepage-u
- Koristi localStorage (`trustmrr_newsletter_dismissed`) da zapamti dismiss
- Ne prikazuje se ponovo ako je korisnik već odbio

### 4.8 UTM tracking na sponzorskim linkovima

- Konzistentni UTM parametri na svim eksternim sponzorskim linkovima
- Omogućava precizno merenje ROI-ja za oglašivače
- Legitimizuje oglasni model

---

## 5. ŠTA NEDOSTAJE / MOGUĆNOSTI ZA UNAPREĐENJE

| Oblast | Preporuka |
|---|---|
| **Structured Data** | Nema JSON-LD schema markup-a — dodavanje bi poboljšalo prikaz u Google rezultatima (Product, Organization, FAQ schema) |
| **Retargeting** | Nema Facebook/Google Ads piksela — propuštena prilika za remarketing prema posetiocima koji su gledali startupe ali nisu poslali ponudu |
| **Heatmape / Session Recording** | Nema Hotjar-a, Clarity-ja ili sličnog alata — nedostaje uvid u ponašanje korisnika na stranici |
| **A/B testiranje** | Nema Optimizely/VWO — ne može se optimizovati CTA tekst, boje, pozicije |
| **Chat widget** | Nema live chat-a — potencijalni kupci velikih akvizicija nemaju instant podršku |
| **PWA Manifest** | Service worker postoji ali nema manifest fajla — propuštena prilika za PWA instalaciju |
| **Pricing stranica za sponzore** | Nema javnog pricing page-a za oglašivače — moglo bi da pojednostavi prodaju oglasnog prostora |
| **Exit-intent popup** | Samo newsletter popup — nema exit-intent za marketplace ponude |
| **Email drip kampanje** | Nije vidljiv email automation — buyer/seller nurturing bi poboljšao konverziju |
| **Referral program** | Nema vidljivog referral programa — propuštena viralna prilika |

---

## 6. REZIME TEHNIČKOG STEKA

| Komponenta | Tehnologija |
|---|---|
| Frontend framework | Next.js (App Router) |
| Hosting | Vercel |
| Analitika | DataFast (datafa.st) |
| Autentifikacija | Google SSO + Passwordless email (magic code) |
| Payment verifikacija | Stripe, LemonSqueezy, Polar, DodoPayment, RevenueCat API |
| Escrow | Escrow.com |
| KYC | Stripe Identity |
| Newsletter | Unicorne Newsletter |
| Tema | Dark mode (default) sa toggle opcijom |

---

*Izveštaj generisan na osnovu tehničke analize sajta trustmrr.com — Februar 2026*
