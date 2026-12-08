import { T, topicIndex } from './data/bank.js'
import { LIBRARY_SECTIONS, resolveTopicIndices, searchLibrary } from './data/library.js'

const pct = x => (x && x.t ? Math.round((100 * x.c) / x.t) : 0)

function TopicRow({ idx, S, onStartTopic }) {
  const t = T[idx]
  if (!t) return null
  const pAcc = pct(S.attP?.[idx] || S.att[idx])
  const mAcc = pct(S.attM?.[idx])
  return (
    <div className="card rise" style={{ '--d': (idx % 12) * 20 + 'ms', cursor: 'default' }}>
      <div className="tr" style={{ alignItems: 'flex-start' }}>
        <span className="ic">{t.ic}</span>
        <span className="chip">{t.c}</span>
      </div>
      <b>{t.n}</b>
      <small>
        Practice {pAcc}% · Mock {S.attM?.[idx]?.t ? mAcc + '%' : '—'}
      </small>
      <div className="bar">
        <i style={{ width: pAcc + '%' }} />
      </div>
      <div className="row" style={{ marginTop: 8 }}>
        <button type="button" className="btn g sm" onClick={() => onStartTopic(idx, false)}>
          Practice
        </button>
        <button type="button" className="btn sm" onClick={() => onStartTopic(idx, true)}>
          Mock
        </button>
      </div>
    </div>
  )
}

