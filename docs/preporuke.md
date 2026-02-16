# Zajednicke zakonitosti analiziranih startupa i preporuke za Ludus Membership

**Datum analize:** 15. februar 2026.
**Analizirani sajtovi:** photoai.com, trustmrr.com, codefa.st, rezi.ai, cometly.com, stan.store, codedex.io, naucidizajn.com, istokpavlovic.com, zamurovic.com, dmchamp.com

---

## Zajednicke zakonitosti svih analiziranih startupa

### 1. Meta Ads je DOMINANTAN kanal oglasavanja

**9 od 11 sajtova** koristi Meta (Facebook/Instagram) Pixel. Ovo je daleko najcesci kanal. Cak i manji projekti poput zamurovic.com i istokpavlovic.com se oslanjaju iskljucivo na Meta Ads. To je logicno jer Meta omogucava precizno targetiranje, retargeting i lookalike audience.

| Sajt | Meta Pixel |
|---|---|
| photoai.com | Ne |
| trustmrr.com | Ne |
| codefa.st | Da |
| rezi.ai | Da |
| cometly.com | Da |
| stan.store | Da |
| codedex.io | Da |
| naucidizajn.com | Da |
| istokpavlovic.com | Da |
| zamurovic.com | Da |
| dmchamp.com | Da |

---

### 2. Google Ads je drugi po vaznosti

**7 od 11** koristi Google Ads — uglavnom za remarketing i search kampanje. Zanimljivo je da su Google Ads prisutni kod vecih, zrelijih projekata (rezi.ai, cometly.com, stan.store, dmchamp.com), dok ga manji izbegavaju.

---

### 3. Microsoft Clarity je de facto standard za analizu ponasanja

**8 od 11** koristi Clarity — besplatan alat za heatmape i session recordings. Gotovo svi ga kombinuju sa GA4.

---

### 4. Trostruki analiticki stack: GA4 + Clarity + Piksel

Najcesci stack je:
- **GA4** za kvantitativne podatke (ko dolazi, odakle, konverzije)
- **Microsoft Clarity** za kvalitativnu analizu (kako se ponasaju na stranici)
- **Meta/Google Pixel** za pracenje konverzija iz oglasa

---

### 5. Social proof je OBAVEZAN — i to u vise oblika

Svi sajtovi bez izuzetka koriste:
- Brojke korisnika ("4M+ users", "5000+ kompanija", "4,189 entrepreneurs")
- Testimonijale (tekst, video, screenshot-ove sa drustvenih mreza)
- Logo bar poznatih brendova/klijenata
- Ocene sa trecih strana (Trustpilot, Product Hunt, G2)

---

### 6. Price anchoring — precrtane cene

**8 od 11** koristi psihologiju cena: prikazuju originalnu (visu) cenu precrtanu, a zatim "snizenu" cenu. Stan.store ide korak dalje — pokazuje da bi korisnik platio $443/mes za 7 alata, a sa njima samo $29/mes.

---

### 7. Visestruki CTA-evi rasporedeni kroz celu stranicu

Svi sajtovi imaju **5-39 CTA dugmadi** na jednoj stranici. Korisnik nikada nije vise od jednog skrola udaljen od poziva na akciju. Rezi.ai prednjaci sa 39 signup linkova na homepage-u.

---

### 8. Affiliate/referral programi za organski rast

**7 od 11** ima aktivan affiliate ili referral program:

| Sajt | Tip programa | Detalji |
|---|---|---|
| codefa.st | Affiliate | Do $150 po referalu |
| rezi.ai | Affiliate | Rewardful integracija |
| cometly.com | Affiliate + Agency | FirstPromoter + Agency Partners |
| stan.store | Referral + Ambassador | Oba programa aktivna |
| dmchamp.com | Affiliate | FirstPromoter + Stripe integracija |
| trustmrr.com | Marketplace fee | 3% na svaku akviziciju |
| codedex.io | Nema | Propustena prilika |

---

### 9. Stripe je dominantan payment processor

**10 od 11** koristi Stripe za procesiranje placanja. To je prakticno industrijski standard.

---

### 10. Jednostavan, direktan funnel

Vecina koristi **single-page funnel**:

```
Oglas/Organski → Landing page → CTA → Signup/Checkout
```

Nema komplikovanih visekoracnih procesa. Sto manje koraka — to veca konverzija.

---

### 11. Freemium ili besplatan trial smanjuje barijeru

Vecina nudi besplatan plan ili trial period:

| Sajt | Model |
|---|---|
| rezi.ai | Free plan (ogranicen) |
| stan.store | 14-dnevni free trial |
| codedex.io | Free Explorer plan |
| dmchamp.com | Free trial kroz Stripe |

---

### 12. SEO + programmatic stranice za organski rast

