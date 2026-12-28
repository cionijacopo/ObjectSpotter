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

## Development

    npm run dev

Open the local URL displayed in the terminal.

## Production Build

    npm run build
    npm run preview -- --host 127.0.0.1

## Project Status

The development environment and GitHub repository
have been configured.

The initial Vite scaffold builds successfully.
Object detection and offline model integration
have not yet been implemented or verified.

## Documentation

- [Requirements](docs/requirements.md)
- [Development Roadmap](docs/roadmap.md)
- [AI Usage Log](docs/ai-usage.md)

## License

The intended project license and third-party model
redistribution terms will be reviewed before release.

## References

- https://www.tensorflow.org/js
- https://github.com/tensorflow/tfjs-models/tree/master/coco-ssd
- https://vite.dev/
