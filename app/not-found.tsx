import type { Metadata } from 'next';
import Link from 'next/link';

import PrimaryButton from '@/components/buttons/primary-button';
import SecondaryButton from '@/components/buttons/secondary-button';
import PrimaryCard from '@/components/cards/primary-card';
import PrimarySection from '@/components/sections/primary-section';
import { createPageMetadata } from '@/lib/seo/metadata';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact-us' },
] as const;

export const metadata: Metadata = createPageMetadata({
  title: 'Page Not Found',
  description:
    'The page you are looking for may have been moved, removed, or never existed.',
});

export default function NotFound() {
  return (
    <div className="relative isolate bg-[#FCF8FF] pb-20 dark:bg-[#120619]">
      <PrimarySection className="overflow-hidden bg-transparent pb-0 pt-20 lg:pb-0">
        <div className="container mt-[54px]">
          <PrimaryCard
            bg="blog-hero"
            darkBg="blog-hero-dark"
            className="flex w-full flex-col items-center gap-8 overflow-hidden rounded-xl bg-[#FCF8FF] px-6 py-14 text-center dark:bg-transparent sm:px-10 lg:py-20 [&>div[aria-hidden]]:bg-[length:100%_100%] [&>div[aria-hidden]]:bg-center [&>div[aria-hidden]]:bg-no-repeat"
          >
            <div className="flex flex-col items-center gap-4">
              <p
                className="text-[clamp(4.5rem,16vw,9rem)] font-bold leading-none tracking-tight text-gradient"
                aria-hidden
              >
                404
              </p>
              <h1 className="text-3xl font-bold leading-[1.35] tracking-tight text-[#232323] md:text-4xl lg:text-5xl dark:text-[#efedf1]">
                Page{' '}
                <span className="text-gradient">not found</span>
              </h1>
            </div>

            <p className="max-w-2xl text-base font-medium leading-relaxed text-[#343e56] sm:text-lg dark:text-[#c1c4cc]">
              Sorry, we couldn&apos;t find what you were looking for. The link
              might be outdated, or the page may have moved. Try heading home or
              browse our services to keep growing your social presence.
            </p>

            <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <PrimaryButton href="/" showArrow className="border-[1.5px] border-[#cc7aff]">
                Back to Home
              </PrimaryButton>
              <SecondaryButton href="/services">Browse Services</SecondaryButton>
            </div>

            <nav
              aria-label="Helpful links"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#e8d4f5]/80 pt-8 dark:border-white/10"
            >
              {quickLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm font-semibold text-[#343e56] transition-colors hover:text-[#ad26ff] dark:text-[#c1c4cc] dark:hover:text-[#d181ff]"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </PrimaryCard>
        </div>
      </PrimarySection>
    </div>
  );
}