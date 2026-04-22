import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, test, expect } from 'vitest';
import Scene from '../components/Scene';
import config from '../config/sceneConfig.json';
import { findByTestId } from './test-helpers';

describe('Flower bloom rotation', () => {
  test('bloom starts at rotation y = 0', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const bloom = findByTestId(r, 'flower-0-bloom');
    expect(bloom.instance.rotation.y).toBeCloseTo(0);
  });

  test('bloom rotates on the y axis after advancing frames', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const bloom = findByTestId(r, 'flower-0-bloom');

    const before = bloom.instance.rotation.y;
    await r.advanceFrames(10, 1 / 60);
    const after = bloom.instance.rotation.y;

    expect(after).toBeGreaterThan(before);
  });

  test('rotation increases with larger delta', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const bloom = findByTestId(r, 'flower-0-bloom');

    await r.advanceFrames(1, 0.5);
    const afterSmall = bloom.instance.rotation.y;

    const r2 = await ReactThreeTestRenderer.create(<Scene />);
    const bloom2 = findByTestId(r2, 'flower-0-bloom');

    await r2.advanceFrames(1, 2);
    const afterLarge = bloom2.instance.rotation.y;

    expect(afterLarge).toBeGreaterThan(afterSmall);
  });

  test('all flower blooms rotate', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);

    await r.advanceFrames(5, 1 / 60);

    config.flowers.forEach((_, i) => {
      const bloom = findByTestId(r, `flower-${i}-bloom`);
      expect(bloom.instance.rotation.y).toBeGreaterThan(0);
    });
  });

  test('x and z rotation stay at 0', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);

    await r.advanceFrames(10, 1 / 60);

    const bloom = findByTestId(r, 'flower-0-bloom');
    expect(bloom.instance.rotation.x).toBeCloseTo(0);
    expect(bloom.instance.rotation.z).toBeCloseTo(0);
  });
});
