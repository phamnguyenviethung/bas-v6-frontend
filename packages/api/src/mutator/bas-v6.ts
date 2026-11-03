import { createAxiosInstance, makeMutator } from './create-axios-instance';

export const API_AXIOS_INSTANCE = createAxiosInstance(
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3344',
);

export const customInstance = makeMutator(API_AXIOS_INSTANCE);
