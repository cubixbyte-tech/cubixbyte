# CubixByte — Motion Foundation and Signature Prototype

Phase 04 implementation contract. Master design system section 8 remains the baseline. This is a development prototype, not a production homepage or final artwork approval.

## Sources and ownership

| Source                             | Responsibility                                                                                                |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `styles/motion.css`                | Sole duration, easing, stagger and reveal-distance definitions; reduced-motion CSS backstop                   |
| `components/motion/policy.ts`      | Reads CSS values, converts time units, resolves lengths, subscribes to preference changes; SSR starts static  |
| MotionProvider / Reveal            | Motion/LazyMotion owns DOM opacity, translation and image clipping                                            |
| `math.ts`                          | CPU-tested progress clamping, capped stagger and assembly-state mapping                                       |
| `scroll-driver.ts`                 | GSAP ScrollTrigger reads normalized native scroll progression; scoped cleanup, no pinning                     |
| `graphics/signature-controller.ts` | GSAP owns finite assembly progression; scrolling cancels manual replay; shared CSS easing through CustomEase  |
| `signature-model.ts`               | Original procedural model/materials and deterministic transforms; independently testable without DOM or WebGL |
| `signature-engine.ts`              | Rendering, environment, camera, lights, shadows, resize/visibility and resource disposal                      |
| `signature-settings.ts`            | Quality, optical settings, model levels and palette adapter reading existing primitives                       |
| SignatureVisual                    | Accessible static-first graphic, optional enhancement and fallbacks                                           |

No property is animated by both Motion and GSAP. Three renders supplied state without another animation clock. Native scrolling is preserved. No forced intro or blocking loader.

## Motion API

Wrap an animated feature in MotionProvider. Reveal accepts block/text/image kind, index and replayKey. TextReveal animates an intact accessible phrase. Stagger targets a fixed ordered group of React nodes and caps item delays. ImageReveal owns only its clipping wrapper, retaining the real image's semantics.

SSR/no-JavaScript content starts visible. IntersectionObserver starts the optional finite effect. Cleanup stops controls, restores visible content and disconnects observers. Live reduced motion makes content static/visible with a CSS backstop. Existing public UI was not retroactively animated.

`createScrollDriver(element, onProgress)` returns an asynchronous scoped disposer. Consumers also dispose instances that resolve after unmount. The utility neither moves page scroll nor hides content.

## Original signature model

The 78 procedural construction elements include four open porcelain diaphragm frames, continuous spines, ribs, jade glass shelves/fins, frosted screens, exposed joints and curved connecting loops. The interconnected assembly has architectural voids and depth. No competitor asset or replacement logo is used.

Physical ceramic, jade transmission/attenuation and frosted transmission materials read the existing palette. Lighting combines Three's procedural RoomEnvironment, directional key/fill, hemisphere illumination, reflections, tone mapping and shadow mapping. The environment helper supplies illumination, not the signature geometry. Optical/model scene units do not redefine UI tokens.

Scroll first assembles the layers, then changes orientation. Assemble modules replays a finite animation using the signature duration/easing. The next scroll update takes ownership again. Users can return to static; there is no perpetual rotation.

## Fallbacks and resources

The poster is present before enhancement. Desktop WebGL requires explicit opt-in. Mobile, reduced motion, no JavaScript, unavailable WebGL and context loss retain static fallback. Preference/viewport changes tear down the active scene. Mobile has a separately framed render rather than a desktop crop.

Rendering is on demand and pauses offscreen or when the document is hidden. DPR, transmission resolution, shadows and environment resolution are bounded. Owned geometries/materials/render targets, renderer/context, observers, tween and ScrollTrigger context are disposed. Async cancellation avoids attaching a late scene; failed controller initialization releases its engine.

`npm run assets:signature` renders the same deterministic model through development-only `/dev/visual-capture` and creates WebP posters with sharp. Assets: `public/visuals/signature-desktop.webp` and `signature-mobile.webp`. Source captures are review evidence. There is no external model binary.

## Verification and demonstration

With the development server on port 3102:

```sh
npm run test:motion
npm run qa:phase04
npm run demo:motion
```

CPU tests cover progress/stagger bounds, physical materials, geometry complexity, model states and disposal. Browser tests cover six widths, enlarged text, opt-in, finite assembly, scroll transforms, idle/offscreen rendering, reduced-motion teardown, repeated cleanup, unavailable/lost contexts and no-JavaScript fallback.

The focused 12.64-second WebM demonstrates assembly, forward/reverse scroll and reveal replay. Recording intermediates are ignored. Both preview routes must return 404 from the production build.

Actual results are in PROJECT_STATUS.md and `docs/qa/phase-04/results.json`. QA uses Edge's SwiftShader software WebGL for reproducibility. Physical-device frame rate, Safari/Firefox, thermal/memory testing and production CWV budgets remain future validation. Prototype verification does not approve production visual usage.

References: [Motion accessibility](https://motion.dev/docs/react-accessibility), [reduced motion](https://motion.dev/docs/react-use-reduced-motion), [GSAP media/context](https://gsap.com/docs/v3/GSAP/gsap.matchMedia/), [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [Three renderer](https://threejs.org/docs/pages/WebGLRenderer).
