
# ObjectSpotter - Test Report

## 1. Purpose

This report documents the functional validation
of ObjectSpotter, an offline browser-based object
detection application.

Testing focuses on software correctness,
offline execution, error handling, resource
management and detection limitations.

## 2. Test Environment

- Platform: macOS.
- Browser: Google Chrome.
- Node.js: 24.24.0.
- npm: 11.21.3.
- TensorFlow.js: 4.22.0.
- COCO-SSD: 2.2.3.
- Model: Lite MobileNet V2.
- Testing framework: native Node.js test runner.

## 3. Automated Testing

Commands:

    npm test
    npm run test:coverage

Results recorded on 29 December 2026:

| Test group | Tests | Passed | Failed |
|---|---:|---:|---:|
| Prediction filtering and classification | 14 | 14 | 0 |
| Renderer integration | 5 | 5 | 0 |
| Total | 19 | 19 | 0 |

No tests were skipped or cancelled.

### Code Coverage

| Module | Lines | Branches | Functions |
|---|---:|---:|---:|
| predictions.js | 100% | 100% | 100% |
| renderer.js | 100% | 100% | 100% |

Coverage applies only to the tested modules,
not the entire application.

Renderer tests use a mock Canvas context.
Actual graphical rendering is validated
through manual browser testing.

## 4. Functional Validation

| Test ID | Description | Result |
|---|---|---|
| REN-001 | Bounding box rendering | PASS |
| REN-002 | Rendering with filtered detections | PASS |
| REN-003 | Rendering of incorrect model predictions | PASS |
| INT-001 | Interactive confidence filtering | PASS |
| INT-002 | Detection table and statistics | PASS |
| INT-003 | Confidence colors and filtering presets | PASS |

Responsive layout and preservation of the
original JSON predictions were also verified
through manual testing.

## 5. Offline Validation

| Test ID | Description | Result |
|---|---|---|
| OFF-001 | Offline Proof of Concept | PASS |
| OFF-002 | Offline complete application | PASS |

The model manifest and weight files are
available locally after initial setup.

The application was tested with external
Internet connectivity disabled and browser
HTTP caching disabled.

The application was reloaded and local image
inference was successfully performed.

A local static HTTP server is still required.

## 6. Error Handling

| Test ID | Description | Result |
|---|---|---|
| ERR-001 | Corrupted image | PASS |
| ERR-002 | Recovery after image decoding failure | PASS |
| ERR-003 | Missing model manifest | PASS |
| ERR-004 | Model restoration | PASS |
| ERR-005 | Unavailable Canvas context (mock) | PASS |
| ERR-006 | No visible detections | PASS |

## 7. Resource Management

| Test ID | Description | Result |
|---|---|---|
| RES-001 | Consecutive image selection | PASS |
| RES-002 | Resource release and error recovery | PASS |

Temporary browser instrumentation was used
to monitor Object URL creation and revocation.

This validation does not establish the absence
of all possible JavaScript or GPU memory leaks.

## 8. Detection Error Analysis

### Case A - Confidence Threshold

A photograph containing a clock and a smartphone
produced the following predictions at a detector
threshold of 0.3:

- Clock: approximately 99.59%.
- Cell phone: approximately 46.02%.

The smartphone is excluded by a display
threshold of 0.5 and included at 0.3.

This illustrates the distinction between
detector output and display filtering.

### Case B - Incorrect Classification

A clipboard was incorrectly classified as
a cell phone with approximately 55.10%
confidence.

The actual smartphone was not localized.

The incorrect classification was already
present in the original detector output.

The renderer correctly represented the
returned prediction.

This represents a model-level detection error,
rather than a graphical rendering failure.

### Case C - Low-Confidence Prediction

A photograph containing a smartphone,
keyboard, plant and desk produced:

- Cell phone: 94.09%.
- Keyboard: 70.71%.
- Potted plant: 57.65%.
- Dining table: 34.84%.

The dining table classification is questionable
because the visible surface is a desk.

Confidence-based colors help users distinguish
predictions with different model scores.

Confidence does not guarantee correctness.

## 9. Performance Observations

Inference time is displayed by the application.

Exploratory measurements were collected during
development.

No dedicated performance benchmark was
conducted, since performance optimization
is outside the primary project scope.

## 10. Limitations

- Recognition is limited to the supported
  model classes.
- Incorrect classifications may occur.
- Objects may remain undetected.
- Confidence scores do not guarantee accuracy.
- Bounding box labels may overlap.
- Automated coverage is limited to two modules.
- No formal dataset-wide accuracy metrics
  were calculated.
- Resource testing is not a comprehensive
  memory profiling experiment.

## 11. Conclusion

All 19 automated tests passed.

The application successfully completed the
reported functional, offline, error handling
and resource management checks.

Manual test results are based on browser
observations and student verification.

ObjectSpotter demonstrates offline object
detection and explicitly exposes relevant
limitations of the underlying model.

A clean installation from a fresh repository
clone remains part of the final release review.
