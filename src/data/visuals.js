export const visualStories = [
  {
    id: 'mobile-office',
    eyebrow: 'PUBLIC SERVICE · COMMUNITY REACH',
    title: 'Bringing services closer to people.',
    description: 'The Tujenge mobile tax office takes guidance and taxpayer support beyond the main urban centres.',
    src: 'https://ura.go.ug/storage/2025/01/Maracha-TEO-Slider-scaled.jpg',
    alt: 'URA outreach officers working from the Tujenge mobile tax office in Maracha.',
    sourceLabel: 'Uganda Revenue Authority · Maracha tax education outreach',
    sourceUrl: 'https://ura.go.ug/en/maracha-thirsts-for-more-tax-education/',
    ctaLabel: 'Explore taxpayer services',
    ctaPath: '/services',
    position: 'center 46%',
  },
  {
    id: 'tax-education',
    eyebrow: 'TAXPAYER EDUCATION',
    title: 'Confidence begins with clear guidance.',
    description: 'Practical tax education helps people and businesses understand their obligations and make informed decisions.',
    src: 'https://ura.go.ug/storage/2024/02/003-scaled.jpg',
    alt: 'A URA tax education outreach session at an exhibition, with an officer explaining tax information to visitors.',
    sourceLabel: 'Uganda Revenue Authority · Harvest Money Expo outreach',
    sourceUrl: 'https://ura.go.ug/en/ura-tips-expo-goers-on-tax-compliance/',
    ctaLabel: 'Explore tax education',
    ctaPath: '/learn',
    position: 'center 43%',
  },
  {
    id: 'customs',
    eyebrow: 'CUSTOMS · TRADE FACILITATION',
    title: 'Keeping goods moving across borders.',
    description: 'Modern customs processes support trade while helping protect the integrity of cross-border movement.',
    src: 'https://www.monitor.co.ug/resource/image/1832608/landscape_ratio3x2/1620/1080/2f432012ade388008ff48861bf58ea49/lh/latest003pix.jpg',
    alt: 'Customs officers and a cargo truck at a mobile cargo scanner at the Katuna border crossing.',
    sourceLabel: 'Daily Monitor · Cargo scanner at Katuna',
    sourceUrl: 'https://www.monitor.co.ug/uganda/news/national/cargo-scanner-installed-at-katuna-border-post-to-crack-down-on-smuggling--1832606',
    ctaLabel: 'Explore customs',
    ctaPath: '/customs',
    position: 'center 51%',
  },
  {
    id: 'digital-services',
    eyebrow: 'DIGITAL SERVICES',
    title: 'Public services built around people.',
    description: 'Digital channels can make everyday tax information and support easier to reach.',
    src: 'https://pbs.twimg.com/media/GwH29KlXAAAfMat.jpg',
    alt: 'URA staff demonstrating AskURA app features to a visitor at a public technology event.',
    sourceLabel: 'URA Uganda · AskURA app demonstration',
    sourceUrl: 'https://x.com/URAuganda/status/1946108087078945214',
    ctaLabel: 'Explore digital services',
    ctaPath: '/digital',
    position: 'center 42%',
  },
  {
    id: 'headquarters',
    eyebrow: 'INSTITUTIONAL INFORMATION',
    title: 'A national institution with a public mandate.',
    description: 'Explore the institution, its public-service role and the channels available to taxpayers.',
    src: 'https://newvision-media.s3.amazonaws.com/cms/5e32501b-0952-4e4c-86ed-1db155fd4955.jpg',
    alt: 'A modern office building in Nakawa, Kampala, used in reporting about Uganda Revenue Authority.',
    sourceLabel: 'New Vision · URA headquarters reporting',
    sourceUrl: 'https://www.newvision.co.ug/category/business/uganda-starts-charging-tax-on-digital-service-NV_174577',
    ctaLabel: 'About the institution',
    ctaPath: '/about',
    position: 'center 42%',
  },
  {
    id: 'regional-cargo',
    eyebrow: 'IMPORT · EXPORT · LOGISTICS',
    title: 'Trade connects Uganda to regional markets.',
    description: 'Container handling and freight logistics are part of the wider import and export journey for Ugandan businesses.',
    src: 'https://www.monitor.co.ug/resource/image/1544696/portrait_ratio1x1/1600/1600/56b21759c63bec390f22b66a9e0d3bb/eQ/markets01pix.jpg',
    alt: 'Rows of shipping containers and freight-handling cranes at an East African container freight station in Mombasa.',
    sourceLabel: 'Daily Monitor · Uganda container freight station reporting',
    sourceUrl: 'https://www.monitor.co.ug/uganda/business/markets/uganda-acquires-container-freight-station-at-mombasa-1544694',
    ctaLabel: 'Explore import and export',
    ctaPath: '/customs/import',
    position: 'center 50%',
  },
  {
    id: 'border-inspection',
    eyebrow: 'CUSTOMS · BORDER INSPECTION',
    title: 'Inspection technology at the border.',
    description: 'Non-intrusive inspection is one part of the customs control process for cross-border cargo.',
    src: 'https://pbs.twimg.com/media/F8ju0EcXcAAyfN6.jpg',
    alt: 'A freight truck approaching a non-intrusive inspection scanner at a Uganda border post.',
    sourceLabel: 'URA Uganda · Border scanner information',
    sourceUrl: 'https://ura.go.ug/en/non-intrusive-inspection/',
    ctaLabel: 'Explore border procedures',
    ctaPath: '/customs/border-stations',
    position: 'center 50%',
  },
  {
    id: 'efris-receipt',
    eyebrow: 'EFRIS · FISCALISED RECEIPTS',
    title: 'A receipt is part of the transaction record.',
    description: 'Fiscalised receipts and invoices support record keeping for businesses and their customers.',
    src: 'https://pbs.twimg.com/media/Fxgq7QhWcAEUMXx.jpg',
    alt: 'Uganda Revenue Authority educational graphic explaining the verification features of an EFRIS fiscalised receipt.',
    sourceLabel: 'URA Uganda · EFRIS fiscalised receipt explainer',
    sourceUrl: 'https://x.com/URAuganda/status/1664128263273193474',
    ctaLabel: 'Explore EFRIS',
    ctaPath: '/digital/efris',
    position: 'center 45%',
  },
];

