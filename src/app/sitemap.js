import { makkahHotels, madinahHotels } from '@/data/hotels';

export default function sitemap() {
  const baseUrl = 'https://alqutbi.com';
  const lastModified = new Date().toISOString();

  // Core static pages
  const routes = [
    {
      url: `${baseUrl}`,
      lastModified,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/makkah-hotels`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/madinah-hotels`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/packages`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  // All Makkah & Madinah individual hotel pages (61 hotels)
  const allHotels = [...makkahHotels, ...madinahHotels];
  const hotelRoutes = allHotels.map(h => ({
    url: `${baseUrl}/hotel/${h.id}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...routes, ...hotelRoutes];
}
