import { Canvas } from '@react-three/fiber';
import Scene from './components/Scene';
import config from './config/sceneConfig.json';
import './App.css';

export default function App() {
  return (
    <div data-testid="app-container" style={{ width: '100vw', height: '100vh' }}>
      <Canvas
        camera={{
          position: config.camera.position as [number, number, number],
          fov: config.camera.fov,
        }}
        data-testid="canvas"
      >
        <Scene />
      </Canvas>
    </div>
  );
}
