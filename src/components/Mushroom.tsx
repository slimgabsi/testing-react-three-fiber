import { useState } from 'react';
import { Cylinder, Sphere } from '@react-three/drei';
import type { ThreeElements } from '@react-three/fiber';

type MushroomProps = ThreeElements['group'] & {
  index?: number;
  capColor?: string;
};

export default function Mushroom({ index, capColor = '#ff4444', ...props }: MushroomProps) {
  const [grown, setGrown] = useState(false);
  const scaleFactor = grown ? 1.8 : 1;
  const id = index != null ? `mushroom-${index}` : 'mushroom';

  return (
    <group
      {...props}
      data-testid={id}
      onClick={(e) => {
        e.stopPropagation();
        setGrown((v) => !v);
      }}
    >
      <group scale={scaleFactor} data-testid={`${id}-scale-group`}>
        {/* Stem */}
        <Cylinder args={[0.06, 0.08, 0.25, 8]} position={[0, 0.12, 0]} data-testid={`${id}-stem`}>
          <meshStandardMaterial color="#f5f5dc" />
        </Cylinder>

        {/* Cap (child of stem group) */}
        <group position={[0, 0.28, 0]} data-testid={`${id}-cap-group`}>
          <Sphere args={[0.18, 16, 16]} scale={[1, 0.5, 1]} data-testid={`${id}-cap`}>
            <meshStandardMaterial color={capColor} />
          </Sphere>
          {/* Spots */}
          <Sphere args={[0.03, 8, 8]} position={[0.08, 0.06, 0.08]} data-testid={`${id}-spot-1`}>
            <meshStandardMaterial color="#ffffff" />
          </Sphere>
          <Sphere args={[0.025, 8, 8]} position={[-0.06, 0.07, 0.1]} data-testid={`${id}-spot-2`}>
            <meshStandardMaterial color="#ffffff" />
          </Sphere>
          <Sphere args={[0.02, 8, 8]} position={[0.02, 0.08, -0.1]} data-testid={`${id}-spot-3`}>
            <meshStandardMaterial color="#ffffff" />
          </Sphere>
        </group>
      </group>
    </group>
  );
}
