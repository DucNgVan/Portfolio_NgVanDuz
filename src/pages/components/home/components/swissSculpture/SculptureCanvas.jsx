import * as THREE from 'three';
import { ContactShadows, Environment, Lightformer, MeshTransmissionMaterial } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';

function CrystalSculpture({ isDark, pointerRef, dragRef, reducedMotion }) {
  const { viewport } = useThree();
  const rootRef = useRef(null);
  const knotRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const orbRef = useRef(null);

  const smoothRotRef = useRef({ x: 0.22, y: 0.55 });

  // Fit sculpture + hairline rings cleanly inside both ultrawide desktop and narrow mobile frames
  const fitScale = useMemo(() => {
    const minDim = Math.min(viewport.width, viewport.height);
    return THREE.MathUtils.clamp(minDim / 5.4, 0.52, 0.92);
  }, [viewport.width, viewport.height]);

  const transmissionBg = useMemo(() => new THREE.Color(isDark ? '#0c0f16' : '#f4f6f5'), [isDark]);
  const attenuationColor = useMemo(() => new THREE.Color(isDark ? '#e0f2fe' : '#ffffff'), [isDark]);
  const glassColor = useMemo(() => new THREE.Color(isDark ? '#f8fafc' : '#ffffff'), [isDark]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      if (!dragRef.current.dragging) {
        dragRef.current.rotY += delta * 0.16;
        dragRef.current.rotY += dragRef.current.velX;
        dragRef.current.rotX += dragRef.current.velY;
        dragRef.current.velX *= 0.93;
        dragRef.current.velY *= 0.93;
        dragRef.current.rotX = THREE.MathUtils.clamp(dragRef.current.rotX, -1.25, 1.25);
      }
    }

    const targetRotY = dragRef.current.rotY + pointerRef.current.x * 0.32;
    const targetRotX = dragRef.current.rotX + pointerRef.current.y * 0.22;

    const damp = 1 - Math.exp(-6.5 * delta);
    smoothRotRef.current.x += (targetRotX - smoothRotRef.current.x) * damp;
    smoothRotRef.current.y += (targetRotY - smoothRotRef.current.y) * damp;

    if (rootRef.current) {
      rootRef.current.rotation.y = smoothRotRef.current.y;
      rootRef.current.rotation.x = smoothRotRef.current.x;
      rootRef.current.position.y = reducedMotion ? 0.06 : Math.sin(t * 0.68) * 0.08 + 0.06;
    }

    if (knotRef.current && !reducedMotion) {
      knotRef.current.rotation.z = Math.sin(t * 0.3) * 0.07;
    }

    if (outerRingRef.current && !reducedMotion) {
      outerRingRef.current.rotation.z = t * 0.08;
      outerRingRef.current.rotation.x = 1.18 + Math.sin(t * 0.26) * 0.05;
    }

    if (innerRingRef.current && !reducedMotion) {
      innerRingRef.current.rotation.z = -t * 0.12;
      innerRingRef.current.rotation.y = 0.62 + Math.cos(t * 0.22) * 0.04;
    }

    if (orbRef.current && !reducedMotion) {
      const angle = t * 0.36;
      orbRef.current.position.set(Math.cos(angle) * 2.18, Math.sin(angle) * 2.18, 0);
    }
  });

  return (
    <>
      <group ref={rootRef} scale={fitScale}>
        <group ref={knotRef}>
          {/* Sculptural Optical Crystal Glass Mobius Torus Knot */}
          <mesh>
            <torusKnotGeometry args={[1.02, 0.34, 256, 52, 2, 3]} />
            <MeshTransmissionMaterial
              backside
              samples={10}
              resolution={512}
              transmission={1}
              thickness={1.25}
              roughness={0.02}
              ior={1.46}
              chromaticAberration={0.06}
              anisotropy={0.22}
              distortion={0.035}
              distortionScale={0.2}
              temporalDistortion={0.04}
              clearcoat={1}
              clearcoatRoughness={0.02}
              attenuationDistance={isDark ? 2.8 : 3.6}
              attenuationColor={attenuationColor}
              color={glassColor}
              background={transmissionBg}
            />
          </mesh>

          {/* Sleek brushed metallic filament refracted inside the crystal glass */}
          <mesh>
            <torusKnotGeometry args={[1.02, 0.03, 200, 20, 2, 3]} />
            <meshPhysicalMaterial
              color={isDark ? '#f1f5f9' : '#3f3f46'}
              emissive={isDark ? '#ff6a3d' : '#0284c7'}
              emissiveIntensity={isDark ? 0.28 : 0.06}
              metalness={0.96}
              roughness={0.12}
              clearcoat={1}
            />
          </mesh>
        </group>

        {/* Swiss Precision Architectural Hairline Rings */}
        <group ref={outerRingRef} rotation={[1.18, 0.35, 0]}>
          <mesh>
            <torusGeometry args={[2.18, 0.006, 16, 180]} />
            <meshStandardMaterial color={isDark ? '#94a3b8' : '#27272a'} metalness={0.85} roughness={0.25} transparent opacity={isDark ? 0.38 : 0.22} />
          </mesh>

          {/* Subtle orbiting gallery accent pearl */}
          <mesh ref={orbRef} position={[2.18, 0, 0]}>
            <sphereGeometry args={[0.048, 24, 24]} />
            <meshStandardMaterial color={isDark ? '#ff6a3d' : '#18181b'} emissive={isDark ? '#ff6a3d' : '#000000'} emissiveIntensity={isDark ? 0.85 : 0} metalness={0.35} roughness={0.18} />
          </mesh>
        </group>

        <group ref={innerRingRef} rotation={[0.72, 0.62, 0.4]}>
          <mesh>
            <torusGeometry args={[1.82, 0.004, 16, 160]} />
            <meshStandardMaterial color={isDark ? '#cbd5e1' : '#52525b'} metalness={0.8} roughness={0.3} transparent opacity={isDark ? 0.22 : 0.14} />
          </mesh>
        </group>
      </group>

      {/* Soft Swiss gallery floor shadow */}
      <ContactShadows position={[0, -2.05 * fitScale, 0]} opacity={isDark ? 0.34 : 0.18} scale={7.5 * fitScale} blur={2.8} far={4.5} color={isDark ? '#000000' : '#18181b'} />
    </>
  );
}

