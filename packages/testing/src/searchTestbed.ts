import { SearchCampaignContent } from '@dnd/application';
import { NotesTestbed } from './notesTestbed';

/** Test-DSL für die Schnellsuche: alles, was sich durchsuchen lässt */
export class SearchTestbed extends NotesTestbed {
  readonly searchCampaignContent = new SearchCampaignContent({ unitOfWork: this.unitOfWork });
}
