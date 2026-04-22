// Don't use this file for testing the actual 3D rendering or complex interactions,
// as those would require a more sophisticated setup with a real WebGL context.
// Instead, focus on testing that the components render correctly and that basic interactions trigger the expected state changes.

import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

const mockDomElement = {
  style: { cursor: '' },
  setPointerCapture: vi.fn(),
  releasePointerCapture: vi.fn(),
};

vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
    <div data-testid="canvas" {...props}>
      {children}
    </div>
  ),
  useFrame: vi.fn(),
  useThree: vi.fn(() => ({
    camera: {},
    gl: { domElement: mockDomElement },
  })),
}));

vi.mock('@react-three/drei', () => ({
  Sphere: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
    <div data-testid={props['data-testid'] as string} {...props}>
      {children}
    </div>
  ),
  Cylinder: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
    <div data-testid={props['data-testid'] as string} {...props}>
      {children}
    </div>
  ),
  Cone: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
    <div data-testid={props['data-testid'] as string} {...props}>
      {children}
    </div>
  ),
  Box: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
    <div data-testid={props['data-testid'] as string} {...props}>
      {children}
    </div>
  ),
  Plane: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
    <div data-testid={props['data-testid'] as string} {...props}>
      {children}
    </div>
  ),
  OrbitControls: () => <div data-testid="orbit-controls" />,
  Stars: () => <div data-testid="stars" />,
}));

describe('App', () => {
  it('renders the app container', () => {
    render(<App />);
    expect(screen.getByTestId('app-container')).toBeInTheDocument();
  });

  it('renders the canvas', () => {
    render(<App />);
    expect(screen.getByTestId('canvas')).toBeInTheDocument();
  });
});

describe('Scene objects', () => {
  it('renders the rabbit with nested body parts', () => {
    render(<App />);
    expect(screen.getByTestId('rabbit')).toBeInTheDocument();
    expect(screen.getByTestId('rabbit-body')).toBeInTheDocument();
    expect(screen.getByTestId('rabbit-head-group')).toBeInTheDocument();
    expect(screen.getByTestId('rabbit-head')).toBeInTheDocument();
    expect(screen.getByTestId('rabbit-ears')).toBeInTheDocument();
    expect(screen.getByTestId('rabbit-ear-left')).toBeInTheDocument();
    expect(screen.getByTestId('rabbit-ear-right')).toBeInTheDocument();
    expect(screen.getByTestId('rabbit-eye-left')).toBeInTheDocument();
    expect(screen.getByTestId('rabbit-eye-right')).toBeInTheDocument();
    expect(screen.getByTestId('rabbit-nose')).toBeInTheDocument();
    expect(screen.getByTestId('rabbit-legs')).toBeInTheDocument();
    expect(screen.getByTestId('rabbit-tail')).toBeInTheDocument();
  });

  it('renders the cat with nested body parts', () => {
    render(<App />);
    expect(screen.getByTestId('cat')).toBeInTheDocument();
    expect(screen.getByTestId('cat-body')).toBeInTheDocument();
    expect(screen.getByTestId('cat-head-group')).toBeInTheDocument();
    expect(screen.getByTestId('cat-head')).toBeInTheDocument();
    expect(screen.getByTestId('cat-ears')).toBeInTheDocument();
    expect(screen.getByTestId('cat-whiskers')).toBeInTheDocument();
    expect(screen.getByTestId('cat-legs')).toBeInTheDocument();
    expect(screen.getByTestId('cat-tail')).toBeInTheDocument();
  });

  it('renders the cat tail with nested segments', () => {
    render(<App />);
    expect(screen.getByTestId('cat-tail-base')).toBeInTheDocument();
    expect(screen.getByTestId('cat-tail-mid-group')).toBeInTheDocument();
    expect(screen.getByTestId('cat-tail-mid')).toBeInTheDocument();
    expect(screen.getByTestId('cat-tail-tip-group')).toBeInTheDocument();
    expect(screen.getByTestId('cat-tail-tip')).toBeInTheDocument();
  });

  it('renders the ground', () => {
    render(<App />);
    expect(screen.getByTestId('ground')).toBeInTheDocument();
    expect(screen.getByTestId('ground-base')).toBeInTheDocument();
  });

  it('renders trees with indexed test ids and nested foliage', () => {
    render(<App />);
    for (let i = 0; i < 4; i++) {
      expect(screen.getByTestId(`tree-${i}`)).toBeInTheDocument();
      expect(screen.getByTestId(`tree-${i}-trunk`)).toBeInTheDocument();
      expect(screen.getByTestId(`tree-${i}-foliage`)).toBeInTheDocument();
      expect(screen.getByTestId(`tree-${i}-foliage-bottom`)).toBeInTheDocument();
      expect(screen.getByTestId(`tree-${i}-foliage-middle`)).toBeInTheDocument();
      expect(screen.getByTestId(`tree-${i}-foliage-top`)).toBeInTheDocument();
    }
  });

  it('renders mushrooms with indexed test ids and nested cap', () => {
    render(<App />);
    for (let i = 0; i < 3; i++) {
      expect(screen.getByTestId(`mushroom-${i}`)).toBeInTheDocument();
      expect(screen.getByTestId(`mushroom-${i}-scale-group`)).toBeInTheDocument();
      expect(screen.getByTestId(`mushroom-${i}-cap-group`)).toBeInTheDocument();
    }
  });

  it('renders rocks with indexed test ids', () => {
    render(<App />);
    for (let i = 0; i < 2; i++) {
      expect(screen.getByTestId(`rock-${i}`)).toBeInTheDocument();
      expect(screen.getByTestId(`rock-${i}-main`)).toBeInTheDocument();
      expect(screen.getByTestId(`rock-${i}-secondary`)).toBeInTheDocument();
    }
  });

  it('renders flowers with indexed test ids and petals', () => {
    render(<App />);
    for (let i = 0; i < 5; i++) {
      expect(screen.getByTestId(`flower-${i}`)).toBeInTheDocument();
      expect(screen.getByTestId(`flower-${i}-stem`)).toBeInTheDocument();
      expect(screen.getByTestId(`flower-${i}-bloom`)).toBeInTheDocument();
      expect(screen.getByTestId(`flower-${i}-center`)).toBeInTheDocument();
    }
  });
});

