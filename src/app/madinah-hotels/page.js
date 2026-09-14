import Image from 'next/image';
import HotelCard from '@/components/HotelCard';
import ScrollFadeIn from '@/components/ScrollFadeIn';
import { madinahHotels } from '@/data/hotels';
import styles from './page.module.css';

export const metadata = {
  title: 'Madinah Hotels Near Masjid an-Nabawi | Central Area Stays',
  description:
    'Browse 40+ curated hotels near the Prophet’s Mosque (Masjid an-Nabawi) in Madinah. Central Northern & Southern areas, luxury 5-star to budget-friendly accommodations at exclusive rates.',
  keywords: [
    'Madinah hotels',
    'hotels near Masjid Nabawi',
    'hotels near Prophet Mosque',
    'Madinah central area hotels',
    '5 star hotels Madinah',
    'cheap hotels in Madinah',
    'Umrah hotels Madinah',
    'Madinah hotel booking Pakistan',
  ],
  alternates: {
    canonical: '/madinah-hotels',
  },
  openGraph: {
    title: 'Madinah Hotels Near Masjid an-Nabawi | Al-Qutbi Travels',
    description:
      '40+ curated hotels in Madinah within short walking distance of Masjid an-Nabawi. Direct booking with Al-Qutbi Travels.',
    url: 'https://alqutbi.com/madinah-hotels',
    images: [{ url: '/banner-madinah.jpg', width: 1200, height: 630, alt: 'Madinah Hotels' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Madinah Hotels Near Masjid an-Nabawi | Al-Qutbi Travels',
    description: '40+ curated hotels near the Prophet’s Mosque. Reserve today via WhatsApp.',
    images: ['/banner-madinah.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Madinah Hotels Near Masjid an-Nabawi',
  description: 'Curated hotel accommodations in Madinah offered by Al-Qutbi Travels.',
  itemListElement: madinahHotels.map((h, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    url: `https://alqutbi.com/hotel/${h.id}`,
    name: h.name,
  })),
};

const jsonLdBreadcrumbs = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://alqutbi.com' },
    { '@type': 'ListItem', position: 2, name: 'Madinah Hotels', item: 'https://alqutbi.com/madinah-hotels' },
  ],
};

export default function MadinahHotels() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }}
      />
      {/* Banner */}
      <div className="page-banner">
        <Image src="/banner-madinah.jpg" alt="Masjid an-Nabawi, Madinah - Al-Qutbi Travels" fill sizes="100vw" priority />
        <div className="page-banner-overlay" />
        <div className="page-banner-content">
          <div className="section-label" style={{ textAlign: 'center' }}>AL-MADINAH AL-MUNAWWARAH</div>
          <h1 className="section-title" style={{ marginBottom: 0, textAlign: 'center' }}>40 Curated Hotels</h1>
        </div>
      </div>

      <section className={`${styles.page} section`}>
        <div className="container">
          <hr className="divider" />
        </div>
        <div className="container" style={{ marginTop: '48px' }}>
          <ScrollFadeIn>
            <div className={styles.grid}>
              {madinahHotels.map(h => (
                <HotelCard key={h.id} hotel={{ ...h, city: 'Madinah' }} />
              ))}
            </div>
          </ScrollFadeIn>
        </div>
      </section>
    </>
  );
}
