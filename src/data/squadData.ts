export interface RigidArmConfig {
  textureUrl: string;
  depthUrl: string;
  normalUrl: string;
  /** Shoulder joint pivot in UV space (u: 0..1 left-to-right, v: 0..1 bottom-to-top) */
  pivotU: number;
  pivotV: number;
  /** Rigid angular wave range in radians [minRad, maxRad] */
  minRad: number;
  maxRad: number;
  speed: number;
}

export interface SquadCharacterConfig {
  id: string;
  name: string;
  canonicalHeightCm: number;
  canonicalHeightLabel: string;
  /** Exact calibrated mesh width in meters (1 unit = 1 meter) */
  meshWidthM: number;
  /** Exact calibrated mesh height in meters so crown-to-sole matches official lore */
  meshHeightM: number;
  /** Bottom padding adjustment so sole pixels rest cleanly at y = 0.000m */
  soleOffsetM: number;
  /** World position [x, y, z] in meters */
  position: [number, number, number];
  /** Subtle inward facing Y angle in radians */
  rotationY: number;
  /** Optional subtle X pitch tilt in radians (e.g. slight downward tilt for hovering Dragon) */
  rotationX?: number;
  /** Optional subtle Z bank tilt in radians */
  rotationZ?: number;
  /** Optional calm micro-hover for airborne characters */
  floatingHover?: boolean;
  textureUrl: string;
  depthUrl: string;
  normalUrl: string;
  /** Optional rigid articulated arm (used for Pikachu's clean non-wavy wave!) */
  rigidArm?: RigidArmConfig;
  /** True when perched on Bitmoji's hair with a head-contact shadow */
  seatedOnHead?: boolean;
  /** Optional translucency (0..1) for ghostly characters like Polterpup */
  opacity?: number;
  /** Emits colorful 3D musical notes flowing from instrument soundhole */
  emitMusicNotes?: boolean;
}

/**
 * 1 Three.js world unit = 1.000 meter.
 * Canonical lore heights (Bitmoji ~5'8"):
 * - El Primo:  7'2" (219.0 cm head crown, 235 cm cyan horn tip, heavyweight build)
 * - Luigi:     5'9" (175.0 cm)
 * - Bitmoji:   5'8" (172.7 cm)
 * - Zenitsu:   5'4.8" (164.5 cm)
 * - Inosuke:   5'4.5" (164.0 cm, boar-head crown to sandals)
 * - CCTV Poco: 5'2" (158.0 cm, standing right of Zenitsu)
 * - Mario:     5'1" (155.0 cm)
 * - Polterpup: 1'9" (52.8 cm, hovering translucent between & behind Mario and Luigi's legs)
 * - Pikachu:   1'4" (40.0 cm head crown to paws, waving by Bitmoji's foot)
 * - Togepi:    1'0" (30.0 cm, seated snugly into Bitmoji's hair)
 */
