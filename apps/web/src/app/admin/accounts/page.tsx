import { getTranslations } from 'next-intl/server';
import { AccountTable } from '@/features/admin/components/AccountTable';
import { serverContainer } from '@/server/compositionRoot';
import { publicBaseUrl } from '@/server/env';
import { requireInstanceAdmin } from '@/server/session';

export default async function AccountsPage() {
  const [t, user] = await Promise.all([getTranslations('admin.sections'), requireInstanceAdmin()]);
  const accounts = await serverContainer().useCases.listAccounts.execute({ actorId: user.id });
  return (
    <>
      <h1 className="text-2xl font-semibold">{t('accounts')}</h1>
      <AccountTable accounts={accounts} resetUrlFor={(link) => `${publicBaseUrl()}/reset-password/${link.token}`} />
    </>
  );
}
