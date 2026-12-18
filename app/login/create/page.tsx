'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthScreen } from '@/components/AuthScreen';
import { AuthCard } from '@/components/AuthCard';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { BackRow, EmailChip } from '@/components/EmailChip';
import { isStrongPassword } from '@/lib/validation';
import { readAuth } from '@/lib/session';
import { ASSETS } from '@/lib/assets';

export default function CreateAccountPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const { email } = readAuth();
    if (!email) router.replace('/login');
    else setEmail(email);
  }, [router]);

  const strong = isStrongPassword(password);
  const showError = touched && password.length > 0 && !strong;

  function onCreate() {
    if (!strong) return;
    // New email account → Profile Completion (3f) → Website Builder (3g) → Dashboard.
    router.push('/onboarding/profile');
  }

  return (
    <AuthScreen blur="heavy">
      <AuthCard padded>
        <BackRow onBack={() => router.push('/login')} />
        <EmailChip email={email} onEdit={() => router.push('/login')} />

        <div className="flex w-full flex-col gap-1">
          <h1 className="text-subheading font-medium text-ink">Create a password</h1>
          <p className="text-body text-ink-2">You&apos;re creating a new Creators.app account.</p>
        </div>

        <TextField
          type={show ? 'text' : 'password'}
          autoComplete="new-password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched(true)}
          onKeyDown={(e) => e.key === 'Enter' && onCreate()}
          hint="Use 8+ characters with a mix of letters, numbers & symbols."
          error={showError ? 'Password must be 8+ characters and include a letter, a number, and a symbol.' : undefined}
          trailing={
            <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow((s) => !s)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="size-5" src={ASSETS.iconEye} alt="" />
            </button>
          }
        />

        <Button disabled={!strong} onClick={onCreate}>Create Account</Button>
      </AuthCard>
    </AuthScreen>
  );
}