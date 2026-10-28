import type { ReactNode } from 'react';
import { CompendiumSidebar } from '@/features/compendium/components/CompendiumSidebar';
import { requireUser } from '@/server/session';

export default async function CompendiumLayout({ children }: { readonly children: ReactNode }) {
  await requireUser();
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:gap-10 lg:py-10">
      <aside className="lg:w-56 lg:shrink-0">
        <div className="lg:sticky lg:top-24">
          <CompendiumSidebar />
        </div>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
