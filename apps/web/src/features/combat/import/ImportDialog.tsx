'use client';

import { FileUp } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ReactNode, useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { textButton } from '../controlStyles';

/** „Importieren“ und das Fenster dahinter; der Inhalt bekommt die Funktion zum Schließen. */
export function ImportDialog(props: { readonly title: string; readonly children: (close: () => void) => ReactNode }) {
  const t = useTranslations('combat.import');
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={textButton('neutral')}>
        <FileUp aria-hidden className="size-4" />
        {t('open')}
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="flex max-h-[92vh] flex-col gap-5 overflow-y-auto sm:max-w-5xl"
      >
        <DialogTitle className="font-display text-xl">{props.title}</DialogTitle>
        {props.children(() => setOpen(false))}
      </DialogContent>
    </Dialog>
  );
}
