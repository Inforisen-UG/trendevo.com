import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildServiceProvider } from '@/lib/seo/json-ld';
import FaqSection from '@/components/sections/faq-section';
import { data as xTwitterSmmPanelPageData } from '@/app/(service)/x-twitter-smm-panel/page-data';
import XTwitterSmmPanelAdvantageSection from './_components/advantage-section';
import XTwitterSmmPanelCtaSection from './_components/cta-section';
import XTwitterSmmPanelHeroSection from './_components/hero-section';
import XTwitterSmmPanelLeadingSection from './_components/leading-section';
import XTwitterSmmPanelSocialServiceSection from './_components/social-service-section';
import XTwitterSmmPanelWorkingProcessSection from './_components/working-process-section';

export const metadata: Metadata = createPageMetadata({
  title: xTwitterSmmPanelPageData.seo.title,
  description: xTwitterSmmPanelPageData.seo.description,
  canonical: xTwitterSmmPanelPageData.seo.canonical,
});

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: xTwitterSmmPanelPageData.schema.name,
  description: xTwitterSmmPanelPageData.schema.description,
  provider: buildServiceProvider(),
  areaServed: xTwitterSmmPanelPageData.schema.areaServed,
  url: xTwitterSmmPanelPageData.schema.url,
};

export default function XTwitterSmmPanelPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <XTwitterSmmPanelHeroSection />
      <XTwitterSmmPanelSocialServiceSection />
      <XTwitterSmmPanelAdvantageSection />
      <XTwitterSmmPanelWorkingProcessSection />
      <XTwitterSmmPanelLeadingSection />
      <FaqSection data={xTwitterSmmPanelPageData.faq} />
      <XTwitterSmmPanelCtaSection />
    </>
  );
}
