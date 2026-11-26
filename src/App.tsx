import { useEffect, useMemo, useRef, useState } from 'react'
import {
  BookmarkSimple, Check, Copy, Globe, Lightbulb, MagnifyingGlass,
  Sparkle, Trash, X,
} from '@phosphor-icons/react'
import { useI18n, type Lang } from './i18n.ts'
import { generateIdeas, type Idea } from './engine.ts'

const INDUSTRIES = ['tech', 'food', 'retail', 'health', 'education', 'services']
const BUDGETS = ['low', 'medium', 'high']
const SKILLS = ['programming', 'design', 'marketing', 'sales', 'teaching', 'writing', 'cooking', 'crafts']
const AUDIENCES = ['students', 'families', 'professionals', 'tourists', 'smallBusiness']
const FAV_KEY = 'ideagen-favorites'
const LANG_KEY = 'ideagen-lang'

type Fav = { id: string; name: string; pitch: string; industry: string; savedAt: number }

function Tagline({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <p ref={ref} className="heading-3 mx-auto max-w-2xl text-center text-[#181818]">
      {text.split(' ').map((w, i) => (
        <span
          key={i}
          className="inline-block transition-opacity duration-500"
          style={{
            transitionTimingFunction: 'cubic-bezier(0.22,1,0.36,1)',
            transitionDelay: `${i * 70}ms`,
            opacity: visible ? 1 : 0.3,
          }}
        >
          {w}&nbsp;
        </span>
      ))}
    </p>
  )
}

