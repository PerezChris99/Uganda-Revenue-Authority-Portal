import { contentPages } from './content.js';

const unsplash = (id, alt, title, author, slug) => ({
  id,
  src: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`,
  srcSet: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&q=76 640w, https://images.unsplash.com/${id}?auto=format&fit=crop&w=1280&q=79 1280w, https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80 1600w`,
  sizes: '(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 760px',
  alt,
  title,
  sourceLabel: author === 'Unsplash contributor' ? 'Image hosted by Unsplash' : `Photo by ${author} on Unsplash`,
  sourceUrl: `https://unsplash.com/photos/${slug}`,
  license: 'Unsplash License',
});

const photos = {
  taxForms: unsplash('photo-1772588627483-d036793569e8', 'Tax forms, a calculator and a pen arranged on a desk for an illustrative filing task.', 'Tax forms and calculations', 'Kelly Sikkema', 'tax-forms-and-calculator-on-a-desk-QDwagaLNco4'),
  financeDesk: unsplash('photo-1779729686198-117c1307894d', 'A desk with a calculator, papers and eyeglasses for financial analysis and record keeping.', 'Financial records', 'Berke Citak', 'a-desk-with-a-calculator-papers-eyeglasses-and-office-supplies-QV5VoI18Ld8'),
  returnReview: unsplash('photo-1758519289022-5f9dea0d8cdc', 'Business professionals reviewing financial charts and paperwork at a table.', 'Return preparation review', 'Vitaly Gariev', 'two-businessmen-reviewing-documents-at-a-table-Kul6JqIDA3I'),
  registrationTeam: unsplash('photo-1758611972678-bc3b29b4718f', 'Colleagues reviewing documents and a laptop together at an office desk.', 'Registration support', 'Vitaly Gariev', 'two-colleagues-reviewing-documents-at-an-office-desk-zQXdDfmkevA'),
  documentReview: unsplash('photo-1775163024488-e88e4a71179f', 'Two professionals reviewing business documents and supporting records together at a conference table.', 'Document review', 'Olena Kholina', 'two-people-reviewing-documents-at-a-table-MhqUBTxQ3Hw'),
  officeTeam: unsplash('photo-1758762641372-e3b52bf061d4', 'People working at computers in a modern shared office.', 'Digital work', 'tommao wang', 'people-working-at-computers-in-a-modern-office-Ds5FesTkKhk'),
  supportAgent: unsplash('photo-1712159018726-4564d92f3ec2', 'A customer-support professional using a computer and headset in an office.', 'Customer support', 'Vagaro', 'a-man-wearing-a-headset-sitting-in-front-of-a-computer-5skDrjF5EMw'),
  dataCollaboration: unsplash('photo-1758876202877-30b2c505ad9d', 'Two colleagues looking at data on a laptop screen in an office.', 'Reviewing digital records', 'Vitaly Gariev', 'two-people-looking-at-data-on-a-laptop-screen-t3RACFVYRlk'),
  womanLaptop: unsplash('photo-1758598304540-1ac6fd7d477b', 'A professional working at a laptop in a modern office.', 'Working online', 'Zulfugar Karimov', 'woman-working-on-a-laptop-at-a-desk-AiGYxUwJQog'),
  invoiceWorkspace: unsplash('photo-1735825764457-ffdf0b5aa5dd', 'A person working at a laptop as part of an online invoicing and business workflow.', 'Online records', 'SumUp', 'a-person-sitting-at-a-desk-using-a-laptop-computer-ru18KXzFA4E'),

  paymentPhonePos: unsplash('photo-1705948353932-505cb52be4a5', 'A customer using a smartphone beside a point-of-sale payment terminal.', 'Phone and payment terminal', 'Vagaro', 'a-man-holding-a-smart-phone-next-to-a-computer-monitor-PRyjEbXjHcg'),
  paymentCardPhone: unsplash('photo-1726137570000-70ae29f0ba01', 'A hand holding a payment card beside a mobile phone for a contactless transaction.', 'Card and mobile payment', 'SumUp', 'a-hand-holding-a-credit-card-next-to-a-cell-phone-PP78vZxCWI0'),
  contactlessPhone: unsplash('photo-1742836531239-1fe146bf7e3f', 'A smartphone being used for a contactless payment with a card reader.', 'Contactless payment', 'SumUp', 'a-phone-is-used-for-contactless-payment-JSk0OT2Klac'),
  mobilePayment: unsplash('photo-1726056652605-c4cf751ec0df', 'A person holding a smartphone during a mobile payment transaction.', 'Mobile transaction', 'SumUp', 'a-person-holding-a-cell-phone-in-their-hand-YY3vVdjyx14'),
  checkoutPayment: unsplash('photo-1556740738-b6a63e27c4df', 'A customer paying by card at a retail checkout counter.', 'Card payment at checkout', 'Blake Wisz', 'woman-paying-at-salon-checkout-counter-tE6th1h6Bfk'),
  cardTerminal: unsplash('photo-1791220153582-16873473d29b', 'A credit card positioned over a payment terminal with a digital display.', 'Payment terminal', 'Unsplash contributor', 'payment-terminal-with-credit-card-3Phmpk7hiM4'),

  cargoShip: unsplash('photo-1774929103406-59c8882a9954', 'Cargo ships and shipping containers at a commercial port.', 'Sea freight', 'PortCalls Asia', 'cargo-ships-and-shipping-containers-at-a-port-LMzUSxK24bg'),
  portCranes: unsplash('photo-1759216373394-91146ca977c7', 'A busy port with cranes and stacked cargo containers.', 'Port operations', 'Haris Illahi', 'busy-shipping-port-with-cranes-and-cargo-containers-ip0yX8W1veE'),
  forkliftPallets: unsplash('photo-1779517226273-bcf843b759b9', 'A forklift loading pallets of goods into a truck.', 'Cargo handling', 'Bernd Dittrich', 'forklift-loading-pallets-of-goods-into-a-truck-f0qt5HS40E4'),
  cargoForklift: unsplash('photo-1759826350352-c5b0b77729bd', 'A forklift moving shipping containers at a logistics port.', 'Container handling', 'Solømen', 'forklift-moving-shipping-containers-at-a-port-EoS4ZFRJCJ4'),
  containerVessel: unsplash('photo-1784913106600-d75631bd2b6b', 'A large container ship docked at a busy port.', 'Container vessel', 'Julia Taubitz', 'a-large-container-ship-docked-at-a-busy-port-zKc_q0C8wGc'),
  tealForklift: unsplash('photo-1776441325715-9f99c06ca417', 'A teal forklift parked in front of shipping containers.', 'Forklift and containers', 'Erica Nicole', 'a-teal-forklift-parked-in-front-of-shipping-containers-ndruV8kSOfQ'),
  warehouseStock: unsplash('photo-1573205485246-ee99bb898ff6', 'A warehouse with goods arranged on industrial shelving.', 'Warehouse inventory', 'Reproductive Health Supplies Coalition', 'selective-focus-photography-of-brown-boxes-on-gray-shelf-2RraPpR-6Tc'),
  logisticsPlanning: unsplash('photo-1566576912321-d58ddd7a6088', 'A logistics and transport setting with freight vehicles and distribution activity.', 'Freight distribution', 'Unsplash contributor', 'logistics-distribution-freight-transport'),

  classroomGhana: unsplash('photo-1509062522246-3755977927d7', 'A teacher working with students in a classroom in Accra, Ghana.', 'Learning in a classroom', 'David Geneugelijk', 'a-teacher-instructs-students-in-a-classroom-CXa6E3krENE'),
  lectureHall: unsplash('photo-1758270704384-9df36d94a29d', 'Students listening to a lecturer in a university classroom.', 'Tax education session', 'Vitaly Gariev', 'students-listening-attentively-in-a-lecture-hall-YQ1XVkArUck'),
  studentSupport: unsplash('photo-1653276055789-26fdc328680f', 'A teacher helping a student work through a book and learning materials.', 'One-to-one learning', 'shraga kopstein', 'a-woman-is-holding-a-pencil-and-looking-at-a-book-iaJ6xi44LTU'),
  professorLecture: unsplash('photo-1758270704587-43339a801396', 'A professor lecturing to students in a university lecture hall.', 'Public learning', 'Vitaly Gariev', 'professor-lecturing-to-students-in-a-lecture-hall-LscaHTQsmIY'),

  legalGavel: unsplash('photo-1767972463877-b64ba4283cd0', 'A judge gavel resting beside a law book on a dark surface.', 'Legal authority', 'Sasun Bughdaryan', 'wooden-gavel-resting-on-a-dark-surface-next-to-book-FaTLrG5-ViE'),
  legalWoodGavel: unsplash('photo-1555374018-13a8994ab246', 'A wooden judge gavel on a grey surface, illustrating legal process and justice.', 'Legal process', 'Wesley Tingey', 'brown-mallet-on-gray-wooden-surface-9z9fxr_7Z-k'),
  courthouse: unsplash('photo-1790913703141-3b034dbb35e8', 'A courthouse facade with columns, representing the formal justice system.', 'Courthouse', 'Sulthanul Arif L', 'supreme-court-building-in-washington-FOo_vxuJojA'),
  caseDocuments: unsplash('photo-1775163024488-e88e4a71179f', 'Professionals reviewing legal and business documents together at a table.', 'Legal documents', 'Olena Kholina', 'two-people-reviewing-documents-at-a-table-MhqUBTxQ3Hw'),

  analyticsLaptop: unsplash('photo-1758876202877-30b2c505ad9d', 'Colleagues reviewing data and analytics on a laptop in an office.', 'Data analysis', 'Vitaly Gariev', 'two-people-looking-at-data-on-a-laptop-screen-t3RACFVYRlk'),
  reportDesk: unsplash('photo-1779729686198-117c1307894d', 'A calculator, financial papers and eyeglasses arranged for analysis and reporting.', 'Financial analysis', 'Berke Citak', 'a-desk-with-a-calculator-papers-eyeglasses-and-office-supplies-QV5VoI18Ld8'),
  dashboardWorkspace: unsplash('photo-1758876202877-30b2c505ad9d', 'A laptop-based analytical review of digital data and business results.', 'Digital reporting', 'Vitaly Gariev', 'two-people-looking-at-data-on-a-laptop-screen-t3RACFVYRlk'),
  leadershipMeeting: unsplash('photo-1758518727343-e578b7795ad5', 'A team reviewing governance reports, policy priorities and institutional plans in a meeting room.', 'Leadership and planning', 'Vitaly Gariev', 'three-business-people-in-suits-discussing-documents-yR2kWLLtcmg'),
  strategyMeeting: unsplash('photo-1758518727343-e578b7795ad5', 'Colleagues planning and reviewing an institutional strategy together.', 'Institutional strategy', 'Vitaly Gariev', 'three-business-people-in-suits-discussing-documents-yR2kWLLtcmg'),
  publicOffice: unsplash('photo-1758762641372-e3b52bf061d4', 'A team working in a modern office, illustrating public-service administration.', 'Public administration', 'tommao wang', 'people-working-at-computers-in-a-modern-office-Ds5FesTkKhk'),
};

