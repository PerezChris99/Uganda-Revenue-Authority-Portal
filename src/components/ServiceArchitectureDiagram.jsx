import { ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react';

const channels = [
  { title: 'URA eTax / taxpayer portal', detail: 'TIN, registration, returns and payments' },
  { title: 'EFRIS', detail: 'Fiscal invoices, receipts and integration options' },
  { title: 'ASYCUDA World', detail: 'Customs declarations and cargo processes' },
  { title: 'Uganda Electronic Single Window', detail: 'Cross-agency permits and trade documents' },
  { title: 'Digital Tax Stamps', detail: 'Product marking and excise traceability' },
  { title: 'TouchPoint / support', detail: 'Feedback, complaints and service recovery' },
];

export default function ServiceArchitectureDiagram({ compact = false }) {
  return (
    <section className={'service-architecture' + (compact ? ' is-compact' : '')} aria-labelledby="service-architecture-title">
      <div className="service-architecture-heading">
        <span className="eyebrow">PROPOSED TARGET ARCHITECTURE</span>
        <h2 id="service-architecture-title">One guided experience. Existing systems remain authoritative.</h2>
        <p>The concept becomes an experience and orchestration layer around existing URA platforms—not another taxpayer database, payment rail or competing portal.</p>
      </div>
      <div className="architecture-flow">
        <div className="architecture-layer architecture-audience">
          <div className="architecture-layer-title"><span>01</span><strong>People and businesses</strong></div>
          <div className="architecture-chip-row">
            <span>Individuals</span><span>Businesses</span><span>Employers</span><span>Tax agents</span><span>Importers and exporters</span>
          </div>
        </div>
        <div className="architecture-connector"><ArrowDown size={18} aria-hidden="true" /><span>Mobile · Desktop · Assisted service</span></div>
        <div className="architecture-layer architecture-experience">
          <div className="architecture-layer-title"><span>02</span><strong>Guided service experience layer</strong></div>
          <div className="architecture-module-grid">
            <span>Task and eligibility guidance</span>
            <span>Forms and document checklists</span>
            <span>Service standards and next steps</span>
            <span>Application references and status links</span>
            <span>Accessible EN / LG / SW content</span>
            <span>Support, complaints and feedback routing</span>
          </div>
          <small>Proposed front-end layer · No taxpayer account data stored in this prototype</small>
        </div>
        <div className="architecture-connector"><ArrowDown size={18} aria-hidden="true" /><span>Approved APIs · identity federation · consent · audit logs</span></div>
        <div className="architecture-layer architecture-gateway">
          <div className="architecture-layer-title"><span>03</span><strong>Government-approved integration gateway</strong></div>
          <p>Proposed use of approved NITA-U / UGHub integration services, subject to URA and government architecture, security, data-protection and procurement approval.</p>
          <div className="architecture-gateway-controls">
            <span><ShieldCheck size={15} aria-hidden="true" /> Least-privilege access</span>
            <span><ShieldCheck size={15} aria-hidden="true" /> Consent and purpose limits</span>
            <span><ShieldCheck size={15} aria-hidden="true" /> Audit and observability</span>
          </div>
        </div>
        <div className="architecture-connector"><ArrowDown size={18} aria-hidden="true" /><span>Only approved data contracts and service calls</span></div>
        <div className="architecture-layer architecture-systems">
          <div className="architecture-layer-title"><span>04</span><strong>Authoritative systems remain in place</strong></div>
          <div className="architecture-system-grid">
            {channels.map((channel) => (
              <article key={channel.title}><strong>{channel.title}</strong><small>{channel.detail}</small></article>
            ))}
          </div>
        </div>
        <div className="architecture-connector"><ArrowDown size={18} aria-hidden="true" /><span>Authoritative response · status · reference · service evidence</span></div>
        <div className="architecture-outcomes">
          <strong>05 · Clearer outcomes for the public</strong>
          <span>Right service</span><ArrowRight size={15} aria-hidden="true" />
          <span>Fewer avoidable errors</span><ArrowRight size={15} aria-hidden="true" />
          <span>Traceable follow-up</span><ArrowRight size={15} aria-hidden="true" />
          <span>Measured service quality</span>
        </div>
      </div>
      <p className="architecture-disclaimer">This is a proposed integration pattern, not a description of a current live connection. All integrations require system-owner approval, documented APIs, security assessment, data-protection review, procurement and acceptance testing. If an API is not available or not approved, the experience must link to the existing official system instead.</p>
    </section>
  );
}
