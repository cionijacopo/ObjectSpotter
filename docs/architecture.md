# ObjectSpotter - Software Architecture

## 1. Architectural Overview

ObjectSpotter is a client-side HTML5 application for offline object detection. It uses a modular architecture based on JavaScript ES Modules.

Application control, image loading, model inference, prediction processing and graphical rendering are separated into independent modules.

The application does not require a remote inference server, database or external image processing service. A local static HTTP server serves the application and its assets.

## 2. Architectural Objectives

- Separation of concerns and maintainability.
- Independent module testing.
- Explicit management of local image resources.
- Offline execution after initial setup.
- Clear distinction between model predictions and graphical representation.
- Minimal external dependencies.

## 3. Module Structure

| Module | Responsibility |
| --- | --- |
| `src/main.js` | Application controller, events and state management |
| `src/detector.js` | Model initialization and inference |
| `src/imageLoader.js` | Local image decoding and resource management |
| `src/predictions.js` | Prediction filtering and confidence classification |
| `src/renderer.js` | Canvas-based graphical rendering |
| `index.html` | User interface structure |
| `src/style.css` | Visual presentation and responsive layout |

### Module Dependencies

The arrows indicate dependencies and interactions with the supporting APIs.

```mermaid
flowchart TD
    UI["index.html"] --> MAIN["main.js"]
    MAIN --> CSS["style.css"]
    MAIN --> LOADER["imageLoader.js"]
    MAIN --> DETECTOR["detector.js"]
    MAIN --> PRED["predictions.js"]
    MAIN --> RENDER["renderer.js"]
    DETECTOR --> TF["TensorFlow.js and COCO-SSD"]
    TF --> MODEL["Local model assets"]
    LOADER --> IMAGE["Image and Object URL APIs"]
    RENDER --> PRED
    RENDER --> CANVAS["Canvas API"]
```

## 4. Application Controller

The `main.js` module coordinates application initialization and user interactions. Its responsibilities include:

- Initializing the object detector and registering event listeners.
- Maintaining application state.
- Coordinating image loading and inference.
- Applying the selected display confidence threshold.
- Updating the Canvas, results table, detection summary and raw JSON output.
- Handling application errors and updating the availability of user controls.

The controller maintains four main state variables:

| Variable | Purpose |
| --- | --- |
| `model` | Initialized object detector |
| `currentImage` | Current decoded image and its release operation |
| `allPredictions` | Original detector output before display filtering |
| `detectionTime` | Duration of the most recent detection operation |

The controller delegates specialized operations to the other modules rather than implementing them directly.

## 5. Object Detection Module

The `detector.js` module encapsulates the interaction with TensorFlow.js and COCO-SSD. The selected model is Lite MobileNet V2 (`lite_mobilenet_v2`).

The module exports two asynchronous functions:

- `initializeDetector()`: waits for TensorFlow.js to be ready and loads the pretrained model from local assets.
- `detectObjects(model, image, minScore = 0.5)`: executes object detection and returns the predictions and elapsed detection time.

The model manifest is loaded from the following local URL:

```text
/models/coco-ssd/model.json
```

The `detectObjects()` function defines a default minimum confidence score of `0.5`. The application controller explicitly overrides this value with `DETECTION_MIN_SCORE = 0.3` when analyzing an image.

The maximum number of returned detections is 20 (`MAX_DETECTIONS`).

| Configuration | Value |
| --- | --- |
| Model variant | `lite_mobilenet_v2` |
| Default function threshold | `0.5` |
| Effective application detector threshold | `0.3` |
| Maximum detections | `20` |

Inference runs inside the browser. The module measures elapsed time using `performance.now()` around the awaited `model.detect()` call. This measurement excludes model initialization, image decoding and graphical rendering; it is not an end-to-end application latency measurement.

No model training or fine-tuning is performed.

## 6. Image Loading and Resource Management

The `imageLoader.js` module loads photographs selected through the HTML file input. Its exported `loadLocalImage(file)` function:

1. Checks that a local `File` object has been provided.
2. Creates an Object URL using `URL.createObjectURL(file)`.
3. Creates an `Image` object and assigns the Object URL to its source.
4. Decodes the image asynchronously using `image.decode()`.
5. Validates the decoded image dimensions.
6. Returns the image and a release operation.

The release operation is implemented as a lexical closure that retains access to the Object URL:

```javascript
release() {
  URL.revokeObjectURL(imageUrl)
}
```

### Resource Ownership

During image loading and inference, the controller temporarily stores the loaded image in the local variable `loadedImage`.

After successful inference, responsibility for the resource is transferred to the application state:

```javascript
currentImage = loadedImage
loadedImage = null
```

Setting the temporary reference to `null` prevents the `finally` block from prematurely releasing the Object URL after a successful transfer.

