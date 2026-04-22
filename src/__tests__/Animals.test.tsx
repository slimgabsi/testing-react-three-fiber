import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, test, expect, beforeAll } from 'vitest';
import Scene from '../components/Scene';
import config from '../config/sceneConfig.json';
import { type Renderer, findByTestId } from './test-helpers';

describe('Animals', () => {
  let renderer: Renderer;

  beforeAll(async () => {
    renderer = await ReactThreeTestRenderer.create(<Scene />);
  });

  describe('rabbit', () => {
    test('has correct position from config', () => {
      const rabbit = findByTestId(renderer, 'rabbit');
      expect(rabbit.instance.position.toArray()).toEqual(config.rabbit.position);
    });

    test('has body, head, ears, legs, and tail', () => {
      expect(findByTestId(renderer, 'rabbit-body')).toBeDefined();
      expect(findByTestId(renderer, 'rabbit-head')).toBeDefined();
      expect(findByTestId(renderer, 'rabbit-ears')).toBeDefined();
      expect(findByTestId(renderer, 'rabbit-legs')).toBeDefined();
      expect(findByTestId(renderer, 'rabbit-tail')).toBeDefined();
    });
  });

  describe('cat', () => {
    test('has correct position from config', () => {
      const cat = findByTestId(renderer, 'cat');
      expect(cat.instance.position.toArray()).toEqual(config.cat.position);
    });

    test('has correct rotation from config', () => {
      const cat = findByTestId(renderer, 'cat');
      const [rx, ry, rz] = config.cat.rotation;
      expect(cat.instance.rotation.x).toBeCloseTo(rx);
      expect(cat.instance.rotation.y).toBeCloseTo(ry);
      expect(cat.instance.rotation.z).toBeCloseTo(rz);
    });

    test('has body, head, ears, legs, and tail', () => {
      expect(findByTestId(renderer, 'cat-body')).toBeDefined();
      expect(findByTestId(renderer, 'cat-head')).toBeDefined();
      expect(findByTestId(renderer, 'cat-ears')).toBeDefined();
      expect(findByTestId(renderer, 'cat-legs')).toBeDefined();
      expect(findByTestId(renderer, 'cat-tail')).toBeDefined();
    });
  });
});
