import type { Metadata } from 'next';
import PageHero from '../_components/sections/PageHero';
import ServiceCards from '../_components/sections/ServiceCards';
import EngagementSteps from '../_components/sections/EngagementSteps';
import CtaBand from '../_components/sections/CtaBand';
import SectionHeader from '../_components/ui/SectionHeader';
import OfferCards from '../_components/sections/OfferCards';
import { pageMetadata } from '../_lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'OpenShift, Platform and DevSecOps Consulting',
  description: 'Four specialist services: OpenShift architecture, platform engineering, DevSecOps and enterprise architecture, led directly by a Principal Architect.',
  path: '/services/',
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Four areas of specialist consulting."
        lead="OpenShift, platform engineering, DevSecOps and the architecture that connects them. Each service has a clear scope and a defined output."
        crumbs={[{ name: 'Services', path: '/services/' }]}
      />
      <section className="section bg-paper" aria-labelledby="areas-title">
        <h2 id="areas-title" className="sr-only">Service areas</h2>
        <div className="container-x"><ServiceCards /></div>
      </section>
      <section className="section bg-paper pt-0 lg:pt-0" aria-labelledby="fixed-title">
        <div className="container-x">
          <h2 id="fixed-title" className="t-h2 text-text">Fixed-scope places to start</h2>
          <div className="mt-10"><OfferCards /></div>
        </div>
      </section>
      <section className="section bg-white" aria-labelledby="how-title">
        <div className="container-x">
          <SectionHeader id="how-title" eyebrow="How engagements work" title="Assess, design, then build and hand over." intro="Your team owns the platform at the end." />
          <div className="mt-12"><EngagementSteps /></div>
        </div>
      </section>
      <CtaBand heading="Not sure which service fits? Let’s talk it through." />
    </>
  );
}
