import type { Metadata } from 'next';
import { BookingsSidebar } from '@/components/bookings/BookingsSidebar';
import { UnavailableDaysPanel } from '@/components/bookings/UnavailableDaysPanel';

export const metadata: Metadata = {
  title: 'Availability | Creators.app',
  description: 'Set your booking availability and call prices.',
};

type SmallIconName = 'back' | 'calendar' | 'clock' | 'plus' | 'chevron' | 'video' | 'phone' | 'check' | 'info';

function SmallIcon({ name, className = '' }: { name: SmallIconName; className?: string }) {
  const paths: Record<SmallIconName, React.ReactNode> = {
    back: <path d="m15 18-6-6 6-6M9 12h11" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    video: <><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3" /></>,
    phone: <path d="M7 3H5a2 2 0 0 0-2 2 16 16 0 0 0 16 16 2 2 0 0 0 2-2v-2l-5-2-2 2a12 12 0 0 1-6-6l2-2-3-5Z" />,
    check: <path d="m5 12 4 4L19 6" />,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
  };

  return (
    <svg aria-hidden="true" className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

const days = [
  { day: 'Monday', active: true },
  { day: 'Tuesday', active: true },
  { day: 'Wednesday', active: true },
  { day: 'Thursday', active: true },
  { day: 'Friday', active: true },
  { day: 'Saturday', active: false },
  { day: 'Sunday', active: false },
];

function AvailabilityCard() {
  return (
    <section className="overflow-hidden rounded-[14px] border border-[#e5e3e9] bg-white">
      <header className="border-b border-[#e5e3e9] px-[20px] py-[16px]">
        <div>
          <h2 className="text-[14px] font-semibold tracking-[-0.02em] text-[#29272f]">Weekly hours</h2>
          <p className="mt-[3px] text-[10px] text-[#85838d]">Set the hours people can request a call.</p>
        </div>
      </header>
      <div className="divide-y divide-[#f0eef2] px-[20px]">
        {days.map(({ day, active }) => (
          <div key={day} className="availability-day flex min-h-[55px] items-center gap-[12px] py-[8px]">
            <span className="w-[82px] text-[11px] font-medium text-[#383640]">{day}</span>
            <span
              aria-label={`${day} ${active ? 'available' : 'unavailable'}`}
              className={`relative h-[18px] w-[18px] shrink-0 rounded-[4px] ${active ? 'bg-[#25232a]' : 'border border-[#d7d5dc] bg-white'}`}
            >
              {active && <span className="absolute inset-0 flex items-center justify-center text-[11px] leading-none text-white">✓</span>}
            </span>
            {active ? (
              <>
                <div className="flex min-w-0 flex-1 items-center gap-[7px]">
                  <span className="flex h-[30px] items-center rounded-[7px] border border-[#e5e3e9] px-[9px] text-[10px] text-[#494752]">10:00 AM</span>
                  <span className="text-[10px] text-[#a19fa8]">to</span>
                  <span className="flex h-[30px] items-center rounded-[7px] border border-[#e5e3e9] px-[9px] text-[10px] text-[#494752]">5:00 PM</span>
                </div>
                <button aria-label={`Add hours on ${day}`} className="flex size-[28px] shrink-0 items-center justify-center rounded-[7px] border border-[#e5e3e9] text-[#777580] transition-colors hover:bg-[#f7f6f8]">
                  <SmallIcon name="plus" className="size-[13px]" />
                </button>
              </>
            ) : (
              <span className="flex-1 text-[10px] text-[#a19fa8]">Unavailable</span>
            )}
          </div>
        ))}
      </div>
      <footer className="flex items-center justify-between border-t border-[#e5e3e9] bg-[#fbfafc] px-[20px] py-[12px]">
        <span className="flex items-center gap-[6px] text-[9px] text-[#777580]">
          <SmallIcon name="info" className="size-[12px]" />
          You can add multiple time slots for each day.
        </span>
        <button className="inline-flex h-[28px] items-center gap-[5px] rounded-[7px] px-[7px] text-[9px] font-semibold text-[#393741] hover:bg-white">
          <SmallIcon name="plus" className="size-[12px]" />
          Add hours
        </button>
      </footer>
    </section>
  );
}

function CallTypesCard() {
  return (
    <section className="overflow-hidden rounded-[14px] border border-[#e5e3e9] bg-white">
      <header className="border-b border-[#e5e3e9] px-[20px] py-[16px]">
        <h2 className="text-[14px] font-semibold tracking-[-0.02em] text-[#29272f]">Call types &amp; prices</h2>
        <p className="mt-[3px] text-[10px] text-[#85838d]">Choose what people can book with you.</p>
      </header>
      <div className="divide-y divide-[#f0eef2] px-[20px]">
        <article className="flex items-center gap-[12px] py-[15px]">
          <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[9px] bg-[#f5f4f7] text-[#4c4a55]">
            <SmallIcon name="video" className="size-[16px]" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-[11px] font-semibold text-[#33313a]">Video call</h3>
            <p className="mt-[3px] text-[9px] text-[#85838d]">30 minutes · Fans and brands</p>
          </div>
          <label className="flex h-[32px] items-center gap-[4px] rounded-[8px] border border-[#e5e3e9] px-[9px] text-[10px] font-medium text-[#494752]">
            <span aria-hidden="true" className="text-[#777580]">₹</span>
            <input aria-label="Video call price in rupees" className="w-[44px] bg-transparent text-right outline-none" defaultValue="1500" inputMode="numeric" />
          </label>
        </article>
        <article className="flex items-center gap-[12px] py-[15px]">
          <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[9px] bg-[#f5f4f7] text-[#4c4a55]">
            <SmallIcon name="phone" className="size-[15px]" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-[11px] font-semibold text-[#33313a]">Voice call</h3>
            <p className="mt-[3px] text-[9px] text-[#85838d]">15 minutes · Fans and brands</p>
          </div>
          <label className="flex h-[32px] items-center gap-[4px] rounded-[8px] border border-[#e5e3e9] px-[9px] text-[10px] font-medium text-[#494752]">
            <span aria-hidden="true" className="text-[#777580]">₹</span>
            <input aria-label="Voice call price in rupees" className="w-[44px] bg-transparent text-right outline-none" defaultValue="800" inputMode="numeric" />
          </label>
        </article>
      </div>
      <footer className="flex items-center justify-between border-t border-[#e5e3e9] bg-[#fbfafc] px-[20px] py-[12px]">
        <span className="text-[9px] text-[#777580]">You can change prices any time.</span>
        <span className="flex items-center gap-[5px] text-[9px] font-medium text-[#5b7868]">
          <SmallIcon name="check" className="size-[12px]" />
          Payouts enabled
        </span>
      </footer>
    </section>
  );
}

export default function AvailabilityPage() {
  return (
    <div className="flex min-h-screen bg-[#fbfafc]">
      <BookingsSidebar />
      <main className="min-w-0 flex-1 px-[29px] pb-10 pt-[25px]">
        <div className="mx-auto max-w-[970px]">
          <a href="/bookings" className="mb-[18px] inline-flex items-center gap-[6px] text-[10px] font-medium text-[#777580] hover:text-[#29272f]">
            <SmallIcon name="back" className="size-[13px]" />
            Bookings
          </a>
          <header className="mb-[22px] flex flex-wrap items-end justify-between gap-[14px]">
            <div>
              <h1 className="text-[24px] font-semibold leading-[31px] tracking-[-0.035em] text-[#25232a]">Availability</h1>
              <p className="mt-[4px] text-[11px] leading-[17px] text-[#777580]">Set when you’re free for calls and brand bookings.</p>
            </div>
            <div className="flex items-center gap-[8px]">
              <button className="flex h-[32px] items-center gap-[7px] rounded-[8px] border border-[#e5e3e9] bg-white px-[10px] text-[9px] font-medium text-[#494752]">
                <SmallIcon name="clock" className="size-[12px] text-[#777580]" />
                Asia/Kolkata (IST)
                <span className="text-[#8d8a94]">⌄</span>
              </button>
              <button className="h-[32px] rounded-[8px] bg-[#19181e] px-[13px] text-[9px] font-semibold text-white hover:bg-[#323139]">Save availability</button>
            </div>
          </header>

          <nav aria-label="Booking settings" className="mb-[14px]">
            <span className="inline-flex h-[30px] items-center gap-[6px] rounded-[8px] bg-[#19181e] px-[11px] text-[9px] font-semibold text-white">
              <SmallIcon name="calendar" className="size-[12px]" />
              Availability
            </span>
          </nav>

          <div className="availability-layout grid grid-cols-[minmax(0,1fr)_260px] items-start gap-[14px]">
            <div className="space-y-[14px]">
              <AvailabilityCard />
              <CallTypesCard />
            </div>
            <UnavailableDaysPanel />
          </div>

          <footer className="mt-[18px] flex flex-wrap items-center justify-between gap-[12px] border-t border-[#e9e7ec] pt-[15px]">
            <span className="flex items-center gap-[6px] text-[9px] text-[#85838d]">
              <span className="size-[6px] rounded-full bg-[#b9b7c0]" />
              Changes are saved as a draft
            </span>
            <div className="flex items-center gap-[8px]">
              <a href="/bookings" className="flex h-[34px] items-center rounded-[8px] px-[12px] text-[10px] font-semibold text-[#5b5963] hover:bg-white">Cancel</a>
              <button className="flex h-[34px] items-center gap-[7px] rounded-[8px] bg-[#19181e] px-[14px] text-[10px] font-semibold text-white transition-colors hover:bg-[#323139]">
                Save availability
                <SmallIcon name="chevron" className="size-[12px]" />
              </button>
            </div>
          </footer>
        </div>
      </main>
      <style>{`
        @media (max-width: 900px) {
          .availability-layout { grid-template-columns: minmax(0, 1fr) 230px; }
        }
        @media (max-width: 760px) {
          .bookings-sidebar { display: none; }
        }
        @media (max-width: 640px) {
          .availability-layout { grid-template-columns: minmax(0, 1fr); }
          main { padding: 22px 16px 30px !important; }
          .availability-day { gap: 8px; }
          .availability-day > span:first-child { width: 62px; font-size: 10px; }
        }
        @media (max-width: 420px) {
          .availability-day { flex-wrap: wrap; }
          .availability-day > div { flex: 1 1 180px; }
          .availability-day > button { margin-left: auto; }
        }
      `}</style>
    </div>
  );
}
