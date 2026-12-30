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

The following manual results were recorded during development. Screenshot
observations and student-reported follow-up checks are distinguished below.

| Test ID | Description | Result |
|---|---|---|
| REN-001 | Bounding box rendering | PASS |
| REN-002 | Rendering at a detector threshold of 0.5 | PASS |
| REN-003 | Rendering of incorrect model predictions | PASS |
| INT-001 | Interactive confidence filtering | PASS |
| INT-002 | Detection table and statistics | PASS |
| INT-003 | Confidence colors and filtering presets | PASS |

The REN tests and the visible results of INT-001, INT-002 and INT-003
were reviewed using screenshots supplied by the student. The final preset,
responsive-layout, JSON-expansion and no-repeat-inference checks were
reported successful by the student. Network inactivity alone does not
establish that no local inference was executed; the controller's event
handlers also support the separation of filtering from inference.

## 5. Offline Validation

| Test ID | Description | Result |
|---|---|---|
| OFF-001 | Offline Proof of Concept | PASS (screenshots and student confirmation) |
| OFF-002 | Offline complete application | PASS (student-reported) |

The model manifest and weight files are
available locally after initial setup.

The application was tested with external
Internet connectivity disabled and browser
HTTP caching disabled.

The application was reloaded and local image
inference was successfully performed.

A local static HTTP server is still required. The server delivers static
files over the loopback interface; it does not perform inference or
receive photographs for processing.

### Reproduction procedure

After initial setup, run the following from the project root:

```bash
npm run build
shasum -a 256 -c docs/model-sha256.txt
diff -rq public/models/coco-ssd dist/models/coco-ssd
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open `http://127.0.0.1:4173/`, disable the browser HTTP cache in DevTools,
disable external connectivity while retaining loopback access, and reload
the page. Verify that model initialization and local photo inference
succeed and that the Network panel shows no external asset requests.

An external HTTP request should fail while a request to the local preview
should succeed. For example, from a separate terminal:

```bash
curl -I --connect-timeout 5 --max-time 10 https://www.google.com
curl -I http://127.0.0.1:4173/
```

The initial offline test (OFF-001) had browser screenshots of local asset
loading and inference, plus student confirmation of the connectivity and
asset comparison checks. The complete-application regression (OFF-002)
was reported successful by the student; individual terminal outputs and
screenshots for that run were not supplied. The commands above describe
the verification procedure, not a newly recorded execution.

## 6. Error Handling

| Test ID | Description | Result |
|---|---|---|
| ERR-001 | Corrupted image | PASS |
| ERR-002 | Recovery after image decoding failure | PASS |
| ERR-003 | Missing model manifest | PASS |
| ERR-004 | Model restoration | PASS |
| ERR-005 | Unavailable Canvas context (mock) | PASS |
| ERR-006 | No visible detections | PASS |

ERR-001 through ERR-004 were reported successful by the student.
ERR-005 verifies that the renderer throws the expected exception with an
unavailable mock Canvas context; it is not an end-to-end controller test.
ERR-006 was covered by automated renderer tests and manual interactive
checks. No new failure simulations were run during this report review.

## 7. Resource Management

| Test ID | Description | Result |
|---|---|---|
| RES-001 | Consecutive image selection | PASS |
| RES-002 | Resource release and error recovery | PASS |

The proposed procedure used temporary browser instrumentation to monitor
Object URL creation and revocation. Both tests were reported successful
by the student; exact counter values were not supplied. The expected
lifecycle is one active URL for the current valid image and no active
image URL after a failed decoding operation in this scenario.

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

Evidence: POC-003 (raw detector output) and REN-003 (Canvas rendering)
on 29 December 2026. These observations used a detector threshold of 0.5.
The photograph was obtained through Google Images; redistribution rights
were not verified. The image is not included in this report. For a public
demonstration, use a student-owned or appropriately licensed photograph,
and record its actual results rather than assuming the same prediction.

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
- Manual checks without attached evidence are student-reported.
- The detector threshold and maximum detection count limit the
  predictions available for display.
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
clone was successfully validated in OFF-003.


## 12. Final Clean Installation and Offline Validation

Test ID: OFF-003

Date: 30 December 2026

Validated commit: cb11bd6

### Procedure

The application was cloned from the public GitHub
repository into an independent temporary directory.

The installation procedure documented in the README
was followed without using files from the original
development directory.

### Installation Results

- Node.js: 24.24.0.
- npm: 11.21.3.
- Dependency installation: successful.
- npm audit: zero reported vulnerabilities.
- Model download: successful.
- SHA-256 verification: 6/6 files passed.
- Automated tests: 19/19 passed.
- Production build: successful.
- Source and production model assets: identical.

Line, branch and function coverage remained at
100% for predictions.js and renderer.js.

### Offline Validation

The production preview was served locally at
http://127.0.0.1:4173/.

External Internet connectivity was disabled by
the student.

The external curl request failed with a DNS
resolution error, while the local HTTP server
returned HTTP 200.

The application was reloaded in an incognito
browser window with HTTP caching disabled.

The model initialized successfully and object
detection was performed on a local photograph.

### Observed Detection Results

Image dimensions: 195 x 350 pixels.

Display threshold: 30%.

| Object | Confidence |
| --- | ---: |
| Cell phone | 94.09% |
| Keyboard | 70.71% |
| Potted plant | 57.65% |
| Dining table | 34.84% |

Visible detections: 4 of 4.

Observed detection time: 76.20 ms.

The Network panel displayed 12 requests,
including the local image Blob URL.

No external requests or HTTP failures were
observed in the recorded Network panel.

### Non-blocking Warnings

npm reported install-script policy warnings
for two indirect dependencies.

Vite reported a JavaScript bundle size warning.

Both installation and production build
completed successfully.

No unnecessary configuration changes were made.

### Outcome

PASS.

The clean installation and offline inference
demonstrate reproducibility on the tested
macOS environment.

The application is considered technically
complete.

### Limitations

This validation was performed on the student's
MacBook and does not establish compatibility
with every operating system or browser.

The observed inference time is descriptive,
not a controlled performance benchmark.

