import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bookings | Creators.app',
  description: 'Set up paid calls with fans and brands.',
};

type IconName =
  | 'home'
  | 'calendar'
  | 'message'
  | 'chart'
  | 'handshake'
  | 'spark'
  | 'schedule'
  | 'wallet'
  | 'learn'
  | 'chevron'
  | 'arrow'
  | 'clock'
  | 'diamond';

function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18M8 14h3v3H8z" /></>,
    message: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" /><path d="M8 12h.01M12 12h.01M16 12h.01" /></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    handshake: <><path d="m11 17 2 2a2 2 0 0 0 3-3l-3-3" /><path d="m8 14-2 2a2 2 0 0 1-3-3l5-5a4 4 0 0 1 5 0l1 1a4 4 0 0 0 5 0l1-1" /><path d="m14 13 2-2a2 2 0 0 1 3 3l-2 2" /></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14Z" /></>,
    schedule: <><path d="m12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" /><path d="m19 14 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" /></>,
    wallet: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M3 8h18M16 14h2" /></>,
    learn: <><path d="M3 5h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H3z" /><path d="M21 5h-5a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h5z" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    diamond: <><path d="m6 3-4 6 10 13L22 9l-4-6H6Z" /><path d="m2 9h20M12 22 8 9l2-6m2 19 4-13-2-6" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const primaryLinks: { label: string; icon: IconName; href: string }[] = [
  { label: 'Home', icon: 'home', href: '/dashboard' },
  { label: 'Bookings', icon: 'calendar', href: '/bookings' },
  { label: 'Messages', icon: 'message', href: '#messages' },
  { label: 'Analytics', icon: 'chart', href: '#analytics' },
];

const mainLinks: { label: string; icon: IconName; href: string }[] = [
  { label: 'Brands & Work', icon: 'handshake', href: '#brands' },
  { label: 'DM Automation', icon: 'spark', href: '#automation' },
  { label: 'Scheduling Posts', icon: 'schedule', href: '#scheduling' },
];

const moreLinks: { label: string; icon: IconName; href: string }[] = [
  { label: 'Wallet & Earnings', icon: 'wallet', href: '#wallet' },
  { label: 'Learn & Earn', icon: 'learn', href: '#learn' },
];

function NavSection({ title, links }: { title: string; links: typeof primaryLinks }) {
  return (
    <div className="mb-[22px]">
      <p className="mb-[8px] px-[7px] text-[9px] font-medium uppercase tracking-wide text-[#85838d]">{title}</p>
      <nav aria-label={title}>
        {links.map(({ label, icon, href }) => {
          const active = label === 'Bookings';
          return (
            <a
              key={label}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`mb-[2px] flex h-[34px] items-center gap-[9px] rounded-[7px] px-[8px] text-[12px] transition-colors ${
                active
                  ? 'border border-[#e5e3e8] bg-white font-medium text-[#28262e]'
                  : 'text-[#4f4d57] hover:bg-white/70'
              }`}
            >
              <Icon name={icon} className="size-[13px] shrink-0" />
              <span>{label}</span>
              {label === 'Brands & Work' && (
                <span className="ml-auto flex size-[14px] items-center justify-center rounded-full bg-[#f0444b] text-[9px] font-semibold text-white">3</span>
              )}
            </a>
          );
        })}
      </nav>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="bookings-sidebar flex min-h-screen w-[200px] shrink-0 flex-col border-r border-[#dedce2] bg-[#f7f7f9] px-[16px] pb-[18px] pt-[18px]">
      <a href="/" className="mb-[18px] flex items-center gap-[7px] text-[13px] font-semibold tracking-[-0.03em] text-[#33313a]">
        <span className="size-[18px] rounded-[5px] bg-[#19181e]" />
        Creators.app
      </a>

      <p className="mb-[8px] text-[9px] font-medium uppercase tracking-wide text-[#85838d]">Your website</p>
      <a href="#website" className="mb-[19px] flex h-[43px] items-center gap-[8px] rounded-[10px] border border-[#e4e2e8] bg-white px-[8px] text-[10px] text-[#393741]">
        <span className="flex size-[24px] items-center justify-center rounded-full bg-[#29282d] text-[8px] font-medium text-white">AK</span>
        <span className="truncate">creators.app/aaniya</span>
        <Icon name="chevron" className="ml-auto size-[13px] text-[#8d8a94]" />
      </a>

      <NavSection title="Overview" links={primaryLinks} />
      <NavSection title="Main" links={mainLinks} />
      <NavSection title="More" links={moreLinks} />

      <button className="mt-auto flex h-[47px] w-full items-center gap-[8px] rounded-[10px] border border-[#e4e2e8] bg-white px-[8px] text-left">
        <span className="flex size-[24px] items-center justify-center rounded-full bg-[#29282d] text-[8px] font-medium text-white">KD</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[10px] font-medium text-[#37353e]">Karina Dang</span>
          <span className="mt-[2px] block truncate text-[8px] text-[#85838d]">karinadang.design@gmail.com</span>
        </span>
        <span className="text-[12px] leading-[9px] text-[#8d8a94]">⌃<br />⌄</span>
      </button>
    </aside>
  );
}

