import { useState, useEffect, useRef, useMemo } from 'react'

const fmt = s => {
  s = Math.max(s, 0)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

function Count({ to }) {
  const [v, s] = useState(0)
  useEffect(() => {
    let f, t0
    const st = t => {
      t0 ??= t
      const k = Math.min(1, (t - t0) / 900)
      s(Math.round(to * k))
      if (k < 1) f = requestAnimationFrame(st)
    }
    f = requestAnimationFrame(st)
    return () => cancelAnimationFrame(f)
  }, [to])
  return v
}

function Confetti() {
  const p = useMemo(() => Array.from({ length: 40 }, (_, k) => ({ l: Math.random() * 100, c: (k * 47) % 360, d: Math.random() * 0.8 })), [])
  return (
    <div className="confetti">
      {p.map((x, k) => (
        <i key={k} style={{ left: x.l + '%', background: `hsl(${x.c} 80% 60%)`, animationDelay: x.d + 's' }} />
      ))}
    </div>
  )
}

const isCodeOrTable = text =>
  /\n/.test(text) &&
  (/\|.+\|/.test(text) || /;\s*(\n|$)/.test(text) || /\b(int |void |class |def |SELECT |console\.log|printf|for\s*\(|fork\(\))/.test(text))

function QuestionText({ text }) {
  if (!isCodeOrTable(text)) {
    return <div className="qtext">{text}</div>
  }
  const blocks = text.split('\n\n')
  return (
    <div className="qtext">
      {blocks.map((blk, idx) => {
        const lines = blk.split('\n')
        const looksCode = lines.length > 1 && lines.some(l => /\|.+\||;\s*$|{\s*$|^\s{2,}|^(int |void |class |def |SELECT |console\.|printf|for\s*\(|fork\()/.test(l))
        return looksCode ? (
          <pre key={idx} className="qpre">{blk}</pre>
        ) : (
          <div key={idx} style={{ marginTop: idx > 0 ? 8 : 0 }}>{blk}</div>
        )
      })}
    </div>
  )
}

function Result({ run, ans, elapsed, onExit }) {
  const { items, mode } = run
  const n = items.length
  const s = items.filter((q, k) => ans[k] === q.a).length
  const p = Math.round((100 * s) / n)
  const [go, setGo] = useState(false)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const t = setTimeout(() => setGo(true), 60)
    return () => clearTimeout(t)
  }, [])

  // Topic & difficulty breakdown
  const topicStats = useMemo(() => {
    const map = new Map()
    items.forEach((q, k) => {
      const label = q.tn || 'Topic'
      const cur = map.get(label) || { c: 0, t: 0 }
      cur.t += 1
      if (ans[k] === q.a) cur.c += 1
      map.set(label, cur)
    })
    return [...map.entries()]
  }, [items, ans])

  const diffStats = useMemo(() => {
    const map = { Easy: { c: 0, t: 0 }, Medium: { c: 0, t: 0 }, Hard: { c: 0, t: 0 } }
    items.forEach((q, k) => {
      const d = map[q.d] ? q.d : 'Medium'
      map[d].t += 1
      if (ans[k] === q.a) map[d].c += 1
    })
    return Object.entries(map).filter(([, v]) => v.t > 0)
  }, [items, ans])

  const filtered = items
    .map((q, k) => ({ q, k, a: ans[k], ok: ans[k] === q.a }))
    .filter(x => (filter === 'wrong' ? !x.ok : filter === 'ok' ? x.ok : true))

  return (
    <div className="page">
      {p >= 80 && <Confetti />}
      <div className="box center">
        <div className="mu">
          {run.title} {mode === 't' ? '· Mock Test' : '· Practice'}
        </div>
        <svg viewBox="0 0 120 120" className="ring">
          <circle cx="60" cy="60" r="52" />
          <circle cx="60" cy="60" r="52" className="fg" style={{ strokeDashoffset: go ? 327 * (1 - p / 100) : 327 }} />
          <text x="60" y="68" textAnchor="middle">
            <Count to={p} />%
          </text>
        </svg>
        <div className="big">
          {s}/{n}
        </div>
        <div className="mu">
          {ans.filter(x => x !== undefined).length} attempted · Time {fmt(elapsed)}
        </div>
        {diffStats.length > 0 && (
          <div className="chips" style={{ justifyContent: 'center', marginTop: 10 }}>
            {diffStats.map(([d, v]) => (
              <span key={d} className={`chip diff-${d.toLowerCase()}`}>
                {d}: {v.c}/{v.t}
              </span>
            ))}
          </div>
        )}
      </div>

      {topicStats.length > 1 && (
        <div className="box">
          <b>Topic breakdown</b>
          {topicStats.map(([name, v]) => (
            <div key={name} style={{ marginTop: 8 }}>
              <div className="tr">
                <span>{name}</span>
                <span className="mu">
                  {v.c}/{v.t} · {Math.round((100 * v.c) / v.t)}%
                </span>
              </div>
              <div className="bar">
                <i style={{ width: `${Math.round((100 * v.c) / v.t)}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="row">
        <button className="btn" onClick={onExit}>
          ← Back to menu
        </button>
        <div className="ctl">
          {[
            ['all', `All (${n})`],
            ['wrong', `Wrong/Skipped (${n - s})`],
            ['ok', `Correct (${s})`]
          ].map(([k, l]) => (
            <button key={k} className={'btn sm ' + (filter === k ? '' : 'g')} onClick={() => setFilter(k)}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <h3>Review</h3>
      {filtered.map(({ q, k, a, ok }) => (
        <div className="box" key={k}>
          <div className="tr" style={{ marginBottom: 6 }}>
            <b>Question {k + 1}</b>
            <span className="chips">
              {q.tn && <span className="chip">{q.tn}</span>}
              {q.d && <span className={`chip diff-${q.d.toLowerCase()}`}>{q.d}</span>}
            </span>
          </div>
          <QuestionText text={q.q} />
          <div style={{ marginTop: 8 }}>
            {ok ? '✅' : '❌'} Your answer: {a === undefined ? <i>skipped</i> : q.o[a]}
          </div>
          {!ok && (
            <div>
              Correct: <b>{q.o[q.a]}</b>
            </div>
          )}
          <div className="ex">{q.e}</div>
        </div>
      ))}
    </div>
  )
}

export default function Quiz({ run, onExit, onAnswer, onFinish }) {
  const { items, mode, title, timed } = run
  const n = items.length
  const p = mode === 'p'
  const [i, setI] = useState(0)
  const [ans, setAns] = useState([])
  const [flags, setFlags] = useState(() => new Set())
  const [showNav, setShowNav] = useState(false)
  const [confirmSubmit, setConfirmSubmit] = useState(false)
  const [done, setDone] = useState(false)
  const [left, setLeft] = useState(n * 60)
  const [elapsed, setElapsed] = useState(0)

  const ar = useRef(ans)
  const elapsedRef = useRef(elapsed)
  const fin = useRef(false)
  ar.current = ans
  elapsedRef.current = elapsed

  const finish = () => {
    if (fin.current) return
    fin.current = true
    const a = ar.current
    if (!p) {
      items.forEach((q, k) => a[k] !== undefined && onAnswer(q.t, a[k] === q.a, 'm'))
    }
    onFinish({
      n: title,
      s: items.filter((q, k) => a[k] === q.a).length,
      t: n,
      d: Date.now(),
      dur: elapsedRef.current,
      mode,
      seenPrompts: items.map(q => q.q)
    })
    setDone(true)
  }

  useEffect(() => {
    if (done) return
    const id = setInterval(() => {
      setElapsed(e => e + 1)
      if (timed) setLeft(l => l - 1)
    }, 1000)
    return () => clearInterval(id)
  }, [timed, done])

  useEffect(() => {
    if (timed && left <= 0) finish()
  }, [left, timed])

  if (done) return <Result run={run} ans={ans} elapsed={elapsed} onExit={onExit} />

  const q = items[i]
  const a = ans[i]
  const last = i === n - 1
  const unansweredCount = items.filter((_, k) => ans[k] === undefined).length

  const pick = k => {
    if (p && a !== undefined) return
    if (p) onAnswer(q.t, k === q.a, 'p')
    setAns(x => {
      const y = [...x]
      y[i] = !p && y[i] === k ? undefined : k
      return y
    })
    setConfirmSubmit(false)
  }

  const toggleFlag = () => {
    setFlags(prev => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  const handleNextOrSubmit = () => {
    if (!last) {
      setI(i + 1)
      setConfirmSubmit(false)
      return
    }
    if (!p && unansweredCount > 0 && !confirmSubmit) {
      setConfirmSubmit(true)
      return
    }
    finish()
  }

  return (
    <div className="page">
      <div className="row" style={{ marginTop: 0 }}>
        <div>
          <b>{title}</b>{' '}
          <span className="chip" style={{ marginLeft: 4 }}>
            {p ? 'Practice' : 'Mock Test'}
          </span>
        </div>
        <span>
          {timed && <b className={left < 60 ? 'warn' : ''}>⏱ {fmt(left)} · </b>}
          Q {i + 1}/{n}
          {!p && (
            <button
              type="button"
              className="btn g sm"
              onClick={() => setShowNav(v => !v)}
              aria-expanded={showNav}
            >
              {showNav ? 'Hide grid' : 'Question grid'}
            </button>
          )}
        </span>
      </div>

      <div className="bar">
        <i style={{ width: (100 * (i + 1)) / n + '%' }} />
      </div>

      {!p && showNav && (
        <div className="box palette" aria-label="Question navigator">
          <div className="tr" style={{ marginBottom: 8 }}>
            <small>
              Answered: {n - unansweredCount}/{n} · Flagged: {flags.size}
            </small>
            <small>Click any number to jump</small>
          </div>
          <div className="pgrid">
            {items.map((_, k) => {
              const cls = [
                'pcell',
                k === i ? 'cur' : '',
                ans[k] !== undefined ? 'ans' : '',
                flags.has(k) ? 'flg' : ''
              ]
                .filter(Boolean)
                .join(' ')
              return (
                <button
                  key={k}
                  type="button"
                  className={cls}
                  onClick={() => {
                    setI(k)
                    setConfirmSubmit(false)
                  }}
                >
                  {k + 1}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="box rise" key={i}>
        <div className="tr" style={{ marginBottom: 8 }}>
          <span className="chips">
            {q.tn && <span className="chip">{q.tn}</span>}
            {q.d && <span className={`chip diff-${q.d.toLowerCase()}`}>{q.d}</span>}
          </span>
          {!p && (
            <button
              type="button"
              className={'btn sm ' + (flags.has(i) ? '' : 'g')}
              onClick={toggleFlag}
              aria-pressed={flags.has(i)}
            >
              {flags.has(i) ? '🚩 Flagged' : '🏳 Flag'}
            </button>
          )}
        </div>

        <QuestionText text={q.q} />

        <div style={{ marginTop: 10 }}>
          {q.o.map((o, k) => {
            let c = 'opt'
            if (p && a !== undefined) c += k === q.a ? ' ok' : k === a ? ' bad' : ''
            else if (a === k) c += ' sel'
            return (
              <button key={k} type="button" className={c} onClick={() => pick(k)}>
                {String.fromCharCode(65 + k)}. {o}
              </button>
            )
          })}
        </div>

        {p && a !== undefined && (
          <div className="ex">
            <b>{a === q.a ? '✅ Correct.' : '❌ Incorrect.'}</b> {q.e}
          </div>
        )}
      </div>

      {confirmSubmit && (
        <div className="box" role="status">
          <div className="tr">
            <span>
              You still have <b>{unansweredCount}</b> unanswered question{unansweredCount > 1 ? 's' : ''}. Submit test anyway?
            </span>
            <span className="ctl">
              <button type="button" className="btn g sm" onClick={() => setConfirmSubmit(false)}>
                Keep reviewing
              </button>
              <button type="button" className="btn sm" onClick={finish}>
                Confirm submit
              </button>
            </span>
          </div>
        </div>
      )}

      <div className="row">
        <button type="button" className="btn g" disabled={!p && i === 0} onClick={() => (p ? onExit() : setI(i - 1))}>
          {p ? 'Quit' : '← Prev'}
        </button>
        <div className="ctl">
          {!p && !last && (
            <button type="button" className="btn g" onClick={() => setConfirmSubmit(true)}>
              Finish early
            </button>
          )}
          <button type="button" className="btn" disabled={p && a === undefined} onClick={handleNextOrSubmit}>
            {last ? (p ? 'Finish' : 'Submit test') : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  )
}
