import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { trackSocialClick } from '../utils/analytics';

export const whatsappUrl = 'https://wa.me/919360108256?text=Hi%20DevStudioCreations%2C%20I%20would%20like%20a%20project%20quote.';

export const WhatsAppIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 00-3.48-8.413z" />
  </svg>
);

export function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') close();
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={container} className="fixed left-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 sm:left-6">
      <button
        ref={trigger}
        type="button"
        aria-label={open ? 'Hide WhatsApp chat' : 'Show WhatsApp chat'}
        aria-expanded={open}
        aria-controls="whatsapp-panel"
        onClick={() => setOpen(!open)}
        className="grid size-14 cursor-pointer place-items-center rounded-full bg-white text-[#128C48] shadow-lg ring-1 ring-black/5 motion-safe:transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="size-8" />
      </button>
      <section
        id="whatsapp-panel"
        aria-label="Chat with DevStudioCreations"
        inert={!open}
        className={`absolute bottom-full left-0 mb-3 max-h-[calc(100dvh-7rem-env(safe-area-inset-bottom))] w-[min(22rem,calc(100vw-2rem))] origin-bottom-left overflow-y-auto rounded-2xl bg-white shadow-2xl ring-1 ring-black/10 motion-safe:transition motion-safe:duration-200 ${open ? 'opacity-100' : 'pointer-events-none translate-y-2 scale-95 opacity-0'}`}
      >
        <div className="flex items-center gap-3 bg-[#075e54] py-4 pr-1 pl-4 text-white">
          <img src="/assets/brand-logo.png" alt="" width="50" height="36" className="w-12 rounded-lg" />
          <div className="flex-1">
            <strong className="text-sm sm:text-base">DevStudioCreations</strong>
            <p className="text-xs text-white/90">Chat with us on WhatsApp</p>
          </div>
          <button type="button" aria-label="Close chat" onClick={close} className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/10">
            <X size={20} />
          </button>
        </div>
        <div className="bg-[#efeae2] p-5">
          <div className="w-fit rounded-xl rounded-tl-none bg-white px-4 py-3 text-sm leading-6 shadow-sm">
            <p className="font-semibold">Let's bring your ideas to life! 🚀</p>
            <p>Get in touch with our team.</p>
          </div>
        </div>
        <div className="p-4">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
            onClick={() => trackSocialClick('whatsapp')}
            className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#118143] text-sm font-bold text-white hover:bg-[#096534]">
            <WhatsAppIcon className="size-5" /> Start Chat
          </a>
        </div>
      </section>
    </div>
  );
}
