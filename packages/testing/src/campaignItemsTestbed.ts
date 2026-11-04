import {
  CreateCampaignItem,
  DeleteCampaignItem,
  GetCampaignItem,
  GiveItem,
  ListCampaignItems,
  UpdateCampaignItem,
} from '@dnd/application';
import { CharacterTestbed } from './characterTestbed';

/** Test-DSL für Gegenstände des Abenteuers: Charaktere plus Anlegen, Ändern und Geben durch die Spielleitung */
export class CampaignItemsTestbed extends CharacterTestbed {
  readonly createCampaignItem = new CreateCampaignItem(this.characterDeps);
  readonly updateCampaignItem = new UpdateCampaignItem(this.characterDeps);
  readonly deleteCampaignItem = new DeleteCampaignItem(this.characterDeps);
  readonly listCampaignItems = new ListCampaignItems(this.characterDeps);
  readonly getCampaignItem = new GetCampaignItem(this.characterDeps);
  readonly giveItem = new GiveItem(this.characterDeps);
}
