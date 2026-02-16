# 🔍 Kompletna Analiza Sajta: naucidizajn.com

---

## 1. PLATFORMA I TEHNIČKA INFRASTRUKTURA

### Hosting i CMS
- **Webflow** — sajt je u potpunosti izgrađen na Webflow platformi (Webflow Site ID: `6114c0249ef45bc2232a4788`)
- **CDN:** Webflow koristi `cdn.prod.website-files.com` za isporuku statičkih fajlova
- **Domen:** www.naucidizajn.com
- **SSL:** Da (HTTPS)

### Tehnologije i biblioteke na sajtu
- **GSAP** (GreenSock Animation Platform) — napredne scroll-triggered animacije i SplitText efekti
- **SplitType** — animacije teksta (razbijanje teksta na karaktere/reči)
- **Swiper.js** (v11.0.5) — karusel/slajder za testimonijale
- **intl-tel-input** (v25.2.1) — internacionalni telefonski input sa zastavicama zemalja
- **QR Code Styling** (v1.5.0) — generisanje QR kodova na sajtu
- **FingerprintJS** (v4.6.2) — identifikacija posetilaca putem browser fingerprinta (napredni tracking)
- **Google Fonts** — Montserrat font (svi stilovi)
- **jQuery** (v3.5.1) — osnovna JavaScript biblioteka
- **Google reCAPTCHA** — zaštita formi od spama

### Dizajn i UX
- Tamna tema (dark mode) sa žuto-zelenim (lime) akcentnom bojom
- Responzivan dizajn (desktop, tablet, mobilni)
- Napredne animacije pri skrolovanju (parallax, fade-in, text reveal)
- Prilagođena 404 stranica sa humorističnim tekstom

---

## 2. ANALITIKA I TRACKING ALATI

### Google Analytics
- **Google Analytics 4 (GA4):** ID `G-P2HN5BF7YY`
- **Universal Analytics (zastarelo):** ID `UA-193139097-1`
- **Google Tag Manager (GTM):** ID `GTM-WP745VW`

### Heatmapping i Session Recording
- **Hotjar:** ID `5252096` — snimanje sesija korisnika, heatmape, ankete
- **Microsoft Clarity:** ID `b3n6683dn6` — besplatna alternativa Hotjaru za heatmape i session replay

> Koriste **dva** alata za heatmapping/session recording paralelno, što je neuobičajeno i ukazuje na ozbiljan pristup analizi ponašanja korisnika.

### Napredni Tracking
- **FingerprintJS** (v4.6.2) — identifikacija korisnika bez kolačića putem browser fingerprinta, koristi se za praćenje korisnika čak i kada obrišu kolačiće
- **Pixelflow** (`slrgkgulru.pixelflow.so/pfm.js`) — attribution tracking alat, prati odakle dolaze konverzije

### A/B Testiranje
- **Optibase** (`app.optibase.io/script.js`) — specijalizovani A/B testing alat za Webflow, testiraju različite varijante stranica

---

## 3. OGLAŠAVANJE — PLATFORME I PIKSELI

### Meta (Facebook/Instagram) Ads
- **Facebook Pixel ID:** `415729579579969`
- Pixel je konfigurisan sa naprednim matchingom (email, ime, prezime)
- Kolačić: `_fbp` — potvrda aktivnog piksela
- Oglašavaju se na **Facebooku i Instagramu**

### Google Ads
- **Google Ads Conversion ID:** `AW-11025783165`
- Povezan sa GTM-om za praćenje konverzija
- Kolačić: `_gcl_au` — potvrda Google Ads praćenja
- Prisutan **DoubleClick** piksel (`googleads.g.doubleclick.net`) — remarketing

### TikTok Ads
- **TikTok Pixel** aktivan (`analytics.tiktok.com`)
- Kolačići: `_tt_enable_cookie`, `_ttp`, `ttcsid` — potvrda aktivnog TikTok piksela
- Oglašavaju se na **TikToku**

### Rezime oglašavanja
| Platforma | Status | Tip |
|-----------|--------|-----|
| Meta (FB/IG) | ✅ Aktivno | Paid Ads + Remarketing |
| Google Ads | ✅ Aktivno | Search/Display + Remarketing |
| TikTok Ads | ✅ Aktivno | Paid Ads |

