import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, test, expect } from 'vitest';
import Scene from '../components/Scene';
import { findByTestId } from './test-helpers';

const ROTATIONS: [number, number, number][] = [
  [0, 0, 0],
  [0, Math.PI / 4, 0],
  [0, Math.PI / 2, 0],
  [0, Math.PI, 0],
  [0, -Math.PI / 2, 0],
];

describe('Rock rotation cycling', () => {
  test('starts with rotation [0, 0, 0]', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const rock = findByTestId(r, 'rock-0');
    expect(rock.instance.rotation.x).toBeCloseTo(0);
    expect(rock.instance.rotation.y).toBeCloseTo(0);
    expect(rock.instance.rotation.z).toBeCloseTo(0);
  });

  test('clicking cycles to the next rotation', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const rock = findByTestId(r, 'rock-0');

    await r.fireEvent(rock, 'onClick');

    expect(rock.instance.rotation.x).toBeCloseTo(ROTATIONS[1][0]);
    expect(rock.instance.rotation.y).toBeCloseTo(ROTATIONS[1][1]);
    expect(rock.instance.rotation.z).toBeCloseTo(ROTATIONS[1][2]);
  });

  test('cycles through all rotations and wraps around', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const rock = findByTestId(r, 'rock-0');

    for (let c = 0; c < ROTATIONS.length; c++) {
      await r.fireEvent(rock, 'onClick');
    }

    expect(rock.instance.rotation.x).toBeCloseTo(ROTATIONS[0][0]);
    expect(rock.instance.rotation.y).toBeCloseTo(ROTATIONS[0][1]);
    expect(rock.instance.rotation.z).toBeCloseTo(ROTATIONS[0][2]);
  });

  test('each rock cycles independently', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);

    await r.fireEvent(findByTestId(r, 'rock-0'), 'onClick');

    const rock0 = findByTestId(r, 'rock-0');
    expect(rock0.instance.rotation.y).toBeCloseTo(ROTATIONS[1][1]);

    const rock1 = findByTestId(r, 'rock-1');
    expect(rock1.instance.rotation.y).toBeCloseTo(ROTATIONS[0][1]);
  });
});
