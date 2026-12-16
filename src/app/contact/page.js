import ContactForm from '@/components/ContactForm';
import ScrollFadeIn from '@/components/ScrollFadeIn';
import styles from './page.module.css';

export const metadata = {
  title: 'Contact Al-Qutbi Travels | 24/7 Umrah Booking & Hotel Inquiries',
  description:
    'Contact Al-Qutbi Travels for instant Makkah & Madinah hotel room availability, group rates, and customized Umrah packages. Direct WhatsApp: +92 336-9442222. Email: alqutbi95@gmail.com.',
  keywords: [
    'contact Al-Qutbi Travels',
    'Umrah inquiry Pakistan',
    'Makkah hotel booking WhatsApp',
    'Madinah hotel rates inquiry',
    'Umrah travel agency contact',
  ],
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Al-Qutbi Travels | 24/7 Umrah Assistance',
    description:
      'Get in touch via WhatsApp or submit an inquiry for verified hotel bookings in Makkah and Madinah.',
    url: 'https://alqutbi.com/contact',
    images: [{ url: '/banner-makkah.jpg', width: 1200, height: 630, alt: 'Contact Al-Qutbi Travels' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Al-Qutbi Travels | 24/7 Umrah Booking',
    description: 'Instant WhatsApp response for Makkah & Madinah hotels and Umrah packages.',
    images: ['/banner-makkah.jpg'],
  },
};

const jsonLdBreadcrumbs = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://alqutbi.com' },
    { '@type': 'ListItem', position: 2, name: 'Contact Us', item: 'https://alqutbi.com/contact' },
  ],
};

const jsonLdContact = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Al-Qutbi Travels',
  description: 'Customer contact and hotel inquiry page for Al-Qutbi Travels.',
  mainEntity: {
    '@type': 'TravelAgency',
    name: 'Al-Qutbi Travels & Tours',
    telephone: '+923369442222',
    email: 'alqutbi95@gmail.com',
    url: 'https://alqutbi.com',
  },
};

export default function Contact() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdContact) }}
      />
      <section className={`${styles.page} section`}>
        <div className="container">
          <ScrollFadeIn>
            <div className={styles.header}>
              <div className="section-label">GET IN TOUCH</div>
              <h1 className="section-title">Let&rsquo;s Plan Your Journey</h1>
            </div>
          </ScrollFadeIn>

          <div className={styles.split}>
            <div className={styles.left}>
              <p className={styles.intro}>
                Have questions about our hotels or Umrah packages? Reach out directly on WhatsApp for the fastest response.
              </p>
              <div className={styles.details}>
                <div className={styles.infoBlock}>
                  <div className={styles.infoLabel}>WhatsApp</div>
                  <a href="https://wa.me/923369442222" target="_blank" rel="noopener noreferrer" className={styles.infoGold}>
                    +92 336-9442222
                  </a>
                </div>
                <div className={styles.infoBlock}>
                  <div className={styles.infoLabel}>Email</div>
                  <a href="mailto:alqutbi95@gmail.com" className={styles.infoValue}>alqutbi95@gmail.com</a>
                </div>
                <div className={styles.infoBlock}>
                  <div className={styles.infoLabel}>Location</div>
                  <span className={styles.infoMuted}>Pakistan — Serving Worldwide</span>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
