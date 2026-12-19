import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const number = import.meta.env.VITE_WHATSAPP_NUMBER || '919082414531';
  const text = encodeURIComponent(
    'Hello Passport Expert, I would like a free consultation regarding documentation assistance.'
  );

  return (
    <a
      href={`https://wa.me/${number}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Passport Expert"
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 min-h-[48px] px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-elevated ring-4 ring-emerald-500/20 transition-all hover:scale-105 active:scale-95"
    >
      <MessageCircle className="w-5 h-5 fill-current" />
      <span className="hidden sm:inline">WhatsApp Expert</span>
    </a>
  );
}
