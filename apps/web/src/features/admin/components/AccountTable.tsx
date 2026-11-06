import type { AccountView } from '@dnd/application';
import { useFormatter, useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';

const HEADER_CELL = 'px-5 py-3 font-medium';
const CELL = 'px-5 py-3 text-muted-foreground';

export function AccountTable({ accounts }: { readonly accounts: readonly AccountView[] }) {
  const t = useTranslations('admin.accounts');
  const format = useFormatter();
  return (
    <div className="overflow-x-auto rounded-xl border bg-card">
      <table className="w-full min-w-xl text-left text-sm">
        <thead className="text-muted-foreground">
          <tr>
            <th scope="col" className={HEADER_CELL}>
              {t('name')}
            </th>
            <th scope="col" className={HEADER_CELL}>
              {t('email')}
            </th>
            <th scope="col" className={HEADER_CELL}>
              {t('campaigns')}
            </th>
            <th scope="col" className={HEADER_CELL}>
              {t('since')}
            </th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((account) => (
            <tr key={account.id} className="border-t" data-testid="account-row">
              <td className="px-5 py-3 font-medium text-heading">
                <span className="flex items-center gap-2">
                  {account.displayName}
                  {account.admin && <Badge variant="secondary">{t('adminBadge')}</Badge>}
                </span>
              </td>
              <td className={CELL}>{account.email}</td>
              <td className={CELL}>{account.campaignCount}</td>
              <td className={CELL}>{format.dateTime(account.createdAt, { dateStyle: 'medium' })}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
