import ReactThreeTestRenderer from '@react-three/test-renderer';
import * as THREE from 'three';
import { expect } from 'vitest';

export type Renderer = Awaited<ReturnType<typeof ReactThreeTestRenderer.create>>;

export function findByTestId(renderer: Renderer, testId: string) {
  return renderer.scene.findByProps({ 'data-testid': testId });
}

export function expectColorEquals(actual: THREE.Color, expectedHex: string) {
  const expected = new THREE.Color(expectedHex);
  expect(actual.getHex()).toBe(expected.getHex());
}

export function getMaterialColor(renderer: Renderer, testId: string): THREE.Color {
  const node = findByTestId(renderer, testId);
  return ((node.instance as THREE.Mesh).material as THREE.MeshStandardMaterial).color;
}
