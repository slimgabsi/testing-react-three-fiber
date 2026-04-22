import { useRef } from 'react';
import { Sphere, Cylinder, Plane } from '@react-three/drei';
import { useThree, type ThreeElements } from '@react-three/fiber';
import type { Group } from 'three';
import type { ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';

type RabbitProps = ThreeElements['group'] & {
  onDragStart?: () => void;
  onDragEnd?: () => void;
};

export default function Rabbit({ onDragStart, onDragEnd, ...props }: RabbitProps) {
  const isDragging = useRef(false);
  const groupRef = useRef<Group>(null);
  const offset = useRef(new THREE.Vector3());
  const { gl } = useThree();

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    isDragging.current = true;
    if (groupRef.current && e.point) {
      offset.current.set(
        groupRef.current.position.x - e.point.x,
        0,
        groupRef.current.position.z - e.point.z,
      );
    }
    gl.domElement.style.cursor = 'grabbing';
    onDragStart?.();
  };

  const handleDragPlaneMove = (e: ThreeEvent<PointerEvent>) => {
    if (!isDragging.current || !groupRef.current || !e.point) return;
    e.stopPropagation();
    groupRef.current.position.x = e.point.x + offset.current.x;
    groupRef.current.position.z = e.point.z + offset.current.z;
  };

  const handleDragPlaneUp = (e: ThreeEvent<PointerEvent>) => {
    if (!isDragging.current) return;
    e.stopPropagation();
    isDragging.current = false;
    gl.domElement.style.cursor = 'auto';
    onDragEnd?.();
  };

  return (
    <>
      {/* Invisible drag plane — only responds to events while dragging */}
      <Plane
        args={[100, 100]}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, 0]}
        visible={false}
        onPointerMove={handleDragPlaneMove}
        onPointerUp={handleDragPlaneUp}
        data-testid="rabbit-drag-plane"
      >
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </Plane>

      <group
        {...props}
        ref={groupRef}
        data-testid="rabbit"
        onPointerDown={handlePointerDown}
        onPointerOver={() => {
          if (!isDragging.current) gl.domElement.style.cursor = 'grab';
        }}
        onPointerOut={() => {
          if (!isDragging.current) gl.domElement.style.cursor = 'auto';
        }}
      >
        {/* Body */}
        <Sphere args={[0.6, 32, 32]} position={[0, 0.6, 0]} data-testid="rabbit-body">
          <meshStandardMaterial color="#f5f5f5" />
        </Sphere>

        {/* Head (child of body group) */}
        <group position={[0, 1.4, 0]} data-testid="rabbit-head-group">
          <Sphere args={[0.4, 32, 32]} data-testid="rabbit-head">
            <meshStandardMaterial color="#f5f5f5" />
          </Sphere>

          {/* Eyes */}
          <Sphere args={[0.07, 16, 16]} position={[-0.15, 0.1, 0.35]} data-testid="rabbit-eye-left">
            <meshStandardMaterial color="#222222" />
          </Sphere>
          <Sphere args={[0.07, 16, 16]} position={[0.15, 0.1, 0.35]} data-testid="rabbit-eye-right">
            <meshStandardMaterial color="#222222" />
          </Sphere>

          {/* Nose */}
          <Sphere args={[0.04, 16, 16]} position={[0, -0.02, 0.38]} data-testid="rabbit-nose">
            <meshStandardMaterial color="#ffaaaa" />
          </Sphere>

          {/* Ears (nested inside head group) */}
          <group data-testid="rabbit-ears">
            <Cylinder
              args={[0.06, 0.1, 0.6, 16]}
              position={[-0.15, 0.55, -0.05]}
              data-testid="rabbit-ear-left"
            >
              <meshStandardMaterial color="#f5f5f5" />
            </Cylinder>
            <Cylinder
              args={[0.04, 0.06, 0.5, 16]}
              position={[-0.15, 0.55, -0.04]}
              data-testid="rabbit-ear-left-inner"
            >
              <meshStandardMaterial color="#ffb6c1" />
            </Cylinder>
            <Cylinder
              args={[0.06, 0.1, 0.6, 16]}
              position={[0.15, 0.55, -0.05]}
              data-testid="rabbit-ear-right"
            >
              <meshStandardMaterial color="#f5f5f5" />
            </Cylinder>
            <Cylinder
              args={[0.04, 0.06, 0.5, 16]}
              position={[0.15, 0.55, -0.04]}
              data-testid="rabbit-ear-right-inner"
            >
              <meshStandardMaterial color="#ffb6c1" />
            </Cylinder>
          </group>
        </group>

        {/* Legs */}
        <group data-testid="rabbit-legs">
          <Sphere
            args={[0.18, 16, 16]}
            position={[-0.25, 0.1, 0.15]}
            data-testid="rabbit-leg-front-left"
          >
            <meshStandardMaterial color="#e8e8e8" />
          </Sphere>
          <Sphere
            args={[0.18, 16, 16]}
            position={[0.25, 0.1, 0.15]}
            data-testid="rabbit-leg-front-right"
          >
            <meshStandardMaterial color="#e8e8e8" />
          </Sphere>
          <Sphere
            args={[0.22, 16, 16]}
            position={[-0.25, 0.1, -0.15]}
            data-testid="rabbit-leg-back-left"
          >
            <meshStandardMaterial color="#e8e8e8" />
          </Sphere>
          <Sphere
            args={[0.22, 16, 16]}
            position={[0.25, 0.1, -0.15]}
            data-testid="rabbit-leg-back-right"
          >
            <meshStandardMaterial color="#e8e8e8" />
          </Sphere>
        </group>

        {/* Tail */}
        <Sphere args={[0.12, 16, 16]} position={[0, 0.5, -0.6]} data-testid="rabbit-tail">
          <meshStandardMaterial color="#ffffff" />
        </Sphere>
      </group>
    </>
  );
}
