import type { ReactNode } from 'react';
import { LogoMark } from '@/components/layout/LogoMark';

export function AuthCard(props: {
  readonly title: string;
  readonly subtitle?: string;
  readonly footer: ReactNode;
  readonly children: ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-12 sm:py-20">
      <div className="rounded-2xl border bg-card p-6 shadow-2xl shadow-black/40 sm:p-8">
        <LogoMark className="size-9" />
        <h1 className="mt-5 text-2xl font-semibold">{props.title}</h1>
        {props.subtitle !== undefined && <p className="mt-1.5 text-sm text-muted-foreground">{props.subtitle}</p>}
        <div className="mt-6">{props.children}</div>
      </div>
      <div className="mt-5 text-center text-sm text-muted-foreground">{props.footer}</div>
    </div>
  );
}
