import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, test, expect } from 'vitest';
import * as THREE from 'three';
import Scene from '../components/Scene';
import { findByTestId } from './test-helpers';

describe('Rabbit drag', () => {
  test('rabbit moves when dragged via the drag plane', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const rabbit = findByTestId(r, 'rabbit');
    const dragPlane = findByTestId(r, 'rabbit-drag-plane');

    const startX = rabbit.instance.position.x;
    const startZ = rabbit.instance.position.z;

    await r.fireEvent(rabbit, 'onPointerDown', {
      point: new THREE.Vector3(startX, 0, startZ),
    });

    const newX = startX + 2;
    const newZ = startZ + 3;

    await r.fireEvent(dragPlane, 'onPointerMove', {
      point: new THREE.Vector3(newX, 0, newZ),
    });

    expect(rabbit.instance.position.x).toBeCloseTo(newX);
    expect(rabbit.instance.position.z).toBeCloseTo(newZ);
  });

  test('rabbit stops moving after pointer up', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const rabbit = findByTestId(r, 'rabbit');
    const dragPlane = findByTestId(r, 'rabbit-drag-plane');

    const startX = rabbit.instance.position.x;
    const startZ = rabbit.instance.position.z;

    await r.fireEvent(rabbit, 'onPointerDown', {
      point: new THREE.Vector3(startX, 0, startZ),
    });

    await r.fireEvent(dragPlane, 'onPointerMove', {
      point: new THREE.Vector3(startX + 1, 0, startZ + 1),
    });

    await r.fireEvent(dragPlane, 'onPointerUp');

    const posAfterUp = { x: rabbit.instance.position.x, z: rabbit.instance.position.z };

    await r.fireEvent(dragPlane, 'onPointerMove', {
      point: new THREE.Vector3(startX + 5, 0, startZ + 5),
    });

    expect(rabbit.instance.position.x).toBeCloseTo(posAfterUp.x);
    expect(rabbit.instance.position.z).toBeCloseTo(posAfterUp.z);
  });

  test('rabbit y position stays unchanged during drag', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const rabbit = findByTestId(r, 'rabbit');
    const dragPlane = findByTestId(r, 'rabbit-drag-plane');

    const originalY = rabbit.instance.position.y;

    await r.fireEvent(rabbit, 'onPointerDown', {
      point: new THREE.Vector3(rabbit.instance.position.x, 0, rabbit.instance.position.z),
    });

    await r.fireEvent(dragPlane, 'onPointerMove', {
      point: new THREE.Vector3(10, 5, 10),
    });

    expect(rabbit.instance.position.y).toBeCloseTo(originalY);
  });

  test('drag preserves offset between pointer and rabbit', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const rabbit = findByTestId(r, 'rabbit');
    const dragPlane = findByTestId(r, 'rabbit-drag-plane');

    const rabbitX = rabbit.instance.position.x;
    const rabbitZ = rabbit.instance.position.z;

    const pointerX = rabbitX + 0.5;
    const pointerZ = rabbitZ + 0.3;

    await r.fireEvent(rabbit, 'onPointerDown', {
      point: new THREE.Vector3(pointerX, 0, pointerZ),
    });

    const moveToX = 4;
    const moveToZ = 5;
    await r.fireEvent(dragPlane, 'onPointerMove', {
      point: new THREE.Vector3(moveToX, 0, moveToZ),
    });

    const offsetX = rabbitX - pointerX;
    const offsetZ = rabbitZ - pointerZ;
    expect(rabbit.instance.position.x).toBeCloseTo(moveToX + offsetX);
    expect(rabbit.instance.position.z).toBeCloseTo(moveToZ + offsetZ);
  });
});