const makeGallery = (id, title, eyebrow, images) => ({
  id,
  title,
  eyebrow,
  images,
  main: images[0],
});

function familyForPath(path = '/') {
  if (path === '/services/pay') return 'payments';
  if (path.startsWith('/customs')) return 'customs';
  if (path.startsWith('/services/tin') || /\/(group-tin|tax-agent-registration|nin-as-tin|instant-tin|track-application|non-resident-digital-service-providers|search-tin)$/.test(path)) return 'registration';
  if (path.startsWith('/services')) return 'returns';
  if (path.startsWith('/taxes')) return 'taxes';
  if (path.startsWith('/digital') || path === '/verify-official-site') return 'digital';
  if (path.startsWith('/legal') || path.startsWith('/legal-policy') || path === '/whistleblowing') return 'legal';
  if (path.startsWith('/research-publications')) return 'research';
  if (path.startsWith('/learn') || path === '/media' || path === '/tenders' || path === '/careers' || path.startsWith('/opportunities')) return 'learning';
  if (path.startsWith('/about') || path === '/contact') return 'institution';
  return 'institution';
}

const familyLabels = {
  payments: 'PAYMENTS · DIGITAL CHECKOUT · REFERENCES',
  registration: 'TIN · REGISTRATION · TAXPAYER RECORDS',
  returns: 'FILING · DOCUMENTS · TAXPAYER SUPPORT',
  taxes: 'DOMESTIC TAXES · RECORDS · COMPLIANCE',
  customs: 'CUSTOMS · INTERNATIONAL TRADE · LOGISTICS',
  digital: 'DIGITAL CHANNELS · ONLINE SERVICES · SUPPORT',
  learning: 'EDUCATION · GUIDES · PUBLIC INFORMATION',
  legal: 'LEGAL · POLICY · GOVERNANCE',
  research: 'RESEARCH · PERFORMANCE · PUBLICATIONS',
  institution: 'INSTITUTION · PUBLIC SERVICE · LEADERSHIP',
};

