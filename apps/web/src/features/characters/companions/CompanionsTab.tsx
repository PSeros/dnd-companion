import type { CharacterView, WildShapeFormView } from '@dnd/application';
import { Moon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { AddCreatureDialog } from '../creatures/AddCreatureDialog';
import { CREATURE_PRIMARY_ACTION } from '../creatures/creatureActionStyles';
import { CreatureActions, CreatureGallery, CreatureListHeader } from '../creatures/CreatureGallery';
import { ChangeButton } from '../spells/ChangeButton';
import { creatureTile } from '../wildShape/wildShapePresenter';
import { CallCompanionControls } from './CallCompanionControls';
import { CompanionIconView } from './CompanionIconView';
import { CompanionMemberPanel } from './CompanionMemberPanel';
import {
  type CompanionMedallion,
  companionHref,
  companionIconOf,
  companionMedallions,
  ringBackground,
} from './companionPresenter';

/** Aufgebaut wie die Tiergestalt: Favoriten links, rechts das gewählte Wesen – nur ruft man es, statt sich zu verwandeln. */
export function CompanionsTab(props: { readonly view: CharacterView; readonly selectedId: string | null }) {
  const t = useTranslations();
  const { character, companionRoster } = props.view;
  const { options, canBond } = companionRoster;
  const characterId = character.id;
  const medallions = new Map(companionMedallions(character.companions).map((entry) => [entry.key, entry]));
  // Gerufene Wesen zeigen ihre eigene Kopie: Ein Bund hat ihre Werte verändert.
  const forms = companionRoster.forms.map((form) => ({
    ...form,
    monster: medallions.get(form.id)?.creature ?? form.monster,
  }));
  return (
    <CreatureGallery
      forms={forms}
      selectedId={props.selectedId}
      header={
        <CreatureListHeader label={t('characters.companions.favorites')} count={forms.length}>
          <AddCreatureDialog
            characterId={characterId}
            target="companions"
            options={options.map((option) => creatureTile(option, t))}
            rememberedIds={forms.map((form) => form.id)}
            limit={null}
          />
        </CreatureListHeader>
      }
      label={t('characters.companions.label')}
      empty={t('characters.companions.none')}
      hrefOf={(id) => companionHref(characterId, id)}
      tileOf={(monster) => creatureTile(monster, t)}
      leadingOf={(form) => <CompanionRing form={form} medallion={medallions.get(form.id)} />}
      panelOf={(form) => {
        const medallion = medallions.get(form.id);
        return medallion === undefined ? null : (
          <div className="rounded-2xl border bg-card p-5">
            <CompanionMemberPanel key={form.id} characterId={characterId} medallion={medallion} place="tab" />
          </div>
        );
      }}
      actionsOf={(form) => (
        <CreatureActions
          characterId={characterId}
          monster={form.monster}
          removeRequest={{ kind: 'companions', change: { kind: 'unfavorite', creatureId: form.id } }}
        >
          {form.monster !== null && (
            <Presence
              characterId={characterId}
              creatureId={form.id}
              called={medallions.has(form.id)}
              canBond={canBond}
            />
          )}
        </CreatureActions>
      )}
    />
  );
}

/** Rufen, das beim gerufenen Wesen zu Wegschicken wird */
function Presence(props: {
  readonly characterId: string;
  readonly creatureId: string;
  readonly called: boolean;
  readonly canBond: boolean;
}) {
  const t = useTranslations('characters.companions');
  if (!props.called) {
    return (
      <CallCompanionControls
        key={props.creatureId}
        characterId={props.characterId}
        creatureId={props.creatureId}
        canBond={props.canBond}
      />
    );
  }
  return (
    <ChangeButton
      characterId={props.characterId}
      request={{ kind: 'companions', change: { kind: 'dismiss', creatureId: props.creatureId } }}
      className={CREATURE_PRIMARY_ACTION}
    >
      <Moon aria-hidden className="size-4.5" />
      {t('dismiss')}
    </ChangeButton>
  );
}

/** Der einzige Unterschied zur Tiergestalt-Karte: Zeichen mit TP-Ring, grau solange das Wesen nicht gerufen ist */
function CompanionRing(props: {
  readonly form: WildShapeFormView;
  readonly medallion: CompanionMedallion | undefined;
}) {
  const { form, medallion } = props;
  if (form.monster === null) {
    return null;
  }
  const count = medallion?.members.length ?? 0;
  return (
    <span
      className={cn(
        'relative size-12 shrink-0 rounded-full p-[3px]',
        medallion === undefined && 'opacity-55 grayscale',
      )}
      style={{ background: medallion === undefined ? 'var(--border)' : ringBackground(medallion.ring) }}
    >
      <span className="flex size-full items-center justify-center rounded-full bg-secondary">
        <CompanionIconView icon={companionIconOf(form.monster)} className="size-5 text-buff-foreground" />
      </span>
      {count > 1 && (
        <span className="absolute -right-1.5 -bottom-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-primary-foreground">
          ×{count}
        </span>
      )}
    </span>
  );
}
