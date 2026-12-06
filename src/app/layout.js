import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export const metadata = {
  metadataBase: new URL('https://alqutbi.com'),
  title: {
    default: 'Al-Qutbi Travels | Umrah Packages & Hotels in Makkah & Madinah',
    template: '%s | Al-Qutbi Travels',
  },
  description:
    'Al-Qutbi Travels is a licensed travel agency in Pakistan offering premium hotel bookings in Makkah & Madinah near the Holy Harams, and all-inclusive Umrah packages at competitive rates.',
  keywords: [
    'Umrah packages 2026',
    'Umrah packages Pakistan',
    'Makkah hotels booking',
    'Madinah hotels near Haram',
    'hotels near Masjid al-Haram',
    'hotels near Masjid Nabawi',
    'luxury Umrah packages',
    'economy Umrah packages',
    '5 star hotels Makkah',
    'Al-Qutbi Travels',
    'Umrah travel agency Pakistan',
    'cheap Umrah packages',
  ],
  authors: [{ name: 'Al-Qutbi Travels & Tours' }],
  creator: 'Al-Qutbi Travels',
  publisher: 'Al-Qutbi Travels',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://alqutbi.com',
    siteName: 'Al-Qutbi Travels',
    title: 'Al-Qutbi Travels | Sacred Stays & Premium Umrah Packages',
    description:
      'Direct access to 60+ verified luxury & economy hotels in Makkah and Madinah. Book your sacred journey with Pakistan’s trusted licensed agency.',
    images: [
      {
        url: '/banner-makkah.jpg',
        width: 1200,
        height: 630,
        alt: 'Masjid al-Haram, Makkah - Al-Qutbi Travels',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Al-Qutbi Travels | Umrah Packages & Hotels in Makkah & Madinah',
    description:
      'Curated stays honoring the sanctity of your sacred journey. 60+ hotels across Makkah & Madinah.',
    images: ['/banner-makkah.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png', sizes: '256x256' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    shortcut: '/favicon.ico',
  },
};

const jsonLdOrganization = {
  '@context': 'https://schema.org',
  '@type': ['TravelAgency', 'LocalBusiness'],
  name: 'Al-Qutbi Travels & Tours',
  url: 'https://alqutbi.com',
  logo: 'https://alqutbi.com/logo.png',
  image: 'https://alqutbi.com/banner-makkah.jpg',
  description:
    'Licensed Umrah travel agency in Pakistan specializing in Makkah and Madinah hotel accommodations and tailored Umrah packages.',
  telephone: '+923468073895',
  email: 'alqutbi95@gmail.com',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'PK',
    addressRegion: 'Pakistan',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
  ],
  sameAs: [
    'https://wa.me/923468073895',
    'https://instagram.com',
    'https://facebook.com',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" sizes="256x256" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
      </head>
      <body>
        <Header />
        <main style={{ minHeight: 'calc(100vh - 400px)' }}>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
