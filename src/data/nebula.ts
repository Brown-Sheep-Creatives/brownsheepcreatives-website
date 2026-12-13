import assetBrowserShot from '../assets/images/nebula-asset-browser.webp'
import aspectShot from '../assets/images/nebula-aspect-presets.webp'
import editorShot from '../assets/images/nebula-editor.webp'
import emptySceneShot from '../assets/images/nebula-empty-scene.webp'
import hierarchyShot from '../assets/images/nebula-hierarchy.webp'
import inspectorShot from '../assets/images/nebula-inspector-material.webp'
import sandboxShot from '../assets/images/nebula-sandbox-3d.webp'

/*
 * Nebula: the studio's own game engine (the "platform & tools" pillar).
 * Everything here is public copy shown on /nebula. Only describe what the engine really does today.
 */

export const nebula = {
  name: 'Nebula',
  status: 'In development',
  tagline: 'Our own game engine, built from scratch.',
  /** Search result snippet: Google shows about 155 characters. */
  seoDescription:
    'Nebula is our own game engine, written from scratch in C++: a visual editor, 3D and 2D rendering, physics, audio and scripting.',
  intro:
    'Nebula is the engine behind our games. We write it ourselves in C++, with its own editor, renderer, physics and scripting, so every part of how our games are made is ours to shape.',
  why: [
    'Off-the-shelf engines are built for everyone. Nebula is built for the games we want to make, and nothing gets between an idea and the screen that we can’t open up and change.',
    'Building it ourselves is slower at the start. In return, we understand every system, we fix our own bugs, and we can build tools around how we actually work.',
  ],
  screenshot: {
    src: editorShot,
    alt: 'The Nebula editor: a scene hierarchy on the left, a 3D viewport with a move gizmo on a selected tower, an inspector on the right and an asset browser along the bottom.',
    caption: 'The Nebula editor running our Aether Station test scene. Work in progress.',
  },
}

export type NebulaFeatureGroup = {
  number: string
  title: string
  summary: string
  features: { name: string; detail: string }[]
}

export const nebulaFeatures: NebulaFeatureGroup[] = [
  {
    number: '01',
    title: 'Editor & scene tools',
    summary: 'A full visual editor for building worlds, not just a code library.',
    features: [
      {
        name: 'Docked workspace',
        detail: 'Scene hierarchy, inspector for components and scripts, asset browser and console in one layout.',
      },
      { name: '3D transform gizmo', detail: 'Move, rotate and scale selected objects right in the viewport.' },
      { name: 'Click to select', detail: 'Pick any object in the 3D view with precise ray casting, even thin, flat surfaces.' },
      { name: 'Save & switch scenes', detail: 'Scenes save to readable files and you can jump between them in the editor.' },
    ],
  },
  {
    number: '02',
    title: 'Core & scripting',
    summary: 'A modern, data-driven core that stays fast as scenes grow.',
    features: [
      {
        name: 'Scene graph + ECS',
        detail: 'Familiar parent/child object hierarchy on top of an entity component system (EnTT).',
      },
      { name: 'Behaviour scripts', detail: 'Attach scripts to objects and tweak their settings live in the inspector.' },
      {
        name: 'Scene serialization',
        detail: 'Hierarchy, components and scripts (with their settings) save and load as JSON.',
      },
      { name: 'Engine services', detail: 'Multithreaded job system, event bus, input handling and logging.' },
    ],
  },
  {
    number: '03',
    title: '3D & 2D rendering',
    summary: 'One engine for both 3D worlds and 2D games.',
    features: [
      {
        name: '3D renderer',
        detail:
          'OpenGL 4.1 with Blinn-Phong materials, directional and point lights, atmospheric fog, a viewport grid and off-screen rendering.',
      },
      { name: 'Model loading', detail: 'Imports 3D models from standard .obj files, plus built-in primitive shapes.' },
      { name: '2D sprites', detail: 'Batched, layered sprite rendering with bitmap fonts and frame-by-frame animation.' },
      { name: 'Particles', detail: 'Burst and continuous particle emitters for sparks, smoke and chaos.' },
    ],
  },
  {
    number: '04',
    title: 'Physics & audio',
    summary: 'Things fall, bounce, collide and make noise.',
    features: [
      { name: '2D & 3D physics', detail: 'Gravity, drag and bounce, with static and moving box and sphere colliders.' },
      { name: 'Triggers', detail: 'Invisible zones that fire events when something enters them.' },
      { name: 'Audio', detail: 'Stereo sound loading and playback at 44.1 kHz.' },
    ],
  },
]

/** Quick tech facts for the spec sheet. */
export const nebulaSpecs: [label: string, value: string][] = [
  ['Language', 'C++'],
  ['Graphics', 'OpenGL 4.1'],
  ['Shading', 'Blinn-Phong'],
  ['Architecture', 'ECS (EnTT)'],
  ['Editor UI', 'Dear ImGui'],
  ['Audio & windowing', 'SDL2'],
  ['Scene format', 'JSON'],
  ['Status', 'In development'],
]

export type NebulaShot = { src: string; alt: string; width: number; height: number }

/** Built-in test scenes that ship with the sandbox. Screenshots are real editor captures. */
export const nebulaScenes: { name: string; detail: string; shot: NebulaShot }[] = [
  {
    name: 'Aether Station',
    detail: 'A 3D environment we use to test the engine end to end.',
    shot: { src: editorShot, alt: 'The Aether Station scene in the Nebula editor.', width: 1600, height: 817 },
  },
  {
    name: '3D Sandbox',
    detail: 'A showcase of lights, materials and primitive shapes.',
    shot: {
      src: sandboxShot,
      alt: 'The 3D Sandbox scene: a cube, torus, sphere and pyramid lit by a sun and two coloured point lights, with the scene switcher open.',
      width: 1600,
      height: 614,
    },
  },
  {
    name: 'Empty scene',
    detail: 'A clean start with just a camera and a light.',
    shot: {
      src: emptySceneShot,
      alt: 'An empty scene in the Nebula editor: only a camera and a directional light on the grid.',
      width: 1600,
      height: 618,
    },
  },
]

/** Close-ups of editor panels for the "Inside the editor" section. `area` places them in the grid. */
export const nebulaPanels: (NebulaShot & { area: 'assets' | 'hierarchy' | 'inspector' | 'aspect'; title: string; caption: string })[] = [
  {
    area: 'assets',
    title: 'Asset browser',
    caption: 'Meshes, materials and textures with thumbnails, folders and favourites.',
    src: assetBrowserShot,
    alt: 'The Nebula asset browser showing Aether Station meshes and materials as thumbnails, with a folder tree on the left.',
    width: 1047,
    height: 200,
  },
  {
    area: 'hierarchy',
    title: 'Scene hierarchy',
    caption: 'Folders and nested objects, with search.',
    src: hierarchyShot,
    alt: 'The scene hierarchy for Aether Station: lighting, environment and architecture folders with nested meshes.',
    width: 266,
    height: 663,
  },
  {
    area: 'inspector',
    title: 'Inspector',
    caption: 'Transform, mesh and material settings, edited live.',
    src: inspectorShot,
    alt: 'The inspector for an ocean plane: position, rotation and scale, a static mesh, and material colour, specular, shininess and ambient settings.',
    width: 316,
    height: 565,
  },
  {
    area: 'aspect',
    title: 'Game view',
    caption: 'Preview the game at free size, 16:9, 16:10 or 4:3.',
    src: aspectShot,
    alt: 'The game view aspect menu with Free Aspect, 16:9, 16:10 and 4:3 options.',
    width: 479,
    height: 139,
  },
]
