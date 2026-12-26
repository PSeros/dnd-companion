'use client';

import { FlaskConical, Library, LogOut, Map, ShieldCheck } from 'lucide-react';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { isInstanceAdminAction } from '@/features/admin/actions';
import { signOutAction } from '@/features/auth/actions';

export function UserMenu({ name, email }: { readonly name: string; readonly email: string }) {
  const t = useTranslations('nav');
  const [admin, setAdmin] = useState<boolean | null>(null);
  const opened = (open: boolean) => {
    if (open && admin === null) {
      isInstanceAdminAction().then(setAdmin, () => setAdmin(null));
    }
  };
  return (
    <DropdownMenu onOpenChange={opened}>
      <DropdownMenuTrigger
        aria-label={t('userMenu')}
        className="flex items-center gap-2 rounded-full py-1 pr-3 pl-1 text-sm transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Avatar className="size-8 ring-1 ring-primary/70">
          <AvatarFallback className="bg-secondary font-semibold text-secondary-foreground">
            {name.slice(0, 1).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <span className="hidden max-w-32 truncate sm:inline">{name}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="font-normal">
          <p className="truncate font-medium text-heading">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="md:hidden">
          <Link href="/campaigns">
            <Map aria-hidden />
            {t('campaigns')}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="md:hidden">
          <Link href="/compendium">
            <Library aria-hidden />
            {t('compendium')}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="md:hidden">
          <Link href="/homebrew">
            <FlaskConical aria-hidden />
            {t('homebrew')}
          </Link>
        </DropdownMenuItem>
        {admin === true && (
          <DropdownMenuItem asChild>
            <Link href="/admin">
              <ShieldCheck aria-hidden />
              {t('admin')}
            </Link>
          </DropdownMenuItem>
        )}
        <form action={signOutAction}>
          <DropdownMenuItem asChild>
            <button type="submit" className="w-full">
              <LogOut aria-hidden />
              {t('signOut')}
            </button>
          </DropdownMenuItem>
        </form>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
