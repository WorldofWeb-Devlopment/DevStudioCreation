import { useEffect, useRef, useState } from 'react';
import {
  Camera, Heart, IceCreamCone, Music, Pizza, Rocket, Send, Smile, Sparkles,
  Star, Sun, X,
} from 'lucide-react';
import { trackSocialClick } from '../utils/analytics';

export const whatsappUrl = 'https://wa.me/919360108256?text=Hi%20DevStudioCreations%2C%20I%20would%20like%20a%20project%20quote.';

export const WhatsAppIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 00-3.48-8.413z" />
  </svg>
);

function ChatWallpaper() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full text-[#827668]/25">
      <defs>
        <pattern id="chat-doodles" width="176" height="124" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
          <g fill="none" stroke="currentColor">
            <path d="M5 11h6m-3-3v6m62 16h6m-3-3v6m25 66h7m-3-4v8M15 82h8m-4-4v8" />
            <circle cx="38" cy="43" r="4" /><circle cx="128" cy="66" r="3" />
            <circle cx="90" cy="8" r="3" /><circle cx="158" cy="22" r="5" />
            <circle cx="65" cy="111" r="4" /><circle cx="7" cy="107" r="3" />
          </g>
          <Camera x="22" y="6" size={30} strokeWidth={0.9} />
          <Heart x="56" y="7" size={16} strokeWidth={1.5} />
          <Rocket x="101" y="5" size={36} strokeWidth={0.8} />
          <Smile x="3" y="38" size={25} strokeWidth={1} />
          <Pizza x="47" y="40" size={32} strokeWidth={0.9} />
          <Music x="87" y="48" size={21} strokeWidth={1.2} />
          <Sun x="137" y="34" size={34} strokeWidth={0.8} />
          <Send x="26" y="86" size={27} strokeWidth={1} />
          <Star x="76" y="77" size={18} strokeWidth={1.3} />
          <IceCreamCone x="112" y="75" size={36} strokeWidth={0.8} />
          <Sparkles x="151" y="94" size={18} strokeWidth={1.3} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#chat-doodles)" />
    </svg>
  );
}

export function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState('');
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
        onClick={() => {
          if (!open) setTime(new Date().toTimeString().slice(0, 5));
          setOpen(!open);
        }}
        className="relative grid size-[60px] cursor-pointer place-items-center rounded-full bg-white text-[#31d451] shadow-lg ring-1 ring-black/5 motion-safe:transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="size-8" />
        {!time && <span aria-hidden="true" className="absolute top-1 right-1 size-2.5 rounded-full bg-red-600" />}
      </button>
      <section
        id="whatsapp-panel"
        aria-label="Chat with DevStudioCreations"
        inert={!open}
        className={`absolute bottom-full left-0 mb-5 max-h-[calc(100dvh-7rem-env(safe-area-inset-bottom))] w-[min(360px,calc(100vw-2rem))] origin-bottom-left overflow-y-auto rounded-[10px] bg-white shadow-2xl ring-1 ring-black/10 motion-safe:transition motion-safe:duration-200 ${open ? 'opacity-100' : 'pointer-events-none translate-y-2 scale-95 opacity-0'}`}
      >
        <div className="relative flex min-h-[100px] items-center gap-4 bg-[#095e54] px-5 text-white">
          <div className="relative shrink-0">
            <img src="/assets/brand-logo.png" alt="" width="52" height="52"
              className="size-[52px] rounded-full bg-[#212121] object-contain p-1.5" />
            <span aria-hidden="true" className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-[#095e54] bg-[#57dc07]" />
          </div>
          <div className="min-w-0 break-words">
            <strong className="text-base font-extrabold">DevStudioCreations</strong>
            <p className="mt-0.5 text-[13px] font-bold">Typically replies within a day</p>
          </div>
          <button type="button" aria-label="Close chat" onClick={close}
            className="absolute top-0 right-0 grid size-10 cursor-pointer place-items-center text-white/50 hover:text-white">
            <X size={15} strokeWidth={3} />
          </button>
        </div>
        <div className="relative overflow-hidden bg-[#e8dfd6] pt-6 pr-5 pb-5 pl-8">
          <ChatWallpaper />
          <div className="relative w-fit rounded-lg rounded-tl-none bg-white px-3.5 pt-2 pb-0.5 text-[14px] leading-5 font-bold text-[#141414] shadow-sm">
            <svg aria-hidden="true" className="absolute top-0 -left-3 text-white" width="13" height="15">
              <path fill="currentColor" d="M13 0H2Q-1 0 1 3L13 15Z" />
            </svg>
            <p className="mb-0.5 text-[#888]">DevStudioCreations</p>
            <p>Let's bring your ideas to life! 🚀</p>
            <p className="mt-4">Get in touch with our team.</p>
            <time className="mt-1 -mr-2 block text-right text-xs leading-4 font-semibold text-[#858585]">{time}</time>
          </div>
        </div>
        <div className="p-5">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
            onClick={() => trackSocialClick('whatsapp')}
            className="flex h-9 items-center justify-center gap-2 rounded-full bg-[#4dcc5b] text-[14px] font-extrabold text-white hover:bg-[#229a42]">
            <WhatsAppIcon className="size-4" /> Start Chat
          </a>
        </div>
      </section>
    </div>
  );
}
