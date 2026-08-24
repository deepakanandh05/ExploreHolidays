import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import Section from '../components/ui/Section';
import Accordion from '../components/ui/Accordion';
import { faqs } from '../data/stats';
import { site, whatsappLink } from '../data/site';
import { useEnquiry } from '../context/EnquiryContext';

const FaqPage: React.FC = () => {
  const { open } = useEnquiry();

  return (
    <>
      <PageHero
        eyebrow="Help"
        title="Questions we get asked most weeks"
        lead="Booking, pricing, cancellation and the practical business of travelling through South India. If yours is not here, just ask."
        image="https://i.pinimg.com/736x/34/13/52/341352ede2da3c6d40007fa898b5ecb6.jpg"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}
      />

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Still stuck?</p>
              <h2 className="mt-4 font-display text-2xl leading-tight text-ink">
                Ask us directly
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-slate">
                A real coordinator answers these — usually the same person who
                would end up planning your trip.
              </p>

              <div className="mt-7 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => open('Question from FAQ page')}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-terracotta px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-terracotta-600"
                >
                  Send a question
                  <ArrowRight size={15} />
                </button>

                <a
                  href={whatsappLink(`Hi ${site.shortName}, I have a question.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-stone px-6 py-3.5 text-sm font-medium text-forest transition-colors hover:border-forest"
                >
                  <MessageCircle size={15} />
                  WhatsApp us
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Accordion items={faqs} />
          </div>
        </div>
      </Section>
    </>
  );
};

export default FaqPage;
