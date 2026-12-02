import type { Metadata, Route } from 'next';
import { Link } from '@/components/link/Link';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { registrationVerdict } from '@/features/auth/registrationVerdict';
import { safeRedirectPath } from '@/features/auth/safeRedirectPath';
import { AuthCard } from '@/features/auth/components/AuthCard';
import { RegisterForm } from '@/features/auth/components/RegisterForm';
import { currentUser } from '@/server/session';

export const metadata: Metadata = { title: 'Registrieren' };

export default async function RegisterPage({
  searchParams,
}: {
  readonly searchParams: Promise<{ next?: string; invite?: string }>;
}) {
  const [{ next, invite }, t, user] = await Promise.all([searchParams, getTranslations('auth'), currentUser()]);
  if (user !== null) {
    redirect(safeRedirectPath(next));
  }
  const verdict = await registrationVerdict({ next, invite });
  const loginHref: Route = next === undefined ? '/login' : `/login?next=${encodeURIComponent(next)}`;
  return (
    <AuthCard
      title={t('registerTitle')}
      subtitle={t('registerSubtitle')}
      footer={
        <span>
          {t('hasAccount')}{' '}
          <Link href={loginHref} className="font-medium text-primary underline-offset-4 hover:underline">
            {t('toSignIn')}
          </Link>
        </span>
      }
    >
      {verdict === 'allowed' ? (
        <RegisterForm next={next} invite={invite} />
      ) : (
        <Alert>
          <AlertDescription>{t(`registration.${verdict}`)}</AlertDescription>
        </Alert>
      )}
    </AuthCard>
  );
}
