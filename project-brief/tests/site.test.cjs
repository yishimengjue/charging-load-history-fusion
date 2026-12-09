const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const pages = ['index.html', 'methods.html', 'data.html'];
const read = name => new TextDecoder('utf-8', { fatal: true }).decode(readFileSync(path.join(root, name)));

test('public files contain no client branding, local machine paths or credentials', () => {
  const files = [...pages, 'styles.css', 'sources.md', 'figures/method-pipeline.svg'];
  for (const file of files) {
    assert.doesNotMatch(read(file), /中石化|中石油|sinopec|\/Users\/|\/var\/folders\/|gh[oprs]_[A-Za-z0-9]+/i, file + ': private publication content');
  }
});

test('local links and assets resolve, including cross-page anchors', () => {
  for (const page of pages) {
    const html = read(page);
    for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const href = match[1];
      if (/^(https?:|mailto:|data:)/.test(href)) continue;
      const [file, fragment] = href.split('#');
      const target = file || page;
      assert.ok(existsSync(path.join(root, target)), page + ': missing ' + target);
      if (fragment) {
        assert.ok(read(target).includes('id="' + fragment + '"'), page + ': missing anchor ' + href);
      }
    }
  }
});

test('navigation identifies the current page and reaches all three pages', () => {
  for (const page of pages) {
    const html = read(page);
    const nav = html.match(/<nav class="main-nav"[\s\S]*?<\/nav>/)[0];
    const links = [...nav.matchAll(/<a\b([^>]+)>/g)].map(match => match[1]);
    assert.deepEqual(links.map(attrs => attrs.match(/href="([^"]+)"/)[1]), pages);
    const current = links.filter(attrs => attrs.includes('aria-current="page"'));
    assert.equal(current.length, 1);
    assert.ok(current[0].includes('href="' + page + '"'));
  }
});

test('heading and disclosure targets are unique and details start collapsed', () => {
  for (const page of pages) {
    const html = read(page);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, page + ': duplicate anchor IDs');
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    for (const details of html.matchAll(/<details\b([^>]*)>([\s\S]*?)<\/details>/g)) {
      assert.equal(/\bopen\b/.test(details[1]), false);
      assert.ok(/<summary>[^<]+<\/summary>/.test(details[2]));
    }
  }
});
