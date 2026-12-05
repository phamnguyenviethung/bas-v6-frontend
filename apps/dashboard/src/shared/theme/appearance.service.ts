import { getApiDashboardAppearance } from '@bas/api/dashboard';
import { parseActiveUntil, parseAppearance } from './types';

export async function loadDashboardAppearance(signal?: AbortSignal) {
  const response = await getApiDashboardAppearance(signal);
  return { appearance: parseAppearance(response), activeUntil: parseActiveUntil(response) };
}
