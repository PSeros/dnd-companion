import { InviteNotFoundError, type InvitePreview } from '@dnd/application';
import { asInviteToken } from '@dnd/domain';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { MailOpen } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AcceptInviteForm } from '@/features/campaigns/components/AcceptInviteForm';
import { EditionBadge } from '@/features/campaigns/components/EditionBadge';
import { RoleBadge } from '@/features/campaigns/components/RoleBadge';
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
      <div className="rounded-2xl border bg-card p-6 shadow-2xl shadow-black/40 sm:p-8">
        <span className="flex size-11 items-center justify-center rounded-lg border border-buff-border bg-secondary">
          <MailOpen aria-hidden className="size-5 text-primary" />
        </span>
        <h1 className="mt-5 text-2xl font-semibold">{t('invite.title')}</h1>
        {preview !== null && (
          <div className="mt-2 space-y-3">
            <p className="text-muted-foreground">{t('invite.invitedTo', { campaign: preview.campaignName })}</p>
            <div className="flex flex-wrap gap-2">
              <RoleBadge role={preview.role} />
              <EditionBadge edition={preview.edition} />
            </div>
          </div>
        )}
        <div className="mt-6">
          <InviteAction token={token} preview={preview} signedIn={user !== null} />
        </div>
      </div>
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
