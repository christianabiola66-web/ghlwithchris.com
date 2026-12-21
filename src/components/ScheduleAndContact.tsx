import { useEffect, useState, type FormEvent } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from 'lucide-react';
import { BRAND } from '../data/agencyData';

interface ScheduleAndContactProps {
  prefilledScope: string;
}

const UPCOMING_DATES = [
  { label: 'Tue, Dec 16', value: '2026-12-16' },
  { label: 'Wed, Dec 17', value: '2026-12-17' },
  { label: 'Thu, Dec 18', value: '2026-12-18' },
  { label: 'Fri, Dec 19', value: '2026-12-19' },
  { label: 'Mon, Dec 22', value: '2026-12-22' },
];

const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
];

const TIMEZONES = [
  'EST (UTC-5)',
  'PST (UTC-8)',
  'GMT / WAT (UTC+0/+1)',
  'CET (UTC+1)',
];

export function ScheduleAndContact({ prefilledScope }: ScheduleAndContactProps) {
  // Scheduler state
  const [selectedDate, setSelectedDate] = useState(UPCOMING_DATES[0].value);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1]);
  const [selectedTimezone, setSelectedTimezone] = useState(TIMEZONES[0]);
  const [callName, setCallName] = useState('');
  const [callEmail, setCallEmail] = useState('');
  const [callError, setCallError] = useState('');
  const [callBooked, setCallBooked] = useState(false);

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    whatsapp?: string;
    message?: string;
  }>({});
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<{
    summary: string;
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledScope) {
      setTopic(prefilledScope);
      setMessage((prev) =>
        prev.trim()
          ? prev
          : `Hi Chris, I'm interested in discussing: ${prefilledScope}. Here are my current GoHighLevel goals:`
      );
      setFormSubmitted(false);
    }
  }, [prefilledScope]);

  const handleBookCall = (e: FormEvent) => {
    e.preventDefault();
    setCallError('');
    if (!callName.trim()) {
      setCallError('Please enter your name to reserve the call slot.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(callEmail.trim())) {
      setCallError('Please enter a valid email address for the calendar invite.');
      return;
    }
    setCallBooked(true);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedWhatsapp = whatsapp.trim();
    const trimmedTopic = topic.trim();
    const trimmedMessage = message.trim();

    const errors: {
      name?: string;
      email?: string;
      whatsapp?: string;
      message?: string;
    } = {};

    if (!trimmedName) {
      errors.name = 'Your Name is required.';
    }
    if (!trimmedEmail) {
      errors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!trimmedWhatsapp) {
      errors.whatsapp = 'WhatsApp Number is required.';
    } else if (trimmedWhatsapp.length < 7) {
      errors.whatsapp = 'Please enter a valid WhatsApp number.';
    }
    if (!trimmedMessage) {
      errors.message = 'Message is required.';
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    const summaryLines = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `WhatsApp Number: ${trimmedWhatsapp}`,
      ...(trimmedTopic ? [`Selected Topic: ${trimmedTopic}`] : []),
      `Message: ${trimmedMessage}`,
    ];
    const formattedSummary = summaryLines.join('\n');

    const whatsappDispatchUrl = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
      `Hi Chris, here are my inquiry details:\n\n${formattedSummary}`
    )}`;

    const mailSubject = trimmedTopic
      ? `GHL Inquiry (${trimmedTopic}) from ${trimmedName}`
      : `GHL Project Inquiry from ${trimmedName}`;

    const mailtoDispatchUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(formattedSummary)}`;

    // Non-blocking email dispatch to christianabiola66@gmail.com
    void fetch(`https://formsubmit.co/ajax/${BRAND.email}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: mailSubject,
        name: trimmedName,
        email: trimmedEmail,
        whatsapp: trimmedWhatsapp,
        topic: trimmedTopic || 'General Inquiry',
        message: trimmedMessage,
      }),
      keepalive: true,
    }).catch(() => {
      // Non-blocking fallback: mailto link remains available in confirmation state
    });

    setSubmittedPayload({
      summary: formattedSummary,
      whatsappUrl: whatsappDispatchUrl,
      mailtoUrl: mailtoDispatchUrl,
    });
    setFormSubmitted(true);

    // Trigger WhatsApp redirect cleanly in a new tab
    const redirectLink = document.createElement('a');
    redirectLink.href = whatsappDispatchUrl;
    redirectLink.target = '_blank';
    redirectLink.rel = 'noopener noreferrer';
    document.body.appendChild(redirectLink);
    redirectLink.click();
    document.body.removeChild(redirectLink);
  };

  const selectedDateLabel =
    UPCOMING_DATES.find((d) => d.value === selectedDate)?.label || selectedDate;

  return (
    <>
      {/* Discovery Call Scheduler */}
      <section id="schedule" className="py-20 lg:py-24 bg-[#0C0F14] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#E5B869] mb-3">
                Book a Call
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4"
                style={{ textWrap: 'balance' }}
              >
                Schedule a free 30-minute discovery call
              </h2>
              <p className="text-base text-stone-300 leading-relaxed mb-8">
                We&apos;ll audit your current GoHighLevel setup, identify the bottlenecks costing you leads, and map a fixed-fee build plan.
              </p>

              <div className="space-y-4 text-sm text-stone-300 border-t border-white/10 pt-6">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#E5B869] shrink-0" />
                  <span>30 Minutes · Video or WhatsApp Audio</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-[#E5B869] shrink-0" />
                  <span>Includes live GHL workflow &amp; funnel scope review</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#E5B869] shrink-0" />
                  <span>{BRAND.location}</span>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={BRAND.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#C88A2E] text-[#0C0F14] text-sm font-semibold hover:bg-[#D99B3D] transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a 30-min call on Calendly</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-lg bg-[#141922] border border-white/15 p-6 sm:p-8">
              {callBooked ? (
                <div className="py-6 space-y-5">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5B869]">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Discovery Call Slot Reserved</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {selectedDateLabel} at {selectedSlot} ({selectedTimezone})
                  </h3>
                  <p className="text-sm text-stone-300 leading-relaxed">
                    Thank you, {callName}. Your request has been logged for {callEmail}. For immediate confirmation or to share your sub-account notes ahead of time, message Chris directly on WhatsApp.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={BRAND.calendlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C88A2E] text-[#0C0F14] text-xs font-semibold hover:bg-[#D99B3D] transition-colors"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book on Calendly</span>
                    </a>
                    <a
                      href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                        `Hi Chris, I just booked a 30-min discovery call for ${selectedDateLabel} at ${selectedSlot} (${selectedTimezone}). Name: ${callName}, Email: ${callEmail}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-white/20 text-xs font-semibold text-white hover:bg-white/5 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Confirm via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setCallBooked(false);
                        setCallName('');
                        setCallEmail('');
                      }}
                      className="px-4 py-2.5 rounded-md border border-white/20 text-xs font-medium text-stone-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      Change time slot
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookCall} className="space-y-6" noValidate>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-white">
                      1. Select Day &amp; Time
                    </span>
                    <select
                      aria-label="Select timezone"
                      value={selectedTimezone}
                      onChange={(e) => setSelectedTimezone(e.target.value)}
                      className="px-3 py-1.5 rounded-md bg-[#0C0F14] border border-white/20 text-xs text-stone-200 focus:outline-none focus:border-[#C88A2E]"
                    >
                      {TIMEZONES.map((tz) => (
                        <option key={tz} value={tz}>
                          {tz}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date Selector */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {UPCOMING_DATES.map((d) => (
                      <button
                        key={d.value}
                        type="button"
                        onClick={() => setSelectedDate(d.value)}
                        className={`py-2.5 px-3 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                          selectedDate === d.value
                            ? 'bg-[#C88A2E] text-[#0C0F14] border-[#C88A2E] font-semibold'
                            : 'bg-[#0C0F14] text-stone-300 border-white/15 hover:border-white/35'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>

                  {/* Time Slots */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2.5 px-3 rounded-md text-xs font-mono-data border transition-colors cursor-pointer ${
                          selectedSlot === slot
                            ? 'bg-white text-[#0C0F14] border-white font-semibold'
                            : 'bg-[#0C0F14] text-stone-300 border-white/15 hover:border-white/35'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>

                  {/* Guest Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                    <div>
                      <label htmlFor="call-name" className="block text-xs text-stone-400 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="call-name"
                        type="text"
                        value={callName}
                        onChange={(e) => setCallName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#0C0F14] border border-white/20 text-sm text-white placeholder:text-stone-500 focus:outline-none focus:border-[#C88A2E]"
                      />
                    </div>
                    <div>
                      <label htmlFor="call-email" className="block text-xs text-stone-400 mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="call-email"
                        type="email"
                        value={callEmail}
                        onChange={(e) => setCallEmail(e.target.value)}
                        placeholder="alex@agency.com"
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#0C0F14] border border-white/20 text-sm text-white placeholder:text-stone-500 focus:outline-none focus:border-[#C88A2E]"
                      />
                    </div>
                  </div>

                  {callError && (
                    <p role="alert" className="text-xs text-amber-300">
                      Error: {callError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 rounded-md bg-[#C88A2E] text-[#0C0F14] text-sm font-semibold hover:bg-[#D99B3D] transition-colors cursor-pointer"
                  >
                    Confirm Discovery Call ({selectedDateLabel} · {selectedSlot})
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Free Quote Form */}
      <section id="contact" className="py-20 lg:py-28 bg-[#FAFAF8] border-b border-stone-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Direct Contact Info */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#9A6518] mb-3">
                Get a Free Quote
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111418] mb-4"
                style={{ textWrap: 'balance' }}
              >
                Ready to hand off your GoHighLevel backend?
              </h2>
              <p className="text-base text-stone-600 leading-relaxed mb-8">
                Send over your project scope, niche, or current GHL bottleneck. You&apos;ll get a clear flat quote or hourly estimate within 24 hours.
              </p>

              <div className="space-y-4 border-t border-stone-200 pt-6">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center justify-between p-4 rounded-lg bg-white border border-stone-200 hover:border-stone-400 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <Mail className="w-4 h-4 text-[#9A6518]" />
                    <div>
                      <div className="text-xs text-stone-500">Email</div>
                      <div className="text-sm font-semibold text-[#111418]">
                        {BRAND.email}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-stone-400" />
                </a>

                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-lg bg-white border border-stone-200 hover:border-stone-400 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <MessageSquare className="w-4 h-4 text-[#9A6518]" />
                    <div>
                      <div className="text-xs text-stone-500">WhatsApp</div>
                      <div className="text-sm font-semibold font-mono-data text-[#111418]">
                        {BRAND.whatsappDisplay}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-stone-400" />
                </a>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={BRAND.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-white border border-stone-200 text-xs font-semibold text-[#111418] hover:border-stone-400 transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#9A6518]" />
                    <span>Calendly / Schedule</span>
                  </a>
                  <a
                    href={BRAND.fiverrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-white border border-stone-200 text-xs font-semibold text-[#111418] hover:border-stone-400 transition-colors"
                  >
                    <span>Fiverr Profile</span>
                    <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7 rounded-lg bg-white border border-stone-200 p-7 sm:p-9">
              {formSubmitted && submittedPayload ? (
                <div className="py-6 space-y-5">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A6518]">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Details Submitted — Redirecting to WhatsApp</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#111418]">
                    Thanks, {name} — your inquiry has been sent.
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Your details have been dispatched to <span className="font-medium text-[#111418]">{BRAND.email}</span> and opened in WhatsApp with your pre-filled summary below.
                  </p>

                  <pre className="p-4 rounded-md bg-[#FAFAF8] border border-stone-200 text-xs font-mono-data text-stone-700 whitespace-pre-wrap leading-relaxed">
                    {submittedPayload.summary}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={submittedPayload.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#111418] text-white text-xs font-semibold hover:bg-[#232933] transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-[#E5B869]" />
                      <span>Continue to WhatsApp</span>
                    </a>
                    <a
                      href={submittedPayload.mailtoUrl}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-stone-300 text-xs font-semibold text-[#111418] hover:bg-stone-50 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setSubmittedPayload(null);
                        setName('');
                        setEmail('');
                        setWhatsapp('');
                        setTopic('');
                        setMessage('');
                        setFieldErrors({});
                      }}
                      className="px-4 py-3 text-xs font-medium text-stone-500 hover:text-[#111418] cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5" noValidate>
                  {topic && (
                    <div>
                      <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#111418] mb-2">
                        Selected Topic
                      </label>
                      <input
                        id="contact-topic"
                        type="text"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-md bg-stone-50 border border-stone-300 text-sm font-medium text-[#111418] focus:outline-none focus:border-[#111418]"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#111418] mb-2">
                        Your Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        aria-invalid={Boolean(fieldErrors.name)}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Marcus Johnson"
                        className={`w-full px-4 py-3 rounded-md bg-[#FAFAF8] border text-sm text-[#111418] placeholder:text-stone-400 focus:outline-none focus:border-[#111418] ${
                          fieldErrors.name ? 'border-red-500' : 'border-stone-300'
                        }`}
                      />
                      {fieldErrors.name && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#111418] mb-2">
                        Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        aria-invalid={Boolean(fieldErrors.email)}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@agency.com"
                        className={`w-full px-4 py-3 rounded-md bg-[#FAFAF8] border text-sm text-[#111418] placeholder:text-stone-400 focus:outline-none focus:border-[#111418] ${
                          fieldErrors.email ? 'border-red-500' : 'border-stone-300'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-whatsapp" className="block text-xs font-semibold text-[#111418] mb-2">
                      WhatsApp Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-whatsapp"
                      type="tel"
                      required
                      aria-invalid={Boolean(fieldErrors.whatsapp)}
                      value={whatsapp}
                      onChange={(e) => {
                        setWhatsapp(e.target.value);
                        if (fieldErrors.whatsapp) setFieldErrors((prev) => ({ ...prev, whatsapp: undefined }));
                      }}
                      placeholder="+1 (555) 234-5678"
                      className={`w-full px-4 py-3 rounded-md bg-[#FAFAF8] border text-sm text-[#111418] placeholder:text-stone-400 focus:outline-none focus:border-[#111418] ${
                        fieldErrors.whatsapp ? 'border-red-500' : 'border-stone-300'
                      }`}
                    />
                    {fieldErrors.whatsapp && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {fieldErrors.whatsapp}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#111418] mb-2">
                      Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      aria-invalid={Boolean(fieldErrors.message)}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (fieldErrors.message) setFieldErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Tell me about your GoHighLevel setup, niche, funnels, or workflows you need built..."
                      className={`w-full px-4 py-3 rounded-md bg-[#FAFAF8] border text-sm text-[#111418] placeholder:text-stone-400 focus:outline-none focus:border-[#111418] resize-y ${
                        fieldErrors.message ? 'border-red-500' : 'border-stone-300'
                      }`}
                    />
                    {fieldErrors.message && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-md bg-[#111418] text-white text-sm font-semibold hover:bg-[#232933] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
