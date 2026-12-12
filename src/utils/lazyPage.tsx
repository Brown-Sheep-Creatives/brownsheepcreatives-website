import { use, type ComponentType } from 'react'

type PageModule<P> = { default: ComponentType<P> }

export type LazyPage<P> = ComponentType<P> & {
  /** Starts downloading the page's code. Safe to call many times; the download only happens once. */
  preload: () => Promise<PageModule<P>>
}

/**
 * Code splitting: each page's code is a separate file, downloaded the first time someone visits that page.
 *
 * Unlike React.lazy, a page that was already preloaded renders straight away (no loading step). That matters
 * on the first visit: the server sends finished pre-rendered HTML, and main.tsx preloads that page's code
 * before React starts, so React never swaps the real content for an empty loading state.
 */
export function lazyPage<P extends object>(load: () => Promise<PageModule<P>>): LazyPage<P> {
  let loaded: ComponentType<P> | undefined
  let pending: Promise<PageModule<P>> | undefined

  const preload = () =>
    (pending ??= load().then(
      (module) => {
        loaded = module.default
        return module
      },
      (error: unknown) => {
        pending = undefined // e.g. a dropped connection: try the download again next time
        throw error
      },
    ))

  function Page(props: P) {
    // Not downloaded yet: `use` pauses rendering until it is (the nearest <Suspense> decides what shows meanwhile).
    const Component = loaded ?? use(preload()).default
    return <Component {...props} />
  }

  return Object.assign(Page, { preload })
}
