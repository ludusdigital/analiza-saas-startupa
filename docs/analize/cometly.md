# Detaljna Analiza Sajta Cometly.com

## Kompletan izveštaj o analitici, oglašavanju, funnelima i konverzionoj optimizaciji

**Datum analize:** Februar 2026
**URL:** https://www.cometly.com
**Tip sajta:** SaaS - Marketing Attribution Software

---

## 1. OPŠTE INFORMACIJE O SAJTU

Cometly.com je SaaS platforma za marketing attribution. Sajt je izgrađen na **Webflow** platformi (Site ID: 663483dda70a3610b4750664), koristi **Cloudflare** za sigurnost (Turnstile CAPTCHA na formama) i hostuje statičke fajlove preko **Cloudflare CDN** (cdn.prod.website-files.com). Aplikacija je na subdomenu app.cometly.com. Sajt ima **Schema.org** strukturirane podatke (tip: SoftwareApplication), canonical tagove, i OG meta tagove za društvene mreže.

---

## 2. ANALITIČKI ALATI (TRACKING & ANALYTICS)

Cometly koristi izuzetno obimnu analitičku infrastrukturu — čak 10+ tracking alata istovremeno:

### 2.1. Google Analytics 4 (GA4)
- **Measurement ID:** G-JZM39HBSMZ
- Implementiran preko Google Tag Manager-a i gtag.js skripte

### 2.2. Google Tag Manager (GTM)
- **Container ID:** GTM-TQRSG8S
- Služi kao centralni hub za upravljanje svim tracking tagovima
- GTM koristi i noscript fallback iframe za korisnike bez JavaScripta
- **dataLayer** se aktivno koristi za push eventova: form submission data (email, telefon, ad spend), geolokacijski podaci, i custom eventi

### 2.3. Microsoft Clarity
- **Project ID:** g8zs6l27bk
- Heatmaps, session recordings, i analiza ponašanja korisnika
- Omogućava vizuelno praćenje gde korisnici klikću, skroluju i gde napuštaju stranicu

### 2.4. HubSpot Analytics
- **Portal ID:** 21901336
- Kompletna HubSpot integracija koja uključuje:
  - HubSpot Analytics (hs-analytics.net)
  - HubSpot Ads Pixel (hsadspixel.net)
  - HubSpot Collected Forms (hscollectedforms.net)
  - HubSpot Cookie Banner (hs-banner.com)
  - Tracking piksel (track.hubspot.com/__ptq.gif)
- HubSpot služi i kao CRM/marketing automation platforma

### 2.5. Ahrefs Web Analytics
- **Data Key:** E44rMuvjUJhY2cKfoR0soQ
- SEO i web analytics za praćenje organskog saobraćaja i ključnih reči

### 2.6. Cometly (sopstveni piksel)
- **Domen:** p.cometly.com/script.js
- Koriste sopstveni atribucioni piksel za "dogfooding" — prate konverzije na sopstvenom sajtu pomoću svog proizvoda
- Custom event comet('custom_event_11') se okida na svakoj stranici sa 1s zakašnjenjem

### 2.7. IP Geolocation API
- Koriste ipgeolocation.io jQuery SDK za prikupljanje geo podataka posetilaca
- Dodatno koriste ipify.org API za prikupljanje IP adrese
- IP adresa se čuva u skrivenom polju forme (ipFormInput) — ovo znači da uz svaki form submission šalju i IP adresu korisnika
- Geo podaci se šalju u dataLayer za GTM (zemlja, kontinent, grad, itd.)

---

## 3. OGLAŠAVANJE — PLATFORME I PIKSELI

Cometly se aktivno oglašava na **šest** velikih oglašivačkih platformi:

### 3.1. Meta (Facebook/Instagram) Pixel
- **Pixel ID:** 421456022518402
- fbq('trackCustom', 'Website Visit') — custom event na svakoj stranici
- Integrisano i kroz HubSpot Ads Pixel (hsadspixel.net/fb.js)

### 3.2. TikTok Pixel
- **Pixel ID (SDK):** C8B4BC6PMSVM7E83BIS0
- **Identify Script ID:** 31760074
- Prati page views i konverzije

### 3.3. LinkedIn Insight Tag
- **Partner ID:** 3813777
- Skripta: snap.licdn.com/li.lms-analytics/insight.min.js
- Podatak o LinkedIn pikselu + retargeting podaci šalju se na px.ads.linkedin.com

### 3.4. Microsoft/Bing Ads (UET Tag)
- **Tag ID:** 343039007
- bat.bing.com — Universal Event Tracking za Bing/Microsoft Ads kampanje

### 3.5. Twitter/X Ads Pixel
- Skripta: static.ads-twitter.com/uwt.js
- Globalni objekat twq je aktivan — prati konverzije sa X (Twitter) oglasa

### 3.6. Google Ads
- Praćenje kroz GA4/GTM (G-JZM39HBSMZ) — verovatno sa povezanim Google Ads konverzijama

