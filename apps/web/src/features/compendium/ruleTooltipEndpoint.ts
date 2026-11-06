import 'server-only';
import { CampaignNotFoundError, CompendiumEntryNotFoundError, type CompendiumScope } from '@dnd/application';
import { type Edition, isEdition } from '@dnd/domain';
import { getTranslations } from 'next-intl/server';
import { serverContainer } from '@/server/compositionRoot';
import { currentUser } from '@/server/session';
import { featureSubtitle } from './presenters/featureLabels';
import {
  conditionTooltipModel,
  featureTooltipModel,
  type RuleTooltipModel,
  spellTooltipModel,
} from './presenters/ruleTooltipModel';
import { SCOPE_PARAM } from './urlParams';

const PRIVATE_CACHE = { 'Cache-Control': 'private, max-age=3600' };

export interface TooltipQuery {
  readonly scope: CompendiumScope;
  readonly kind: string;
  readonly slug: string;
  readonly edition?: Edition;
}

/** JSON-Endpunkt für Hover-Tooltips: liefert ein fertig formatiertes RuleTooltipModel. */
export async function getRuleTooltip(request: Request, params: { kind: string; slug: string }): Promise<Response> {
  const user = await currentUser();
  if (user === null) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  const edition = new URL(request.url).searchParams.get(SCOPE_PARAM.edition) ?? '';
  try {
    const model = await loadModel({
      ...params,
      scope: { viewerId: user.id },
      ...(isEdition(edition) ? { edition } : {}),
    });
    return model === null ? notFound() : Response.json(model, { headers: PRIVATE_CACHE });
  } catch (error) {
    if (error instanceof CompendiumEntryNotFoundError || error instanceof CampaignNotFoundError) {
      return notFound();
    }
    throw error;
  }
}

export async function loadModel(query: TooltipQuery): Promise<RuleTooltipModel | null> {
  switch (query.kind) {
    case 'spell':
      return spellModel(query);
    case 'feature':
      return featureModel(query);
    case 'condition':
      return conditionModel(query);
    default:
      return null;
  }
}

async function spellModel(query: TooltipQuery): Promise<RuleTooltipModel> {
  const [{ entry }, t] = await Promise.all([
    serverContainer().useCases.getSpell.execute(query),
    getTranslations('spells'),
  ]);
  return spellTooltipModel(entry, {
    school: (school) => t(`schools.${school}`),
    level: (level) => t('level', { level }),
  });
}

async function featureModel(query: TooltipQuery): Promise<RuleTooltipModel> {
  const [{ entry }, t] = await Promise.all([serverContainer().useCases.getFeature.execute(query), getTranslations()]);
  const level = entry.level === null ? '' : ` · ${t('abilities.level', { level: entry.level })}`;
  return featureTooltipModel(entry, `${featureSubtitle(entry, t)}${level}`);
}

async function conditionModel(query: TooltipQuery): Promise<RuleTooltipModel | null> {
  const conditions = await serverContainer().useCases.listConditions.execute({ edition: query.edition ?? '2014' });
  const condition = conditions.find((candidate) => candidate.slug === query.slug);
  return condition === undefined ? null : conditionTooltipModel(condition);
}

function notFound(): Response {
  return Response.json({ error: 'not found' }, { status: 404 });
}
