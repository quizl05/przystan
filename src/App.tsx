import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AMENITIES, FACTS, HERO, LONG_STAY, NAV, PHONE, ROOMS, STATEMENT } from './content'
import { ScrollTrigger, gsap, getLenis, initLenis, destroyLenis, prefersReducedMotion } from './lib/motion'

const go = (hash: string) => {
  const el = document.querySelector(hash) as HTMLElement | null
  if (!el) return
  const lenis = getLenis()
  if (lenis) lenis.scrollTo(el, { offset: -72, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

/* ───────────────────────── Banner + Nav ───────────────────────── */

function ConceptBanner() {
  const b = <span className="font-medium text-copper-light">morphhr</span>
  return (
    <div className="fixed inset-x-0 top-0 z-50 flex h-8 items-center justify-center bg-ink px-4 text-center text-[11px] text-sand-light/85 sm:text-xs">
      <p className="hidden sm:block">Koncepcja przygotowana przez {b} — to nie jest oficjalna strona Przystań Noclegi.</p>
      <p className="sm:hidden">Koncepcja {b} · nie jest to oficjalna strona</p>
    </div>
  )
}

function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight - 120)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const light = !solid && !open
  const tone = light ? 'text-sand-light' : 'text-ink'
  return (
    <>
      <header
        className={`fixed inset-x-0 top-8 z-40 transition-colors duration-700 ease-soft ${
          solid && !open ? 'border-b border-sand-line bg-sand/90 backdrop-blur-md' : ''
        }`}
      >
        <div className="wrap grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-20">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu"
            className={`flex h-11 items-center gap-3 justify-self-start text-[12px] font-semibold uppercase tracking-[0.2em] ${tone}`}
          >
            <span className="relative block h-3 w-6">
              <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-500 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-500 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
            <span className="hidden sm:inline">{open ? 'Zamknij' : 'Menu'}</span>
          </button>
          <a href="#top" onClick={(e) => (e.preventDefault(), setOpen(false), go('#top'))} className={`text-center leading-none ${tone}`}>
            <span className="block font-display text-[22px] md:text-[26px]">Przystań</span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.35em] opacity-80">Noclegi</span>
          </a>
          <a href={PHONE.tel} className={`justify-self-end ${light ? 'pill-light' : 'pill-ink'} !px-4 md:!px-6`}>
            <span className="hidden md:inline">{PHONE.display}</span>
            <span className="md:hidden">Zadzwoń</span>
          </a>
        </div>
      </header>
      {open && (
        <nav id="menu" className="fixed inset-0 z-30 flex flex-col justify-center bg-sand pt-24" aria-label="Menu">
          <ul className="wrap space-y-2">
            {NAV.map((l, i) => (
              <li key={l.href} className="border-b border-sand-line">
                <a
                  href={l.href}
                  onClick={(e) => (e.preventDefault(), setOpen(false), setTimeout(() => go(l.href), 50))}
                  className="flex items-baseline gap-6 py-5 text-ink"
                >
                  <span className="text-xs text-copper">0{i + 1}</span>
                  <span className="display text-[44px] md:text-[72px]">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return
      gsap.fromTo('[data-hero-img]', { scale: 1.12 }, { scale: 1, duration: 2.6, ease: 'power3.out' })
      gsap.fromTo(
        '[data-l]',
        { autoAlpha: 0, yPercent: 30, filter: 'blur(14px)' },
        { autoAlpha: 1, yPercent: 0, filter: 'blur(0px)', duration: 1.3, ease: 'power3.out', stagger: 0.09, delay: 0.4 },
      )
      gsap.from('[data-fade]', { autoAlpha: 0, y: 14, duration: 1.2, ease: 'power3.out', stagger: 0.15, delay: 1.3 })
      gsap.to('[data-hero-img]', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="top" className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink text-sand-light">
      <img data-hero-img src={HERO.image} alt="Pokój w Przystani" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/10 to-ink/55" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(23,53,58,0.35),transparent_70%)]" />
      <div className="relative flex h-full flex-col items-center justify-center px-4 text-center">
        <p data-fade className="mb-5 text-[12px] font-semibold uppercase tracking-[0.3em] text-sand-light md:text-[13px]">
          {HERO.eyebrow}
        </p>
        <h1 className="display whitespace-nowrap text-[17vw] text-sand-light drop-shadow-[0_6px_40px_rgba(0,0,0,0.25)] md:text-[13.5vw]" aria-label="Przystań">
          {HERO.word.split('').map((ch, i) => (
            <span key={i} data-l aria-hidden="true" className="inline-block">
              {ch}
            </span>
          ))}
        </h1>
      </div>
      <div className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-3">
        <button data-fade type="button" onClick={() => go('#rezerwacja')} className="pill-light shadow-lg">
          <span className="h-1.5 w-1.5 rounded-full bg-copper" />
          {HERO.cta}
        </button>
        <p data-fade className="text-xs text-sand-light/85">
          {HERO.from}
        </p>
      </div>
    </section>
  )
}

/* ───────────────────────── Statement ───────────────────────── */

function Statement() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('[data-w]')
      if (prefersReducedMotion()) return void gsap.set(words, { opacity: 1, scale: 1 })
      gsap.fromTo(
        words,
        { opacity: 0.12 },
        { opacity: 1, stagger: 0.25, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 60%', scrub: true } },
      )
      gsap.fromTo(
        '[data-orb]',
        { scale: 0, rotate: -40 },
        { scale: 1, rotate: 0, stagger: 0.3, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'center 55%', scrub: true } },
      )
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="o-nas" className="py-28 md:py-40">
      <div className="wrap text-center">
        <p className="eyebrow mb-8">Noclegi w Stalowej Woli</p>
        <h2 className="display mx-auto max-w-[17ch] text-[11vw] leading-[1.02] md:text-[7vw] lg:text-[92px]">
          {STATEMENT.map((line, li) => (
            <span key={li} className="block">
              {line.map((w, wi) =>
                typeof w === 'string' ? (
                  <span key={wi} data-w className="inline-block px-[0.12em]">
                    {w}
                  </span>
                ) : (
                  <span key={wi} data-w className="inline-block px-[0.08em] align-[-0.08em]">
                    <img data-orb src={w.img} alt={w.alt} className="inline-block h-[0.82em] w-[0.82em] rounded-full object-cover" />
                  </span>
                ),
              )}
            </span>
          ))}
        </h2>
        <span className="mx-auto mt-12 grid h-12 w-12 place-items-center rounded-full border border-copper/60 text-copper" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 18h18M5 18V9l7-5 7 5v9M10 18v-5h4v5" />
          </svg>
        </span>
      </div>
    </section>
  )
}

/* ───────────────────────── Facts ───────────────────────── */

function Facts() {
  return (
    <section className="pb-28 md:pb-36">
      <div className="wrap">
        <div className="mb-14 h-px bg-sand-line" />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr_0.9fr] lg:gap-14">
          <div data-rv>
            <p className="eyebrow mb-6">{FACTS.eyebrow}</p>
            <h2 className="display text-[56px] md:text-[76px]">
              {FACTS.title.map((t) => (
                <span key={t} className="block">
                  {t}
                </span>
              ))}
            </h2>
          </div>
          <div data-rv>
            <p className="text-[15px] leading-[1.75] text-ink-soft">{FACTS.text}</p>
            <dl className="mt-8 border-t border-sand-line">
              {FACTS.rows.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 border-b border-sand-line py-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">{k}</dt>
                  <dd className="text-right text-[12px] font-semibold uppercase tracking-[0.12em] text-copper">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-rv className="overflow-hidden rounded-xl">
            <img src={FACTS.image} alt="Pokój jednoosobowy z szafą" className="h-full max-h-[520px] w-full object-cover" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Rooms / prices ───────────────────────── */

function Rooms({ onPick }: { onPick: (id: string) => void }) {
  const preview = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<string | null>(null)
  const qx = useRef<((v: number) => void) | null>(null)
  const qy = useRef<((v: number) => void) | null>(null)
  useEffect(() => {
    if (!preview.current) return
    qx.current = gsap.quickTo(preview.current, 'x', { duration: 0.6, ease: 'power3' })
    qy.current = gsap.quickTo(preview.current, 'y', { duration: 0.6, ease: 'power3' })
  }, [])
  const room = ROOMS.find((r) => r.id === hover)
  return (
    <section id="pokoje" className="bg-sand-light py-28 md:py-36" onMouseMove={(e) => (qx.current?.(e.clientX + 24), qy.current?.(e.clientY - 120))}>
      <div className="wrap">
        <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
          <div data-rv>
            <p className="eyebrow mb-6">Pokoje i ceny</p>
            <h2 className="display text-[52px] md:text-[76px]">Wybierz pokój</h2>
          </div>
          <p data-rv className="max-w-[42ch] text-ink-soft md:justify-self-end">
            Pokoje 2, 3 i 4-osobowe oraz apartament. W każdym prywatna łazienka, klimatyzacja i Wi-Fi. Ceny za dobę.
          </p>
        </div>
        <ul className="border-t border-ink/15">
          {ROOMS.map((r, i) => (
            <li key={r.id} data-rv>
              <button
                type="button"
                onMouseEnter={() => setHover(r.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(r.id)}
                onBlur={() => setHover(null)}
                onClick={() => onPick(r.id)}
                className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-ink/15 py-6 text-left transition-colors duration-500 hover:bg-sand md:grid-cols-[60px_1.4fr_1fr_auto] md:gap-6 md:px-4 md:py-8"
              >
                <img src={r.image} alt="" loading="lazy" className="h-16 w-16 rounded-full object-cover md:hidden" />
                <span className="hidden text-xs text-copper md:block">0{i + 1}</span>
                <span>
                  <span className="block font-display text-[24px] leading-tight md:text-[36px]">{r.name}</span>
                  <span className="mt-1 block text-[13px] text-ink-muted md:hidden">
                    {r.guests} os. · {r.note}
                  </span>
                </span>
                <span className="hidden text-[13px] uppercase tracking-[0.14em] text-ink-soft md:block">
                  {r.guests} os. · {r.note}
                </span>
                <span className="text-right">
                  <span className="block font-display text-[26px] md:text-[40px]">{r.price} zł</span>
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-ink-muted">za dobę</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-muted">Kliknij pokój, aby od razu przejść do rezerwacji.</p>
      </div>
      <div
        ref={preview}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-20 hidden h-[220px] w-[320px] overflow-hidden rounded-xl shadow-2xl transition-[opacity,transform] duration-500 ease-soft lg:block ${
          room ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {ROOMS.map((r) => (
          <img key={r.id} src={r.image} alt="" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${r.id === hover ? 'opacity-100' : 'opacity-0'}`} />
        ))}
      </div>
    </section>
  )
}

/* ───────────────────────── Long stay ───────────────────────── */

function LongStay() {
  return (
    <section className="bg-ink py-24 text-sand-light md:py-32">
      <div className="wrap grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div data-rv>
          <p className="eyebrow mb-6 !text-copper-light">{LONG_STAY.eyebrow}</p>
          <h2 className="display text-[44px] md:text-[68px]">{LONG_STAY.title}</h2>
        </div>
        <div data-rv>
          <p className="mb-8 text-sand-light/80">{LONG_STAY.text}</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href={PHONE.tel} className="pill-light">
              Zadzwoń
            </a>
            <span className="font-display text-xl">{PHONE.display}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Amenities ───────────────────────── */

function Amenities() {
  return (
    <section id="udogodnienia" className="py-28 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div data-rv className="overflow-hidden rounded-xl">
          <img src="img/kuchnia2.jpg" alt="Wspólna kuchnia" loading="lazy" className="h-full max-h-[560px] w-full object-cover" />
        </div>
        <div className="self-center">
          <p data-rv className="eyebrow mb-6">
            Udogodnienia
          </p>
          <h2 data-rv className="display mb-8 text-[48px] md:text-[68px]">
            W każdym pokoju
          </h2>
          <ul data-rv className="grid grid-cols-2 border-t border-sand-line">
            {AMENITIES.map((a) => (
              <li key={a} className="border-b border-sand-line py-3 pr-3 text-[12px] font-semibold uppercase tracking-[0.14em]">
                {a}
              </li>
            ))}
          </ul>
          <p data-rv className="mt-8 text-ink-soft">
            Do tego dwie w pełni wyposażone kuchnie z lodówką, płytą indukcyjną i zmywarką — dla pokoi bez aneksu kuchennego.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Booking ───────────────────────── */

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const parse = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}
const pl = (d: string) => parse(d).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' })

function Booking({ roomId, setRoomId }: { roomId: string; setRoomId: (id: string) => void }) {
  const today = new Date()
  const [from, setFrom] = useState(ymd(today))
  const [to, setTo] = useState(ymd(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)))
  const room = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0]
  const [guests, setGuests] = useState(2)
  const nights = useMemo(() => Math.max(0, Math.round((parse(to).getTime() - parse(from).getTime()) / 86400000)), [from, to])
  const total = nights * room.price
  const tooMany = guests > room.guests
  const msg = `Dzień dobry, pytam o ${room.name.toLowerCase()} (${room.note.toLowerCase()}) od ${pl(from)} do ${pl(to)}, ${guests} os. Czy jest wolny?`
  const field = 'mt-2 h-12 w-full rounded-lg border border-ink/20 bg-sand-light px-3 text-[16px] text-ink'
  return (
    <section id="rezerwacja" className="bg-sand-light py-28 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div data-rv>
          <p className="eyebrow mb-6">Rezerwacja</p>
          <h2 className="display text-[52px] md:text-[76px]">Sprawdź termin</h2>
          <p className="mt-6 max-w-[40ch] text-ink-soft">
            Wybierz pokój i daty — policzymy cenę, a zapytanie wyślesz SMS-em albo zadzwonisz. Doba hotelowa trwa od 15:00 do 11:00.
          </p>
          <img src={room.image} alt={room.name} className="mt-10 hidden aspect-[3/2] w-full rounded-xl object-cover lg:block" />
        </div>
        <form data-rv className="rounded-2xl border border-sand-line bg-sand p-6 md:p-10" onSubmit={(e) => e.preventDefault()}>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.18em]">
            Pokój
            <select id="room" className={field} value={room.id} onChange={(e) => setRoomId(e.target.value)}>
              {ROOMS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} — {r.note} ({r.price} zł)
                </option>
              ))}
            </select>
          </label>
          <div className="mt-5 grid grid-cols-2 gap-4">
            <label className="block text-[11px] font-semibold uppercase tracking-[0.18em]">
              Przyjazd
              <input id="from" type="date" className={field} value={from} min={ymd(today)} onChange={(e) => (setFrom(e.target.value), e.target.value >= to && setTo(ymd(new Date(parse(e.target.value).getTime() + 86400000))))} />
            </label>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.18em]">
              Wyjazd
              <input id="to" type="date" className={field} value={to} min={from} onChange={(e) => setTo(e.target.value)} />
            </label>
          </div>
          <label className="mt-5 block text-[11px] font-semibold uppercase tracking-[0.18em]">
            Liczba osób
            <select id="guests" className={field} value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
              {[1, 2, 3, 4].map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>
          {tooMany && <p className="mt-3 text-sm text-copper">Ten pokój mieści do {room.guests} osób — wybierz większy.</p>}
          <div className="mt-8 flex items-end justify-between border-t border-ink/15 pt-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                {nights} {nights === 1 ? 'doba' : nights < 5 ? 'doby' : 'dób'} × {room.price} zł
              </p>
              {nights >= 7 && <p className="mt-1 text-sm text-copper">Przy takim pobycie zapytaj o rabat.</p>}
            </div>
            <p className="font-display text-[40px] leading-none">{total} zł</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`${PHONE.sms}?body=${encodeURIComponent(msg)}`} className={`pill-ink ${tooMany || nights === 0 ? 'pointer-events-none opacity-40' : ''}`}>
              Wyślij zapytanie SMS
            </a>
            <a href={PHONE.tel} className="pill-line">
              Zadzwoń · {PHONE.display}
            </a>
          </div>
        </form>
      </div>
    </section>
  )
}

/* ───────────────────────── Footer ───────────────────────── */

function Footer() {
  return (
    <footer className="bg-ink py-14 text-sand-light/80">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-3xl text-sand-light">Przystań</p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.35em]">Noclegi · Stalowa Wola</p>
        </div>
        <p className="text-sm">
          {PHONE.display} · Wi-Fi i parking bezpłatnie · Zameldowanie od 15:00
        </p>
      </div>
    </footer>
  )
}

/* ───────────────────────── App ───────────────────────── */

export default function App() {
  const [roomId, setRoomId] = useState(ROOMS[1].id)
  useEffect(() => {
    initLenis()
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return
      ScrollTrigger.batch('[data-rv]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.1 }),
      })
    })
    return () => (ctx.revert(), destroyLenis())
  }, [])
  const pick = (id: string) => {
    setRoomId(id)
    go('#rezerwacja')
  }
  return (
    <>
      <ConceptBanner />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Facts />
        <Rooms onPick={pick} />
        <LongStay />
        <Amenities />
        <Booking roomId={roomId} setRoomId={setRoomId} />
      </main>
      <Footer />
    </>
  )
}
