'use client';

import type { Route } from 'next';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

/**
 * Ohne Autosave darf ein Klick auf einen Link keinen Text verlieren. Interne Links fängt die Abfrage ab, bevor Next sie
 * ausführt; Schließen und Neuladen meldet der Browser selbst.
 */
export function useUnsavedGuard(dirty: boolean): {
  readonly leavingTo: string | null;
  readonly stay: () => void;
  readonly leave: () => void;
} {
  const router = useRouter();
  const [leavingTo, setLeavingTo] = useState<string | null>(null);
  useLeaveInterception(dirty, setLeavingTo);
  return {
    leavingTo,
    stay: () => setLeavingTo(null),
    leave: () => {
      if (leavingTo !== null) {
        router.push(leavingTo as Route);
      }
    },
  };
}

function useLeaveInterception(dirty: boolean, onLeave: (href: string) => void): void {
  useEffect(() => {
    if (!dirty) {
      return undefined;
    }
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    const intercept = (event: MouseEvent) => {
      const href = internalHref(event);
      if (href !== null) {
        event.preventDefault();
        event.stopPropagation();
        onLeave(href);
      }
    };
    window.addEventListener('beforeunload', warn);
    document.addEventListener('click', intercept, { capture: true });
    return () => {
      window.removeEventListener('beforeunload', warn);
      document.removeEventListener('click', intercept, { capture: true });
    };
  }, [dirty, onLeave]);
}

function internalHref(event: MouseEvent): string | null {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) {
    return null;
  }
  const anchor = (event.target as Element).closest('a[href]');
  const href = anchor?.getAttribute('href');
  return href?.startsWith('/') === true && anchor?.getAttribute('target') !== '_blank' ? href : null;
}