When another photograph is selected, `clearCurrentImage()` invokes the previous image's `release()` operation, clears the reference, resets the predictions and detection time, and clears the Canvas.

If image decoding or dimension validation fails, `loadLocalImage()` revokes the Object URL before propagating the exception. If inference fails before the transfer, the controller's `finally` block releases the temporary image resource.

```mermaid
flowchart TD
    A["Create Object URL"] --> B["Decode image"]
    B -->|Success| C["Temporary loadedImage"]
    B -->|Failure| R["Revoke Object URL"]
    C --> D["Run inference"]
    D -->|Failure| R
    D -->|Success| E["Transfer responsibility to currentImage"]
    E --> F["Retain image for interactive filtering"]
    F --> G["Select another image"]
    G --> R
```

This is explicit resource lifecycle management despite JavaScript providing automatic garbage collection for ordinary objects. Ownership is a programming convention in this application, not a statically enforced ownership system such as Rust's.

The Object URL tests verify this resource lifecycle but do not establish the absence of all possible JavaScript or GPU memory leaks.

## 7. Prediction Representation

COCO-SSD returns predictions containing an object class, a confidence score and bounding box coordinates.

For example, a representative prediction with rounded values is:

```json
{
  "class": "cell phone",
  "score": 0.9409,
  "bbox": [30, 170, 138, 64]
}
```

Bounding boxes use the representation `[x, y, width, height]`, where `x` and `y` identify the upper-left corner and the remaining values describe the box dimensions in pixels. Coordinates refer to the original image coordinate system.

## 8. Prediction Processing

The `predictions.js` module contains pure functions responsible for prediction processing.

### `filterPredictions(predictions, minScore)`

Returns a new array containing the predictions whose scores are greater than or equal to the selected threshold. It uses `Array.filter()` without modifying the original array or its prediction objects.

The returned array is a shallow selection: its elements are references to the original prediction objects, not deep copies.

### `getConfidenceBand(score)`

Classifies a confidence score using two shared constants:

- `HIGH_CONFIDENCE_MIN = 0.75`
- `MEDIUM_CONFIDENCE_MIN = 0.5`

For predictions in the application's intended display range, the resulting bands are:

| Band | Score interval | Color |
| --- | --- | --- |
| High | `0.75 <= score <= 1.0` | Green |
| Medium | `0.50 <= score < 0.75` | Orange |
| Low | `0.30 <= score < 0.50` | Red |

The function itself classifies any score below `0.5` as low. The detector and display threshold define the application's lower confidence limit of `0.3`.

The confidence bands are application design choices, not calibrated accuracy levels. The Canvas renderer and results table use the same classification function, keeping their color categories consistent.

## 9. Graphical Rendering

The `renderer.js` module uses the HTML5 Canvas API. Its exported `renderDetections(canvas, image, predictions)` function:

- Obtains the Canvas 2D context.
- Sets the Canvas dimensions to the original image dimensions.
- Draws the photograph.
- Draws each supplied bounding box using the original coordinates.
- Selects confidence-based colors using `getConfidenceBand()`.
- Displays class labels and confidence scores.
- Clamps label positions toward the image boundaries and limits label width.

The Canvas labels display confidence scores rounded to one decimal place; the results table displays two decimal places. Filtering and confidence classification use the original numerical scores, not the rounded display values.

The renderer does not execute inference, filter predictions or determine which objects are present. It visualizes the predictions supplied by the controller. Consequently, an incorrect model prediction can be rendered correctly.

Labels may overlap in crowded photographs, and very small images can limit label readability.

## 10. Application Data Flow

### Image Selection

```mermaid
flowchart TD
    A["Select local image"] --> B["Release previous image and reset state"]
    B --> C["Load and decode image"]
    C --> D["Execute model inference"]
    D --> E["Store current image and original predictions"]
    E --> F["Apply display threshold"]
    F --> G["Render Canvas"]
    F --> H["Update results table"]
    F --> I["Update detection summary"]
    E --> J["Preserve raw JSON"]
```

### Confidence Filtering

```mermaid
flowchart TD
    A["Slider or preset button"] --> B["Update display threshold"]
    B --> C["Filter stored predictions"]
    C --> D["Redraw Canvas"]
    C --> E["Update results table"]
    C --> F["Update detection summary"]
```

The model is not executed again when the display confidence threshold changes. The controller's `updateView()` function derives the visible predictions from `allPredictions` and updates the graphical and textual representations.

The **Show all** preset sets the display threshold to `0.3`. The **High confidence only** preset sets it to `0.75`. Both presets modify the existing slider value instead of introducing a separate filtering state.

The raw JSON panel retains the original detector output, before display filtering, for debugging and subsequent filtering.

