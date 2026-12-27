import type {
  CampaignEventRepository,
  CampaignNews,
  EncounterLogEntry,
  LiveNews,
  LiveTopic,
  LiveTopics,
} from '@dnd/application';
import type { CampaignId } from '@dnd/domain';

export interface StoredEvent {
  readonly id: number;
  readonly campaignId: CampaignId;
  readonly topics: LiveTopics;
  readonly entry: EncounterLogEntry | null;
}

export class InMemoryEventRepository implements CampaignEventRepository {
  constructor(
    private readonly events: StoredEvent[],
    private readonly nextId: { value: number },
  ) {}

  async record(campaignId: CampaignId, { topics, entries = [] }: CampaignNews): Promise<void> {
    const rows = entries.length === 0 ? [null] : entries;
    for (const entry of rows) {
      this.events.push({ id: this.nextId.value, campaignId, topics, entry });
      this.nextId.value += 1;
    }
  }

  async log(campaignId: CampaignId): Promise<readonly EncounterLogEntry[]> {
    return this.events
      .filter((event) => event.campaignId === campaignId)
      .flatMap((event) => (event.entry === null ? [] : [event.entry]))
      .reverse();
  }

  async clear(campaignId: CampaignId): Promise<void> {
    const kept = this.events.filter((event) => event.campaignId !== campaignId);
    this.events.splice(0, this.events.length, ...kept);
  }
}

export function newsOf(events: readonly StoredEvent[]): LiveNews | null {
  if (events.length === 0) {
    return null;
  }
  const topics = events.map((event) => event.topics);
  return {
    id: Math.max(...events.map(({ id }) => id)),
    topics: topics.includes('everything') ? 'everything' : [...new Set(topics.flat() as LiveTopic[])],
  };
}