export const SQUAD_CHARACTERS: SquadCharacterConfig[] = [
  {
    id: 'dragon',
    name: 'Dragon',
    canonicalHeightCm: 247.9,
    canonicalHeightLabel: `7'5"`,
    // dragon.png (1122x801, aspect 1.4007): 1.10x uniform squad scale
    meshWidthM: 3.473,
    meshHeightM: 2.479,
    soleOffsetM: 0,
    position: [-1.694, 0.682, -0.528],
    rotationY: 0.09,
    rotationX: 0.09,
    rotationZ: -0.04,
    floatingHover: true,
    textureUrl: '/characters/dragon.png?v=6',
    depthUrl: '/characters/dragon_depth.png?v=6',
    normalUrl: '/characters/dragon_normal.png?v=6',
  },
  {
    id: 'el_primo',
    name: 'El Primo (El Dragón Rosado)',
    canonicalHeightCm: 240.9,
    canonicalHeightLabel: `7'2"`,
    // el_primo.png (706x1024, aspect 0.6895): 1.10x uniform squad scale
    meshWidthM: 1.829,
    meshHeightM: 2.654,
    soleOffsetM: -0.032,
    // On the left, behind Luigi with clean subtle elbow overlap
    position: [-4.015, 0, -0.385],
    rotationY: 0.14,
    textureUrl: '/characters/el_primo.png?v=1',
    depthUrl: '/characters/el_primo_depth.png?v=1',
    normalUrl: '/characters/el_primo_normal.png?v=1',
  },
  {
    id: 'polterpup',
    name: 'Polterpup',
    canonicalHeightCm: 58.1,
    canonicalHeightLabel: `1'9"`,
    // polterpup.png (614x768, aspect 0.7995): 1.10x uniform squad scale & subtly translucent
    meshWidthM: 0.477,
    meshHeightM: 0.597,
    soleOffsetM: -0.008,
    // Between Luigi & Mario, and behind both legs
    position: [-2.53, 0.022, -0.352],
    rotationY: 0.08,
    floatingHover: true,
    opacity: 0.76,
    textureUrl: '/characters/polterpup.png?v=1',
    depthUrl: '/characters/polterpup_depth.png?v=1',
    normalUrl: '/characters/polterpup_normal.png?v=1',
  },
  {
    id: 'luigi',
    name: 'Luigi',
    canonicalHeightCm: 192.5,
    canonicalHeightLabel: `5'9"`,
    // luigi.png (475x1024, aspect 0.4639): 1.10x uniform squad scale
    meshWidthM: 0.915,
    meshHeightM: 1.973,
    soleOffsetM: -0.023,
    position: [-2.992, 0, -0.242],
    rotationY: 0.12,
    textureUrl: '/characters/luigi.png?v=1',
    depthUrl: '/characters/luigi_depth.png?v=1',
    normalUrl: '/characters/luigi_normal.png?v=1',
  },
  {
    id: 'mario',
    name: 'Mario',
    canonicalHeightCm: 170.5,
    canonicalHeightLabel: `5'1"`,
    meshWidthM: 1.114,
    meshHeightM: 1.748,
    soleOffsetM: -0.022,
    position: [-2.068, 0, -0.11],
    rotationY: 0.1,
    textureUrl: '/characters/mario.png',
    depthUrl: '/characters/mario_depth.png',
    normalUrl: '/characters/mario_normal.png',
  },
  {
    id: 'inosuke',
    name: 'Inosuke',
    canonicalHeightCm: 180.4,
    canonicalHeightLabel: `5'4.5"`,
    meshWidthM: 1.48,
    meshHeightM: 2.09,
    soleOffsetM: -0.022,
    position: [-0.946, 0, -0.088],
    rotationY: 0.04,
    textureUrl: '/characters/inosuke.png',
    depthUrl: '/characters/inosuke_depth.png',
    normalUrl: '/characters/inosuke_normal.png',
  },
  {
    id: 'bitmoji',
    name: 'Creator',
    canonicalHeightCm: 190.0,
    canonicalHeightLabel: `5'8"`,
    meshWidthM: 0.818,
    meshHeightM: 1.945,
    soleOffsetM: -0.023,
    position: [0.066, 0, 0.055],
    rotationY: 0.0,
    textureUrl: '/characters/bitmoji.png',
    depthUrl: '/characters/bitmoji_depth.png',
    normalUrl: '/characters/bitmoji_normal.png',
  },
  {
    id: 'togepi',
    name: 'Togepi',
    canonicalHeightCm: 33.0,
    canonicalHeightLabel: `1'0"`,
    meshWidthM: 0.358,
    meshHeightM: 0.34,
    soleOffsetM: -0.0055,
    // Seated dead-center & snugly into the crown of Bitmoji's swept-up hair
    position: [0.117, 1.755, 0.094],
    rotationY: 0.0,
    textureUrl: '/characters/togepi.png',
    depthUrl: '/characters/togepi_depth.png',
    normalUrl: '/characters/togepi_normal.png',
    seatedOnHead: true,
  },
  {
    id: 'pikachu',
    name: 'Pikachu',
    canonicalHeightCm: 44.0,
    canonicalHeightLabel: `1'4"`,
    meshWidthM: 0.479,
    meshHeightM: 0.57,
    soleOffsetM: -0.008,
    // Standing right next to Bitmoji's sneaker waving cheerfully
    position: [0.451, 0, 0.22],
    rotationY: -0.05,
    textureUrl: '/characters/pikachu_body.png',
    depthUrl: '/characters/pikachu_body_depth.png',
    normalUrl: '/characters/pikachu_body_normal.png',
    rigidArm: {
      textureUrl: '/characters/pikachu_arm.png',
      depthUrl: '/characters/pikachu_arm_depth.png',
      normalUrl: '/characters/pikachu_arm_normal.png',
      pivotU: 0.214,
      pivotV: 0.406,
      // Clean rigid shoulder rotation strictly in the verified seamless range (-11.5 deg upward to +3.5 deg outward)
      minRad: -0.2,
      maxRad: 0.06,
      speed: 4.6,
    },
  },
  {
    id: 'zenitsu',
    name: 'Zenitsu',
    canonicalHeightCm: 181.0,
    canonicalHeightLabel: `5'4.8"`,
    meshWidthM: 0.923,
    meshHeightM: 1.852,
    soleOffsetM: -0.022,
    position: [1.012, 0, -0.044],
    rotationY: -0.07,
    textureUrl: '/characters/zenitsu.png',
    depthUrl: '/characters/zenitsu_depth.png',
    normalUrl: '/characters/zenitsu_normal.png',
  },
  {
    id: 'cctv_poco',
    name: 'CCTV Poco',
    canonicalHeightCm: 173.8,
    canonicalHeightLabel: `5'2"`,
    // cctv_poco.png (840x1024, aspect 0.8203): 1.10x uniform squad scale
    meshWidthM: 1.459,
    meshHeightM: 1.778,
    soleOffsetM: -0.019,
    position: [2.288, 0, -0.132],
    rotationY: -0.1,
    emitMusicNotes: true,
    textureUrl: '/characters/cctv_poco.png?v=1',
    depthUrl: '/characters/cctv_poco_depth.png?v=1',
    normalUrl: '/characters/cctv_poco_normal.png?v=1',
  },
  {
    id: 'golem',
    name: 'Golem & Skeletons',
    canonicalHeightCm: 240.9,
    canonicalHeightLabel: `8'0"`,
    // golem.png (901x887): 1.10x uniform squad scale
    meshWidthM: 3.204,
    meshHeightM: 3.155,
    soleOffsetM: -0.043,
    // Shifted right behind Zenitsu & CCTV Poco so both Skeletons & Golem face remain clear
    position: [2.838, 0, -0.484],
    rotationY: -0.06,
    textureUrl: '/characters/golem.png',
    depthUrl: '/characters/golem_depth.png',
    normalUrl: '/characters/golem_normal.png',
  },
];

export interface MinimalWorkItem {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  year: string;
}

export const MINIMAL_WORKS: MinimalWorkItem[] = [
  {
    id: 'spatial-ui',
    index: '01',
    title: 'Spatial Interface System',
    category: '3D Web · Design Systems',
    summary: 'Lightweight WebGL micro-interactions and tactile depth primitives built for everyday web apps.',
    year: '2026',
  },
  {
    id: 'realtime-canvas',
    index: '02',
    title: 'Realtime Studio Engine',
    category: 'Three.js · Shaders',
    summary: 'Physically scaled character staging and responsive camera choreography running smoothly at 60 FPS.',
    year: '2026',
  },
  {
    id: 'companion-os',
    index: '03',
    title: 'Playful Product Experiments',
    category: 'Creative Engineering',
    summary: 'Minimalist interfaces paired with subtle 3D storytelling, crafted to feel calm, crisp, and human.',
    year: '2025',
  },
];
