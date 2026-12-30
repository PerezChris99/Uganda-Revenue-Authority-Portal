const unsplash = (id, alt, title, author, slug) => ({
  id,
  src: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1280&q=78`,
  srcSet: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&q=76 640w, https://images.unsplash.com/${id}?auto=format&fit=crop&w=1280&q=78 1280w`,
  sizes: '(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 760px',
  alt,
  title,
  sourceLabel: `Photo by ${author} on Unsplash`,
  sourceUrl: `https://unsplash.com/photos/${slug}`,
  license: 'Unsplash License',
});

const photos = {
  tinForm: unsplash('photo-1772588627488-cd80adbe891d', 'Tax forms, a calculator and a pen arranged for an illustrative registration or record-keeping task.', 'Forms and records', 'Kelly Sikkema', 'tax-forms-with-calculator-and-pen-on-dark-surface-7edddu99-8Q'),
  tinSupport: unsplash('photo-1758611972678-bc3b29b4718f', 'Two colleagues reviewing documents and a laptop at an office desk; illustrative service support.', 'Registration support', 'Vitaly Gariev', 'two-colleagues-reviewing-documents-at-an-office-desk-zQXdDfmkevA'),
  tinReview: unsplash('photo-1775163024488-e88e4a71179f', 'Two professionals reviewing paperwork at a conference table; illustrative document review.', 'Document review', 'Olena Kholina', 'two-people-reviewing-documents-at-a-table-MhqUBTxQ3Hw'),
  officeTeam: unsplash('photo-1758762641372-e3b52bf061d4', 'People working at computers in a modern office; illustrative digital service setting, not URA premises.', 'Digital work', 'tommao wang', 'people-working-at-computers-in-a-modern-office-Ds5FesTkKhk'),
  returnReview: unsplash('photo-1758519289022-5f9dea0d8cdc', 'Business professionals reviewing financial charts and paperwork; illustrative return preparation.', 'Reviewing records', 'Vitaly Gariev', 'two-businessmen-reviewing-documents-at-a-table-Kul6JqIDA3I'),
  returnTeam: unsplash('photo-1758518727343-e578b7795ad5', 'A business team discussing reports in a meeting room; illustrative compliance planning.', 'Team planning', 'Vitaly Gariev', 'three-business-people-in-suits-discussing-documents-yR2kWLLtcmg'),
  returnLaptop: unsplash('photo-1712159018726-4564d92f3ec2', 'A customer support professional using a computer and headset in an office.', 'Digital assistance', 'Vagaro', 'a-man-wearing-a-headset-sitting-in-front-of-a-computer-5skDrjF5EMw'),
  payPhone: unsplash('photo-1720048091816-cb6d3c0333be', 'A person using a smartphone alongside a payment terminal; illustrative digital payment scene.', 'Mobile payments', 'Helcim Payments', 'a-person-holding-a-cell-phone-in-their-hand-oIDYbaMP1I4'),
  payTerminal: unsplash('photo-1786511031583-0b7540b4ab75', 'A customer tapping a card on a payment terminal; illustrative transaction scene.', 'Payment terminal', 'JASON WILL', 'credit-card-payment-on-wooden-counter-rVzu-sZzZcg'),
  payCard: unsplash('photo-1775751678032-216d96fc26ed', 'A hand holding a card near a payment terminal; illustrative payment scene.', 'Card payment', 'Vagaro', 'hand-holding-credit-card-near-payment-terminal-WQhAqDw5UWk'),
  payWallet: unsplash('photo-1637021536343-03a48e01a34c', 'A person holding a payment card and mobile phone; illustrative digital payment scene.', 'Phone and card', 'Nathana Rebouças', 'a-person-holding-a-credit-card-and-a-mobile-phone-ND5HWK6Ivrg'),
  cargoShip: unsplash('photo-1774929103406-59c8882a9954', 'Cargo ships and shipping containers at a port; illustrative international freight movement.', 'Sea freight', 'PortCalls Asia', 'cargo-ships-and-shipping-containers-at-a-port-LMzUSxK24bg'),
  cargoPort: unsplash('photo-1759216373394-91146ca977c7', 'A busy shipping port with cranes and stacked cargo containers; illustrative trade logistics.', 'Port operations', 'Haris Illahi', 'busy-shipping-port-with-cranes-and-cargo-containers-ip0yX8W1veE'),
  cargoForklift: unsplash('photo-1779517226273-bcf843b759b9', 'A forklift loading pallets into a truck; illustrative cargo handling.', 'Cargo handling', 'Bernd Dittrich', 'forklift-loading-pallets-of-goods-into-a-truck-f0qt5HS40E4'),
  cargoUganda: unsplash('photo-1573205485246-ee99bb898ff6', 'A warehouse in Kampala with goods stored on shelves; illustrative local logistics context.', 'Warehouse storage', 'Reproductive Health Supplies Coalition', 'selective-focus-photography-of-brown-boxes-on-gray-shelf-2RraPpR-6Tc'),
  learningTeam: unsplash('photo-1758518727343-e578b7795ad5', 'Colleagues discussing a report in a meeting room; illustrative learning and collaboration.', 'Learning together', 'Vitaly Gariev', 'three-business-people-in-suits-discussing-documents-yR2kWLLtcmg'),
  learningDocs: unsplash('photo-1775163024488-e88e4a71179f', 'Two people reviewing documents at a table; illustrative learning and document review.', 'Guides and documents', 'Olena Kholina', 'two-people-reviewing-documents-at-a-table-MhqUBTxQ3Hw'),
  learningOffice: unsplash('photo-1758762641372-e3b52bf061d4', 'People working at computers in a modern office; illustrative digital learning setting.', 'Digital learning', 'tommao wang', 'people-working-at-computers-in-a-modern-office-Ds5FesTkKhk'),
  digitalLaptop: unsplash('photo-1758762641372-e3b52bf061d4', 'People using computers in a modern office; illustrative digital service setting.', 'Digital channels', 'tommao wang', 'people-working-at-computers-in-a-modern-office-Ds5FesTkKhk'),
};

