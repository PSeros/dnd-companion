import { getRequestConfig } from 'next-intl/server';

const DEFAULT_LOCALE = 'de';
const TIME_ZONE = 'Europe/Berlin';

export default getRequestConfig(async () => ({
  locale: DEFAULT_LOCALE,
  timeZone: TIME_ZONE,
  messages: (await import(`../../messages/${DEFAULT_LOCALE}.json`)).default,
}));
