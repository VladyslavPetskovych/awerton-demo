import { useState } from 'react'
import Request from '../components/sections/Request'
import { caseTypes, hd, properties, propertyHref, propertyText } from '../content/portfolio'
import { useDocumentTitle, useI18n } from '../i18n'

/*
 * Cases page (/cases) — built to the "Awerton design (5)" PDF (page 9, 1440px frame):
 * breadcrumb, title with the intro on the right, type filters, then every case as a
 * two-column card grid (one column on phones). Each card opens /portfolio/<slug>.
 * The page has a light top, so App renders the header in its dark-on-light variant here.
 */

const container = 'mx-auto w-full max-w-[1440px] px-[25px] md:px-10 xl:px-[60px]'
const eyebrow = 'font-sans text-base leading-none font-light uppercase lg:text-lg'
const body = 'font-sans text-base leading-[22px] font-light'

/** "Under management since 2023" while AWERTON still runs it, otherwise "2019–2025". */
export function casePeriod(property, t) {
  return property.to ? `${property.from}–${property.to}` : `${t.cases.since} ${property.from}`
}

function CaseCard({ property }) {
  const { t, lang, href } = useI18n()
  const text = propertyText(lang, property.slug)

  return (
    <li>
      <a href={href(propertyHref(property.slug))} className="group block">
        <div className="relative aspect-[644/361] overflow-hidden rounded-md bg-parchment">
          <img
            {...hd(property.cover)}
            sizes="(min-width: 768px) 46vw, 100vw"
            alt={text.card.alt}
            loading="lazy"
            style={property.coverPosition ? { objectPosition: property.coverPosition } : undefined}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
          />
          <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
          <span className="absolute top-4 left-4 rounded-full bg-ink/35 px-2 py-[7px] font-sans text-sm leading-none font-light text-white backdrop-blur-sm">
            {t.property.city}
          </span>
          {/* Hover cue: the card opens the case page. */}
          <span className="absolute right-4 bottom-4 translate-y-2 rounded-full bg-ivory px-3.5 py-2.5 font-serif text-sm leading-none font-medium text-charcoal uppercase opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            {t.cases.open} →
          </span>
        </div>
        <h2 className="mt-5 font-serif text-xl leading-[26px] font-medium uppercase transition-colors group-hover:text-stone lg:mt-[26px]">
          {property.name}
        </h2>
        <p className={`${body} mt-2 text-charcoal/85`}>{text.card.text}</p>
        <p className="mt-3 font-sans text-sm leading-none font-light text-charcoal/50 lg:mt-[22px]">
          {casePeriod(property, t)}
        </p>
      </a>
    </li>
  )
}

export default function CasesPage() {
  const { t, href } = useI18n()
  const copy = t.cases
  const [filter, setFilter] = useState('all')
  useDocumentTitle(t.meta.cases)

  const visible = filter === 'all' ? properties : properties.filter((p) => p.types.includes(filter))

  return (
    <>
      <section id="top" className="bg-cream pt-[100px] pb-[56px] text-charcoal md:pt-[150px] lg:pt-[136px] lg:pb-[64px]">
        <div className={container}>
          <nav aria-label={copy.breadcrumb} className="font-sans text-sm leading-none font-light text-charcoal/70">
            <a href={href('/')} className="transition-colors hover:text-stone">
              {copy.home}
            </a>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page">{copy.breadcrumb}</span>
          </nav>

          <div className="mt-10 flex flex-col gap-5 lg:mt-[58px] lg:flex-row lg:items-start lg:justify-between lg:gap-10">
            <div>
              <p className={`${eyebrow} text-charcoal/85`}>{copy.eyebrow}</p>
              <h1 className="mt-[7px] font-serif text-[36px] leading-[45px] font-normal uppercase lg:mt-[10px] lg:text-[40px] lg:leading-[44px]">
                {copy.title}
              </h1>
            </div>
            <p className={`${body} max-w-[690px] text-charcoal/85 lg:mt-1 lg:text-right`}>{copy.text}</p>
          </div>

          <div role="group" aria-label={copy.filterLabel} className="mt-7 flex flex-wrap gap-1.5 lg:mt-[29px]">
            {caseTypes.map((type) => {
              const active = type === filter
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFilter(type)}
                  aria-pressed={active}
                  className={`h-11 rounded-full border px-[13px] font-sans text-sm leading-none font-normal transition-colors ${
                    active
                      ? 'border-[#1a1717] bg-[#1a1717] text-white'
                      : 'border-[#cacaca] text-charcoal/85 hover:border-charcoal/60'
                  }`}
                >
                  {copy.types[type]}
                </button>
              )
            })}
          </div>

          {visible.length ? (
            <ul className="mt-4 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:gap-y-[38px]">
              {visible.map((p) => (
                <CaseCard key={p.slug} property={p} />
              ))}
            </ul>
          ) : (
            <p className={`${body} mt-10 text-charcoal/60`}>{copy.empty}</p>
          )}
        </div>
      </section>
      <Request />
    </>
  )
}
