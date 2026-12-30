import { useEffect, useRef } from 'react'
import { Heart, Star, X } from 'lucide-react'
import type { Experience } from './content'

type ListingProps = {
  item: Experience
  saved: boolean
  save: () => void
}

function Meta({ item }: { item: Experience }) {
  return (
    <p className="meta">
      <Star size={15} fill="currentColor" aria-hidden="true"/>
      <span aria-label={item.stats.rating + ' stars'}>{item.stats.rating.toFixed(1)}</span>
      <span>({item.stats.reviewCount} reviews)</span>
      <span>·</span>{item.location}
    </p>
  )
}

function Price({ item }: { item: Experience }) {
  return <p className="price"><strong>From ${item.price}</strong> / person</p>
}

export function Listing({ item, saved, save, open }: ListingProps & { open: () => void }) {
  return (
    <article className="listing">
      <img src={'/images/' + item.coverImg} alt={item.alt}/>
      {item.openSpots === 0 && <span className="badge">Sold out</span>}
      <Meta item={item}/>
      <h3><button aria-haspopup="dialog" onClick={open}>{item.title}</button></h3>
      <Price item={item}/>
      <button className="round" onClick={save} aria-label={'Save ' + item.title} aria-pressed={saved}>
        <Heart size={21} fill={saved ? 'currentColor' : 'none'}/>
      </button>
    </article>
  )
}

type DetailsProps = ListingProps & { dismiss: () => void, warning: string }

export function Details({ item, saved, save, dismiss, warning }: DetailsProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog ref={ref} aria-labelledby="detail-title"
      onClose={event => { if (!event.currentTarget.open) dismiss() }}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      <div className="detail">
        <button className="round" onClick={() => ref.current?.close()} aria-label="Close details"><X/></button>
        <img src={'/images/' + item.coverImg} alt={item.alt}/>
        <div>
          <Meta item={item}/>
          <h2 id="detail-title">{item.title}</h2>
          <p>{item.description}</p>
          <Price item={item}/>
          <p>{item.openSpots === 0 ? 'Sold out' : item.openSpots + ' spots available'}</p>
          <button onClick={save} className="primary" aria-pressed={saved} aria-label="Save experience">
            <Heart size={20} fill={saved ? 'currentColor' : 'none'}/>{saved ? 'Saved' : 'Save experience'}
          </button>
          <small>Sample experience · No bookings</small>
          <p role="status">{warning}</p>
        </div>
      </div>
    </dialog>
  )
}
