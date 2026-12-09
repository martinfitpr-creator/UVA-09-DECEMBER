import React, { lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StickyCTA } from './components/StickyCTA';

const HomePage = lazy(() => import('./components/HomePage'));
const ContactPage = lazy(() =>
  import('./components/ContactForm').then(({ ContactForm }) => ({ default: ContactForm })),
);
const AboutPage = lazy(() =>
  import('./components/WhyChooseUs').then(({ WhyChooseUs }) => ({ default: WhyChooseUs })),
);
const ServicesPage = lazy(() =>
  import('./components/Services').then(({ Services }) => ({
    default: () => <Services isPage />,
  })),
);

export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '');
  const isContactPage = currentPath === '/contact';
  const isAboutPage = currentPath === '/about';
  const isServicesPage = currentPath === '/services';
  const Page = isContactPage
    ? ContactPage
    : isAboutPage
      ? AboutPage
      : isServicesPage
        ? ServicesPage
        : HomePage;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-[#1E293B] font-sans selection:bg-brand-turquoise/20 selection:text-brand-blue" id="root-app-container">
      <Header />
      <main className="flex-1" id="main-content-stream">
        <Suspense fallback={<div className="min-h-[60vh]" aria-label="Loading page" />}>
          <Page />
        </Suspense>
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}
