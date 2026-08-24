import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Section from '../components/ui/Section';

const links = [
  { label: 'All packages', to: '/packages' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Stays', to: '/stay' },
  { label: 'Contact us', to: '/contact' },
];

const NotFoundPage: React.FC = () => (
  <Section tone="white" size="loose">
    <div className="mx-auto max-w-xl text-center">
      <p className="font-display text-7xl leading-none text-forest-50">404</p>

      <h1 className="mt-6 font-display text-3xl leading-tight text-ink sm:text-4xl">
        That page has wandered off
      </h1>

      <p className="mt-5 text-[15px] leading-relaxed text-slate">
        The link may be old, or we may have renamed something. Here is where
        most people were heading.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="inline-flex items-center gap-1.5 rounded-sm border border-stone px-5 py-3 text-[13px] font-medium text-forest transition-all hover:border-forest hover:bg-forest hover:text-white"
          >
            {link.label}
            <ArrowRight size={14} />
          </Link>
        ))}
      </div>
    </div>
  </Section>
);

export default NotFoundPage;
