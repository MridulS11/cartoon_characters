import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

interface NoteSpec {
  id: number;
  kind: 'eighth' | 'double';
  color: string;
  phase: number;
  lane: number;
  scaleBias: number;
}

// Vibrant translucent fiesta glass palette popping cleanly against both Golem stone and #FFFFFF white
const NOTE_SPECS: NoteSpec[] = [
  { id: 0, kind: 'double', color: '#ec4899', phase: 0 / 8, lane: 1, scaleBias: 1.06 },
  { id: 1, kind: 'eighth', color: '#10b981', phase: 1 / 8, lane: -1, scaleBias: 0.96 },
  { id: 2, kind: 'double', color: '#f59e0b', phase: 2 / 8, lane: 1, scaleBias: 1.02 },
  { id: 3, kind: 'eighth', color: '#06b6d4', phase: 3 / 8, lane: -1, scaleBias: 0.95 },
  { id: 4, kind: 'double', color: '#8b5cf6', phase: 4 / 8, lane: 1, scaleBias: 1.08 },
  { id: 5, kind: 'eighth', color: '#f97316', phase: 5 / 8, lane: -1, scaleBias: 0.98 },
  { id: 6, kind: 'eighth', color: '#ef4444', phase: 6 / 8, lane: 1, scaleBias: 0.93 },
  { id: 7, kind: 'double', color: '#3b82f6', phase: 7 / 8, lane: -1, scaleBias: 1.02 },
];

// Exact soundhole origin in CCTV Poco's local space (u=0.595, v=0.360, z=+6.5cm in front of guitar)
const SOUNDHOLE_ORIGIN: [number, number, number] = [0.126, 0.565, 0.065];

interface PartTransform {
  position?: [number, number, number];
  rotationZ?: number;
  scale?: [number, number, number];
}

function normalizePart(raw: THREE.BufferGeometry, { position, rotationZ, scale }: PartTransform): THREE.BufferGeometry {
  if (scale) raw.scale(scale[0], scale[1], scale[2]);
  if (rotationZ) raw.rotateZ(rotationZ);
  if (position) raw.translate(position[0], position[1], position[2]);
  const nonIndexed = raw.index ? raw.toNonIndexed() : raw;
  raw.dispose();
  return nonIndexed;
}

function mergeNoteParts(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  parts.forEach((p) => p.dispose());
  merged.computeVertexNormals();
  return merged;
}

function buildEighthNoteGeometry(): THREE.BufferGeometry {
  const head = normalizePart(new THREE.SphereGeometry(0.028, 18, 16), {
    scale: [1.25, 0.92, 0.65],
    rotationZ: 0.38,
    position: [-0.012, -0.042, 0],
  });
  const stem = normalizePart(new THREE.CapsuleGeometry(0.0085, 0.088, 6, 14), {
    position: [0.014, 0.005, 0],
  });
  const flag = normalizePart(new THREE.TorusGeometry(0.026, 0.0085, 12, 22, Math.PI * 0.72), {
    rotationZ: -0.35,
    position: [0.023, 0.028, 0],
  });
  return mergeNoteParts([head, stem, flag]);
}

function buildDoubleNoteGeometry(): THREE.BufferGeometry {
  const headLeft = normalizePart(new THREE.SphereGeometry(0.026, 18, 16), {
    scale: [1.25, 0.92, 0.65],
    rotationZ: 0.35,
    position: [-0.038, -0.045, 0],
  });
  const headRight = normalizePart(new THREE.SphereGeometry(0.026, 18, 16), {
    scale: [1.25, 0.92, 0.65],
    rotationZ: 0.35,
    position: [0.038, -0.03, 0],
  });
  const stemLeft = normalizePart(new THREE.CapsuleGeometry(0.008, 0.086, 6, 14), {
    position: [-0.014, 0.002, 0],
  });
  const stemRight = normalizePart(new THREE.CapsuleGeometry(0.008, 0.086, 6, 14), {
    position: [0.062, 0.017, 0],
  });
  const beam = normalizePart(new THREE.CapsuleGeometry(0.0105, 0.078, 6, 14), {
    rotationZ: -Math.PI / 2 + 0.195,
    position: [0.024, 0.0525, 0],
  });
  return mergeNoteParts([headLeft, headRight, stemLeft, stemRight, beam]);
}

const FlowingMusicNote: React.FC<{
  spec: NoteSpec;
  geometry: THREE.BufferGeometry;
}> = ({ spec, geometry }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: spec.color,
        emissive: spec.color,
        emissiveIntensity: 0.22,
        roughness: 0.07,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        ior: 1.52,
        reflectivity: 0.95,
        specularIntensity: 1.35,
        specularColor: new THREE.Color('#ffffff'),
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      }),
    [spec.color]
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const p = (t * 0.23 + spec.phase) % 1;

    // Arching rightward melodic stream from Poco's guitar soundhole toward Golem's right-side stone hand
    const x =
      SOUNDHOLE_ORIGIN[0] +
      p * 1.28 +
      Math.sin(p * Math.PI * 1.8 + spec.id) * 0.04;
    const y =
      SOUNDHOLE_ORIGIN[1] +
      Math.sin(p * Math.PI * 0.82) * 0.44 +
      spec.lane * p * 0.08 +
      Math.sin(p * Math.PI * 2.4 + spec.id) * 0.045;
    const z =
      SOUNDHOLE_ORIGIN[2] +
      Math.sin(p * Math.PI) * 0.16 +
      spec.lane * 0.03;

    meshRef.current.position.set(x, y, z);

    // Smooth entry/exit scaling plus translucent fade
    const scaleEnv =
      THREE.MathUtils.smoothstep(p, 0.0, 0.16) *
      (1.0 - THREE.MathUtils.smoothstep(p, 0.8, 1.0));
    const fadeEnv =
      THREE.MathUtils.smoothstep(p, 0.0, 0.12) *
      (1.0 - THREE.MathUtils.smoothstep(p, 0.76, 1.0));

    meshRef.current.scale.setScalar(Math.max(0.001, scaleEnv * spec.scaleBias));
    material.opacity = 0.74 * fadeEnv;

    // Gentle 3D musical tilt so clearcoat glass surfaces catch specular glints
    meshRef.current.rotation.z = Math.sin(t * 2.2 + spec.id * 1.1) * 0.18 - 0.1;
    meshRef.current.rotation.y = Math.sin(t * 1.6 + spec.id * 0.9) * 0.34;
    meshRef.current.rotation.x = Math.cos(t * 1.9 + spec.id * 0.7) * 0.14;
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      position={SOUNDHOLE_ORIGIN}
      renderOrder={4}
    />
  );
};

export const PocoMusicNotes3D: React.FC = () => {
  const { eighthGeo, doubleGeo } = useMemo(
    () => ({
      eighthGeo: buildEighthNoteGeometry(),
      doubleGeo: buildDoubleNoteGeometry(),
    }),
    []
  );

  return (
    <group scale={1.1}>
      {/* Localized glossy highlight light to give glass notes crisp specular glints without altering scene lighting */}
      <pointLight position={[0.85, 1.15, 0.75]} intensity={1.1} distance={2.86} color="#ffffff" />
      {NOTE_SPECS.map((spec) => (
        <FlowingMusicNote
          key={spec.id}
          spec={spec}
          geometry={spec.kind === 'double' ? doubleGeo : eighthGeo}
        />
      ))}
    </group>
  );
};
