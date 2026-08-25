import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Instagram,
  Clock,
  MessageCircle,
  Check,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import Section from '../components/ui/Section';
import Reveal from '../components/ui/Reveal';
import { mapEmbed, mapLink, site, whatsappLink } from '../data/site';
import Decor from '../components/ui/Decor';

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const emptyForm: FormState = { name: '', email: '', phone: '', message: '' };

const field =
  'w-full rounded-sm border border-stone bg-white px-4 py-3.5 text-sm text-ink placeholder:text-slate/40 focus:border-forest focus:outline-none transition-colors';
const label = 'mb-1.5 block text-[11px] uppercase tracking-eyebrow text-slate/70';

const ContactPage: React.FC = () => {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle'
  );
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address';
    if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim()))
      next.phone = 'Enter a valid phone number';
    if (form.message.trim().length < 10)
      next.message = 'Tell us a little more — at least a sentence';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      // No backend is wired up yet — swap this for the real endpoint.
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus('sent');
      setForm(emptyForm);
    } catch {
      setStatus('error');
    }
  };

  const contactTiles = [
    {
      icon: Phone,
      title: 'Call us',
      lines: [site.phone],
      href: site.phoneHref,
      cta: 'Ring the office',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      lines: [site.phone],
      href: whatsappLink(`Hi ${site.shortName}, I'd like to plan a trip.`),
      cta: 'Start a chat',
    },
    {
      icon: Instagram,
      title: 'Instagram',
      lines: ['@greentree_holidays'],
      href:
        site.socials.find((s) => s.label === 'Instagram')?.href ??
        'https://www.instagram.com/greentree_holidays',
      cta: 'See recent trips',
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Talk to someone who has been there"
        lead="No call centre and no chatbot. You get a coordinator who knows the routes, and they stay with your trip from the first message to the drive back to the airport."
        image="https://images.pexels.com/photos/12299536/pexels-photo-12299536.jpeg?auto=compress&cs=tinysrgb&w=1920&h=760&fit=crop"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      {/* Quick contact tiles */}
      <Section tone="white" size="tight">
        <Decor motif="fishingNet" className="right-[5%] top-10 w-[240px] xl:w-[290px]" />
        <div className="grid gap-6 md:grid-cols-3">
          {contactTiles.map((tile, i) => (
            <Reveal key={tile.title} delay={i * 0.07}>
              <a
                href={tile.href}
                target={tile.href.startsWith('http') ? '_blank' : undefined}
                rel={tile.href.startsWith('http') ? 'noreferrer' : undefined}
                className="group flex h-full flex-col border border-stone p-7 transition-all hover:border-forest/40 hover:shadow-card"
              >
                <tile.icon
                  size={22}
                  strokeWidth={1.4}
                  className="text-terracotta"
                />
                <h3 className="mt-5 font-display text-xl text-ink">
                  {tile.title}
                </h3>
                <div className="mt-2 space-y-0.5">
                  {tile.lines.map((line) => (
                    <p key={line} className="break-all text-[14px] text-slate">
                      {line}
                    </p>
                  ))}
                </div>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[13px] font-medium text-forest transition-colors group-hover:text-terracotta">
                  {tile.cta}
                  <ArrowRight size={14} />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Form + details */}
      <Section tone="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">Send a message</p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-ink">
              Tell us what you have in mind
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate">
              Dates, rough budget, who is travelling and what you would like to
              see. The more you tell us, the more useful the first reply is.
            </p>

            {status === 'sent' ? (
              <div className="mt-10 border border-stone bg-white p-10 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-50 text-forest">
                  <Check size={24} />
                </span>
                <h3 className="mt-6 font-display text-2xl text-ink">
                  Message received
                </h3>
                <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-slate">
                  Thanks for writing in. A coordinator will get back to you
                  within one working day — usually sooner.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-7 text-[13px] font-medium text-forest underline underline-offset-4 transition-colors hover:text-terracotta"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-10 space-y-5 border border-stone bg-white p-7 sm:p-9"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={label} htmlFor="c-name">
                      Your name *
                    </label>
                    <input
                      id="c-name"
                      className={field}
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder="Full name"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-[12px] text-terracotta">
                        <AlertCircle size={12} />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className={label} htmlFor="c-phone">
                      Phone *
                    </label>
                    <input
                      id="c-phone"
                      className={field}
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder="+91 00000 00000"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1 text-[12px] text-terracotta">
                        <AlertCircle size={12} />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className={label} htmlFor="c-email">
                    Email *
                  </label>
                  <input
                    id="c-email"
                    className={field}
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-[12px] text-terracotta">
                      <AlertCircle size={12} />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className={label} htmlFor="c-message">
                    Your message *
                  </label>
                  <textarea
                    id="c-message"
                    rows={5}
                    className={`${field} resize-none`}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Where you'd like to go, when, and how many of you…"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-[12px] text-terracotta">
                      <AlertCircle size={12} />
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === 'error' && Object.keys(errors).length === 0 && (
                  <p className="flex items-center gap-1.5 rounded-sm bg-terracotta-50 px-3 py-2.5 text-[13px] text-terracotta-600">
                    <AlertCircle size={14} />
                    Something went wrong. Please try again, or reach us on
                    WhatsApp.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-terracotta px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-terracotta-600 disabled:opacity-60 sm:w-auto"
                >
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                  {status !== 'sending' && <ArrowRight size={15} />}
                </button>
              </form>
            )}
          </div>

          {/* Details */}
          <div className="lg:col-span-5">
            <div className="rounded-md border border-stone bg-white p-7 sm:p-9">
              <h3 className="font-display text-xl text-ink">Our office</h3>

              <div className="mt-6 space-y-7">
                <div className="flex gap-4">
                  <MapPin size={17} className="mt-0.5 shrink-0 text-terracotta" />
                  <div>
                    <p className="text-[11px] uppercase tracking-eyebrow text-slate/60">
                      {site.office.name}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-slate">
                      {site.office.lines.map((line) => (
                        <React.Fragment key={line}>
                          {line}
                          <br />
                        </React.Fragment>
                      ))}
                    </p>
                    <p className="mt-2 flex items-center gap-1.5 text-[12px] text-slate/70">
                      <Clock size={12} className="text-terracotta" />
                      {site.office.hours}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 border-t border-stone pt-6">
                  <Phone size={17} className="mt-0.5 shrink-0 text-terracotta" />
                  <div>
                    <p className="text-[11px] uppercase tracking-eyebrow text-slate/60">
                      Phone
                    </p>
                    <a
                      href={site.phoneHref}
                      className="mt-1.5 block text-[14px] text-slate transition-colors hover:text-forest"
                    >
                      {site.phone}
                    </a>
                    <a
                      href={site.phoneAltHref}
                      className="mt-1 block text-[14px] text-slate transition-colors hover:text-forest"
                    >
                      {site.phoneAlt}
                      <span className="ml-2 text-[11px] uppercase tracking-eyebrow text-slate/50">
                        {site.phoneAltLabel}
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 overflow-hidden rounded-sm border border-stone">
                <iframe
                  title={`${site.name} — ${site.office.name} office`}
                  src={mapEmbed}
                  loading="lazy"
                  className="h-56 w-full"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={mapLink}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-forest transition-colors hover:text-terracotta"
              >
                Get directions on Google Maps
                <ArrowRight size={14} />
              </a>
            </div>

            <div className="mt-6 border border-stone bg-forest p-7 text-white sm:p-9">
              <p className="text-[11px] uppercase tracking-eyebrow text-terracotta">
                Response promise
              </p>
              <p className="mt-4 font-display text-xl leading-snug">
                One working day, every time.
              </p>
              <p className="mt-4 text-[14px] leading-relaxed text-white/65">
                If you write in outside office hours we will pick it up the next
                morning. Urgent, mid-trip issues go straight to the coordinator
                on your itinerary — call or WhatsApp rather than leaving a form.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

export default ContactPage;
