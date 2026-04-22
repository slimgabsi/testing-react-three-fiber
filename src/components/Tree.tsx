import { Cylinder, Cone } from '@react-three/drei';
import type { ThreeElements } from '@react-three/fiber';

type TreeProps = ThreeElements['group'] & {
  index?: number;
  trunkColor?: string;
  foliageColor?: string;
};

export default function Tree({
  index,
  trunkColor = '#8B4513',
  foliageColor = '#228B22',
  ...props
}: TreeProps) {
  const id = index != null ? `tree-${index}` : 'tree';

  return (
    <group {...props} data-testid={id}>
      {/* Trunk */}
      <Cylinder args={[0.15, 0.2, 1.2, 8]} position={[0, 0.6, 0]} data-testid={`${id}-trunk`}>
        <meshStandardMaterial color={trunkColor} />
      </Cylinder>

      {/* Foliage layers (nested parent-child) */}
      <group position={[0, 1.4, 0]} data-testid={`${id}-foliage`}>
        <Cone args={[0.8, 1.0, 8]} position={[0, 0, 0]} data-testid={`${id}-foliage-bottom`}>
          <meshStandardMaterial color={foliageColor} />
        </Cone>
        <Cone args={[0.6, 0.8, 8]} position={[0, 0.5, 0]} data-testid={`${id}-foliage-middle`}>
          <meshStandardMaterial color={foliageColor} />
        </Cone>
        <Cone args={[0.4, 0.7, 8]} position={[0, 0.9, 0]} data-testid={`${id}-foliage-top`}>
          <meshStandardMaterial color={foliageColor} />
        </Cone>
      </group>
    </group>
  );
}
