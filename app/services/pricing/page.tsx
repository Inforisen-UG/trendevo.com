import { notFound } from 'next/navigation';

/*
 * Pricing page — temporarily hidden. Uncomment below and remove notFound() to restore.
 *
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';
import { data as servicesPricingPageData } from '@/app/services/pricing/page-data';
import { getServicesPricing } from '@/lib/services-pricing';
import ServicesPricingCtaSection from './_components/cta-section';
import HeadingSection from './_components/heading-section';
import ServicesPricingContent from './_components/services-pricing-content';

export const metadata: Metadata = createPageMetadata({
  title: servicesPricingPageData.seo.title,
  description: servicesPricingPageData.seo.description,
});

export default async function ServicesPricingPage() {
  const pricingGroups = await getServicesPricing();

  return (
    <>
      <HeadingSection />
      <ServicesPricingContent
        pricingGroups={pricingGroups}
        pricingPlatforms={servicesPricingPageData.pricingPlatforms}
      />
      <ServicesPricingCtaSection />
    </>
  );
}
*/

export default function ServicesPricingPage() {
  notFound();
}