describe('Interactivity', () => {
  it('toggles mushroom scale on click', () => {
    render(<App />);
    const scaleGroup = screen.getByTestId('mushroom-0-scale-group');

    expect(scaleGroup).toHaveAttribute('scale', '1');
    fireEvent.click(screen.getByTestId('mushroom-0'));
    expect(scaleGroup).toHaveAttribute('scale', '1.8');
    fireEvent.click(screen.getByTestId('mushroom-0'));
    expect(scaleGroup).toHaveAttribute('scale', '1');
  });

  it('cycles cat color on click', () => {
    render(<App />);
    const catBody = screen.getByTestId('cat-body');
    const cat = screen.getByTestId('cat');

    const getBodyColor = () => catBody.querySelector('[color]')?.getAttribute('color');
    expect(getBodyColor()).toBe('#f4a460');

    fireEvent.click(cat);
    expect(getBodyColor()).toBe('#888888');

    fireEvent.click(cat);
    expect(getBodyColor()).toBe('#222222');
  });

  it('cycles rock rotation on click', () => {
    render(<App />);
    const rock = screen.getByTestId('rock-0');

    expect(rock).toHaveAttribute('rotation', '0,0,0');
    fireEvent.click(rock);
    expect(rock).toHaveAttribute('rotation', `0,${Math.PI / 4},0`);
    fireEvent.click(rock);
    expect(rock).toHaveAttribute('rotation', `0,${Math.PI / 2},0`);
  });

  it('rabbit is draggable', () => {
    render(<App />);
    const rabbit = screen.getByTestId('rabbit');
    const dragPlane = screen.getByTestId('rabbit-drag-plane');
    expect(rabbit).toBeInTheDocument();
    expect(dragPlane).toBeInTheDocument();
    fireEvent.pointerDown(rabbit);
    fireEvent.pointerUp(dragPlane);
    expect(rabbit).toBeInTheDocument();
  });
});
