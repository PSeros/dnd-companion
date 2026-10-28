import { search } from '@/features/search/searchEndpoint';

export async function GET(request: Request): Promise<Response> {
  return search(request);
}
