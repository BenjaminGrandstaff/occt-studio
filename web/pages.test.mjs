import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');

test('both pages ship their full module graph and shared annotations', () => {
    const classic = read('index.html');
    const studio = read('sketch-studio.html');
    const pending = [classic, studio];
    const visited = new Set();

    while (pending.length) {
        const source = pending.pop();
        for (const [, name] of source.matchAll(/\b(?:from\s+|import\s*)['"](?:\.\/|\/)([^'"]+)['"]/g)) {
            if (visited.has(name)) continue;
            visited.add(name);
            pending.push(read(name));
        }
    }

    assert.match(classic, /href="\/studio"/);
    assert.match(studio, /href="\/"/);
    assert.ok(visited.has('sketch-studio-app.mjs'));
    assert.ok(visited.has('viewer.mjs'));
    for (const name of ['annotations.js', 'annotations.css', 'annotation-panel.html']) {
        assert.ok(classic.includes(`/${name}`));
        assert.ok(read(name).length);
    }
});
