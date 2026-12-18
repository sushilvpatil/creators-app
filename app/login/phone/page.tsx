'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthScreen } from '@/components/AuthScreen';
import { AuthCard } from '@/components/AuthCard';
import { BrandMark } from '@/components/BrandMark';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { isValidPhone } from '@/lib/validation';
import { writeAuth } from '@/lib/session';
import { accountExists } from '@/lib/mockAuth';
import { ASSETS } from '@/lib/assets';

export default function PhoneSignInPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);

  const valid = isValidPhone(phone);
  const showError = touched && phone.length > 0 && !valid;

  async function onSendCode() {
    if (!valid || loading) return;
    setLoading(true);
    try {
      const exists = await accountExists(phone);
      writeAuth({ phone: phone.trim(), email: undefined, existing: exists });
      router.push('/login/otp');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthScreen>
      <AuthCard>
        <div className="flex flex-col items-center gap-6 px-6 pb-8 pt-12 sm:px-12">
          <BrandMark />
          <div className="flex w-full flex-col gap-1 text-center">
            <h1 className="text-subheading-lg font-semibold text-ink">Welcome to Creators.app</h1>
            <p className="text-body text-ink-2">Please sign in or sign up below.</p>
          </div>
          <div className="flex w-full items-center justify-between">
            <label className="font-semibold text-ink" htmlFor="phone">Mobile number</label>
            <button
              type="button"
              className="flex items-center gap-1.5 font-semibold text-ink-2"
              onClick={() => router.push('/login')}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="size-4" src={ASSETS.iconEnvelope} alt="" />
              Use Email
            </button>
          </div>
          <TextField
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 00000 00000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={() => setTouched(true)}
            onKeyDown={(e) => e.key === 'Enter' && onSendCode()}
            error={showError ? 'Please enter a valid mobile number.' : undefined}
          />
          <Button disabled={!valid || loading} onClick={onSendCode}>Send Code</Button>
        </div>
        <div className="h-px bg-line-subtle" />
      </AuthCard>
    </AuthScreen>
  );
}