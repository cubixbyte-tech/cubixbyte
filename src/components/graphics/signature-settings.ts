/** Original procedural sculpture, in scene units; no page design tokens. */
export const signatureSettings = {
  quality: { dpr: 1.5, environment: 128, shadow: 1024, transmissionScale: 0.5 },
  camera: {
    position: [8.5, 6.8, 9.5] as const,
    target: [0, 0.3, 0] as const,
    extent: 8.4,
  },
  materials: {
    ceramic: { roughness: 0.24, metalness: 0.04, clearcoat: 0.3 },
    jade: {
      roughness: 0.12,
      transmission: 0.86,
      thickness: 0.8,
      ior: 1.45,
      clearcoat: 1,
      attenuationDistance: 0.9,
    },
    frosted: { roughness: 0.48, transmission: 0.68, thickness: 0.4, ior: 1.35 },
    metal: { roughness: 0.32, metalness: 0.8 },
  },
  levels: [-1.65, -0.55, 0.55, 1.65],
  floor: -2.25,
} as const;
export type Palette = {
  jade: string;
  ceramic: string;
  frosted: string;
  metal: string;
  background: string;
  shadow: string;
};
export type SignatureEngine = {
  setProgress: (value: number) => void;
  setVisible: (visible: boolean) => void;
  dispose: () => void;
};
export function readSignaturePalette(): Palette {
  const css = getComputedStyle(document.documentElement);
  const color = (name: string) =>
    css.getPropertyValue(`--primitive-${name}`).trim();
  return {
    jade: color("jade-500"),
    ceramic: color("white"),
    frosted: color("mineral-100"),
    metal: color("slate-600"),
    background: color("ivory-50"),
    shadow: color("forest-950"),
  };
}
