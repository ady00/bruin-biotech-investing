'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion, type MotionValue } from 'framer-motion';
import * as THREE from 'three';

// Beaded DNA that crosses the cover along the path of a rising price chart, then straightens,
// stands up and unzips as the visitor scrolls.
// Proportions follow B-DNA (radius 1 = 1 nm): right-handed, 0.34 rise per base pair,
// 10.5 pairs per turn, strands offset to give a major and minor groove.
const PAIRS = 80;
const RISE = 0.34;
const TWIST = (Math.PI * 2) / 10.5;
const GROOVE = 2.5;
const HALF_LENGTH = (PAIRS * RISE) / 2;
const ASSEMBLE_SECONDS = 1.1;
const SLOPE = Math.tan(THREE.MathUtils.degToRad(20)); // half the camera's field of view

// The chart: x from -1 (left edge) to 1 (right edge), y from -1 (bottom) to 1 (top)
const CHART: [number, number][] = [
  [-1.5, -0.62], [-1, -0.44], [-0.62, -0.3], [-0.28, -0.42], [0.06, -0.06], [0.36, 0.04], [0.7, 0.39], [1, 0.54], [1.5, 0.82],
];
const STEPS = 240;
const CLOSE_UP = 6.6; // camera distance once the strands have parted
// Phones get fewer pixels and simpler beads: on a small screen the difference is hard to see
const IS_PHONE = typeof window !== 'undefined' && Math.min(window.innerWidth, window.innerHeight) < 768;

type Atom = {
  x: number; // position around the axis, before spin
  y: number; // position along the axis
  z: number;
  openX: number; // where it sits once the strands have unzipped into flat ladders
  strand: 1 | -1;
  size: number;
  start: [number, number, number];
  delay: number;
  color: string;
};

// Small seeded generator, so the scatter is the same on every visit.
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function buildAtoms(): Atom[] {
  const rand = seeded(2028);
  const atoms: Atom[] = [];
  const add = (a: Omit<Atom, 'start' | 'delay'>) =>
    atoms.push({
      ...a,
      start: [(rand() - 0.5) * 26, (rand() - 0.5) * 17, (rand() - 0.5) * 12 - 1],
      // Forms from left to right, the way a chart is drawn
      delay: ((a.y + HALF_LENGTH) / (2 * HALF_LENGTH)) * 0.5 + rand() * 0.2,
    });

  const bases = [
    ['#FB7185', '#FDBA74'], // A-T
    ['#FDBA74', '#FB7185'], // T-A
    ['#BE123C', '#F59E0B'], // G-C
    ['#F59E0B', '#BE123C'], // C-G
  ];

  for (let i = 0; i < PAIRS; i++) {
    // Backbones: three overlapping beads per base pair
    for (let j = 0; j < 3; j++) {
      const step = i + j / 3;
      const angle = step * TWIST;
      const y = step * RISE - HALF_LENGTH;
      const size = j === 0 ? 0.27 : 0.2;
      add({ x: Math.cos(angle), y, z: -Math.sin(angle), openX: 1, strand: 1, size, color: '#C00000' });
      add({ x: Math.cos(angle + GROOVE), y, z: -Math.sin(angle + GROOVE), openX: -1, strand: -1, size, color: '#F0620F' });
    }

    // Bases: beads along the line joining the two backbones
    const angle = i * TWIST;
    const y = i * RISE - HALF_LENGTH;
    const a = [Math.cos(angle), -Math.sin(angle)];
    const b = [Math.cos(angle + GROOVE), -Math.sin(angle + GROOVE)];
    const pair = bases[Math.floor(rand() * 4)];
    for (let k = 1; k <= 8; k++) {
      const t = k / 9;
      const strand = t < 0.5 ? 1 : -1;
      add({
        x: a[0] + (b[0] - a[0]) * t,
        y,
        z: a[1] + (b[1] - a[1]) * t,
        openX: 1 - 2 * t,
        strand,
        size: 0.135,
        color: strand === 1 ? pair[0] : pair[1],
      });
    }
  }
  return atoms;
}

const ATOMS = buildAtoms();
const smooth = (v: number) => {
  const t = Math.min(1, Math.max(0, v));
  return t * t * (3 - 2 * t);
};
const mix = THREE.MathUtils.lerp;

// The chart line in world units, sampled at even distances along its length: x, y and slope angle
function traceChart(halfWidth: number, halfHeight: number, wide: boolean) {
  const points = CHART.map(([x, y]) => new THREE.Vector2(x * halfWidth, (wide ? y : 0.13 + y * 0.32) * halfHeight));
  const curve = new THREE.SplineCurve(points);
  curve.arcLengthDivisions = 400;
  const total = curve.getLength();
  // Line up the middle of the molecule with the middle of the screen
  let middle = 0.5;
  for (let i = 0; i <= 400; i++) {
    if (curve.getPointAt(i / 400).x >= 0) {
      middle = i / 400;
      break;
    }
  }
  const table = new Float32Array((STEPS + 1) * 3);
  for (let i = 0; i <= STEPS; i++) {
    const s = (i / STEPS) * 2 * HALF_LENGTH - HALF_LENGTH;
    const u = middle + s / total;
    const at = Math.min(1, Math.max(0, u));
    const point = curve.getPointAt(at);
    const tangent = curve.getTangentAt(at);
    const beyond = (u - at) * total; // carry straight on past either end
    table[i * 3] = point.x + tangent.x * beyond;
    table[i * 3 + 1] = point.y + tangent.y * beyond;
    table[i * 3 + 2] = Math.atan2(tangent.y, tangent.x);
  }
  return table;
}

