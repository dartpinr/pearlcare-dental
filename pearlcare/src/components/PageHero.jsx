import Reveal from './Reveal'

export default function PageHero({ badge, title, sub }) {
  return (
    <section className="border-b border-ink/5 bg-white">
      <div className="container-px py-16 text-center sm:py-20">
        <Reveal>
          {badge && <p className="label">{badge}</p>}
          <h1 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold leading-tight text-forest sm:text-5xl">
            {title}
          </h1>
          {sub && <p className="mx-auto mt-4 max-w-2xl text-muted sm:text-lg">{sub}</p>}
        </Reveal>
      </div>
    </section>
  )
}
