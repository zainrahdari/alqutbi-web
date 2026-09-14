'use client';

import Link from 'next/link';
import { getHotelImage, getFallbackImage } from '@/utils/hotelImage';
import styles from './HotelCard.module.css';

export default function HotelCard({ hotel }) {
  const stars = '★'.repeat(hotel.stars);
  const city = hotel.city || 'Makkah';
  const imageUrl = getHotelImage(hotel);
  const whatsappMsg = `Assalamu Alaikum, I am interested in ${hotel.name}. Please share availability and rates.`;
  const whatsappUrl = `https://wa.me/923468073895?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <div className={styles.card}>
      <Link href={`/hotel/${hotel.id}`} className={styles.cardLink}>
        <div className={styles.imageWrap}>
          <img
            src={imageUrl}
            alt={hotel.name}
            className={styles.image}
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = getFallbackImage(hotel.id);
            }}
          />
        </div>
        <div className={styles.body}>
          <div className={styles.label}>{city} · {stars}</div>
          <h3 className={styles.name}>{hotel.name}</h3>
          <p className={styles.proximity}>{hotel.proximity}</p>
        </div>
      </Link>
      <div className={styles.actions}>
        <Link href={`/hotel/${hotel.id}`} className={styles.detailBtn}>View Details</Link>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={styles.enquireBtn}>
          Enquire
        </a>
      </div>
    </div>
  );
}
