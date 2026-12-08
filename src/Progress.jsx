import { useState, useEffect } from 'react'
import { T } from './data/bank.js'
import { exportProfileJson } from './utils/profiles.js'

const pct = x => (x && x.t ? Math.round((100 * x.c) / x.t) : 0)
const fmtDur = s => (typeof s === 'number' ? `${Math.floor(s / 60)}m ${s % 60}s` : '')

const sumMap = m => {
  let c = 0, t = 0
  Object.values(m || {}).forEach(x => {
    c += x.c || 0
    t += x.t || 0
  })
  return { c, t }
}

export default function Progress({ S, profile, onOpenProfiles, onReset }) {
  const [go, setGo] = useState(false)
  const [arm, setArm] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setGo(true), 60)
    return () => clearTimeout(t)
  }, [])

  const tot = sumMap(S.att)
  const prac = sumMap(S.attP)
  const mock = sumMap(S.attM)

  const h = (S.hist || []).slice(0, 12).reverse()
  const pts = h.map((x, k) => [h.length > 1 ? 10 + (k * 280) / (h.length - 1) : 150, 85 - (70 * x.s) / x.t])
  const weak = T.map((x, i) => [x.n, S.att[i]])
    .filter(x => x[1] && x[1].t >= 5)
    .sort((a, b) => pct(a[1]) - pct(b[1]))[0]

  return (
    <>
      <div className="tr">
        <div>
          <h2 style={{ marginBottom: 2 }}>Your progress</h2>
          <small className="mu">
            {profile.avatar} <b>{profile.name}</b>
            {profile.goal ? ` · ${profile.goal}` : ''}
          </small>
        </div>
        <div className="ctl">
          <button type="button" className="btn g sm" onClick={() => exportProfileJson(profile)}>
            ⬇ Export JSON
          </button>
          <button type="button" className="btn sm" onClick={onOpenProfiles}>
            Switch / Manage Profiles
          </button>
        </div>
      </div>

      <div className="stat stat4">
        {[
          [tot.t, 'Answered'],
          [prac.t ? pct(prac) + '%' : '—', 'Practice Acc'],
          [mock.t ? pct(mock) + '%' : '—', 'Mock Acc'],
          [S.hist.length, 'Mock Tests']
        ].map(([v, l]) => (
          <div key={l}>
            <b>{v}</b>
            <small>{l}</small>
          </div>
        ))}
      </div>

      {weak && (
        <p className="mu">
          Needs most work: <b>{weak[0]}</b> ({pct(weak[1])}%)
        </p>
      )}

      {h.length > 1 && (
        <div className="box">
          <b>Recent mock scores</b>
          <svg viewBox="0 0 300 95" className="chart">
            <polyline points={pts.map(p => p.join(',')).join(' ')} />
            {pts.map((p, k) => (
              <circle key={k} cx={p[0]} cy={p[1]} r="3.5" />
            ))}
          </svg>
        </div>
      )}

      {[...new Set(T.map(x => x.c))].map(cat => (
        <div className="box" key={cat}>
          <b>{cat}</b>
          {T.map((x, i) =>
            x.c === cat ? (
              <div key={i} style={{ marginTop: 10 }}>
                <div className="tr">
                  <span>{x.n}</span>
                  <span className="mu">
                    {(S.att[i] || { c: 0 }).c}/{(S.att[i] || { t: 0 }).t} · {pct(S.att[i])}%
                  </span>
                </div>
                <div className="bar">
                  <i style={{ width: go ? pct(S.att[i]) + '%' : 0 }} />
                </div>
              </div>
            ) : null
          )}
        </div>
      ))}

      <div className="box">
        <b>Recent mock tests</b>
        {S.hist.length ? (
          S.hist.slice(0, 10).map((x, k) => (
            <div className="tr" key={k} style={{ marginTop: 8 }}>
              <span>{x.n}</span>
              <span className="mu">
                {x.s}/{x.t} ({Math.round((100 * x.s) / x.t)}%)
                {x.dur ? ` · ${fmtDur(x.dur)}` : ''} · {new Date(x.d).toLocaleDateString()}
              </span>
            </div>
          ))
        ) : (
          <p className="mu">No mock tests taken yet.</p>
        )}
      </div>

      <div className="row">
        <span />
        <button
          type="button"
          className="btn g"
          onClick={() => (arm ? (onReset(), setArm(false)) : setArm(true))}
        >
          {arm ? 'Tap again to confirm reset' : `Reset "${profile.name}" progress`}
        </button>
      </div>
    </>
  )
}
