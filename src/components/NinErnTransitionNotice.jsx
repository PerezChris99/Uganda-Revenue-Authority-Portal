import { ArrowUpRight, IdCard } from 'lucide-react';

export default function NinErnTransitionNotice({ compact = false }) {
  return (
    <aside className={'nin-ern-notice' + (compact ? ' is-compact' : '')} aria-labelledby="nin-ern-title">
      <span className="nin-ern-icon"><IdCard size={22} aria-hidden="true" /></span>
      <div className="nin-ern-copy">
        <span className="eyebrow">IMPORTANT TAXPAYER IDENTIFICATION UPDATE</span>
        <h2 id="nin-ern-title">NIN / ERN transition: check your registration details.</h2>
        <p>URA's published implementation plan schedules full rollout of NIN for individual taxpayers and ERN for eligible non-individuals from January 2027. Confirm your current position and required action through URA before your next login or transaction.</p>
        <a href="https://ura.go.ug/en/nin-is-tin/" target="_blank" rel="noopener noreferrer">Read URA's NIN-as-TIN guidance <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </aside>
  );
}
