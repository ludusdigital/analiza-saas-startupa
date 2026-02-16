# Tehnička analiza trackinga — photoai.com

**Datum analize:** 15. februar 2026.
**Sajt:** https://photoai.com/

---

## Meta Pixel (Facebook Pixel)

**Status: ❌ Nije pronađen**

Na sajtu nije detektovan Meta (Facebook) piksel. Analiza je obuhvatila proveru prisustva `fbq()` funkcije, eksternih skripti sa `connect.facebook.net`, noscript fallback tagova sa Facebook tracking slikom, kao i inline skripti koje bi sadržale inicijalizaciju piksela. Nijedan od ovih elemenata nije pronađen, ni direktno na stranici ni kroz Google Tag Manager kontejner.

---

## Google Analytics (GA4)

**Status: ❌ Nije pronađen**

Na sajtu ne postoji standardni Google Analytics 4 property. Nije detektovan nijedan GA4 Measurement ID (format `G-XXXXXXXXXX`), niti su pronađeni `_ga` kolačići u browseru. Sajt ne koristi Google Analytics za praćenje poseta.

---

## Pronađeni tracking alati

### Google Tag Manager (GTM)

**Status: ✅ Aktivan**

| Parametar | Vrednost |
|-----------|----------|
| Container ID | `GTM-N6CQ2F5W` |
| Učitavanje | Asinhrono, preko `googletagmanager.com/gtm.js` |

GTM kontejner je aktivan i služi kao centralna tačka za upravljanje svim tagovima na sajtu.

### Google Ads — konverziono praćenje

**Status: ✅ Aktivan**

| Parametar | Vrednost |
|-----------|----------|
| Conversion ID | `AW-720413846` |
| gtag konfiguracija | `gtag('config', 'AW-720413846')` |
| Doubleclick piksel | Aktivan (`viewthroughconversion/720413846/`) |
| Google Ads Services | Aktivan (`googleadservices.com/pagead/set_partitioned_cookie`) |

Sajt ima potpuno implementirano Google Ads konverziono praćenje, uključujući view-through konverzije putem DoubleClick piksela.

### Self-hosted analitika (Simple Analytics)

**Status: ✅ Aktivan**

| Parametar | Vrednost |
|-----------|----------|
| Domen | `sa.photoai.com` |
| Skripta | `sa.photoai.com/latest.js` |
| Tracking metod | `sa.photoai.com/simple.gif` (piksel) |

Umesto Google Analytics-a, sajt koristi self-hosted varijantu Simple Analytics-a na sopstvenom poddomenu. Ovo je privatnija i lakša alternativa klasičnoj analitici.

### Microsoft Clarity

**Status: ⚠️ Referenca pronađena u kodu, ali nije potvrđeno aktivno učitavanje**

U inline skriptama pronađena je referenca na Clarity, ali nije detektovan aktivni Clarity skript niti učitavanje sa `clarity.ms` domena. Moguće je da se učitava uslovno kroz GTM.

### LinkedIn

**Status: ⚠️ Reference prisutne, ali Insight Tag nije aktivan**

Na stranici postoje višestruke reference na LinkedIn (verovatno društveni linkovi), ali LinkedIn Insight Tag za praćenje reklama nije detektovan — nema `snap.licdn.com` skripte, nema `_linkedin_partner_id` varijable, niti `px.ads.linkedin.com` piksela.

---

## Ostali tracking alati — nisu pronađeni

| Alat | Status |
|------|--------|
| TikTok Pixel | ❌ |
| Twitter/X Pixel | ❌ |
| Pinterest Tag | ❌ |
| Hotjar | ❌ |
| Mixpanel | ❌ |
| Segment | ❌ |
| Amplitude | ❌ |
| Intercom | ❌ |
| Crisp | ❌ |

---

## Zaključak: da li se sajt oglašava?

**Da — sajt se aktivno oglašava putem Google Ads-a.** Prisustvo Google Ads konverzionog taga (`AW-720413846`), DoubleClick piksela za view-through konverzije i Google Ads Services kolačića jasno ukazuje na aktivne plaćene kampanje. Moguće je da koriste Search, Display i/ili YouTube formate.

**Za Facebook/Instagram reklame nema dokaza.** Odsustvo Meta piksela ukazuje da sajt trenutno ne pokreće Meta kampanje, ili da koristi server-side tracking koji nije vidljiv iz front-end analize.

---

## Metodologija

Analiza je sprovedena pregledom DOM strukture stranice, inline i eksternih skripti, `dataLayer` objekta, Performance API resursa i mrežnih zahteva. Provera je obuhvatila i direktno učitane skripte i one koje se dinamički učitavaju kroz GTM kontejner.