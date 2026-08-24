import React from 'react';
import { Sparkles, BedDouble, CalendarHeart, Lock } from 'lucide-react';
import ThemedLanding from '../components/sections/ThemedLanding';

const HoneymoonPage: React.FC = () => (
  <ThemedLanding
    category="honeymoon"
    eyebrow="Honeymoon"
    title="Slow, private, and nobody rushing you anywhere"
    lead="The best honeymoon itineraries are the emptiest ones. Two destinations, long mornings, and everything booked so you never have to make a decision on the day."
    heroImage="https://commons.wikimedia.org/wiki/Special:FilePath/Varkala_Beach,_Varkala,_Kerala.jpg?width=1024"
    crumbLabel="Honeymoon"
    featuresEyebrow="What we do differently"
    featuresTitle={
      <>
        Fewer stops. Better rooms.
        <br className="hidden sm:block" /> No 6am departures.
      </>
    }
    featuresLead="We plan honeymoons at roughly half the density of a normal itinerary — because you did not come here to see everything."
    features={[
      {
        icon: BedDouble,
        title: 'Rooms that are worth it',
        body: 'We spend the budget on two or three genuinely good rooms rather than spreading it thin across five average ones.',
      },
      {
        icon: CalendarHeart,
        title: 'Set-piece evenings',
        body: 'A private beach dinner, a sunset sail, a couples spa ritual — arranged and confirmed before you land.',
      },
      {
        icon: Lock,
        title: 'Privacy by design',
        body: 'Private transfers throughout, no group activities, and properties picked for quiet rather than facilities lists.',
      },
      {
        icon: Sparkles,
        title: 'Small touches, handled',
        body: 'Room decoration, a cake, flowers on arrival. Tell us the date you married and we will make sure the property knows.',
      },
    ]}
    aside={{
      eyebrow: 'Choosing where',
      title: (
        <>
          Kerala does honeymoons
          <br className="hidden sm:block" /> better than it gets credit for
        </>
      ),
      body: [
        'The classic pairing is hills and water — a few nights in Munnar or Vagamon followed by the coast at Varkala. It gives you cool mornings and warm evenings in one trip, with a drive between them that is genuinely part of the holiday.',
        'For a shorter trip, pick one. Munnar alone in the right week is quieter and more romantic than a rushed circuit, and Kodaikanal in the off-season is close to empty.',
        'September to March is the reliable window. April and May work in the hills but not on the coast, and June to August is monsoon — beautiful, but we will tell you honestly what that means for a honeymoon.',
      ],
      image: 'https://i.pinimg.com/1200x/da/cb/91/dacb91131592ba255ce7f49ef6626c51.jpg',
    }}
    faqs={[
      {
        question: 'Do you need our wedding date?',
        answer:
          'It helps. Properties will usually add a small welcome setup for genuine honeymooners, and some upgrade the room if occupancy allows. We pass the date on when we book.',
      },
      {
        question: 'Can we combine hills and beach?',
        answer:
          'That is our most requested honeymoon shape. Six or seven nights split between a hill station and the coast, with a private car for the transfer so you can stop where you like.',
      },
      {
        question: 'Why is the couple rate higher than the group rate?',
        answer:
          'Because the vehicle, driver and guide are yours alone rather than shared. The private tier starts at ₹5,499 per person against ₹3,239 for a group of seven — same hotels and food, but nobody else in the car.',
      },
      {
        question: 'Can you arrange a proposal instead?',
        answer:
          'Yes, and we have done a number of them. Tell us what you are picturing and we will tell you what is actually possible at that location.',
      },
    ]}
    ctaTitle={'Tell us when you\nmarry. We plan the rest.'}
    ctaBody="Send us the dates and a rough budget. You will get two or three shapes for the trip, with real prices, and no pressure to pick one."
    enquirySubject="Honeymoon enquiry"
  />
);

export default HoneymoonPage;