export function SearchResults({ query, S, onClear, onOpenItem, onStartTopic, onStartGroupMock }) {
  const results = searchLibrary(query)
  return (
    <section className="page" aria-labelledby="search-results-heading">
      <div className="tr">
        <div>
          <h2 id="search-results-heading" style={{ marginBottom: 2 }}>
            Search results for “{query.trim()}”
          </h2>
          <small className="mu">{results.length} matching item(s) across the library</small>
        </div>
        <button type="button" className="btn g sm" onClick={onClear}>
          ✕ Clear search
        </button>
      </div>

      {results.length === 0 ? (
        <div className="box">
          <p style={{ margin: 0 }}>
            No matching topics found. Try keywords like <code>trains</code>, <code>sql</code>, <code>java</code>,{' '}
            <code>puzzles</code>, <code>tcs</code>, <code>electronics</code>, or <code>percentage</code>.
          </p>
        </div>
      ) : (
        <div className="grid" style={{ marginTop: 12 }}>
          {results.map(r => {
            if (r.type === 'topic') {
              return <TopicRow key={r.key} idx={r.topicIdx} S={S} onStartTopic={onStartTopic} />
            }
            const it = r.itemObj
            const tIdx = it.kind === 'topic' ? topicIndex(it.topic) : -1
            return (
              <div key={r.key} className="card rise" style={{ cursor: 'default' }}>
                <div className="tr">
                  <span className="ic">{r.icon}</span>
                  <span className="chip">{r.section}</span>
                </div>
                <b>{r.label}</b>
                <small>{r.desc}</small>
                <div className="row" style={{ marginTop: 8 }}>
                  {it.kind === 'mock' ? (
                    <button
                      type="button"
                      className="btn sm"
                      onClick={() => onStartGroupMock(it.title, resolveTopicIndices(it.topics))}
                    >
                      Start Mock Test
                    </button>
                  ) : it.kind === 'topic' && tIdx >= 0 ? (
                    <>
                      <button type="button" className="btn g sm" onClick={() => onStartTopic(tIdx, false)}>
                        Practice
                      </button>
                      <button type="button" className="btn sm" onClick={() => onStartTopic(tIdx, true)}>
                        Mock
                      </button>
                    </>
                  ) : (
                    <button type="button" className="btn sm" onClick={() => onOpenItem(r.sectionObj, it)}>
                      Open sub-topics →
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export function SectionDetail({ view, S, cfgUI, onBack, onStartTopic, onStartGroupMock }) {
  const { section, item } = view

  // Determine topic indices to show
  let heading = section.title
  let subtitle = section.desc
  let topicNames = []
  let mockTitle = `${section.title} Mock Test`

  if (item) {
    heading = item.label
    subtitle = item.desc
    if (item.kind === 'topic') {
      topicNames = [item.topic]
      mockTitle = `${item.label} Mock`
    } else if (item.kind === 'group' || item.kind === 'mock') {
      topicNames = item.topics || []
      mockTitle = item.title || `${item.label} Mock`
    }
  } else {
    const collected = []
    section.items.forEach(it => {
      if (it.topic) collected.push(it.topic)
      if (it.topics) collected.push(...it.topics)
    })
    topicNames = [...new Set(collected)]
  }

  const indices = resolveTopicIndices(topicNames)

  return (
    <section className="page" aria-labelledby="detail-heading">
      <div className="tr">
        <button type="button" className="btn g sm" onClick={onBack}>
          ← Back to Library
        </button>
        <span className="chip">{section.title}</span>
      </div>

      <h2 id="detail-heading" style={{ marginTop: 10 }}>
        {section.icon} {heading}
      </h2>
      <p className="mu">{subtitle}</p>

      {cfgUI}

      {indices.length > 1 && (
        <div style={{ marginTop: 12 }}>
          <button
            type="button"
            className="card hero rise"
            style={{ width: '100%' }}
            onClick={() => onStartGroupMock(mockTitle, indices)}
          >
            <div className="tr" style={{ width: '100%' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="ic">🎯</span>
                <span>
                  <b>{mockTitle}</b>
                  <br />
                  <small>Mixed exam-grade mock across {indices.length} topics (separate from Practice)</small>
                </span>
              </span>
              <span className="btn sm">Start Mock →</span>
            </div>
          </button>
        </div>
      )}

      <div className="grid" style={{ marginTop: 14 }}>
        {indices.map(idx => (
          <TopicRow key={idx} idx={idx} S={S} onStartTopic={onStartTopic} />
        ))}
      </div>
    </section>
  )
}

export default function LibraryHome({ onOpenSection, onOpenItem, onStartGroupMock }) {
  return (
    <section aria-labelledby="lib-welcome">
      <div className="lib-hero">
        <h2 id="lib-welcome">Welcome to AptiPrep Library!</h2>
        <p className="mu" style={{ margin: 0 }}>
          Aptitude, Reasoning, Engineering, Programming, Interview &amp; Puzzle practice — with separate exam-grade Mock Tests.
        </p>
      </div>

      <div className="lib-grid">
        {LIBRARY_SECTIONS.map((sec, sIdx) => {
          const primary = sec.items.slice(0, 4)
          const extra = sec.items.slice(4)

          const renderItem = it => {
            const handleClick = () => {
              if (it.kind === 'mock') {
                onStartGroupMock(it.title, resolveTopicIndices(it.topics))
              } else {
                onOpenItem(sec, it)
              }
            }
            return (
              <li key={it.id}>
                <button type="button" className="lib-link" onClick={handleClick}>
                  <span className="chev" aria-hidden="true">›</span>
                  <span>{it.label}</span>
                </button>
              </li>
            )
          }

          return (
            <article key={sec.id} className="lib-card rise" style={{ '--d': sIdx * 20 + 'ms' }}>
              <span className="lib-wm" aria-hidden="true">
                {sec.icon}
              </span>
              <h3 className="lib-title">
                <button type="button" className="lib-title-btn" onClick={() => onOpenSection(sec)}>
                  {sec.title}
                </button>
              </h3>
              <ul className="lib-list">{primary.map(renderItem)}</ul>
              {extra.length > 0 && (
                <details className="lib-more">
                  <summary>
                    <span className="chev" aria-hidden="true">›</span> Read more...
                  </summary>
                  <ul className="lib-list" style={{ marginTop: 4 }}>
                    {extra.map(renderItem)}
                  </ul>
                </details>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