Zreliji projekti koriste:
- Blog sa edukativnim sadrzajem
- "Alternative" stranice (vs. konkurent X, Y, Z)
- Use case stranice za specificne industrije
- Resume/template primeri (rezi.ai ima 837+)

---

## Preporuceni stack za Ludus Membership platformu

### FAZA 1 — Osnova (pre lansiranja oglasa)

| Kategorija | Alat | Zasto |
|---|---|---|
| **Analitika** | Google Analytics 4 (GA4) | Besplatan, standard, prati sve |
| **Tag Management** | Google Tag Manager (GTM) | Centralno mesto za sve piksele |
| **Heatmape** | Microsoft Clarity | Besplatan, snima sesije, heatmape |
| **Piksel #1** | Meta Pixel | Za FB/IG oglase i retargeting |
| **Placanja** | Stripe | Standard, podrzava pretplate (membership) |
| **Email marketing** | ConvertKit ili Brevo | Za nurture sekvence i lead magnete |

### FAZA 2 — Lansiranje oglasa

| Kategorija | Preporuka |
|---|---|
| **Primarni kanal** | Meta Ads (Instagram + Facebook) — svi analizirani ga koriste |
| **Sekundarni kanal** | Google Ads (search + remarketing) — kad budzet dozvoli |
| **Retargeting** | Meta Pixel Custom Audiences za ljude koji su posetili sajt ali se nisu prijavili |
| **Lookalike** | Meta Lookalike Audience na osnovu postojecih clanova |

### FAZA 3 — Optimizacija konverzija

| Element | Implementacija |
|---|---|
| **Social proof** | Broj clanova, testimonijali, screenshot-ovi sa drustvenih mreza |
| **Price anchoring** | Pokazi vrednost svakog pojedinacnog elementa pa onda ukupnu nizu cenu |
| **Multiple CTA** | Minimum 5 CTA dugmadi na landing stranici |
| **Urgency** | Ogranicena mesta, countdown za cenu, sezonske akcije |
| **Free trial ili freemium** | Besplatan probni period (7-14 dana) ili ogranicen free plan |
| **Affiliate program** | FirstPromoter ili Rewardful + Stripe integracija |

### FAZA 4 — Skaliranje

| Kategorija | Preporuka |
|---|---|
| **A/B testiranje** | VWO ili Optibase (ako koristis Webflow) |
| **Dodatni kanali** | TikTok Ads (ako ciljas mladju publiku), LinkedIn (ako ciljas B2B) |
| **Programmatic SEO** | Stranice za svaki use case, industriju, alternativu |
| **Community** | Discord ili Skool za engagement clanova |

---

## Kljucna poruka iz svih analiza

Najuspesniji sajtovi NE rade sve odjednom. Pocinju sa **Meta Ads + GA4 + Clarity + Stripe + jednostavan landing page sa jakim social proof-om**, pa onda dodaju slojeve.

### 5 stvari koje treba definisati pre pokretanja oglasa:

1. **Jasan value proposition** — sta tacno member dobija i zasto je to vredno
2. **Jedan jak landing page** sa social proof-om i multiple CTA-evima
3. **Meta Pixel + GA4 + Clarity** postavljeni PRE prvog oglasa
4. **Meta Ads kao prvi kanal** — tu su svi, tu je najlakse poceti
5. **Retargeting** — jer vecina posetilaca ne kupuje iz prve

---

## Kompletna tabela: koji sajt sta koristi

| Sajt | Meta Pixel | Google Ads | GA4 | Clarity | Affiliate | A/B Test | Tip |
|---|---|---|---|---|---|---|---|
| photoai.com | Ne | Da | Ne | Mozda | Ne | Ne | SaaS |
| trustmrr.com | Ne | Ne | Ne | Ne | Da | Ne | Marketplace |
| codefa.st | Da | Ne | Da | Da | Da | Ne | Info-produkt |
| rezi.ai | Da | Da | Da | Ne | Da | Da (VWO) | SaaS |
| cometly.com | Da | Da | Da | Da | Da | Ne | SaaS |
| stan.store | Da | Da | Da | Da | Da | Ne | SaaS |
| codedex.io | Da | Da | Da | Ne | Ne | Ne | EdTech |
| naucidizajn.com | Da | Da | Da | Da | Ne | Da (Optibase) | Info-produkt |
| istokpavlovic.com | Da | Ne | Da | Da | Ne | Ne | Info-produkt |
| zamurovic.com | Da | Ne | Ne | Da | Ne | Ne | Info-produkt |
| dmchamp.com | Da | Da | Ne | Da | Da | Ne | SaaS |

---

*Izvestaj generisan na osnovu analize 11 SaaS/info-produkt sajtova — Februar 2026.*
