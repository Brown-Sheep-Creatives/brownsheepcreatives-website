import Button from '../components/Button'
import ZineTag from '../components/ZineTag'

/** Temporary page for routes whose Figma frames haven't been implemented yet (and for 404s). */
export default function Placeholder({ title, tag = 'Under construction' }: { title: string; tag?: string }) {
  return (
    <section className="bg-ink">
      <div className="container-page flex min-h-[60vh] flex-col items-start justify-center gap-8 py-24">
        <div className="flex flex-wrap items-center gap-3">
          <ZineTag>{tag}</ZineTag>
          <p className="font-scrawl text-2xl text-pink">Spray still drying.</p>
        </div>
        <h1 className="text-5xl leading-[0.95] font-extrabold uppercase sm:text-[72px]">{title}</h1>
        <Button to="/" variant="outline">
          Back to base
        </Button>
      </div>
    </section>
  )
}
