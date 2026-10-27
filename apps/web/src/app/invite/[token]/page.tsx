import { InviteNotFoundError, type InvitePreview } from '@dnd/application';
import { asInviteToken } from '@dnd/domain';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AcceptInviteForm } from '@/features/campaigns/components/AcceptInviteForm';
import type { AuthenticatedUser } from '@/server/authService';
import { serverContainer } from '@/server/compositionRoot';
import { currentUser } from '@/server/session';

export const metadata: Metadata = { title: 'Einladung' };

export default async function InvitePage({ params }: { readonly params: Promise<{ token: string }> }) {
  const { token } = await params;
  const [t, user] = await Promise.all([getTranslations(), currentUser()]);
  const preview = await loadPreview(token, user);
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:py-20">
      <Card>
        <CardHeader>
          <CardTitle>
            <h1 className="text-2xl">{t('invite.title')}</h1>
          </CardTitle>
          {preview !== null && (
            <CardDescription>
              {t('invite.invitedTo', { campaign: preview.campaignName })}
              <br />
              {t('invite.asRole', { role: t(`roles.${preview.role}`), edition: t(`editions.${preview.edition}`) })}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <InviteAction token={token} preview={preview} signedIn={user !== null} />
        </CardContent>
      </Card>
    </div>
  );
}

async function InviteAction(props: {
  readonly token: string;
  readonly preview: InvitePreview | null;
  readonly signedIn: boolean;
}) {
  const t = await getTranslations('invite');
  if (props.preview === null) {
    return <Notice>{t('notFound')}</Notice>;
  }
  if (props.preview.alreadyMember) {
    return <Notice>{t('alreadyMember')}</Notice>;
  }
  if (props.preview.status !== 'usable') {
    return <Notice>{t(`unusable.${props.preview.status}`)}</Notice>;
  }
  if (!props.signedIn) {
    return <SignInFirst token={props.token} />;
  }
  return <AcceptInviteForm token={props.token} />;
}

async function SignInFirst({ token }: { readonly token: string }) {
  const t = await getTranslations();
  const next = encodeURIComponent(`/invite/${token}`);
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{t('invite.signInFirst')}</p>
      <div className="flex flex-wrap gap-2">
        <Button asChild>
          <Link href={`/register?next=${next}`}>{t('nav.register')}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={`/login?next=${next}`}>{t('nav.signIn')}</Link>
        </Button>
      </div>
    </div>
  );
}

function Notice({ children }: { readonly children: string }) {
  return (
    <Alert>
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  );
}

async function loadPreview(token: string, user: AuthenticatedUser | null): Promise<InvitePreview | null> {
  try {
    return await serverContainer().useCases.previewInvite.execute({
      token: asInviteToken(token),
      viewerId: user?.id ?? null,
    });
  } catch (error) {
    if (error instanceof InviteNotFoundError) {
      return null;
    }
    throw error;
  }
}
