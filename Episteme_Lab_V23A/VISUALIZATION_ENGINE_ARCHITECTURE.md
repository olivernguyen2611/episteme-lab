# ADR-023 — Visualization Engine
**Quyết định đề xuất để triển khai pilot:** ES modules + HTML/CSS hiện có; Three.js 0.180.0 pin (đồng phiên bản repo tham khảo; chưa cài); không React/Astro migration, không backend, không FEA. Three.js upstream MIT, vendor nội bộ kèm license + hash sau khi nhận được package. Không phụ thuộc CDN lúc chạy. Dùng HTTP loopback `python -m http.server 8765 --bind 127.0.0.1`; không bảo đảm file:// ESM. Cân nhắc Astro khi chứng minh reuse; chi phí hiện tại thấp hơn viết lại.

## Module contract
```
core/visualization/{viewer,scene-registry,labels,timeline,fallback}.js
core/science/beam.js
core/{reader,evidence,assessment,storage}.js
lessons/GS01/{index.html,lesson.json,scenes.js}
lessons/GS02/{index.html,lesson.json,scenes.js}
assets/{manifest.json,models,illustrations}
vendor/three/ ; tests/ ; docs/
```
`mount(container, spec, state) -> {setParams, setStep, setMode, reset, pause, dispose}`; scene registry allowlisted factories, no eval. State physics single source of truth. Viewer emits selection/prediction events, no clinical decision. `beam(params)` pure; output I, EI, A, deflection, stress, k, units and assumptions; same output consumed by SVG, table, Three.js. `sceneSpec`: id, kuIds, anchors, assetIds, modelId, mediaLevel, caption, fallback, limitations, steps[{id,camera,visible,highlight,label,questionId,animation}]. `asset`: id, revision, uri, sha256, provenance, license, attribution, units, coordinateFrame, side, structureIds, validationStatus, restrictions. Default unknown fields null; reject clinical render if source/rights/review missing. Procedural geometry tagged conceptual, not patient.

## Viewer lifecycle
Lazy import when visible/selected, one active renderer per page; on route change stop RAF, disconnect ResizeObserver/listeners, dispose owned geometries/materials/textures/controls, release renderer; shared objects refcount if needed. Context lost shows fallback, manual retry. DPR cap 1.5 mobile/2 desktop, render on demand, reduced motion, pause offscreen; verify no leaked observers/context after 20 switches. Use explicit camera controls and keyboard alternative. GLB loader only when verified asset acquired; no mesh fabricated as clinical anatomy.

## Reader, evidence, mastery
SHA-256 local PDF via WebCrypto, size/page count where available, compare expected hash, mismatch warning + no automatic trusted anchors; choose source locally; object URL revoke on change; reader page navigation tested separately; if PDF viewer cannot jump show page printed/PDF and open external local file. No upload. Evidence relation (supports/extends/updates/conflicts/uncertain/erratum) separate from appraisal (`unverified/metadata/abstract/full-text/expert-reviewed`), source DOI/PMID, search date, population, design, result, limits, KU and exact claim; draft label until human review.

Storage namespace `episteme.v23`, schemaVersion 1, local-first per lesson/KU attempts, read completion, predicted answers, schedules and assessment distinct. Record attemptId, itemId, kuIds, timestamp, modality, response, score, rubric version, critical flags; self rating separate from auto/expert score. D1/D7 computed from completed attempt, actual date and new parallel item set; schedule != mastery. Import validates schema/IDs/types/size (max 5 MB), preview count, explicit merge or replace, backup before replace, reject invalid atomically, no executable HTML. Export JSON, no PDF/patient data. No V2.2 overwrite or implicit migration. Test real reload and fresh instance; storage disabled fallback with warning. No tracking.

## Deferred
Service worker, multi-context rendering, R3F, FEA, asset library automation, GS03. No code has been installed or implemented in 2.3A.
