# ObjectSpotter - Development Roadmap

Project start: 28 December 2026
Target release: v1.0.0

Estimated workload: 18 hours.
Contingency budget: 6 additional hours.

These are planning estimates, not measured durations.

## Phase 1 - Project Setup (2h)

- [x] Verify development environment.
- [x] Configure Visual Studio Code.
- [x] Install Node.js 24 using NVM.
- [x] Initialize Vite vanilla project.
- [x] Configure .nvmrc.
- [x] Install TensorFlow.js and COCO-SSD.
- [x] Remove optional Vite DevTools.
- [x] Verify production build.
- [x] Verify development server startup.
- [x] Initialize local Git repository.
- [x] Verify .gitignore.
- [x] Create initial commit.
- [x] Create GitHub repository.
- [x] Configure SSH authentication.
- [x] Push initial commit.
- [x] Configure main as default branch.
- [x] Verify starter page in browser.
- [x] Review and commit initial documentation.

## Phase 2 - Proof of Concept (2h)

- [x] Initialize TensorFlow.js.
- [x] Load pretrained COCO-SSD model.
- [x] Load local photographs.
- [x] Execute first real inference.
- [x] Inspect predictions.
- [x] Experiment with confidence thresholds.
- [x] Analyze preliminary detection errors.
- [x] Test multiple photographs.
- [x] Verify production build and preview.
- [x] Add a local SVG favicon.
- [x] Complete local AI usage log.
- [x] Commit and push Proof of Concept.


## Phase 3 - Offline Model Integration (2h)

- [x] Identify the original model source.
- [x] Download the model manifest.
- [x] Download all five weight shards.
- [x] Record and verify SHA-256 checksums.
- [x] Configure local model loading.
- [x] Verify local HTTP requests.
- [x] Generate the production build.
- [x] Verify model files in the production directory.
- [x] Disable external network access.
- [x] Reload with browser caching disabled.
- [x] Verify offline inference.
- [x] Compare remote and local model predictions.
- [x] Implement automated model setup.
- [x] Verify automated model setup.
- [x] Document model provenance and licensing status.
- [x] Exclude downloaded model assets from Git.
- [x] Commit and push offline integration.



## Phase 4 - Core Application Development (4h)

- [x] Implement application layout.
- [x] Implement image loader.
- [x] Implement detector module.
- [x] Implement Canvas renderer.
- [x] Implement prediction filtering module.
- [x] Display bounding boxes and class labels.
- [x] Display confidence scores.
- [x] Implement interactive confidence filtering.
- [x] Implement detection results table.
- [x] Display image dimensions and detection time.
- [x] Preserve original JSON predictions.
- [x] Implement confidence-based colors.
- [x] Implement quick filtering presets.
- [x] Implement responsive dark-mode interface.
- [x] Handle application states and errors.
- [x] Verify interactive features.
- [x] Verify production build.
- [x] Verify offline regression.
- [x] Commit and push core application.

Completed on 29 December 2026.

Commit: 0ad1b1c

## Phase 5 - Testing and Validation (3h)

- [x] Prepare representative test photographs.
- [x] Test single and multiple objects.
- [x] Verify bounding box coordinates.
- [x] Implement prediction unit tests.
- [x] Implement renderer integration tests.
- [x] Execute all 19 automated tests.
- [x] Measure code coverage of tested modules.
- [x] Test invalid images.
- [x] Test missing model assets.
- [x] Verify error recovery.
- [x] Verify consecutive inference operations.
- [x] Verify Object URL resource management.
- [x] Analyze missed or mistaken detections.
- [x] Repeat offline validation.
- [x] Create test report.
- [x] Commit and push testing results.

A dedicated performance benchmark was excluded
following a student decision, as it was outside
the primary project objectives.

Completed on 29 December 2026.

Commit: 0c59ecf



## Phase 6 - Documentation and AI Log (3h)

- [x] Complete README.
- [x] Update project requirements.
- [x] Document software architecture.
- [x] Document test cases and actual results.
- [x] Review compliance with the B01 assignment.
- [x] Review technical documentation.
- [ ] Finalize and publish the AI usage log.
- [ ] Prepare a separate technical report if required.

The technical documentation is complete.

Final review of the AI usage log and any additional
submission documents is deferred until the
examination submission stage.



## Phase 7 - Final Review and Release (2h)

- [x] Review application source code.
- [x] Remove unused template files.
- [x] Correct minor formatting issues.
- [x] Review licensing and model provenance.
- [x] Verify installation from a clean GitHub clone.
- [x] Verify dependency installation.
- [x] Verify model download and SHA-256 checksums.
- [x] Execute all 19 automated tests.
- [x] Verify production build.
- [x] Verify offline application initialization.
- [x] Verify offline object detection.
- [x] Collect final validation evidence.
- [x] Complete technical validation.
- [ ] Verify official submission instructions.
- [ ] Prepare additional technical report if required.
- [ ] Finalize the AI usage log.
- [ ] Create final release tag.
- [ ] Submit the project.

Technical development completed on
30 December 2026.

Validated application commit: cb11bd6.

Final validation experiment: OFF-003.

No additional features are planned.

Live camera detection is retained as a possible
future extension and is not required by B01.


## Development Method

Understand, implement, test, review,
document and commit.

Prioritize mandatory requirements over
additional features.
