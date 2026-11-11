/*
 * Legal pages (PLACEHOLDER TEXT — not legal advice).
 * Have a lawyer write the real versions before launch, especially once
 * newsletter signups, analytics or sales are live.
 */

export type LegalDoc = {
  title: string
  updated: string
  intro: string
  sections: { heading: string; body: string }[]
}

export const legalDocs: Record<'privacy' | 'terms' | 'cookies', LegalDoc> = {
  privacy: {
    title: 'Privacy policy',
    updated: '2026-10-25',
    intro: 'This is placeholder text. It explains, in plain words, what data Brown Sheep Creatives collects and why.',
    sections: [
      { heading: 'What we collect', body: 'Your email address if you join the mailing pack, the details you send through the contact form, and anonymous usage statistics if you accept analytics cookies.' },
      { heading: 'Why we collect it', body: 'To send you game news you asked for, answer your messages, and understand which pages are useful.' },
      { heading: 'Who we share it with', body: 'Only the services that run the site (hosting, email newsletter, analytics). We never sell your data.' },
      { heading: 'Your rights', body: 'You can ask to see, correct or delete your data at any time via the contact page.' },
    ],
  },
  terms: {
    title: 'Terms of use',
    updated: '2026-10-25',
    intro: 'This is placeholder text describing the rules for using this website.',
    sections: [
      { heading: 'Using the site', body: 'Be decent. Do not try to break, scrape or overload the site.' },
      { heading: 'Our content', body: 'Games, art, music and text on this site belong to Brown Sheep Creatives. Press assets may be used for coverage of our games.' },
      { heading: 'Purchases', body: 'Games are sold through third-party stores, whose own terms apply to your purchase.' },
      { heading: 'Changes', body: 'We may update these terms. The date at the top shows the latest version.' },
    ],
  },
  cookies: {
    title: 'Cookie policy',
    updated: '2026-10-25',
    intro: 'This is placeholder text explaining the cookies and similar storage this site uses.',
    sections: [
      { heading: 'Essential', body: 'Remembers your cookie choice and whether you have already seen the intro. Always on.' },
      { heading: 'Analytics (optional)', body: 'Privacy-friendly, cookie-less page statistics, only loaded after you choose “Accept all”.' },
      { heading: 'Changing your mind', body: 'Use “Cookie settings” in the footer at any time.' },
    ],
  },
}
