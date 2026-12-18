'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthScreen } from '@/components/AuthScreen';
import { AuthCard } from '@/components/AuthCard';
import { Button } from '@/components/Button';
import { BackRow, EmailChip } from '@/components/EmailChip';
import { readAuth } from '@/lib/session';
import { sendResetLink } from '@/lib/mockAuth';

export default function CheckInboxPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [resent, setResent] = useState(false);

  useEffect(() => {
    const { email } = readAuth();
    if (!email) router.replace('/login');
    else setEmail(email);
  }, [router]);

  async function onResend() {
    await sendResetLink(email);
    setResent(true);
    setTimeout(() => setResent(false), 3000);
  }

  return (
    <AuthScreen blur="heavy">
      <AuthCard padded>
        <BackRow onBack={() => router.push('/login/reset')} />
        <EmailChip email={email} onEdit={() => router.push('/login')} />

        <div className="flex w-full flex-col gap-1">
          <h1 className="text-subheading font-medium text-ink">Check your inbox</h1>
          <p className="text-body text-ink-2">We&apos;ve sent a password reset link to {email}.</p>
        </div>

        <Button onClick={() => router.push('/login/password')}>Back to Log In</Button>

        <p className="text-center font-helper text-[13px] leading-normal text-ink-3">
          {resent ? (
            'Reset link sent again.'
          ) : (
            <>
              Didn&apos;t get it?{' '}
              <button type="button" onClick={onResend} className="hover:underline">
                Resend link
              </button>
            </>
          )}
        </p>
      </AuthCard>
    </AuthScreen>
  );
}