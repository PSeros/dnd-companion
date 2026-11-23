'use client';

import { Hourglass } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { RoundsField } from '../../homebrew/mechanics/fields';
import { FormError } from '../../shared/FormError';
import { FormSuccess } from '../../shared/FormSuccess';
import { type FormState, IDLE_FORM_STATE } from '../../shared/formState';
import { passTimeAction } from '../actions';

/** Die SL trägt verstrichene Zeit ein; außerhalb des Kampfes laufen Wirkungen nur so herunter. */
export function PassTimeDialog({ campaignId }: { readonly campaignId: string }) {
  const t = useTranslations('campaigns.heroes');
  const [rounds, setRounds] = useState(10);
  const [state, setState] = useState<FormState>(IDLE_FORM_STATE);
  const [pending, startTransition] = useTransition();
  const pass = () => startTransition(async () => setState(await passTimeAction(campaignId, { rounds })));
  return (
    <Dialog onOpenChange={() => setState(IDLE_FORM_STATE)}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline" size="sm">
          <Hourglass aria-hidden />
          {t('passTime')}
        </Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-4 sm:max-w-sm">
        <div>
          <DialogDescription className="text-xs tracking-wider uppercase">{t('title')}</DialogDescription>
          <DialogTitle className="font-display text-xl">{t('passTime')}</DialogTitle>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <RoundsField rounds={rounds} onChange={setRounds} />
          <Button type="button" disabled={pending} onClick={pass}>
            {t('passTimeSubmit')}
          </Button>
        </div>
        <FormError state={state} />
        <FormSuccess state={state} />
      </DialogContent>
    </Dialog>
  );
}
