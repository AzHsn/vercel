'use client'
import { useEffect, useRef, useState } from 'react'

// ===================== عدّل هنا فقط =====================
const CONFIG = {
  name: 'اكتب الاسم هنا',
  age: 25,
  from: 'بحب كبير',
  tagline: 'اليوم كله ليك، وكل لحظة فيه تستاهل الفرحة. كل عام وأنت أجمل ما في أيامنا.',
  letter: [
    'في يوم زي ده، حبيت أقولك إنك وجودك في حياتنا نعمة بجد.',
    'ضحكتك بتنوّر المكان، وقلبك الطيب بيفرّق معانا كل يوم أكتر مما تتخيل.',
    'أتمنى السنة الجديدة تيجي ومعاها كل اللي بتحلم بيه، وأكتر.',
  ],
  wishes: [
    { icon: '🌟', title: 'نجاح بلا حدود', text: 'سنة تتحقق فيها كل أهدافك، وتفتخر بنفسك في كل خطوة.' },
    { icon: '💛', title: 'صحة وراحة بال', text: 'قلب مطمئن، وأيام هادية، وضحكة ما بتفارق وشك.' },
    { icon: '✈️', title: 'مغامرات جديدة', text: 'أماكن تتشاف، وذكريات حلوة تتحط في الألبوم.' },
    { icon: '🤝', title: 'ناس بتحبك', text: 'أصحاب بجد، وأهل سند، ولحظات مش بتتنسى.' },
  ],
}
// ========================================================

type Heart = { l: number; s: number; d: number; dl: number; e: string }
const COLORS = ['#ffd479', '#ff7eb6', '#b59cff', '#7be0d0']

export default function BirthdayPage() {
  const [age, setAge] = useState(0)
  const [open, setOpen] = useState(false)
  const [out, setOut] = useState(false)
  const [hearts, setHearts] = useState<Heart[]>([])
  const cv = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const em = ['💖', '✨', '🎈', '⭐', '🎉', '💛']
    setHearts(Array.from({ length: 16 }, (_, i) => ({
      l: Math.random() * 100, s: 16 + Math.random() * 22, d: 10 + Math.random() * 10, dl: Math.random() * 12, e: em[i % em.length],
    })))
    let n = 0
    const t = setInterval(() => { n++; setAge(n); if (n >= CONFIG.age) clearInterval(t) }, 70)
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.15 })
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => { clearInterval(t); io.disconnect() }
  }, [])

  const confetti = () => {
    const c = cv.current
    if (!c || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = c.getContext('2d')!
    c.width = innerWidth; c.height = innerHeight
    let bits = Array.from({ length: 200 }, (_, i) => ({
      x: innerWidth / 2, y: innerHeight * 0.6, vx: (Math.random() - 0.5) * 18, vy: -Math.random() * 17 - 4,
      s: 6 + Math.random() * 6, r: Math.random() * 6, c: COLORS[i % 4],
    }))
    const step = () => {
      ctx.clearRect(0, 0, c.width, c.height)
      bits.forEach(b => {
        b.x += b.vx; b.y += b.vy; b.vy += 0.35; b.r += 0.2
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); ctx.fillStyle = b.c
        ctx.fillRect(-b.s / 2, -b.s / 2, b.s, b.s * 0.6); ctx.restore()
      })
      bits = bits.filter(b => b.y < innerHeight + 30)
      if (bits.length) requestAnimationFrame(step); else ctx.clearRect(0, 0, c.width, c.height)
    }
    step()
  }

  const openGift = () => { if (!open) { setOpen(true); confetti() } }
  const toggleCandles = () => { const v = !out; setOut(v); if (v) confetti() }

  return (
    <main>
      <div className="floaty" aria-hidden="true">
        {hearts.map((h, i) => (
          <span key={i} style={{ left: `${h.l}%`, fontSize: h.s, animationDuration: `${h.d}s`, animationDelay: `${h.dl}s` }}>{h.e}</span>
        ))}
      </div>
      <canvas ref={cv} aria-hidden="true" />

      <section className="hero">
        <h1 className="title">عيد ميلاد سعيد</h1>
        <p className="name">{CONFIG.name} 🎂</p>
        <div className="age" aria-label={`${CONFIG.age} سنة`}>{age}</div>
        <p className="age-label">سنة من الجمال</p>
        <p className="tag">{CONFIG.tagline}</p>
        <span className="down" aria-hidden="true">⌄</span>
      </section>

      <section className="sec">
        <h2>عندنا لك هدية</h2>
        <p className="hint">اضغط على الهدية عشان تفتحها</p>
        <button className={`gift ${open ? 'open' : ''}`} onClick={openGift} aria-label="افتح الهدية">
          <span className="box" /><span className="lid" />
        </button>
        <div className={`letter ${open ? 'show' : ''}`} aria-live="polite">
          {CONFIG.letter.map((p, i) => <p key={i}>{p}</p>)}
          <p className="sig">{CONFIG.from} ❤️</p>
        </div>
      </section>

      <section className="sec">
        <h2>تمنَّ أمنية</h2>
        <p className="hint">وبعدين اطفي الشموع</p>
        <div className={`cake ${out ? 'out' : ''}`} aria-hidden="true">
          <div className="candles">
            {Array.from({ length: Math.min(CONFIG.age, 15) }, (_, i) => <i className="candle" key={i} />)}
          </div>
          <div className="tier" /><div className="tier base" />
        </div>
        <button className="btn" onClick={toggleCandles}>{out ? 'أشعل الشموع من جديد' : 'اطفئ الشموع'}</button>
        <p className="wish" aria-live="polite">{out ? 'ربنا يحقق كل أمانيك 🌠' : ''}</p>
      </section>

      <section className="sec">
        <h2>أمنياتنا لك</h2>
        <div className="grid">
          {CONFIG.wishes.map((w, i) => (
            <article className="card reveal" key={i} style={{ ['--c' as string]: COLORS[i % 4] }}>
              <div className="ic">{w.icon}</div>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="foot">
        <span className="heart" aria-hidden="true">💖</span>
        <p>كل عام وأنت بخير يا {CONFIG.name}</p>
      </footer>
    </main>
  )
}
