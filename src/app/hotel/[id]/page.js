import Link from 'next/link';
import { notFound } from 'next/navigation';
import { makkahHotels, madinahHotels } from '@/data/hotels';
import { getHotelImage } from '@/utils/hotelImage';
import styles from './page.module.css';

const allHotels = [
  ...makkahHotels.map(h => ({ ...h, city: 'Makkah' })),
  ...madinahHotels.map(h => ({ ...h, city: 'Madinah' })),
];

export function generateStaticParams() {
  return allHotels.map(h => ({ id: h.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const hotel = allHotels.find(h => h.id === id);
  if (!hotel) return { title: 'Hotel Not Found | Al-Qutbi Travels' };

  const holySite = hotel.city === 'Makkah' ? 'Masjid al-Haram' : 'Masjid an-Nabawi';
  const imageUrl = getHotelImage(hotel);
  const title = `${hotel.name} - ${hotel.stars}★ Hotel in ${hotel.city} | Al-Qutbi Travels`;
  const description = `${hotel.name} (${hotel.stars}-star) ${hotel.proximity} to ${holySite} in ${hotel.city}. View rooms, amenities, and book directly with Al-Qutbi Travels at exclusive B2B pilgrim rates.`;

  return {
    title,
    description,
    keywords: [
      hotel.name,
      `${hotel.name} ${hotel.city}`,
      `${hotel.name} booking`,
      `${hotel.name} rates`,
      `${hotel.city} hotels near ${holySite}`,
      `hotels in ${hotel.city}`,
      'Umrah hotel booking',
      'Al-Qutbi Travels',
    ],
    alternates: {
      canonical: `/hotel/${hotel.id}`,
    },
    openGraph: {
      title,
      description,
      url: `https://alqutbi.com/hotel/${hotel.id}`,
      type: 'article',
      images: [
        {
          url: imageUrl.startsWith('http') ? imageUrl : `https://alqutbi.com${imageUrl}`,
          alt: `${hotel.name} in ${hotel.city}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl.startsWith('http') ? imageUrl : `https://alqutbi.com${imageUrl}`],
    },
  };
}

export default async function HotelDetail({ params }) {
  const { id } = await params;
  const hotel = allHotels.find(h => h.id === id);

  if (!hotel) {
    notFound();
  }

  const stars = '★'.repeat(hotel.stars);
  const imageUrl = getHotelImage(hotel);
  const whatsappMsg = `Assalamu Alaikum, I am interested in ${hotel.name} in ${hotel.city}. Please share availability and rates.`;
  const whatsappUrl = `https://wa.me/923369442222?text=${encodeURIComponent(whatsappMsg)}`;
  const backLink = hotel.city === 'Makkah' ? '/makkah-hotels' : '/madinah-hotels';
  const holySite = hotel.city === 'Makkah' ? 'Masjid al-Haram' : 'Masjid an-Nabawi';

  // Structured Data (JSON-LD) for Hotel
  const jsonLdHotel = {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: hotel.name,
    description: hotel.description,
    image: imageUrl.startsWith('http') ? imageUrl : `https://alqutbi.com${imageUrl}`,
    starRating: {
      '@type': 'Rating',
      ratingValue: hotel.stars,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: hotel.address,
      addressLocality: hotel.city,
      addressCountry: 'SA',
    },
    telephone: '+923369442222',
    priceRange: '$$',
    amenityFeature: (hotel.amenities || []).map(a => ({
      '@type': 'LocationFeatureSpecification',
      name: a,
      value: true,
    })),
  };

  // Structured Data (JSON-LD) for Breadcrumbs
  const jsonLdBreadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://alqutbi.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: `${hotel.city} Hotels`,
        item: `https://alqutbi.com${backLink}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: hotel.name,
        item: `https://alqutbi.com/hotel/${hotel.id}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdHotel) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }}
      />
      <section className={`${styles.page} section`}>
        <div className="container">
          <Link href={backLink} className={styles.back}>← Back to {hotel.city} Hotels</Link>
          <div className={styles.top}>
            <div className={styles.imageWrap}>
              <img src={imageUrl} alt={`${hotel.name} - ${hotel.stars} Star Hotel in ${hotel.city}`} className={styles.image} />
            </div>
            <div className={styles.info}>
              <div className={styles.label}>{hotel.city} · {stars} · {hotel.proximity} to {holySite}</div>
              <h1 className={styles.hotelName}>{hotel.name}</h1>
              {hotel.address && <p className={styles.address}>{hotel.address}</p>}
              <div className={styles.divider} />
              {hotel.description && <p className={styles.description}>{hotel.description}</p>}
              <div className={styles.amenitiesTitle}>Amenities</div>
              <div className={styles.amenities}>
                {hotel.amenities.map(a => (
                  <span key={a} className={styles.amenity}>{a}</span>
                ))}
              </div>
              <div className={styles.btns}>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Enquire via WhatsApp</a>
                <Link href={backLink} className="btn-ghost">Back to Hotels</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
