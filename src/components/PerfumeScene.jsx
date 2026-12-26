
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  RoundedBox,
  Text,
  ContactShadows,
  Environment,
  Lightformer,
} from "@react-three/drei";
import { Color } from "three";

function PerfumeBottle({
  color,
  gold,
  name,
  size,
  interactive,
}) {
  const bottle = useRef();
  const bodyMaterial = useRef();
  const capMaterial = useRef();
  const baseMaterial = useRef();
  const neckMaterial = useRef();

  useFrame((state, delta) => {
    if (bottle.current) {
      if (interactive) {
        bottle.current.rotation.y +=
          (state.pointer.x * 0.8 -
            bottle.current.rotation.y) * 0.05;

        bottle.current.rotation.x +=
          (-state.pointer.y * 0.18 -
            bottle.current.rotation.x) * 0.05;
      } else {
        bottle.current.rotation.y =
          Math.sin(state.clock.elapsedTime * 0.45) * 0.5;
      }
    }

    const speed = 1 - Math.exp(-delta * 5);

    if (bodyMaterial.current) {
      bodyMaterial.current.color.lerp(
        new Color(color),
        speed
      );
    }

    [
      capMaterial,
      baseMaterial,
      neckMaterial,
    ].forEach((material) => {
      if (material.current) {
        material.current.color.lerp(
          new Color(gold),
          speed
        );
      }
    });
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.08}
      floatIntensity={0.35}
    >
      <group ref={bottle}>

        {/* Luxury glass-like body */}
        <RoundedBox
          args={[2, 2.8, 1.05]}
          radius={0.16}
          smoothness={6}
        >
          <meshPhysicalMaterial
            ref={bodyMaterial}
            color={color}
            metalness={0.25}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.035}
            envMapIntensity={1.5}
            ior={1.5}
          />
        </RoundedBox>

        {/* Polished gold base */}
        <RoundedBox
          args={[2.04, 0.17, 1.09]}
          position={[0, -1.34, 0]}
          radius={0.04}
          smoothness={4}
        >
          <meshStandardMaterial
            ref={baseMaterial}
            color={gold}
            metalness={1}
            roughness={0.16}
            envMapIntensity={1.8}
          />
        </RoundedBox>

        {/* Gold neck */}
        <mesh position={[0, 1.55, 0]}>
          <cylinderGeometry
            args={[0.36, 0.36, 0.32, 64]}
          />
          <meshStandardMaterial
            ref={neckMaterial}
            color={gold}
            metalness={1}
            roughness={0.14}
          />
        </mesh>

        {/* Premium cap */}
        <RoundedBox
          args={[0.95, 0.85, 0.95]}
          position={[0, 2.02, 0]}
          radius={0.08}
          smoothness={5}
        >
          <meshStandardMaterial
            ref={capMaterial}
            color={gold}
            metalness={1}
            roughness={0.18}
            envMapIntensity={1.8}
          />
        </RoundedBox>

        {/* Decorative cap grooves */}
        {Array.from({ length: 12 }, (_, index) => (
          <mesh
            key={index}
            position={[
              -0.4 + index * 0.073,
              2.02,
              0.48,
            ]}
          >
            <boxGeometry args={[0.012, 0.67, 0.015]} />
            <meshStandardMaterial
              color="#5e431f"
              metalness={0.9}
              roughness={0.3}
            />
          </mesh>
        ))}

        {/* Gold label border */}
        <mesh position={[0, 0, 0.532]}>
          <planeGeometry args={[1.65, 1.85]} />
          <meshStandardMaterial
            color={gold}
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>

        {/* Black label */}
        <mesh position={[0, 0, 0.539]}>
          <planeGeometry args={[1.59, 1.79]} />
          <meshStandardMaterial
            color="#080808"
            roughness={0.5}
          />
        </mesh>

        <Text
          position={[0, 0.4, 0.55]}
          fontSize={0.29}
          color={gold}
        >
          NOIR
        </Text>

        <Text
          position={[0, 0.1, 0.55]}
          fontSize={0.14}
          letterSpacing={0.12}
          color={gold}
        >
          ESSENCE
        </Text>

        <Text
          position={[0, -0.23, 0.55]}
          fontSize={0.12}
          color={gold}
        >
          {name.toUpperCase()}
        </Text>

        <Text
          position={[0, -0.45, 0.55]}
          fontSize={0.09}
          color="#e5d8bc"
        >
          EAU DE PARFUM
        </Text>

        <Text
          position={[0, -0.65, 0.55]}
          fontSize={0.09}
          color={gold}
        >
          {size} ML
        </Text>
      </group>
    </Float>
  );
}

export default function PerfumeScene({
  color = "#18100c",
  gold = "#c9a45c",
  name = "Midnight Oud",
  size = 100,
  interactive = false,
}) {
  return (
    <Canvas
      camera={{ position: [0, 0.7, 8], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.7} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={2}
        color="#ffe2ad"
      />

      <directionalLight
        position={[-4, 2, 2]}
        intensity={1.5}
        color={gold}
      />

      <Environment resolution={128}>
        <Lightformer
          intensity={4}
          position={[3, 3, 4]}
          scale={[2, 8, 1]}
          color="#fff1d4"
          target={[0, 0, 0]}
        />

        <Lightformer
          intensity={3}
          position={[-4, 1, 2]}
          scale={[1, 6, 1]}
          color="#ffffff"
          target={[0, 0, 0]}
        />

        <Lightformer
          intensity={5}
          position={[0, 5, 0]}
          scale={[5, 5, 1]}
          color="#e6b96c"
          target={[0, 0, 0]}
        />

        <Lightformer
          intensity={2}
          position={[0, 1, -5]}
          scale={[4, 5, 1]}
          color={gold}
          target={[0, 0, 0]}
        />
      </Environment>

      <PerfumeBottle
        color={color}
        gold={gold}
        name={name}
        size={size}
        interactive={interactive}
      />

      <ContactShadows
        position={[0, -2, 0]}
        opacity={0.5}
        scale={8}
        blur={3}
        far={4}
        frames={1}
      />
    </Canvas>
  );
}
