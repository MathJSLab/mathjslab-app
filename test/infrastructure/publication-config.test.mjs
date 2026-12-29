import assert from 'node:assert/strict';
import test from 'node:test';
import { checkPublicationConfig } from '../../script/verify-publication-config.mjs';

// Synthetic registry metadata, without claims about published package availability.
function publicConfiguration() {
    const dependencies = { mathjslab: '^3.0.0', 'mathjslab-markdown': '^9.0.0' };
    const metadata = { name: 'mathjslab-app', version: '1.26.0', dependencies, devDependencies: { compiler: 'npm:typescript@7.1.2' } };
    const integrity = 'sha512-' + Buffer.alloc(64, 1).toString('base64');
    const lock = {
        name: metadata.name,
        version: metadata.version,
        lockfileVersion: 3,
        packages: {
            '': structuredClone(metadata),
            'node_modules/mathjslab': { version: '3.0.0', resolved: 'https://registry.npmjs.org/mathjslab/-/mathjslab-3.0.0.tgz', integrity },
            'node_modules/mathjslab-markdown': { version: '9.0.0', resolved: 'https://registry.npmjs.org/mathjslab-markdown/-/mathjslab-markdown-9.0.0.tgz', integrity },
            'node_modules/compiler': { version: '7.1.2', dev: true, bin: { tsc: './bin/tsc' } },
        },
    };
    return { metadata, lock, changes: '# Release notes\n\n## Unreleased\n\n<!-- Future changes go here. -->\n\n## 1.26.0\n\n- Prepared release.\n' };
}

const hasIssue = (result, code) => result.issues.some((issue) => issue.code === code);

test('accepts a public configuration without changing supplied metadata', () => {
    const configuration = publicConfiguration();
    const before = structuredClone(configuration);
    const result = checkPublicationConfig(configuration);
    assert.equal(result.ready, true);
    assert.equal(result.version, '1.26.0');
    assert.deepEqual(result.dependencies, configuration.metadata.dependencies);
    assert.deepEqual(result.issues, []);
    assert.deepEqual(configuration, before);
});

test('requires all three release versions and the root dependency records to agree', () => {
    for (const mutate of [
        (configuration) => (configuration.lock.version = '1.25.0'),
        (configuration) => (configuration.lock.packages[''].version = '1.25.0'),
        (configuration) => delete configuration.lock.packages[''],
        (configuration) => (configuration.metadata.devDependencies.compiler = 'npm:typescript@7.2.0'),
        (configuration) => (configuration.lock.packages[''].dependencies.obsolete = '^1.0.0'),
    ]) {
        const configuration = publicConfiguration();
        mutate(configuration);
        const result = checkPublicationConfig(configuration);
        assert.equal(result.ready, false);
        assert.ok(result.issues.some((issue) => issue.code.startsWith('LOCK_')));
    }
    assert.equal(checkPublicationConfig().ready, false);
});

test('requires current release notes and no remaining Unreleased changes', () => {
    const configuration = publicConfiguration();
    configuration.changes = '# Release notes\r\n\r\n## Unreleased\r\n\r\n- Still pending.\r\n\r\n## 1.25.0\r\n\r\n- Old release.\r\n';
    const result = checkPublicationConfig(configuration);
    assert.equal(result.ready, false);
    assert.ok(hasIssue(result, 'RELEASE_NOTES_MISSING'));
    assert.ok(hasIssue(result, 'UNRELEASED_NOTES'));
    configuration.changes = '## 1.26.0\n\n- New release.\n';
    assert.equal(checkPublicationConfig(configuration).ready, true);
});

test('rejects local references in every metadata dependency group, including aliases', () => {
    const references = ['file:../shared', 'workspace:*', 'link:../shared', '../shared', 'H:\\shared', 'npm:alias@file:../shared', 'git+file:///shared'];
    for (const group of ['dependencies', 'devDependencies', 'optionalDependencies', 'peerDependencies']) {
        for (const specification of references) {
            const configuration = publicConfiguration();
            configuration.metadata[group] ??= {};
            configuration.lock.packages[''][group] ??= {};
            configuration.metadata[group].local = specification;
            configuration.lock.packages[''][group].local = specification;
            const result = checkPublicationConfig(configuration);
            assert.equal(result.ready, false, `${group}: ${specification}`);
            assert.ok(hasIssue(result, 'LOCAL_DEPENDENCY_REFERENCE'), `${group}: ${specification}`);
        }
    }
});

