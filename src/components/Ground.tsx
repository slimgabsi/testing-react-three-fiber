import { Cylinder } from '@react-three/drei';
import type { ThreeElements } from '@react-three/fiber';

export default function Ground(props: ThreeElements['group']) {
  return (
    <group {...props} data-testid="ground">
      <Cylinder args={[12, 12, 0.2, 64]} position={[0, -0.1, 0]} data-testid="ground-base">
        <meshStandardMaterial color="#7ec850" />
      </Cylinder>
    </group>
  );
}
