import { createAxiosInstance, makeMutator } from './create-axios-instance';

// Public Confessions requests always go through the same-origin Start server.
// Never import the dashboard's VITE_API_BASE_URL mutator into this client.
export const customInstance = makeMutator(createAxiosInstance(''));
