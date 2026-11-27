import type { MetadataRoute } from 'next';
import { events } from './data';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://souptik.me', changeFrequency: 'monthly', priority: 1 },
    ...events
      .filter((e) => e.slug)
      .map((e) => ({ url: `https://souptik.me/events/${e.slug}`, changeFrequency: 'yearly' as const, priority: 0.6 })),
  ];
}
