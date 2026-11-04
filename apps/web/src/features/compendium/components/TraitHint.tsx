'use client';

import { type PointerEvent, type ReactNode, useRef, useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

/** Zeit, um mit der Maus vom Namen in den Text zu wechseln, ohne dass er sich schließt */
const CLOSE_DELAY_MS = 150;

/**
 * Ein Name mit seinem Text als Vorschau: Mit der Maus beim Überfahren, auf Touch-Geräten per Antippen – der Text kann
 * lang sein und lässt sich darum auch scrollen.
 */
export function TraitHint(props: { readonly label: string; readonly children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const closing = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointer = useRef<string>('mouse');
  const keepOpen = () => {
    if (closing.current !== null) {
      clearTimeout(closing.current);
      closing.current = null;
    }
  };
  const onEnter = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
      keepOpen();
      setOpen(true);
    }
  };
  const onLeave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
      closing.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
    }
  };
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          onPointerEnter={onEnter}
          onPointerLeave={onLeave}
          onPointerDown={(event) => {
            pointer.current = event.pointerType;
          }}
          onClick={(event) => {
            // Mit der Maus ist die Vorschau schon offen; ein Klick soll sie nicht gleich wieder schließen.
            if (pointer.current === 'mouse' && open) {
              event.preventDefault();
            }
          }}
          className="rounded-md border px-2 py-0.5 text-sm hover:border-buff-border hover:bg-secondary aria-expanded:border-buff-border aria-expanded:bg-secondary"
        >
          {props.label}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        onOpenAutoFocus={(event) => event.preventDefault()}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        className="max-h-[60vh] w-[22rem] max-w-[calc(100vw-2rem)] overflow-y-auto border-buff-border bg-popover p-4 shadow-2xl shadow-black/60"
      >
        {props.children}
      </PopoverContent>
    </Popover>
  );
}