const photoPools = {
  payments: [photos.paymentPhonePos, photos.paymentCardPhone, photos.contactlessPhone, photos.mobilePayment, photos.checkoutPayment, photos.cardTerminal],
  registration: [photos.taxForms, photos.registrationTeam, photos.documentReview, photos.officeTeam, photos.womanLaptop, photos.financeDesk, photos.invoiceWorkspace, photos.supportAgent, photos.dataCollaboration],
  returns: [photos.taxForms, photos.financeDesk, photos.returnReview, photos.documentReview, photos.registrationTeam, photos.analyticsLaptop, photos.invoiceWorkspace, photos.officeTeam, photos.womanLaptop],
  taxes: [photos.financeDesk, photos.taxForms, photos.returnReview, photos.documentReview, photos.registrationTeam, photos.analyticsLaptop, photos.invoiceWorkspace, photos.officeTeam, photos.leadershipMeeting],
  customs: [photos.cargoShip, photos.portCranes, photos.forkliftPallets, photos.cargoForklift, photos.containerVessel, photos.tealForklift, photos.warehouseStock],
  digital: [photos.officeTeam, photos.dataCollaboration, photos.womanLaptop, photos.invoiceWorkspace, photos.supportAgent, photos.paymentPhonePos, photos.contactlessPhone, photos.financeDesk, photos.leadershipMeeting],
  learning: [photos.classroomGhana, photos.lectureHall, photos.studentSupport, photos.professorLecture, photos.documentReview, photos.registrationTeam, photos.womanLaptop, photos.leadershipMeeting, photos.officeTeam],
  legal: [photos.legalGavel, photos.legalWoodGavel, photos.courthouse, photos.documentReview, photos.taxForms, photos.leadershipMeeting, photos.financeDesk, photos.registrationTeam],
  research: [photos.analyticsLaptop, photos.reportDesk, photos.returnReview, photos.leadershipMeeting, photos.officeTeam, photos.documentReview, photos.taxForms, photos.womanLaptop, photos.invoiceWorkspace],
  institution: [photos.officeTeam, photos.leadershipMeeting, photos.registrationTeam, photos.supportAgent, photos.classroomGhana, photos.dataCollaboration, photos.womanLaptop, photos.documentReview],
};

