# r3f-testing-guide

A hands-on demo showing how to test [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) (R3F) applications using
**Vitest**, **React Testing Library**, and **@react-three/test-renderer**.

The project is a small interactive 3D meadow scene — a rabbit you can drag, a cat that changes color on click, trees,
flowers, mushrooms, and rocks — built entirely to demonstrate different testing strategies for R3F components.

## Testing Approaches

This repo showcases **two complementary approaches** to testing R3F apps:

### 1. DOM-based tests (mock the 3D layer)

> `src/__tests__/App.test.tsx`

Mock `@react-three/fiber` and `@react-three/drei` so every 3D primitive becomes a plain `<div>`. This lets you use
familiar **React Testing Library** APIs (`render`, `screen`, `fireEvent`) to:

- Verify component structure and `data-testid` presence
- Test click handlers and state changes (mushroom scale toggle, cat color cycling, rock rotation)
- Test drag interactions (rabbit drag-and-drop)

### 2. Scene-graph tests (real Three.js objects)

> `src/__tests__/Animals.test.tsx` · `Environment.test.tsx` · `CatInteractivity.test.tsx`

Use **@react-three/test-renderer** to render the actual Three.js scene graph in Node.js — no browser, no WebGL. This
lets you assert against real `THREE.Object3D` instances:

- Position, rotation, and scale from config (`instance.position.toArray()`)
- Material colors via `THREE.Color` comparison
- Nested mesh hierarchy (trunks, foliage layers, petals, etc.)
- Event-driven state changes (`renderer.fireEvent(node, 'onClick')`)

### Test helpers

Shared utilities in `src/__tests__/test-helpers.ts` reduce boilerplate:

- `findByTestId(renderer, id)` — look up a scene node by `data-testid`
- `expectColorEquals(actual, hex)` — compare `THREE.Color` values
- `getMaterialColor(renderer, id)` — shortcut to grab a mesh's material color

## Tech Stack

| Category      | Tool                              |
|---------------|-----------------------------------|
| Framework     | React 19, TypeScript              |
| 3D            | Three.js, React Three Fiber, Drei |
| Build         | Vite                              |
| Test runner   | Vitest (jsdom environment)        |
| DOM testing   | React Testing Library, jest-dom   |
| Scene testing | @react-three/test-renderer        |
| Linting       | ESLint, Prettier                  |

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Run tests
npm test

# Run tests once (CI-friendly)
npm run test:run
```

## Project Structure

```
├── vite.config.ts
├── tsconfig.json
├── eslint.config.js
├── .prettierrc
├── .prettierignore
├── package.json
└── src/
    ├── App.tsx
    ├── App.css
    ├── main.tsx
    ├── index.css
    ├── components/
    │   ├── Scene.tsx            # Root scene: lights, stars, ground, all objects
    │   ├── Cat.tsx              # Click to cycle colors
    │   ├── Rabbit.tsx           # Pointer-drag interaction
    │   ├── Tree.tsx             # Trunk + layered foliage cones
    │   ├── Flower.tsx           # Stem + spinning petal bloom
    │   ├── Mushroom.tsx         # Click to toggle scale
    │   ├── Rock.tsx             # Click to rotate
    │   └── Ground.tsx           # Flat cylinder base
    ├── config/
    │   └── sceneConfig.json     # Positions, colors, and scales for all objects
    ├── __tests__/
    │   ├── App.test.tsx                 # DOM-based tests (mocked 3D layer)
    │   ├── Scene.test.tsx               # Scene-graph: lights, stars, orbit controls
    │   ├── Animals.test.tsx             # Scene-graph: rabbit & cat structure
    │   ├── Environment.test.tsx         # Scene-graph: trees, mushrooms, rocks, flowers
    │   ├── Lights.test.tsx              # Scene-graph: light configuration
    │   ├── CatInteractivity.test.tsx    # Scene-graph: cat color cycling on click
    │   ├── MushroomInteractivity.test.tsx # Scene-graph: mushroom scale toggle
    │   ├── RockInteractivity.test.tsx   # Scene-graph: rock rotation on click
    │   ├── RabbitDrag.test.tsx          # Scene-graph: rabbit drag interaction
    │   ├── FlowerRotation.test.tsx      # Scene-graph: flower bloom animation
    │   └── test-helpers.ts              # Shared renderer utilities
    └── test/
        └── setup.ts            # Vitest setup (jest-dom, ResizeObserver polyfill)
```

## Key Takeaways

1. **Use the test renderer when you need the scene graph** — `@react-three/test-renderer` gives you real Three.js
   objects so you can assert positions, materials, and hierarchy without a GPU.
2. **`data-testid` bridges both worlds** — the same test IDs work with RTL queries *and* `findByProps` on the scene
   graph.
3. **Config-driven `test.each`** — drive parameterized tests from your scene config to keep tests in sync with the data.

## License

MIT
