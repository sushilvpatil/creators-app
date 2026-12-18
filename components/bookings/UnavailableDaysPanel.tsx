'use client';

import { useEffect, useState } from 'react';

type IconName = 'calendar' | 'chevron' | 'left' | 'right' | 'plus' | 'close' | 'warning' | 'globe' | 'external';

function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    left: <path d="m14 18-6-6 6-6" />,
    right: <path d="m10 18 6-6-6-6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    warning: <><path d="M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
    external: <><path d="M14 3h7v7M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></>,
  };

  return (
    <svg aria-hidden="true" className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

type DayRange = { start: Date; end: Date; note: string };

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function isUnavailable(date: Date) {
  return date.getFullYear() === 2026 && date.getMonth() === 9 && date.getDate() >= 15 && date.getDate() <= 18;
}

function formatDay(date: Date, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', ...options }).format(date);
}

function CalendarModal({
  onClose,
  onAdd,
}: {
  onClose: () => void;
  onAdd: (range: DayRange) => void;
}) {
  const [month, setMonth] = useState(new Date(2026, 9, 1));
  const [start, setStart] = useState(new Date(2026, 9, 20));
  const [end, setEnd] = useState<Date | null>(new Date(2026, 9, 22));
  const [note, setNote] = useState('Goa shoot');

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const mondayOffset = (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7;
  const cellCount = Math.ceil((mondayOffset + daysInMonth) / 7) * 7;
  const calendarDays = Array.from({ length: cellCount }, (_, index) => {
    const date = new Date(month.getFullYear(), month.getMonth(), index - mondayOffset + 1);
    return date.getMonth() === month.getMonth() ? date : null;
  });
  const selectedEnd = end && start && end < start ? start : end;
  const selectedStart = end && start && end < start ? end : start;
  const selectedCount = selectedEnd
    ? Math.round((selectedEnd.getTime() - selectedStart.getTime()) / 86400000) + 1
    : 1;
  const rangeEnd = selectedEnd ?? selectedStart;
  const hasOctoberBookedCalls = month.getFullYear() === 2026 && month.getMonth() === 9;
  const includesOct21 = hasOctoberBookedCalls && selectedStart.getDate() <= 21 && rangeEnd.getDate() >= 21;
  const includesOct22 = hasOctoberBookedCalls && selectedStart.getDate() <= 22 && rangeEnd.getDate() >= 22;
  const bookedCallCount = Number(includesOct21) + Number(includesOct22);

  function chooseDay(date: Date) {
    if (isUnavailable(date)) return;
    if (!end) {
      if (date < start) {
        const includesUnavailableDay = Array.from(
          { length: Math.round((start.getTime() - date.getTime()) / 86400000) + 1 },
          (_, index) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + index),
        ).some(isUnavailable);
        if (includesUnavailableDay) {
          setStart(date);
          setEnd(null);
          return;
        }
        setEnd(start);
        setStart(date);
      } else {
        const includesUnavailableDay = Array.from(
          { length: Math.round((date.getTime() - start.getTime()) / 86400000) + 1 },
          (_, index) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + index),
        ).some(isUnavailable);
        if (includesUnavailableDay) {
          setStart(date);
          setEnd(null);
          return;
        }
        setEnd(date);
      }
      return;
    }
    setStart(date);
    setEnd(null);
  }

  function isSelected(date: Date) {
    const from = selectedStart.getTime();
    const to = selectedEnd?.getTime() ?? from;
    return date.getTime() >= from && date.getTime() <= to;
  }

  return (
    <div
      className="unavailable-overlay fixed inset-0 z-[60] flex items-start justify-center bg-black/40 px-4 pb-5 pt-[45px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="unavailable-modal-title"
        className="unavailable-modal max-h-[calc(100vh-40px)] w-full max-w-[420px] overflow-y-auto rounded-[13px] bg-white p-[20px] shadow-[0_20px_55px_rgba(0,0,0,0.22)]"
      >
        <header className="flex items-start justify-between gap-4">
          <div>
            <h2 id="unavailable-modal-title" className="text-[15px] font-semibold leading-[18px] tracking-[-0.02em] text-[#29272f]">Add unavailable days</h2>
            <p className="mt-[4px] text-[10px] leading-[15px] text-[#777580]">Pick the days you’re not available. No one can book you on these days.</p>
          </div>
          <button autoFocus aria-label="Close dialog" onClick={onClose} className="flex size-[22px] shrink-0 items-center justify-center rounded-full text-[#85838d] hover:bg-[#f5f4f7]">
            <Icon name="close" className="size-[14px]" />
          </button>
        </header>

        <div className="mt-[14px] rounded-[10px] border border-[#e5e3e9] px-[11px] pb-[10px] pt-[8px]">
          <div className="mb-[5px] flex h-[20px] items-center justify-between">
            <button aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} className="flex size-[22px] items-center justify-center rounded-full text-[#777580] hover:bg-[#f5f4f7]">
              <Icon name="left" className="size-[12px]" />
            </button>
            <h3 className="text-[10px] font-semibold text-[#393741]">{formatDay(month, { month: 'long', year: 'numeric' })}</h3>
            <button aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="flex size-[22px] items-center justify-center rounded-full text-[#777580] hover:bg-[#f5f4f7]">
              <Icon name="right" className="size-[12px]" />
            </button>
          </div>
          <div className="grid grid-cols-7 text-center">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day) => (
              <span key={day} className="flex h-[20px] items-center justify-center text-[8px] font-medium text-[#92909a]">{day}</span>
            ))}
            {calendarDays.map((date, index) => {
              const disabled = date ? isUnavailable(date) : false;
              const selected = date ? isSelected(date) : false;
              const edge = date && (sameDay(date, selectedStart) || (selectedEnd && sameDay(date, selectedEnd)));
              return (
                <span key={date?.toISOString() ?? `empty-${index}`} className="flex h-[30px] items-center justify-center">
                  {date && (
                    <button
                      disabled={disabled}
                      aria-pressed={selected}
                      aria-label={`${formatDay(date, { weekday: 'long', month: 'long', day: 'numeric' })}${disabled ? ', already unavailable' : ''}`}
                      onClick={() => chooseDay(date)}
                      className={`flex size-[26px] items-center justify-center rounded-[7px] text-[9px] transition-colors ${
                        disabled
                          ? 'cursor-not-allowed bg-[#eeeef1] font-medium text-[#c2c0c8]'
                          : edge
                            ? 'bg-[#19181e] font-semibold text-white'
                            : selected
                              ? 'rounded-none bg-[#e7e6ea] font-semibold text-[#393741]'
                              : 'text-[#393741] hover:bg-[#f1f0f3]'
                      }`}
                    >
                      {date.getDate()}
                    </button>
                  )}
                </span>
              );
            })}
          </div>
          <p className="mt-[4px] min-h-[13px] text-[8px] leading-[12px] text-[#92909a]">
            {month.getFullYear() === 2026 && month.getMonth() === 9
              ? 'Oct 15–18 is already unavailable (Travelling)'
              : 'Select one day or a range of days.'}
          </p>
        </div>

        <div className="mt-[12px] flex min-h-[28px] items-center gap-[7px] rounded-[8px] bg-[#f3f2f4] px-[10px] text-[9px] font-semibold text-[#494752]">
          <Icon name="calendar" className="size-[12px] text-[#777580]" />
          {formatDay(selectedStart, { weekday: 'short', month: 'short', day: 'numeric' })}
          {selectedEnd && <> – {formatDay(selectedEnd, { weekday: 'short', month: 'short', day: 'numeric' })}</>}
          <span className="font-medium text-[#777580]">· {selectedCount} {selectedCount === 1 ? 'day' : 'days'} unavailable</span>
        </div>

        <label className="mt-[12px] block text-[9px] font-semibold leading-[12px] text-[#575560]" htmlFor="unavailable-note">
          Note for yourself (optional)
        </label>
        <input
          id="unavailable-note"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="e.g. Vacation"
          className="mt-[5px] h-[31px] w-full rounded-[8px] border border-[#e5e3e9] px-[9px] text-[10px] text-[#393741] outline-none focus:border-[#a8a6af]"
        />

        {bookedCallCount > 0 && (
          <section className="mt-[14px] rounded-[10px] bg-[#fff4e5] px-[12px] py-[12px] text-[#8c4d06]">
            <h3 className="flex items-center gap-[6px] text-[9px] font-semibold leading-[12px]">
              <Icon name="warning" className="size-[12px]" />
              {bookedCallCount} booked {bookedCallCount === 1 ? 'call falls' : 'calls fall'} on these days
            </h3>
            <div className="mt-[7px] space-y-[6px] text-[8px] leading-[12px]">
              {includesOct21 && <p><strong className="font-semibold text-[#393741]">Ananya Rao</strong><span className="ml-[7px] text-[#777580]">Wed, Oct 21 · 6:00 PM · Voice</span></p>}
              {includesOct22 && <p><strong className="font-semibold text-[#393741]">Mamaearth</strong><span className="ml-[7px] text-[#777580]">Thu, Oct 22 · 2:00 PM · Video</span></p>}
            </div>
            <p className="mt-[8px] text-[8px] leading-[15px]">These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick another time.</p>
          </section>
        )}

        <footer className="mt-[14px] flex justify-end gap-[7px]">
          <button onClick={onClose} className="h-[32px] rounded-[8px] border border-[#e5e3e9] px-[14px] text-[9px] font-semibold text-[#494752] hover:bg-[#f8f7f9]">Cancel</button>
          <button
            onClick={() => onAdd({ start: selectedStart, end: selectedEnd ?? selectedStart, note })}
            className="h-[32px] rounded-[8px] bg-[#19181e] px-[14px] text-[9px] font-semibold text-white hover:bg-[#323139]"
          >
            Add unavailable days
          </button>
        </footer>
      </section>
    </div>
  );
}

