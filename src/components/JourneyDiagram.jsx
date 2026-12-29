import { ArrowRight } from 'lucide-react';

export default function JourneyDiagram({ title, items = [], note = 'This diagram organises the page checklist. It is not an official approval or processing workflow.' }) {
  const nodes = items.filter(Boolean).slice(0, 5);
  if (!nodes.length) return null;

  return (
    <section className="journey-diagram" aria-label={title || 'Service checkpoints'}>
      <div className="journey-diagram-heading">
        <span className="eyebrow">SERVICE PATHWAY</span>
        <h2>{title || 'Key checkpoints'}</h2>
      </div>
      <ol className="journey-diagram-flow">
        {nodes.map((item, index) => (
          <li className="journey-diagram-node" key={String(index) + '-' + item.slice(0, 28)}>
            <span className="journey-node-index">{String(index + 1).padStart(2, '0')}</span>
            <p>{item}</p>
            {index < nodes.length - 1 && <ArrowRight className="journey-node-arrow" size={18} aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <p className="journey-diagram-note">{note}</p>
    </section>
  );
}
