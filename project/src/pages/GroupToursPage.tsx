import React from 'react';
import { Bus, Wallet, Users, ClipboardCheck } from 'lucide-react';
import ThemedLanding from '../components/sections/ThemedLanding';

const GroupToursPage: React.FC = () => (
  <ThemedLanding
    category="group"
    eyebrow="Group & institutional travel"
    title="College batches, friend groups and corporate teams"
    lead="This is the bulk of what we do. Seven people or two hundred — the more of you there are, the less each person pays."
    heroImage="https://i.pinimg.com/736x/46/e2/d9/46e2d9363ede5ae20e6ae08707aced3b.jpg"
    crumbLabel="Group Tours"
    featuresEyebrow="What we handle"
    featuresTitle={
      <>
        The parts that go wrong
        <br className="hidden sm:block" /> when nobody owns them
      </>
    }
    featuresLead="One person holds the whole thing — the rooming list, the vehicle manifest, the meal counts and the schedule everybody keeps changing."
    features={[
      {
        icon: Wallet,
        title: 'Per-head budget agreed first',
        body: 'We start from what the group can spend and build the route to fit it, rather than quoting a number and hoping.',
      },
      {
        icon: Bus,
        title: 'Transport at scale',
        body: 'Coaches, tempo travellers and local jeeps, sequenced so nobody is standing at a pickup point for forty minutes.',
      },
      {
        icon: Users,
        title: 'Rooming and meals',
        body: 'Rooming lists, dietary requirements and headcounts managed with the property directly, updated until the last minute.',
      },
      {
        icon: ClipboardCheck,
        title: 'Coordinator on the ground',
        body: 'For larger batches someone from our team travels with the group and stays until the last vehicle leaves.',
      },
    ]}
    aside={{
      eyebrow: 'College and school trips',
      title: (
        <>
          Student batches need
          <br className="hidden sm:block" /> different planning
        </>
      ),
      body: [
        'Headcounts change late, the budget is fixed by the institution, and somebody has to be accountable for the group at every point of the trip. That is a different job to planning a family holiday, and we treat it as one.',
        'We run these to a written schedule the college keeps a copy of, with staff and student rooming kept separate and drivers we have used before. Coorg, Ooty, Wayanad and Dandeli are the routes that work best at this scale.',
        'Tell us the batch size, the department budget per head and your travel window, and we will come back with a costed plan you can put in front of a committee.',
      ],
      image: 'https://i.pinimg.com/736x/d2/b8/15/d2b81568c49658bf0244696360de60a9.jpg',
    }}
    faqs={[
      {
        question: 'What is the minimum group size for the best rate?',
        answer:
          'Seven. At seven or more people the standard tier applies and the per-head rate starts at ₹3,239. Four to six starts at ₹4,399, and one to three at ₹5,499.',
      },
      {
        question: 'How far ahead do we need to confirm numbers?',
        answer:
          'A rough headcount at booking and firm numbers about a week before travel. Small changes after that are usually absorbable; large swings can affect the vehicle and therefore the rate.',
      },
      {
        question: 'Do you pick us up from the college?',
        answer:
          'Standard packages include pick-up and drop from the nearest railway station. For institutional groups we can arrange coach pick-up directly from campus instead — tell us at enquiry stage.',
      },
      {
        question: 'Can you invoice the institution directly?',
        answer:
          'Yes. We can raise an invoice against the college or company with a full breakdown of what is included, so it can go through a normal approval process.',
      },
    ]}
    ctaTitle={'Tell us the headcount\nand the budget per head.'}
    ctaBody="Send through your group size, rough dates and what the department can spend per person. You will get a costed plan back with route options."
    enquirySubject="Group / institutional tour enquiry"
  />
);

export default GroupToursPage;
