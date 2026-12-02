import { asPasswordResetToken } from '@dnd/domain';
import type { Metadata } from 'next';
import { Link } from '@/components/link/Link';
import { connection } from 'next/server';
import { getTranslations } from 'next-intl/server';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AuthCard } from '@/features/auth/components/AuthCard';
import { ResetPasswordForm } from '@/features/auth/components/ResetPasswordForm';
import { serverContainer } from '@/server/compositionRoot';

export const metadata: Metadata = { title: 'Neues Passwort' };

export default async function ResetPasswordPage({ params }: { readonly params: Promise<{ token: string }> }) {
  const [{ token }, t] = await Promise.all([params, getTranslations('auth.reset'), connection()]);
  const preview = await serverContainer().useCases.previewPasswordReset.execute({
    token: asPasswordResetToken(token),
  });
  return (
    <AuthCard
      title={t('title')}
      subtitle={preview === null ? undefined : t('subtitle', { name: preview.displayName })}
      footer={
        <Link href="/login" className="font-medium text-primary underline-offset-4 hover:underline">
          {t('toSignIn')}
        </Link>
      }
    >
      {preview === null ? (
        <Alert>
          <AlertDescription>{t('unusable')}</AlertDescription>
        </Alert>
      ) : (
        <ResetPasswordForm token={token} />
      )}
    </AuthCard>
  );
}
