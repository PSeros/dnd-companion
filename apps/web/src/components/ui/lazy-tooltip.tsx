'use client';

import { type PointerEvent, type ReactElement, type ReactNode, useState } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip';

/** Tooltip für lange Listen: Radix kommt erst dazu, wenn die Maus das Element berührt. */
export function LazyTooltip(props: { readonly content: ReactNode; readonly children: ReactElement }) {
  const [touched, setTouched] = useState(false);
  if (!touched) {
    const onPointerEnter = (event: PointerEvent) => setTouched(event.pointerType === 'mouse');
    return (
      <span className="contents" onPointerEnter={onPointerEnter}>
        {props.children}
      </span>
    );
  }
  return (
    <span className="contents">
      <Tooltip defaultOpen>
        <TooltipTrigger asChild>{props.children}</TooltipTrigger>
        <TooltipContent>{props.content}</TooltipContent>
      </Tooltip>
    </span>
  );
}
