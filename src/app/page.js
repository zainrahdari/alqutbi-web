import Image from 'next/image';
import Link from 'next/link';
import HotelCard from '@/components/HotelCard';
import ScrollFadeIn from '@/components/ScrollFadeIn';
import { makkahHotels, madinahHotels } from '@/data/hotels';
import styles from './page.module.css';

export const metadata = {
  title: 'Al-Qutbi Travels | Umrah Packages & Hotels in Makkah & Madinah',
  description:
    'Licensed Umrah travel agency in Pakistan. Direct access to 60+ verified hotels near Masjid al-Haram in Makkah and Masjid an-Nabawi in Madinah at exclusive rates. 15-day & 21-day tailored Umrah packages.',
  keywords: [
    'Umrah packages 2026',
    'Umrah packages Pakistan',
    'Makkah hotels',
    'Madinah hotels',
    'hotels near Haram Makkah',
    'hotels near Masjid Nabawi',
    '5 star Umrah hotels',
    'cheap Umrah packages',
    'Al-Qutbi Travels',
    'Umrah travel agency Pakistan',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Al-Qutbi Travels | Sacred Stays & Premium Umrah Packages',
    description:
      'Direct access to 60+ verified luxury & economy hotels in Makkah and Madinah. Book your sacred journey with Pakistan’s trusted licensed agency.',
    url: 'https://alqutbi.com',
    images: [{ url: '/banner-makkah.jpg', width: 1200, height: 630, alt: 'Al-Qutbi Travels Umrah Packages' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Al-Qutbi Travels | Umrah Packages & Hotels in Makkah & Madinah',
    description: 'Curated stays honoring the sanctity of your sacred journey. 60+ hotels across Makkah & Madinah.',
    images: ['/banner-makkah.jpg'],
  },
};

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What services does Al-Qutbi Travels provide?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Al-Qutbi Travels is a licensed travel agency in Pakistan specializing in hotel accommodations across Makkah and Madinah, as well as complete 15-day and 21-day Umrah packages including flights, visa, transfers, and Ziyarat.',
      },
    },
    {
      '@type': 'Question',
      name: 'How close are the hotels to Masjid al-Haram and Masjid an-Nabawi?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Our portfolio features hotels located steps from the Harams, including iconic Abraj Al-Bait towers in Makkah and central Northern and Southern area properties in Madinah, ranging from 3-star economy to 5-star luxury.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can I book a hotel or Umrah package with Al-Qutbi Travels?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You can browse hotels directly on our website and click "Enquire" to chat instantly with our reservation specialists on WhatsApp (+92 336-9442222) for real-time room availability and best B2B rates.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you cater to sub-agents and group bookings?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, Al-Qutbi Travels provides direct sub-agent B2B rates for travel agents and large pilgrim groups across Pakistan and internationally.',
      },
    },
  ],
};

const jsonLdWebSite = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Al-Qutbi Travels',
  url: 'https://alqutbi.com',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://alqutbi.com/makkah-hotels?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
};

export default function Home() {
  const featured = [
    ...makkahHotels.slice(0, 3).map(h => ({ ...h, city: 'Makkah' })),
    ...madinahHotels.slice(0, 3).map(h => ({ ...h, city: 'Madinah' })),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
      />

      {/* Hero */}
      <section className={styles.hero}>
        <Image src="/hero-bg.jpg" alt="Masjid al-Haram, Holy Kaaba, Makkah" fill sizes="100vw" className={styles.heroBg} priority />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <Image
            src="/logo.png"
            alt="Al-Qutbi Travels & Tours"
            width={260}
            height={95}
            className={styles.heroLogo}
            priority
          />
          <div className={styles.heroLabel}>MAKKAH · MADINAH · PAKISTAN</div>
          <h1 className={styles.heroTitle}>Sacred Stays.<br />Seamless Journeys.</h1>
          <p className={styles.heroSub}>Premium hotel access across the Holy Cities — curated for pilgrims, priced for agents.</p>
          <div className={styles.heroBtns}>
            <Link href="/makkah-hotels" className="btn-primary">View Hotels</Link>
            <a href="https://wa.me/923369442222" target="_blank" rel="noopener noreferrer" className="btn-ghost">WhatsApp Us</a>
          </div>
        </div>
        <div className={styles.scrollLine} />
      </section>

      {/* Stats */}
      <section className={styles.stats}>
        <div className={styles.statsGrid}>
          {[
            { num: '21+', label: 'Makkah Hotels' },
            { num: '40+', label: 'Madinah Hotels' },
            { num: '5★', label: 'Properties' },
            { num: '100%', label: 'Licensed Agency' },
          ].map(s => (
            <div key={s.label} className={styles.stat}>
              <div className={styles.statNum}>{s.num}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Hotels */}
      <section className={`${styles.featured} section`}>
        <div className={styles.featuredInner}>
          <ScrollFadeIn>
            <div className={styles.featuredHeader}>
              <div className="section-label">CURATED SELECTION</div>
              <h2 className="section-title">Featured Properties in Makkah &amp; Madinah</h2>
            </div>
          </ScrollFadeIn>
          <div className={styles.featuredGrid}>
            {featured.map(h => <HotelCard key={h.id} hotel={h} />)}
          </div>
          <div className={styles.featuredCta}>
            <Link href="/makkah-hotels" className="btn-ghost">View All Hotels</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={`${styles.whySection} section`}>
        <ScrollFadeIn>
          <div className={styles.whyInner}>
            <div className={styles.whyQuote}>
              &ldquo;We don&rsquo;t just book hotels — we <em>curate stays</em> that honour the sanctity of your journey.&rdquo;
            </div>
            <div className={styles.whyList}>
              <div className={styles.whyItem}>Licensed &amp; registered travel agency in Pakistan</div>
              <div className={styles.whyItem}>Direct sub-agent access to 60+ premium hotels</div>
              <div className={styles.whyItem}>Makkah &amp; Madinah specialist — nothing else</div>
              <div className={styles.whyItem}>24/7 WhatsApp response guarantee</div>
            </div>
          </div>
        </ScrollFadeIn>
      </section>

      {/* CTA */}
      <section className={`${styles.cta} section`}>
        <ScrollFadeIn>
          <h2 className={styles.ctaTitle}>Begin Your Sacred Journey</h2>
          <p className={styles.ctaSub}>Contact us today for the best rates across both Holy Cities.</p>
          <a href="https://wa.me/923369442222" target="_blank" rel="noopener noreferrer" className="btn-primary">Get in Touch</a>
        </ScrollFadeIn>
      </section>
    </>
  );
}
