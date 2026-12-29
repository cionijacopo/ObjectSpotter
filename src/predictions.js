
export const HIGH_CONFIDENCE_MIN = 0.75
export const MEDIUM_CONFIDENCE_MIN = 0.5

export function filterPredictions(
  predictions,
  minScore
) {
  return predictions.filter(
    prediction => prediction.score >= minScore
  )
}

export function getConfidenceBand(score) {
  if (score >= HIGH_CONFIDENCE_MIN) {
    return 'high'
  }

  if (score >= MEDIUM_CONFIDENCE_MIN) {
    return 'medium'
  }

  return 'low'
}