function Molecule({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.InstancedMesh>(null);
  const fog = useRef<THREE.Fog>(null);
  const chart = useRef<{ key: string; table: Float32Array }>({ key: '', table: new Float32Array(0) });
  const pointer = useRef({ x: 0, y: 0 });
  const age = useRef(0);
  const spin = useRef(0);

  useLayoutEffect(() => {
    const color = new THREE.Color();
    ATOMS.forEach((atom, i) => mesh.current?.setColorAt(i, color.set(atom.color)));
    if (mesh.current?.instanceColor) mesh.current.instanceColor.needsUpdate = true;
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return; // a scrolling finger should not tilt the molecule
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame(({ camera, size }, rawDelta) => {
    if (!group.current || !mesh.current) return;
    const delta = Math.min(rawDelta, 0.05); // no jumps after the tab was in the background
    const p = still ? 0 : progress.get();
    age.current = still ? 100 : age.current + delta;
    if (!still) spin.current += delta * 0.3;

    // At rest the chart spans the screen; on scroll it straightens, stands up and comes closer
    const wide = size.width >= 768;
    const aspect = size.width / size.height;
    const sideways = wide && size.height < 500; // a phone turned on its side
    const halfWidth = sideways ? 15 : wide ? Math.min(11, Math.max(7.5, size.width / 140)) : 4.4;
    const distance = halfWidth / (SLOPE * aspect);
    const key = `${wide}:${halfWidth.toFixed(2)}:${aspect.toFixed(3)}`;
    if (chart.current.key !== key) chart.current = { key, table: traceChart(halfWidth, halfWidth / aspect, wide) };
    const table = chart.current.table;

    const straight = smooth(p / 0.45);
    const travel = smooth(p / 0.7);
    camera.position.z = mix(distance, CLOSE_UP, travel);
    if (fog.current) {
      fog.current.near = camera.position.z - 1;
      fog.current.far = camera.position.z + 6;
    }
    group.current.rotation.z = straight * (Math.PI / 2);
    const ease = 1 - Math.exp(-delta * 4);
    const look = still ? 0 : 1 - straight;
    group.current.rotation.y = mix(group.current.rotation.y, pointer.current.x * 0.06 * look, ease);
    group.current.rotation.x = mix(group.current.rotation.x, pointer.current.y * 0.06 * look, ease);

    // Unzipping: a fork climbs the molecule and the strands part to the screen edges
    const gap = Math.min(4.2, Math.max(1.5, CLOSE_UP * SLOPE * aspect - 1.15));
    const fork = mix(-HALF_LENGTH - 5, HALF_LENGTH - 2, smooth((p - 0.25) / 0.5));

    const cos = Math.cos(spin.current);
    const sin = Math.sin(spin.current);
    const m = mesh.current.instanceMatrix.array;

    for (let i = 0; i < ATOMS.length; i++) {
      const atom = ATOMS[i];
      // Around the axis
      let across = atom.x * cos + atom.z * sin;
      let z = atom.z * cos - atom.x * sin;
      const open = smooth((fork - atom.y) / 5);
      if (open > 0) {
        across = mix(across, atom.openX + atom.strand * gap, open);
        z = mix(z, 0, open);
      }

      // Along the axis: place it on the chart line, turned to follow the slope
      const at = ((atom.y + HALF_LENGTH) / (2 * HALF_LENGTH)) * STEPS;
      const k = Math.min(STEPS - 1, Math.max(0, Math.floor(at)));
      const f = at - k;
      const bend = 1 - straight;
      const angle = mix(table[k * 3 + 2], table[k * 3 + 5], f) * bend;
      let x = mix(atom.y, mix(table[k * 3], table[k * 3 + 3], f), bend) + Math.sin(angle) * across;
      let y = mix(table[k * 3 + 1], table[k * 3 + 4], f) * bend - Math.cos(angle) * across;

      let scale = atom.size;
      const built = 1 - Math.pow(1 - Math.min(1, Math.max(0, (age.current - atom.delay) / ASSEMBLE_SECONDS)), 4);
      if (built < 1) {
        x = mix(atom.start[0], x, built);
        y = mix(atom.start[1], y, built);
        z = mix(atom.start[2], z, built);
        scale *= mix(0.3, 1, built);
      }

      const o = i * 16;
      m[o] = m[o + 5] = m[o + 10] = scale;
      m[o + 12] = x;
      m[o + 13] = y;
      m[o + 14] = z;
      m[o + 15] = 1;
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <fog ref={fog} attach="fog" args={['#FAFAFA', 10, 20]} />
      <group ref={group}>
        <instancedMesh ref={mesh} args={[undefined, undefined, ATOMS.length]} frustumCulled={false}>
          <sphereGeometry args={IS_PHONE ? [1, 14, 10] : [1, 20, 14]} />
          <meshStandardMaterial roughness={0.38} metalness={0.05} />
        </instancedMesh>
      </group>
    </>
  );
}

export function DNAEntrance({
  progress,
  active,
}: {
  progress: MotionValue<number>;
  active: boolean;
}) {
  const still = useReducedMotion() ?? false;

  return (
    <Canvas
      camera={{ position: [0, 0, 16], fov: 40 }}
      dpr={[1, IS_PHONE ? 1.5 : 2]}
      resize={{ scroll: false }} // the canvas never changes size on scroll, so don't re-measure it
      gl={{ antialias: true, alpha: true }}
      frameloop={active ? 'always' : 'never'}
    >
      <hemisphereLight args={['#ffffff', '#ffd9cc', 1.7]} />
      <directionalLight position={[-4, 6, 7]} intensity={2.2} />
      <directionalLight position={[6, -3, -4]} intensity={1.2} color="#FF8A5C" />
      <Molecule progress={progress} still={still} />
    </Canvas>
  );
}
