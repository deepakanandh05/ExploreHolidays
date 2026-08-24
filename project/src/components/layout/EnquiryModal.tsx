import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Check,
  MessageCircle,
  AlertCircle,
  Copy,
  Mail,
  Phone,
} from 'lucide-react';
import { useEnquiry } from '../../context/EnquiryContext';
import { site, whatsappLink } from '../../data/site';

interface FormState {
  name: string;
  phone: string;
  email: string;
  date: string;
  pax: string;
  message: string;
}

const emptyForm: FormState = {
  name: '',
  phone: '',
  email: '',
  date: '',
  pax: '2',
  message: '',
};

const field =
  'w-full rounded-sm border border-stone bg-white px-3.5 py-3 text-sm text-ink placeholder:text-slate/40 focus:border-forest focus:outline-none transition-colors';

const label = 'mb-1.5 block text-[11px] uppercase tracking-eyebrow text-slate/70';

/**
 * The whole enquiry, as one plain-text WhatsApp message.
 *
 * Nothing here is sent by us — wa.me can only open WhatsApp with a draft
 * already typed, which the customer then has to press send on. Actually
 * delivering a message from our side would need the WhatsApp Business Cloud
 * API, a verified sender and approved templates.
 */
const buildMessage = (f: FormState, subject: string | null) =>
  [
    `Hi ${site.shortName}, I'd like to enquire about a trip.`,
    '',
    subject ? `Regarding: ${subject}` : null,
    `Name: ${f.name.trim()}`,
    `Phone: ${f.phone.trim()}`,
    f.email.trim() ? `Email: ${f.email.trim()}` : null,
    f.date ? `Travel date: ${f.date}` : null,
    `Travellers: ${f.pax}`,
    f.message.trim() ? `Notes: ${f.message.trim()}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

const mailtoLink = (message: string, subject: string | null) =>
  `mailto:${site.email}?subject=${encodeURIComponent(
    subject ? `Enquiry — ${subject}` : 'Trip enquiry'
  )}&body=${encodeURIComponent(message)}`;

const EnquiryModal: React.FC = () => {
  const { isOpen, subject, close } = useEnquiry();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [handoff, setHandoff] = useState<{
    message: string;
    /** The pop-up never opened — the customer has to click through manually. */
    blocked: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setErrors({});
      setHandoff(null);
      setCopied(false);
    }
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    if (isOpen) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, close]);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name';
    if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim()))
      next.phone = 'Enter a valid phone number';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('error');
      return;
    }

    const message = buildMessage(form, subject);

    // Opened synchronously, still inside the click that submitted the form.
    // Anything awaited before this point breaks the user-gesture chain and
    // Safari blocks the tab.
    const win = window.open(whatsappLink(message), '_blank', 'noopener');

    setHandoff({ message, blocked: !win });
    setStatus('sent');
  };

  // Kept for the "send again" link on the confirmation panel — the form is
  // deliberately not cleared, so a blocked pop-up can still be retried.
  const waMessage = handoff?.message ?? buildMessage(form, subject);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={close}
          className="fixed inset-0 z-[90] flex items-end justify-center bg-forest-700/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Enquiry form"
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-lg bg-white sm:rounded-md"
          >
            <div className="flex items-start justify-between gap-6 border-b border-stone p-6 sm:p-8">
              <div>
                <p className="eyebrow">Enquiry</p>
                <h2 className="mt-2 font-display text-2xl leading-tight text-ink">
                  {status === 'sent' ? 'Thank you' : 'Tell us about your trip'}
                </h2>
                {subject && status !== 'sent' && (
                  <p className="mt-2 text-[13px] text-slate">
                    Regarding{' '}
                    <span className="text-forest">{subject}</span>
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="-mr-2 -mt-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate transition-colors hover:bg-shell hover:text-forest"
              >
                <X size={18} />
              </button>
            </div>

            {status === 'sent' ? (
              <div className="p-6 sm:p-8">
                <div className="text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-50 text-forest">
                    <Check size={24} />
                  </span>
                  <p className="mt-6 text-[15px] leading-relaxed text-slate">
                    {handoff?.blocked
                      ? 'Your browser blocked the WhatsApp tab. Open it with the button below — your details are already typed out.'
                      : 'WhatsApp should have opened in a new tab with your details already typed out. Press send there and we have got it.'}
                  </p>
                </div>

                <a
                  href={whatsappLink(waMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 flex items-center justify-center gap-2 rounded-sm bg-forest px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-forest-600"
                >
                  <MessageCircle size={15} />
                  {handoff?.blocked ? 'Open WhatsApp' : 'Open WhatsApp again'}
                </a>

                {/* Desktop customers without WhatsApp on this machine end up on
                    the QR login page, so they need a way out that is not
                    WhatsApp at all. */}
                <p className="mt-7 border-t border-stone pt-6 text-center text-[12px] uppercase tracking-eyebrow text-slate/60">
                  No WhatsApp on this device?
                </p>

                <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(waMessage);
                        setCopied(true);
                      } catch {
                        setCopied(false);
                      }
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-stone px-4 py-3 text-[13px] font-medium text-forest transition-colors hover:border-forest"
                  >
                    <Copy size={14} />
                    {copied ? 'Copied' : 'Copy details'}
                  </button>

                  <a
                    href={mailtoLink(waMessage, subject)}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-stone px-4 py-3 text-[13px] font-medium text-forest transition-colors hover:border-forest"
                  >
                    <Mail size={14} />
                    Email it
                  </a>

                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-stone px-4 py-3 text-[13px] font-medium text-forest transition-colors hover:border-forest"
                  >
                    <Phone size={14} />
                    Call us
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-8">
                <div>
                  <label className={label} htmlFor="enq-name">
                    Your name *
                  </label>
                  <input
                    id="enq-name"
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

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={label} htmlFor="enq-phone">
                      Phone *
                    </label>
                    <input
                      id="enq-phone"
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

                  <div>
                    <label className={label} htmlFor="enq-email">
                      Email
                    </label>
                    <input
                      id="enq-email"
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
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={label} htmlFor="enq-date">
                      Approximate travel date
                    </label>
                    <input
                      id="enq-date"
                      type="date"
                      className={field}
                      value={form.date}
                      onChange={(e) => update('date', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className={label} htmlFor="enq-pax">
                      Travellers
                    </label>
                    <select
                      id="enq-pax"
                      className={field}
                      value={form.pax}
                      onChange={(e) => update('pax', e.target.value)}
                    >
                      {['1', '2', '3-4', '5-8', '9-20', '20+'].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={label} htmlFor="enq-message">
                    Anything we should know
                  </label>
                  <textarea
                    id="enq-message"
                    rows={3}
                    className={`${field} resize-none`}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Pace, budget, who's travelling, must-sees…"
                  />
                </div>

                {status === 'error' && Object.keys(errors).length === 0 && (
                  <p className="flex items-center gap-1.5 rounded-sm bg-terracotta-50 px-3 py-2.5 text-[13px] text-terracotta-600">
                    <AlertCircle size={14} />
                    Something went wrong. Please try again or use WhatsApp.
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-terracotta px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-terracotta-600"
                  >
                    <MessageCircle size={15} />
                    Send on WhatsApp
                  </button>

                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-stone px-6 py-3.5 text-sm font-medium text-forest transition-colors hover:border-forest"
                  >
                    <Phone size={15} />
                    Call
                  </a>
                </div>

                <p className="pt-1 text-center text-[11px] text-slate/60">
                  Opens WhatsApp with your details filled in — you press send.
                  We reply within one working day.
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default EnquiryModal;
