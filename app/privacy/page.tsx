import type { Metadata } from 'next';
import PageHero from '../_components/sections/PageHero';
import Rich from '../_components/ui/Rich';
import { PROFILE } from '../_lib/content';
import { SITE } from '../_lib/site';
import { pageMetadata } from '../_lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy notice',
  description: 'How MTechSolutions (Mahon Technology Solutions Limited) uses personal data from this website: contact enquiries, bookings and analytics.',
  path: '/privacy/',
});

// Draft only. It describes what the site does today; it is not legal advice and needs review before launch.
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy notice" crumbs={[{ name: 'Privacy notice', path: '/privacy/' }]}>
        <p className="t-small text-fg-subtle">Last updated 22 December 2026.</p>
      </PageHero>
      <section className="section bg-white">
        <div className="container-x prose-mts max-w-[68ch]">
          <h2>Who we are</h2>
          <p><Rich text={`${SITE.legalName}, trading as ${SITE.name} (“MTechSolutions”, “I”), is registered in Ireland, ${PROFILE.companyNumber}, registered office ${PROFILE.registeredOffice}. I am the data controller for personal data collected through this website. Contact: `} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
          <h2>What I collect and why</h2>
          <ul>
            <li><strong>Enquiries.</strong> When you email me or use the contact form, I receive your name, email address, organisation (if given), message and how you heard about me (if given). I use them only to reply and to discuss possible work. Legal basis: steps taken at your request before a contract, and legitimate interest in responding to business enquiries. Contact form messages are sent through Formspark, a Belgian company that processes them on my behalf under a data processing agreement and stores them in the EU (Ireland and Germany). Some of its service providers are outside the EU, under the safeguards listed on <a href="https://www.formspark.io/legal/subprocessors/">Formspark’s subprocessors page</a>. Formspark also records the sender’s IP address, and an approximate location based on it, for up to 12 months to filter spam and keep the service secure. I delete form submissions after 12 months, and Formspark removes them fully 30 days later.</li>
            <li><strong>Bookings.</strong> Calls are booked through Calendly, which processes the details you enter under its own privacy policy. The booking calendar loads only when you choose to open it.</li>
            <li><strong>Analytics.</strong> If you accept analytics cookies, this site uses Google Analytics 4 to understand how many people visit, which pages they read, and whether they send an enquiry, open the booking calendar or click an email link. Google Analytics does not load, and sets no cookies, unless you choose “Accept analytics” in the cookie banner. Legal basis: your consent.</li>
            <li><strong>Hosting.</strong> This website is hosted on GitHub Pages. GitHub logs the IP address of every visitor for security purposes, whether or not they accept analytics cookies. Legal basis: legitimate interest in keeping the website secure.</li>
          </ul>
          <h2>Transfers outside the EU</h2>
          <p>GitHub, Google and Calendly may process personal data in the United States. Each is certified under the EU-U.S. Data Privacy Framework, which the European Commission recognises as giving adequate protection.</p>
          <h2>How long I keep it</h2>
          <p>Enquiry emails are kept for 12 months unless they lead to work, when normal business record rules apply.</p>
          <h2>Cookies and your choice</h2>
          <p>The first time you visit, a banner asks whether you accept analytics cookies. Accepting and rejecting are equally easy, and the site works the same either way. If you accept, Google Analytics sets its own cookies (named <code>_ga</code> and <code>_ga_…</code>), which last up to two years. Your choice itself is stored in your browser’s local storage, not in a cookie, and is asked again after 12 months.</p>
          <p>You can change your mind at any time with the “Cookie settings” link at the bottom of every page. If you withdraw consent, the analytics cookies are deleted and Google Analytics stops running.</p>
          <h2>Your rights</h2>
          <p>You can ask for a copy of your data, or ask me to correct or delete it, by emailing <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. You can also complain to the Data Protection Commission (dataprotection.ie).</p>
        </div>
      </section>
    </>
  );
}
