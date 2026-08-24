import React from 'react';
import { Waves, Ship, BedDouble, Tag } from 'lucide-react';
import ThemedLanding from '../components/sections/ThemedLanding';

const GoaPage: React.FC = () => (
  <ThemedLanding
    category="goa"
    eyebrow="Goa desk"
    title="Three days in Goa, at a fixed promotional rate"
    lead="Our Goa operation runs a dedicated 3D/2N package starting at ₹3,800 per head — beaches, the old quarter and a river cruise, without the usual mark-up."
    heroImage="https://i.pinimg.com/1200x/66/a9/81/66a981abef843afdf2a5aa782c12c08e.jpg"
    crumbLabel="Goa"
    featuresEyebrow="What the package covers"
    featuresTitle={
      <>
        Both halves of Goa
        <br className="hidden sm:block" /> in three days
      </>
    }
    featuresLead="North for the beaches and markets, Panjim and Old Goa for everything the Portuguese left behind."
    features={[
      {
        icon: Waves,
        title: 'North Goa beaches',
        body: 'Calangute, Baga and Anjuna, plus Fort Aguada for the view back down the coast.',
      },
      {
        icon: Ship,
        title: 'Mandovi sunset cruise',
        body: 'An evening cruise down the river with live music, included in the package rate.',
      },
      {
        icon: BedDouble,
        title: 'Stay and meals bundled',
        body: 'Two nights accommodation with daily buffet breakfast and dinner, same as all our packages.',
      },
      {
        icon: Tag,
        title: 'Promotional pricing',
        body: 'A B2B and limited-booking rate from ₹3,800 per person — ask us about current availability.',
      },
    ]}
    aside={{
      eyebrow: 'Booking this one',
      title: (
        <>
          The Goa package runs
          <br className="hidden sm:block" /> on its own desk
        </>
      ),
      body: [
        'Goa is handled separately from our South India routes, with its own contact number and its own ground team. That is why the rate is lower than a comparable trip booked through a general operator.',
        'It is a promotional and B2B package, which means availability is limited and dates move. If you have a group and a rough window, tell us early and we will confirm what we can hold.',
        'Pick-up and drop are from Madgaon railway station. Train fare to Goa is not part of the package price.',
      ],
      image: 'https://i.pinimg.com/1200x/2a/a8/30/2aa83095dcfcf05d84968f6494e02311.jpg',
    }}
    faqs={[
      {
        question: 'Why is the Goa rate lower than other packages?',
        answer:
          'It is a promotional package run through our own Goa desk on limited dates, rather than bought in from a third party. That removes a layer of cost, which is why we can hold it at ₹3,800.',
      },
      {
        question: 'Is this available to individuals or only to agents?',
        answer:
          'Primarily B2B and limited booking, but we do release it to direct groups when dates allow. Ask and we will tell you honestly what is open.',
      },
      {
        question: 'Which number should we call for Goa?',
        answer:
          'Use our Goa line on +91 82204 88983. The Ariyalur office can also take the enquiry and pass it across.',
      },
    ]}
    ctaTitle={'Tell us your dates.\nWe will check what is open.'}
    ctaBody="Goa availability moves week to week on this rate. Send us a window and a headcount and we will come back with what we can actually hold."
    enquirySubject="Goa Special 3D/2N enquiry"
  />
);

export default GoaPage;
