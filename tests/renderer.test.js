
import test from 'node:test'
import assert from 'node:assert/strict'

import { renderDetections } from '../src/renderer.js'
import { filterPredictions } from '../src/predictions.js'

// Controlled image fixture.
const image = {
  naturalWidth: 600,
  naturalHeight: 400
}

// Representative synthetic predictions.
const predictions = [
  {
    class: 'cell phone',
    score: 0.9409,
    bbox: [30, 170, 138, 64]
  },
  {
    class: 'keyboard',
    score: 0.7071,
    bbox: [135, 126, 58, 52]
  },
  {
    class: 'dining table',
    score: 0.3484,
    bbox: [0, 80, 195, 270]
  }
]

// Simulate the Canvas API and record drawing calls.
function createMockCanvas() {
  const calls = {
    images: [],
    boxes: [],
    labels: []
  }

  const context = {
    drawImage(...args) {
      calls.images.push(args)
    },

    strokeRect(...coordinates) {
      calls.boxes.push({
        coordinates,
        color: this.strokeStyle
      })
    },

    measureText(text) {
      return {
        width: text.length * 7
      }
    },

    fillRect() {},

    fillText(text) {
      calls.labels.push(text)
    }
  }

  const canvas = {
    width: 0,
    height: 0,

    getContext(type) {
      return type === '2d' ? context : null
    }
  }

  return { canvas, calls }
}

// ----------------------------------------
// Renderer integration tests
// ----------------------------------------

test('renderer preserves original image dimensions and draws the image', () => {
  const { canvas, calls } = createMockCanvas()

  renderDetections(canvas, image, [])

  assert.equal(canvas.width, 600)
  assert.equal(canvas.height, 400)

  assert.deepEqual(calls.images, [
    [image, 0, 0, 600, 400]
  ])
})

test('renderer draws all confidence bands with correct colors and coordinates', () => {
  const { canvas, calls } = createMockCanvas()

  const visible = filterPredictions(
    predictions,
    0.3
  )

  renderDetections(canvas, image, visible)

  assert.deepEqual(calls.boxes, [
    {
      coordinates: [30, 170, 138, 64],
      color: '#22c55e'
    },
    {
      coordinates: [135, 126, 58, 52],
      color: '#f59e0b'
    },
    {
      coordinates: [0, 80, 195, 270],
      color: '#ef4444'
    }
  ])

  assert.deepEqual(calls.labels, [
    'cell phone 94.1%',
    'keyboard 70.7%',
    'dining table 34.8%'
  ])
})

test('renderer draws only high-confidence detections after filtering', () => {
  const { canvas, calls } = createMockCanvas()

  const visible = filterPredictions(
    predictions,
    0.75
  )

  renderDetections(canvas, image, visible)

  assert.equal(calls.boxes.length, 1)

  assert.deepEqual(calls.boxes[0], {
    coordinates: predictions[0].bbox,
    color: '#22c55e'
  })

  assert.deepEqual(calls.labels, [
    'cell phone 94.1%'
  ])
})

test('renderer preserves the image when no predictions pass the threshold', () => {
  const { canvas, calls } = createMockCanvas()

  const visible = filterPredictions(
    predictions,
    1.0
  )

  renderDetections(canvas, image, visible)

  assert.equal(calls.images.length, 1)
  assert.equal(calls.boxes.length, 0)
  assert.equal(calls.labels.length, 0)
})

test('renderer throws an error when the 2D context is unavailable', () => {
  const canvas = {
    getContext() {
      return null
    }
  }

  assert.throws(
    () => renderDetections(canvas, image, []),
    /Canvas 2D context is unavailable/
  )
})

