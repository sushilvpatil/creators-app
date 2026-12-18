type SidebarIconName = 'home' | 'calendar' | 'message' | 'chart' | 'work' | 'spark' | 'schedule' | 'wallet' | 'learn' | 'chevron';

function SidebarIcon({ name }: { name: SidebarIconName }) {
  const paths: Record<SidebarIconName, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    message: <><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5Z" /><path d="M8 12h.01M12 12h.01M16 12h.01" /></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    work: <><path d="m11 17 2 2a2 2 0 0 0 3-3l-3-3" /><path d="m8 14-2 2a2 2 0 0 1-3-3l5-5a4 4 0 0 1 5 0l1 1a4 4 0 0 0 5 0" /><path d="m14 13 2-2a2 2 0 0 1 3 3l-2 2" /></>,
    spark: <><path d="m12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" /><path d="m19 14 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" /></>,
    schedule: <><path d="m12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" /></>,
    wallet: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M3 8h18M16 14h2" /></>,
    learn: <><path d="M3 5h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H3z" /><path d="M21 5h-5a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h5z" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
  };

  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

const groups: { title: string; links: { label: string; icon: SidebarIconName; href: string }[] }[] = [
  {
    title: 'Overview',
    links: [
      { label: 'Home', icon: 'home', href: '/dashboard' },
      { label: 'Bookings', icon: 'calendar', href: '/bookings' },
      { label: 'Messages', icon: 'message', href: '#messages' },
      { label: 'Analytics', icon: 'chart', href: '#analytics' },
    ],
  },
  {
    title: 'Main',
    links: [
      { label: 'Brands & Work', icon: 'work', href: '#brands' },
      { label: 'DM Automation', icon: 'spark', href: '#automation' },
      { label: 'Scheduling Posts', icon: 'schedule', href: '#scheduling' },
    ],
  },
  {
    title: 'More',
    links: [
      { label: 'Wallet & Earnings', icon: 'wallet', href: '#wallet' },
      { label: 'Learn & Earn', icon: 'learn', href: '#learn' },
    ],
  },
];

export function BookingsSidebar() {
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
        <SidebarIcon name="chevron" />
      </a>
      {groups.map(({ title, links }) => (
        <div key={title} className="mb-[22px]">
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
                    active ? 'border border-[#e5e3e8] bg-white font-medium text-[#28262e]' : 'text-[#4f4d57] hover:bg-white/70'
                  }`}
                >
                  <SidebarIcon name={icon} />
                  <span>{label}</span>
                  {label === 'Brands & Work' && <span className="ml-auto flex size-[14px] items-center justify-center rounded-full bg-[#f0444b] text-[9px] font-semibold text-white">3</span>}
                </a>
              );
            })}
          </nav>
        </div>
      ))}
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
