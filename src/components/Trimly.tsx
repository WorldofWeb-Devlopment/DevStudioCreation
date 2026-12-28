import { ArrowUpRight, ArrowLeft, Scissors, Check, MessageCircle } from 'lucide-react';
import { trimly } from '../data/trimly';
import { trackProjectView, trackSocialClick } from '../utils/analytics';

const appointments = [
  ['10:00', 'Beard sculpt', 'Walk-in'],
  ['11:45', 'Signature haircut', 'Online'],
  ['13:00', 'Lunch break', 'Blocked'],
  ['14:30', 'Haircut & beard', 'Online'],
];

// Illustrative device previews use sample appointments only.
function Preview() {
  return (
    <div role="img" aria-label="Sample Trimly schedule on a laptop and haircut time selection on a phone"
      className="relative overflow-hidden bg-[#cdebed] text-[#192d32] rounded-2xl aspect-[1.44] [container-type:inline-size]"
      style={{ backgroundImage: 'radial-gradient(#709da550 1px,transparent 1px)', backgroundSize: '13px 13px' }}>
      <div aria-hidden="true" className="absolute inset-0 text-[2cqw]">
        <div className="absolute left-[7%] top-[15%] w-[80%] rounded-[2cqw] border-[1.25cqw] border-[#152032] bg-[#f7fcfd] overflow-hidden shadow-xl">
          <div className="flex items-center bg-[#202d48] px-[3cqw] py-[2cqw] text-white">
            <b className="tracking-widest text-[#f5fa16]">TRIMLY</b>
            <span className="ml-[5cqw]">Schedule</span><span className="ml-[3cqw] opacity-75">Services</span>
          </div>
          <div className="px-[3cqw] py-[2.5cqw]">
            <b className="block text-[3cqw] mb-[1.5cqw]">Today's schedule</b>
            {appointments.map(([time, label, source]) => (
              <div key={time} className="flex items-center border-t border-slate-200 h-[6.3cqw]">
                <span className="font-mono w-[10cqw]">{time}</span>
                <b className="w-[23cqw]">{label}</b>
                <span className="bg-[#d5edf0] rounded-full px-[1.5cqw]">{source}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute left-[3%] top-[78%] h-[2.1cqw] w-[88%] rounded-b-full bg-gradient-to-b from-slate-400 to-slate-600 shadow-lg" />
        <div className="absolute right-[7%] bottom-[8%] w-[28%] rounded-[4cqw] border-[1.25cqw] border-[#111827] bg-white px-[2cqw] pb-[2.5cqw] shadow-2xl">
          <div className="w-[40%] h-[1.2cqw] bg-[#111827] mx-auto rounded-b-full mb-[2.6cqw]" />
          <Scissors className="w-[4cqw] h-[4cqw] mb-[1cqw]" />
          <b className="text-[2.7cqw] leading-tight block">Signature haircut</b>
          <p className="my-[1.5cqw]">30 min · ₹600</p>
          <div className="grid grid-cols-2 gap-[1cqw]">
            {['10:30','11:45','12:15','15:00'].map(time => (
              <span key={time} className={'text-center py-[1cqw] rounded-[1cqw] ' + (time === '11:45' ? 'bg-[#202d48] text-white' : 'bg-[#d5edf0]')}>{time}</span>
            ))}
          </div>
          <b className="block rounded-[1cqw] bg-[#f5fa16] text-center mt-[2cqw] py-[1.5cqw]">Continue →</b>
        </div>
      </div>
    </div>
  );
}

export function TrimlyFeature({ study = false }: { study?: boolean }) {
  const Title = study ? 'h1' : 'h3';
  return (
    <article id="trimly" className="scroll-mt-28 grid items-center gap-6 rounded-3xl bg-[#202d48] p-4 text-white sm:p-6 min-[900px]:grid-cols-2">
      <Preview />
      <div className="px-1 pb-2 min-[900px]:px-3">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#f5fa16]">Full-stack application</p>
        <Title className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Trimly</Title>
        <p className="mt-2 font-semibold">Salon booking &amp; management</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-200">Customers scan a QR code and choose a time. The salon sees each appointment alongside walk-ins and breaks.</p>
        <p className="my-5 text-xs leading-6 text-[#b8dde1]">React · TypeScript · Tailwind CSS · Supabase · PostgreSQL</p>
        <div className="flex flex-wrap gap-3 text-sm font-bold">
          <a href={trimly.demo} target="_blank" rel="noopener noreferrer" onClick={() => trackProjectView('Trimly demo')}
            className="inline-flex items-center gap-2 rounded-full bg-[#f5fa16] px-5 py-3 text-[#192d32] hover:bg-white">Live demo <ArrowUpRight size={16} /></a>
          {!study && <a href={trimly.canonicalPath} onClick={() => trackProjectView('Trimly')}
            className="rounded-full border border-white/60 px-5 py-3 hover:bg-white/10">View case study</a>}
        </div>
      </div>
    </article>
  );
}

export function TrimlyStudy() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-32 pb-20">
      <a href="/#trimly" className="inline-flex gap-2 items-center mb-6 font-semibold"><ArrowLeft size={17} /> Back to our work</a>
      <TrimlyFeature study />
      <section className="mx-auto max-w-3xl py-12">
        <h2 className="text-3xl font-bold tracking-tight">One chair, two ways to book</h2>
        <p className="mt-4 leading-7">A barber takes a walk-in at 11:30 while a customer checks availability online. How do you keep both people from booking the same chair? We built Trimly around a single schedule shared by the booking page and the owner dashboard.</p>
        {[
          ['Booking by phone camera', 'A counter QR code or WhatsApp link opens the salon’s booking page. Customers compare prices and durations, pick a slot and get a booking reference without creating an account.'],
          ['A shared calendar', 'The owner can add walk-ins, enter phone bookings and block time for breaks. PostgreSQL checks for overlapping appointments when a booking is saved, even if two people pick the same time.'],
          ['Finding a booking', 'Owners can search by booking reference, customer name or phone number. The dashboard shows appointments and expected revenue for the selected day.'],
        ].map(([heading, body]) => (
          <div key={heading} className="flex gap-4 border-t border-black/15 mt-6 pt-6">
            <Check className="shrink-0 mt-1 text-orange-700" size={20} />
            <div><h3 className="font-bold text-lg">{heading}</h3><p className="mt-1 leading-7 text-neutral-700">{body}</p></div>
          </div>
        ))}
      </section>
      <section className="rounded-3xl bg-[#d5edf0] text-center px-5 py-10 text-[#192d32]">
        <h2 className="text-2xl font-bold">Need a booking app for your business?</h2>
        <p className="mt-2">Tell us how you handle appointments today.</p>
        <a href={trimly.enquiry} target="_blank" rel="noopener noreferrer" onClick={() => trackSocialClick('whatsapp', 'trimly_case_study')}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#202d48] px-5 py-3 text-white font-bold text-sm"><MessageCircle size={18} /> Get a free consultation</a>
      </section>
    </div>
  );
}
