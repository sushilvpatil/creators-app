'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthScreen } from '@/components/AuthScreen';
import { AuthCard } from '@/components/AuthCard';
import { Button } from '@/components/Button';
import { OtpInput } from '@/components/OtpInput';
import { BackRow } from '@/components/EmailChip';
import { readAuth } from '@/lib/session';
import { verifyOtp } from '@/lib/mockAuth';
import { ASSETS } from '@/lib/assets';

const CODE_LENGTH = 6;
const RESEND_SECONDS = 30;
const EMPTY = () => Array<string>(CODE_LENGTH).fill('');

export default function OtpPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [existing, setExisting] = useState(false);
  const [digits, setDigits] = useState<string[]>(EMPTY);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);

  useEffect(() => {
    const { phone, existing } = readAuth();
    if (!phone) router.replace('/login/phone');
    else {
      setPhone(phone);
      setExisting(!!existing);
    }
  }, [router]);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const code = digits.join('');
  const complete = code.length === CODE_LENGTH;

  async function onVerify() {
    if (!complete || loading) return;
    setLoading(true);
    const ok = await verifyOtp(code);
    setLoading(false);
    if (ok) {
      router.push(existing ? '/dashboard' : '/onboarding/profile');
    } else {
      setError(true);
    }
  }

  function onResend() {
    setSeconds(RESEND_SECONDS);
    setDigits(EMPTY());
    setError(false);
  }

  return (
    <AuthScreen blur="heavy">
      <AuthCard padded>
        <BackRow onBack={() => router.push('/login/phone')} />

        <div className="flex w-full flex-col gap-1">
          <h1 className="text-subheading font-medium text-ink">Enter verification code</h1>
          <p className="text-body text-ink-2">We sent a 6-digit code to {phone || 'your phone'}.</p>
        </div>

        <OtpInput
          value={digits}
          error={error}
          onChange={(next) => {
            setDigits(next);
            setError(false);
          }}
        />

        {error && (
          <p role="alert" className="flex w-full items-center gap-1.5 font-helper text-xs text-danger">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="size-3.5 shrink-0" src={ASSETS.iconWarning} alt="" />
            That code didn&apos;t match. Try again.
          </p>
        )}

        <div className="flex w-full items-start justify-center gap-1 whitespace-nowrap text-caption">
          <span className="text-ink-2">Didn&apos;t get a code?</span>
          {seconds > 0 ? (
            <span className="text-ink">Resend in 00:{String(seconds).padStart(2, '0')}</span>
          ) : (
            <button type="button" className="font-semibold text-ink underline" onClick={onResend}>
              Resend code
            </button>
          )}
        </div>

        <Button disabled={!complete || loading} onClick={onVerify}>Verify</Button>
      </AuthCard>
    </AuthScreen>
  );
}