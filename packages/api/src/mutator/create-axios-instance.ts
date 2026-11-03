import Axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
} from 'axios';

export function createAxiosInstance(baseURL: string): AxiosInstance {
  return Axios.create({ baseURL, withCredentials: true });
}

export function makeMutator(instance: AxiosInstance) {
  return <T>(config: AxiosRequestConfig, options?: AxiosRequestConfig): Promise<T> => {
    const source = Axios.CancelToken.source();
    const promise = instance({
      ...config,
      ...options,
      cancelToken: source.token,
    }).then(({ data }) => data as T);

    // @ts-expect-error Orval + TanStack Query use this hook to cancel pending requests.
    promise.cancel = () => source.cancel('Query was cancelled');

    return promise;
  };
}

export type ErrorType<Error> = AxiosError<Error>;
export type BodyType<BodyData> = BodyData;
