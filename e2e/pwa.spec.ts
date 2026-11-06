import { expect, test, type Page } from '@playwright/test';

interface ManifestIcon {
  readonly src: string;
}

const PNG_WIDTH_OFFSET = 16;
const PNG_HEIGHT_OFFSET = 20;

async function readManifestAsBrowser(
  page: Page,
): Promise<{ readonly errors: readonly unknown[]; readonly data: string }> {
  const session = await page.context().newCDPSession(page);
  return session.send('Page.getAppManifest');
}

test.describe('Installierbare App', () => {
  test('Given ein Besucher, When der Browser das Manifest liest, Then ist es fehlerfrei und startet ohne Browserleiste', async ({
    page,
  }) => {
    await page.goto('/');

    const { errors, data } = await readManifestAsBrowser(page);

    const manifest = JSON.parse(data);
    expect(errors).toEqual([]);
    expect(manifest).toMatchObject({
      name: 'Abenteuer-Companion',
      short_name: 'Companion',
      start_url: '/campaigns',
      display: 'standalone',
    });
  });

  test('Given das Manifest, When ein Besucher ohne Anmeldung die Icons lädt, Then haben sie die angegebene Größe', async ({
    request,
  }) => {
    const manifest = await (await request.get('/manifest.webmanifest')).json();

    const responses = await Promise.all(
      manifest.icons.map(async (icon: ManifestIcon) => {
        const body = await (await request.get(icon.src)).body();
        return `${body.readUInt32BE(PNG_WIDTH_OFFSET)}x${body.readUInt32BE(PNG_HEIGHT_OFFSET)}`;
      }),
    );

    expect(responses).toEqual(['192x192', '512x512', '512x512']);
  });

  test('Given ein Besucher, When die Startseite geladen ist, Then stehen Icon, App-Titel und Farbe für iOS bereit', async ({
    page,
  }) => {
    await page.goto('/');

    const touchIcon = page.locator('link[rel="apple-touch-icon"]');

    await expect(touchIcon).toHaveAttribute('sizes', '180x180');
    await expect(page.locator('meta[name="apple-mobile-web-app-title"]')).toHaveAttribute('content', 'Companion');
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#110f13');
  });

  test('Given ein Besucher ohne Anmeldung, When er die installierte App startet, Then kommt er zum Login mit dem Startziel als Rücksprung', async ({
    page,
  }) => {
    await page.goto('/campaigns');

    await expect(page).toHaveURL(/\/login\?next=%2Fcampaigns$/);
  });
});