---

## 4. UTM TRACKING I ATRIBUCIJA

Forme na sajtu sadrže **skrivena polja** koja automatski hvataju UTM parametre:
- `utm_source` — izvor kampanje
- `utm_medium` — tip medija
- `utm_campaign` — naziv kampanje
- `utm_content` — sadržaj oglasa
- `utm_term` — ključna reč
- `placement` — plasman oglasa
- `adset` — ad set iz kampanje
- `site_source_name` — naziv izvora

> Ovo znači da **precizno prate koji oglas, kampanja i platforma je dovela do svake konverzije** (lead-a). Veoma napredna atribucija.

---

## 5. PRODAJNI FUNNELI (SALES FUNNELS)

### Funnel #1: Besplatne konsultacije (Glavni funnel)
```
Oglas (Meta/Google/TikTok) → Landing stranica
→ "Zakaži Besplatnu Konsultaciju (15 min)" CTA
→ Forma za konsultacije (ime, email, telefon)
→ Tim ih kontaktira telefonom
→ Prodaja kursa/mentorstva putem poziva
```
- Forma se pojavljuje na **svakoj stranici** sajta (homepage, kurs stranice, mentorstvo, checkout)
- Ovo je **telefonski sales funnel** — klasičan high-ticket pristup

### Funnel #2: Direktna kupovina kursa
```
Kurs stranica (npr. /web-design-kurs)
→ Pregled sadržaja kursa + social proof
→ Paketi (Starter/Pro/Ultra)
→ Checkout stranica (/checkout/web-design-starter)
→ Stripe plaćanje karticom ILI uplatnica
```

### Funnel #3: Mentorstvo (High-ticket)
```
Mentorstvo stranica (/mentorstvo)
→ Detaljno objašnjenje procesa
→ Pricing tabovi po mentoru
→ "Prijavi se" → vodi na formu za konsultacije
→ Telefonski poziv za prodaju
```

### Funnel #4: Instant Klijenti (Challenge model)
```
Instant Klijenti stranica (/instant-klijenti)
→ Dugi sales copy (long-form)
→ Ograničena mesta (15 od 30)
→ "Kupi za 499€" ili forme za kontakt
→ 28-dnevni challenge + 32 dana mentorstva
```

### Funnel #5: Blog → Lead Capture
```
Blog stranica (/blog) → NE prikazuje blog postove
→ Umesto toga prikazuje subscription formu
→ Ime, prezime, email, telefon → "Subscribe"
```
> Blog stranica je zapravo **lead magnet forma** — ne služi za SEO/content marketing već za prikupljanje kontakata.

---

## 6. STRATEGIJE ZA POBOLJŠANJE KONVERZIJE

### Urgency & Scarcity (Hitnost i oskudica)
- **Countdown timer** na vrhu svake stranice: "Podižemo cene zauvek za..." — stvara osećaj hitnosti
- **Limitirana mesta** na Instant Klijenti kursu: "Samo 15 mesta"
- **Precrtane cene** sa popustima (npr. 190€ ~~90€ popusta~~)
- **Black Friday akcija** ticker na vrhu stranice: "100€ popusta na sve kurseve"

### Social Proof (Društveni dokaz)
- **21+ testimonial elemenata** na homepage-u
- Video testimoniali učenika (Vasilija, Filip, Anastasija, Lejla)
- Konkretni rezultati: "Sa 17 godina kompletirao nekoliko web freelance poslova"
- Zapošljavanje studenata u sopstvenu firmu: "Lidiju smo zaposlili kod nas"
- **Statistike:** 4600+ polaznika, 6 kurseva, 80+ sati materijala, 98.6% zadovoljnih
- **Wall of Love** stranica — kolekcija svih utisaka (iframe embed)
- Citati sa imenima i pozicijama (npr. "Mario Miladinović — Digital dizajner @ HOLOGRAPHIK®")

