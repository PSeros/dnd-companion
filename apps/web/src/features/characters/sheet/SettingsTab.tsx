import type { CharacterView } from '@dnd/application';
import { Pencil } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { DeleteCharacterButton } from '../components/DeleteCharacterButton';
import { PortraitSettings } from './PortraitControls';

/** Was den Charakter als Ganzes ändert. Das erste Bild kommt über die Karte, darum fehlt die Zeile ohne Bild. */
export function SettingsTab({ view }: { readonly view: CharacterView }) {
  const t = useTranslations('characters.sheet');
  const { character, summary } = view;
  return (
    <div className="max-w-3xl divide-y rounded-2xl border bg-card">
      <SettingRow title={t('settings.character')}>
        <Button asChild size="sm" variant="outline">
          <Link href={`/characters/${character.id}/edit` as Route}>
            <Pencil aria-hidden />
            {t('edit')}
          </Link>
        </Button>
      </SettingRow>
      {summary.portraitVersion !== null && (
        <SettingRow title={t('settings.portrait')}>
          <PortraitSettings characterId={character.id} />
        </SettingRow>
      )}
      <SettingRow title={t('settings.delete')}>
        <DeleteCharacterButton characterId={character.id} />
      </SettingRow>
    </div>
  );
}

function SettingRow(props: { readonly title: string; readonly children: ReactNode }) {
  return (
    <section className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
      <h2 className="font-semibold text-heading">{props.title}</h2>
      {props.children}
    </section>
  );
}
