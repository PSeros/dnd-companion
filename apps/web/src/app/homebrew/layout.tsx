import type { ReactNode } from 'react';
import { requireUser } from '@/server/session';

export default async function HomebrewLayout({ children }: { readonly children: ReactNode }) {
  await requireUser();
  return <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">{children}</div>;
}