Post-inference filtering is not necessarily equivalent to executing the detector with a different minimum confidence score, because that score can also affect detector post-processing.

## 11. Asynchronous Programming

Model initialization, image decoding and inference use asynchronous operations. The application uses JavaScript Promises and `async`/`await` to coordinate their completion.

Image selection is enabled after successful model initialization. During image analysis, the controller disables the file input, confidence slider and preset buttons to prevent overlapping user-triggered operations. After successful inference, the filtering controls are enabled again.

The `finally` block restores image selection and resets the file input value after the analysis operation completes or fails. Resetting the input allows the same file to be selected again.

Asynchronous programming does not imply that inference is executed in a separate JavaScript worker. The application does not implement a dedicated worker or explicit multithreading.

## 12. Exception Handling

The application uses `try`, `catch`, `finally` and `throw` to handle failures and manage resources.

| Failure scenario | Application behavior |
| --- | --- |
| Model initialization failure | Displays `Model initialization failed.`; image selection remains disabled. |
| Image loading or decoding failure | Displays `Image loading failed.`; clears previous results and allows a new image selection. |
| Object detection failure | Displays `Object detection failed.`; releases the temporary loaded image and allows a new selection. |
| Canvas rendering failure | Displays `Rendering failed.` and hides the Canvas. |
| No predictions above the display threshold | Displays the original photograph without bounding boxes and an explanatory table message. This is not treated as an exception. |

Rendering failures are handled separately from model inference failures. The controller updates the results table and detection summary before attempting Canvas rendering. If `renderDetections()` throws an exception, `updateView()` catches it and hides the Canvas.

The previously generated detector predictions remain available in the results table and raw JSON output. The current image is retained, allowing subsequent view updates or replacement by another photograph.

Error handling is designed around the expected initialization, decoding, inference and rendering failures. It does not claim exhaustive recovery from every possible unexpected runtime or DOM error.

The application distinguishes between execution failures and incorrect predictions generated by the object detection model.

## 13. Offline Architecture

The initial setup downloads application dependencies and pretrained model assets. The setup script verifies the downloaded model manifest and weight files using recorded SHA-256 checksums.

During execution, the local HTTP server provides the application, bundled JavaScript dependencies and model files. TensorFlow.js executes inference inside the browser.

Selected photographs are accessed using local Object URLs rather than being uploaded to the local HTTP server or to an external processing service.

After initial setup, external Internet connectivity is not required for inference. A local static HTTP server is still required by the documented execution procedure. Offline operation does not depend on the browser retaining previously downloaded resources in its HTTP cache.

See [model-provenance.md](model-provenance.md) for model origin and setup information, and [test-report.md](test-report.md) for the offline validation results.

## 14. Testability

The modular architecture enables independent testing of prediction processing and graphical rendering.

The native Node.js test runner is used without additional testing dependencies:

- Prediction functions are tested directly with controlled inputs and boundary values.
- Renderer tests use a mock Canvas context that records drawing operations, including coordinates, colors and labels.
- Browser-specific behavior and offline execution are validated through manual tests.

The recorded automated suite contains 19 passing tests. The reported line, branch and function coverage is 100% for `predictions.js` and `renderer.js`, not for the entire application.

Mock Canvas tests verify drawing instructions rather than actual pixel rendering. Detailed results and limitations are available in [test-report.md](test-report.md).

## 15. Advanced Programming Concepts

| Concept | Application |
| --- | --- |
| Modular programming | JavaScript ES Modules using `import` and `export` |
| Abstraction | Exported module interfaces, such as `initializeDetector()` and `detectObjects()` |
| Lexical scoping and closures | `release()` retains access to its associated `imageUrl` |
| Higher-order functions | `Array.filter()` and `Array.forEach()` accept callbacks |
| Pure functions | Prediction filtering and confidence classification |
| Destructuring | Extraction of bounding box coordinates and detection results |
| Asynchronous programming | Promises and `async`/`await` |
| Exception handling | `try`, `catch`, `finally` and `throw` |
| Resource management | Object URL creation, transfer of responsibility and release |
| Event-driven programming | Browser event listeners for image selection and confidence controls |
| Duck typing | Mock Canvas objects expose the methods expected by the renderer |
| Separation of concerns | Independent responsibilities for inference, loading, filtering and rendering |

## 16. Design Limitations

- The application maintains a single current image and its associated predictions.
- Bounding box labels may overlap when objects are close to each other.
- Recognition is limited to the supported classes of the pretrained model.
- Incorrect classifications and missed detections can occur.
- Confidence scores do not guarantee classification correctness.
- Display filtering cannot recover predictions that the detector did not return.
- Automated tests cover prediction processing and renderer operations, not the full browser application or model accuracy.

The architecture intentionally avoids additional frameworks and services to maintain a limited, reproducible project scope.
