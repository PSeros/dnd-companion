import type { Metadata, Route } from 'next';
import { Link } from '@/components/link/Link';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { safeRedirectPath } from '@/features/auth/safeRedirectPath';
import { AuthCard } from '@/features/auth/components/AuthCard';
import { SignInForm } from '@/features/auth/components/SignInForm';
import { currentUser } from '@/server/session';

export const metadata: Metadata = { title: 'Anmelden' };

export default async function LoginPage({ searchParams }: { readonly searchParams: Promise<{ next?: string }> }) {
  const [{ next }, t, user] = await Promise.all([searchParams, getTranslations('auth'), currentUser()]);
  if (user !== null) {
    redirect(safeRedirectPath(next));
  }
  const registerHref: Route = next === undefined ? '/register' : `/register?next=${encodeURIComponent(next)}`;
  return (
    <AuthCard
      title={t('signInTitle')}
      subtitle={t('signInSubtitle')}
      footer={
        <span>
          {t('noAccount')}{' '}
          <Link href={registerHref} className="font-medium text-primary underline-offset-4 hover:underline">
            {t('toRegister')}
          </Link>
        </span>
      }
    >
      <SignInForm next={next} />
    </AuthCard>
  );
}
