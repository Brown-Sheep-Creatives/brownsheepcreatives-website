import teamBuck from '../assets/images/team-buck.webp'
import teamRoxy from '../assets/images/team-roxy.webp'
import type { TeamMember } from '../components/TeamMemberCard'

/** A founder: the card shows `name`; the press kit uses `fullName` so journalists can credit them. */
export type Founder = TeamMember & { fullName: string; title: string }

/*
 * The team: the two co-founders. Shown on the home page, the Studio page and the press kit.
 * Names and titles are real; bios and photos are still PLACEHOLDERS: replace before launch.
 */
export const team: Founder[] = [
  {
    name: 'SHEEP_01 // SAYANDEEP',
    fullName: 'Sayandeep Patra',
    title: 'CEO',
    role: 'CO-FOUNDER & CEO',
    bio: 'Placeholder bio: what Sayandeep builds, leads and cares about.',
    image: teamRoxy,
  },
  {
    name: 'SHEEP_02 // AGNIK',
    fullName: 'Agnik Karan',
    title: 'COO',
    role: 'CO-FOUNDER & COO',
    bio: 'Placeholder bio: what Agnik builds, leads and cares about.',
    image: teamBuck,
  },
]

/** Byline used on devlog posts, e.g. "SHEEP_01 // SAYANDEEP". */
export const authors = {
  founder1: team[0].name,
  founder2: team[1].name,
}

/** "Sayandeep Patra (CEO) and Agnik Karan (COO)", for the press kit. */
export const foundersLine = team.map((founder) => `${founder.fullName} (${founder.title})`).join(' and ')
