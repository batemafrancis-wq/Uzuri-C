import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Flowing ribbon shape
function FlowingRibbon({ mousePos }: { mousePos: { x: number; y: number } }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();

    targetRotation.current.x += (mousePos.y * 0.3 - targetRotation.current.x) * 0.05;
    targetRotation.current.y += (mousePos.x * 0.5 - targetRotation.current.y) * 0.05;

    meshRef.current.rotation.x = targetRotation.current.x + Math.sin(t * 0.3) * 0.1;
    meshRef.current.rotation.y = targetRotation.current.y + t * 0.15;
    meshRef.current.rotation.z = Math.sin(t * 0.2) * 0.05;
  });

  const geometry = useMemo(() => {
    const geo = new THREE.TorusKnotGeometry(1.4, 0.38, 200, 32, 2, 3);
    return geo;
  }, []);

  return (
    <mesh ref={meshRef} geometry={geometry} castShadow>
      <MeshTransmissionMaterial
        backside
        samples={8}
        thickness={0.5}
        chromaticAberration={0.02}
        anisotropy={0.3}
        distortion={0.2}
        distortionScale={0.3}
        temporalDistortion={0.1}
        color="#C9A96E"
        attenuationColor="#E2C99A"
        attenuationDistance={0.5}
        transmission={0.85}
        roughness={0.05}
        metalness={0.1}
        envMapIntensity={1.5}
      />
    </mesh>
  );
}

// Floating golden orbs
function FloatingOrb({ position, scale, speed }: { position: [number, number, number]; scale: number; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime() * speed;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.3;
    meshRef.current.rotation.x = t * 0.5;
    meshRef.current.rotation.z = t * 0.3;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <icosahedronGeometry args={[0.5, 2]} />
      <MeshDistortMaterial
        color="#C9A96E"
        metalness={0.9}
        roughness={0.1}
        distort={0.3}
        speed={2}
        envMapIntensity={2}
      />
    </mesh>
  );
}

// Particle dust
function ParticleDust() {
  const count = 120;
  const meshRef = useRef<THREE.Points>(null);

  const { positions, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      sizes[i] = Math.random() * 0.04 + 0.01;
    }
    return { positions, sizes };
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.03;
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.02) * 0.1;
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, sizes]);

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        size={0.04}
        color="#C9A96E"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// Thin ring
function GoldenRing({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.z = clock.getElapsedTime() * 0.2 + rotation[2];
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.15) * 0.2 + rotation[0];
  });

  return (
    <mesh ref={meshRef} position={position}>
      <torusGeometry args={[1.2, 0.02, 16, 100]} />
      <meshStandardMaterial
        color="#C9A96E"
        metalness={1}
        roughness={0.1}
        envMapIntensity={2}
      />
    </mesh>
  );
}

// Camera rig that responds to mouse
function CameraRig({ mousePos }: { mousePos: { x: number; y: number } }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3());

  useFrame(() => {
    target.current.set(mousePos.x * 0.5, mousePos.y * 0.3, 0);
    camera.position.x += (target.current.x - camera.position.x) * 0.03;
    camera.position.y += (target.current.y - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// Main scene
function Scene({ mousePos }: { mousePos: { x: number; y: number } }) {
  return (
    <>
      <CameraRig mousePos={mousePos} />
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#FFF8E7" castShadow />
      <pointLight position={[-4, 2, -2]} intensity={1.5} color="#C9A96E" />
      <pointLight position={[4, -2, 2]} intensity={0.8} color="#E2C99A" />
      <spotLight position={[0, 8, 0]} intensity={1} color="#FFFFFF" angle={0.4} penumbra={1} />

      <Environment preset="studio" />

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <FlowingRibbon mousePos={mousePos} />
      </Float>

      <FloatingOrb position={[-3.5, 1.5, -2]} scale={0.6} speed={0.7} />
      <FloatingOrb position={[3.2, -1.2, -1.5]} scale={0.4} speed={0.9} />
      <FloatingOrb position={[-2, -2.5, 0.5]} scale={0.3} speed={1.1} />
      <FloatingOrb position={[2.8, 2.2, -1]} scale={0.5} speed={0.8} />

      <GoldenRing position={[0, 0, -2]} rotation={[0.4, 0, 0]} />
      <GoldenRing position={[-1.5, 1, -3]} rotation={[0.8, 0.3, 0]} />

      <ParticleDust />
    </>
  );
}

interface HeroSceneProps {
  className?: string;
}

export default function HeroScene({ className }: HeroSceneProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isLowPerf, setIsLowPerf] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);

    // Performance heuristic
    const cores = navigator.hardwareConcurrency || 4;
    if (cores <= 2) setIsLowPerf(true);

    const handleMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  if (prefersReducedMotion || isLowPerf) {
    return (
      <div className={`${className} flex items-center justify-center`} style={{ background: 'linear-gradient(135deg, #1A1A1A 0%, #2D2418 50%, #1A1A1A 100%)' }}>
        <img
          src="/images/uzuri-logo-bg.png"
          alt="Abstract golden sculpture representing flowing hair"
          className="w-full h-full object-cover opacity-70"
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className={className} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={Math.min(window.devicePixelRatio, 2)}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
        aria-label="Abstract golden sculpture representing flowing hair streams"
      >
        <Scene mousePos={mousePos} />
      </Canvas>
    </div>
  );
}
