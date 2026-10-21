/** Full-width strip with a bold statement on the left and a scrawled aside on the right. */
export default function SectionBanner({ title, scrawl }: { title: string; scrawl: string }) {
  return (
    <div className="border-y border-steel bg-ink">
      <div className="container-page flex flex-col gap-1 py-4 md:flex-row md:items-center md:justify-between">
        <p className="text-2xl font-bold uppercase md:text-[32px]">{title}</p>
        <p className="font-scrawl text-2xl text-lime">{scrawl}</p>
      </div>
    </div>
  )
}
