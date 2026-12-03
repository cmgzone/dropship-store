import { SITE } from '@/lib/site';

export const metadata = {
  title: 'Privacy policy',
  description:
    'What Threadline collects at checkout, how long we keep it, and how to ask us to delete it.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <div className="wrap">
      <article className="prose">
        <h1>Privacy policy</h1>
        <p>
          We collect the minimum needed to take payment and deliver a parcel. We do not sell data, we
          do not run advertising trackers on this site, and we do not keep card details because we
          never ask for them.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>Your name, phone number and email address, so we can reach you about the order.</li>
          <li>Your delivery address — only when you choose delivery rather than pickup.</li>
          <li>The items, sizes and colours you ordered, and the totals we charged.</li>
          <li>Your cart, stored in your own browser so it survives a refresh.</li>
        </ul>

        <h2>What we do not collect</h2>
        <ul>
          <li>Card numbers, CVVs or bank passwords. Payment is a manual bank transfer.</li>
          <li>Precise location data or device fingerprints.</li>
          <li>Third-party advertising profiles.</li>
        </ul>

        <h2>Who sees it</h2>
        <p>
          Our small team, and the rider or courier carrying your parcel (name, phone and address
          only). We share nothing else with anyone unless the law requires it.
        </p>

        <h2>How long we keep it</h2>
        <p>
          Order records are kept for as long as we need them for accounting and warranty. Ask us and
          we will delete everything that is not legally required, usually within 30 days.
        </p>

        <h2>Your choices</h2>
        <ul>
          <li>Ask for a copy of what we hold about you.</li>
          <li>Ask us to correct a wrong address or phone number.</li>
          <li>Ask us to delete your data once any order is closed.</li>
          <li>Clear your cart yourself by removing items or clearing browser storage.</li>
        </ul>

        <h2>Contact</h2>
        <p>
          Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with the subject
          &quot;privacy&quot;. We respond within one working day.
        </p>

        <p className="small muted">This policy is written in plain English on purpose.</p>
      </article>
    </div>
  );
}
