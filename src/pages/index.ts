import { basePath } from '../config/site'
import { lazyPage } from '../utils/lazyPage'

// Every page is its own download (see utils/lazyPage). The shared parts (header, footer, intro) stay in the main file.
export const Home = lazyPage(() => import('./Home'))
export const Games = lazyPage(() => import('./Games'))
export const GamePage = lazyPage(() => import('./GamePage'))
export const WhatWeDo = lazyPage(() => import('./WhatWeDo'))
export const Nebula = lazyPage(() => import('./Nebula'))
export const News = lazyPage(() => import('./News'))
export const NewsPost = lazyPage(() => import('./NewsPost'))
export const Press = lazyPage(() => import('./Press'))
export const Contact = lazyPage(() => import('./Contact'))
export const Legal = lazyPage(() => import('./Legal'))
export const Manifesto = lazyPage(() => import('./Manifesto'))
export const ThePack = lazyPage(() => import('./ThePack'))
export const Placeholder = lazyPage(() => import('./Placeholder'))

const allPages = [Home, Games, GamePage, WhatWeDo, Nebula, News, NewsPost, Press, Contact, Legal, Manifesto, ThePack]

/**
 * Once the first page is showing, quietly download the other pages too (they're small), so clicking
 * around is instant even on a slow connection. Skipped when the visitor has asked to save data.
 */
export function preloadOtherPages() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  // Also skipped for automated browsers (our pre-render step, test tools): they'd save every page's styles into each page.
  if (connection?.saveData || navigator.webdriver) return

  const preloadAll = () => allPages.forEach((page) => page.preload().catch(() => {}))
  if ('requestIdleCallback' in window) window.requestIdleCallback(preloadAll, { timeout: 4000 })
  else setTimeout(preloadAll, 2000)
}

/**
 * Which page a URL shows. Keep in step with the routes in App.tsx.
 * Used before React starts, to download the first page's code in advance.
 */
export function pageForPath(pathname: string) {
  const path = pathname.startsWith(basePath) ? pathname.slice(basePath.length) : pathname.replace(/^\//, '')
  const [section = '', slug] = path.split('/').filter(Boolean)

  switch (section) {
    case '':
      return Home
    case 'games':
      return slug ? GamePage : Games
    case 'news':
      return slug ? NewsPost : News
    case 'what-we-do':
      return WhatWeDo
    case 'nebula':
      return Nebula
    case 'press':
      return Press
    case 'contact':
      return Contact
    case 'privacy':
    case 'terms':
    case 'cookies':
      return Legal
    case 'manifesto':
      return Manifesto
    case 'the-pack':
      return ThePack
    default:
      return Placeholder
  }
}