export default function App() {
  const { lang, setLang, t } = useI18n(LANG_KEY)
  const [industry, setIndustry] = useState('')
  const [budget, setBudget] = useState('medium')
  const [skills, setSkills] = useState<string[]>([])
  const [location, setLocation] = useState('')
  const [audience, setAudience] = useState('families')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<Idea[]>([])
  const [generated, setGenerated] = useState(false)
  const [favorites, setFavorites] = useState<Fav[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(FAV_KEY) ?? '[]') as Fav[]
    } catch {
      return []
    }
  })
  const [search, setSearch] = useState('')
  const [copiedId, setCopiedId] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favorites)) } catch { /* ignore */ }
  }, [favorites])

  const filteredFavs = useMemo(
    () => favorites.filter((f) => f.name.toLowerCase().includes(search.toLowerCase())),
    [favorites, search],
  )

  const toggleSkill = (s: string) =>
    setSkills((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))

  const handleGenerate = () => {
    if (!industry) { setError(t('industryRequired')); return }
    setError('')
    setLoading(true)
    setGenerated(false)
    window.setTimeout(() => {
      setResults(generateIdeas(industry, budget, `${industry}|${skills.join(',')}|${audience}|${location}`))
      setLoading(false)
      setGenerated(true)
    }, 700)
  }

  const isSaved = (id: string) => favorites.some((f) => f.id === id)

  const toggleFavorite = (idea: Idea) => {
    if (isSaved(idea.id)) {
      setFavorites((prev) => prev.filter((f) => f.id !== idea.id))
    } else {
      setFavorites((prev) => [
        ...prev,
        {
          id: idea.id,
          name: idea.name[lang as Lang],
          pitch: idea.pitch[lang as Lang],
          industry: idea.industry,
          savedAt: Date.now(),
        },
      ])
      setNotice(t('saved'))
      window.setTimeout(() => setNotice(''), 2000)
    }
  }

  const copyIdea = async (idea: Idea) => {
    const text = `${idea.name[lang as Lang]}\n${idea.pitch[lang as Lang]}`
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(idea.id)
      window.setTimeout(() => setCopiedId(''), 2000)
    } catch {
      setNotice(t('copy'))
    }
  }

  const inputCls = 'w-full rounded-xl border border-[#d4d4d4] bg-white px-4 py-3 text-base text-[#181818] outline-none focus:border-[#6D28D9]'
  const labelCls = 'mb-2 block text-sm font-semibold text-[#181818]'

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#181818]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold">
        {t('skipToContent') ?? 'Skip to content'}
      </a>
      <header className="sticky top-4 z-20 mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-[#e5e5e5] bg-white/90 px-4 py-3 shadow-sm backdrop-blur sm:px-6">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6D28D9] text-white">
            <Lightbulb size={20} weight="fill" />
          </span>
          <span className="text-xl font-semibold">{t('appName')}</span>
        </div>
        <div className="flex items-center gap-2" role="group" aria-label={t('language')}>
          <Globe size={18} className="text-[#666666]" />
          <button type="button" onClick={() => setLang('en')} className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-300 ${lang === 'en' ? 'bg-[#6D28D9] text-white' : 'bg-[#f5f5f5] text-[#181818]'}`}>
            {t('english')}
          </button>
          <button type="button" onClick={() => setLang('ar')} className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-300 ${lang === 'ar' ? 'bg-[#6D28D9] text-white' : 'bg-[#f5f5f5] text-[#181818]'}`}>
            {t('arabic')}
          </button>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="py-16 text-center sm:py-24">
          <p className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-[#EDE9FE] px-4 py-2 text-xs font-semibold text-[#6D28D9]">
            <Sparkle size={14} weight="fill" /> {t('demoNote')}
          </p>
          <h1 className="hero-gradient heading-1 mx-auto max-w-2xl">{t('heroTitle')}</h1>
          <p className="body-3 mx-auto mt-4 max-w-2xl text-[#525252]">{t('heroSub')}</p>
        </section>

        <section className="pb-16">
          <Tagline text={t('tagline')} />
        </section>

        <section className="grid gap-6 pb-16 lg:grid-cols-5" aria-label={t('yourInputs')}>
          <form
            className="rounded-2xl border border-[#e5e5e5] bg-white p-6 lg:col-span-2"
            onSubmit={(e) => { e.preventDefault(); handleGenerate() }}
          >
            <h2 className="heading-6 mb-6">{t('yourInputs')}</h2>
            <div className="mb-4">
              <label htmlFor="industry" className={labelCls}>{t('industry')}</label>
              <select id="industry" value={industry} onChange={(e) => setIndustry(e.target.value)} className={inputCls}>
                <option value="">{t('selectIndustry')}</option>
                {INDUSTRIES.map((i) => (
                  <option key={i} value={i}>{t(`industry${i[0].toUpperCase()}${i.slice(1)}`)}</option>
                ))}
              </select>
              {error && <p className="mt-2 text-sm font-medium text-[#B91C1C]" role="alert">{error}</p>}
            </div>
            <div className="mb-4">
              <label htmlFor="budget" className={labelCls}>{t('budget')}</label>
              <select id="budget" value={budget} onChange={(e) => setBudget(e.target.value)} className={inputCls}>
                {BUDGETS.map((b) => (
                  <option key={b} value={b}>{t(`budget${b[0].toUpperCase()}${b.slice(1)}`)}</option>
                ))}
              </select>
            </div>
            <fieldset className="mb-4">
              <legend className={labelCls}>{t('skills')}</legend>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={skills.includes(s)}
                    onClick={() => toggleSkill(s)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300 ${skills.includes(s) ? 'border-[#6D28D9] bg-[#6D28D9] text-white' : 'border-[#d4d4d4] bg-white text-[#181818]'}`}
                  >
                    {t(`skill${s[0].toUpperCase()}${s.slice(1)}`)}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="mb-4">
              <label htmlFor="location" className={labelCls}>{t('location')}</label>
              <input id="location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder={t('locationPlaceholder')} className={inputCls} />
            </div>
            <div className="mb-6">
              <label htmlFor="audience" className={labelCls}>{t('audience')}</label>
              <select id="audience" value={audience} onChange={(e) => setAudience(e.target.value)} className={inputCls}>
                {AUDIENCES.map((a) => (
                  <option key={a} value={a}>{t(`audience${a[0].toUpperCase()}${a.slice(1)}`)}</option>
                ))}
              </select>
            </div>
            <button type="submit" disabled={loading} className="button-md w-full rounded-xl bg-[#6D28D9] px-3 py-2 text-white transition-colors duration-300 hover:bg-[#5B21B6] disabled:opacity-60">
              {loading ? t('generating') : t('generate')}
            </button>
          </form>

          <div className="lg:col-span-3">
            <h2 className="heading-5 mb-4">{t('resultsTitle')}</h2>
            {loading && (
              <div className="space-y-4" aria-live="polite">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="skeleton rounded-2xl border border-[#e5e5e5] bg-white p-6">
                    <div className="mb-3 h-6 w-2/3 rounded bg-[#e5e5e5]" />
                    <div className="mb-2 h-4 w-full rounded bg-[#e5e5e5]" />
                    <div className="h-4 w-1/2 rounded bg-[#e5e5e5]" />
                  </div>
                ))}
              </div>
            )}
            {!loading && !generated && (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#d4d4d4] bg-white p-12 text-center">
                <Lightbulb size={40} className="mb-4 text-[#6D28D9]" />
                <p className="body-3 text-[#525252]">{t('resultsEmpty')}</p>
              </div>
            )}
            {!loading && generated && (
              <div className="space-y-4">
                {results.map((idea) => {
                  const matched = idea.skills.find((s) => skills.includes(s))
                  return (
                    <article key={idea.id} className="rise-in rounded-2xl border border-[#e5e5e5] bg-white p-6">
                      <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                        <h3 className="title-1">{idea.name[lang as Lang]}</h3>
                        <span className="rounded-full bg-[#EDE9FE] px-3 py-1 text-xs font-semibold text-[#6D28D9]">
                          {t('difficulty')}: {t(`difficulty${idea.difficulty[0].toUpperCase()}${idea.difficulty.slice(1)}`)}
                        </span>
                      </div>
                      <p className="body-3 mb-4 text-[#525252]">{idea.pitch[lang as Lang]}</p>
                      {matched && (
                        <p className="mb-4 flex items-center gap-2 text-sm font-medium text-[#6D28D9]">
                          <Check size={16} weight="bold" /> {t('matchesSkill')}: {t(`skill${matched[0].toUpperCase()}${matched.slice(1)}`)}
                        </p>
                      )}
                      <p className="mb-2 text-sm font-semibold">{t('firstSteps')}</p>
                      <ol className="mb-4 list-decimal space-y-1 ps-6 text-sm text-[#525252]">
                        {idea.steps[lang as Lang].map((s, i) => <li key={i}>{s}</li>)}
                      </ol>
                      <div className="flex flex-wrap gap-2">
                        <button type="button" onClick={() => toggleFavorite(idea)} className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors duration-300 ${isSaved(idea.id) ? 'bg-[#EDE9FE] text-[#6D28D9]' : 'bg-[#f5f5f5] text-[#181818]'}`}>
                          <BookmarkSimple size={16} weight={isSaved(idea.id) ? 'fill' : 'regular'} />
                          {isSaved(idea.id) ? t('saved') : t('saveFavorite')}
                        </button>
                        <button type="button" onClick={() => copyIdea(idea)} className="flex items-center gap-2 rounded-xl bg-[#f5f5f5] px-3 py-2 text-sm font-semibold transition-colors duration-300">
                          <Copy size={16} /> {copiedId === idea.id ? t('copied') : t('copy')}
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </div>
        </section>

        <section className="pb-16" aria-label={t('favoritesTitle')}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <h2 className="heading-5">{t('favoritesTitle')} ({favorites.length})</h2>
            {favorites.length > 0 && (
              <button type="button" onClick={() => setFavorites([])} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-[#B91C1C] transition-colors duration-300">
                <Trash size={16} /> {t('clearAll')}
              </button>
            )}
          </div>
          <div className="relative mb-4 max-w-md">
            <MagnifyingGlass size={18} className="absolute start-4 top-1/2 -translate-y-1/2 text-[#666666]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('searchPlaceholder')}
              aria-label={t('searchFavorites')}
              className="w-full rounded-xl border border-[#d4d4d4] bg-white py-3 pe-4 ps-12 text-base outline-none focus:border-[#6D28D9]"
            />
          </div>
          {filteredFavs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#d4d4d4] bg-white p-8 text-center">
              <p className="body-3 text-[#525252]">{t('favoritesEmpty')}</p>
            </div>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {filteredFavs.map((f) => (
                <li key={f.id} className="rounded-2xl border border-[#e5e5e5] bg-white p-6">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <h3 className="title-3">{f.name}</h3>
                    <button type="button" aria-label={t('removeFavorite')} onClick={() => setFavorites((prev) => prev.filter((x) => x.id !== f.id))} className="rounded-lg p-2 text-[#666666] transition-colors duration-300 hover:bg-[#f5f5f5]">
                      <X size={16} />
                    </button>
                  </div>
                  <p className="body-6 text-[#525252]">{f.pitch}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="pb-16" aria-label={t('howTitle')}>
          <h2 className="heading-5 mb-6 text-center">{t('howTitle')}</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="rounded-2xl border border-[#e5e5e5] bg-white p-6">
                <span className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#6D28D9] text-sm font-semibold text-white">{n}</span>
                <h3 className="title-2 mb-2">{t(`howStep${n}Title`)}</h3>
                <p className="body-6 text-[#525252]">{t(`howStep${n}Body`)}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e5e5e5] bg-white py-8">
        <p className="caption-5 mx-auto max-w-6xl px-4 text-center text-[#666666] sm:px-6">{t('footerNote')}</p>
      </footer>
      {notice && (
        <p className="fixed bottom-4 left-1/2 -translate-x-1/2 rounded-xl bg-[#181818] px-4 py-2 text-sm font-semibold text-white shadow-lg" role="status">
          {notice}
        </p>
      )}
    </div>
  )
}
