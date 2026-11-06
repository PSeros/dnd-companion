'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogTitle } from '@/components/ui/dialog';

export function LeaveDialog(props: {
  readonly open: boolean;
  readonly onStay: () => void;
  readonly onLeave: () => void;
}) {
  const t = useTranslations('wiki.leave');
  return (
    <Dialog open={props.open} onOpenChange={(open) => !open && props.onStay()}>
      <DialogContent aria-describedby={undefined}>
        <DialogTitle>{t('title')}</DialogTitle>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={props.onStay}>
            {t('stay')}
          </Button>
          <Button type="button" variant="destructive" onClick={props.onLeave}>
            {t('discard')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