function RequestPreview() {
  return (
    <div className="request-preview absolute right-[10.5%] top-[35%] z-[1] w-[198px] rotate-[3deg] rounded-[12px] bg-white px-[13px] pb-[12px] pt-[12px] shadow-[0_12px_30px_rgba(0,0,0,0.2)]">
      <div className="flex items-center gap-[8px]">
        <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#f3f3f6] text-[7px] font-semibold text-[#494752]">P</span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-semibold leading-[13px] text-[#29272f]">Priya Sharma</span>
          <span className="block whitespace-nowrap text-[8px] text-[#777580]">Video · 30 min · Thu 4:00 PM</span>
        </span>
        <span className="text-[10px] font-semibold text-[#29272f]">₹1,500</span>
      </div>
      <div className="mt-[8px] flex gap-[5px]">
        <span className="flex h-[29px] flex-1 items-center justify-center rounded-[8px] border border-[#e6e4e9] text-[9px] font-semibold text-[#34323b]">Decline</span>
        <span className="flex h-[29px] flex-1 items-center justify-center rounded-[8px] bg-[#19181e] text-[9px] font-semibold text-white">Accept</span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="booking-hero relative isolate min-h-[304px] overflow-hidden rounded-[18px] bg-[#19181e] px-[42px] py-[41px] text-white">
      <div className="hero-rings pointer-events-none absolute -right-[17px] -top-[22px] size-[330px] rounded-full border border-white/[0.08]">
        <span className="absolute inset-[39px] rounded-full border border-white/[0.08]" />
        <span className="absolute inset-[83px] rounded-full border border-white/[0.08]" />
      </div>
      <div className="relative z-[2] max-w-[470px]">
        <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#aaa8b2]">Bookings · 1:1 calls</p>
        <h2 className="mt-[15px] max-w-[460px] text-[29px] font-semibold leading-[1.22] tracking-[-0.035em]">
          Get paid for your time,<br className="hidden sm:block" /> and let brands come to you
        </h2>
        <p className="mt-[12px] max-w-[430px] text-[13px] leading-[20px] text-[#b8b6c0]">
          Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.
        </p>
        <a href="/bookings/availability" className="mt-[14px] inline-flex h-[37px] items-center gap-[9px] rounded-[9px] bg-white px-[16px] text-[11px] font-semibold text-[#242229] transition-colors hover:bg-[#efedf2]">
          Set up bookings
          <Icon name="arrow" className="size-[13px]" />
        </a>
        <p className="mt-[12px] text-[10px] text-[#85838d]">Takes about 3 minutes. Nothing goes live until you share your link.</p>
      </div>
      <RequestPreview />
      <div className="collab-pill absolute right-[9.5%] top-[65%] z-[2] flex h-[22px] items-center gap-[5px] rounded-full bg-white px-[9px] text-[8px] font-semibold text-[#33313a]">
        <Icon name="diamond" className="size-[10px]" />
        Nike wants a collab call
      </div>
    </section>
  );
}

