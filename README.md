
# ObjectSpotter

Offline browser-based object detection.

**Advanced Programming - Final Project B01**

Academic Year 2026/27

## Overview

ObjectSpotter is a web application that detects
common objects in local photographs using a
pretrained object detection model.

Inference runs entirely inside the browser.
Images are not uploaded to external services.

After the initial setup, the application can
operate without Internet access.

## Features

- Local photograph selection and decoding.
- Pretrained COCO-SSD object detection.
- Canvas-based bounding boxes and class labels.
- Confidence scores.
- Confidence-based bounding box colors.
- Interactive confidence threshold.
- Show all and high-confidence-only presets.
- Filtering without repeated model inference.
- Dynamic detection results table.
- Image dimensions and detection time.
- Collapsible raw JSON output.
- Responsive dark-mode interface.
- Error handling and resource management.
- Automated tests.

## Confidence Visualization

| Confidence score | Category | Color |
| --- | --- | --- |
| 0.75 <= score <= 1.0 | High | Green |
| 0.50 <= score < 0.75 | Medium | Orange |
| 0.30 <= score < 0.50 | Low | Red |

The detector uses a minimum confidence score
of 0.3.

The display threshold can be adjusted between
30% and 100% without repeating model inference.

Confidence scores represent model confidence,
not guaranteed prediction correctness.

## Technology Stack

| Technology | Version |
| --- | --- |
| Node.js | 24.24.0 |
| npm | 11.21.3 |
| Vite | 8.4.6 |
| TensorFlow.js | 4.22.0 |
| COCO-SSD | 2.2.3 |
| Model | Lite MobileNet V2 |
| JavaScript | ES Modules |
| HTML | HTML5 |
| CSS | Standard CSS |
| Rendering | Canvas API |
| Testing | Native Node.js test runner |

## Installation

The initial setup requires Internet access,
Node Version Manager (NVM), Git and Bash.

Clone the repository:

```bash
git clone https://github.com/cionijacopo/ObjectSpotter.git
cd ObjectSpotter
```

Configure the Node.js environment:

```bash
nvm install
nvm use
npm ci
```

Download and verify the pretrained model assets:

```bash
bash scripts/setup-model.sh
```

The setup script downloads the model manifest
and weight files and verifies their SHA-256
checksums.

## Development

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Production Build

```bash
npm run build
npm run preview -- --host 127.0.0.1
```

Open http://127.0.0.1:4173/ using the default
preview port, or the URL reported by Vite.

## Offline Usage

After completing the initial setup:

1. Build the application.
2. Start the local production preview server.
3. Disable external Internet connectivity.
4. Reload the application.
5. Select a local photograph.
6. Explore the detection results.

All required application resources and model
assets are available locally.

A local static HTTP server is still required.
No remote inference server is involved.

## Usage

1. Wait for the model initialization to complete.
2. Select a JPG, PNG or WEBP photograph.
3. Inspect bounding boxes and object labels.
4. Adjust the display confidence threshold.
5. Use Show all to display all available detections.
6. Use High confidence only to display green boxes.
7. Inspect the results table and raw JSON output.

## Automated Testing

```bash
npm test
npm run test:coverage
```

Recorded results:

- 19 automated tests passed.
- No failed, skipped or cancelled tests.
- 100% line, branch and function coverage
  for predictions.js and renderer.js.

Coverage applies exclusively to the tested
modules, not the entire application.

Manual tests also cover offline operation,
image loading, error recovery and resource
management.

See the test report for further details.

## Limitations

- Recognition is limited to the classes
  supported by the pretrained model.
- Incorrect classifications may occur.
- Objects may remain undetected.
- Confidence scores do not guarantee accuracy.
- Bounding box labels may overlap.
- Predictions below the detector threshold
  are not available for display.

No model training or fine-tuning is performed.

## Project Status

Technical development and validation are complete.

The application was successfully installed
from a clean GitHub clone and tested offline
on 30 December 2026.

All 19 automated tests passed.

See the [Test Report](docs/test-report.md)
for detailed validation results.

Final examination documentation and release
preparation remain pending.

## Documentation

- [Requirements](docs/requirements.md)
- [Development Roadmap](docs/roadmap.md)
- [Test Report](docs/test-report.md)
- [Model Provenance](docs/model-provenance.md)
- [Software Architecture](docs/architecture.md)

The AI usage log is maintained locally during
development and will be reviewed before release.

## License

ObjectSpotter was developed as an academic project
for the Advanced Programming course.

No separate open-source license has been assigned
to the application source code on the main branch.

Third-party libraries and pretrained model assets
remain subject to their respective licenses.

See [Model Provenance](docs/model-provenance.md)
for additional information.

## References

- https://www.tensorflow.org/js
- https://github.com/tensorflow/tfjs-models/tree/master/coco-ssd
- https://vite.dev/
- https://nodejs.org/
