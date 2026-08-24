import React from 'react';
import HeroCarousel from '../components/carousel/HeroCarousel';
import PositioningStrip from '../components/sections/home/PositioningStrip';
import SignatureJourneys from '../components/sections/home/SignatureJourneys';
import OurStory from '../components/sections/home/OurStory';
import StatsBand from '../components/sections/StatsBand';
import WhyUs from '../components/sections/home/WhyUs';
import TestimonialsSection from '../components/sections/home/TestimonialsSection';
import CtaBand from '../components/sections/CtaBand';
import { heroSlides } from '../data/hero';

/**
 * The home page previews rather than replicates — Destinations, Stays,
 * Experiences and Reviews each have their own page in the nav, so the only
 * catalogue shown here is one carousel of featured journeys.
 */
const HomePage: React.FC = () => (
  <>
    <HeroCarousel slides={heroSlides} />
    <PositioningStrip />
    <SignatureJourneys />
    <OurStory />
    <StatsBand />
    <WhyUs />
    <TestimonialsSection />
    <CtaBand />
  </>
);

export default HomePage;
