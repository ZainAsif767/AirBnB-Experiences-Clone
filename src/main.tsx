import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, Heart } from 'lucide-react'
import { Postcards } from './Postcards'
import { Listing, Details } from './Listing'
import { filters, parseSaved, select, storageKey, toggle, type Filter } from './collection'
import { intro, type Experience } from './content'

function App() {
  const [filter, setFilter] = useState<Filter>('All')
  const [selected, open] = useState<Experience | null>(null)
  const [warning, setWarning] = useState('')
  const [saved, setSaved] = useState<number[]>(() => {
    try {
      return parseSaved(localStorage.getItem(storageKey))
    } catch {
      return []
    }
  })
  const visible = select(filter, saved)

  function changeSaved(id: number) {
    const next = toggle(saved, id)
    setSaved(next)
    if (filter === 'Saved' && !selected) showCollection('Saved')
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setWarning('')
    } catch {
      setWarning('Local storage unavailable. Changes will last until you reload.')
    }
  }

  function showCollection(nextFilter: Filter) {
    setFilter(nextFilter)
    document.getElementById('experiences')?.focus({ preventScroll: true })
  }

  return (
    <>
      <a className="skip" href="#experiences">Skip to experiences</a>
      <header>
        <a className="wordmark" href="/"><img src="/fieldtrip.svg" width="44" height="48" alt=""/>Fieldtrip</a>
        <a className="saved" href="#experiences" onClick={() => showCollection('Saved')}>
          <Heart size={20} fill={saved.length ? 'currentColor' : 'none'}/> Saved <span>{saved.length}</span>
        </a>
      </header>
      <main>
        <section className="hero" aria-labelledby="title">
          <div>
            <p className="eyebrow">{intro.eyebrow}</p>
            <h1 id="title">Pick your<br/>next <em>story.</em></h1>
            <p className="intro">{intro.description}</p>
            <a className="primary" href="#experiences" onClick={() => showCollection('All')}>{intro.cta} <ArrowDown size={19}/></a>
          </div>
          <Postcards open={open}/>
        </section>
        <section id="experiences" tabIndex={-1}>
          <div className="toolbar">
            <h2>{filter === 'All' ? 'All' : filter === 'In person' ? 'In-person' : filter} experiences</h2>
            <div role="group" aria-label="Filter experiences">
              {filters.map(name => (
                <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
              ))}
            </div>
          </div>
          <p role="status">{warning}</p>
          <div className="list">
            {visible.map(item => (
              <Listing key={item.id} item={item} open={() => open(item)}
                saved={saved.includes(item.id)} save={() => changeSaved(item.id)}/>
            ))}
          </div>
          {!visible.length && (
            <div className="empty">
              <Heart size={30}/>
              <h3>No saved experiences yet</h3>
              <p>Tap the heart on an experience to keep it here.</p>
              <button className="primary" onClick={() => showCollection('All')}>Show all experiences</button>
            </div>
          )}
        </section>
      </main>
      <footer>
        <span><img src="/fieldtrip.svg" width="28" alt=""/>Fieldtrip</span>
        <small>A React project using sample Airbnb Experiences listings. No bookings.</small>
      </footer>
      {selected && (
        <Details item={selected} saved={saved.includes(selected.id)} save={() => changeSaved(selected.id)}
          warning={warning} dismiss={() => {
            if (document.activeElement === document.body) showCollection(filter)
            open(null)
          }}/>
      )}
    </>
  )
}

if (location.pathname !== '/' && location.pathname !== '/index.html') {
  location.replace('/404.html')
} else {
  createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)
}
