import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import { formatDate } from '../data/news'
import { legalDocs } from '../data/legal'

export default function Legal({ doc }: { doc: keyof typeof legalDocs }) {
  const { title, updated, intro, sections } = legalDocs[doc]

  return (
    <>
      <Seo title={title} description={intro} />
      <section className="bg-ink">
        <div className="container-page flex flex-col gap-10 py-20">
          <div className="flex flex-col items-start gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <ZineTag tone="lime">The fine print</ZineTag>
              <p className="font-scrawl text-xl text-muted">Last updated {formatDate(updated)}</p>
            </div>
            <h1 className="text-5xl leading-[0.95] font-extrabold uppercase sm:text-[72px]">{title}</h1>
            <p className="max-w-[760px] border-l-8 border-orange bg-steel p-5 text-lg leading-normal">{intro}</p>
          </div>
          <div className="flex max-w-[760px] flex-col gap-8">
            {sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-3">
                <h2 className="text-2xl font-bold uppercase">{section.heading}</h2>
                <p className="text-lg leading-[1.7] text-muted">{section.body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
