/** Read a response status without coupling callers to an HTTP client library. */
export function getHttpStatus(error: unknown): number | undefined {
  if (
    error &&
    typeof error === 'object' &&
    'response' in error &&
    error.response &&
    typeof error.response === 'object' &&
    'status' in error.response &&
    typeof error.response.status === 'number'
  )
    return error.response.status;
  return undefined;
}
