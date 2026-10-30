'use client';

import { createContext, type ReactNode, useContext } from 'react';

/** Die Spielleitung sieht fremde Bögen nur lesend: Schalter werden zur Anzeige, Formulare verschwinden. */
const SheetEditableContext = createContext(true);

export function SheetAccessProvider(props: { readonly editable: boolean; readonly children: ReactNode }) {
  return <SheetEditableContext value={props.editable}>{props.children}</SheetEditableContext>;
}

export function useSheetEditable(): boolean {
  return useContext(SheetEditableContext);
}

/** Zeigt seinen Inhalt nur, wenn der Betrachter den Bogen ändern darf – nutzbar auch aus Server-Komponenten. */
export function EditableOnly({ children }: { readonly children: ReactNode }) {
  return useSheetEditable() ? children : null;
}
