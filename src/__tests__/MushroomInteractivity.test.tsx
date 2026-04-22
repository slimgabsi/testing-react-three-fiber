import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, test, expect } from 'vitest';
import Scene from '../components/Scene';
import { findByTestId } from './test-helpers';

describe('Mushroom grow toggle', () => {
  test('scale group starts at scale 1', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const scaleGroup = findByTestId(r, 'mushroom-0-scale-group');
    expect(scaleGroup.instance.scale.x).toBeCloseTo(1);
  });

  test('clicking mushroom grows it to 1.8x', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const mushroom = findByTestId(r, 'mushroom-0');

    await r.fireEvent(mushroom, 'onClick');

    const scaleGroup = findByTestId(r, 'mushroom-0-scale-group');
    expect(scaleGroup.instance.scale.x).toBeCloseTo(1.8);
    expect(scaleGroup.instance.scale.y).toBeCloseTo(1.8);
    expect(scaleGroup.instance.scale.z).toBeCloseTo(1.8);
  });

  test('clicking again shrinks it back to 1x', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const mushroom = findByTestId(r, 'mushroom-0');

    await r.fireEvent(mushroom, 'onClick');
    await r.fireEvent(mushroom, 'onClick');

    const scaleGroup = findByTestId(r, 'mushroom-0-scale-group');
    expect(scaleGroup.instance.scale.x).toBeCloseTo(1);
    expect(scaleGroup.instance.scale.y).toBeCloseTo(1);
    expect(scaleGroup.instance.scale.z).toBeCloseTo(1);
  });

  test('each mushroom toggles independently', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);

    await r.fireEvent(findByTestId(r, 'mushroom-0'), 'onClick');

    expect(findByTestId(r, 'mushroom-0-scale-group').instance.scale.x).toBeCloseTo(1.8);
    expect(findByTestId(r, 'mushroom-1-scale-group').instance.scale.x).toBeCloseTo(1);
    expect(findByTestId(r, 'mushroom-2-scale-group').instance.scale.x).toBeCloseTo(1);
  });
});
