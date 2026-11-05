import { getApiSiteAppearance } from '@bas/api/confessions';
import { parseAppearance } from './types';
export async function loadPublicAppearance(signal?: AbortSignal) {
  return parseAppearance(await getApiSiteAppearance(signal));
}
