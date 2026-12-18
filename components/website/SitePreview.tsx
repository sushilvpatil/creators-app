'use client';
import type { CSSProperties, ReactNode } from 'react';
import { Ico } from './Ico';

type Props = { name: string; username: string; avatar?: string; accent: string; fontFamily: string };

const GRAY = 'bg-[#d0cecb]';
const WAVE = [3.3, 11, 15, 13.7, 7.3, 7.5, 13.8, 15.1, 10.9, 3.5, 11.2, 15.2, 13.6, 7.2, 7.7, 13.9, 15.1, 10.8, 3.7, 11.4, 15.3, 13.5, 7, 7.9, 14, 15.1, 10.6, 3.9, 11.5, 15.3, 13.4, 6.8, 8.1, 14.1];

function Tag({ children, bg, color }: { children: ReactNode; bg: string; color: string }) {
  return (
    <span className="inline-flex items-center gap-[3px] rounded-[3.8px] px-[5px] py-[2px] text-[6px] font-semibold" style={{ background: bg, color }}>
      {children}
    </span>
  );
}

function Meta({ time, pinned, tag }: { time: string; pinned?: boolean; tag?: ReactNode }) {
  return (
    <div className="flex h-[11px] items-center justify-between text-[7.1px] text-ink-3">
      <div className="flex items-center gap-1">
        {pinned && (
          <span className="flex items-center gap-[2.7px] font-semibold">
            <Ico n="pin" size={7} />
            Pinned
          </span>
        )}
        <span>{time}</span>
      </div>
      {tag}
    </div>
  );
}

const Caption = ({ children }: { children: ReactNode }) => (
  <p className="mt-[7px] text-[8.8px] font-medium leading-[11px] text-ink">{children}</p>
);
const Divider = () => <div className="my-2 h-px bg-line-subtle" />;

function Unlock() {
  return (
    <span className="inline-flex h-[21px] items-center gap-[3px] rounded-[5.5px] bg-white px-[8.8px] text-[7.7px] font-semibold text-ink">
      <Ico n="lock" size={8} />
      Unlock · ₹99
    </span>
  );
}

function Grid({ kind, more, locked }: { kind: 'five' | 'three'; more?: number; locked?: boolean }) {
  const cells = kind === 'five' ? 5 : 3;
  const cols = kind === 'five' ? 'grid-cols-[175fr_62fr_62fr]' : 'grid-cols-[175fr_125fr]';
  return (
    <div className={`mt-[6.6px] grid h-[187px] grid-rows-2 gap-[1.65px] overflow-hidden rounded-[8.8px] ${cols}`}>
      {Array.from({ length: cells }).map((_, i) => (
        <div key={i} className={`relative flex items-center justify-center ${GRAY} ${i === 0 ? 'row-span-2' : ''}`}>
          <Ico n="image" size={i === 0 ? 13 : 11} className="text-[#8c8a87]" />
          {locked && <div className="absolute inset-0 bg-black/42" />}
          {locked && i === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Unlock />
            </div>
          )}
          {more && i === cells - 1 && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-[13.2px] font-semibold text-white">+{more}</div>
          )}
        </div>
      ))}
    </div>
  );
}

const Duration = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={`absolute rounded-[3.8px] bg-black/55 px-[5px] py-[2px] text-[6.6px] font-semibold text-white ${className}`}>{children}</span>
);

function PollRow({ label, pct, width }: { label: string; pct: number; width: number }) {
  return (
    <div className="relative flex h-[22px] items-center justify-between overflow-hidden rounded-[5.5px] bg-line-subtle px-[7.7px] text-[7.7px] font-medium text-ink">
      <div className="absolute inset-y-0 left-0 rounded-[5.5px] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)]" style={{ width: `${width}%` }} />
      <span className="relative">{label}</span>
      <span className="relative text-[7.1px] font-semibold text-ink-2">{pct}%</span>
    </div>
  );
}

const Btn = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={`flex items-center justify-center bg-[var(--accent)] text-[8.8px] font-semibold text-white ${className}`}>{children}</span>
);

