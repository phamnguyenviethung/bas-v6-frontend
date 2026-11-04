import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const packages = readdirSync(join(root, 'packages')).map((name) => ({
  name: JSON.parse(readFileSync(join(root, 'packages', name, 'package.json'), 'utf8')).name,
  path: `packages/${name}/src`
}));

function* files(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (['node_modules', 'dist', 'generated', '__tests__'].includes(entry.name)) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (/\.[cm]?tsx?$/.test(entry.name) && !/\.(gen|test)\./.test(entry.name)) yield path;
  }
}

function targetPath(specifier, file, app) {
  if (specifier.startsWith('.')) return relative(root, resolve(dirname(file), specifier));
  if (specifier.startsWith('@/') && app) return `apps/${app}/src/${specifier.slice(2)}`;
  for (const pkg of packages) {
    if (specifier === pkg.name || specifier.startsWith(`${pkg.name}/`))
      return `${pkg.path}${specifier.slice(pkg.name.length)}`;
  }
  return undefined;
}

for (const folder of ['apps', 'packages']) {
  for (const project of readdirSync(join(root, folder))) {
    for (const file of files(join(root, folder, project, 'src'))) {
      const name = relative(root, file);
      const source = ts.createSourceFile(name, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
      const app = name.match(/^apps\/([^/]+)\//)?.[1];
      const feature = name.match(/\/features\/([^/]+)\//)?.[1];
      const server = /\/server\//.test(name) || /\/routes\/api\./.test(name);
      const view = /\/(components|layouts|pages)\//.test(name) && Boolean(app);
      const service = /\/features\/[^/]+\/services\//.test(name);
      const hook = /\/hooks\//.test(name) && Boolean(app);

      function report(node, message) {
        const { line } = source.getLineAndCharacterOfPosition(node.getStart(source));
        errors.push(`${name}:${line + 1} ${message}`);
      }

      function inspectImport(node, specifier, typeOnly = false) {
        const target = targetPath(specifier, file, app);
        if (name.startsWith('packages/') && target?.startsWith('apps/'))
          report(node, 'Packages must not import app code.');
        if (app && target?.startsWith('apps/') && !target.startsWith(`apps/${app}/`))
          report(node, 'Apps must share code through workspace packages.');
        if (name.includes('/shared/') && target?.includes('/features/'))
          report(node, 'App shared code must not depend on a feature.');

        const targetFeature = target?.match(/\/features\/([^/]+)(.*)/);
        if (
          targetFeature &&
          feature !== targetFeature[1] &&
          !['', '/index', '/server', '/server/index'].includes(targetFeature[2].replace(/\.tsx?$/, ''))
        )
          report(node, 'Import another feature through its public index or server entry.');
        if (!server && /\/server(?:\/|$)/.test(target ?? ''))
          report(node, 'Server modules may only be imported by server code or API routes.');
        if (
          view &&
          !typeOnly &&
          (/\/(services|queries)\//.test(target ?? '') ||
            specifier.startsWith('@bas/api') ||
            specifier === '@tanstack/react-query')
        )
          report(node, 'Views must use hooks/view models instead of services, API clients or queries.');
        if (
          service &&
          (/^(react|@tanstack\/react-query)$/.test(specifier) ||
            /\/(components|hooks|layouts|pages|queries)\//.test(target ?? ''))
        )
          report(node, 'Feature services must stay independent of React and UI/query state.');
        if (hook && !typeOnly && specifier.startsWith('@bas/api'))
          report(node, 'Hooks must access generated APIs through feature services.');
      }

      function visit(node) {
        if (
          (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
          node.moduleSpecifier &&
          ts.isStringLiteral(node.moduleSpecifier)
        )
          inspectImport(node, node.moduleSpecifier.text, Boolean(node.isTypeOnly || node.importClause?.isTypeOnly));
        if (
          ts.isCallExpression(node) &&
          (node.expression.kind === ts.SyntaxKind.ImportKeyword || node.expression.getText(source) === 'require') &&
          node.arguments[0] &&
          ts.isStringLiteral(node.arguments[0])
        )
          inspectImport(node, node.arguments[0].text);
        if (
          (view || hook) &&
          (ts.isCallExpression(node) || ts.isNewExpression(node)) &&
          /^(fetch|XMLHttpRequest|axios)(\.|$)/.test(node.expression.getText(source))
        )
          report(node, 'Keep network I/O in services or server handlers.');
        ts.forEachChild(node, visit);
      }
      visit(source);
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Architecture boundaries passed.');
}
