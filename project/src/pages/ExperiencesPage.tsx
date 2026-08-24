import React, { useMemo, useState } from 'react';
import { Music4, Camera, UtensilsCrossed, Mountain } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import Chip from '../components/ui/Chip';
import Reveal from '../components/ui/Reveal';
import ExperienceCard from '../components/cards/ExperienceCard';
import GalleryLightbox from '../components/carousel/GalleryLightbox';
import CtaBand from '../components/sections/CtaBand';
import { experienceCategories, experiences } from '../data/experiences';

const groups = [
  {
    icon: Music4,
    title: 'Entertainment',
    body: 'DJ nights, live acoustic sets and regional cultural performances arranged on site.',
  },
  {
    icon: Camera,
    title: 'Photography',
    body: 'Professional shoots, colour smoke sessions and drone coverage where permitted.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Dining',
    body: 'Private candlelit dinners, sadya feasts and cake arrangements for celebrations.',
  },
  {
    icon: Mountain,
    title: 'Outdoors',
    body: 'Guided walks, bonfires, rafting and treks pitched at your group’s fitness.',
  },
];

const ExperiencesPage: React.FC = () => {
  const [category, setCategory] = useState<string>('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const list = useMemo(
    () =>
      category === 'All'
        ? experiences
        : experiences.filter((e) => e.category === category),
    [category]
  );

  return (
    <>
      <PageHero
        eyebrow="Add-ons"
        title="The bits people remember afterwards"
        lead="None of these are packages on their own. They bolt onto a trip you are already taking, and they are what turns a good few days into a story."
        image="https://images.pexels.com/photos/10860810/pexels-photo-10860810.jpeg?auto=compress&cs=tinysrgb&w=1920&h=760&fit=crop"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Experiences' }]}
      />

      <Section tone="white">
        <div className="flex flex-wrap gap-2.5 border-b border-stone pb-8">
          {experienceCategories.map((c) => (
            <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
              {c}
            </Chip>
          ))}
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((experience, i) => (
            <Reveal key={experience.id} delay={(i % 3) * 0.07}>
              <ExperienceCard
                experience={experience}
                onOpen={() =>
                  setLightbox(experiences.findIndex((e) => e.id === experience.id))
                }
              />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="shell">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              Everything here can be
              <br className="hidden sm:block" /> combined and customised
            </>
          }
          lead="Tell us the occasion and the group, and we will put together the arrangement. Most of it can be organised with a week's notice."
        />

        <div className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.07}>
              <div className="border-t border-stone pt-6">
                <group.icon
                  size={22}
                  strokeWidth={1.4}
                  className="text-terracotta"
                />
                <h3 className="mt-5 font-display text-lg leading-snug text-ink">
                  {group.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-slate">
                  {group.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand
        eyebrow="Planning something specific?"
        title={'Anniversary, proposal,\nor just a very good evening.'}
        body="Tell us the occasion and roughly what you had in mind. We will come back with what is possible at your destination and what it costs."
        image="https://images.pexels.com/photos/35972835/pexels-photo-35972835.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <GalleryLightbox
        images={experiences.map((e) => ({ src: e.image, caption: e.name }))}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={setLightbox}
      />
    </>
  );
};

export default ExperiencesPage;
