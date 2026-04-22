import { useState } from 'react';
import { Sphere } from '@react-three/drei';
import type { ThreeElements } from '@react-three/fiber';

const ROTATIONS: [number, number, number][] = [
  [0, 0, 0],
  [0, Math.PI / 4, 0],
  [0, Math.PI / 2, 0],
  [0, Math.PI, 0],
  [0, -Math.PI / 2, 0],
];

type RockProps = ThreeElements['group'] & {
  index?: number;
  color?: string;
};

export default function Rock({ index, color = '#888888', ...props }: RockProps) {
  const [rotIndex, setRotIndex] = useState(0);
  const id = index != null ? `rock-${index}` : 'rock';

  return (
    <group
      {...props}
      rotation={ROTATIONS[rotIndex]}
      data-testid={id}
      onClick={(e) => {
        e.stopPropagation();
        setRotIndex((i) => (i + 1) % ROTATIONS.length);
      }}
    >
      <Sphere args={[0.3, 8, 6]} scale={[1, 0.6, 0.9]} data-testid={`${id}-main`}>
        <meshStandardMaterial color={color} roughness={0.9} />
      </Sphere>
      <Sphere
        args={[0.18, 7, 5]}
        position={[0.2, 0.05, 0.1]}
        scale={[1, 0.5, 0.8]}
        data-testid={`${id}-secondary`}
      >
        <meshStandardMaterial color={color} roughness={0.9} />
      </Sphere>
    </group>
  );
}
