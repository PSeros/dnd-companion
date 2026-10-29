import type { ReactNode } from 'react';
import { requireUser } from '@/server/session';

export default async function CharactersLayout({ children }: { readonly children: ReactNode }) {
  await requireUser();
  return <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">{children}</div>;
}