### Pricing strategija
- **Tiered pricing** (3 paketa): Starter → Pro → Ultra
- Starter je "mamac" sa ograničenim pristupom (3 meseca), Pro i Ultra nude doživotan pristup
- **Rate plaćanja** — mogućnost plaćanja na rate (smanjuje trenje)
- **Uplatnica opcija** — za korisnike koji nemaju karticu (lokalizovano za Srbiju, BiH, CG...)
- **100% garancija zadovoljstva** — 14 dana pravo na povrat
- **Preporučeni paket** istaknut vizualno

### CTA (Call to Action) elementi
- Primarni CTA: "Pogledaj Kurseve" (žuto-zeleno dugme)
- Sekundarni CTA: "Zakaži Besplatnu Konsultaciju — 15 min" (naglašeno trajanje)
- Višestruki CTA-evi kroz stranicu: "Upiši kurs", "Kupi za samo X€", "Prijavi se"
- Sticky navigacija sa CTA-evima

### Trust signali (Signali poverenja)
- Sertifikat po završetku kursa
- Stripe za plaćanje (svetski najpoznatiji)
- Google reCAPTCHA na formama
- Privacy Policy i Terms & Conditions stranice
- Registrovana firma: "Nikola Tripković PR Learn Design PR", PIB: 113523913

---

## 7. PLAĆANJE

- **Stripe** — direktni Stripe Payment Links (buy.stripe.com) za kartično plaćanje
- **Uplatnica (RSD)** — bankarski prenos na račun (265000000630134705)
- **Plaćanje na rate** — posebne stranice za rate (/rate-checkout/)
- Valuta: EUR (sa opcijom uplate u RSD za lokalno tržište)
- Stripe procesira kartice: Visa, EC/MC, Maestro, Dina

---

## 8. PROIZVODI I CENE

| Kurs | Starter | Pro (6 mes. mentorstva) | Ultra (12 mes. mentorstva) |
|------|---------|------------------------|---------------------------|
| Web dizajn | 99€ | 399€ | 699€ |
| UI UX dizajn | Dostupan | Dostupan | Dostupan |
| Motion dizajn | Dostupan | Dostupan | Dostupan |
| Logo dizajn | Dostupan | Dostupan | Dostupan |
| Webflow | Dostupan | Dostupan | Dostupan |
| AI Web Designer | 99€ (jedinstven paket) | — | — |
| Instant Klijenti | 499€ (challenge) | — | — |

**Individualno mentorstvo:** 200€–550€/mesečno (zavisno od mentora i trajanja)

---

## 9. KANALI DISTRIBUCIJE I SOCIAL MREŽE

| Platforma | Link | Namena |
|-----------|------|--------|
| Instagram | @naucidizajn | Glavni kanal za content + oglase |
| Facebook | /naucidizajn | Oglašavanje + community |
| YouTube | @naucidizajn | Duži edukativni video sadržaj |
| TikTok | @nauci_dizajn | Kratki video sadržaj + oglasi |
| Discord | Privatna grupa | Community za studente i mentorstvo |
| Email | naucidizajn@gmail.com | Podrška i komunikacija |

---

## 10. SPECIFIČNOSTI I ZAPAŽANJA

### Pozitivne specifičnosti
1. **Trostruki tracking stack** (Hotjar + Clarity + FingerprintJS) — izuzetno detaljno praćenje ponašanja
2. **A/B testiranje** sa Optibase — aktivno optimizuju konverzije
3. **Napredna UTM atribucija** — znaju tačno koji oglas donosi konverzije
4. **Telefonski sales funnel** — besplatne konsultacije su zapravo prodajni pozivi, što je efikasno za high-ticket ponude
5. **Lokalizovane opcije plaćanja** — uplatnica u RSD za lokalno tržište, intl-tel-input za regionale brojeve (Srbija, BiH, Hrvatska, CG, Makedonija, Slovenija)
6. **3 kanala plaćanja:** Stripe, uplatnica, rate — smanjuju trenje pri kupovini
7. **Challenge model** za Instant Klijenti — kreativna prodajna struktura sa ograničenim mestima
8. **Pixelflow** za naprednu atribuciju — prate tačan customer journey

