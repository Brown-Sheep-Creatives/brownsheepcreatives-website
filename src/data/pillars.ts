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
    summary: 'The tech behind our games: our own platform and tools, built in-house so we control how our games are made and run.',
    details: [
      'We build our own platform and tools instead of renting someone else’s. They power our games behind the scenes, from development to running live worlds.',
      'Over time we plan to open parts of it up to players and creators. More on that soon.',
    ],
    points: ['Built in-house', 'Powers our live games', 'Faster development', 'More to be announced'],
    icon: zapPink,
    tone: 'dark',
    accent: 'pink',
  },
]

export function getPillar(id: PillarId) {
  return pillars.find((pillar) => pillar.id === id)!
}
