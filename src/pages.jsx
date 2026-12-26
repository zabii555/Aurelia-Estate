import { useEffect, useState } from 'react'
import { Search, ChevronLeft, ChevronRight, X, ArrowLeft, Check, Quote, Mail } from 'lucide-react'
import { properties, agents, reviews, money, EMAIL } from './data'
import { Img, Reveal, Card, Specs, Inquiry } from './ui'

const none = { city: '', type: '', max: '' }
const uniq = key => [...new Set(properties.map(p => p[key]))]

export function Home({ go }) {
  const [draft, setDraft] = useState(none)
  const [filter, setFilter] = useState(none)
  const list = properties.filter(p => (!filter.city || p.city === filter.city) && (!filter.type || p.type === filter.type) && (!filter.max || p.price <= +filter.max))
  const select = (key, label, options) => <label>{label}
    <select value={draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.value })}>
      <option value="">Any</option>{options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select></label>
  return <>
    <section className="hero">
      <Img className="hero-photo" name="villa" w={1900} alt="Luxury villa with pool" loading="eager" fetchPriority="high" />
      <div className="wrap">
        <div className="hero-copy"><span className="eyebrow">Aurelia Estates · Dubai</span><h1>Good homes.<br/><em>Well found.</em></h1>
        <p>From a quiet villa in Marbella to a city home in Dubai, we help you find a place that fits the way you live.</p>
        <button className="btn" onClick={() => go('collection')}>See the homes <span>↗</span></button></div>
        <form className="search" onSubmit={e => { e.preventDefault(); setFilter(draft); go('collection') }}>
          <div className="search-intro"><span className="eyebrow">Start somewhere</span><strong>What are you<br/>looking for?</strong></div>
          {select('city', 'Location', uniq('city').map(c => [c, c]))}
          {select('type', 'Property type', uniq('type').map(c => [c, c]))}
          {select('max', 'Maximum price', [2000000, 5000000, 10000000, 15000000].map(n => [n, money(n)]))}
          <button className="btn"><Search size={18} />Search</button>
        </form>
      </div>
    </section>
    <section id="featured" className="dark"><div className="wrap">
      <p className="eyebrow section-kicker">On our desk this week</p><h2>Room to slow down.</h2>
      <Reveal><a className="feature" href="#/property/crown">
        <Img name="pool" w={1600} alt="Crown Ridge Mansion" loading="eager" />
        <div><h3>Crown Ridge Mansion</h3><p>{properties[3].text}</p><b>{money(properties[3].price)}</b><span className="btn">Explore the estate</span></div>
      </a></Reveal>
    </div></section>
    <section id="collection"><div className="wrap">
      <p className="eyebrow section-kicker">A small selection, chosen with care</p><h2>Places with a point of view.</h2>
      <p role="status">{list.length} {list.length === 1 ? 'property' : 'properties'} <button className="link" onClick={() => { setDraft(none); setFilter(none) }}>Reset filters</button></p>
      <div className="grid">{list.map(p => <Card key={p.id} p={p} />)}</div>
      {!list.length && <p>No homes match these filters. Reset them or raise the maximum price.</p>}
    </div></section>
    <section id="about" className="ivory"><div className="wrap split">
      <Reveal><Img name="facade" alt="Contemporary residence" loading="lazy" /></Reveal>
      <Reveal><p className="eyebrow section-kicker">A little about us</p><h2>Good advice starts with listening.</h2><p>Buying or selling a home is personal. We take the time to understand what matters to you, then bring a short, considered list of options and clear advice at every step.</p>
        {['Introductions made quietly and thoughtfully', 'Straight answers on value and negotiation', 'One point of contact through to handover'].map(t => <p className="tick" key={t}><Check size={18} />{t}</p>)}</Reveal>
    </div></section>
    <section id="agents"><div className="wrap">
      <p className="eyebrow section-kicker">People, not a call centre</p><h2>Meet your point of contact.</h2>
      <div className="grid">{agents.map(([img, name, role]) => <Reveal key={name}><article className="agent">
        <div className="shot"><Img name={img} w={700} alt={name} loading="lazy" /></div><h3>{name}</h3><p>{role}</p>
        <a className="link" href={`mailto:${EMAIL}?subject=${encodeURIComponent('For ' + name)}`}><Mail size={16} />Contact {name.split(' ')[0]}</a>
      </article></Reveal>)}</div>
    </div></section>
    <section className="dark"><div className="wrap">
      <p className="eyebrow section-kicker">Notes from past clients</p><h2>How it felt along the way.</h2>
      <div className="grid">{reviews.map(([q, n, r]) => <Reveal key={n}><figure><Quote /><blockquote>{q}</blockquote><figcaption>{n}, {r}</figcaption></figure></Reveal>)}</div>
    </div></section>
    <section id="contact" className="ivory"><div className="wrap split">
      <div><p className="eyebrow section-kicker">No pressure, just a conversation</p><h2>Tell us what you have in mind.</h2><p>Ask us about a home, a neighbourhood or what your property might be worth. We’ll get back to you personally.</p></div>
      <Inquiry subject="General" />
    </div></section>
  </>
}

export function Detail({ p }) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const move = d => setIndex(i => (i + d + p.gallery.length) % p.gallery.length)
  useEffect(() => {
    const key = e => { if (e.key === 'Escape') setOpen(false); if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  const arrows = <><button className="arrow prev" onClick={() => move(-1)} aria-label="Previous photo"><ChevronLeft /></button>
    <button className="arrow next" onClick={() => move(1)} aria-label="Next photo"><ChevronRight /></button></>
  return <article className="detail"><div className="wrap">
    <a className="link" href="#/"><ArrowLeft size={16} />All properties</a>
    <h1>{p.title}</h1><p>{p.type} in {p.city}</p>
    <div className="stage"><button className="zoom" onClick={() => setOpen(true)} aria-label="Enlarge photo"><Img name={p.gallery[index]} w={1600} alt={`${p.title}, photo ${index + 1}`} /></button>{arrows}</div>
    <div className="thumbs">{p.gallery.map((g, i) => <button key={g} className={i === index ? 'on' : ''} onClick={() => setIndex(i)} aria-label={`Photo ${i + 1}`}><Img name={g} w={300} alt="" /></button>)}</div>
    <div className="split top">
      <div><h2>{money(p.price)}</h2><Specs p={p} /><p>{p.text}</p>
        <dl>{[['Reference', 'AE-' + p.id.toUpperCase()], ['Type', p.type], ['Location', p.city], ['Interior', p.area.toLocaleString() + ' sq ft'], ['Bedrooms', p.beds], ['Bathrooms', p.baths]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      <Inquiry subject={p.title} />
    </div>
    <h2>You may also like</h2>
    <div className="grid">{properties.filter(x => x.id !== p.id).slice(0, 3).map(x => <Card key={x.id} p={x} />)}</div>
  </div>
  {open && <div className="lightbox" role="dialog" aria-modal="true"><Img name={p.gallery[index]} w={1900} alt={p.title} />{arrows}
    <button className="arrow close" onClick={() => setOpen(false)} aria-label="Close" autoFocus><X /></button></div>}
  </article>
}


