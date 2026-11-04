import { createAxiosInstance, makeMutator } from './create-axios-instance';

export const DASHBOARD_API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3344';
export const API_AXIOS_INSTANCE = createAxiosInstance(DASHBOARD_API_BASE_URL);

export const customInstance = makeMutator(API_AXIOS_INSTANCE);
