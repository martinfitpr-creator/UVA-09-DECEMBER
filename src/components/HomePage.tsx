import React from 'react';
import { Hero } from './Hero';
import { Stats } from './Stats';
import { Services } from './Services';
import { Results } from './Results';
import { BeforeAfter } from './BeforeAfter';
import { Process } from './Process';
import { Testimonials } from './Testimonials';
import { FAQ } from './FAQ';

const HomePage: React.FC = () => (
  <>
    <Hero />
    <Stats />
    <Services />
    <BeforeAfter />
    <Process />
    <Testimonials />
    <Results />
    <FAQ />
  </>
);

export default HomePage;
