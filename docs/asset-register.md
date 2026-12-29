# Visual asset register

The visual refresh uses editorial photography rather than generated government scenes or generic AI artwork. Images are embedded from their original publishers and are not modified or re-hosted by this repository.

| Use | Asset / source | Credit | Rights status |
|---|---|---|---|
| Tujenge / mobile taxpayer support | https://ura.go.ug/storage/2025/01/Maracha-TEO-Slider-scaled.jpg | Uganda Revenue Authority, Maracha tax education outreach | URA-hosted public image; obtain written reuse approval before a public production launch. |
| Tax education | https://ura.go.ug/storage/2024/02/003-scaled.jpg | Uganda Revenue Authority, Harvest Money Expo outreach | URA-hosted public image; obtain written reuse approval before a public production launch. |
| Customs / border processing | https://www.monitor.co.ug/resource/image/1832608/landscape_ratio3x2/1620/1080/2f432012ade388008ff48861bf58ea49/lh/latest003pix.jpg | Daily Monitor, cargo scanner at Katuna | Third-party publisher image; permission/licence required before public use. |
| AskURA / digital services | https://pbs.twimg.com/media/GwH29KlXAAAfMat.jpg | URA Uganda official social account, AskURA app demonstration | Official social post image; confirm reuse rights and source availability before public production. |
| Headquarters / institutional information | https://newvision-media.s3.amazonaws.com/cms/5e32501b-0952-4e4c-86ed-1db155fd4955.jpg | New Vision, URA headquarters image | Third-party publisher image; permission/licence required before public use. |

## Brand mark and favicon

- The current header uses a distinct concept monogram and explicitly labels the experience as independent.
- `public/favicon-concept.svg` is a concept favicon, not the URA logo.
- The official URA logo is intentionally not reproduced or embedded. An authentic logo was located in public references, but the project has no written permission or approved source asset. Replace the concept mark only after URA supplies or approves the unaltered official artwork and its web/favicons usage.

## Technical notes

- Images are served from their source hosts; no image processing service, external script, or tracker is used.
- The Netlify Content Security Policy permits only the exact image hosts listed above.
- The hero preconnects to image hosts and requests the first image with high priority; subsequent slide imagery is lazy-loaded.
- Before public launch, obtain rights, copy approved licensed assets into the repository or an approved media CDN, and test image availability, responsive crops, alt text and loading performance.
