import { getApiSiteAppearance } from '@bas/api/confessions';
import { parseResolvedAppearance } from './types';
export async function loadPublicAppearance(signal?: AbortSignal) {
  return parseResolvedAppearance(await getApiSiteAppearance(signal));
}
