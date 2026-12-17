# CTR: impressions to clicks — Tabac Luxe, 17 Dec 2026

## Verdict
2.4% CTR (186 / 7,818, avg position 13.4, 28d) is **not abnormally low for
where we rank** — it is low because most impressions sit at positions 7–17.
2026 benchmarks: position 10 ≈0.5–0.8% CTR, positions 11–20 ≈0.4–1.1%
median/average (Atziry ~300 sites; Advanced Web Ranking US; First Page Sage
1,184 domains, AI-answer SERPs far lower). We beat those curves because
price intent + some page-1 country positions. **The main lever is position
(page 2 → top 5), second is snippet, third is query/page match.** Title
rewrites alone will not convert page-2 impressions.

Country CTR (computed): LU 2.91% (pos 6.9), BE 2.50% (7.6), FR 1.97%
(10.8, biggest impressions 2,029), NL 3.31% (11.5), DE 3.81% (17.3 —
small/branded mix, do not read as German strength), UK 1.86% (10.1).
France is the prize: 2,029 impressions at ~2%; top-5 position at even
4–6% CTR on same impressions = 81–122 clicks vs 40 now (scenario, not promise).
Whole site at 4% = 313 clicks (+127), 6% = 469 on same impressions.

## Why impressions don't click (ranked)
1. **Position.** Avg 13.4; FR 10.8 = bottom of page 1 / page 2 where CTR
   collapses (~73% drop pos10→11 in one 2026 dataset).
2. **Cannibalisation / wrong page.** Pot page for "prix tabac", 3 own pages
   for "tabac pas cher", EN cheapest vs price-list vs GBP vs 2027. Split
   impressions, weaker snippet each, Google picks wrong owner.
3. **SERP answers it.** Price queries get AI Overview/featured answers;
   our answer-first tables get cited/read without a click. Mitigation is
   being the cited source + offering what snippet can't: full 82-row table,
   carton/per-cigarette maths, calculator, customs.
4. **Unknown brand, no local proof.** No address/reviews/GBP until premises;
   competitors DFS/Tabasprix look like real shops. Transactional searchers
   skip an unknown .lu with "opening Feb 2027" in snippet. Keep honest, but
   lead snippet with price table/date, opening detail lower on page.
5. **Snippet sameness.** Titles already price-led and good
   ("Tabac pas cher Luxembourg 2026 : dès 5,20 €"). Missing differentiators:
   Marlboro anchor price, comparison saving, row count, check date in meta.
   FR prix-tabac title was flagged too long by Bing; 25 vs 27 Nov date mix
   undermines freshness.
6. **Query mismatch / long-tail dilution.** 139 countries, 643 URLs, thin
   SKUs collect impressions for half-matched queries that never click.

## Fix plan (in order)
### A. Get the query-level list first (browser/GSC, parent)
Export Performance → Queries + Pages, 28d, by country FR/BE/LU/NL/DE.
Flag: (i) pos 4–10, impressions ≥50, CTR <2% = snippet test batch;
(ii) pos 11–20, impressions ≥50 = striking-distance content/internal links;
(iii) same query, 2+ own pages = cannibalisation merge/owner.
No bulk title rewrite without this — averages hide the real queries.

### B. Snippet test batch (10 pages max, measure 28d at same position)
Formula: [query words] + [anchor price] + [saving/count] + [date], title
meaningful in first ~55 chars, meta 140–155 chars, H1/first paragraph match
(Google rewrites vague/duplicated titles; meta used only if better than page text).
- FR prix-tabac: `Prix tabac Luxembourg déc. 2026 : Marlboro 7,70 €, dès 5,20 €`
  Meta: `82 paquets comparés, cartouche dès 51,60 €, Marlboro 7,70 € contre
  13,50 € en France. Prix relevés le 27 nov. 2026, taxes incluses, 18+.`
- FR pas-cher: keep title; meta add `Marlboro 7,70 € (France 13,50 €),
  économie 58 €/cartouche, 82 références triées, relevés 27 nov. 2026.`
- EN cheapest: `Cheapest Cigarettes Luxembourg: €5.20 Pack, Marlboro €7.70`
  Meta add carton €51.60 + checked date + 800 allowance.
- DE günstigste (new): add Stange to title:
  `Günstigste Zigaretten Luxemburg: Stange ab 51,60 €, Packung 5,20 €`
- BE/NL hubs: shag-led (Van Nelle/Drum/Samson per kilo), not cigarette-led.
- Brand pages (Marlboro/Winston/Camel): `[Brand] Luxembourg prix déc. 2026 :
  [price] € le paquet, [carton] € la cartouche` — exact query match.
Reconcile single check date 27 Nov everywhere before testing.

### C. Position moves for striking-distance pages
Internal links from homepage/hubs with exact anchors to FR prix/pas-cher,
BE, NL shag, DE günstigste; enforce owner register (shop page = visit only,
max 3-price snapshot, link to owners); EN cheapest to FR 82-row depth;
dateModified + visible updated date; January verified prices 1–3 Jan first
(biggest CTR+position lever: freshest dated table when rivals re-survey).

### D. SERP real estate
Breadcrumb + WebSite site-name schema (entity @id done 17 Dec), favicon
check, FAQ/Product schema valid (image fix validating; tobacco ineligible
for Shopping regardless), sitelinks via clear hub structure + brand searches.
No fake ratings/reviews, no opening-hours/address until premises.

### E. Measure honestly
Baseline 17 Dec: 186 clicks, 7,818 imp, 2.38%, pos 13.4; FR 1.97%/10.8.
Compare 28d after batch **at similar position** (CTR up only counts if
position held); report clicks, CTR, position by country. Success = FR
pos ≤8 and CTR ≥3%, site CTR ≥3.5% without impression collapse.
Weekly Monday GSC country/query check already scheduled — add CTR flags above.

## Sources
Atziry CTR by position 2026 (~300 sites, Jun 2025–Oct 2026);
Advanced Web Ranking organic CTR (Jul 2026 US); First Page Sage via
benchmark roundups (1,184 domains, Mar–Aug 2026); Google Search Central
title-link/snippet guidance (descriptive, concise, unique; meta sometimes used).
