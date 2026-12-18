'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CustomizePanel } from '@/components/website/CustomizePanel';
import { Ico } from '@/components/website/Ico';
import { SitePreview } from '@/components/website/SitePreview';
import { readProfile, type Profile } from '@/lib/profile';
import { readAuth } from '@/lib/session';
import { COLOR_OPTIONS, FONT_OPTIONS, writeSite, type ColorId, type FontId } from '@/lib/site';

const BENEFITS = [
  { icon: 'image', text: 'Post exclusive content for your subscribers' },
  { icon: 'card', text: 'Sell memberships & one-off unlocks' },
  { icon: 'link', text: 'Replace every other bio link with this one' },
] as const;

export default function WebsiteStepPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Partial<Profile>>({});
  const [color, setColor] = useState<ColorId>('purple');
  const [font, setFont] = useState<FontId>('geist');

  useEffect(() => {
    const { email, phone } = readAuth();
    if (!email && !phone) {
      router.replace('/login');
      return;
    }
    setProfile(readProfile());
  }, [router]);

  const accent = COLOR_OPTIONS.find((c) => c.id === color)!.hex;
  const fontCss = FONT_OPTIONS.find((f) => f.id === font)!.css;
  const name = [profile.firstName, profile.lastName].filter(Boolean).join(' ') || 'Maya Chen';
  const username = profile.username || 'aanya';

  function complete() {
    writeSite({ color, font });
    router.push('/dashboard');
  }

  return (
    <main className="min-h-screen bg-white pb-12 font-helper">
      <div className="px-4 pt-10 text-center">
        <h1 className="text-[30px] font-bold leading-9 text-ink">Here&apos;s your website</h1>
        <p className="mt-1 text-[15px] leading-[18px] text-ink-2">
          Preview and customize the look — you can always change this later.
        </p>
      </div>

      <div className="mx-auto mt-[42px] flex max-w-[1344px] flex-col items-start justify-center gap-6 px-4 lg:flex-row lg:px-12">
        {/* left: browser preview + actions */}
        <div className="flex w-full flex-col lg:w-[800px] lg:shrink-0">
          <SitePreview name={name} username={username} avatar={profile.avatar} accent={accent} fontFamily={fontCss} />
          <div className="mt-[42px] flex flex-col gap-[17px] sm:flex-row">
            <button
              type="button"
              onClick={complete}
              className="h-16 w-full rounded-ds-sm text-base font-medium text-white sm:w-[278px]"
              style={{ background: accent }}
            >
              Complete Building the Website
            </button>
            <button
              type="button"
              onClick={() => router.push('/dashboard')}
              className="h-16 w-full rounded-ds-sm border border-line bg-action-secondary text-base text-ink hover:bg-[#f3f3ef] sm:w-[217px]"
            >
              Skip to Dashboard
            </button>
          </div>
        </div>

        {/* right: customize + benefits */}
        <div className="flex w-full flex-col lg:w-[512px] lg:shrink-0 lg:pt-1">
          <CustomizePanel color={color} font={font} onColor={setColor} onFont={setFont} />
          <ul className="mt-3 flex flex-col gap-6 p-7">
            {BENEFITS.map((b) => (
              <li key={b.text} className="flex items-start gap-3 text-base leading-[19px] text-ink-2">
                <Ico n={b.icon} size={19} />
                {b.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}