export function SitePreview({ name, username, avatar, accent, fontFamily }: Props) {
  return (
    <div
      className="w-[800px] max-w-full overflow-hidden rounded-2xl border border-line bg-white"
      style={{ '--accent': accent, fontFamily } as CSSProperties}
    >
      {/* Browser chrome */}
      <div className="flex h-11 items-center gap-2 bg-surface-base px-4">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-[#cfcdc8]" />
        ))}
        <span className="rounded-full bg-white px-3 py-1 font-helper text-xs leading-normal text-ink-3">creators.app/{username}</span>
      </div>

      {/* Site */}
      <div className="h-[719px] overflow-auto bg-white text-ink [scrollbar-width:thin]">
        <header className="relative flex h-[39.5px] items-center border-b border-line bg-white px-[22px] text-[8.8px] font-semibold">
          <span className="relative text-ink">
            Home
            <span className="absolute -bottom-[7px] left-0 h-px w-[24.7px] bg-ink" />
          </span>
          <span className="ml-[17px] text-ink-2">Exclusive</span>
          <div className="ml-auto flex items-center gap-2.5">
            <span className="text-ink">Log In</span>
            <Btn className="h-[27px] w-[45px] rounded-[4.4px]">Join</Btn>
            <span className="flex size-5 items-center justify-center rounded-full bg-action-secondary text-ink">
              <Ico n="send" size={9} />
            </span>
          </div>
        </header>

        <div className="mx-auto flex w-[702.5px] items-start gap-[12.6px] pt-[16.5px]">
          {/* Column 1 — profile */}
          <div className="flex w-[211px] shrink-0 flex-col gap-[13.7px] pt-[11px]">
            <div className="relative h-[342px] rounded-[13.2px] bg-surface-base">
              <div className="absolute inset-x-0 top-0 h-[220px] overflow-hidden rounded-[13.2px] bg-gradient-to-b from-[#d6d3cf] to-[#bdbab6]">
                <div className="absolute inset-x-0 bottom-0 h-[110px] bg-gradient-to-t from-surface-base to-transparent" />
              </div>
              <div className="absolute left-3 top-[190.6px] flex w-[186.8px] flex-col items-center">
                <div className="size-[59px] overflow-hidden rounded-full border-2 border-[var(--accent)] bg-[#d9d9d9]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {avatar && <img src={avatar} alt="" className="size-full object-cover" />}
                </div>
                <div className="mt-[3.6px] flex items-center gap-[3px] text-[12.1px] font-semibold leading-[16px]">
                  {name}
                  <Ico n="check" size={10.4} className="rounded-full bg-[var(--accent)] p-[2px] text-white" />
                </div>
                <p className="mt-[7px] text-center text-[7.1px] leading-[10px] text-ink-2">
                  Yoga teacher &amp; wellness coach · slow living advocate. Sharing what’s helping me build a life that feels good, one mindful step at a time <b className="text-[#18171d]">see more</b>
                </p>
                <div className="mt-[8px] flex w-full gap-[5.5px]">
                  <Btn className="h-[27px] w-[90.6px] rounded-[4.4px]">Send Enquiry</Btn>
                  <span className="flex h-[26px] w-[90.6px] items-center justify-center gap-[5px] rounded-[6.6px] border border-line bg-white text-[8.8px] font-semibold text-ink">
                    Connect <Ico n="caret" size={8} />
                  </span>
                </div>
              </div>
            </div>
            <div className="rounded-[8.8px] bg-surface-base p-[6.6px]">
              <p className="text-[9.9px] font-semibold leading-[13px]">Highlights</p>
              <div className="mt-[10px] flex gap-[4.4px]">
                {['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips'].map((h) => (
                  <div key={h} className="flex w-[33px] flex-col items-center gap-[3px]">
                    <div className={`flex size-[33px] items-center justify-center rounded-[6.6px] ${GRAY}`}>
                      <Ico n="image" size={11} className="text-[#8c8a87]" />
                    </div>
                    <span className="text-[5.5px] font-medium text-ink-2">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2 — feed */}
          <div className="w-[302px] shrink-0 pt-[11px]">
            <div className="flex gap-[5.5px] text-[7.7px] font-semibold">
              <span className="flex h-[21px] items-center rounded-full bg-ink px-[8.8px] text-white">All</span>
              <span className="flex h-[21px] items-center rounded-full border border-line bg-white px-[9px] text-ink-2">Members Only</span>
              <span className="flex h-[21px] items-center rounded-full border border-line bg-white px-[9.4px] text-ink-2">Public</span>
            </div>
            <p className="mb-[8px] mt-[8px] text-[8.2px] font-semibold">Recent</p>

            <Meta time="1h ago" pinned />
            <Grid kind="five" more={3} />
            <Caption>Sunday market haul + what’s in my studio bag this week</Caption>
            <Divider />

            <Meta time="2h ago" />
            <p className="mt-[4px] text-[8.8px] font-medium leading-[11px]">
              Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students’ bodies, rest is a practice not a reward, and the...
            </p>
            <p className="mt-[4px] text-[7.1px] font-semibold text-[#18171d]">see more</p>
            <Divider />

            <Meta time="5h ago" />
            <Grid kind="three" />
            <Caption>Studio shoot</Caption>
            <Divider />

            <Meta time="18h ago" />
            <div className="mt-[4.4px] flex justify-center">
              <div className="relative flex h-[242px] w-[136px] items-center justify-center overflow-hidden rounded-[8.8px] bg-[#242429]">
                <span className="flex size-[28.5px] items-center justify-center rounded-full bg-white/25 text-white">
                  <Ico n="play" size={10} fill />
                </span>
                <Duration className="bottom-2 right-2">0:48</Duration>
              </div>
            </div>
            <Caption>Quick tip: reset your breath before a hard set</Caption>
            <Divider />

            <Meta time="20h ago" tag={<Tag bg="#e6ecff" color="#3753ca">New Post</Tag>} />
            <p className="mt-[4px] text-[8.8px] font-medium leading-[11px]">“Zone 2 cardio this week — who’s in?”</p>
            <Divider />

            <Meta time="2 days ago" tag={<Tag bg="#fce9e9" color="#9c2227"><Ico n="lock" size={6} />PPV</Tag>} />
            <div className="relative mt-[3px] h-[170px] overflow-hidden rounded-[8.8px] bg-[#242429]">
              <div className="absolute inset-0 bg-black/42" />
              <Duration className="left-2 top-2">16:9</Duration>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-[6px] text-white">
                <Ico n="lock" size={13} />
                <Unlock />
              </div>
              <Duration className="bottom-[9px] right-[9px]">0:32</Duration>
            </div>
            <Caption>Full studio walkthrough + gear list (members bonus cut)</Caption>
            <Divider />

            <Meta time="2d ago" />
            <div className="mt-[4.4px] flex flex-col gap-[5.5px]">
              <PollRow label="HIIT" pct={62} width={65.4} />
              <PollRow label="Yoga Flow" pct={38} width={40.1} />
            </div>
            <Caption>Which workout style should I cover next week?</Caption>
            <Divider />

            <Meta time="4 days ago" tag={<Tag bg="#fcf2e0" color="#8a5b0a">Members</Tag>} />
            <Grid kind="five" locked />
            <Caption>Behind the scenes prepping for next month’s workshop</Caption>
            <Divider />

            <Meta time="4d ago" />
            <div className="mt-[4.4px] flex h-[33px] items-center gap-[8px] rounded-[7.7px] bg-line-subtle px-[6px]">
              <span className="flex size-[21px] shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white">
                <Ico n="play" size={7.7} fill />
              </span>
              <div className="flex flex-1 items-center gap-[2.75px]">
                {WAVE.map((h, i) => (
                  <span key={i} className="w-[1.65px] rounded-full bg-ink-3" style={{ height: h }} />
                ))}
              </div>
              <span className="text-[7.1px] font-semibold text-ink-2">1:12</span>
            </div>
            <Caption>Voice note: staying consistent when motivation dips</Caption>
            <Divider />

            <Meta time="6d ago" />
            <div className={`mt-[4.4px] flex h-[154px] items-center justify-center rounded-[8.8px] ${GRAY}`}>
              <Ico n="image" size={14} className="text-[#8c8a87]" />
            </div>
            <Caption>Morning routine flatlay</Caption>
          </div>

          {/* Column 3 — announcements + subscriptions */}
          <div className="w-[165px] shrink-0 pt-[11px]">
            <div
              className="relative h-[154px] overflow-hidden rounded-[13.2px] p-[11px] text-white"
              style={{ background: 'linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 55%, #000))' }}
            >
              <div className="absolute -top-11 left-[88px] size-[121px] rounded-full bg-white/10" />
              <span className="relative inline-flex h-[13.5px] items-center gap-[3px] rounded-[4.4px] bg-white/16 px-[5.5px] text-[6px] font-semibold">
                <span className="size-[3.3px] rounded-full bg-white" />
                UPCOMING EVENT
              </span>
              <p className="relative mt-[58px] text-[11px] font-semibold leading-[14px]">Live Q&amp;A: Building a Slow Morning Routine</p>
              <p className="relative mt-[8px] text-[7.1px] text-white/75">Sun, Aug 24 · 7:00 PM</p>
              <span className="relative mt-[2px] inline-flex h-[19px] items-center rounded-[5.5px] bg-white px-[8.8px] text-[7.1px] font-semibold text-ink">Set Reminder</span>
            </div>
            <div className="mt-[5px] flex justify-center gap-[3px]">
              <span className="h-[3.3px] w-[8.8px] rounded-full bg-ink" />
              <span className="size-[3.3px] rounded-full bg-ink/30" />
              <span className="size-[3.3px] rounded-full bg-ink/30" />
            </div>

            <div className="mt-[14px] flex items-center justify-between">
              <span className="text-[9.9px] font-semibold">Subscriptions</span>
              <span className="text-[7.1px] font-semibold text-[#18171d]">View all ›</span>
            </div>
            {[
              { t: 'Community', p: '₹199', d: 'Community posts & Lives' },
              { t: 'Inner Circle', p: '₹599', d: 'Everything + 1:1 access' },
            ].map((plan) => (
              <div key={plan.t} className="mt-[7px] rounded-[8.8px] border border-line bg-surface-base p-[11.5px]">
                <p className="text-[8.8px] font-semibold leading-[11px]">{plan.t}</p>
                <p className="mt-[3px] flex items-baseline gap-[3px]">
                  <span className="text-[12.1px] font-semibold">{plan.p}</span>
                  <span className="text-[7.1px] text-ink-3">/mo</span>
                </p>
                <p className="mt-[5px] text-[7.1px] text-ink-2">{plan.d}</p>
                <Btn className="mt-[14px] h-[27px] w-full rounded-[4.4px]">Subscribe</Btn>
              </div>
            ))}
            <span className="mt-[7px] flex h-6 items-center justify-center gap-1.5 rounded-full bg-[#18171d] px-2 text-[7.7px] font-semibold text-white">
              <Ico n="sparkle" size={8} />
              Create your own website
            </span>
          </div>
        </div>

        <footer className="mx-auto mt-12 w-[703px] pb-6">
          <div className="flex items-center justify-between text-[7.7px] font-semibold">
            <span className="flex items-center gap-1 text-ink-2">
              <Ico n="bolt" size={9} />
              Powered by Creator-O
            </span>
            <span className="flex items-center gap-[6.6px]">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-[11px] rounded-full bg-ink-3/40" />
              ))}
              <span className="ml-[10px] text-ink">2.4K Subscribers</span>
            </span>
          </div>
          <div className="my-[13px] h-px bg-line-subtle" />
          <div className="flex items-center justify-between">
            <span className="text-[7.1px] text-ink-3">© 2026 {name} · creators.app/{username}</span>
            <span className="flex h-[23px] items-center rounded-[5.5px] border border-line bg-white px-[11.5px] text-[7.7px] font-semibold text-ink">
              Create your own website
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}