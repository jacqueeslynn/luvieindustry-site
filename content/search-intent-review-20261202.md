# Search-intent review — 2 December 2026

## Scope and evidence

Screened article and nested product HTML in four languages: EN 293, ES 294,
PT-BR 295, AR 287 pages with main/article content. Script:
`python3 scripts/audit-intent-overlap.py`. It produces TF-IDF similarity candidates,
not ranking evidence. Manual inspection of the candidates below follows the
screening. Related links and shared templates can inflate similarity, especially
on product collection pages. No Google Search Console query/page data was
available in this review, so actual ranking cannibalization is not confirmed.

## Priority review map

| Existing pages | Assessment | Ownership / next action |
| --- | --- | --- |
| `/articles/brazil-spc-flooring-office-chair-castor-compatibility.html` and `/articles/colombia-spc-flooring-office-chair-castors.html` | Highest editorial overlap found in the reviewed blog candidates: both answer castor, mat and floor compatibility, reject wear-layer-only approval and require supplier confirmation. Different manufacturer references do not alone create distinct buyer intent. | Do not commission another country-swapped chair-compatibility guide. Brazil should own floor/furniture procurement coordination; Colombia should be narrowed to rolling-load zoning and project suitability evidence when revised. Preserve URLs; use GSC before any merge/redirect. Apply the same distinction to existing translations. |
| `/articles/calculate-wall-panel-order-quantity.html` and `/articles/wpc-wall-panel-dimensions-coverage-calculator.html` | Related, but meaningful distinction: general wall schedule, cuts and carton workflow versus a working WPC vertical-panel calculator with effective-width arithmetic. They already link to each other. | General page owns order-planning workflow; WPC page owns calculator/tool intent. Retain both; future quantity articles must not duplicate either. |
| `/articles/uv-marble-sheets-near-heat.html` and `/articles/pvc-wall-panels-near-kitchen-heat.html` | High word overlap but different material-specific application questions. | Preserve material-specific intent. Do not consolidate merely because both discuss heat. |
| `/products/pvc-ceiling-panels/200mm.html`, `250mm.html`, `300mm.html` and their language counterparts | Automated high similarity is dominated by shared family/guide links. Manual check confirms distinct introductions: 200 mm flat/centre groove, 250 mm flat/double groove, 300 mm thickness not specified in the cited table. | Preserve the requested product pyramid. Do not canonicalize size pages to the parent solely on text similarity. Broad PVC ceiling selection belongs to the family; size pages own specific catalogue-reference intent. |

## Publication guard

New topics must list the nearest existing URL and describe the new decision the
buyer can make. A changed country name or another source is not sufficient.
Use `content/search-intent-policy.md`; retain self-canonicals on genuinely distinct
pages and avoid redirects until ownership and search evidence support them.

## Priorities

1. Freeze additional country variants of SPC chair/mat compatibility until the
   above roles are differentiated; do not delete either existing guide.
2. Review GSC query-to-page switching for that cluster when authenticated data is
   available. Content overlap is established; ranking impact is not.
3. Re-run the read-only candidate report before publication, and manually inspect
   candidates rather than treating the numerical score as a rejection threshold.
