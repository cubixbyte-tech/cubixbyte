# Phase 04 review evidence

- [Motion demonstration — 12.64 seconds](motion-demo.webm)
- [Assembled interactive prototype](assembled-prototype.png)
- [Scroll-transformed desktop view](desktop-prototype.png)
- [Mobile static fallback](mobile-fallback.png)
- [DOM motion specimens](motion-specimens.png)
- [Original desktop poster source](source-desktop.png)
- [Original mobile poster source](source-mobile.png)
- [Browser results](results.json)

`npm run qa:phase04` captures checks/screenshots. `npm run demo:motion` records the focused demo separately. `npm run assets:signature` regenerates WebP posters from the same original model. No stock, image-generation-service or competitor asset was used.

Verification uses Edge 159 with software WebGL, not physical-device frame-rate certification. Desktop 3D is opt-in; mobile/reduced motion stay static. See PROJECT_STATUS.md for actual results and MOTION_DESIGN_SYSTEM.md for provenance/lifecycle ownership.
