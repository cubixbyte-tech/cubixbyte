import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
registerHooks({
  resolve(specifier, context, next) {
    const resolve = (value) => {
      const result = next(value, context);
      return result.url.endsWith(".ts")
        ? { ...result, format: "module-typescript" }
        : result;
    };
    try {
      return resolve(specifier);
    } catch (error) {
      if (specifier.startsWith(".")) return resolve(specifier + ".ts");
      throw error;
    }
  },
});
const { clampProgress, staggerDelay, assemblyState } =
  await import("../src/components/motion/math.ts");
const { createSignatureModel } =
  await import("../src/components/graphics/signature-model.ts");
const { Box3, Vector3 } = await import("three");
const css = readFileSync("src/styles/tokens.css", "utf8");
const primitive = (name) =>
  css.match(new RegExp(`--primitive-${name}:\\s*([^;]+)`))[1].trim();
const palette = {
  jade: primitive("jade-500"),
  ceramic: primitive("white"),
  frosted: primitive("mineral-100"),
  metal: primitive("slate-600"),
  background: primitive("ivory-50"),
  shadow: primitive("forest-950"),
};
test("bounded deterministic progress and capped stagger", () => {
  assert.equal(clampProgress(NaN), 0);
  assert.equal(clampProgress(-1), 0);
  assert.equal(clampProgress(5), 1);
  assert.equal(staggerDelay(10, 0.06, 0.24), 0.24);
  assert.equal(staggerDelay(-1, 0.06, 0.24), 0);
  assert.deepEqual(assemblyState(0.55), { assembly: 1, rotation: 0 });
  assert.ok(assemblyState(1).rotation > 0);
});
test("procedural model has complex geometry and distinct physical materials", () => {
  const model = createSignatureModel(palette);
  assert.ok(model.parts.length >= 70);
  assert.ok(model.materials.jade.transmission > 0.8);
  assert.ok(model.materials.frosted.roughness > model.materials.jade.roughness);
  assert.ok(model.materials.ceramic.transmission === 0);
  assert.ok(
    new Box3().setFromObject(model.sculpture).getSize(new Vector3()).x < 10,
  );
  const part = model.parts[0];
  model.setProgress(0);
  assert.ok(!part.mesh.position.equals(part.rest));
  model.setProgress(0.55);
  assert.ok(part.mesh.position.equals(part.rest));
  model.setProgress(1);
  assert.ok(model.sculpture.rotation.y > 0);
  let disposed = 0;
  for (const geometry of model.geometries)
    geometry.addEventListener("dispose", () => disposed++);
  model.dispose();
  assert.equal(disposed, model.geometries.size);
});
test("motion values have one canonical CSS source", () => {
  const source = readFileSync("src/styles/motion.css", "utf8");
  for (const [name, ms] of Object.entries({
    feedback: 100,
    micro: 180,
    component: 300,
    reveal: 600,
    page: 800,
    signature: 1200,
    stagger: 60,
    "stagger-max": 240,
  })) {
    assert.match(source, new RegExp(`--motion-${name}:\\s*${ms}ms`));
  }
  assert.match(source, /prefers-reduced-motion/);
});