function combinations(items, size) {
  const output = [];
  const visit = (start, current) => {
    if (current.length === size) {
      output.push(current);
      return;
    }
    for (let index = start; index <= items.length - (size - current.length); index += 1) {
      visit(index + 1, [...current, items[index]]);
    }
  };
  visit(0, []);
  return output;
}

const galleriesByPath = new Map();
const familyCounts = new Map();
const usedGalleryKeys = new Set();

for (const page of contentPages) {
  const family = familyForPath(page.path);
  const pool = photoPools[family] || photoPools.institution;
  const variants = combinations(pool, 4);
  const ordinal = familyCounts.get(family) || 0;
  const startingIndex = ordinal % variants.length;
  let selected;

  // Shared imagery can appear in several subject pools. Track chosen combinations
  // globally so no two navigation pages receive the same four-photo set.
  for (let offset = 0; offset < variants.length; offset += 1) {
    const candidate = variants[(startingIndex + offset) % variants.length];
    const key = candidate.map((photo) => photo.id).sort().join('|');
    if (!usedGalleryKeys.has(key)) {
      selected = candidate;
      usedGalleryKeys.add(key);
      break;
    }
  }

  if (!selected) {
    throw new Error('No unique four-photo gallery remains for route: ' + page.path);
  }

  const rotation = ordinal % selected.length;
  const ordered = [...selected.slice(rotation), ...selected.slice(0, rotation)];
  galleriesByPath.set(page.path, makeGallery(page.path, page.title, familyLabels[family], ordered));
  familyCounts.set(family, ordinal + 1);
}

