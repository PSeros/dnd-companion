'use client';

import { useLinkStatus } from 'next/link';

/** Steht unsichtbar im Link, solange seine Navigation läuft; `globals.css` lässt den Link dann pulsieren. */
export function LinkPending() {
  const { pending } = useLinkStatus();
  return pending ? <span hidden data-link-pending /> : null;
}
