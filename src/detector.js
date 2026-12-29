
import * as tf from '@tensorflow/tfjs'
import * as cocoSsd from '@tensorflow-models/coco-ssd'

const MODEL_URL = '/models/coco-ssd/model.json'
const MAX_DETECTIONS = 20

export async function initializeDetector() {
  await tf.ready()

  console.log('TensorFlow.js version:', tf.version.tfjs)
  console.log('Active backend:', tf.getBackend())

  const model = await cocoSsd.load({
    base: 'lite_mobilenet_v2',
    modelUrl: MODEL_URL
  })

  console.log('COCO-SSD model loaded successfully.')

  return model
}

export async function detectObjects(
  model,
  image,
  minScore = 0.5
) {
  const startTime = performance.now()

  const predictions = await model.detect(
    image,
    MAX_DETECTIONS,
    minScore
  )

  const elapsedTime = performance.now() - startTime

  return {
    predictions,
    elapsedTime
  }
}
