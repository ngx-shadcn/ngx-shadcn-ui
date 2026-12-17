#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const [, , command, ...rawArgs] = process.argv;
const repoRoot = path.resolve(import.meta.dirname, '..');
const registryPath = path.join(repoRoot, 'registry.json');
const libRoot = path.join(repoRoot, 'projects/shadcn-ng/src');
const registryDir = path.join(libRoot, 'lib/components');
const utilsDir = path.join(libRoot, 'lib/utils');
const themeCssPath = path.join(libRoot, 'styles/theme.css');

const DEFAULT_CONFIG = {
  $schema: 'https://ui.shadcn.com/schema.json',
  style: 'default',
  tailwind: {
    css: 'src/styles.css',
    cssVariables: true,
  },
  aliases: {
    ui: 'src/app/ui',
    utils: 'src/app/utils',
  },
};

function loadConfig() {
  const cfgPath = path.resolve(process.cwd(), 'components.json');
  if (fs.existsSync(cfgPath)) {
    try {
      return JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    } catch {
      console.warn('Warning: could not parse components.json, using defaults.');
    }
  }
  return DEFAULT_CONFIG;
}

function loadRegistry() {
  if (!fs.existsSync(registryPath)) return null;
  return JSON.parse(fs.readFileSync(registryPath, 'utf8'));
}

function copyComponent(name, uiBase, utilsBase, overwrite = false) {
  const src = path.join(registryDir, name);
  const dest = path.join(uiBase, name);
  if (!fs.existsSync(src)) {
    console.error(`Component "${name}" not found.`);
    return false;
  }
  if (fs.existsSync(dest) && !overwrite) {
    console.log(`Skipped "${name}" (already exists; pass --overwrite to replace).`);
    return true;
  }
  fs.mkdirSync(dest, { recursive: true });
  for (const file of fs.readdirSync(src)) {
    const content = fs.readFileSync(path.join(src, file), 'utf8');
    // Rewrite ../../utils/ import to match configured utils path
    const relUtils = path.relative(dest, utilsBase).replace(/\\/g, '/');
    const rewritten = content.replace(/from ['"]\.\.\/\.\.\/utils\//g, `from '${relUtils}/`);
    fs.writeFileSync(path.join(dest, file), rewritten, 'utf8');
  }
  console.log(`Added "${name}" -> ${path.relative(process.cwd(), dest)}`);
  return true;
}

if (command === 'init') {
  const cfgPath = path.resolve(process.cwd(), 'components.json');
  if (!fs.existsSync(cfgPath)) {
    fs.writeFileSync(cfgPath, JSON.stringify(DEFAULT_CONFIG, null, 2) + '\n', 'utf8');
    console.log('Created components.json');
  } else {
    console.log('components.json already exists.');
  }

  const cfg = loadConfig();
  const utilsDest = path.resolve(process.cwd(), cfg.aliases?.utils ?? 'src/app/utils');
  fs.mkdirSync(utilsDest, { recursive: true });
  fs.cpSync(utilsDir, utilsDest, { recursive: true });
  console.log(`Copied utilities -> ${path.relative(process.cwd(), utilsDest)}`);

  const themeDest = path.resolve(process.cwd(), 'src/shadcn-ng-theme.css');
  if (!fs.existsSync(themeDest)) {
    fs.copyFileSync(themeCssPath, themeDest);
    console.log('Copied Tailwind v4 theme -> src/shadcn-ng-theme.css');
  }
  console.log('\nInitialization complete! Run `node cli/index.mjs add button` to add components.');
} else if (command === 'list') {
  const components = fs.readdirSync(registryDir).sort();
  console.log(`Available shadcn-ng components (${components.length}):\n` + components.map((c) => '  - ' + c).join('\n'));
} else if (command === 'add') {
  const flags = new Set(rawArgs.filter((a) => a.startsWith('--')));
  const requested = rawArgs.filter((a) => !a.startsWith('--'));
  const overwrite = flags.has('--overwrite') || flags.has('-y');
  const addAll = flags.has('--all');

  const cfg = loadConfig();
  const uiBase = path.resolve(process.cwd(), cfg.aliases?.ui ?? 'src/app/ui');
  const utilsBase = path.resolve(process.cwd(), cfg.aliases?.utils ?? 'src/app/utils');
  fs.mkdirSync(uiBase, { recursive: true });

  const allComponents = fs.readdirSync(registryDir).sort();
  const targets = addAll ? allComponents : requested;
  if (targets.length === 0) {
    console.error('Please specify at least one component name or pass --all.');
    process.exit(1);
  }

  const registry = loadRegistry();
  const registryMap = new Map((registry?.items ?? []).map((item) => [item.name, item]));
  const queue = [...targets];
  const visited = new Set();
  let needsUtils = false;

  while (queue.length > 0) {
    const name = queue.shift();
    if (!name || visited.has(name)) continue;
    visited.add(name);
    const item = registryMap.get(name);
    if (item?.registryDependencies) {
      for (const dep of item.registryDependencies) {
        if (dep === 'utils/cn') needsUtils = true;
        else if (!visited.has(dep)) queue.push(dep);
      }
    }
    copyComponent(name, uiBase, utilsBase, overwrite);
  }

  if (needsUtils && !fs.existsSync(path.join(utilsBase, 'cn.ts'))) {
    fs.mkdirSync(utilsBase, { recursive: true });
    fs.copyFileSync(path.join(utilsDir, 'cn.ts'), path.join(utilsBase, 'cn.ts'));
    console.log(`Added utility "cn.ts" -> ${path.relative(process.cwd(), path.join(utilsBase, 'cn.ts'))}`);
  }
} else if (command === 'diff' && rawArgs.length > 0) {
  const cfg = loadConfig();
  const uiBase = path.resolve(process.cwd(), cfg.aliases?.ui ?? 'src/app/ui');
  for (const name of rawArgs) {
    const srcDir = path.join(registryDir, name);
    const localDir = path.join(uiBase, name);
    if (!fs.existsSync(srcDir)) {
      console.error(`Component "${name}" not found in registry.`);
      continue;
    }
    if (!fs.existsSync(localDir)) {
      console.log(`Component "${name}" is not installed locally.`);
      continue;
    }
    let changed = false;
    for (const file of fs.readdirSync(srcDir)) {
      const a = fs.readFileSync(path.join(srcDir, file), 'utf8').trim();
      const bPath = path.join(localDir, file);
      const b = fs.existsSync(bPath) ? fs.readFileSync(bPath, 'utf8').trim() : '';
      if (a !== b) {
        console.log(`Modified: ${name}/${file}`);
        changed = true;
      }
    }
    if (!changed) console.log(`Up to date: ${name}`);
  }
} else {
  console.log(
    [
      'shadcn-ng CLI',
      '',
      'Usage:',
      '  node cli/index.mjs init',
      '  node cli/index.mjs list',
      '  node cli/index.mjs add <component...> [--overwrite]',
      '  node cli/index.mjs add --all [--overwrite]',
      '  node cli/index.mjs diff <component...>',
    ].join('\n')
  );
}
