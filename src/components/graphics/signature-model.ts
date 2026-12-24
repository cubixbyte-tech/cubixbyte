import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { assemblyState, clampProgress } from "../motion/math";
import {
  signatureSettings as settings,
  type Palette,
} from "./signature-settings";
/** Pure procedural model factory; can be tested without DOM, React or WebGL. */
export function createSignatureModel(palette: Palette) {
  const materials = {
    ceramic: new THREE.MeshPhysicalMaterial({
      color: palette.ceramic,
      ...settings.materials.ceramic,
    }),
    jade: new THREE.MeshPhysicalMaterial({
      color: palette.jade,
      attenuationColor: new THREE.Color(palette.jade),
      ...settings.materials.jade,
    }),
    frosted: new THREE.MeshPhysicalMaterial({
      color: palette.frosted,
      ...settings.materials.frosted,
    }),
    metal: new THREE.MeshStandardMaterial({
      color: palette.metal,
      ...settings.materials.metal,
    }),
  };
  const sculpture = new THREE.Group();
  const parts: {
    mesh: THREE.Object3D;
    rest: THREE.Vector3;
    offset: THREE.Vector3;
  }[] = [];
  const geometries = new Set<THREE.BufferGeometry>();
  function box(
    size: [number, number, number],
    position: [number, number, number],
    material: keyof typeof materials,
    layer: number,
    rotation = 0,
  ) {
    const geometry = new RoundedBoxGeometry(
      ...size,
      2,
      Math.min(0.055, ...size.map((value) => value / 4)),
    );
    geometries.add(geometry);
    const mesh = new THREE.Mesh(geometry, materials[material]);
    mesh.position.set(...position);
    mesh.rotation.y = rotation;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    sculpture.add(mesh);
    const sign = layer % 2 === 0 ? 1 : -1;
    parts.push({
      mesh,
      rest: mesh.position.clone(),
      offset: new THREE.Vector3(
        sign * (layer + 1) * 0.12,
        (layer - 1.5) * 0.45,
        sign * 0.3,
      ),
    });
    return mesh;
  }
  // Four open porcelain diaphragms, with woven crossmembers and glass shelves.
  settings.levels.forEach((y, layer) => {
    const width = layer === 3 ? 4.3 : 5.2,
      depth = layer % 2 === 0 ? 3.4 : 2.9;
    for (const z of [-depth / 2, depth / 2])
      box([width, 0.18, 0.28], [0, y, z], "ceramic", layer);
    for (const x of [-width / 2, width / 2])
      box([0.28, 0.18, depth], [x, y, 0], "ceramic", layer);
    for (let rib = -2; rib <= 2; rib++)
      box([0.12, 0.14, depth], [rib * 0.82, y + 0.07, 0], "ceramic", layer);
    box(
      [width - 0.6, 0.095, depth - 0.6],
      [0, y - 0.12, 0],
      layer % 2 === 0 ? "jade" : "frosted",
      layer,
    );
    // Exposed end joints and offset mechanical rails.
    for (const x of [-width / 2, width / 2])
      for (const z of [-depth / 2, depth / 2])
        box([0.38, 0.3, 0.38], [x, y, z], "metal", layer);
  });
  // Continuous structural spines connect every diaphragm: no floating cube field.
  for (const x of [-2.32, 2.32])
    for (const z of [-1.25, 1.25])
      box([0.25, 3.8, 0.25], [x, 0, z], "ceramic", 1);
  for (let i = 0; i < 7; i++)
    box([0.1, 3.15, 0.24], [-1.85 + i * 0.61, 0, -1.38], "ceramic", 1);
  // Jade vertical fins, ceramic jambs and inset frosted screens define deep voids.
  for (const x of [-1.65, 0, 1.65]) {
    box([0.17, 2.9, 1.85], [x, 0, 0.14], "jade", 2);
    box([0.32, 0.16, 2.3], [x, 1.15, 0.14], "ceramic", 2);
  }
  box([2.1, 1.7, 0.13], [-0.82, -0.1, 1.42], "frosted", 1);
  box([1.4, 0.9, 0.16], [1.35, 0.95, 1.42], "jade", 2);
  // Interconnected rounded service loops weave across the upper volume.
  for (let i = 0; i < 3; i++) {
    const x = -1.5 + i * 1.5;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, -1.45, -1.6),
      new THREE.Vector3(x, 1.9, -1.6),
      new THREE.Vector3(x, 2.2, -0.95),
      new THREE.Vector3(x, 2.2, 0.8),
      new THREE.Vector3(x, 1.65, 1.2),
    ]);
    const geometry = new THREE.TubeGeometry(curve, 40, 0.065, 8, false);
    geometries.add(geometry);
    const mesh = new THREE.Mesh(geometry, materials.ceramic);
    mesh.castShadow = true;
    sculpture.add(mesh);
    parts.push({
      mesh,
      rest: mesh.position.clone(),
      offset: new THREE.Vector3(0, 0.5, 0),
    });
  }

  return {
    sculpture,
    parts,
    materials,
    geometries,
    setProgress(value: number) {
      const progress = clampProgress(value);
      const state = assemblyState(progress);
      for (const part of parts)
        part.mesh.position
          .copy(part.rest)
          .addScaledVector(part.offset, 1 - state.assembly);
      sculpture.rotation.y = state.rotation;
      sculpture.rotation.z = (1 - state.assembly) * 0.025;
    },
    dispose() {
      for (const geometry of geometries) geometry.dispose();
      for (const material of Object.values(materials)) material.dispose();
    },
  };
}
