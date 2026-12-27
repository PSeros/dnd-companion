'use client';

import { type PointerEvent, useEffect, useState } from 'react';

const OPEN_DELAY_MS = 250;
const CLOSE_DELAY_MS = 120;

/**
 * Vorschau beim Überfahren oder Fokussieren, nicht beim Tippen. `used` wird mit dem ersten Öffnen wahr: Vorher braucht
 * die Karte nicht einmal eingehängt zu sein, das zählt in langen Listen.
 */
export function useHoverPreview() {
  const { open, used, setWanted, close } = useDelayedOpen();
  const byMouse = (next: boolean) => (event: PointerEvent) => {
    if (event.pointerType !== 'touch') {
      setWanted(next);
    }
  };
  const hover = { onPointerEnter: byMouse(true), onPointerLeave: byMouse(false) };
  return {
    open,
    used,
    close,
    trigger: { ...hover, onFocus: () => setWanted(true), onBlur: () => setWanted(false) },
    card: hover,
  };
}

function useDelayedOpen() {
  const [wanted, setWanted] = useState(false);
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  useEffect(() => {
    if (wanted === open) {
      return undefined;
    }
    const show = () => {
      setOpen(wanted);
      setUsed(true);
    };
    const timer = setTimeout(show, wanted ? OPEN_DELAY_MS : CLOSE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [wanted, open]);
  const close = () => {
    setWanted(false);
    setOpen(false);
  };
  return { open, used, setWanted, close };
}