test('first-party dependencies cannot select Git, URL, workspace or sibling sources', () => {
    for (const name of ['mathjslab', 'mathjslab-markdown']) {
        for (const specification of ['git+https://github.com/example/package.git', 'example/package#main', 'https://example.test/package.tgz', 'file:../sibling', 'workspace:^']) {
            const configuration = publicConfiguration();
            configuration.metadata.dependencies[name] = specification;
            configuration.lock.packages[''].dependencies[name] = specification;
            const result = checkPublicationConfig(configuration);
            assert.equal(result.ready, false, `${name}: ${specification}`);
            assert.ok(hasIssue(result, 'PUBLIC_DEPENDENCY_SPEC'));
        }
    }
});

test('rejects nested local overrides and scoped local selectors while allowing dependency references and bin paths', () => {
    const configuration = publicConfiguration();
    configuration.metadata.bin = { app: './bin/app.js' };
    configuration.metadata.overrides = {
        sanitizer: '$mathjslab',
        'parent@^1.0.0': { child: 'file:../child' },
        '@scope/selector@workspace:*': { child: '^1.0.0' },
    };
    const result = checkPublicationConfig(configuration);
    assert.equal(result.ready, false);
    const overrideIssues = result.issues.filter((issue) => issue.code === 'LOCAL_OVERRIDE_REFERENCE');
    assert.equal(overrideIssues.length, 2);
    assert.ok(overrideIssues.some((issue) => issue.message.includes('file:../child')));
    assert.ok(overrideIssues.some((issue) => issue.message.includes('@scope/selector@workspace:*')));
    configuration.metadata.overrides = { sanitizer: '$mathjslab', '@scope/selector@^1.0.0': { child: '^1.0.0' } };
    assert.equal(checkPublicationConfig(configuration).ready, true);
});

test('requires an installed-package lock record with registry provenance and integrity', () => {
    for (const [mutate, code] of [
        [(entry) => (entry.link = true), 'PUBLIC_DEPENDENCY_LOCK_LINKED'],
        [(entry) => (entry.resolved = 'git+https://example.test/package.git'), 'PUBLIC_DEPENDENCY_LOCK_REGISTRY'],
        [(entry) => delete entry.integrity, 'PUBLIC_DEPENDENCY_LOCK_INTEGRITY'],
        [(entry) => (entry.integrity = 'sha512-YQ=='), 'PUBLIC_DEPENDENCY_LOCK_INTEGRITY'],
        [(entry) => delete entry.version, 'PUBLIC_DEPENDENCY_LOCK_VERSION'],
    ]) {
        const configuration = publicConfiguration();
        mutate(configuration.lock.packages['node_modules/mathjslab']);
        const result = checkPublicationConfig(configuration);
        assert.equal(result.ready, false);
        assert.ok(hasIssue(result, code));
    }
    const configuration = publicConfiguration();
    delete configuration.lock.packages['node_modules/mathjslab-markdown'];
    assert.ok(hasIssue(checkPublicationConfig(configuration), 'PUBLIC_DEPENDENCY_LOCK_MISSING'));
});

test('rejects transitive local paths, linked packages and dependency references throughout the lock', () => {
    for (const [entryName, entry, code] of [
        ['packages/shared', { version: '1.0.0' }, 'LOCAL_LOCK_PACKAGE_KEY'],
        ['../sibling', { version: '1.0.0' }, 'LOCAL_LOCK_PACKAGE_KEY'],
        ['node_modules/shared', { link: true }, 'LOCAL_LOCK_LINK'],
        ['node_modules/parent/node_modules/shared', { version: '1.0.0', resolved: 'file:vendor/shared.tgz' }, 'LOCAL_LOCK_REFERENCE'],
        ['node_modules/parent', { version: '1.0.0', dependencies: { shared: 'workspace:^' } }, 'LOCAL_LOCK_REFERENCE'],
        ['node_modules/parent', { version: '1.0.0', optionalDependencies: { shared: '../shared' } }, 'LOCAL_LOCK_REFERENCE'],
        ['node_modules/parent', { version: '1.0.0', peerDependencies: { shared: 'link:../shared' } }, 'LOCAL_LOCK_REFERENCE'],
    ]) {
        const configuration = publicConfiguration();
        configuration.lock.packages[entryName] = entry;
        const result = checkPublicationConfig(configuration);
        assert.equal(result.ready, false, entryName);
        assert.ok(hasIssue(result, code), entryName);
    }
    const configuration = publicConfiguration();
    configuration.lock.dependencies = { legacy: { version: '1.0.0', requires: { shared: 'file:../shared' } } };
    assert.ok(hasIssue(checkPublicationConfig(configuration), 'LOCAL_LOCK_REFERENCE'));
});
