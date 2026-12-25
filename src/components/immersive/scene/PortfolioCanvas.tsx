"use client";

/* R3F animation loops intentionally mutate Three.js scene objects outside React render. */
/* eslint-disable react-hooks/immutability */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import {
  Color,
  DynamicDrawUsage,
  InstancedMesh,
  MathUtils,
  Matrix4,
  Object3D,
  Vector2,
  Vector3,
  type Group,
  type LineSegments,
  type Mesh,
} from "three";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import type { QualityMode } from "@/hooks/immersive/useQualityMode";
import { bellProgress, rangeProgress } from "@/lib/immersive/animation/easing";
import {
  moduleDefinitions,
  projectModuleId,
  type ModuleDefinition,
} from "@/lib/immersive/three/modules";

type SceneProps = {
  progress: RefObject<number>;
  processProgress: RefObject<number>;
  reducedMotion: boolean;
  quality: QualityMode;
};

declare global {
  interface Window {
    __PORTFOLIO_METRICS__?: {
      drawCalls: number;
      triangles: number;
      geometries: number;
      textures: number;
      fps: number;
      quality: QualityMode;
    };
  }
}

const palette = [
  new Color("#10261f"),
  new Color("#18372e"),
  new Color("#2d5145"),
  new Color("#5b756a"),
  new Color("#95a69e"),
];

function setTransform(
  target: Object3D,
  definition: ModuleDefinition,
  progress: number,
  lift = 0,
) {
  const opened = rangeProgress(progress, 0.1, 0.42);
  const reassembled = rangeProgress(progress, 0.74, 0.98);
  const spread = opened * (1 - reassembled);
  const [cx, cy, cz] = definition.closedPosition;
  const [ox, oy, oz] = definition.openedPosition;
  const [crx, cry, crz] = definition.closedRotation;
  const [orx, ory, orz] = definition.openedRotation;

  target.position.set(
    MathUtils.lerp(cx, ox, spread),
    MathUtils.lerp(cy, oy, spread) + lift,
    MathUtils.lerp(cz, oz, spread),
  );
  target.rotation.set(
    MathUtils.lerp(crx, orx, spread),
    MathUtils.lerp(cry, ory, spread),
    MathUtils.lerp(crz, orz, spread),
  );
  target.scale.set(...definition.scale);
  target.updateMatrix();
}

