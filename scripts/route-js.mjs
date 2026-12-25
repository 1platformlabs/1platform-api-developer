/**
 * route-js.mjs — what first-party JavaScript a visitor of each route downloads.
 *
 * Docusaurus emits one lazily-loaded chunk per doc page, so the sum of every
 * file in build/assets/js grows with each page added and says nothing about
 * what a reader pays: a page only loads the boot files (main + runtime) and the
 * chunks of its own route chain (layout, sidebar metadata, DocItem, its MDX).
 *
 * This module answers that from the build's own manifests, with no parsing of
 * minified code:
 *  - .docusaurus/routes.js           nested routes → `ComponentCreator(path, hash)`;
 *  - .docusaurus/routesChunkNames.json `${path}-${hash}` → chunk names;
 *  - .docusaurus/client-manifest.json chunk name → webpack chunk ids → files;
 *  - .docusaurus/registry.js         chunk name → source module (to tell a doc
 *                                     page's own content from shared code).
 *
 * Every input is validated: an empty or unresolvable manifest throws instead of
 * measuring zero, so the budgets in check-public-ui.mjs fail closed.
 */

const COMPONENT = /^(\s*)component: ComponentCreator\('([^']*)'(?:, '([^']+)')?\)/;
const NESTED = /^(\s*)routes: \[/;
const REGISTRY_ENTRY = /^\s*"([^"]+)": \[\(\) => import\(.*?\), "([^"]+)",/;
const DOC_CONTENT = /^@site\/docs\/.+\.mdx?$/;

/** Leaf routes of routes.js, each with the route keys of its whole chain. */
export function parseRoutes(text) {
  const entries = [];
  const stack = [];
  for (const line of text.split('\n')) {
    const component = line.match(COMPONENT);
    if (component) {
      const indent = component[1].length;
      while (stack.length && stack.at(-1).indent >= indent) stack.pop();
      const [, , path, hash] = component;
      entries.push({
        indent,
        path,
        key: hash ? `${path}-${hash}` : path,
        chain: stack.map((entry) => entry.key),
        parent: false,
      });
      continue;
    }
    const nested = line.match(NESTED);
    if (nested && entries.length && entries.at(-1).indent === nested[1].length) {
      entries.at(-1).parent = true;
      stack.push(entries.at(-1));
    }
  }
  // The catch-all `*` (NotFound) has no hash and no route chunks: main loads
  // @theme/NotFound itself. Its chunk still counts in the platform total.
  return entries
    .filter((entry) => !entry.parent && entry.path !== '*')
    .map(({path, key, chain}) => ({path, keys: [...chain, key]}));
}

/** chunk name → source module, from registry.js. */
export function parseRegistry(text) {
  const sources = {};
  for (const line of text.split('\n')) {
    const entry = line.match(REGISTRY_ENTRY);
    if (entry) sources[entry[1]] = entry[2];
  }
  return sources;
}

function chunkNamesOf(value) {
  if (typeof value === 'string') return [value];
  return Object.values(value ?? {}).flatMap(chunkNamesOf);
}

/**
 * @param routes      parseRoutes(...) output
 * @param chunkNames  routesChunkNames.json
 * @param manifest    client-manifest.json ({origins, assets})
 * @param sources     parseRegistry(...) output
 * @param gzipOf      (file under build/, e.g. "assets/js/x.js") → gzip bytes
 * @param bootFiles   files every page loads (main + runtime)
 * @param allFiles    every first-party .js file, as "assets/js/<name>"
 */
export function measureRoutes({routes, chunkNames, manifest, sources, gzipOf, bootFiles, allFiles}) {
  if (!routes.length) throw new Error('route-js: routes.js declares no leaf route');
  if (!bootFiles.length) throw new Error('route-js: no boot files');
  const filesOfChunkName = (name) => {
    const ids = manifest.origins?.[name];
    if (!ids) {
      // webpack folds a module that main already imports statically (e.g.
      // @generated/docusaurus.config) into the boot files: no chunk of its own.
      if (name in sources) return [];
      throw new Error(`route-js: chunk ${name} is in neither client-manifest.json nor registry.js`);
    }
    return ids.flatMap((id) => (manifest.assets?.[id]?.js ?? []).map((asset) => asset.file));
  };

  // A doc page's own content: the chunk webpack names after the page's chunk
  // name (webpackChunkName in registry.js). Vendor code the page pulls in
  // lives in other chunks and stays on the platform side, so a dependency
  // imported by a single page still counts against the platform budget.
  const contentFiles = new Set(
    Object.keys(sources)
      .filter((name) => DOC_CONTENT.test(sources[name]))
      .flatMap((name) => filesOfChunkName(name).filter((file) => file.split('/').at(-1).startsWith(`${name}.`))),
  );
  if (!contentFiles.size) throw new Error('route-js: no doc-page content chunk found; manifests out of shape');

  const perRoute = routes.map(({path, keys}) => {
    const names = keys.flatMap((key) => {
      if (!(key in chunkNames)) throw new Error(`route-js: route ${key} is missing from routesChunkNames.json`);
      return chunkNamesOf(chunkNames[key]);
    });
    const files = new Set([...bootFiles, ...names.flatMap(filesOfChunkName)]);
    return {path, bytes: [...files].reduce((sum, file) => sum + gzipOf(file), 0)};
  }).sort((a, b) => b.bytes - a.bytes);

  const total = allFiles.reduce((sum, file) => sum + gzipOf(file), 0);
  const content = [...contentFiles].reduce((sum, file) => sum + gzipOf(file), 0);
  return {heaviest: perRoute[0], routes: perRoute.length, total, content, platform: total - content};
}