export const serviceVisuals = {
  tin: visualStories[0],
  returns: visualStories[1],
  payments: visualStories[7],
  customs: visualStories[2],
  taxes: visualStories[1],
  digital: visualStories[3],
  learning: visualStories[1],
};

export function getTopicVisual(path) {
  if (path.startsWith('/customs')) {
    if (/^\/customs\/(import|export|warehousing|sct|aeo|uesw|valuation|audits-refunds)/.test(path)) return visualStories[5];
    if (/^\/customs\/(rects|osbp|border-stations|offences|enforcement)/.test(path)) return visualStories[6];
    return visualStories[2];
  }

  if (path === '/digital/efris') return visualStories[7];
  if (path.startsWith('/digital')) return visualStories[3];

  if (path.startsWith('/taxes')) {
    if (/^\/taxes\/(vat|excise|calculators|digital-tax-stamps)/.test(path)) return visualStories[7];
    return visualStories[1];
  }

  if (path.startsWith('/services')) {
    if (path === '/services/non-resident-digital-service-providers') return visualStories[3];
    if (path === '/services/motor-vehicle') return visualStories[5];
    if (/^\/services\/(file|pay|refunds|clearance|voluntary-disclosure)/.test(path)) return visualStories[7];
    return visualStories[0];
  }

  if (path.startsWith('/learn') || path === '/media') return visualStories[1];
  if (path === '/tenders') return visualStories[5];
  if (path.startsWith('/about') || path === '/contact' || path === '/whistleblowing') return visualStories[4];
  if (path.startsWith('/legal') || path === '/verify-official-site') return visualStories[4];

  return visualStories[4];
}