function ModuleCluster({
  progress,
  quality,
}: Pick<SceneProps, "progress" | "quality">) {
  const mesh = useRef<InstancedMesh>(null);
  const dummy = useMemo(() => new Object3D(), []);
  const modules = useMemo(
    () => moduleDefinitions.filter((module) => module.id !== projectModuleId),
    [],
  );
  const count = quality === "lite" ? 17 : modules.length;
  const visibleModules = useMemo(() => modules.slice(0, count), [count, modules]);
  const lastProgress = useRef(Number.NaN);

  useEffect(() => {
    if (!mesh.current) return;
    mesh.current.instanceMatrix.setUsage(DynamicDrawUsage);
    visibleModules.forEach((module, index) => {
      mesh.current?.setColorAt(index, palette[module.tone]);
    });
    if (mesh.current.instanceColor) {
      mesh.current.instanceColor.needsUpdate = true;
    }
    lastProgress.current = Number.NaN;
  }, [visibleModules]);

  useFrame(() => {
    if (!mesh.current) return;
    const current = progress.current;
    if (current === lastProgress.current) return;
    lastProgress.current = current;

    visibleModules.forEach((module, index) => {
      setTransform(dummy, module, current);
      mesh.current?.setMatrixAt(index, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={mesh}
      name="ambient-modules"
      args={[undefined, undefined, count]}
      castShadow
      matrixAutoUpdate={false}
      receiveShadow
    >
      <boxGeometry args={[0.82, 0.82, 0.82]} />
      <meshStandardMaterial roughness={0.64} metalness={0.08} />
    </instancedMesh>
  );
}

function ProjectModule({
  progress,
  processProgress,
}: Pick<SceneProps, "progress" | "processProgress">) {
  const mesh = useRef<Mesh>(null);
  const definition = moduleDefinitions.find((module) => module.id === projectModuleId);
  const lastProgress = useRef(Number.NaN);
  const lastProcessProgress = useRef(Number.NaN);

  useFrame(() => {
    if (!mesh.current || !definition) return;
    const current = progress.current;
    const currentProcess = processProgress.current;
    if (
      current === lastProgress.current &&
      currentProcess === lastProcessProgress.current
    ) {
      return;
    }
    lastProgress.current = current;
    lastProcessProgress.current = currentProcess;
    const focus = bellProgress(current, 0.25, 0.42, 0.62);
    setTransform(mesh.current, definition, current, focus * 0.36);
    const hiddenInProcess = rangeProgress(currentProcess, 0, 0.04);
    mesh.current.scale.multiplyScalar(1 - hiddenInProcess);
  });

  if (!definition) return null;

  return (
    <mesh ref={mesh} castShadow matrixAutoUpdate={false} receiveShadow>
      <boxGeometry args={[0.82, 0.82, 0.82]} />
      <meshStandardMaterial
        color="#b84a36"
        emissive="#8f3326"
        emissiveIntensity={0.2}
        roughness={0.42}
        metalness={0.12}
      />
    </mesh>
  );
}

function Connectors({ progress, quality }: Pick<SceneProps, "progress" | "quality">) {
  const line = useRef<LineSegments>(null);
  const matrix = useMemo(() => new Matrix4(), []);
  const vertices = useMemo(() => new Float32Array(8 * 2 * 3), []);
  const origin = useMemo(() => new Vector3(), []);
  const target = useMemo(() => new Vector3(), []);
  const lastProgress = useRef(Number.NaN);

  useFrame(() => {
    if (!line.current || quality === "lite") return;
    const current = progress.current;
    if (current === lastProgress.current) return;
    lastProgress.current = current;
    const reveal = bellProgress(current, 0.18, 0.42, 0.72);
    const attribute = line.current.geometry.attributes.position;
    const mesh = line.current.parent?.getObjectByName("ambient-modules") as
      | InstancedMesh
      | undefined;
    if (!mesh) return;

    for (let index = 0; index < 8; index += 1) {
      mesh.getMatrixAt(index, matrix);
      origin.setFromMatrixPosition(matrix);
      mesh.getMatrixAt(index + 8, matrix);
      target.setFromMatrixPosition(matrix);
      const offset = index * 6;
      vertices[offset] = origin.x;
      vertices[offset + 1] = origin.y;
      vertices[offset + 2] = origin.z;
      vertices[offset + 3] = MathUtils.lerp(origin.x, target.x, reveal);
      vertices[offset + 4] = MathUtils.lerp(origin.y, target.y, reveal);
      vertices[offset + 5] = MathUtils.lerp(origin.z, target.z, reveal);
    }
    attribute.needsUpdate = true;
  });

  if (quality === "lite") return null;

  return (
    <lineSegments ref={line} matrixAutoUpdate={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[vertices, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#3f6655" transparent opacity={0.3} />
    </lineSegments>
  );
}

function CameraRig({ progress, reducedMotion }: Pick<SceneProps, "progress" | "reducedMotion">) {
  const pointer = useRef(new Vector2());
  const lastProgress = useRef(Number.NaN);
  const lastWidth = useRef(0);
  const lastHeight = useRef(0);
  const { camera, size } = useThree();

  useFrame(({ pointer: currentPointer }) => {
    const current = progress.current;
    const previousPointerX = pointer.current.x;
    const previousPointerY = pointer.current.y;
    pointer.current.lerp(currentPointer, 0.04);
    const unchanged =
      current === lastProgress.current &&
      size.width === lastWidth.current &&
      size.height === lastHeight.current &&
      pointer.current.x === previousPointerX &&
      pointer.current.y === previousPointerY;
    if (unchanged) return;

    lastProgress.current = current;
    lastWidth.current = size.width;
    lastHeight.current = size.height;
    const opened = bellProgress(current, 0.08, 0.46, 0.87);
    const pointerAmount = reducedMotion ? 0 : 0.18;
    const mobile = size.width < 820;

    camera.position.x =
      MathUtils.lerp(mobile ? 4.2 : 5.8, mobile ? 5.2 : 7.3, opened) +
      pointer.current.x * pointerAmount;
    camera.position.y =
      MathUtils.lerp(mobile ? 2.3 : 1.1, mobile ? 1.2 : 0.3, opened) +
      pointer.current.y * pointerAmount;
    camera.position.z = MathUtils.lerp(
      mobile ? 15.4 : 8.5,
      mobile ? 17.2 : 10.8,
      opened,
    );
    camera.lookAt(opened * 0.55, mobile ? 1.15 : 0, 0);
  });

  return null;
}

function PerformanceProbe({ quality }: Pick<SceneProps, "quality">) {
  const { gl } = useThree();
  const frames = useRef(0);
  const measuredAt = useRef(0);

  useEffect(() => {
    document.documentElement.dataset.webglReady = "true";
    return () => {
      delete document.documentElement.dataset.webglReady;
      delete window.__PORTFOLIO_METRICS__;
    };
  }, []);

  useFrame(({ clock }) => {
    frames.current += 1;
    const now = clock.elapsedTime;
    const elapsed = now - measuredAt.current;
    if (elapsed < 1) return;

    window.__PORTFOLIO_METRICS__ = {
      drawCalls: gl.info.render.calls,
      triangles: gl.info.render.triangles,
      geometries: gl.info.memory.geometries,
      textures: gl.info.memory.textures,
      fps: Math.round(frames.current / elapsed),
      quality,
    };
    frames.current = 0;
    measuredAt.current = now;
  });

  return null;
}

function SceneContent(props: SceneProps) {
  const group = useRef<Group>(null);
  const { size } = useThree();

  useFrame(({ clock }) => {
    if (!group.current) return;
    const idle = props.reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.28) * 0.035;
    group.current.position.x = size.width < 820 ? 0 : 2.3;
    group.current.position.y = size.width < 820 ? 1.25 : 0;
    group.current.rotation.y = -0.38 + idle;
    group.current.rotation.x = -0.08;
  });

  return (
    <>
      <color attach="background" args={["#ecefeb"]} />
      <fog attach="fog" args={["#ecefeb", 10, 24]} />
      <ambientLight intensity={1.7} />
      <directionalLight
        position={[4, 8, 6]}
        intensity={3.4}
        color="#fffdf5"
        castShadow={props.quality === "full"}
      />
      <directionalLight position={[-5, -2, 4]} intensity={1.3} color="#bac8bf" />
      <group ref={group}>
        <group name="modules">
          <ModuleCluster
            progress={props.progress}
            quality={props.quality}
          />
          <ProjectModule progress={props.progress} processProgress={props.processProgress} />
          <Connectors progress={props.progress} quality={props.quality} />
        </group>
      </group>
      {props.quality === "full" && (
        <ContactShadows
          position={[0, -3.5, 0]}
          opacity={0.22}
          scale={13}
          blur={2.8}
          far={9}
          frames={1}
        />
      )}
      <CameraRig progress={props.progress} reducedMotion={props.reducedMotion} />
      <PerformanceProbe quality={props.quality} />
    </>
  );
}

export function PortfolioCanvas(props: SceneProps) {
  return (
    <Canvas
      className="portfolio-canvas"
      camera={{ fov: 34, near: 0.1, far: 60, position: [5.8, 1.1, 8.5] }}
      dpr={props.quality === "lite" ? 1 : [1, 1.5]}
      gl={{ antialias: props.quality === "full", alpha: false, powerPreference: "high-performance" }}
      shadows={props.quality === "full"}
      fallback={<div className="scene-fallback" aria-hidden="true" />}
    >
      <SceneContent {...props} />
    </Canvas>
  );
}
