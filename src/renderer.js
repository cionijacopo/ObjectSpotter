
import { getConfidenceBand } from './predictions.js'

const CONFIDENCE_COLORS = {
  high: {
    stroke: '#22c55e',
    background: '#166534'
  },

  medium: {
    stroke: '#f59e0b',
    background: '#92400e'
  },

  low: {
    stroke: '#ef4444',
    background: '#991b1b'
  }
}

export function renderDetections(
  canvas,
  image,
  predictions
) {
  const context = canvas.getContext('2d')

  if (!context) {
    throw new Error('Canvas 2D context is unavailable.')
  }

  // Preserve the original image coordinate system.
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight

  context.drawImage(
    image,
    0,
    0,
    canvas.width,
    canvas.height
  )

  const fontSize = Math.max(
    12,
    Math.round(canvas.width * 0.022)
  )

  context.lineWidth = Math.max(
    2,
    canvas.width * 0.004
  )

  context.font = `bold ${fontSize}px Arial`
  context.textBaseline = 'top'

  for (const prediction of predictions) {
    const [x, y, width, height] = prediction.bbox

    const confidence =
      (prediction.score * 100).toFixed(1)

    const label =
      `${prediction.class} ${confidence}%`

    // Select colors according to confidence.
    const band = getConfidenceBand(
      prediction.score
    )

    const colors = CONFIDENCE_COLORS[band]

    // Draw bounding box.
    context.strokeStyle = colors.stroke

    context.strokeRect(
      x,
      y,
      width,
      height
    )

    // Calculate label dimensions.
    const padding = 4

    const labelWidth = Math.min(
      canvas.width,
      context.measureText(label).width + padding * 2
    )

    const labelHeight = fontSize + padding * 2

    // Keep labels within the image boundaries.
    const labelX = Math.max(
      0,
      Math.min(x, canvas.width - labelWidth)
    )

    const labelY = Math.max(
      0,
      Math.min(
        y - labelHeight,
        canvas.height - labelHeight
      )
    )

    context.fillStyle = colors.background

    context.fillRect(
      labelX,
      labelY,
      labelWidth,
      labelHeight
    )

    context.fillStyle = '#ffffff'

    context.fillText(
      label,
      labelX + padding,
      labelY + padding,
      Math.max(1, labelWidth - padding * 2)
    )
  }
}
