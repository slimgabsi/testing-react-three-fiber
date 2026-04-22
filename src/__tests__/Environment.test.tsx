import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, test, expect, beforeAll } from 'vitest';
import * as THREE from 'three';
import Scene from '../components/Scene';
import config from '../config/sceneConfig.json';
import { type Renderer, findByTestId, expectColorEquals } from './test-helpers';

describe('Environment', () => {
  let renderer: Renderer;

  beforeAll(async () => {
    renderer = await ReactThreeTestRenderer.create(<Scene />);
  });

  // ── Trees ─────────────────────────────────────────────────────────────

  describe('trees', () => {
    test('renders the correct number of trees', () => {
      config.trees.forEach((_, i) => {
        expect(findByTestId(renderer, `tree-${i}`)).toBeDefined();
      });
    });

    test.each(config.trees.map((tree, i) => ({ i, position: tree.position })))(
      'tree-$i has correct position from config',
      ({ i, position }) => {
        const node = findByTestId(renderer, `tree-${i}`);
        expect(node.instance.position.toArray()).toEqual(position);
      },
    );

    test.each(config.trees.map((tree, i) => ({ i, foliageColor: tree.foliageColor })))(
      'tree-$i has correct foliage color from config',
      ({ i, foliageColor }) => {
        const foliage = findByTestId(renderer, `tree-${i}-foliage-bottom`);
        expectColorEquals(
          ((foliage.instance as THREE.Mesh).material as THREE.MeshStandardMaterial).color,
          foliageColor,
        );
      },
    );

    test.each(config.trees.map((tree, i) => ({ i, scale: tree.scale ?? 1 })))(
      'tree-$i has correct scale ($scale)',
      ({ i, scale }) => {
        const node = findByTestId(renderer, `tree-${i}`);
        expect(node.instance.scale.x).toBeCloseTo(scale);
        expect(node.instance.scale.y).toBeCloseTo(scale);
        expect(node.instance.scale.z).toBeCloseTo(scale);
      },
    );

    test.each(config.trees.map((_, i) => i))('tree-%i has trunk and foliage layers', (i) => {
      expect(findByTestId(renderer, `tree-${i}-trunk`)).toBeDefined();
      expect(findByTestId(renderer, `tree-${i}-foliage`)).toBeDefined();
      expect(findByTestId(renderer, `tree-${i}-foliage-bottom`)).toBeDefined();
      expect(findByTestId(renderer, `tree-${i}-foliage-middle`)).toBeDefined();
      expect(findByTestId(renderer, `tree-${i}-foliage-top`)).toBeDefined();
    });
  });

  // ── Mushrooms ─────────────────────────────────────────────────────────

  describe('mushrooms', () => {
    test('renders the correct number of mushrooms', () => {
      config.mushrooms.forEach((_, i) => {
        expect(findByTestId(renderer, `mushroom-${i}`)).toBeDefined();
      });
    });

    test.each(config.mushrooms.map((m, i) => ({ i, position: m.position })))(
      'mushroom-$i has correct position from config',
      ({ i, position }) => {
        const node = findByTestId(renderer, `mushroom-${i}`);
        expect(node.instance.position.toArray()).toEqual(position);
      },
    );

    test.each(config.mushrooms.map((m, i) => ({ i, capColor: m.capColor })))(
      'mushroom-$i has correct cap color from config',
      ({ i, capColor }) => {
        const cap = findByTestId(renderer, `mushroom-${i}-cap`);
        expectColorEquals(
          ((cap.instance as THREE.Mesh).material as THREE.MeshStandardMaterial).color,
          capColor,
        );
      },
    );

    test.each(config.mushrooms.map((m, i) => ({ i, scale: m.scale ?? 1 })))(
      'mushroom-$i has correct scale ($scale)',
      ({ i, scale }) => {
        const node = findByTestId(renderer, `mushroom-${i}`);
        expect(node.instance.scale.x).toBeCloseTo(scale);
        expect(node.instance.scale.y).toBeCloseTo(scale);
        expect(node.instance.scale.z).toBeCloseTo(scale);
      },
    );

    test.each(config.mushrooms.map((_, i) => i))('mushroom-%i has stem and cap', (i) => {
      expect(findByTestId(renderer, `mushroom-${i}-stem`)).toBeDefined();
      expect(findByTestId(renderer, `mushroom-${i}-cap`)).toBeDefined();
    });
  });

  // ── Rocks ─────────────────────────────────────────────────────────────

  describe('rocks', () => {
    test('renders the correct number of rocks', () => {
      config.rocks.forEach((_, i) => {
        expect(findByTestId(renderer, `rock-${i}`)).toBeDefined();
      });
    });

    test.each(config.rocks.map((r, i) => ({ i, position: r.position })))(
      'rock-$i has correct position from config',
      ({ i, position }) => {
        const node = findByTestId(renderer, `rock-${i}`);
        expect(node.instance.position.toArray()).toEqual(position);
      },
    );

    test.each(config.rocks.map((r, i) => ({ i, color: r.color })))(
      'rock-$i has correct color from config',
      ({ i, color }) => {
        const main = findByTestId(renderer, `rock-${i}-main`);
        expectColorEquals(
          ((main.instance as THREE.Mesh).material as THREE.MeshStandardMaterial).color,
          color,
        );
      },
    );

    test.each(config.rocks.map((r, i) => ({ i, scale: r.scale ?? 1 })))(
      'rock-$i has correct scale ($scale)',
      ({ i, scale }) => {
        const node = findByTestId(renderer, `rock-${i}`);
        expect(node.instance.scale.x).toBeCloseTo(scale);
        expect(node.instance.scale.y).toBeCloseTo(scale);
        expect(node.instance.scale.z).toBeCloseTo(scale);
      },
    );

    test.each(config.rocks.map((_, i) => i))('rock-%i has main and secondary shapes', (i) => {
      expect(findByTestId(renderer, `rock-${i}-main`)).toBeDefined();
      expect(findByTestId(renderer, `rock-${i}-secondary`)).toBeDefined();
    });
  });

  // ── Flowers ───────────────────────────────────────────────────────────

  describe('flowers', () => {
    test('renders the correct number of flowers', () => {
      config.flowers.forEach((_, i) => {
        expect(findByTestId(renderer, `flower-${i}`)).toBeDefined();
      });
    });

    test.each(config.flowers.map((f, i) => ({ i, position: f.position })))(
      'flower-$i has correct position from config',
      ({ i, position }) => {
        const node = findByTestId(renderer, `flower-${i}`);
        expect(node.instance.position.toArray()).toEqual(position);
      },
    );

    test.each(config.flowers.map((f, i) => ({ i, petalColor: f.petalColor })))(
      'flower-$i has correct petal color from config',
      ({ i, petalColor }) => {
        const petal = findByTestId(renderer, `flower-${i}-petal-0`);
        expectColorEquals(
          ((petal.instance as THREE.Mesh).material as THREE.MeshStandardMaterial).color,
          petalColor,
        );
      },
    );

    test.each(config.flowers.map((_, i) => i))('flower-%i has stem, bloom, and petals', (i) => {
      expect(findByTestId(renderer, `flower-${i}-stem`)).toBeDefined();
      expect(findByTestId(renderer, `flower-${i}-bloom`)).toBeDefined();
      expect(findByTestId(renderer, `flower-${i}-center`)).toBeDefined();
      for (let p = 0; p < 6; p++) {
        expect(findByTestId(renderer, `flower-${i}-petal-${p}`)).toBeDefined();
      }
    });
  });
});
