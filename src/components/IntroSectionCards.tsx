interface IntroSectionCardProps {
  body: string
  heading: string
  url: string
}

function IntroSectionCard({
  body,
  heading,
  url,
}: IntroSectionCardProps) {
  return (
    <a
      href={url}
      className="rounded-lg p-4 hover:bg-slate-100 dark:hover:bg-neutral-800"
    >
      <h2 className="mb-1 text-2xl font-bold text-sky-700 dark:text-sky-400">{heading}</h2>
      <p className="text-slate-700 dark:text-slate-300">{body}</p>
    </a>
  )
}

export function IntroSectionCards() {
  return (
    <div className="-mx-4 my-12 grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2">
      <IntroSectionCard
        body="Notes on JavaScript, React, and TypeScript"
        heading="Blog"
        url="/blog"
      />
      <IntroSectionCard
        body="Apps and experiments I’ve built"
        heading="Projects"
        url="/projects"
      />
      <IntroSectionCard
        body="The tools I use to build this site"
        heading="Uses"
        url="/uses"
      />
      <IntroSectionCard
        body="Articles, videos, newsletters, and games"
        heading="Things I Like"
        url="/things-i-like"
      />
      <IntroSectionCard
        body="Send a question or suggest a project"
        heading="Get In Touch"
        url="/contact"
      />
    </div>
  )
}
