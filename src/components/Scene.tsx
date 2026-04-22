import { useState } from 'react';
import { OrbitControls, Stars } from '@react-three/drei';
import Rabbit from './Rabbit';
import Cat from './Cat';
import Ground from './Ground';
import Tree from './Tree';
import Mushroom from './Mushroom';
import Rock from './Rock';
import Flower from './Flower';
import config from '../config/sceneConfig.json';

type Vec3 = [number, number, number];

export default function Scene() {
  const [isDragging, setIsDragging] = useState(false);

  const { lights, stars, orbitControls } = config;

  return (
    <>
      {/* Lights */}
      <ambientLight intensity={lights.ambient.intensity} data-testid="ambient-light" />
      <directionalLight
        position={lights.directional.position as Vec3}
        intensity={lights.directional.intensity}
        castShadow
        data-testid="directional-light"
      />
      <pointLight
        position={lights.point.position as Vec3}
        intensity={lights.point.intensity}
        color={lights.point.color}
        data-testid="point-light"
      />
      <hemisphereLight
        args={[
          lights.hemisphere.skyColor,
          lights.hemisphere.groundColor,
          lights.hemisphere.intensity,
        ]}
        data-testid="hemisphere-light"
      />

      {/* Sky */}
      <Stars
        radius={stars.radius}
        depth={stars.depth}
        count={stars.count}
        factor={stars.factor}
        data-testid="stars"
      />

      {/* Ground */}
      <Ground />

      {/* Animals */}
      <Rabbit
        position={config.rabbit.position as Vec3}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
      />
      <Cat position={config.cat.position as Vec3} rotation={config.cat.rotation as Vec3} />

      {/* Trees */}
      {config.trees.map((tree, i) => (
        <Tree
          key={i}
          index={i}
          position={tree.position as Vec3}
          foliageColor={tree.foliageColor}
          scale={tree.scale}
        />
      ))}

      {/* Mushrooms */}
      {config.mushrooms.map((mushroom, i) => (
        <Mushroom
          key={i}
          index={i}
          position={mushroom.position as Vec3}
          capColor={mushroom.capColor}
          scale={mushroom.scale}
        />
      ))}

      {/* Rocks */}
      {config.rocks.map((rock, i) => (
        <Rock
          key={i}
          index={i}
          position={rock.position as Vec3}
          color={rock.color}
          scale={rock.scale}
        />
      ))}

      {/* Flowers */}
      {config.flowers.map((flower, i) => (
        <Flower
          key={i}
          index={i}
          position={flower.position as Vec3}
          petalColor={flower.petalColor}
        />
      ))}

      {/* Camera controls — disabled while dragging the rabbit */}
      <OrbitControls
        makeDefault
        enabled={!isDragging}
        maxPolarAngle={orbitControls.maxPolarAngle}
        minDistance={orbitControls.minDistance}
        maxDistance={orbitControls.maxDistance}
      />
    </>
  );
}
