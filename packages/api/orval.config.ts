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

  return Object.fromEntries(
    Object.entries(withPattern).map(([key, child]) => [key, normalizeSchema(child)]),
  );
}

function keepJsonRequestBody(spec: Schema): void {
  const paths = spec['paths'];
  if (!paths || typeof paths !== 'object') return;

  for (const pathItem of Object.values(paths as Record<string, unknown>)) {
    if (!pathItem || typeof pathItem !== 'object') continue;
    for (const operation of Object.values(pathItem as Record<string, unknown>)) {
      const body = (operation as Schema)?.['requestBody'] as Schema | undefined;
      const content = body?.['content'] as Record<string, unknown> | undefined;
      if (content?.['application/json']) {
        body!['content'] = { 'application/json': content['application/json'] };
      }
    }
  }
}

function backendService(): Options {
  return {
    input: {
      target: process.env.API_SCHEMA_URL ?? 'http://localhost:3344/openapi/json',
      unsafeDisableValidation: true,
      override: {
        transformer: (spec) => {
          const normalized = normalizeSchema(spec) as typeof spec;
          keepJsonRequestBody(normalized as unknown as Schema);
          return normalized;
        },
      },
    },
    output: {
      mode: 'tags-split',
      workspace: './src/generated/bas-v6',
      target: './endpoints',
      schemas: './model',
      indexFiles: true,
      client: 'react-query',
      httpClient: 'axios',
      clean: true,
      override: {
        mutator: { path: '../../mutator/bas-v6.ts', name: 'customInstance' },
        query: { useInfinite: false, signal: true },
      },
    },
    hooks: { afterAllFilesWrite: 'prettier --write' },
  };
}

export default defineConfig({ 'bas-v6': backendService() });
