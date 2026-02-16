import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://theftylab.com',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://theftylab.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://theftylab.com/programs',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    { url: 'https://theftylab.com/programs/one-on-one', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: 'https://theftylab.com/programs/two-on-one', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: 'https://theftylab.com/programs/groups', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://theftylab.com/programs/pickup', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://theftylab.com/programs/rentals', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: 'https://theftylab.com/faq', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    {
      url: 'https://theftylab.com/contact',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    { url: 'https://theftylab.com/waitlist', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://theftylab.com/privacy', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: 'https://theftylab.com/terms', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ]
} 