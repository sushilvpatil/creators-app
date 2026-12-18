'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthScreen } from '@/components/AuthScreen';
import { AuthCard } from '@/components/AuthCard';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { BackRow, EmailChip } from '@/components/EmailChip';
import { readAuth } from '@/lib/session';
import { ASSETS } from '@/lib/assets';

export default function PasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);

  useEffect(() => {
    const { email } = readAuth();
    if (!email) router.replace('/login');
    else setEmail(email);
  }, [router]);

  function onLogin() {
    if (!password) return;
    // Existing account → skip Profile Completion (3f) + Website Builder (3g), go straight to Dashboard.
    router.push('/dashboard');
  }

  return (
    <AuthScreen blur="heavy">
      <AuthCard padded>
        <BackRow onBack={() => router.push('/login')} />
        <EmailChip email={email} onEdit={() => router.push('/login')} />

        <div className="flex w-full flex-col gap-1">
          <h1 className="text-subheading font-medium text-ink">Enter your password</h1>
          <p className="text-body text-ink-2">Welcome back! Enter your password to continue.</p>
        </div>

        <div className="flex w-full flex-col gap-2">
          <TextField
            type={show ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onLogin()}
            trailing={
              <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow((s) => !s)}>
                <img className="size-5" src={ASSETS.iconEye} alt="" />
              </button>
            }
          />
          <div className="flex justify-end">
            <a className="font-semibold text-action-primary" href="/login/reset">Forgot password?</a>
          </div>
        </div>

        <Button disabled={!password} onClick={onLogin}>Log In</Button>
      </AuthCard>
    </AuthScreen>
  );
}