const gallery = (id, title, eyebrow, images) => ({ id, title, eyebrow, images, main: images[0] });

export const serviceVisualSets = {
  tin: gallery('tin', 'Get or update a TIN', 'REGISTRATION · DOCUMENTS · SUPPORT', [photos.tinForm, photos.tinSupport, photos.tinReview, photos.officeTeam]),
  returns: gallery('returns', 'File a tax return', 'RETURNS · RECORDS · REVIEW', [photos.returnReview, photos.returnTeam, photos.tinForm, photos.learningOffice]),
  payments: gallery('payments', 'Make a payment', 'PAYMENTS · REFERENCES · RECEIPTS', [photos.payPhone, photos.payTerminal, photos.payCard, photos.payWallet]),
  customs: gallery('customs', 'Import and export', 'CUSTOMS · TRADE · LOGISTICS', [photos.cargoShip, photos.cargoPort, photos.cargoForklift, photos.cargoUganda]),
  border: gallery('border', 'Border and cargo procedures', 'CUSTOMS · BORDER · CARGO', [photos.cargoPort, photos.cargoShip, photos.cargoForklift, photos.cargoUganda]),
  taxes: gallery('taxes', 'Domestic taxes', 'TAX TYPES · RECORDS · COMPLIANCE', [photos.tinForm, photos.returnReview, photos.tinReview, photos.returnTeam]),
  efris: gallery('efris', 'EFRIS and fiscalised records', 'DIGITAL INVOICING · RECORDS', [photos.returnReview, photos.officeTeam, photos.payPhone, photos.tinForm]),
  digital: gallery('digital', 'Digital services', 'ONLINE SERVICES · SUPPORT', [photos.digitalLaptop, photos.returnLaptop, photos.tinSupport, photos.payPhone]),
  learning: gallery('learning', 'Tax education and publications', 'LEARNING · GUIDANCE · OUTREACH', [photos.learningTeam, photos.learningDocs, photos.learningOffice, photos.returnLaptop]),
  institution: gallery('institution', 'Institutional information', 'PUBLIC SERVICE · INSTITUTION', [photos.officeTeam, photos.returnLaptop, photos.learningTeam, photos.tinSupport]),
};

export const serviceVisuals = Object.fromEntries(
  Object.entries(serviceVisualSets).map(([key, set]) => [key, set.main]),
);

