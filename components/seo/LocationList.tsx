import type { City } from '@/lib/seo'
import { Reveal } from '@/components/shared/Reveal'

interface LocationListProps {
  city: City
  heading: string
  /** Show only places suited to this kind of session. */
  goodFor?: string
}

/** Public places in a city that work well for photographs. */
export function LocationList({ city, heading, goodFor }: LocationListProps) {
  const matching = goodFor ? city.locations.filter((l) => l.goodFor.includes(goodFor)) : city.locations
  const places = matching.length >= 3 ? matching : city.locations
  return (
    <section className="bg-paper-deep">
      <div className="shell py-20 md:py-28">
        <Reveal>
          <p className="eyebrow text-accent">Locations</p>
          <h2 className="display mt-6 max-w-3xl text-[clamp(2rem,4.2vw,3.75rem)]">{heading}</h2>
          <p className="prose-body mt-5 max-w-2xl text-ink/60">
            Suggestions to start from, not a list of rules. Some parks and venues ask for a photography permit, so
            check before you book.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-x-12 md:grid-cols-2">
          {places.map((place) => (
            <li key={place.name} className="border-t border-ink/15 py-6">
              <p className="eyebrow text-ink/45">{place.type}</p>
              <h3 className="mt-2 font-display text-2xl font-light">{place.name}</h3>
              <p className="prose-body mt-2 text-ink/65">{place.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
