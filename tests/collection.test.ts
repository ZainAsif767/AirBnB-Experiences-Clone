import test from 'node:test'
import assert from 'node:assert/strict'
import { parseSaved, select, toggle } from '../src/collection.ts'

test('format filters include sold-out experiences and preserve listing order', () => {
  assert.deepEqual(select('All', []).map(item => item.id), [1, 2, 3])
  assert.deepEqual(select('Online', []).map(item => item.id), [1, 2])
  assert.deepEqual(select('In person', []).map(item => item.id), [3])
})

test('saving and removing an experience leaves previous selections unchanged', () => {
  const saved = toggle([], 3)
  const none = toggle(saved, 3)
  assert.deepEqual(select('Saved', saved).map(item => item.id), [3])
  assert.deepEqual(select('Saved', none), [])
})

test('restore only unique, current identifiers and tolerate invalid data', () => {
  assert.deepEqual(parseSaved('[3,2,3,null,"1",400]'), [2, 3])
  for (const input of [null, '{}', 'invalid', 'null']) {
    assert.deepEqual(parseSaved(input), [])
  }
})
