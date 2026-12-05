import assert from 'node:assert/strict'
import test from 'node:test'
import manifest from '@cullenlabs/ui/package.json' with { type: 'json' }

test('installing the React library requires only UI SDK core and the React host', () => {
  assert.deepEqual(Object.keys({ ...manifest.dependencies, ...manifest.optionalDependencies }), ['@ui-sdk/core'])
  assert.deepEqual(Object.keys(manifest.peerDependencies), ['react'])
})