const initialUnavailable: DayRange[] = [
  { start: new Date(2026, 9, 15), end: new Date(2026, 9, 18), note: 'Travelling' },
];

export function UnavailableDaysPanel() {
  const [modalOpen, setModalOpen] = useState(false);
  const [ranges, setRanges] = useState(initialUnavailable);
  const [bookingPageOpen, setBookingPageOpen] = useState(false);

  function addRange(range: DayRange) {
    setRanges((current) => [...current, range]);
    setModalOpen(false);
  }

  function removeRange(index: number) {
    setRanges((current) => current.filter((_, itemIndex) => itemIndex !== index));
  }

  return (
    <>
      <aside className="space-y-[12px]">
        <section className="rounded-[14px] border border-[#e5e3e9] bg-white p-[15px]">
          <h2 className="text-[12px] font-semibold text-[#33313a]">Unavailable days</h2>
          <p className="mt-[6px] text-[9px] leading-[14px] text-[#777580]">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
          <div className="mt-[10px] space-y-[6px]">
            {ranges.map((range, index) => (
              <div key={`${range.start.toISOString()}-${index}`} className="flex items-center gap-[8px] rounded-[8px] bg-[#f4f3f5] px-[9px] py-[7px]">
                <span className="shrink-0 text-center text-[7px] font-semibold uppercase leading-[10px] text-[#85838d]">
                  {formatDay(range.start, { month: 'short' })}
                  <span className="block text-[10px] text-[#494752]">{range.start.getDate()}–{range.end.getDate()}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[9px] font-semibold text-[#393741]">{range.note || 'Unavailable'}</span>
                  <span className="block text-[8px] text-[#777580]">Unavailable all day</span>
                </span>
                <button aria-label={`Remove ${range.note || 'unavailable days'}`} onClick={() => removeRange(index)} className="flex size-[20px] shrink-0 items-center justify-center rounded-full text-[#85838d] hover:bg-white">×</button>
              </div>
            ))}
          </div>
          <button onClick={() => setModalOpen(true)} className="mt-[9px] flex h-[28px] w-full items-center justify-center gap-[6px] rounded-[8px] border border-[#e5e3e9] text-[9px] font-semibold text-[#494752] hover:bg-[#f8f7f9]">
            <Icon name="plus" className="size-[12px]" />
            Add unavailable days
          </button>
        </section>

        <section className="rounded-[14px] border border-[#e5e3e9] bg-white p-[15px]">
          <h2 className="text-[12px] font-semibold text-[#33313a]">Booking rules</h2>
          <p className="mt-[5px] text-[9px] text-[#85838d]">Recommended settings — most creators keep these.</p>
          <div className="mt-[10px] space-y-[9px]">
            {[
              ['Break between calls', '15 min'],
              ['Notice before a booking', '24 hours'],
              ['Book up to', '30 days ahead'],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-2 text-[9px]">
                <span className="text-[#55535e]">{label}</span>
                <span className="rounded-[6px] bg-[#f3f2f4] px-[8px] py-[5px] font-medium text-[#494752]">{value}⌄</span>
              </div>
            ))}
            <button className="pt-[1px] text-[9px] font-medium text-[#85838d] hover:text-[#494752]">Reset to recommended</button>
          </div>
        </section>
      </aside>

      <div className="booking-page-float fixed bottom-[16px] right-[22px] z-10 flex h-[44px] items-center gap-[10px] rounded-full border border-[#eceaf0] bg-white px-[13px] shadow-[0_4px_18px_rgba(20,18,28,0.12)]">
        <Icon name="globe" className="size-[13px] text-[#777580]" />
        <span className="leading-[11px]">
          <span className="block text-[8px] text-[#777580]">Your booking page</span>
          <span className="block text-[9px] font-semibold text-[#393741]">creators.app/aaniya/book</span>
        </span>
        <button onClick={() => setBookingPageOpen(true)} className="rounded-full border border-[#e5e3e9] px-[10px] py-[6px] text-[8px] font-semibold text-[#55535e]">Copy</button>
        <a href="/bookings" className="flex items-center gap-[5px] rounded-full bg-[#19181e] px-[11px] py-[7px] text-[8px] font-semibold text-white">
          <Icon name="external" className="size-[10px]" />
          Open
        </a>
      </div>
      {bookingPageOpen && (
        <div role="status" className="fixed bottom-[68px] right-[24px] z-20 rounded-[8px] bg-[#29272f] px-[12px] py-[8px] text-[9px] font-medium text-white shadow-lg">
          Booking link copied
          <button onClick={() => setBookingPageOpen(false)} aria-label="Dismiss copied message" className="ml-[10px] text-white/70">×</button>
        </div>
      )}
      {modalOpen && <CalendarModal onClose={() => setModalOpen(false)} onAdd={addRange} />}
      <style>{`
        @media (max-width: 640px), (max-height: 680px) {
          .unavailable-overlay { align-items: center; padding-top: 20px; }
        }
      `}</style>
    </>
  );
}
