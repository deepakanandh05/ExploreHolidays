import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  ArrowRight,
  Check,
} from 'lucide-react';
import { footerLinks, mapEmbed, site } from '../../data/site';
import Container from '../ui/Container';
import Logo from './Logo';

const socialIcon = (label: string) => {
  if (label === 'Facebook') return <Facebook size={16} />;
  if (label === 'Instagram') return <Instagram size={16} />;
  return <Youtube size={16} />;
};

const LinkColumn: React.FC<{
  title: string;
  links: { label: string; to: string }[];
}> = ({ title, links }) => (
  <div>
    <h4 className="text-[11px] font-medium uppercase tracking-eyebrow text-terracotta">
      {title}
    </h4>
    <ul className="mt-5 space-y-3">
      {links.map((link) => (
        <li key={link.to}>
          <Link
            to={link.to}
            className="text-[14px] text-white/65 transition-colors hover:text-white"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // No backend wired up yet — this only acknowledges locally.
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-forest text-white">
      {/* Newsletter band */}
      <div className="border-b border-white/10">
        <Container>
          <div className="grid gap-10 py-16 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="font-display text-2xl leading-tight text-white sm:text-3xl">
                Two or three ideas a month.
                <br />
                Nothing else.
              </h3>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-white/60">
                Seasonal routes, quiet windows worth booking, and group offers
                when we have them. No daily mail, ever.
              </p>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="md:w-full md:max-w-md md:justify-self-end"
            >
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 rounded-sm border border-white/20 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-terracotta focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-terracotta px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-terracotta-600"
                >
                  {subscribed ? <Check size={15} /> : <ArrowRight size={15} />}
                  {subscribed ? 'Subscribed' : 'Subscribe'}
                </button>
              </div>
              {subscribed && (
                <p className="mt-3 text-[12px] text-white/50">
                  Thanks — we&apos;ll be in touch.
                </p>
              )}
            </form>
          </div>
        </Container>
      </div>

      {/* Main columns */}
      <Container>
        <div className="grid gap-12 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo inverted />

            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-white/60">
              {site.blurb}
            </p>

            <div className="mt-6 space-y-2 text-[14px] text-white/65">
              <p className="flex items-center gap-3">
                <Phone size={15} className="shrink-0 text-white/40" />
                <a
                  href={site.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {site.phone}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Phone size={15} className="shrink-0 text-white/40" />
                <a
                  href={site.phoneAltHref}
                  className="transition-colors hover:text-white"
                >
                  {site.phoneAlt}
                </a>
                <span className="text-[11px] uppercase tracking-eyebrow text-white/35">
                  {site.phoneAltLabel}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Mail size={15} className="shrink-0 text-white/40" />
                <a
                  href={`mailto:${site.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {site.email}
                </a>
              </p>
            </div>

            <div className="mt-7 flex gap-3">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white hover:bg-white hover:text-forest"
                >
                  {socialIcon(social.label)}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-4">
            <LinkColumn title="Explore" links={footerLinks.explore} />
            <LinkColumn title="Journeys" links={footerLinks.journeys} />
            <LinkColumn title="Company" links={footerLinks.company} />
          </div>

          {/* Both branches */}
          <div className="lg:col-span-4">
            <h4 className="text-[11px] font-medium uppercase tracking-eyebrow text-terracotta">
              Our branches
            </h4>

            <div className="mt-5 space-y-6">
              {site.branches.map((branch) => (
                <div key={branch.name}>
                  <p className="text-[13px] font-medium text-white">
                    {branch.name}
                  </p>
                  <p className="mt-1.5 flex items-start gap-3 text-[13px] leading-relaxed text-white/60">
                    <MapPin size={14} className="mt-0.5 shrink-0 text-white/35" />
                    <span>
                      {branch.lines.map((line) => (
                        <React.Fragment key={line}>
                          {line}
                          <br />
                        </React.Fragment>
                      ))}
                    </span>
                  </p>
                  <p className="mt-1.5 flex items-center gap-3 text-[12px] text-white/45">
                    <Clock size={13} className="shrink-0 text-white/30" />
                    {branch.hours}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 overflow-hidden rounded-sm border border-white/10">
              <iframe
                title={`${site.name} — Ariyalur branch`}
                src={mapEmbed}
                loading="lazy"
                className="h-32 w-full grayscale"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container>
          <div className="flex flex-col gap-3 py-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] text-white/40">
              {site.businessType} · Established {site.established}
            </p>
            <p className="text-[12px] text-white/40">
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
