
# Model Provenance

## Model

- Name: COCO-SSD SSDLite MobileNet V2
- Provider: TensorFlow
- Training dataset: COCO
- Supported object categories: 80
- Runtime: TensorFlow.js 4.22.0
- COCO-SSD library version: 2.2.3
- Download date: 29 December 2026

## Original Source

https://storage.googleapis.com/tfjs-models/savedmodel/ssdlite_mobilenet_v2/

## References

https://github.com/tensorflow/tfjs-models/tree/master/coco-ssd

https://www.kaggle.com/models/tensorflow/ssdlite-mobilenet-v2/tfJs/default/1

## Licensing

The official TensorFlow model card declares
the Apache License 2.0.

https://www.apache.org/licenses/LICENSE-2.0

The pretrained model assets are not redistributed
through this repository. They are downloaded
directly from the original hosting service
during the initial setup.

ObjectSpotter does not modify or retrain
the original model.

The referenced model card declares Apache 2.0.
The application downloads the TensorFlow.js model
from its original hosting endpoint.

The equivalence of the licensing terms for the
exact downloaded artifact has not been
independently verified.

## Integrity

The model consists of one JSON manifest
and five binary weight shards.

Their locally recorded SHA-256 checksums
are stored in docs/model-sha256.txt.

The setup script verifies all downloaded files
against these reference checksums.

These checksums are not independently published
upstream authenticity guarantees.

## Offline Operation

Internet access is required during initial setup.

After setup, all model files are available locally.
Inference runs entirely inside the browser
without an external inference service.

Offline execution was successfully tested
on 29 December 2026 in experiment OFF-001.