export default function SculptureCanvas({ isDark, pointerRef, dragRef, reducedMotion }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 7.2], fov: 35 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: isDark ? 1.12 : 1.04,
      }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <ambientLight intensity={isDark ? 0.48 : 0.95} />
      <directionalLight position={[5, 6, 6]} intensity={isDark ? 2.2 : 2.5} color="#ffffff" />
      <directionalLight position={[-5, -2, 4]} intensity={isDark ? 1.5 : 1.15} color={isDark ? '#7dd3fc' : '#f1f5f9'} />
      <pointLight position={[3.5, -2.5, 3]} intensity={isDark ? 2.6 : 0.75} color={isDark ? '#ff6a3d' : '#ffffff'} distance={14} />

      {/* Studio Softbox Reflections (Zero External HDR Load Delay) */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={isDark ? 3.8 : 3.2} color="#ffffff" position={[0, 6, 2]} rotation={[Math.PI / 2, 0, 0]} scale={[14, 3.2, 1]} />
        <Lightformer form="rect" intensity={isDark ? 4.4 : 3.6} color={isDark ? '#bae6fd' : '#ffffff'} position={[-6.5, 1.5, 3]} rotation={[0, Math.PI / 2, 0]} scale={[3, 12, 1]} />
        <Lightformer form="rect" intensity={isDark ? 3.8 : 2.2} color={isDark ? '#ff9e7d' : '#f8fafc'} position={[6.5, -0.8, 2.5]} rotation={[0, -Math.PI / 2, 0]} scale={[2.6, 10, 1]} />
        <Lightformer form="ring" intensity={isDark ? 2.6 : 2.2} color={isDark ? '#e0f2fe' : '#ffffff'} position={[0, 0, -6]} scale={[8.5, 8.5, 1]} />
        <Lightformer form="rect" intensity={isDark ? 1.1 : 2.2} color="#f1f5f9" position={[0, -5.5, 1]} rotation={[-Math.PI / 2, 0, 0]} scale={[12, 4, 1]} />
      </Environment>

      <CrystalSculpture isDark={isDark} pointerRef={pointerRef} dragRef={dragRef} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
