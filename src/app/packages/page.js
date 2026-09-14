import ScrollFadeIn from '@/components/ScrollFadeIn';
import { packages } from '@/data/hotels';
import styles from './page.module.css';

export const metadata = {
  title: 'Umrah Packages 2026 from Pakistan | Economy, Standard & 5-Star',
  description:
    'All-inclusive 15-day & 21-day Umrah packages from Pakistan. Includes return air tickets, Umrah visa processing, verified hotel stays in Makkah & Madinah, luxury transport, and guided Ziyarat.',
  keywords: [
    'Umrah packages 2026',
    'Umrah packages from Pakistan',
    'economy Umrah package',
    '5 star Umrah package',
    '15 days Umrah package price',
    '21 days Umrah package',
    'cheap Umrah packages Pakistan',
    'family Umrah packages',
    'Al-Qutbi Travels packages',
  ],
  alternates: {
    canonical: '/packages',
  },
  openGraph: {
    title: 'Umrah Packages 2026 from Pakistan | Al-Qutbi Travels',
    description:
      'Explore tailored 15-day and 21-day Umrah packages with flights, visa, hotels, and transport included. Reserve with Pakistan’s trusted licensed agency.',
    url: 'https://alqutbi.com/packages',
    images: [{ url: '/banner-makkah.jpg', width: 1200, height: 630, alt: 'Umrah Packages' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Umrah Packages 2026 from Pakistan | Al-Qutbi Travels',
    description: '15-day and 21-day tailored Umrah packages starting from Rs. 260,000.',
    images: ['/banner-makkah.jpg'],
  },
};

const jsonLdProducts = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Al-Qutbi Travels Umrah Packages 2026',
  itemListElement: packages.map((pkg, idx) => ({
    '@type': 'Product',
    position: idx + 1,
    name: pkg.name,
    description: `${pkg.duration} Umrah package with ${pkg.hotelType}, return air ticket, visa processing, complete transport, and holy Ziyarat.`,
    offers: {
      '@type': 'Offer',
      price: pkg.price.replace(/[^0-9]/g, ''),
      priceCurrency: 'PKR',
      availability: 'https://schema.org/InStock',
      validFrom: '2026-01-01',
      seller: {
        '@type': 'TravelAgency',
        name: 'Al-Qutbi Travels & Tours',
      },
    },
  })),
};

const jsonLdBreadcrumbs = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://alqutbi.com' },
    { '@type': 'ListItem', position: 2, name: 'Umrah Packages', item: 'https://alqutbi.com/packages' },
  ],
};

export default function Packages() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdProducts) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }}
      />
      <section className={`${styles.page} section`}>
        <div className="container">
          <ScrollFadeIn>
            <div className={styles.header}>
              <div className="section-label">UMRAH PACKAGES 2026</div>
              <h1 className="section-title">Tailored Experiences</h1>
            </div>
          </ScrollFadeIn>
          <div className={styles.grid}>
            {packages.map(pkg => {
              const msg = `Assalamu Alaikum, I am interested in your ${pkg.name} (${pkg.price}). Please share booking details and date availability.`;
              return (
                <div key={pkg.id} className={styles.card}>
                  <h3 className={styles.cardName}>{pkg.name}</h3>
                  <p className={styles.cardMeta}>{pkg.duration} · {pkg.hotelType}</p>
                  <div className={styles.inclusions}>
                    {pkg.inclusions.map((inc, i) => (
                      <div key={i} className={styles.inclusion}>— {inc}</div>
                    ))}
                  </div>
                  <div className={styles.price}>{pkg.price}</div>
                  <a href={`https://wa.me/923468073895?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer" className="btn-primary">Enquire Now</a>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
