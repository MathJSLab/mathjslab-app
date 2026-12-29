import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dependencyGroups = ['dependencies', 'devDependencies', 'optionalDependencies', 'peerDependencies'];
const publicPackages = ['mathjslab', 'mathjslab-markdown'];
const versionPattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;
const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

function isLocalReference(value) {
    return typeof value === 'string' && (/(?:^|[+:@])(?:file|link|workspace|portal|patch):/i.test(value) || /^(?:\.{1,2}(?:[/\\]|$)|[/\\]|~[/\\]|[A-Za-z]:[/\\])/.test(value));
}

function isRegistrySpecification(value) {
    // A first-party registry version/range/tag must not select another source.
    return typeof value === 'string' && value.trim() !== '' && !isLocalReference(value) && !/[:/\\]/.test(value);
}

function hasIntegrity(value) {
    if (typeof value !== 'string' || !value.trim()) return false;
    const sizes = { sha256: 32, sha384: 48, sha512: 64 };
    return value
        .trim()
        .split(/\s+/)
        .every((token) => {
            const match = /^(sha256|sha384|sha512)-([A-Za-z0-9+/]+={0,2})$/.exec(token);
            if (!match) return false;
            const bytes = Buffer.from(match[2], 'base64');
            return bytes.length === sizes[match[1]] && bytes.toString('base64') === match[2];
        });
}

/**
 * Check publication configuration using supplied data only, without mutation or I/O.
 * Registry availability, dependency compatibility and release gates are separate checks.
 */
