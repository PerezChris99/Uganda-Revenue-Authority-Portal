import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, IdCard, Users, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const routes = {
  individualNin: {
    label: 'Individual with NIN',
    title: 'Use the instant individual TIN route',
    summary: 'URA describes Instant TIN as an online route for individuals who have a NIN issued by NIRA. Its guidance says the number is generated after submission; the actual service remains on URA’s portal.',
    path: '/services/instant-tin',
    officialUrl: 'https://ura.go.ug/en/domestic-taxes/tin-application/instant-tin-application/',
    source: 'URA · Instant TIN application',
    steps: ['Have your NIN and a working mobile number ready.', 'Open the official URA portal and select Instant TIN.', 'Complete the official form and keep the acknowledgement.'],
  },
  individualOther: {
    label: 'Individual without NIN / non-citizen',
    title: 'Check the alternative individual registration route',
    summary: 'The Instant TIN route is for individuals with a NIN. People without a NIN and non-citizens should confirm the alternative identity requirements published by URA before starting.',
    path: '/services/tin/individual',
    officialUrl: 'https://ura.go.ug/en/domestic-taxes/tin-application/',
    source: 'URA · Get a TIN and registration requirements',
    steps: ['Check the category and identity documents that apply to your situation.', 'Do not assume the NIN-only instant route applies to you.', 'Use the official registration route or ask URA for assistance.'],
  },
  entity: {
    label: 'Company / entity',
    title: 'Use the non-individual registration route',
    summary: 'Companies, trusts and partnerships use the non-individual registration process. Confirm the current URSB identifier and supporting documents required for the entity.',
    path: '/services/tin/non-individual',
    officialUrl: 'https://ura.go.ug/en/domestic-taxes/tin-application/',
    source: 'URA · Non-individual TIN registration',
    steps: ['Confirm the legal form and registration record of the entity.', 'Prepare the certificate and responsible-person details required by URA.', 'Submit through the official portal and retain the application reference.'],
  },
  group: {
    label: 'Entity and directors need registration',
    title: 'Check whether Group TIN registration applies',
    summary: 'URA describes a group process for an entity whose directors do not yet have TINs. One online process and template can be used for the entity and directors, subject to URA verification and approval.',
    path: '/services/group-tin',
    officialUrl: 'https://ura.go.ug/en/domestic-taxes/tin-application/group-tin-registration/',
    source: 'URA · Group TIN Registration',
    steps: ['Confirm that the entity and directors meet the group-registration conditions.', 'Download and complete the current URA template.', 'Submit through URA and retain the acknowledgement for follow-up.'],
  },
  update: {
    label: 'Update existing registration',
    title: 'Use the registration-amendment route',
    summary: 'If you already have an account, check whether the change can be made through online amendment or requires manual assistance. URA’s current identity transition also requires taxpayers to validate registration details.',
    path: '/services/tin',
    officialUrl: 'https://ura.go.ug/en/mandatory-update-of-taxpayers-registration-details-in-ura/',
    source: 'URA · Mandatory update of registration details',
    steps: ['Identify the registration detail that needs correction.', 'Use the self-service route if you can access the registered account.', 'Contact or visit URA if you cannot access the registered email or account.'],
  },
};

export default function TinRouteSelector({ initialSelection = 'individualNin' }) {
  const [selection, setSelection] = useState(initialSelection);
  const route = routes[selection] || routes.individualNin;

  return (
    <section className="tin-route-selector" aria-labelledby="tin-route-title">
      <div className="tin-route-intro">
        <span className="eyebrow">TIN APPLICATION ROUTE FINDER</span>
        <h2 id="tin-route-title">Choose the route that matches the applicant.</h2>
        <p>This selector asks only about the type of application. Never enter a NIN, BRN, ERN, TIN or other personal identifier here.</p>
        <label htmlFor="tin-route-choice">Which situation applies?</label>
        <select id="tin-route-choice" value={selection} onChange={(event) => setSelection(event.target.value)}>
          {Object.entries(routes).map(([key, value]) => <option key={key} value={key}>{value.label}</option>)}
        </select>
      </div>
      <div className="tin-route-result" aria-live="polite">
        <div className="tin-route-result-heading">
          <span className="tin-route-result-icon"><IdCard size={21} aria-hidden="true" /></span>
          <div><small>RECOMMENDED ROUTE</small><h3>{route.title}</h3></div>
        </div>
        <p>{route.summary}</p>
        <ol>{route.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}</ol>
        <div className="tin-route-actions">
          <Link to={route.path}>Read the route guide <CheckCircle2 size={15} aria-hidden="true" /></Link>
          <a href={route.officialUrl} target="_blank" rel="noopener noreferrer">Open official URA source <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <small className="tin-route-source">Source: {route.source}. Confirm current documents and status with URA.</small>
      </div>
    </section>
  );
}
