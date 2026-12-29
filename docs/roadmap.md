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
- [ ] Complete local AI usage log.
- [ ] Commit and push Proof of Concept.

## Phase 3 - Offline Model Integration (2h)

- [ ] Download model manifest and weight files.
- [ ] Record model provenance and licensing.
- [ ] Configure local model loading.
- [ ] Build application.
- [ ] Disable external network access.
- [ ] Reload application with browser cache disabled.
- [ ] Verify offline inference.

## Phase 4 - Core Application Development (4h)

- [ ] Implement application layout.
- [ ] Implement image loader.
- [ ] Implement detector module.
- [ ] Implement Canvas renderer.
- [ ] Display predictions and confidence scores.
- [ ] Implement confidence filtering if feasible.
- [ ] Handle application states and errors.

## Phase 5 - Testing and Validation (3h)

- [ ] Prepare representative test photographs.
- [ ] Test single and multiple objects.
- [ ] Verify bounding box coordinates.
- [ ] Analyze missed or mistaken detections.
- [ ] Test invalid image and model loading errors.
- [ ] Verify consecutive inference operations.
- [ ] Repeat offline test and record evidence.

## Phase 6 - Documentation and AI Log (3h)

- [ ] Complete README.
- [ ] Document software architecture.
- [ ] Document test cases and actual results.
- [ ] Complete AI usage log.
- [ ] Prepare final technical report.

## Phase 7 - Final Review and Release (2h)

- [ ] Review code.
- [ ] Verify reproducibility from a clean setup.
- [ ] Review project and third-party licenses.
- [ ] Resolve obsolete master branch.
- [ ] Prepare examination demonstration.
- [ ] Review relevant theoretical concepts.
- [ ] Prepare v1.0.0 release.

## Development Method

Understand, implement, test, review,
document and commit.

Prioritize mandatory requirements over
additional features.
