import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { AdminSidebar } from '@/features/admin/components/AdminSidebar';
import { requireInstanceAdmin } from '@/server/session';

export const metadata: Metadata = { title: 'Verwaltung' };

export default async function AdminLayout({ children }: { readonly children: ReactNode }) {
  const [t] = await Promise.all([getTranslations('admin'), requireInstanceAdmin()]);
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:gap-10 lg:py-10">
      <aside className="space-y-4 lg:w-56 lg:shrink-0">
        <p className="font-display text-xl font-bold text-heading">{t('title')}</p>
        <AdminSidebar />
      </aside>
      <div className="min-w-0 flex-1 space-y-4">{children}</div>
    </div>
  );
}
