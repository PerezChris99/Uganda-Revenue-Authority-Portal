# Visual asset register

The concept uses source-attributed photography and public-service graphics rather than synthetic government scenes. Images remain embedded from their publishers and are not re-hosted here. Each route in the 83-page content registry resolves to a relevant image subject; customs import/export routes use freight imagery, border-control routes use scanner imagery, and EFRIS/VAT pages use a fiscalised-receipt explainer.

| Use | Asset / source | Credit | Rights status |
|---|---|---|---|
| Tujenge / mobile taxpayer support | https://ura.go.ug/storage/2025/01/Maracha-TEO-Slider-scaled.jpg | Uganda Revenue Authority, Maracha tax education outreach | URA-hosted public image; obtain written reuse approval before a public production launch. |
| Tax education | https://ura.go.ug/storage/2024/02/003-scaled.jpg | Uganda Revenue Authority, Harvest Money Expo outreach | URA-hosted public image; obtain written reuse approval before a public production launch. |
| Customs / border processing | https://www.monitor.co.ug/resource/image/1832608/landscape_ratio3x2/1620/1080/2f432012ade388008ff48861bf58ea49/lh/latest003pix.jpg | Daily Monitor, cargo scanner at Katuna | Third-party publisher image; permission/licence required before public use. |
| AskURA / digital services | https://pbs.twimg.com/media/GwH29KlXAAAfMat.jpg | URA Uganda official social account, AskURA app demonstration | Official social post image; confirm reuse rights and source availability before public production. |
| Headquarters / institutional information | https://newvision-media.s3.amazonaws.com/cms/5e32501b-0952-4e4c-86ed-1db155fd4955.jpg | New Vision, URA headquarters reporting | Third-party publisher image; permission/licence required before public use. |
| Customs imports, exports and logistics | https://www.monitor.co.ug/resource/image/1544696/portrait_ratio1x1/1600/1600/56b21759c63bec390f22b66a9e0d3bb/eQ/markets01pix.jpg | Daily Monitor, Uganda container freight station reporting | Third-party publisher image; permission/licence required before public use. |
| Border inspection and non-intrusive scanning | https://pbs.twimg.com/media/F8ju0EcXcAAyfN6.jpg | URA Uganda official social account; related subject guidance at https://ura.go.ug/en/non-intrusive-inspection/ | Official social post image; written reuse approval required. |
| EFRIS and fiscalised receipts | https://pbs.twimg.com/media/Fxgq7QhWcAEUMXx.jpg | URA Uganda official social account, fiscalised receipt explainer | Official social post graphic; written reuse approval required. |

## Brand mark and favicon

- The current header uses a distinct concept monogram and explicitly labels the experience as independent.
- `public/favicon-concept.svg` is a concept favicon, not the URA logo.
- The official URA logo is intentionally not reproduced or embedded. An authentic logo was located in public references, but the project has no written permission or approved source asset. Replace the concept mark only after URA supplies or approves the unaltered official artwork and its web/favicons usage.

## Technical notes

- Images are served from their source hosts; no image processing service, external script, or tracker is used.
- The Netlify Content Security Policy permits only the exact image hosts listed above.
- The homepage prepares only the active and next slideshow images; other page imagery is lazy-loaded and decoded asynchronously.
- Page-to-image coverage is tested for every registered information route.
- Rights remain uncleared for all third-party images, including the newly added logistics and EFRIS graphics. Do not sell or reuse the image set commercially until permissions or licensed replacements are secured.
- Before public launch, obtain rights, copy approved licensed assets into the repository or an approved media CDN, and test image availability, responsive crops, alt text and loading performance.
