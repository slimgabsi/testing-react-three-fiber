import { useRef } from 'react';
import { Sphere, Cylinder } from '@react-three/drei';
import { useFrame, type ThreeElements } from '@react-three/fiber';
import type { Group } from 'three';

const ROTATION_SPEED = 1;

type FlowerProps = ThreeElements['group'] & {
  index?: number;
  petalColor?: string;
};

export default function Flower({ index, petalColor = '#ff69b4', ...props }: FlowerProps) {
  const id = index != null ? `flower-${index}` : 'flower';
  const bloomRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (bloomRef.current) {
      bloomRef.current.rotation.y += delta * ROTATION_SPEED;
    }
  });

  const petalPositions: [number, number, number][] = [
    [0.06, 0, 0],
    [-0.06, 0, 0],
    [0, 0, 0.06],
    [0, 0, -0.06],
    [0.04, 0, 0.04],
    [-0.04, 0, -0.04],
  ];

  return (
    <group {...props} data-testid={id}>
      {/* Stem */}
      <Cylinder args={[0.015, 0.015, 0.3, 6]} position={[0, 0.15, 0]} data-testid={`${id}-stem`}>
        <meshStandardMaterial color="#2e8b57" />
      </Cylinder>

      {/* Bloom rotates each frame */}
      <group ref={bloomRef} position={[0, 0.32, 0]} data-testid={`${id}-bloom`}>
        {petalPositions.map((pos, j) => (
          <Sphere key={j} args={[0.035, 8, 8]} position={pos} data-testid={`${id}-petal-${j}`}>
            <meshStandardMaterial color={petalColor} />
          </Sphere>
        ))}
        <Sphere args={[0.025, 8, 8]} data-testid={`${id}-center`}>
          <meshStandardMaterial color="#ffd700" />
        </Sphere>
      </group>
    </group>
  );
}
