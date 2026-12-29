
import './style.css'

import {
  initializeDetector,
  detectObjects
} from './detector.js'

import { loadLocalImage } from './imageLoader.js'
import { renderDetections } from './renderer.js'
import {
  filterPredictions,
  getConfidenceBand,
  HIGH_CONFIDENCE_MIN
} from './predictions.js'

// DOM elements
const status = document.querySelector('#status')
const imageInput = document.querySelector('#image-input')
const canvas = document.querySelector('#image-canvas')
const results = document.querySelector('#results')

const confidenceInput =
  document.querySelector('#confidence-threshold')

const confidenceValue =
  document.querySelector('#confidence-value')

const detectionSummary =
  document.querySelector('#detection-summary')

const detectionTableBody =
  document.querySelector('#detection-table-body')

const showAllButton =
  document.querySelector('#show-all')

const highConfidenceButton =
  document.querySelector('#high-confidence-only')

// Configuration
const DETECTION_MIN_SCORE = 0.3

// Application state
let model = null
let currentImage = null
let allPredictions = []
let detectionTime = 0

async function initializeApplication() {
  try {
    status.textContent =
      'Initializing object detector...'

    model = await initializeDetector()

    status.textContent = 'Model ready.'
    imageInput.disabled = false

  } catch (error) {
    status.textContent =
      'Model initialization failed.'

    console.error('Initialization error:', error)
  }
}


function renderPredictionTable(
  predictions,
  emptyMessage = 'No detections above the selected threshold.'
) {
  detectionTableBody.replaceChildren()

  if (predictions.length === 0) {
    const row = document.createElement('tr')
    const cell = document.createElement('td')

    cell.colSpan = 3
    cell.textContent = emptyMessage

    row.appendChild(cell)
    detectionTableBody.appendChild(row)

    return
  }

  predictions.forEach((prediction, index) => {
    const row = document.createElement('tr')

    const indexCell = document.createElement('td')
    const classCell = document.createElement('td')
    const confidenceCell = document.createElement('td')

    indexCell.textContent = index + 1
    classCell.textContent = prediction.class

    confidenceCell.textContent =
      `${(prediction.score * 100).toFixed(2)}%`

    const band = getConfidenceBand(prediction.score)

    confidenceCell.classList.add(
      `confidence-${band}`
    )

    row.append(
      indexCell,
      classCell,
      confidenceCell
    )

    detectionTableBody.appendChild(row)
  })
}


function updateView() {
  const threshold =
    Number(confidenceInput.value) / 100

  confidenceValue.textContent =
    `${confidenceInput.value}%`

  if (!currentImage) {
    return
  }

  const visiblePredictions = filterPredictions(
    allPredictions,
    threshold
  )

  renderPredictionTable(visiblePredictions)

  detectionSummary.textContent =
  `Showing ${visiblePredictions.length} ` +
  `of ${allPredictions.length} detections. ` +
  `Image: ${currentImage.image.naturalWidth} × ` +
  `${currentImage.image.naturalHeight} px. ` +
  `Detection time: ${detectionTime.toFixed(2)} ms.`

  try {
    renderDetections(
      canvas,
      currentImage.image,
      visiblePredictions
    )

    canvas.hidden = false

    status.textContent =
      `Detection completed in ` +
      `${detectionTime.toFixed(0)} ms.`

  } catch (error) {
    canvas.hidden = true
    status.textContent = 'Rendering failed.'

    console.error('Rendering error:', error)
  }
}

function clearCurrentImage() {
  if (currentImage) {
    currentImage.release()
    currentImage = null
  }

  allPredictions = []
  detectionTime = 0

  canvas.hidden = true
  canvas.width = 0
  canvas.height = 0
}

async function handleImageSelection(event) {
  const file = event.target.files[0]

  if (!file || !model) {
    return
  }

  imageInput.disabled = true
  confidenceInput.disabled = true

  showAllButton.disabled = true
  highConfidenceButton.disabled = true

  clearCurrentImage()
  renderPredictionTable([], 'Analyzing image...')

  results.textContent = 'Waiting for predictions...'
  detectionSummary.textContent = 'Analyzing image...'

  let stage = 'Image loading'
  let loadedImage = null

  try {
    status.textContent = 'Loading image...'

    loadedImage = await loadLocalImage(file)

    console.log('Image dimensions:', {
      width: loadedImage.image.naturalWidth,
      height: loadedImage.image.naturalHeight
    })

    stage = 'Object detection'

    status.textContent =
      'Running object detection...'

    const {
      predictions,
      elapsedTime
    } = await detectObjects(
      model,
      loadedImage.image,
      DETECTION_MIN_SCORE
    )

    // Transfer the image to the application state.
    currentImage = loadedImage
    loadedImage = null

    allPredictions = predictions
    detectionTime = elapsedTime

    // Preserve unfiltered detector output.
    results.textContent = JSON.stringify(
      allPredictions,
      null,
      2
    )

    console.log('Predictions:', allPredictions)
    console.table(allPredictions)

    console.log(
      'Detection time:',
      detectionTime.toFixed(2),
      'ms'
    )

    confidenceInput.disabled = false
    showAllButton.disabled = false
    highConfidenceButton.disabled = false

    updateView()

  } catch (error) {
    status.textContent = `${stage} failed.`

    results.textContent = 'No results available.'
    detectionSummary.textContent = 'Analysis failed.'

    console.error(`${stage} error:`, error)
    renderPredictionTable([], 'Analysis failed.')

  } finally {
    if (loadedImage) {
      loadedImage.release()
    }

    imageInput.disabled = false
    imageInput.value = ''
  }
}

imageInput.addEventListener(
  'change',
  handleImageSelection
)

confidenceInput.addEventListener(
  'input',
  updateView
)

function setDisplayThreshold(score) {
  confidenceInput.value = String(
    Math.round(score * 100)
  )

  updateView()
}

showAllButton.addEventListener('click', () => {
  setDisplayThreshold(DETECTION_MIN_SCORE)
})

highConfidenceButton.addEventListener('click', () => {
  setDisplayThreshold(HIGH_CONFIDENCE_MIN)
})

initializeApplication()
