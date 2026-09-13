const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const androidRoot = path.join(__dirname, '..', 'android', 'src', 'main', 'java');
const moduleSource = fs.readFileSync(
  path.join(
    androidRoot,
    'com',
    'doublesymmetry',
    'trackplayer',
    'module',
    'MusicModule.kt'
  ),
  'utf8'
);
const serviceSource = fs.readFileSync(
  path.join(
    androidRoot,
    'com',
    'doublesymmetry',
    'trackplayer',
    'service',
    'MusicService.kt'
  ),
  'utf8'
);

test('ReactMethod coroutine APIs use regular Kotlin methods for RN 0.86', () => {
  const expressionBodyMethods = moduleSource.match(
    /^\s*fun \w+\([^\n]*\)\s*=\s*scope\.launch\s*\{/gm
  );

  assert.equal(
    expressionBodyMethods,
    null,
    'ReactMethod coroutine APIs must launch from a block body'
  );
});

test('track bundle conversions accept nullable original items', () => {
  assert.match(
    moduleSource,
    /callback\.resolve\(musicService\.tracks\[index\]\.originalItem\?\.let \{ Arguments\.fromBundle\(it\) \}\)/
  );
  assert.match(
    moduleSource,
    /else musicService\.tracks\[musicService\.getCurrentTrackIndex\(\)\]\.originalItem\?\.let \{ Arguments\.fromBundle\(it\) \}/
  );
});

test('service events use the RN HeadlessJsTaskService ReactContext', () => {
  assert.doesNotMatch(
    serviceSource,
    /reactNativeHost\.reactInstanceManager\.currentReactContext/
  );
  assert.equal(
    (serviceSource.match(/reactContext\n/g) || []).length,
    2,
    'both event emitters must use the service ReactContext'
  );
});

const packageJson = require('../package.json');
test('archive installs include the public JavaScript and type entry points', () => {
  assert.ok(fs.existsSync(path.join(__dirname, '..', packageJson.main)));
  assert.ok(fs.existsSync(path.join(__dirname, '..', packageJson.types)));
});
test('maintainer preparation does not depend on Yarn or Git hooks', () => {
  assert.equal(packageJson.scripts.prepare, 'npm run build');
});
