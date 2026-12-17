import { useEffect } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Mail,
  MessageSquare,
  Send,
  X,
} from 'lucide-react';
import { BRAND } from '../data/agencyData';

interface ContactChannelModalProps {
  isOpen: boolean;
  contextLabel: string;
  onClose: () => void;
  onUseContactForm: (contextLabel: string) => void;
}

export function ContactChannelModal({
  isOpen,
  contextLabel,
  onClose,
  onUseContactForm,
}: ContactChannelModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const topic = contextLabel || 'Free Quote';
  const whatsappText = `Hi Chris, I'm reaching out regarding: ${topic}. Can we discuss my GoHighLevel backend needs?`;
  const whatsappHref = `${BRAND.whatsappUrl}?text=${encodeURIComponent(whatsappText)}`;

  const mailSubject = `GoHighLevel Inquiry — ${topic}`;
  const mailBody = `Hi Chris,\n\nI'm reaching out regarding: ${topic}.\n\nHere are a few details about my GoHighLevel setup and goals:\n`;
  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    mailSubject
  )}&body=${encodeURIComponent(mailBody)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-channel-title"
      aria-describedby="contact-channel-subtitle"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl bg-[#111114] text-white border border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#16161a] border-b border-white/10 flex items-start justify-between gap-4">
          <div>
            <div className="text-[11px] font-semibold tracking-widest uppercase text-[#E5B869] mb-1.5">
              Topic: {topic}
            </div>
            <h3
              id="contact-channel-title"
              className="font-display text-xl sm:text-2xl font-semibold text-white"
            >
              How would you like to reach Chris?
            </h3>
            <p
              id="contact-channel-subtitle"
              className="text-sm text-stone-400 mt-1"
            >
              Choose your preferred channel — I typically reply within 24 hours.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close contact channel modal"
            onClick={onClose}
            className="p-2 rounded-md text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Channel Choices */}
        <div className="p-6 space-y-4">
          {/* Option 1: WhatsApp */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="group block p-5 rounded-lg bg-[#16161a] border border-white/10 hover:border-[#C88A2E] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2E]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-[#C88A2E]/15 border border-[#C88A2E]/30 text-[#E5B869] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="font-display text-lg font-semibold text-white group-hover:text-[#E5B869] transition-colors">
                      WhatsApp
                    </span>
                    <span className="font-mono-data text-xs text-stone-400">
                      {BRAND.whatsappDisplay}
                    </span>
                  </div>
                  <p className="text-sm text-stone-400 mt-1 leading-relaxed">
                    Fast chat for quick quotes, project details, and direct replies.
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-stone-500 group-hover:text-[#E5B869] shrink-0 mt-1 transition-colors" />
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-[#E5B869]">
              <span>Open WhatsApp Chat</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </div>
          </a>

          {/* Option 2: Email */}
          <div className="p-5 rounded-lg bg-[#16161a] border border-white/10 hover:border-white/25 transition-colors duration-150">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-md bg-white/5 border border-white/15 text-stone-200 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="font-display text-lg font-semibold text-white">
                    Email
                  </span>
                  <span className="font-mono-data text-xs text-stone-400 break-all">
                    {BRAND.email}
                  </span>
                </div>
                <p className="text-sm text-stone-400 mt-1 leading-relaxed">
                  Best for detailed project scopes, specs, or attachments.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center gap-3">
              <a
                href={mailtoHref}
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#C88A2E] text-[#0b0b0c] text-xs font-semibold hover:bg-[#D99B3D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Launch Email App</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onUseContactForm(topic);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/5 border border-white/15 text-xs font-semibold text-stone-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2E]"
              >
                <Send className="w-3.5 h-3.5 text-[#E5B869]" />
                <span>Use Send a Message Form</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
