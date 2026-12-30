# Project Requirements

## Assignment

B01 - Offline Object Spotter

Advanced Programming Final Examination 2026/27.
Individual project catalogue, pages 1 and 9.


## Mandatory Requirements

| ID | Requirement | Status | Evidence |
| --- | --- | --- | --- |
| R01 | HTML5 web application | Completed | index.html |
| R02 | Local photograph loading | Completed | imageLoader.js, ERR-001, ERR-002 |
| R03 | Pretrained object detector | Completed | detector.js, model-provenance.md |
| R04 | Browser-based inference | Completed | TensorFlow.js and COCO-SSD |
| R05 | Bounding boxes and class labels | Completed | renderer.js, REN-001 |
| R06 | Locally available application, libraries and model | Completed | Production build, model setup script |
| R07 | Detection after offline reload | Completed | OFF-001, OFF-002 |
| R08 | No transmission of images to external services | Completed | Local inference, offline validation |
| R09 | Analysis of a missed or mistaken detection | Completed | REN-003, test-report.md |
| R10 | Distinction between detection and software errors | Completed | Detection error analysis, ERR tests |
| R11 | AI prompts, verification and decisions documented | In progress | Local AI usage log |

Detailed validation results are available in
[test-report.md](test-report.md).

Final assignment compliance and reproducibility
will be reviewed before release.


## Additional Features

These features are project design choices rather than
mandatory assignment requirements.

- Confidence scores.
- Object count.
- Inference execution time.
- Adjustable confidence threshold.
- Loading and error states.
- Detection results table.
- Confidence-based bounding box colors.
- Quick confidence filtering presets.
- Filtering without repeated model inference.
- Collapsible raw JSON output.
- Responsive dark-mode interface.
- Automated testing.

## Out of Scope

- Model training or fine-tuning.
- Video processing.
- Real-time webcam detection.
- Object tracking.
- Remote inference servers.
- Database.
- User authentication.
- Cloud infrastructure.
- Custom object classes.
- Live camera detection.

Camera support was considered as a possible extension
but was excluded from the current release because
local photographs satisfy the B01 requirements.

## Acceptance Criteria

The application must successfully detect objects
in local photographs and display the results.

After setup, external network access must be
disabled and the page reloaded. Detection must
remain functional.

At least one actual missed or incorrect detection
must be documented and distinguished from model
loading or rendering failures.

Relevant AI prompts and their verification must
be recorded.

All results must be reproducible or supported
by inspectable evidence.
