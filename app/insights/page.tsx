import type { Metadata } from 'next';
import PageHero from '../_components/sections/PageHero';
import ButtonLink from '../_components/ui/ButtonLink';
import { SITE } from '../_lib/site';
import { pageMetadata } from '../_lib/seo';

// Not linked from the navigation and kept out of the sitemap until at least three articles exist.
export const metadata: Metadata = pageMetadata({
  title: 'OpenShift and Platform Engineering Articles',
  description: 'Practical articles on OpenShift architecture, multi-cluster management, GitOps, developer platforms and software supply chain security.',
  path: '/insights/',
  noindex: true,
});

const ARTICLES: { slug: string; title: string; summary: string }[] = [];

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Notes on platform architecture, from practice."
        lead="Practical articles on OpenShift, platform engineering and software supply chain security, based on real delivery work rather than vendor messaging."
        crumbs={[{ name: 'Insights', path: '/insights/' }]}
      />
      <section className="section bg-white" aria-labelledby="articles-title">
        <div className="container-x">
          <h2 id="articles-title" className="sr-only">Articles</h2>
          {ARTICLES.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-[10px] border border-dashed border-line bg-paper px-8 py-12 text-center">
              <p className="t-h4 text-text">The first articles are on the way.</p>
              <p className="t-body mt-3 text-text-muted">In the meantime, if you want to discuss a platform question with your own setup in mind, book a call.</p>
              <div className="mt-7 flex justify-center">
                <ButtonLink href={SITE.calendly} icon="calendar">Book a 30-minute call</ButtonLink>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
