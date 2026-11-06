'use client';

import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { createWikiTemplateAction } from '../actions';

export function NewTemplateButton(props: { readonly campaignId: string }) {
  const t = useTranslations('wiki.templateEditor');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const create = () =>
    startTransition(async () => {
      const state = await createWikiTemplateAction(props.campaignId, t('newName'));
      setError(state.status === 'error' ? state.message : null);
    });
  return (
    <span className="inline-flex items-center gap-2">
      <Button type="button" onClick={create} disabled={pending}>
        <Plus aria-hidden />
        {t('new')}
      </Button>
      {error !== null && (
        <span role="alert" className="text-sm text-destructive">
          {error}
        </span>
      )}
    </span>
  );
}
