import type { AccountView, PasswordResetLinkView } from '@dnd/application';
import { useFormatter, useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { CopyLinkButton } from '../../shared/invites/CopyLinkButton';
import { CreatePasswordResetLinkButton } from './CreatePasswordResetLinkButton';

const HEADER_CELL = 'px-5 py-3 font-medium';
const CELL = 'px-5 py-3 text-muted-foreground';

export function AccountTable(props: {
  readonly accounts: readonly AccountView[];
  readonly resetUrlFor: (link: PasswordResetLinkView) => string;
}) {
  const t = useTranslations('admin.accounts');
  const format = useFormatter();
  return (
    <div className="overflow-x-auto rounded-xl border bg-card">
      <table className="w-full min-w-4xl text-left text-sm">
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
            <th scope="col" className={HEADER_CELL}>
              {t('password')}
            </th>
          </tr>
        </thead>
        <tbody>
          {props.accounts.map((account) => (
            <tr key={account.id} className="border-t align-top" data-testid="account-row">
              <td className="px-5 py-3 font-medium text-heading">
                <span className="flex items-center gap-2">
                  {account.displayName}
                  {account.admin && <Badge variant="secondary">{t('adminBadge')}</Badge>}
                </span>
              </td>
              <td className={CELL}>{account.email}</td>
              <td className={CELL}>{account.campaignCount}</td>
              <td className={CELL}>{format.dateTime(account.createdAt, { dateStyle: 'medium' })}</td>
              <td className="px-5 py-3">
                {account.passwordResetLink === null ? (
                  <CreatePasswordResetLinkButton userId={account.id} />
                ) : (
                  <ResetLink link={account.passwordResetLink} url={props.resetUrlFor(account.passwordResetLink)} />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ResetLink(props: { readonly link: PasswordResetLinkView; readonly url: string }) {
  const t = useTranslations('admin.accounts');
  const format = useFormatter();
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2">
        <Input readOnly value={props.url} aria-label={t('resetLink')} className="w-56 font-mono text-xs" />
        <CopyLinkButton url={props.url} />
      </div>
      <p className="text-xs text-muted-foreground">
        {t('resetLinkExpires', {
          date: format.dateTime(props.link.expiresAt, { dateStyle: 'medium', timeStyle: 'short' }),
        })}
      </p>
    </div>
  );
}
