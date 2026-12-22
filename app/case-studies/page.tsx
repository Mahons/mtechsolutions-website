import type { Metadata } from 'next';
import PageHero from '../_components/sections/PageHero';
import CaseStudyCard from '../_components/sections/CaseStudyCard';
import CtaBand from '../_components/sections/CtaBand';
<<<<<<< HEAD
import Rich from '../_components/ui/Rich';
=======
>>>>>>> 57349a0bdba7cf6feeab1b47b0a3db4d7c4a93c5
import { CASE_STUDIES } from '../_lib/content';
import { pageMetadata } from '../_lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Platform and DevSecOps Case Studies',
  description: 'OpenShift, platform engineering, DevSecOps, API management and CI/CD work delivered in a security-critical public-sector environment.',
  path: '/case-studies/',
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Platform and architecture work in a security-critical environment."
<<<<<<< HEAD
        lead="These case studies describe work I led or delivered as an architect for a national policing service. They describe the problem, the approach and the capabilities delivered, and leave out internal system details, security configuration and operational information."
        crumbs={[{ name: 'Case Studies', path: '/case-studies/' }]}
      >
        <p className="t-small text-fg-subtle"><Rich text="[CONFIRM: approval from the client to publish these descriptions]" /></p>
      </PageHero>
=======
        lead="These case studies describe work I led or delivered as an architect for a large public sector organisation. They describe the problem, the approach and the capabilities delivered, and leave out internal system details, security configuration and operational information."
        crumbs={[{ name: 'Case Studies', path: '/case-studies/' }]}
      />
>>>>>>> 57349a0bdba7cf6feeab1b47b0a3db4d7c4a93c5

      <section className="section bg-paper" aria-labelledby="studies-title">
        <div className="container-x">
          <h2 id="studies-title" className="sr-only">All case studies</h2>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((c) => (
              <li key={c.slug}><CaseStudyCard study={c} headingLevel="h3" /></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand heading="Facing a similar platform problem? Let’s talk it through." />
    </>
  );
}
