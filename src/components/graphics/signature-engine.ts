import * as THREE from "three";
import { createSignatureModel } from "./signature-model";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { clampProgress } from "@/components/motion/math";
import {
  signatureSettings as settings,
  type Palette,
  type SignatureEngine,
} from "./signature-settings";

/** Owns only WebGL resources and deterministic scene transforms, never page scroll. */
export function createSignatureEngine(
  host: HTMLElement,
  palette: Palette,
  onFailure: () => void,
): SignatureEngine {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, settings.quality.dpr));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;
  renderer.transmissionResolutionScale = settings.quality.transmissionScale;
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.append(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(palette.background);
  const pmrem = new THREE.PMREMGenerator(renderer),
    room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04, 0.1, 100);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.6;
  room.dispose();
  pmrem.dispose();
  const camera = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 80);
  camera.position.set(...settings.camera.position);
  camera.lookAt(...settings.camera.target);
  const model = createSignatureModel(palette);
  scene.add(model.sculpture);
  const geometries = new Set<THREE.BufferGeometry>();
  const groundGeometry = new THREE.PlaneGeometry(100, 100);
  geometries.add(groundGeometry);
  const groundMaterial = new THREE.MeshStandardMaterial({
    color: palette.background,
    roughness: 1,
  });
  const ground = new THREE.Mesh(groundGeometry, groundMaterial);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = settings.floor;
  ground.receiveShadow = true;
  scene.add(ground);
  const key = new THREE.DirectionalLight(palette.ceramic, 3);
  key.position.set(-3, 9, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(settings.quality.shadow, settings.quality.shadow);
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.bias = -0.0008;
  key.shadow.normalBias = 0.025;
  key.shadow.radius = 4;
  scene.add(key);
  const fill = new THREE.DirectionalLight(palette.ceramic, 1);
  fill.position.set(5, 3, -5);
  scene.add(fill);
  scene.add(new THREE.HemisphereLight(palette.ceramic, palette.metal, 0.4));
  let disposed = false,
    visible = true,
    frame = 0,
    progress = 0.6,
    renders = 0;
  const draw = () => {
    frame = 0;
    if (disposed || !visible || document.hidden) return;
    renderer.render(scene, camera);
    host.dataset.ready = "true";
    host.dataset.progress = progress.toFixed(3);
    host.dataset.drawCalls = String(renderer.info.render.calls);
    host.dataset.triangles = String(renderer.info.render.triangles);
    host.dataset.renders = String(++renders);
  };
  const schedule = () => {
    if (!frame && !disposed && visible && !document.hidden)
      frame = requestAnimationFrame(draw);
  };
  function setProgress(value: number) {
    progress = clampProgress(value);
    model.setProgress(progress);
    schedule();
  }
  const resize = () => {
    const width = host.clientWidth,
      height = host.clientHeight;
    if (width <= 0 || height <= 0) return;
    renderer.setSize(width, height, false);
    const aspect = width / height;
    const extent = settings.camera.extent * Math.max(1, 1.15 / aspect);
    camera.left = (-extent * aspect) / 2;
    camera.right = (extent * aspect) / 2;
    camera.top = extent / 2;
    camera.bottom = -extent / 2;
    camera.updateProjectionMatrix();
    schedule();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  const visibility = () => schedule();
  document.addEventListener("visibilitychange", visibility);
  const lost = (event: Event) => {
    event.preventDefault();
    onFailure();
  };
  renderer.domElement.addEventListener("webglcontextlost", lost);
  setProgress(progress);
  resize();
  return {
    setProgress,
    setVisible(value) {
      visible = value;
      host.dataset.rendering = value ? "visible" : "paused";
      if (!value && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      schedule();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      renderer.domElement.removeEventListener("webglcontextlost", lost);
      for (const geometry of geometries) geometry.dispose();
      model.dispose();
      groundMaterial.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      delete host.dataset.ready;
    },
  };
}