---

## 4. FUNNEL ANALIZA (PRODAJNI LEVAK)

Cometly ima veoma dobro osmišljen multi-step funnel sa inteligentnim rutiranjem:

### 4.1. Primarni funnel: Demo Booking

**Korak 1: Landing Page → "Get Started" CTA**
- Na homepage-u postoji 5 "Get Started" dugmadi, 1 "Book Demo", 1 "Start free trial" i 6 "Learn more" linkova
- CTA dugmad su strateški raspoređena kroz cele stranice (hero sekcija, features, analytics, how it works, i finalni CTA)

**Korak 2: Popup forma / Demo stranica**
- Klikom na "Get Started" otvara se popup overlay forma sa 3 polja: Full Name, Email, Monthly Ad Spend (dropdown)
- Alternativno, /demo stranica ima detaljniju formu: First Name, Last Name, Work Email, Phone Number, Monthly Ad Spend
- Skrivena polja prikupljaju: comet_token, comet_fingerprint, IP adresu, i cf-turnstile-response (Cloudflare bot zaštita)

**Korak 3: Inteligentno rutiranje na osnovu Ad Spend-a**
- $0 - $50k → /schedule-demo (standardni demo)
- $50k - $100k → /schedule-demo (standardni demo)
- $100k - $400k → /schedule-core-demo (core demo za srednje kompanije)
- $400k+ → /schedule-enterprise (enterprise demo)
- Ovo je kvalifikacioni mehanizam koji segmentira leadove po veličini budžeta

**Korak 4: Zakazivanje poziva**
- Schedule stranica sa kalendarskim widget-om (45-min Zoom poziv)
- Sadrži benefit listu ("Why use Cometly?") i social proof ("3,000+ businesses use Cometly")

### 4.2. Sekundarni funnel: Free Trial
- "Start free trial" link vodi na app.cometly.com/register/lite
- Sadrži comet_token_override parametar za praćenje atribucije

### 4.3. Form Data Enrichment
- Pri submitu forme, podaci se push-uju u dataLayer (email, telefon, ime, prezime)
- FirstPromoter referral tracking se aktivira na button click — fpr("referral", {email: email})
- IP adresa se automatski prikuplja i šalje uz formu

---

## 5. KONVERZIONA OPTIMIZACIJA (CRO ELEMENTI)

### 5.1. Social Proof
- 6 G2 bedževa (High Performer, Momentum Leader, Easiest Admin, Users Likely To Recommend, Easiest To Do Business With, Users Love Us)
- Logo traka sa poznatim klijentima: ClickFunnels, Trainual, Arcads, Instantly, Venly, SkinnyFit
- 8+ detaljnih testimonijala sa imenima, pozicijama i kompanijama (CMO at ClickFunnels, CEO Book Your Data, Growth Marketing Design Pickle, itd.)
- "Trusted by thousands of companies" i "3,000+ businesses use Cometly" tvrdnje

### 5.2. Trust Elements
- Cloudflare Turnstile (ne standardni CAPTCHA, bolji UX)
- Privacy Policy i Terms of Service linkovi na formama
- Cookie consent banner (HubSpot)
- DSAR opt-out stranica
- LLMs.txt fajl (transparentnost za AI crawlere)

### 5.3. Announcement Bar
- Gornji banner koji promoviše nove feature-e: "Use AI to chat with your ads data"
- Služi za micro-konverzije i angažovanje

### 5.4. Content Marketing & SEO
- Blog sekcija, Guides, Academy — edukativni sadržaj za SEO
- Case studies (ClickFunnels case study istaknut)
- SEO blog postovi za ključne reči: ROI Tracking, PPC Reporting, Conversion Tracking, Marketing Analytics Software, itd.
- Comparison stranice: vs. Hyros, Triple Whale, Madgicx (competitor comparison pages za SEO)

### 5.5. Interactive Product Demo (Hero sekcija)
- Animirani UI mockup Cometly dashboarda u hero sekciji
- Tabbed interface sa 4 tab-a koji pokazuju različite aspekte proizvoda
- 6 feature ikonica u hero sekciji (AI Chat, Ads Manager, Attribution, Analytics, Conversion Sync, Server-side Tracking)

### 5.6. Lazy Loading
- 129 lazy-loaded slika — optimizacija performansi za bolji PageSpeed i UX

---

## 6. REFERRAL & PARTNERSKI PROGRAMI

### 6.1. FirstPromoter (Affiliate Tracking)
- **Campaign ID:** fp7p7g5j
- Skripta: cdn.firstpromoter.com
- Tracking endpoint: t.firstpromoter.com/tr
- Prati referral konverzije — URL parametar ?ref=trustmrr je affiliate/referral token
- Na form submission, email se šalje FirstPromoter-u za atribuciju referala

