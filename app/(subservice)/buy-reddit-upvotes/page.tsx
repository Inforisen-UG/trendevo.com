import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';
import FaqSection from '@/components/sections/faq-section';
import ServiceLeading from '@/components/sections/service-leading';
import FetchedTestimonialsSection from '@/components/sections/fetched-testimonials-section';
import { alignSubserviceTestimonials } from '@/lib/subservice-testimonials';
import { data as redditUpvotesPageData } from '@/app/(subservice)/buy-reddit-upvotes/page-data';
import RedditUpvotesCtaSection from '@/app/(subservice)/buy-reddit-upvotes/_components/cta-section';
import RedditUpvotesHeroSection from '@/app/(subservice)/buy-reddit-upvotes/_components/hero-section';
import RedditUpvotesOrderFormSection from '@/app/(subservice)/buy-reddit-upvotes/_components/order-form-section';
import RedditUpvotesWorkingProcessSection from '@/app/(subservice)/buy-reddit-upvotes/_components/working-process-section';

export const metadata: Metadata = createPageMetadata({
  title: redditUpvotesPageData.seo.title,
  description: redditUpvotesPageData.seo.description,
});

export default function RedditUpvotesPage() {
  return (
    <>
      <RedditUpvotesHeroSection />
      <RedditUpvotesOrderFormSection />
      <RedditUpvotesWorkingProcessSection />
      <FetchedTestimonialsSection
        data={alignSubserviceTestimonials(redditUpvotesPageData.testimonials)}
      />
      {redditUpvotesPageData.serviceLeadingSlugs.map((slug) => (
        <ServiceLeading key={slug} slug={slug} />
      ))}
      <FaqSection data={redditUpvotesPageData.faq} />
      <RedditUpvotesCtaSection />
    </>
  );
}
