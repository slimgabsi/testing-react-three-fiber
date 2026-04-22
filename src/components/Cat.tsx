import { useState } from 'react';
import { Sphere, Cylinder, Cone } from '@react-three/drei';
import type { ThreeElements } from '@react-three/fiber';

const CAT_COLORS = ['#f4a460', '#888888', '#222222', '#f5f5f5', '#ff8c00'] as const;

export default function Cat(props: ThreeElements['group']) {
  const [colorIndex, setColorIndex] = useState(0);
  const bodyColor = CAT_COLORS[colorIndex];
  const legColor = colorIndex === 0 ? '#e09040' : bodyColor;

  return (
    <group
      {...props}
      data-testid="cat"
      onClick={(e) => {
        e.stopPropagation();
        setColorIndex((i) => (i + 1) % CAT_COLORS.length);
      }}
    >
      {/* Body */}
      <group data-testid="cat-body-group">
        <Sphere
          args={[0.55, 32, 32]}
          position={[0, 0.6, 0]}
          scale={[1, 0.85, 1.3]}
          data-testid="cat-body"
        >
          <meshStandardMaterial color={bodyColor} />
        </Sphere>
      </group>

      {/* Head (child of body) */}
      <group position={[0, 1.25, 0.4]} data-testid="cat-head-group">
        <Sphere args={[0.38, 32, 32]} data-testid="cat-head">
          <meshStandardMaterial color={bodyColor} />
        </Sphere>

        {/* Eyes */}
        <Sphere args={[0.07, 16, 16]} position={[-0.14, 0.06, 0.32]} data-testid="cat-eye-left">
          <meshStandardMaterial color="#4caf50" />
        </Sphere>
        <Sphere args={[0.035, 16, 16]} position={[-0.14, 0.06, 0.36]} data-testid="cat-pupil-left">
          <meshStandardMaterial color="#111111" />
        </Sphere>
        <Sphere args={[0.07, 16, 16]} position={[0.14, 0.06, 0.32]} data-testid="cat-eye-right">
          <meshStandardMaterial color="#4caf50" />
        </Sphere>
        <Sphere args={[0.035, 16, 16]} position={[0.14, 0.06, 0.36]} data-testid="cat-pupil-right">
          <meshStandardMaterial color="#111111" />
        </Sphere>

        {/* Nose */}
        <Cone
          args={[0.04, 0.05, 3]}
          position={[0, -0.06, 0.36]}
          rotation={[Math.PI, 0, 0]}
          data-testid="cat-nose"
        >
          <meshStandardMaterial color="#ff6b81" />
        </Cone>

        {/* Ears (nested inside head group) */}
        <group data-testid="cat-ears">
          <Cone
            args={[0.12, 0.25, 4]}
            position={[-0.22, 0.32, 0]}
            rotation={[0, 0, 0.2]}
            data-testid="cat-ear-left"
          >
            <meshStandardMaterial color={bodyColor} />
          </Cone>
          <Cone
            args={[0.08, 0.18, 4]}
            position={[-0.22, 0.32, 0.01]}
            rotation={[0, 0, 0.2]}
            data-testid="cat-ear-left-inner"
          >
            <meshStandardMaterial color="#ffb6c1" />
          </Cone>
          <Cone
            args={[0.12, 0.25, 4]}
            position={[0.22, 0.32, 0]}
            rotation={[0, 0, -0.2]}
            data-testid="cat-ear-right"
          >
            <meshStandardMaterial color={bodyColor} />
          </Cone>
          <Cone
            args={[0.08, 0.18, 4]}
            position={[0.22, 0.32, 0.01]}
            rotation={[0, 0, -0.2]}
            data-testid="cat-ear-right-inner"
          >
            <meshStandardMaterial color="#ffb6c1" />
          </Cone>
        </group>

        {/* Whiskers */}
        <group data-testid="cat-whiskers">
          <Cylinder
            args={[0.005, 0.005, 0.3, 4]}
            position={[-0.3, -0.04, 0.3]}
            rotation={[0, 0, Math.PI / 2 + 0.2]}
            data-testid="cat-whisker-left-top"
          >
            <meshStandardMaterial color="#333333" />
          </Cylinder>
          <Cylinder
            args={[0.005, 0.005, 0.3, 4]}
            position={[-0.3, -0.08, 0.3]}
            rotation={[0, 0, Math.PI / 2 - 0.1]}
            data-testid="cat-whisker-left-bottom"
          >
            <meshStandardMaterial color="#333333" />
          </Cylinder>
          <Cylinder
            args={[0.005, 0.005, 0.3, 4]}
            position={[0.3, -0.04, 0.3]}
            rotation={[0, 0, Math.PI / 2 - 0.2]}
            data-testid="cat-whisker-right-top"
          >
            <meshStandardMaterial color="#333333" />
          </Cylinder>
          <Cylinder
            args={[0.005, 0.005, 0.3, 4]}
            position={[0.3, -0.08, 0.3]}
            rotation={[0, 0, Math.PI / 2 + 0.1]}
            data-testid="cat-whisker-right-bottom"
          >
            <meshStandardMaterial color="#333333" />
          </Cylinder>
        </group>
      </group>

      {/* Legs */}
      <group data-testid="cat-legs">
        <Cylinder
          args={[0.1, 0.1, 0.4, 16]}
          position={[-0.25, 0.2, 0.3]}
          data-testid="cat-leg-front-left"
        >
          <meshStandardMaterial color={legColor} />
        </Cylinder>
        <Cylinder
          args={[0.1, 0.1, 0.4, 16]}
          position={[0.25, 0.2, 0.3]}
          data-testid="cat-leg-front-right"
        >
          <meshStandardMaterial color={legColor} />
        </Cylinder>
        <Cylinder
          args={[0.1, 0.1, 0.4, 16]}
          position={[-0.25, 0.2, -0.3]}
          data-testid="cat-leg-back-left"
        >
          <meshStandardMaterial color={legColor} />
        </Cylinder>
        <Cylinder
          args={[0.1, 0.1, 0.4, 16]}
          position={[0.25, 0.2, -0.3]}
          data-testid="cat-leg-back-right"
        >
          <meshStandardMaterial color={legColor} />
        </Cylinder>
      </group>

      {/* Tail (curved via multiple segments nested inside each other) */}
      <group position={[0, 0.7, -0.65]} rotation={[0.6, 0, 0]} data-testid="cat-tail">
        <Cylinder args={[0.04, 0.05, 0.4, 8]} data-testid="cat-tail-base">
          <meshStandardMaterial color={bodyColor} />
        </Cylinder>
        <group position={[0, 0.2, -0.05]} rotation={[-0.4, 0, 0]} data-testid="cat-tail-mid-group">
          <Cylinder args={[0.035, 0.04, 0.35, 8]} data-testid="cat-tail-mid">
            <meshStandardMaterial color={bodyColor} />
          </Cylinder>
          <group
            position={[0, 0.18, -0.05]}
            rotation={[-0.5, 0, 0]}
            data-testid="cat-tail-tip-group"
          >
            <Cylinder args={[0.02, 0.035, 0.3, 8]} data-testid="cat-tail-tip">
              <meshStandardMaterial color={legColor} />
            </Cylinder>
          </group>
        </group>
      </group>
    </group>
  );
}