export const visualStories = [
  { ...photos.tinSupport, id: 'mobile-office', eyebrow: 'PUBLIC SERVICE · COMMUNITY SUPPORT', title: 'Make complex service journeys easier to understand.', description: 'A guided information experience can help people find requirements, documents and the correct official channel.', ctaLabel: 'Explore taxpayer services', ctaPath: '/services', position: 'center 46%' },
  { ...photos.learningTeam, id: 'tax-education', eyebrow: 'TAXPAYER EDUCATION', title: 'Confidence begins with clear guidance.', description: 'Plain-language information helps people and businesses understand where to find authoritative requirements.', ctaLabel: 'Explore tax education', ctaPath: '/learn', position: 'center 43%' },
  { ...photos.cargoShip, id: 'customs', eyebrow: 'CUSTOMS · TRADE FACILITATION', title: 'Keep the import and export journey clear.', description: 'Trade guidance connects documentation, regulatory steps and the official systems that process goods.', ctaLabel: 'Explore customs', ctaPath: '/customs', position: 'center 51%' },
  { ...photos.officeTeam, id: 'digital-services', eyebrow: 'DIGITAL SERVICES', title: 'Public information built around people.', description: 'Digital channels can make service information and support easier to find and understand.', ctaLabel: 'Explore digital services', ctaPath: '/digital', position: 'center 42%' },
  { ...photos.returnTeam, id: 'institutional-information', eyebrow: 'INSTITUTIONAL INFORMATION', title: 'Understand the institution and its services.', description: 'Clear institutional information helps users locate the right source, service and support route.', ctaLabel: 'About the institution', ctaPath: '/about', position: 'center 42%' },
  { ...photos.cargoForklift, id: 'regional-cargo', eyebrow: 'IMPORT · EXPORT · LOGISTICS', title: 'Trade connects businesses to regional markets.', description: 'Freight, warehouse and port operations form part of the wider import and export journey.', ctaLabel: 'Explore import and export', ctaPath: '/customs/import', position: 'center 50%' },
  { ...photos.cargoPort, id: 'border-inspection', eyebrow: 'CUSTOMS · BORDER PROCEDURES', title: 'Understand the steps behind cargo movement.', description: 'Border processes combine documentation, inspection, agency requirements and customs control.', ctaLabel: 'Explore border procedures', ctaPath: '/customs/border-stations', position: 'center 50%' },
  { ...photos.tinForm, id: 'efris-receipt', eyebrow: 'EFRIS · FISCALISED RECORDS', title: 'Keep reliable records of business transactions.', description: 'Digital invoicing guidance explains how fiscalised records fit into a business record-keeping process.', ctaLabel: 'Explore EFRIS', ctaPath: '/digital/efris', position: 'center 45%' },
];

export function getTopicVisualSet(path = '/') {
  if (path.startsWith('/customs')) {
    if (/^\/customs\/(rects|osbp|border-stations|offences|enforcement)/.test(path)) return serviceVisualSets.border;
    return serviceVisualSets.customs;
  }
  if (path.startsWith('/digital')) return path === '/digital/efris' ? serviceVisualSets.efris : serviceVisualSets.digital;
  if (path.startsWith('/taxes')) return /^\/taxes\/(vat|excise|calculators|digital-tax-stamps)/.test(path) ? serviceVisualSets.efris : serviceVisualSets.taxes;
  if (path.startsWith('/services')) {
    if (path === '/services/non-resident-digital-service-providers') return serviceVisualSets.digital;
    if (/^\/services\/(file|pay|refunds|clearance|voluntary-disclosure)/.test(path)) return path === '/services/pay' ? serviceVisualSets.payments : serviceVisualSets.returns;
    return serviceVisualSets.tin;
  }
  if (path.startsWith('/learn') || path === '/media' || path === '/tenders' || path === '/careers' || path.startsWith('/opportunities')) return serviceVisualSets.learning;
  if (path.startsWith('/research-publications')) return serviceVisualSets.learning;
  if (path.startsWith('/about') || path === '/contact' || path === '/whistleblowing') return serviceVisualSets.institution;
  if (path.startsWith('/legal') || path.startsWith('/legal-policy') || path === '/verify-official-site') return serviceVisualSets.institution;
  return serviceVisualSets.institution;
}

export function getTopicVisual(path = '/') {
  return getTopicVisualSet(path).main;
}
