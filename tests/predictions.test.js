
import test from 'node:test'
import assert from 'node:assert/strict'

import {
  filterPredictions,
  getConfidenceBand
} from '../src/predictions.js'

// Representative test fixtures based on
// previous detection experiments.
const predictions = [
  { class: 'cell phone', score: 0.9409 },
  { class: 'keyboard', score: 0.7071 },
  { class: 'potted plant', score: 0.5765 },
  { class: 'dining table', score: 0.3484 }
]

// ----------------------------------------
// Confidence filtering
// ----------------------------------------

test('filterPredictions returns all detections at 0.3', () => {
  const result = filterPredictions(predictions, 0.3)

  assert.deepEqual(result, predictions)
})

test('filterPredictions returns three detections at 0.5', () => {
  const result = filterPredictions(predictions, 0.5)

  assert.deepEqual(result, predictions.slice(0, 3))
})

test('filterPredictions returns high-confidence detections at 0.75', () => {
  const result = filterPredictions(predictions, 0.75)

  assert.deepEqual(result, [predictions[0]])
})

test('filterPredictions returns no detections at 1.0', () => {
  const result = filterPredictions(predictions, 1.0)

  assert.deepEqual(result, [])
})

test('filterPredictions handles an empty array', () => {
  const result = filterPredictions([], 0.5)

  assert.deepEqual(result, [])
})

test('filterPredictions includes scores equal to the threshold', () => {
  const input = [
    { class: 'object-a', score: 0.4999 },
    { class: 'object-b', score: 0.5 },
    { class: 'object-c', score: 0.5001 }
  ]

  const result = filterPredictions(input, 0.5)

  assert.deepEqual(result, [input[1], input[2]])
})

test('filterPredictions includes a perfect score at threshold 1.0', () => {
  const input = [
    { class: 'object-a', score: 0.9999 },
    { class: 'object-b', score: 1.0 }
  ]

  const result = filterPredictions(input, 1.0)

  assert.deepEqual(result, [input[1]])
})

test('filterPredictions does not mutate the original array', () => {
  const input = Object.freeze([
    Object.freeze({ class: 'object-a', score: 0.4 }),
    Object.freeze({ class: 'object-b', score: 0.8 })
  ])

  const result = filterPredictions(input, 0.5)

  assert.equal(input.length, 2)
  assert.equal(input[0].score, 0.4)
  assert.deepEqual(result, [input[1]])
  assert.notStrictEqual(result, input)
})

// ----------------------------------------
// Confidence classification
// ----------------------------------------

test('getConfidenceBand classifies 0.3 as low', () => {
  assert.equal(getConfidenceBand(0.3), 'low')
})

test('getConfidenceBand classifies 0.4999 as low', () => {
  assert.equal(getConfidenceBand(0.4999), 'low')
})

test('getConfidenceBand classifies 0.5 as medium', () => {
  assert.equal(getConfidenceBand(0.5), 'medium')
})

test('getConfidenceBand classifies 0.7499 as medium', () => {
  assert.equal(getConfidenceBand(0.7499), 'medium')
})

test('getConfidenceBand classifies 0.75 as high', () => {
  assert.equal(getConfidenceBand(0.75), 'high')
})

test('getConfidenceBand classifies 1.0 as high', () => {
  assert.equal(getConfidenceBand(1.0), 'high')
})
