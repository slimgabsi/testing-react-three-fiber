import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, test, expect, beforeAll } from 'vitest';
import Scene from '../components/Scene';
import { type Renderer, findByTestId } from './test-helpers';

describe('Scene rendering', () => {
  let renderer: Renderer;

  beforeAll(async () => {
    renderer = await ReactThreeTestRenderer.create(<Scene />);
  });

  test('renders the scene with children', () => {
    expect(renderer.scene.children.length).toBeGreaterThan(0);
  });

  test('ground is rendered', () => {
    expect(findByTestId(renderer, 'ground')).toBeDefined();
    expect(findByTestId(renderer, 'ground-base')).toBeDefined();
  });
});
