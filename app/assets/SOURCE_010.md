# Episteme Lab — GS-02 | CT-derived knee asset (temporary)
Date: 2026-12-29. Status: provisional educational asset, not clinically validated.

## Source and rights
- Maximilian C. M. Fischer, *Database of segmentations and surface models of bones of the entire lower body created from cadaver CT scans*, Scientific Data 10, 763 (2023). https://doi.org/10.1038/s41597-023-02669-z
- Dataset v3.0: https://doi.org/10.5281/zenodo.8316730
- GitHub: https://github.com/MCM-Fischer/VSDFullBodyBoneModels
- Source file: https://github.com/MCM-Fischer/VSDFullBodyBoneModels/blob/2674d76e247060301833b077f964832ad8dc84af/Bones/010.mat
- Git blob SHA-1: 85a423857713ddc6fa5d5ea2a7dc55711f63beb1 (verified against downloaded bytes).
- Original data: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/). Derived GLBs retain CC BY-NC-SA 4.0; attribute Fischer, link the source and license and indicate changes. Noncommercial use only; any public distribution of adaptations must comply with ShareAlike. No endorsement implied.
- Related reconstruction record https://zenodo.org/records/8302449; original CT collection https://zenodo.org/records/8270365.

## Files
- knee_R_010_region.glb — pilot knee region, four separately named mesh nodes. Source Z coordinates cut at 615 and 855 mm using triangle-plane clipping; shaft cut surfaces are deliberately open (not fractures or surgical cuts).
- knee_R_010_full.glb — same four full bones, no cropping; preserve source triangles and original relative position.
- mesh_stats.json — mesh counts and bounds in meters.
- export_knee.py — reproducible conversion, original code written for this package. Requires Python, NumPy and SciPy.
- The original MAT file can be obtained from the pinned GitHub URL above; not bundled because it includes other anatomical regions unnecessary for GS-02.

## Conversion
Four source names: Femur_R, Tibia_R, Fibula_R, Patella_R. All use the same rigid transform: subtract source origin (-50,-105,735) mm, then map (x,y,z) to (x,z,-y) and divide by 1000. Right-handed glTF Y-up, meters; no independent re-centering or bone pose adjustment. This is a display frame, not a validated clinical anatomical coordinate system. X/Z orientation labels must be checked against imaging/anatomical landmarks before use. Source mesh face winding retained; smooth vertex normals calculated; neutral bone material. Full model preserves the source triangle mesh geometry up to floating-point conversion. No ligament/cartilage/meniscus data, no simulated fracture, no FEA results, no diagnostic use.

## Integration
Three.js GLTFLoader can load the region GLB. Each named bone can be selectively hidden to inspect the tibial plateau. Show source/license and "CT-derived cadaver bone model, provisional, not clinically validated"; cut boundaries are display-only. Do not label the donor as confirmed healthy: the MAT notes field is empty and no independent review has been performed. Before being accepted as the GS-02 teaching baseline, verify laterality, orientation, morphology, joint surfaces and teaching landmarks with an orthopedic reviewer. This package has not been integrated into the existing lesson or published to GitHub.
