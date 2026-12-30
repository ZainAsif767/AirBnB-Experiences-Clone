import { Bike, Camera, Waves } from 'lucide-react'
import { experiences, type Experience } from './content'

const marks = { Swim: Waves, Photo: Camera, Trail: Bike }

function Ink({ item }: { item: Experience }) {
  const Symbol = marks[item.postmark]
  const id = 'ink-' + item.id
  return (
    <svg className="ink" viewBox="0 0 126 84" fill="none" stroke="currentColor" strokeWidth="1.5">
      <defs>
        <path id={id} d="M 16 42 A 26 26 0 1 1 68 42"/>
      </defs>
      {[38,35,21].map(r => <circle key={r} cx="42" cy="42" r={r}/>)}
      <Symbol x="27" y="27" width="30" height="30" strokeWidth={1.4}/>
      <g fill="currentColor" stroke="none" fontFamily="monospace" fontSize="10" fontWeight="bold" textAnchor="middle">
        <text letterSpacing="1.7"><textPath href={'#' + id} startOffset="50%">FIELDTRIP</textPath></text>
        <text x="42" y="73">Nº 0{item.id}</text>
        <circle cx="14" cy="48" r="2"/><circle cx="70" cy="48" r="2"/>
      </g>
      {[28,36,44,52].map(y => <path key={y} d={`M76 ${y}c18 -12 32 12 50 0`}/>)}
    </svg>
  )
}

export function Postcards({ open }: { open: (item: Experience) => void }) {
  return (
    <div className="deck" role="group" aria-label="Experience postcards">
      <svg className="route" aria-hidden="true" viewBox="0 0 700 500" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M1 393Q74 387 67 441Q61 471 41 448Q20 420 136 403L216 381M270 103Q322 -13 439 51Q513 93 588 44" strokeDasharray="6 7" strokeLinecap="round"/>
        <path d="M575 41L628 13L603 59L598 42L575 41Z M598 42L628 13 M598 42L592 51L593 41L628 13" strokeLinejoin="round"/>
      </svg>
      {experiences.map(item => (
        <button type="button" className={'print print-' + item.id} key={item.id}
          aria-label={'View ' + item.title} aria-haspopup="dialog" onClick={() => open(item)}>
          <img src={'/images/' + item.coverImg} alt=""/>
          <span aria-hidden="true">{item.caption}<Ink item={item}/></span>
        </button>
      ))}
    </div>
  )
}
