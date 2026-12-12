import editorShot from '../assets/images/nebula-editor.webp'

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
        detail: 'OpenGL 4.1 with directional and point lights, atmospheric fog, a viewport grid and off-screen rendering.',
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
  ['Architecture', 'ECS (EnTT)'],
  ['Editor UI', 'Dear ImGui'],
  ['Audio & windowing', 'SDL2'],
  ['Scene format', 'JSON'],
  ['Status', 'In development'],
]

/** Built-in test scenes that ship with the sandbox. */
export const nebulaScenes = [
  { name: 'Aether Station', detail: 'A 3D environment we use to test the engine end to end.' },
  { name: '3D Sandbox', detail: 'A showcase of lights and primitive shapes.' },
  { name: 'Empty scene', detail: 'A clean start with just a camera and a light.' },
]