### 6.2. Partnerski programi
- Affiliate Partners program (stranica: /affiliates)
- Agency Partners program (stranica: /agency-partners)
- Refer & Earn sekcija unutar aplikacije
- Skool Community (skool.com/data-driven/about) — community engagement

### 6.3. Sopstveni Cometly Token System
- Svaki registracioni i login link sadrži comet_token_override parametar
- Ovo omogućava praćenje tačnog izvora svakog korisnika od prvog dodira do registracije

---

## 7. TECHNOLOGY STACK — SUMARNI PREGLED

| Kategorija | Alat |
|---|---|
| CMS / Website Builder | Webflow |
| CDN / Security | Cloudflare (Turnstile) |
| Analytics | GA4, Microsoft Clarity, HubSpot Analytics, Ahrefs, Cometly (sopstveni) |
| Tag Management | Google Tag Manager |
| CRM / Marketing Automation | HubSpot |
| Ad Pixels | Meta, TikTok, LinkedIn, Bing/Microsoft, Twitter/X, Google (via GTM) |
| Affiliate Tracking | FirstPromoter |
| Scheduling | Custom calendar widget (45-min Zoom demo) |
| Bot Protection | Cloudflare Turnstile |
| IP/Geo Enrichment | ipgeolocation.io, ipify.org |
| Cookie Consent | HubSpot Cookie Banner |
| Community | Skool |
| Fonts | Google Fonts (preconnect optimizovano) |
| Schema.org | SoftwareApplication structured data |

---

## 8. KOMPLETNA LISTA TRACKING DOMENA

Sledeći eksterni domeni se učitavaju na Cometly sajtu:

1. ajax.googleapis.com (Google Fonts)
2. analytics.ahrefs.com (Ahrefs Analytics)
3. analytics.tiktok.com (TikTok Pixel)
4. bat.bing.com (Bing/Microsoft Ads UET)
5. cdn.firstpromoter.com (FirstPromoter Affiliate)
6. cdn.jsdelivr.net (IP Geolocation SDK)
7. cdn.prod.website-files.com (Webflow CDN)
8. challenges.cloudflare.com (Cloudflare Turnstile)
9. connect.facebook.net (Meta/Facebook Pixel)
10. js.hs-analytics.net (HubSpot Analytics)
11. js.hs-banner.com (HubSpot Cookie Banner)
12. js.hs-scripts.com (HubSpot Scripts)
13. js.hsadspixel.net (HubSpot Ads Pixel)
14. js.hscollectedforms.net (HubSpot Forms)
15. p.cometly.com (Cometly sopstveni piksel)
16. scripts.clarity.ms (Microsoft Clarity)
17. snap.licdn.com (LinkedIn Insight Tag)
18. static.ads-twitter.com (Twitter/X Ads Pixel)
19. www.clarity.ms (Microsoft Clarity)
20. www.googletagmanager.com (GTM + GA4)

---

## 9. SKRIVENA POLJA U FORMAMA (Data Enrichment)

Svaka forma na sajtu prikuplja sledeće skrivene podatke:

| Polje | Opis |
|---|---|
| comet_token | Cometly atribucioni token za praćenje izvora korisnika |
| comet_fingerprint | Browser fingerprint za identifikaciju korisnika |
| ipFormInput | IP adresa korisnika (prikupljena preko ipify.org API-ja) |
| cf-turnstile-response | Cloudflare Turnstile token (bot zaštita) |

---

## 10. KLJUČNI ZAKLJUČCI I PREPORUKE

### Šta rade odlično:
- Izuzetno slojevit tracking stack — prate korisnike preko svake moguće platforme
- Inteligentno rutiranje formi na osnovu ad spend-a (lead qualification u funnelu)
- Jak social proof sa realnim imenima i pozicijama
- Koriste sopstveni proizvod na svom sajtu (dogfooding)
- Competitor comparison stranice za SEO
- Multi-channel affiliate i partnerski program
- Geo-targeting i IP enrichment za personalizaciju iskustva
- dataLayer integracija za napredne GTM trigere

### Potencijalna poboljšanja:
- Nema A/B testing alata (Optimizely, VWO, AB Tasty — nijedan nije detektovan)
- Nema chat widget-a na sajtu (Intercom, Drift, Crisp — nijedan aktivan), što je neobično za SaaS sa demo-first modelom
- Nema video sadržaja na homepage-u (demo video bi značajno poboljšao konverzije)
- Nema urgency/scarcity elemenata (countdown, limited spots, itd.)
- Nema exit-intent popup-a za posetioce koji napuštaju sajt
- Pricing stranica ne prikazuje konkretne cene — samo "Get Started" dugme, što može biti barijera za neke posetioce
- Nedostaje retargeting funnel za posetioce koji ne konvertuju odmah (email nurture sekvenca nije vidljiva)

---

*Izveštaj generisan: Februar 2026*
*Analiza obavljena automatizovanim pregledom sajta cometly.com*