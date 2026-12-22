import type { Metadata } from 'next';
import PageHero from '../_components/sections/PageHero';
import CaseStudyCard from '../_components/sections/CaseStudyCard';
import CtaBand from '../_components/sections/CtaBand';
import { getCaseStudy, getProgrammeParts } from '../_lib/content';

const PROGRAMME = 'modern-engineering-programme';
import { pageMetadata } from '../_lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'OpenShift and Platform Engineering Case Studies',
  description: 'OpenShift, platform engineering, DevSecOps, API management and CI/CD work delivered in a security-critical public-sector environment.',
  path: '/case-studies/',
});

export default function CaseStudiesPage() {
  const programme = getCaseStudy(PROGRAMME)!;
  const parts = getProgrammeParts(PROGRAMME);
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Platform and architecture work in a security-critical environment."
        lead="These case studies describe work I led or delivered as an architect for a large public sector organisation. They describe the problem, the approach and the capabilities delivered, and leave out internal system details, security configuration and operational information."
        crumbs={[{ name: 'Case Studies', path: '/case-studies/' }]}
      />

      <section className="section bg-paper" aria-labelledby="studies-title">
        <div className="container-x">
          <p className="t-eyebrow text-brand-600">The programme</p>
          <h2 id="studies-title" className="t-h2 mt-4 max-w-[28ch] text-text">One engineering programme, delivered in parts.</h2>
          <p className="t-lead mt-5 max-w-3xl text-text-muted">
            I lead a modern engineering programme as architect and technical lead. The platform, security, delivery and API work below were all delivered as part of it.
          </p>
          <div className="mt-10">
            <CaseStudyCard study={programme} headingLevel="h3" />
          </div>
          <h3 className="t-eyebrow mt-14 text-text-subtle">Delivered as part of the programme</h3>
          <ul className="mt-5 grid gap-6 md:grid-cols-2">
            {parts.map((c) => (
              <li key={c.slug}><CaseStudyCard study={c} headingLevel="h3" /></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand heading="Facing a similar platform problem? Let’s talk it through." />
    </>
  );
}
