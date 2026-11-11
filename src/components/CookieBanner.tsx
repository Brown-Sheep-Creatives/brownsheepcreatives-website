import { useEffect } from 'react'
import { Link } from 'react-router'
import { initAnalytics } from '../services/analytics'
import { setConsent, useConsent } from '../services/consent'

export default function CookieBanner() {
  const { consent, bannerOpen } = useConsent()

  useEffect(() => {
    if (consent === 'all') initAnalytics()
  }, [consent])

  if (!bannerOpen) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-4 bottom-4 z-[80] mx-auto flex max-w-[720px] flex-col gap-4 border-4 border-black bg-paper p-5 text-black shadow-[10px_10px_0_#000] sm:flex-row sm:items-center sm:gap-6"
    >
      <p className="flex-1 text-sm leading-normal">
        <span className="font-riot text-lg">Cookies?</span> We only use essential storage, plus privacy-friendly analytics
        if you say yes.{' '}
        <Link to="/cookies" className="font-bold underline">
          Details
        </Link>
      </p>
      <div className="flex shrink-0 gap-3">
        <button
          type="button"
          onClick={() => setConsent('essential')}
          className="cursor-pointer border-2 border-black bg-white px-4 py-2.5 text-xs font-bold uppercase hover:bg-sand"
        >
          Essential only
        </button>
        <button
          type="button"
          onClick={() => setConsent('all')}
          className="cursor-pointer border-2 border-black bg-lime px-4 py-2.5 text-xs font-bold uppercase hover:shadow-hard-sm"
        >
          Accept all
        </button>
      </div>
    </div>
  )
}
