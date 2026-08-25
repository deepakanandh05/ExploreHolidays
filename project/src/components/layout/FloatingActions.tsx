import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Phone, MessageCircle, Instagram } from 'lucide-react';
import { site, whatsappLink } from '../../data/site';

const wa = whatsappLink(
  `Hi ${site.shortName}, I'd like to plan a trip.`
);

/* Looked up by label rather than by index — the socials list has changed
   length before, and a positional lookup silently yields undefined. */
const instagram = site.socials.find((s) => s.label === 'Instagram');

/**
 * Desktop: a single WhatsApp bubble.
 * Mobile: a bottom dock, since the header CTA scrolls away on long pages.
 */
const FloatingActions: React.FC = () => (
  <>
    <a
      href={wa}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-7 right-7 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-forest text-white shadow-card-hover transition-all duration-300 hover:scale-105 hover:bg-forest-600 lg:flex"
    >
      <MessageCircle size={22} />
    </a>

    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-stone bg-white/95 backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto flex max-w-md items-center justify-around px-4 py-2.5">
        <Link
          to="/"
          aria-label="Home"
          className="flex h-11 w-11 items-center justify-center text-slate transition-colors hover:text-forest"
        >
          <Home size={19} />
        </Link>
        <a
          href={site.phoneHref}
          aria-label="Call us"
          className="flex h-11 w-11 items-center justify-center text-slate transition-colors hover:text-forest"
        >
          <Phone size={19} />
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          className="-mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-terracotta text-white shadow-card-hover"
        >
          <MessageCircle size={22} />
        </a>
        {instagram && (
          <a
            href={instagram.href}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="flex h-11 w-11 items-center justify-center text-slate transition-colors hover:text-forest"
          >
            <Instagram size={19} />
          </a>
        )}
      </div>
    </nav>
  </>
);

export default FloatingActions;
