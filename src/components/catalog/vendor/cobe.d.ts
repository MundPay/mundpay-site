type GlobeFrame = { phi: number; theta: number; width: number; height: number };

type GlobeOptions = GlobeFrame & {
  devicePixelRatio: number;
  dark: number;
  diffuse: number;
  mapSamples: number;
  mapBrightness: number;
  mapBaseBrightness: number;
  baseColor: number[];
  markerColor: number[];
  glowColor: number[];
  scale: number;
  opacity: number;
  markers: { location: readonly [number, number]; size: number }[];
  onRender: (frame: GlobeFrame) => void;
};

export default function createGlobe(canvas: HTMLCanvasElement, options: GlobeOptions): { destroy: () => void };
