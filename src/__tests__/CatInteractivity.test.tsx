import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, test } from 'vitest';
import Scene from '../components/Scene';
import { findByTestId, expectColorEquals, getMaterialColor } from './test-helpers';

const CAT_COLORS = ['#f4a460', '#888888', '#222222', '#f5f5f5', '#ff8c00'];

describe('Cat color cycling', () => {
  test('starts with the first color', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    expectColorEquals(getMaterialColor(r, 'cat-body'), CAT_COLORS[0]);
  });

  test('body and head change to the next color on click', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const cat = findByTestId(r, 'cat');

    await r.fireEvent(cat, 'onClick');

    expectColorEquals(getMaterialColor(r, 'cat-body'), CAT_COLORS[1]);
    expectColorEquals(getMaterialColor(r, 'cat-head'), CAT_COLORS[1]);
  });

  test('leg color matches body after first click', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const cat = findByTestId(r, 'cat');

    expectColorEquals(getMaterialColor(r, 'cat-leg-front-left'), '#e09040');

    await r.fireEvent(cat, 'onClick');

    expectColorEquals(getMaterialColor(r, 'cat-leg-front-left'), CAT_COLORS[1]);
  });

  test('cycles through all colors and wraps around', async () => {
    const r = await ReactThreeTestRenderer.create(<Scene />);
    const cat = findByTestId(r, 'cat');

    for (let c = 1; c <= CAT_COLORS.length; c++) {
      await r.fireEvent(cat, 'onClick');
      expectColorEquals(getMaterialColor(r, 'cat-body'), CAT_COLORS[c % CAT_COLORS.length]);
    }

    expectColorEquals(getMaterialColor(r, 'cat-body'), CAT_COLORS[0]);
    expectColorEquals(getMaterialColor(r, 'cat-leg-front-left'), '#e09040');
  });
});