export function checkPublicationConfig({ metadata, lock, changes } = {}) {
    const issues = [];
    const add = (code, message) => issues.push({ code, message });
    const version = typeof metadata?.version === 'string' ? metadata.version : null;
    const dependencies = Object.fromEntries(publicPackages.map((name) => [name, typeof metadata?.dependencies?.[name] === 'string' ? metadata.dependencies[name] : null]));

    if (!isRecord(metadata)) add('METADATA_MISSING', 'package.json must contain an object.');
    if (!version || !versionPattern.test(version)) add('VERSION_INVALID', 'package.json must declare an explicit release version.');
    if (!isRecord(lock)) add('LOCK_MISSING', 'package-lock.json must contain an object.');
    if (lock?.version !== version || !version) add('LOCK_VERSION_MISMATCH', 'package-lock.json version must match package.json version.');
    const packages = isRecord(lock?.packages) ? lock.packages : {};
    const lockRoot = isRecord(packages['']) ? packages[''] : null;
    if (!lockRoot) add('LOCK_ROOT_MISSING', 'package-lock.json must include packages[""].');
    else {
        if (lockRoot.version !== version || !version) add('LOCK_ROOT_VERSION_MISMATCH', 'package-lock.json packages[""].version must match package.json version.');
        for (const group of dependencyGroups) {
            const declared = isRecord(metadata?.[group]) ? metadata[group] : {};
            const locked = isRecord(lockRoot[group]) ? lockRoot[group] : {};
            for (const name of [...new Set([...Object.keys(declared), ...Object.keys(locked)])].sort()) {
                if (declared[name] !== locked[name]) add('LOCK_ROOT_DEPENDENCY_MISMATCH', `package-lock.json packages[""].${group}[${JSON.stringify(name)}] differs from package.json.`);
            }
        }
    }

    if (typeof changes !== 'string') add('CHANGELOG_MISSING', 'CHANGES.md must be supplied.');
    else {
        const normalized = changes.replaceAll('\r\n', '\n');
        const headings = [...normalized.matchAll(/^##[ \t]+(.+?)[ \t]*$/gm)];
        if (!version || !headings.some((heading) => heading[1] === version)) add('RELEASE_NOTES_MISSING', 'CHANGES.md must contain a heading for the current package version.');
        for (const [index, heading] of headings.entries()) {
            if (heading[1].toLowerCase() !== 'unreleased') continue;
            const section = normalized
                .slice(heading.index + heading[0].length, headings[index + 1]?.index)
                .replace(/<!--[\s\S]*?-->/g, '')
                .trim();
            if (section) add('UNRELEASED_NOTES', 'Move pending Unreleased notes into the selected release before publication.');
        }
    }

    for (const group of dependencyGroups) {
        if (metadata?.[group] !== undefined && !isRecord(metadata[group])) add('DEPENDENCY_MAP_INVALID', `package.json ${group} must contain an object.`);
        for (const [name, specification] of Object.entries(isRecord(metadata?.[group]) ? metadata[group] : {})) {
            const location = `package.json ${group}[${JSON.stringify(name)}]`;
            if (typeof specification !== 'string' || !specification.trim()) add('DEPENDENCY_SPEC_INVALID', `${location} must contain a dependency specification.`);
            else if (isLocalReference(specification)) add('LOCAL_DEPENDENCY_REFERENCE', `${location} uses a local reference: ${specification}`);
        }
    }

    const overrideObjects = new WeakSet();
    const scanOverrides = (value, location) => {
        if (typeof value === 'string') {
            if (isLocalReference(value)) add('LOCAL_OVERRIDE_REFERENCE', `${location} uses a local override: ${value}`);
        } else if (isRecord(value) && !overrideObjects.has(value)) {
            overrideObjects.add(value);
            for (const [selector, specification] of Object.entries(value)) {
                const selectorVersion = selector.lastIndexOf('@');
                if (isLocalReference(selector) || (selectorVersion > 0 && isLocalReference(selector.slice(selectorVersion + 1))))
                    add('LOCAL_OVERRIDE_REFERENCE', `${location} contains a local override selector: ${selector}`);
                scanOverrides(specification, `${location}[${JSON.stringify(selector)}]`);
            }
        }
    };
    scanOverrides(metadata?.overrides, 'package.json overrides');

    for (const name of publicPackages) {
        const specification = metadata?.dependencies?.[name];
        if (!isRegistrySpecification(specification)) add('PUBLIC_DEPENDENCY_SPEC', `${name} must declare a public registry version/range instead of a local, Git, URL or workspace source.`);
        const entry = packages[`node_modules/${name}`];
        if (!isRecord(entry)) {
            add('PUBLIC_DEPENDENCY_LOCK_MISSING', `The lockfile must include node_modules/${name}.`);
            continue;
        }
        if (entry.link === true) add('PUBLIC_DEPENDENCY_LOCK_LINKED', `node_modules/${name} must not be a development link.`);
        if (typeof entry.version !== 'string' || !versionPattern.test(entry.version)) add('PUBLIC_DEPENDENCY_LOCK_VERSION', `node_modules/${name} must record a concrete package version.`);
        if (entry.resolved !== `https://registry.npmjs.org/${name}/-/${name}-${entry.version}.tgz`)
            add('PUBLIC_DEPENDENCY_LOCK_REGISTRY', `node_modules/${name} must resolve to its versioned public npm tarball.`);
        if (!hasIntegrity(entry.integrity)) add('PUBLIC_DEPENDENCY_LOCK_INTEGRITY', `node_modules/${name} must record a valid registry integrity value.`);
    }

    for (const [name, entry] of Object.entries(packages)) {
        if (name && (!name.startsWith('node_modules/') || /\\/.test(name) || name.split('/').some((part) => part === '.' || part === '..')))
            add('LOCAL_LOCK_PACKAGE_KEY', `The lockfile contains a local/workspace package path: ${name}`);
        if (!isRecord(entry)) add('LOCK_PACKAGE_INVALID', `The lockfile package ${JSON.stringify(name)} must contain an object.`);
        else if (entry.link === true) add('LOCAL_LOCK_LINK', `The lockfile package ${JSON.stringify(name)} is linked.`);
    }

    // Inspect dependency references, not legitimate relative bin/license paths.
    // Also cover nested dependencies and requires records in legacy lockfiles.
    const visited = new WeakSet();
    const checkReference = (value, location) => {
        if (isLocalReference(value)) add('LOCAL_LOCK_REFERENCE', `${location} uses a local reference: ${value}`);
    };
    const scanPackage = (entry, location, legacy = false) => {
        if (!isRecord(entry) || visited.has(entry)) return;
        visited.add(entry);
        for (const field of ['resolved', 'version', 'from']) checkReference(entry[field], `${location}.${field}`);
        for (const group of [...dependencyGroups, 'requires']) {
            if (entry[group] === undefined) continue;
            if (!isRecord(entry[group])) {
                add('LOCK_DEPENDENCY_MAP_INVALID', `${location}.${group} must contain an object.`);
                continue;
            }
            for (const [name, specification] of Object.entries(entry[group])) {
                const dependencyLocation = `${location}.${group}[${JSON.stringify(name)}]`;
                if (typeof specification === 'string') checkReference(specification, dependencyLocation);
                else if (legacy && group === 'dependencies' && isRecord(specification)) scanPackage(specification, dependencyLocation, true);
                else add('LOCK_DEPENDENCY_SPEC_INVALID', `${dependencyLocation} must contain a dependency specification.`);
            }
        }
    };
    for (const [name, entry] of Object.entries(packages)) scanPackage(entry, `package-lock.json packages[${JSON.stringify(name)}]`);
    if (isRecord(lock?.dependencies)) {
        for (const [name, entry] of Object.entries(lock.dependencies)) {
            const location = `package-lock.json dependencies[${JSON.stringify(name)}]`;
            if (typeof entry === 'string') checkReference(entry, location);
            else scanPackage(entry, location, true);
        }
    }
    return { ready: issues.length === 0, version, dependencies, issues };
}

function main() {
    const args = process.argv.slice(2);
    if (args.length > 1 || args.some((arg) => arg !== '--json')) throw new Error('Usage: npm run verify:publication:config [-- --json]');
    const root = new URL('../', import.meta.url);
    const result = checkPublicationConfig({
        metadata: JSON.parse(readFileSync(new URL('package.json', root), 'utf8')),
        lock: JSON.parse(readFileSync(new URL('package-lock.json', root), 'utf8')),
        changes: readFileSync(new URL('CHANGES.md', root), 'utf8'),
    });
    if (args.includes('--json')) console.log(JSON.stringify(result, null, 2));
    else {
        console.log(`Publication configuration ${result.ready ? 'ready locally' : 'has pending changes'} (version ${result.version ?? 'unknown'}).`);
        for (const issue of result.issues) console.log(`${issue.code}: ${issue.message}`);
        console.log('Local configuration only; registry availability, dependency compatibility and release gates are not checked.');
    }
    process.exitCode = result.ready ? 0 : 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try {
        main();
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
