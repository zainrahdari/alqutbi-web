export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://alqutbi.com/sitemap.xml',
    host: 'https://alqutbi.com',
  };
}
