import { ArrowUpRight, ExternalLink } from 'lucide-react';

const systems = [
  {
    title: 'URA web portal',
    category: 'Registration · Filing · Payments',
    description: 'The official starting point for taxpayer account services and online transactions.',
    url: 'https://ura.go.ug/',
    label: 'Open URA portal',
  },
  {
    title: 'EFRIS',
    category: 'E-invoicing · E-receipts',
    description: 'Official guidance on registration, fiscal documents, validation and supported EFRIS options.',
    url: 'https://ura.go.ug/en/efris/',
    label: 'Open EFRIS guidance',
  },
  {
    title: 'ASYCUDA World',
    category: 'Customs declarations',
    description: 'URA information about the customs system used for import and export processing.',
    url: 'https://ura.go.ug/en/sycuda/',
    label: 'Open customs system guidance',
  },
  {
    title: 'Uganda Electronic Single Window',
    category: 'Cross-agency trade documentation',
    description: 'Official overview of the single point for trade and transport regulatory information.',
    url: 'https://ura.go.ug/en/uesw/',
    label: 'Open UESW guidance',
  },
  {
    title: 'TouchPoint',
    category: 'Feedback · Customer support',
    description: 'URA customer-relationship and feedback channel referenced by its official contact guidance.',
    url: 'https://touchpoint.ura.go.ug/',
    label: 'Open TouchPoint',
  },
  {
    title: 'Digital Tax Stamps',
    category: 'Excise goods · Product traceability',
    description: 'URA’s Digital Tracking Solution information for manufacturers and importers of gazetted products.',
    url: 'https://ura.go.ug/en/domestic-taxes/dts-digital-tax-stamps/',
    label: 'Open DTS guidance',
  },
  {
    title: 'Client Service Charter',
    category: 'Service standards · Accountability',
    description: 'The published FY 2025/26–2029/30 charter describing service commitments and feedback channels.',
    url: 'https://ura.go.ug/en/download/client-service-charter/',
    label: 'Read the charter',
  },
];

export default function OfficialSystemsDirectory({ filter = 'all' }) {
  const visible = systems.filter((system) => {
    if (filter === 'customs') return ['ASYCUDA World', 'Uganda Electronic Single Window', 'URA web portal'].includes(system.title);
    if (filter === 'digital') return ['URA web portal', 'EFRIS', 'TouchPoint', 'Digital Tax Stamps'].includes(system.title);
    if (filter === 'support') return ['TouchPoint', 'Client Service Charter', 'URA web portal'].includes(system.title);
    return true;
  });

  return (
    <section className="official-systems" aria-labelledby="official-systems-title">
      <div className="official-systems-heading">
        <div><span className="eyebrow">EXISTING OFFICIAL CHANNELS</span><h2 id="official-systems-title">Use the right URA system for the task.</h2></div>
        <p>This concept brings guidance and navigation together. It does not replace or log into URA systems.</p>
      </div>
      <div className="official-systems-grid">
        {visible.map((system) => (
          <article className="official-system-card" key={system.title}>
            <span>{system.category}</span><h3>{system.title}</h3><p>{system.description}</p>
            <a href={system.url} target="_blank" rel="noopener noreferrer">{system.label}<ArrowUpRight size={15} aria-hidden="true" /></a>
          </article>
        ))}
      </div>
      <p className="official-systems-note"><ExternalLink size={14} aria-hidden="true" /> You are leaving this independent concept. Check the domain before entering taxpayer details.</p>
    </section>
  );
}
