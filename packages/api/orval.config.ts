import { defineConfig, type Options } from 'orval';

type Schema = Record<string, unknown>;

function hasDateType(schema: unknown): boolean {
  if (!schema || typeof schema !== 'object') return false;
  const node = schema as Schema;
  if (node['type'] === 'Date') return true;
  return ['anyOf', 'oneOf'].some((key) => {
    const branch = node[key];
    return Array.isArray(branch) && branch.some(hasDateType);
  });
}

function normalizeSchema(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalizeSchema);
  if (!value || typeof value !== 'object') return value;

  const node = value as Schema;
  const pattern = node['patternProperties'];
  const withPattern: Schema =
    pattern && typeof pattern === 'object' && Object.keys(pattern).length === 1
      ? (() => {
          const { patternProperties: _drop, ...rest } = node;
          return { ...rest, additionalProperties: Object.values(pattern)[0] };
        })()
      : node;

  if ((withPattern['anyOf'] || withPattern['oneOf']) && hasDateType(withPattern)) {
    const { anyOf: _anyOf, oneOf: _oneOf, ...rest } = withPattern;
    return { ...rest, type: 'string', format: 'date-time' };
  }
  if (withPattern['type'] === 'Date') {
    return { ...withPattern, type: 'string', format: 'date-time' };
  }

  return Object.fromEntries(Object.entries(withPattern).map(([key, child]) => [key, normalizeSchema(child)]));
}

function keepJsonRequestBody(spec: Schema): void {
  const paths = spec['paths'];
  if (!paths || typeof paths !== 'object') return;

  for (const [path, pathItem] of Object.entries(paths as Record<string, unknown>)) {
    if (!pathItem || typeof pathItem !== 'object') continue;
    for (const operation of Object.values(pathItem as Record<string, unknown>)) {
      const body = (operation as Schema)?.['requestBody'] as Schema | undefined;
      const content = body?.['content'] as Record<string, unknown> | undefined;
      if (['/api/confessions/upload', '/api/staff/me/avatar'].includes(path) && content?.['multipart/form-data']) {
        body!['content'] = { 'multipart/form-data': content['multipart/form-data'] };
      } else if (content?.['application/json']) {
        body!['content'] = { 'application/json': content['application/json'] };
      }
    }
  }
}

function backendService(publicConfessions = false): Options {
  return {
    input: {
      target: process.env.API_SCHEMA_URL ?? 'http://localhost:3344/openapi/json',
      unsafeDisableValidation: true,
      override: {
        transformer: (spec) => {
          const normalized = normalizeSchema(spec) as typeof spec;
          keepJsonRequestBody(normalized as unknown as Schema);
          if (publicConfessions) {
            const paths = normalized.paths;
            if (!paths) throw new Error('The backend OpenAPI document has no paths');
            normalized.paths = {
              '/api/faqs': { get: paths['/api/faqs']?.get },
              '/api/site-appearance': { get: paths['/api/site-appearance']?.get },
              '/api/confessions/': { post: paths['/api/confessions/']?.post },
              '/api/confessions/upload/signature': { post: paths['/api/confessions/upload/signature']?.post },
              '/api/confessions/mine': { get: paths['/api/confessions/mine']?.get },
              '/api/confessions/mine/{id}/hide': { post: paths['/api/confessions/mine/{id}/hide']?.post },
              '/api/confessions/mine/{id}/cancel': { post: paths['/api/confessions/mine/{id}/cancel']?.post },
              '/api/feedback': { post: paths['/api/feedback']?.post }
            };
          }
          return normalized;
        }
      }
    },
    output: {
      mode: 'tags-split',
      workspace: publicConfessions ? './src/generated/confessions' : './src/generated/bas-v6',
      target: './endpoints',
      schemas: './model',
      indexFiles: true,
      client: 'react-query',
      httpClient: 'axios',
      clean: true,
      override: {
        mutator: {
          path: publicConfessions ? '../../mutator/confessions.ts' : '../../mutator/bas-v6.ts',
          name: 'customInstance'
        },
        query: { useInfinite: false, signal: true }
      }
    },
    hooks: { afterAllFilesWrite: 'prettier --write' }
  };
}

export default defineConfig({ 'bas-v6': backendService(), confessions: backendService(true) });
