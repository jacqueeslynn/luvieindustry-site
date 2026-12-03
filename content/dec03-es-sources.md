# Spanish original — 2026-12-03

## Intent ownership

- Language: es. Product: SPC flooring. Market context: Mexican project procurement.
- Buyer question: does a Bfl-s1 flooring classification establish minutes of fire resistance, and may a buyer copy a classification threshold as the measured product result?
- Primary query: piso SPC Bfl-s1 reacción versus resistencia al fuego.
- Conversion: request model-specific evidence with project requirement, destination, intended application and area.
- New substantive owner: floor-specific Bfl/Cfl critical-flux thresholds and threshold-versus-measured-result distinction. Not a country-name-only version of existing wall guides.
- Nearest existing /es/articles/wall-panel-fire-rating-test-report-guide.html: broad wall-report traceability; FAQ already distinguishes reaction/resistance. New piece links to it and adds flooring-specific classification interpretation rather than duplicating its generic checklist.
- Nearest /es/articles/are-wpc-wall-panels-fireproof.html: WPC wall fireproof claims and ASTM E84. Different product, test and decision.
- Nearest /es/articles/gulf-hotel-wall-panel-fire-evidence-checklist.html: hotel wall approval submission. Not flooring class thresholds.
- /es/products/spc-flooring.html retains broad product-selection ownership; /es/articles/field-guides/mexico-pisos-clases-23-33-42-comparacion.html owns use classes, not fire classes.
- Searched content modules and all Spanish nested filename inventory for fire/fuego/incendio plus read nearest full article bodies. No competing floor Bfl/Cfl guide found. No Search Console cannibalization claim made.

## Primary evidence, checked 2026-12-03

1. European Commission, Delegated Regulation (EU) 2016/364, Spanish PDF, table 2:
   https://eur-lex.europa.eu/eli/reg_del/2016/364/oj/spa/pdf
   Official indexed PDF text gives Bfl critical flux ≥8.0 kW/m²; Cfl ≥4.5 kW/m², EN ISO 9239-1. Both also require EN ISO 11925-2, 15 s exposure, Fs ≤150 mm within 20 s. These are classification criteria, not Luvie results. Search returned exact official table text; direct open encountered bot check, so do not claim direct PDF screenshot verification. Official German PDF search independently returned same numeric rows: https://eur-lex.europa.eu/legal-content/DE/TXT/PDF/?uri=CELEX%3A32016R0364
2. Polyflor, Camaro Rigid Core PUR technical product page:
   https://www.polyflor.com/products/camaro-rigid-core-pur
   Current page explicitly identifies SPC construction and Reaction to Fire EN 13501-1 Class Bfl-S1. Gives no measured critical-flux value in that row. Used only as named third-party class example; not transferred to Luvie. No made-up mounting condition, report number or certification.
3. ISO 834-1:2025 official abstract:
   https://www.iso.org/standard/83943.html
   Building elements tested under standardized time-temperature curves; subsequent classification based on duration satisfying specified criteria. No proposed building assembly or minute rating is supplied in article. ISO public abstract inspected directly; full paid standard not claimed read.

## Numeric and claim guardrails

- 8.0 / 4.5 are kW/m² thresholds, not measured product data, service-temperature limits or durations.
- 15 s exposure; Fs ≤150 mm in 20 s accompanies both classes; table deliberately identifies only its critical-flux column and prose supplies the other criterion.
- s1 is retained without claiming zero smoke or toxicity rating; no unsupported smoke numeric threshold added.
- No Mexican legal threshold, approval, universal equivalence, fireproof claim, Luvie certification, price or lead time invented.

## New imagery brief

Create a fresh warm ivory/brown editorial tabletop scene: small wood-look SPC finish sample on left; a separate substantial floor/ceiling assembly cutaway mock-up on right; two distinct document folders between them, no legible certificate text, logos, flames or passing results. Physical separation communicates finish reaction versus assembly resistance. Clearly an illustration, not laboratory evidence or customer photography. sourceImage intentionally empty for parent asset integration.

## Handoff

Parent verification: downloaded the official Spanish PDF successfully with curl from https://eur-lex.europa.eu/legal-content/ES/TXT/PDF/?uri=CELEX:32016R0364 to /tmp/luvie-fire-regulation.pdf. pdftotext confirmed the BFL/CFL rows on printed L68/9: 8.0/4.5 kW/m², 15 s and Fs ≤150 mm in20 s. This resolves the earlier web-tool bot-check limitation for source contents.

Only dec03-es.mjs and this source note edited. Export is named article. Five sections, accessible horizontally scrollable comparison table, Spanish product/related links. No publishing or image generation performed.
