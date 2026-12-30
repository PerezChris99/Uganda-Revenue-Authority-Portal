# Visual asset register

## Current photo system

The interface uses topic-specific Unsplash photography. Every information route resolves to a four-image collection: one primary photograph and three different supporting photographs. The home-page service cards use one lead image and two supporting crops. The collections are grouped by TIN registration, returns, payments, customs/import-export, domestic taxes, EFRIS, digital services, learning and institutional information.

Photos are illustrative only. They do not depict URA premises, URA staff, real URA customer records, official equipment, an official payment flow or a government system. Images must not be captioned or presented as proof that an depicted person or place is affiliated with URA.

## Source and licence register

| Subject | Photographer / source | Source page | Copyright licence |
|---|---|---|---|
| Tax forms and calculator | Kelly Sikkema | https://unsplash.com/photos/tax-forms-with-calculator-and-pen-on-dark-surface-7edddu99-8Q | Unsplash License |
| Colleagues reviewing documents | Vitaly Gariev | https://unsplash.com/photos/two-colleagues-reviewing-documents-at-an-office-desk-zQXdDfmkevA | Unsplash License |
| Professionals reviewing a document | Olena Kholina | https://unsplash.com/photos/two-people-reviewing-documents-at-a-table-MhqUBTxQ3Hw | Unsplash License |
| People working at computers | tommao wang | https://unsplash.com/photos/people-working-at-computers-in-a-modern-office-Ds5FesTkKhk/ | Unsplash License |
| Business professionals reviewing financial charts | Vitaly Gariev | https://unsplash.com/photos/two-businessmen-reviewing-documents-at-a-table-Kul6JqIDA3I | Unsplash License |
| Business team discussing documents | Vitaly Gariev | https://unsplash.com/photos/three-business-people-in-suits-discussing-documents-yR2kWLLtcmg | Unsplash License |
| Customer support professional using a headset | Vagaro | https://unsplash.com/photos/a-man-wearing-a-headset-sitting-in-front-of-a-computer-5skDrjF5EMw | Unsplash License |
| Mobile phone and payment terminal | Helcim Payments | https://unsplash.com/photos/a-person-holding-a-cell-phone-in-their-hand-oIDYbaMP1I4 | Unsplash License |
| Card payment on a terminal | JASON WILL | https://unsplash.com/photos/credit-card-payment-on-wooden-counter-rVzu-sZzZcg | Unsplash License |
| Card near payment terminal | Vagaro | https://unsplash.com/photos/hand-holding-credit-card-near-payment-terminal-WQhAqDw5UWk | Unsplash License |
| Phone and payment card | Nathana Rebouças | https://unsplash.com/photos/a-person-holding-a-credit-card-and-a-mobile-phone-ND5HWK6Ivrg | Unsplash License |
| Cargo ships and containers | PortCalls Asia | https://unsplash.com/photos/cargo-ships-and-shipping-containers-at-a-port-LMzUSxK24bg | Unsplash License |
| Shipping port and cranes | Haris Illahi | https://unsplash.com/photos/busy-shipping-port-with-cranes-and-cargo-containers-ip0yX8W1veE | Unsplash License |
| Forklift loading pallets into a truck | Bernd Dittrich | https://unsplash.com/photos/forklift-loading-pallets-of-goods-into-a-truck-f0qt5HS40E4 | Unsplash License |
| Warehouse shelving in Kampala | Reproductive Health Supplies Coalition | https://unsplash.com/photos/selective-focus-photography-of-brown-boxes-on-gray-shelf-2RraPpR-6Tc | Unsplash License |

The Unsplash License is published at https://unsplash.com/license. It permits broad copyright use, including commercial use, subject to its restrictions. Unsplash's Terms clarify that image licensing does not grant rights to third-party trademarks, logos, brands, artwork or recognizable people shown in the image. Where those elements are present, separate permission may be required for the intended use.

## Brand and rights controls

- No URA logo, government seal or national emblem is embedded as the concept's brand mark.
- The project's own favicon is `public/favicon-concept.svg`.
- No URA-hosted or publisher-owned photo from the previous image set is used in the current gallery system.
- Attribution links are shown in the gallery and retained in the source register, even though the Unsplash License does not require attribution.
- No image should be cropped or captioned in a way that implies an endorsement by a pictured person, company or public body.

## Performance notes

- Images are delivered through Unsplash's CDN with responsive `srcSet` widths, modern format negotiation and quality settings.
- Homepage slides prepare the active slide and its immediate successor, rather than downloading every carousel image up front.
- Topic and service-card images use lazy loading and asynchronous decoding.
- The CSP permits the Unsplash image origin and no longer requires the old publisher image hosts.
- Image downloads depend on an external CDN; Lighthouse and Core Web Vitals have not yet been measured on the latest deployment.

## Outstanding before a commercial presentation or production handover

- Verify model releases for any recognizable people and property releases for any identifiable locations or private premises.
- Remove images containing trademarks, logos or third-party artwork unless those uses are cleared.
- Recheck each source page and licence if an image is replaced.
- If a controlled deployment is required, obtain rights-cleared assets and serve optimized copies from an approved first-party or CDN asset store.
- Do not suggest the images show actual URA offices, operations, staff or customers.
