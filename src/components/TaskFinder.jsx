import { useState } from 'react';
import { ArrowUpRight, BriefcaseBusiness, Building2, UserRound, Truck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const audiences = [
  {
    id: 'individual',
    label: 'Individual',
    icon: UserRound,
    summary: 'Personal tax registration, identity updates and returns.',
    tasks: [
      { label: 'Understand the NIN as TIN transition', path: '/services/nin-as-tin' },
      { label: 'Find the right registration route', path: '/services/tin' },
      { label: 'Prepare to file a return', path: '/services/file' },
      { label: 'Understand tax payments', path: '/services/pay' },
    ],
  },
  {
    id: 'business',
    label: 'Business owner',
    icon: Building2,
    summary: 'Business registration, VAT, EFRIS and compliance.',
    tasks: [
      { label: 'Register or update business tax details', path: '/services/tin/non-individual' },
      { label: 'Register an entity and directors together', path: '/services/group-tin' },
      { label: 'Choose an EFRIS option', path: '/digital/efris' },
      { label: 'Understand VAT obligations', path: '/taxes/vat' },
      { label: 'Prepare business returns', path: '/services/file' },
    ],
  },
  {
    id: 'employer',
    label: 'Employer',
    icon: Users,
    summary: 'Payroll, PAYE, withholding and employer filing.',
    tasks: [
      { label: 'Understand PAYE', path: '/taxes/paye' },
      { label: 'Review tax registration obligations', path: '/services/registration' },
      { label: 'Prepare a return', path: '/services/file' },
      { label: 'Review service and support channels', path: '/services/charter' },
    ],
  },
  {
    id: 'trader',
    label: 'Importer / exporter',
    icon: Truck,
    summary: 'Customs, cargo, documentation and cross-border trade.',
    tasks: [
      { label: 'Plan an import consignment', path: '/customs/import' },
      { label: 'Prepare an export movement', path: '/customs/export' },
      { label: 'Understand the Uganda Electronic Single Window', path: '/customs/uesw' },
      { label: 'Review customs valuation', path: '/customs/valuation' },
    ],
  },
  {
    id: 'agent',
    label: 'Tax agent',
    icon: BriefcaseBusiness,
    summary: 'Representation, filing support and client service standards.',
    tasks: [
      { label: 'Register as a tax agent', path: '/services/tax-agent-registration' },
      { label: 'Understand agent responsibilities', path: '/services/agents' },
      { label: 'Review objections and appeals', path: '/services/objections' },
      { label: 'Review EFRIS support options', path: '/digital/efris' },
      { label: 'Open the Client Service Charter', path: '/services/charter' },
    ],
  },
];

export default function TaskFinder() {
  const [audience, setAudience] = useState('individual');
  const selected = audiences.find((item) => item.id === audience) || audiences[0];
  const Icon = selected.icon;

  return (
    <section className="task-finder" aria-labelledby="task-finder-title">
      <div className="task-finder-intro">
        <span className="civic-eyebrow">START WITH YOUR SITUATION</span>
        <h2 id="task-finder-title">Find the right service without learning the site first.</h2>
        <p>Choose the role closest to yours. The links lead to relevant guidance and then to an official URA channel for real transactions.</p>
        <div className="task-finder-tabs" role="group" aria-label="Choose a taxpayer or trader type">
          {audiences.map((item) => {
            const TabIcon = item.icon;
            return (
              <button key={item.id} type="button" className={audience === item.id ? 'is-active' : ''} aria-pressed={audience === item.id} onClick={() => setAudience(item.id)}>
                <TabIcon size={16} aria-hidden="true" /><span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="task-finder-results" aria-live="polite">
        <div className="task-finder-selected">
          <span className="task-finder-selected-icon"><Icon size={22} aria-hidden="true" /></span>
          <div><small>RECOMMENDED STARTING POINTS</small><h3>{selected.label}</h3><p>{selected.summary}</p></div>
        </div>
        <ol>
          {selected.tasks.map((task, index) => (
            <li key={task.path}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <Link to={task.path}>{task.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
