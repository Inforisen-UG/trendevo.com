import type { Metadata } from 'next';

import { getSiteUrl } from '@/lib/site-url';

export const SITE_NAME = 'TrendEvo';

export const DEFAULT_OG_IMAGE = {
  path: '/images/og/trendevo-og.jpg',
  width: 1024,
  height: 472,
  alt: 'TrendEvo — Cheapest SMM Panel in Bangladesh with fast and secure services',
} as const;

const DEFAULT_TITLE =
  'Cheapest SMM Panel in Bangladesh Pay with bKash';
const DEFAULT_DESCRIPTION =
  'TrendEvo is a trusted SMM Panel Bangladesh platform for Facebook, Instagram, YouTube, TikTok, and more. Pay easily with bKash, Nagad, or Rocket.';

function resolveOgImageUrl(imagePath: string): string {
  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  return new URL(imagePath, getSiteUrl()).toString();
}

export function buildOpenGraphImages(
  imagePath: string = DEFAULT_OG_IMAGE.path,
  alt: string = DEFAULT_OG_IMAGE.alt,
): NonNullable<Metadata['openGraph']>['images'] {
  const url = resolveOgImageUrl(imagePath);
  const isDefaultImage = imagePath === DEFAULT_OG_IMAGE.path;

  if (!isDefaultImage) {
    return [{ url, alt }];
  }

  return [
    {
      url,
      width: DEFAULT_OG_IMAGE.width,
      height: DEFAULT_OG_IMAGE.height,
      alt,
    },
  ];
}

type CreatePageMetadataOptions = {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: 'website' | 'article';
};

export function createPageMetadata({
  title,
  description,
  canonical,
  ogImage,
  ogImageAlt,
  ogType = 'website',
}: CreatePageMetadataOptions): Metadata {
  const ogImagePath = ogImage ?? DEFAULT_OG_IMAGE.path;
  const images = buildOpenGraphImages(ogImagePath, ogImageAlt);
  const twitterImageUrl = resolveOgImageUrl(ogImagePath);
  const canonicalUrl = canonical
    ? new URL(canonical, getSiteUrl()).toString()
    : undefined;

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: ogType,
      locale: 'en_US',
      siteName: SITE_NAME,
      title,
      description,
      url: canonicalUrl,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [twitterImageUrl],
    },
  };
}

export const defaultSiteMetadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  ...createPageMetadata({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  }),
  alternates: {
    types: {
      'text/markdown': '/index.md',
    },
  },
};