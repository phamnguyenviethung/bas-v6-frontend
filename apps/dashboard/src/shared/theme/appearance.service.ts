import { getApiDashboardAppearance } from '@bas/api/dashboard';
import { parseAppearance } from './types';

export async function loadDashboardAppearance(signal?: AbortSignal) {
  return parseAppearance(await getApiDashboardAppearance(signal));
}
