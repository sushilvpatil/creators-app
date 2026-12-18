'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthScreen } from '@/components/AuthScreen';
import { AuthCard } from '@/components/AuthCard';
import { Button } from '@/components/Button';
import { BackRow, EmailChip } from '@/components/EmailChip';
import { readAuth } from '@/lib/session';
import { sendResetLink } from '@/lib/mockAuth';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const { email } = readAuth();
    if (!email) router.replace('/login');
    else setEmail(email);
  }, [router]);

  async function onSend() {
    if (loading) return;
    setLoading(true);
    try {
      await sendResetLink(email);
      router.push('/login/reset/sent');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthScreen blur="heavy">
      <AuthCard padded>
        <BackRow onBack={() => router.push('/login/password')} />
        <EmailChip email={email} onEdit={() => router.push('/login')} />

        <div className="flex w-full flex-col gap-1">
          <h1 className="text-subheading font-medium text-ink">Reset your password</h1>
          <p className="text-body text-ink-2">We&apos;ll send a reset link to the email above.</p>
        </div>

        <Button disabled={loading} onClick={onSend}>Send Reset Link</Button>
      </AuthCard>
    </AuthScreen>
  );
}