function GetStarted() {
  return (
    <section id="get-started" className="mt-[14px] overflow-hidden rounded-[16px] border border-[#e5e3e9] bg-white">
      <header className="flex min-h-[40px] items-center justify-between border-b border-[#e5e3e9] px-[21px]">
        <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#777580]">Get started · 2 steps + 2 optional</p>
        <div className="flex items-center gap-[8px]">
          <span className="flex gap-[4px]" aria-label="0 of 2 required steps complete">
            <span className="h-[3px] w-[21px] rounded-full bg-[#e5e3e9]" />
            <span className="h-[3px] w-[21px] rounded-full bg-[#e5e3e9]" />
          </span>
          <span className="text-[9px] font-medium text-[#777580]">0 of 2 done</span>
        </div>
      </header>
      <div className="grid grid-cols-2">
        <article className="min-h-[151px] border-r border-[#e5e3e9] px-[21px] py-[18px]">
          <span className="flex size-[23px] items-center justify-center rounded-[7px] bg-[#f5f4f7] text-[10px] font-semibold text-[#55535e]">1</span>
          <h3 className="mt-[8px] text-[13px] font-semibold tracking-[-0.02em] text-[#29272f]">Set your hours &amp; prices</h3>
          <p className="mt-[5px] text-[11px] leading-[17px] text-[#777580]">Pick when people can book you and what each call costs — all on one page.</p>
          <a href="/bookings/availability" className="mt-[16px] inline-flex h-[26px] items-center gap-[6px] rounded-[7px] bg-[#19181e] px-[11px] text-[9px] font-semibold text-white transition-colors hover:bg-[#323139]">
            <Icon name="calendar" className="size-[11px]" />
            Set hours &amp; prices
          </a>
        </article>
        <article className="min-h-[151px] px-[21px] py-[18px]">
          <span className="flex size-[23px] items-center justify-center rounded-[7px] bg-[#f5f4f7] text-[10px] font-semibold text-[#55535e]">2</span>
          <h3 className="mt-[8px] flex flex-wrap items-center gap-[7px] text-[13px] font-semibold tracking-[-0.02em] text-[#29272f]">
            Let AI take brand calls
            <span className="rounded-full bg-[#f5f4f7] px-[7px] py-[3px] text-[8px] font-medium tracking-normal text-[#777580]">Optional</span>
          </h3>
          <p className="mt-[5px] max-w-[365px] text-[11px] leading-[17px] text-[#777580]">Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p>
        </article>
      </div>
    </section>
  );
}

export default function BookingsPage() {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />
      <main className="min-w-0 flex-1 px-[29px] pb-10 pt-[29px]">
        <div className="mx-auto max-w-[820px]">
          <header className="mb-[12px]">
            <h1 className="text-[21px] font-semibold leading-[27px] tracking-[-0.03em] text-[#25232a]">Bookings</h1>
            <p className="mt-[1px] text-[11px] leading-[16px] text-[#777580]">Get booked for 1:1 calls by fans and brands.</p>
          </header>
          <Hero />
          <GetStarted />
        </div>
      </main>
      <style>{`
        @media (max-width: 760px) {
          .bookings-sidebar { display: none; }
          .booking-hero { padding: 32px 26px; }
          .request-preview { top: auto; right: 24px; bottom: 24px; width: 185px; }
          .hero-rings { right: -155px; top: 20px; }
          .collab-pill { display: none; }
        }
        @media (max-width: 560px) {
          .booking-hero { min-height: 430px; }
          .booking-hero h2 { font-size: 25px; }
          .booking-hero p { max-width: 100%; }
          .request-preview { left: 26px; right: auto; bottom: 24px; }
          main { padding: 22px 16px 32px !important; }
          #get-started > div { grid-template-columns: 1fr; }
          #get-started article { border-right: 0; border-bottom: 1px solid #e5e3e9; }
          #get-started article:last-child { border-bottom: 0; }
        }
      `}</style>
    </div>
  );
}
