import { serverContainer } from '@/server/compositionRoot';

// Der Container wird erst pro Request erzeugt – so braucht `next build` keine Laufzeit-Umgebungsvariablen.
export async function GET(request: Request): Promise<Response> {
  return serverContainer().authHttpHandler(request);
}

export const POST = GET;