export const serviceVisualSets = {
  tin: galleriesByPath.get('/services/tin'),
  returns: galleriesByPath.get('/services/file'),
  payments: galleriesByPath.get('/services/pay'),
  customs: galleriesByPath.get('/customs'),
};

export const visualStories = [
  { ...photos.registrationTeam, id: 'mobile-office', eyebrow: 'PUBLIC SERVICE · COMMUNITY SUPPORT', title: 'Make complex service journeys easier to understand.', description: 'A guided information experience can help people find requirements, documents and the correct official channel.', ctaLabel: 'Explore taxpayer services', ctaPath: '/services' ,position: 'center 46%' },
  { ...photos.classroomGhana, id: 'tax-education', eyebrow: 'TAXPAYER EDUCATION', title: 'Confidence begins with clear guidance.', description: 'Plain-language information helps people and businesses understand where to find authoritative requirements.', ctaLabel: 'Explore tax education', ctaPath: '/learn', position: 'center 43%' },
  { ...photos.cargoShip, id: 'customs', eyebrow: 'CUSTOMS · TRADE FACILITATION', title: 'Keep the import and export journey clear.', description: 'Trade guidance connects documentation, regulatory steps and the official systems that process goods.', ctaLabel: 'Explore customs', ctaPath: '/customs', position: 'center 51%' },
  { ...photos.paymentPhonePos, id: 'digital-payments', eyebrow: 'PAYMENTS · OFFICIAL CHANNELS', title: 'Understand each payment step before you continue.', description: 'Find the right official payment route, then verify your reference and retain the receipt.', ctaLabel: 'Explore payment guidance', ctaPath: '/services/pay', position: 'center 42%' },
  { ...photos.leadershipMeeting, id: 'institutional-information', eyebrow: 'INSTITUTIONAL INFORMATION', title: 'Understand the institution and its services.', description: 'Clear institutional information helps users locate the right source, service and support route.', ctaLabel: 'About the institution', ctaPath: '/about', position: 'center 42%' },
  { ...photos.forkliftPallets, id: 'regional-cargo', eyebrow: 'IMPORT · EXPORT · LOGISTICS', title: 'Trade connects businesses to regional markets.', description: 'Freight, warehouse and port operations form part of the wider import and export journey.', ctaLabel: 'Explore import and export', ctaPath: '/customs/import', position: 'center 50%' },
  { ...photos.legalGavel, id: 'legal-policy', eyebrow: 'LEGAL · POLICY · PUBLIC INFORMATION', title: 'Make policy and legal information easier to navigate.', description: 'Find the relevant legal topic and verify the authoritative publication before relying on it.', ctaLabel: 'Explore legal information', ctaPath: '/legal-policy', position: 'center 50%' },
  { ...photos.analyticsLaptop, id: 'research-publications', eyebrow: 'RESEARCH · PUBLICATIONS', title: 'Find the report behind the numbers.', description: 'Clear publication pathways help people identify the correct period, measure and source document.', ctaLabel: 'Explore publications', ctaPath: '/research-publications', position: 'center 45%' },
];

export function getTopicVisualSet(path = '/', title) {
  const pageSet = galleriesByPath.get(path);
  if (pageSet) {
    return title ? { ...pageSet, title } : pageSet;
  }

  const family = familyForPath(path);
  const pool = photoPools[family] || photoPools.institution;
  const index = Math.abs([...path].reduce((value, character) => (value * 31 + character.charCodeAt(0)) | 0, 0));
  const variants = combinations(pool, 4);
  const selected = variants[index % variants.length];
  const rotation = index % selected.length;
  const ordered = [...selected.slice(rotation), ...selected.slice(0, rotation)];
  return makeGallery(path, title || 'Service information', familyLabels[family], ordered);
}

export function getTopicVisual(path = '/') {
  return getTopicVisualSet(path).main;
}
