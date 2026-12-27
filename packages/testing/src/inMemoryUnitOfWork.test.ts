import { asCampaignId, asUserId, createCampaign } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { InMemoryUnitOfWork } from './inMemoryUnitOfWork';

const campaign = createCampaign({
  id: asCampaignId('c-1'),
  name: 'Testabenteuer',
  description: '',
  edition: '2014',
  gameMasterId: asUserId('gm'),
  createdAt: new Date('2026-10-27T18:00:00Z'),
});

describe('InMemoryUnitOfWork', () => {
  it('verwirft alle Änderungen, wenn die Arbeit fehlschlägt', async () => {
    const unitOfWork = new InMemoryUnitOfWork();

    await expect(
      unitOfWork.run(async ({ campaigns }) => {
        await campaigns.save(campaign);
        throw new Error('Abbruch');
      }),
    ).rejects.toThrow('Abbruch');

    const stored = await unitOfWork.read(({ campaigns }) => campaigns.findById(campaign.id));
    expect(stored).toBeNull();
  });

  it('liest, was vorher gespeichert wurde', async () => {
    const unitOfWork = new InMemoryUnitOfWork();
    await unitOfWork.run(({ campaigns }) => campaigns.save(campaign));

    const stored = await unitOfWork.read(({ campaigns }) => campaigns.findById(campaign.id));

    expect(stored?.name).toBe('Testabenteuer');
  });
});
