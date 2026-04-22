import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, test, expect, beforeAll } from 'vitest';
import * as THREE from 'three';
import Scene from '../components/Scene';
import config from '../config/sceneConfig.json';
import { type Renderer, findByTestId, expectColorEquals } from './test-helpers';

describe('Lights', () => {
  let renderer: Renderer;

  beforeAll(async () => {
    renderer = await ReactThreeTestRenderer.create(<Scene />);
  });

  describe('ambient light', () => {
    test('has correct intensity from config', () => {
      const light = findByTestId(renderer, 'ambient-light');
      expect((light.instance as THREE.AmbientLight).intensity).toBe(
        config.lights.ambient.intensity,
      );
    });
  });

  describe('directional light', () => {
    test('has correct position from config', () => {
      const light = findByTestId(renderer, 'directional-light');
      expect(light.instance.position.toArray()).toEqual(config.lights.directional.position);
    });

    test('has correct intensity from config', () => {
      const light = findByTestId(renderer, 'directional-light');
      expect((light.instance as THREE.DirectionalLight).intensity).toBe(
        config.lights.directional.intensity,
      );
    });

    test('casts shadow', () => {
      const light = findByTestId(renderer, 'directional-light');
      expect((light.instance as THREE.DirectionalLight).castShadow).toBe(true);
    });
  });

  describe('point light', () => {
    test('has correct position from config', () => {
      const light = findByTestId(renderer, 'point-light');
      expect(light.instance.position.toArray()).toEqual(config.lights.point.position);
    });

    test('has correct intensity from config', () => {
      const light = findByTestId(renderer, 'point-light');
      expect((light.instance as THREE.PointLight).intensity).toBe(config.lights.point.intensity);
    });

    test('has correct color from config', () => {
      const light = findByTestId(renderer, 'point-light');
      expectColorEquals((light.instance as THREE.PointLight).color, config.lights.point.color);
    });
  });

  describe('hemisphere light', () => {
    test('has correct intensity from config', () => {
      const light = findByTestId(renderer, 'hemisphere-light');
      expect((light.instance as THREE.HemisphereLight).intensity).toBe(
        config.lights.hemisphere.intensity,
      );
    });

    test('has correct sky color from config', () => {
      const light = findByTestId(renderer, 'hemisphere-light');
      expectColorEquals(
        (light.instance as THREE.HemisphereLight).color,
        config.lights.hemisphere.skyColor,
      );
    });

    test('has correct ground color from config', () => {
      const light = findByTestId(renderer, 'hemisphere-light');
      expectColorEquals(
        (light.instance as THREE.HemisphereLight).groundColor,
        config.lights.hemisphere.groundColor,
      );
    });
  });
});
