import zapBlack from '../assets/icons/zap-black.svg'
import zapLime from '../assets/icons/zap-lime.svg'
import zapPink from '../assets/icons/zap-pink.svg'

/*
 * What the studio does: the three pillars shown on the home page and the "What we do" page.
 * Kept as data so the wording can change (or come from a CMS) without touching page components.
 */

export type PillarId = 'premium' | 'live' | 'platform'

export type Pillar = {
  id: PillarId
  number: string
  /** Short label, also used as the badge on game cards. */
  label: string
  title: string
  summary: string
  /** Longer copy for the "What we do" page. */
  details: string[]
  points: string[]
  icon: string
  tone: 'dark' | 'sand'
  accent: 'lime' | 'pink' | 'black'
  /** Optional page that goes deeper on this pillar. */
  link?: { to: string; label: string }
}

export const pillars: Pillar[] = [
  {
    id: 'premium',
    number: '01',
    label: 'Premium',
    title: 'Premium games',
    summary: 'Complete offline experiences. Buy once, own it, play it forever. No updates to chase, no store inside the game.',
    details: [
      'Some games should just be finished. Our premium titles ship complete: the whole story, every level, every mode, on day one.',
      'They run offline, with no accounts, no in-game payments and no features added later. What you buy is what you get.',
    ],
    points: ['Fully offline', 'One-time purchase', 'No in-game payments', 'Complete at launch'],
    icon: zapLime,
    tone: 'dark',
    accent: 'lime',
  },
  {
    id: 'live',
    number: '02',
    label: 'Live service',
    title: 'Live-service games',
    summary: 'Online worlds that keep growing, with new seasons, events and features shaped together with our players.',
    details: [
      'Other games should never stop. Our live-service titles are online worlds that grow after launch with new seasons, events, modes and features.',
      'We build them in the open with our community: what players ask for shapes what we make next.',
    ],
    points: ['Online play', 'Regular updates and seasons', 'Live events', 'Built with the community'],
    icon: zapBlack,
    tone: 'sand',
    accent: 'black',
  },
  {
    id: 'platform',
    number: '03',
    label: 'Platform',
    title: 'Our platform & tools',
    summary: 'The tech behind our games, starting with Nebula: our own game engine, built from scratch in-house.',
    details: [
      'We build our own tech instead of renting someone else’s. At its heart is Nebula, our own game engine, with its own editor, 2D and 3D rendering, physics and scripting.',
      'Owning the engine means we control how our games are made and run, and we can build tools around how we actually work.',
    ],
    points: ['Nebula game engine', 'Built in-house', 'Visual editor', 'In development'],
    icon: zapPink,
    tone: 'dark',
    accent: 'pink',
    link: { to: '/nebula', label: 'Meet Nebula' },
  },
]

export function getPillar(id: PillarId) {
  return pillars.find((pillar) => pillar.id === id)!
}
