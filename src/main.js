
import './style.css'

import * as tf from '@tensorflow/tfjs'
import * as cocoSsd from '@tensorflow-models/coco-ssd'

// DOM elements
const status = document.querySelector('#status')
const imageInput = document.querySelector('#image-input')
const imagePreview = document.querySelector('#image-preview')
const results = document.querySelector('#results')

// Application state
let model = null
let imageUrl = null

// Initialize TensorFlow.js and load the pretrained model
async function initializeModel() {
  try {
    status.textContent = 'Initializing TensorFlow.js...'

    await tf.ready()

    console.log('TensorFlow.js version:', tf.version.tfjs)
    console.log('Active backend:', tf.getBackend())

    status.textContent = 'Loading COCO-SSD model...'

    model = await cocoSsd.load({
      base: 'lite_mobilenet_v2',
      modelUrl: '/models/coco-ssd/model.json'
    })

    status.textContent = 'Model ready.'
    imageInput.disabled = false

    console.log('COCO-SSD model loaded successfully.')
  } catch (error) {
    status.textContent = 'Model initialization failed.'

    console.error('Model initialization error:', error)
  }
}

// Load a local image and execute object detection
async function handleImageSelection(event) {
  const file = event.target.files[0]

  if (!file || !model) {
    return
  }

  imageInput.disabled = true
  results.textContent = 'Waiting for predictions...'
  imagePreview.hidden = true

  let stage = 'Image loading'

  try {
    status.textContent = 'Loading image...'

    // Release the previous image URL
    if (imageUrl) {
      URL.revokeObjectURL(imageUrl)
    }

    // Create a local URL for the selected file
    imageUrl = URL.createObjectURL(file)

    imagePreview.src = imageUrl

    // Wait until the image is decoded
    await imagePreview.decode()

    imagePreview.hidden = false

    console.log('Image dimensions:', {
      width: imagePreview.naturalWidth,
      height: imagePreview.naturalHeight
    })

    stage = 'Object detection'

    status.textContent = 'Running object detection...'

    const startTime = performance.now()

    const predictions = await model.detect(
      imagePreview,
      20,
      0.5
    )

    const elapsedTime = performance.now() - startTime

    // Display and inspect the actual predictions
    results.textContent = JSON.stringify(
      predictions,
      null,
      2
    )

    console.log('Predictions:', predictions)
    console.table(predictions)

    console.log(
      'Detection time:',
      elapsedTime.toFixed(2),
      'ms'
    )

    status.textContent =
      `Detection completed: ${predictions.length} objects ` +
      `in ${elapsedTime.toFixed(0)} ms.`

  } catch (error) {
    status.textContent = `${stage} failed.`

    results.textContent = 'No results available.'

    console.error(`${stage} error:`, error)
  } finally {
    imageInput.disabled = false
    imageInput.value = ''
  }
}

// Register the image selection event
imageInput.addEventListener(
  'change',
  handleImageSelection
)

// Start the application
initializeModel()
