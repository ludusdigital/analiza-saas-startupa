# Detaljna Analiza Sajta — Rezi.ai

> **Datum analize:** 15. februar 2026.  
> **URL:** https://www.rezi.ai/?ref=trustmrr  
> **Tip sajta:** SaaS — AI Resume Builder (Freemium model)

---

## Sadržaj

1. [Platforma i tehnička osnova](#1-platforma-i-tehnicka-osnova)
2. [Analitika — Praćenje i merenje](#2-analitika--pracenje-i-merenje)
3. [Oglašavanje — Kanali i pikseli](#3-oglasavanje--kanali-i-pikseli)
4. [Funneli — Put korisnika do konverzije](#4-funneli--put-korisnika-do-konverzije)
5. [Konverziona optimizacija — Taktike](#5-konverziona-optimizacija--taktike)
6. [SEO analiza](#6-seo-analiza)
7. [Social Proof elementi](#7-social-proof-elementi)
8. [Pricing strategija](#8-pricing-strategija)
9. [Nedostaci i preporuke za poboljšanje](#9-nedostaci-i-preporuke-za-poboljsanje)
10. [Rezime](#10-rezime)

---

## 1. Platforma i tehnička osnova

| Komponenta | Tehnologija |
|---|---|
| **Website builder** | Webflow (data-wf-page, data-wf-site atributi potvrđeni) |
| **Aplikacija** | app.rezi.ai (Custom stack, Firebase Storage za slike) |
| **CDN / Zaštita** | Cloudflare |
| **Video hosting** | Wistia (28 video plejera na homepage-u) |
| **Domen** | rezi.ai (sa www. prefiksom kao canonical) |
| **Structured Data** | 4 JSON-LD sheme (WebSite, Organization, Product + 1 dodatna) |

---

## 2. Analitika — Praćenje i merenje

### 2.1 Google Analytics 4 (GA4) + Google Tag Manager

- **GTM Container ID:** GTM-W8VM27R
- **Status:** ✅ Aktivan
- **Uloga:** Osnova za praćenje saobraćaja, ponašanja korisnika, konverzija i atribucije. GTM služi kao centralni hub za sve ostale piksel-tagove, što im omogućava upravljanje svim tracking skriptama bez direktnog menjanja koda sajta.
- **dataLayer:** Aktivan sa 3 inicijalna događaja

### 2.2 Amplitude

- **Status:** ✅ Aktivan
- **Uloga:** Product analytics platforma za detaljno praćenje korisničkog ponašanja unutar proizvoda — koji feature koriste, koliko vremena provode, gde odustaju. Odlična za funnel analizu i kohortne analize.

### 2.3 VWO (Visual Website Optimizer)

- **Status:** ✅ Aktivan
- **Uloga:** A/B testing platforma. Aktivno testiraju različite varijante stranica, CTA dugmadi, naslova i drugih elemenata radi optimizacije konverzija. Ozbiljan znak aktivnog CRO (Conversion Rate Optimization) procesa.

### 2.4 Wistia Analytics

- **Status:** ✅ Aktivan (28 video plejera na homepage-u)
- **Uloga:** Video hosting sa detaljnom analitikom — koliko dugo ljudi gledaju video, gde prestaju, koji testimonijali imaju najveći uticaj na konverziju. Primeri video ID-ova: wngme9ri7f, brxdsa81ir, r5tik7suu5, bjnooy1j2c, a31efw95um.

### Kompletna tabela analitičkih alata

| Alat | Status | Kategorija |
|---|---|---|
| Google Analytics 4 | ✅ Aktivan | Web analitika |
| Google Tag Manager | ✅ Aktivan | Tag management |
| Amplitude | ✅ Aktivan | Product analitika |
| VWO | ✅ Aktivan | A/B testiranje |
| Wistia | ✅ Aktivan | Video analitika |
| Hotjar | ❌ Nije pronađen | Heatmaps |
| Mixpanel | ❌ Nije pronađen | Product analitika |
| FullStory | ❌ Nije pronađen | Session replay |
| PostHog | ❌ Nije pronađen | Product analitika |
| Microsoft Clarity | ❌ Nije pronađen | Heatmaps |

---

## 3. Oglašavanje — Kanali i pikseli

Rezi.ai se oglašava na **5 velikih platformi** + koristi affiliate program:

### 3.1 Google Ads (Remarketing)

- **Status:** ✅ Aktivan (googleadservices skripta detektovana)
- **Tip:** Remarketing / Retargeting
- **Opis:** Prate posetioce sajta i prikazuju im retargeting reklame preko Google Display mreže i Search-a.

### 3.2 Facebook / Meta Pixel

- **Status:** ✅ Aktivan
- **Opis:** Oglašavanje na Facebook-u i Instagram-u. Piksel omogućava kreiranje custom i lookalike auditorijuma, praćenje konverzija (signup, purchase), i retargeting kampanje.

### 3.3 TikTok Pixel

- **Status:** ✅ Aktivan
- **Opis:** Ciljaju mlađu demografiju — studenti, junior pozicije, tražioci prvog posla. TikTok je verovatno jedan od jačih kanala s obzirom na prirodu proizvoda.

### 3.4 Reddit Pixel

- **Status:** ✅ Aktivan
- **Opis:** Logičan kanal jer se Rezi organski pominje na Reddit-u (mnogi korisnici u review sekciji kažu da su ih otkrili preko Reddit-a). Kombinuju organic Reddit marketing sa plaćenim oglasima.

### 3.5 Rewardful — Affiliate / Referral Program

- **Status:** ✅ Aktivan
- **Dokaz:** URL parametar `?ref=trustmrr` + Rewardful JavaScript objekat detektovan
- **Opis:** Affiliate partneri promovišu Rezi i dobijaju proviziju za svaku konverziju. Ovo je plaćeni kanal sa niskim rizikom jer se plaća samo za rezultate.

### Kompletna tabela oglašivačkih piksela

| Platforma | Status | Tip |
|---|---|---|
| Google Ads Remarketing | ✅ Aktivan | Retargeting |
| Facebook / Meta Pixel | ✅ Aktivan | Acquisition + Retargeting |
| TikTok Pixel | ✅ Aktivan | Acquisition + Retargeting |
| Reddit Pixel | ✅ Aktivan | Acquisition + Retargeting |
| Rewardful (Affiliate) | ✅ Aktivan | Affiliate marketing |
| LinkedIn Insight Tag | ❌ Nije pronađen | — |
| Twitter / X Pixel | ❌ Nije pronađen | — |
| Pinterest Tag | ❌ Nije pronađen | — |
| Snapchat Pixel | ❌ Nije pronađen | — |
| Bing Ads / UET | ❌ Nije pronađen | — |
| Quora Pixel | ❌ Nije pronađen | — |
| Taboola | ❌ Nije pronađen | — |
| Outbrain | ❌ Nije pronađen | — |

---

## 4. Funneli — Put korisnika do konverzije

### 4.1 Glavni konverzioni funnel

```
TOFU (Awareness)
│
├── SEO / Organski sadržaj (blog, resume primeri, vodiči)
├── Reddit (organski + plaćeni)
├── TikTok (organski + plaćeni)
├── YouTube (Wistia video sadržaj)
├── Affiliate partneri (Rewardful)
├── Facebook / Instagram Ads
└── Google Ads
│
▼
MOFU (Consideration)
│
├── Homepage sa masivnim social proof-om
├── 28 video testimonijala pravih korisnika
├── Forbes citat kao authority badge
├── Interaktivni demo AI Keyword Targeting-a
├── 837+ resume primera za specifične industrije
└── Besplatan alat za proveru resume-a
│
▼
BOFU (Decision)
│
├── "Get Started — It's free" CTA (39 signup linkova)
├── "Import your resume" — eliminiše barijeru
├── Freemium plan bez kartice
├── 100% money-back garancija
└── Discount kodovi (welcome20, welcome40)
│
▼
KONVERZIJA → app.rezi.ai/signup
│
▼
MONETIZACIJA
│
├── Free → Pro ($29/mesec) upgrade
├── Free → Lifetime ($149) upgrade
├── Enterprise (B2B upsell)
└── Human Resume Review (dodatna usluga)
```

### 4.2 Signup flow

1. **Korisnik stiže na sajt** (organski, plaćeni, affiliate)
2. **Vidi hero sekciju** sa jasnim value proposition-om i CTA
3. **Skroluje kroz social proof** (Forbes, statistike, video testimonijali)
4. **Vidi feature-ove** sa interaktivnim demo prikazima
5. **Stiže do pricing-a** sa besplatnim planom istaknutim
6. **Klikne "Get Started"** → Redirect na app.rezi.ai/signup
7. **Kreiranje naloga** (bez kartice za free plan)
8. **Korišćenje alata** → Upsell ka Pro ili Lifetime

---

## 5. Konverziona optimizacija — Taktike

### 5.1 Masivna CTA distribucija

- **39 signup linkova** na homepage-u
- **2 login linka** za postojeće korisnike
- CTA je prisutan na **svakoj sekciji** stranice
- Korisnik nikada nije više od jednog skrola udaljen od signup dugmeta
- Raznovrsni CTA tekstovi: "Get Started—It's free", "Create Free Resume", "Create your resume", "Get started", "View All Tools"

### 5.2 Interaktivni demo

- Hero sekcija prikazuje interaktivni resume sa AI keyword targeting funkcijom
- Korisnik odmah vidi kako alat radi pre nego što se registruje
- Resume upload opcija ("Import your resume") direktno na homepage-u

### 5.3 Video testimonijali

- **28 Wistia video plejera** sa pričama pravih korisnika
- Korisnici iz različitih industrija i zemalja (IT, inženjering, marketing, dizajn)
- Svaki video ima ime, profesiju i konkretnu priču o uspehu

### 5.4 Freemium sa jasnom progresijom

- Free plan je ograničen ali koristan (1 resume, 3 PDF downloada, limitiran AI)
- Pro ($29/mesec) otključava sve funkcije
- Lifetime ($149) je psihološki privlačan — jednokratna uplata
- 100% money-back garancija smanjuje percepciju rizika

### 5.5 Discount strategija

- Promocioni kod `welcome20` — 20% popust na sve planove
- Promocioni kod `welcome40` — 40% popust na sve planove
- Verovatno korišćeni u email sekvencama ili retargeting kampanjama

### 5.6 A/B testiranje (VWO)

- Aktivno testiraju varijante stranica, CTA dugmadi, naslova
- Kontinuirana optimizacija konverzionog procesa

---

## 6. SEO analiza

### 6.1 On-page SEO

| Element | Vrednost / Status |
|---|---|
| **Title tag** | "Free AI Resume Builder Trusted by +4 Million Job Seekers" |
| **H1 tagovi** | 1 (pravilno korišćen) |
| **H2 tagovi** | 13 |
| **H3 tagovi** | 72 |
| **Canonical URL** | https://www.rezi.ai/ |
| **Open Graph** | ✅ og:title, og:description, og:image, og:type |
| **Twitter Card** | ✅ summary_large_image |
| **JSON-LD Structured Data** | 4 sheme (WebSite, Organization, Product + 1) |
| **Interni linkovi** | 57 |
| **Slike bez alt atributa** | 74 od 88 (⚠️ problem) |

### 6.2 Content strategija

- **837+ resume primera** za različite pozicije (long-tail SEO)
- **Blog** sa vodičima (How to Write a Resume, Resume Format, Resume Summary, Resume Keywords)
- **Resume templates** stranice za specifične formate
- **Cover letter** i **resignation letter** primeri
- **User guides / Docs** sekcija

### 6.3 Prisutnost na društvenim mrežama

| Platforma | Link |
|---|---|
| LinkedIn | linkedin.com/company/reziresume/ |
| TikTok | tiktok.com/@rezi.ai |
| Instagram | instagram.com/rezi.resume/ |
| YouTube | youtube.com/@reziAI |
| Reddit | reddit.com/r/Rezi/ |

---

## 7. Social Proof elementi

| Element | Detalji |
|---|---|
| **Ukupan broj korisnika** | 4,005,400 |
| **Interview Rate** | 62.18% |
| **Prosečna ocena korisnika** | 8.23/10 |
| **Trustpilot ocena** | 4.5/5 (129 recenzija) |
| **Forbes endorsement** | Ashley Stahl, Career Contributor |
| **Video testimonijali** | 28 video-a pravih korisnika |
| **Reddit recenzije** | Integrisane na pricing stranici |
| **Enterprise klijenti** | Rezi Enterprise sekcija za organizacije |
| **Aktivnost od** | Septembar 2019. |

---

## 8. Pricing strategija

### 8.1 Planovi

| Plan | Cena | Ključne funkcije |
|---|---|---|
| **Free** | $0/mesec | 1 resume, limitiran AI, 3 PDF downloada, neograničeni cover/resignation letteri |
| **Pro** | $29/mesec | Sve funkcije, neograničen AI, neograničeni downloadi, 1 besplatan mesečni review |
| **Lifetime** | $149 jednokratno | Sve Pro funkcije zauvek, bez mesečnog review-a (može se kupiti od $8) |
| **Enterprise** | Kontakt prodaje | Custom integracije, timska kolaboracija, bulk processing |

### 8.2 Detaljna poređenja

| Funkcija | Free | Pro | Lifetime |
|---|---|---|---|
| Resume Builder | 1 resume | Neograničeno | Neograničeno |
| Cover Letter Builder | Neograničeno | Neograničeno | Neograničeno |
| Resignation Letter Builder | Neograničeno | Neograničeno | Neograničeno |
| Rezi Score | Limitirano | Potpuno | Potpuno |
| AI Keyword Targeting | Limitirano | Potpuno | Potpuno |
| Real Time Content Analysis | Limitirano | Potpuno | Potpuno |
| AI Resume Writer | ❌ | ✅ | ✅ |
| AI Resume Editor | ❌ | ✅ | ✅ |
| AI Resume Summary Writer | ❌ | ✅ | ✅ |
| AI Cover Letter Writer | ❌ | ✅ | ✅ |
| AI Interview | 1 interview | Neograničeno | Neograničeno |
| PDF Download | 3 limite | Neograničeno | Neograničeno |
| DOCX Download | ❌ | Neograničeno | Neograničeno |
| Google Drive Export | ❌ | Neograničeno | Neograničeno |
| Expert Resume Review | ❌ | 1 besplatan/mesec | Od $8 |
| Svi template formati | ❌ | ✅ | ✅ |

### 8.3 Money-back garancija

- 100% povrat novca na sve plaćene planove
- Rok: 30 dana od kupovine
- Bez pitanja (no questions asked)

---

## 9. Nedostaci i preporuke za poboljšanje

### 🔴 Kritični problemi

| Problem | Opis | Preporuka |
|---|---|---|
| **Nema Cookie Consent Banner** | Sa FB Pixel, Google Ads, TikTok, Reddit pikselima — GDPR/ePrivacy rizik | Implementirati cookie consent (npr. Cookiebot, OneTrust) |
| **74/88 slika bez alt atributa** | Ozbiljan SEO i pristupačnost propust | Dodati opisne alt atribute svim slikama |

### 🟡 Srednji prioritet

| Problem | Opis | Preporuka |
|---|---|---|
| **Nema live chat widgeta** | Nijedan chat alat (Intercom, Drift, Crisp, Zendesk) nije pronađen | Dodati chatbot/live chat za pre-signup pitanja |
| **Nema email capture mehanizma** | Nema pop-upova, exit-intent formulara, lead magneta | Dodati email capture za posetioce koji nisu spremni za signup |
| **Nema exit-intent popup-a** | Propuštena prilika da se uhvate korisnici koji napuštaju sajt | Implementirati exit-intent sa ponudom (discount, free guide) |
| **Nema push notifikacija** | OneSignal ili slični alati nisu prisutni | Razmotriti web push za re-engagement |

### 🟢 Manji prioritet / Nice to have

| Problem | Opis | Preporuka |
|---|---|---|
| **Nema LinkedIn Insight Tag** | Propuštena prilika za B2B targeting (Enterprise plan) | Dodati LinkedIn piksel za Enterprise kampanje |
| **Nema heatmap alata** | Hotjar/Clarity nisu prisutni | Dodati Clarity (besplatan) za vizuelnu analitiku |
| **Lorem ipsum na pricing stranici** | Sekcija sa "Tagline" i placeholder tekstom vidljiva | Ukloniti ili popuniti sadržajem |
| **Nema urgency elemenata** | Nema countdown tajmera, limitiranih ponuda | Razmotriti umerene urgency taktike za Pro/Lifetime |

---

## 10. Rezime

### Ukupna ocena tech stack-a

| Kategorija | Ocena | Komentar |
|---|---|---|
| **Analitika** | ⭐⭐⭐⭐⭐ | GA4 + GTM + Amplitude + VWO + Wistia — izuzetan stack |
| **Oglašavanje** | ⭐⭐⭐⭐ | 4 platforme + affiliate — nedostaje LinkedIn za B2B |
| **Funneli** | ⭐⭐⭐⭐ | Solidan freemium funnel, ali nedostaje email nurturing |
| **Social Proof** | ⭐⭐⭐⭐⭐ | 28 video testimonijala + Forbes + Trustpilot — izvanredno |
| **SEO** | ⭐⭐⭐⭐ | Dobar sadržaj i struktura, ali slike bez alt atributa |
| **CRO** | ⭐⭐⭐⭐ | VWO testiranje, 39 CTA-ova, ali nema exit-intent |
| **Compliance** | ⭐⭐ | Nedostaje cookie consent — regulatorni rizik |

### Ključni nalazi

Rezi.ai ima **naprednu analitičku i oglašivačku infrastrukturu** sa GA4, GTM, Amplitude, VWO, i pikselima za Google, Facebook, TikTok i Reddit. Aktivno rade A/B testove, imaju jak affiliate program (Rewardful), i koriste Wistia za duboku video analitiku.

Njihov konverzioni funnel je dobro osmišljen — od masivnog social proof-a (4M+ korisnika, Forbes, 28 video testimonijala) i freemium modela do strateški postavljenih 39 CTA dugmadi na homepage-u.

**Glavni prostori za poboljšanje** su: implementacija cookie consent-a (regulatorni rizik), dodavanje email capture mehanizama za lead nurturing, integracija live chat-a za pre-signup konverzije, i popravka alt atributa na slikama za bolji SEO.

---

*Analiza izvršena: 15. februar 2026.*  
*Alati korišćeni: DOM inspekcija, JavaScript runtime analiza, Network monitoring, Visual analiza.*
