# ObjectSpotter

Offline browser-based object detection.

Advanced Programming - Final Project B01
Academic Year 2026/27

## Overview

ObjectSpotter is a web application designed to detect
common objects in local photographs using a pretrained
object detection model.

Inference runs entirely in the browser, without sending
images to external services.

The final application must work offline after its
initial setup.

## Technology Stack

| Technology | Version |
| --- | --- |
| Node.js | 24.24.0 |
| npm | 11.21.3 |
| Vite | 8.4.6 |
| TensorFlow.js | 4.22.0 |
| COCO-SSD | 2.2.3 |
| JavaScript | ES Modules |
| HTML | HTML5 |
| CSS | Standard CSS |
| Rendering | Canvas API |

## Installation

Clone the repository:

git clone https://github.com/cionijacopo/ObjectSpotter.git
cd ObjectSpotter

Configure the Node.js environment and install dependencies:

    nvm install
    nvm use
    npm ci
    bash scripts/setup-model.sh

## Development

    npm run dev

Open the local URL displayed in the terminal.

## Production Build

    npm run build
    npm run preview -- --host 127.0.0.1


## Project Status

- Phase 1 - Project Setup: completed.
- Phase 2 - Proof of Concept: completed.
- Phase 3 - Offline Model Integration: validated.
- Phase 4 - Core Application Development: next.

The application currently supports:

- TensorFlow.js and COCO-SSD initialization.
- Automated pretrained model setup.
- Local model storage and checksum verification.
- Local image selection and decoding.
- Browser-based object detection.
- JSON prediction output.
- Confidence scores and bounding box coordinates.
- Detection time measurement.
- Basic error handling.
- Offline execution after initial setup.

Offline inference was successfully tested on
29 December 2026 using the production build
with external connectivity disabled.

The next development milestone is the graphical
application, including bounding box rendering,
object labels and confidence filtering.


## Documentation

- [Requirements](docs/requirements.md)
- [Development Roadmap](docs/roadmap.md)
- [AI Usage Log](docs/ai-usage.md)
- [Model Provenance](docs/model-provenance.md)

## License

The intended project license and third-party model
redistribution terms will be reviewed before release.

## References

- https://www.tensorflow.org/js
- https://github.com/tensorflow/tfjs-models/tree/master/coco-ssd
- https://vite.dev/
