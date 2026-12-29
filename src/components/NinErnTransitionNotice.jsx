import { ArrowUpRight, IdCard } from 'lucide-react';

export default function NinErnTransitionNotice({ compact = false }) {
  return (
    <aside className={'nin-ern-notice' + (compact ? ' is-compact' : '')} aria-labelledby="nin-ern-title">
      <span className="nin-ern-icon"><IdCard size={22} aria-hidden="true" /></span>
      <div className="nin-ern-copy">
        <span className="eyebrow">IMPORTANT TAXPAYER IDENTIFICATION UPDATE</span>
        <h2 id="nin-ern-title">NIN / BRN / ERN transition: check your registration details.</h2>
        <p>URA’s current transition guidance moves individual taxpayer identification to NIN. URA notices use BRN and ERN terminology for non-individual registration and login at different stages. Confirm the exact entity identifier and login route applicable to you through URA before your next transaction.</p>
        <a href="https://ura.go.ug/en/nin-is-tin/" target="_blank" rel="noopener noreferrer">Read URA's NIN-as-TIN guidance <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </aside>
  );
}
