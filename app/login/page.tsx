'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthScreen } from '@/components/AuthScreen';
import { AuthCard } from '@/components/AuthCard';
import { BrandMark } from '@/components/BrandMark';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { isValidEmail } from '@/lib/validation';
import { writeAuth } from '@/lib/session';
import { accountExists } from '@/lib/mockAuth';
import { ASSETS } from '@/lib/assets';

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);

  const valid = isValidEmail(email);
  const showError = touched && email.length > 0 && !valid;

  async function onContinue() {
    if (!valid || loading) return;
    setLoading(true);
    try {
      const exists = await accountExists(email);
      writeAuth({ email: email.trim(), existing: exists });
      router.push(exists ? '/login/password' : '/login/create');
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
            <label className="font-semibold text-ink" htmlFor="email">Email</label>
            <button
              type="button"
              className="flex items-center gap-1.5 font-semibold text-ink-2"
              onClick={() => router.push('/login/phone')}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="size-4" src={ASSETS.iconDeviceMobile} alt="" />
              Use Mobile Number
            </button>
          </div>
          <TextField
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
            onKeyDown={(e) => e.key === 'Enter' && onContinue()}
            error={showError ? 'Please enter a valid email address.' : undefined}
          />
          <Button disabled={!valid || loading} onClick={onContinue}>Continue with Email</Button>
        </div>

        <div className="h-px bg-line-subtle" />

        <div className="flex flex-col gap-3 px-6 pb-12 pt-8 sm:px-12">
          <Button variant="social" type="button">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="size-5" src={ASSETS.iconGoogle} alt="" />
            Sign in with Google
          </Button>
          <Button variant="social" type="button">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="size-5" src={ASSETS.iconApple} alt="" />
            Sign in with Apple
          </Button>
        </div>
      </AuthCard>
    </AuthScreen>
  );
}