import Image from 'next/image';
import HotelCard from '@/components/HotelCard';
import ScrollFadeIn from '@/components/ScrollFadeIn';
import { makkahHotels } from '@/data/hotels';
import styles from './page.module.css';

export const metadata = {
  title: 'Makkah Hotels Near Masjid al-Haram | 5-Star & Economy Stays',
  description:
    'Explore 21+ hand-picked luxury and economy hotels near Masjid al-Haram in Makkah. Direct booking, walking proximity, Kaaba views, and instant WhatsApp reservations with Al-Qutbi Travels.',
  keywords: [
    'Makkah hotels',
    'hotels near Masjid al-Haram',
    '5 star hotels Makkah',
    'Abraj Al-Bait hotels',
    'Jabal Omar hotels',
    'cheap hotels Makkah',
    'Makkah hotel booking Pakistan',
    'Umrah hotels Makkah',
  ],
  alternates: {
    canonical: '/makkah-hotels',
  },
  openGraph: {
    title: 'Makkah Hotels Near Masjid al-Haram | Al-Qutbi Travels',
    description:
      '21+ verified luxury and budget hotels in Makkah with direct access and walking distance to Masjid al-Haram.',
    url: 'https://alqutbi.com/makkah-hotels',
    images: [{ url: '/banner-makkah.jpg', width: 1200, height: 630, alt: 'Makkah Hotels' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Makkah Hotels Near Masjid al-Haram | Al-Qutbi Travels',
    description: '21+ verified luxury and budget hotels in Makkah. Book with Al-Qutbi Travels.',
    images: ['/banner-makkah.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Makkah Hotels Near Masjid al-Haram',
  description: 'Verified hotel accommodations in Makkah offered by Al-Qutbi Travels.',
  itemListElement: makkahHotels.map((h, index) => ({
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
    { '@type': 'ListItem', position: 2, name: 'Makkah Hotels', item: 'https://alqutbi.com/makkah-hotels' },
  ],
};

export default function MakkahHotels() {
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
        <Image src="/banner-makkah.jpg" alt="Masjid al-Haram, Makkah - Al-Qutbi Travels" fill sizes="100vw" priority />
        <div className="page-banner-overlay" />
        <div className="page-banner-content">
          <div className="section-label" style={{ textAlign: 'center' }}>MAKKAH AL-MUKARRAMAH</div>
          <h1 className="section-title" style={{ marginBottom: 0, textAlign: 'center' }}>21 Premium Properties</h1>
        </div>
      </div>

      <section className={`${styles.page} section`}>
        <div className="container">
          <hr className="divider" />
        </div>
        <div className="container" style={{ marginTop: '48px' }}>
          <ScrollFadeIn>
            <div className={styles.grid}>
              {makkahHotels.map(h => (
                <HotelCard key={h.id} hotel={{ ...h, city: 'Makkah' }} />
              ))}
            </div>
          </ScrollFadeIn>
        </div>
      </section>
    </>
  );
}
