import type { Metadata } from 'next';
import { SkipLink } from '@/components/ui/SkipLink';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import {
  HomeHero,
  WhatIsPasito,
  WhoIsPasitoFor,
  WhatCanYouDo,
  HowItWorks,
  AccessibilitySection,
  AlpiMessage,
  PartnerSlider,
  HomeCTA,
} from '@/components/home';

export const metadata: Metadata = {
  title: 'Pasito | Tecnología accesible, un paso a la vez',
  description:
    'Aprende a realizar actividades digitales con guías paso a paso, instrucciones visuales y audio opcional. Pasito te acompaña para que avances a tu ritmo.',
  openGraph: {
    title: 'Pasito | Tecnología accesible, un paso a la vez',
    description:
      'Aprende a realizar actividades digitales con guías paso a paso, instrucciones visuales y audio opcional. Pasito te acompaña para que avances a tu ritmo.',
    type: 'website',
    locale: 'es_MX',
    images: [
      {
        url: '/images/home/img-1.jpeg',
        width: 1024,
        height: 1024,
        alt: 'Alpi acompañando a una persona mayor mientras aprende a usar Pasito',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pasito | Tecnología accesible, un paso a la vez',
    description:
      'Guías digitales paso a paso con instrucciones visuales claras y audio opcional con Amazon Polly.',
    images: ['/images/home/img-7.jpeg'],
  },
};

export default function Home() {
  return (
    <>
      <SkipLink />

      <div className="min-h-screen flex flex-col">
        <Header />

        <main id="main-content" className="flex-1" aria-label="Página principal de Pasito">
          <HomeHero />
          <WhatIsPasito />
          <WhoIsPasitoFor />
          <WhatCanYouDo />
          <HowItWorks />
          <AccessibilitySection />
          <AlpiMessage />
          <PartnerSlider />
          <HomeCTA />
        </main>

        <Footer />
      </div>
    </>
  );
}