### Negativne specifičnosti i propusti
1. **Nema cookie consent banner** — potencijalni GDPR/pravni problem s obzirom na količinu tracking alata
2. **Blog ne postoji kao sadržaj** — stranica /blog je samo forma, propuštaju SEO/organic traffic potencijal
3. **Broken linkovi:** /capcut i /web-karijera vode na 404 stranicu, ali su i dalje u navigaciji
4. **Nema live chat widgeta** — nijedan chat alat (Intercom, Crisp, Tawk, itd.)
5. **Nema email marketing integracije** na sajtu — nema ActiveCampaign, Mailchimp, Klaviyo, ConvertKit, Brevo itd. — verovatno koriste nešto off-site
6. **Nema JSON-LD strukturiranih podataka** — propuštaju rich snippets u Google pretrazi
7. **Webflow generator meta tag** nedostaje — minor SEO propust
8. **Dual GA tracking** (GA4 + Universal Analytics) — UA je deprecated od jula 2023, nepotreban overhead
9. **Privacy Policy pominje "webiz.me"** umesto naucidizajn.com — neažurirana dokumentacija
10. **Countdown timer prikazuje "Countdown ended!"** — istekao tajmer koji je trebalo da kreira hitnost, kontraproduktivno

### Procena mesečnog budžeta za oglašavanje
Na osnovu 3 aktivne oglašivačke platforme (Meta, Google, TikTok) i sofisticiranosti tracking-a, procenjeni mesečni budžet za oglašavanje je **€2,000–€10,000+**.

---

## 11. KOMPLETNA LISTA SVIH ALATA I SERVISA

| Kategorija | Alat | Namena |
|------------|------|--------|
| CMS/Platforma | Webflow | Izrada i hosting sajta |
| Analitika | Google Analytics 4 | Praćenje poseta i konverzija |
| Analitika | Universal Analytics (deprecated) | Stari GA tracking |
| Tag Management | Google Tag Manager | Upravljanje svim skriptama |
| Heatmapping | Hotjar | Snimanje sesija, heatmape |
| Heatmapping | Microsoft Clarity | Snimanje sesija, heatmape |
| Fingerprinting | FingerprintJS | Identifikacija korisnika |
| Attribution | Pixelflow | Praćenje atribucije konverzija |
| A/B Testing | Optibase | A/B testovi na Webflow-u |
| Meta Ads | Facebook Pixel | Praćenje konverzija sa Meta oglasa |
| Google Ads | Google Ads tag | Praćenje konverzija sa Google oglasa |
| TikTok Ads | TikTok Pixel | Praćenje konverzija sa TikTok oglasa |
| Remarketing | DoubleClick | Google Display remarketing |
| Plaćanje | Stripe | Kartično plaćanje |
| Security | Google reCAPTCHA | Zaštita formi od spama |
| Font | Google Fonts (Montserrat) | Tipografija |
| Animacije | GSAP + ScrollTrigger | Scroll animacije |
| Animacije | SplitType + SplitText | Animacije teksta |
| Slider | Swiper.js | Karusel za testimonijale |
| Telefon Input | intl-tel-input | Internacionalni tel. input |
| QR kod | QR Code Styling | Generisanje QR kodova |
| JS Library | jQuery | Osnovna JS biblioteka |
| CDN | CloudFront (AWS) | Isporuka dodatnih skripti |

---

## 12. ZAKLJUČAK

**Nauči Dizajn** je profesionalno postavljen edtech sajt fokusiran na srpsko/balkanski region. Koriste **trostruki tracking stack** (Hotjar + Clarity + FingerprintJS), **tri oglašivačke platforme** (Meta, Google, TikTok), i **A/B testiranje** sa Optibase-om, što ukazuje na data-driven pristup. Glavni prodajni funnel je kroz **besplatne telefonske konsultacije**, dok direktna kupovina služi za niže pakete. Sajt ima odlične konverzijske elemente (urgency tajmeri, social proof, tiered pricing, garancija, rate plaćanja), ali ima prostora za poboljšanje u oblasti SEO-a (blog sa sadržajem, strukturirani podaci), pravne usklađenosti (cookie consent), i tehničkog održavanja (broken linkovi, istekli tajmeri, zastareli GA).