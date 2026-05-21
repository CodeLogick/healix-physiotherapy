import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Healix Advanced Physiotherapy & Rehabilitation Center | Perumbakkam Chennai',
  description: 'Expert physiotherapy, sports injury treatment, post-surgery rehabilitation, and pain management in Perumbakkam, Chennai. State-of-the-art facilities. Book now!',
  keywords: 'physiotherapy, rehabilitation, pain management, sports injury, back pain, Chennai, Perumbakkam, physical therapy',
  authors: [{ name: 'Healix Advanced Physiotherapy' }],
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://healixphysiotherapy.com',
    title: 'Healix Advanced Physiotherapy',
    description: 'Premier physiotherapy center in Perumbakkam, Chennai',
    siteName: 'Healix Physiotherapy',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Healix Advanced Physiotherapy',
    description: 'Expert care for pain relief and recovery',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script>
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXXXXX');`}
        </script>

        {/* Structured Data */}
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Healix Advanced Physiotherapy & Rehabilitation Center",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Perumbakkam",
              "addressLocality": "Chennai",
              "addressRegion": "Tamil Nadu",
              "postalCode": "600119",
              "addressCountry": "IN"
            },
            "telephone": "+919150313182",
            "url": "https://healixphysiotherapy.com",
            "areaServed": "Chennai",
            "serviceType": "Physiotherapy, Rehabilitation"
          }`}
        </script>
      </head>
      <body>{children}</body>
    </html>
  );
}