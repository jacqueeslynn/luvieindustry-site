# Mobile-only follow-up — 2026-12-02

## Measurement chain

Run `node scripts/check-mobile-performance.mjs https://luvieindustry.com/ /tmp/luvie-performance`.
The optional environment variable `PAGESPEED_API_KEY` enables an authorized PSI
project. Never commit a key. Anonymous PSI returned HTTP429 RESOURCE_EXHAUSTED;
local Lighthouse 13.6.0 now provides a labelled fallback instead of ending the
audit. Google project quota is not repaired or bypassed by this fallback.

Public-site baseline, simulated mobile: performance 51, FCP 2.2s, LCP 4.4s,
TBT 2910ms, CLS 0; transferred resources 4,462,317 bytes. This single run is
lab evidence, not field INP or a stable PageSpeed score. Localhost results are
not directly compared to public-site results.

## Scoped fixes

- Six homepage catalogue covers get 800px WebP alternatives. Total source JPEG
  bytes 1,937,998 versus 379,386 bytes for the six alternatives; originals and
  PDFs are unchanged. Desktop sizes explicitly select original sources.
- Phone archive cards with HTML height=1024 previously rendered 348×1024px.
  Below 850px their CSS height is now auto, restoring the existing 4:3 design.
- Wrapped archive navigation occupied nearly half the phone viewport while
  sticky. Below 850px only, it now scrolls with the page. Links/order/content
  remain unchanged. Desktop keeps its original sticky header and card layout.

## Remaining limitations

Third-party scripts and main-thread work remain important. Tracking was not
disabled or delayed to inflate a score. High-DPR/wide devices may select the
original images. Further performance comparisons need repeated equivalent runs.
No claim of passed real-user Core Web Vitals is made.
