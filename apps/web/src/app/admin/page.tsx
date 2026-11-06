import { getTranslations } from 'next-intl/server';
import { createRegistrationInviteAction, revokeRegistrationInviteAction } from '@/features/admin/actions';
import { CreateInviteForm } from '@/features/shared/invites/CreateInviteForm';
import { InviteList } from '@/features/shared/invites/InviteList';
import { serverContainer } from '@/server/compositionRoot';
import { publicBaseUrl } from '@/server/env';
import { requireInstanceAdmin } from '@/server/session';

export default async function RegistrationLinksPage() {
  const [t, user] = await Promise.all([getTranslations('admin.sections'), requireInstanceAdmin()]);
  const invites = await serverContainer().useCases.listRegistrationInvites.execute({ actorId: user.id });
  return (
    <>
      <h1 className="text-2xl font-semibold">{t('links')}</h1>
      <div className="rounded-xl border bg-card p-5 sm:p-6">
        <CreateInviteForm action={createRegistrationInviteAction} />
      </div>
      <InviteList
        invites={invites}
        urlFor={(invite) => `${publicBaseUrl()}/register?invite=${invite.token}`}
        revokeActionFor={(invite) => revokeRegistrationInviteAction.bind(null, invite.token)}
      />
    </>
  );
}
