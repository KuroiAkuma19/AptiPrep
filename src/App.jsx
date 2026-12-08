import { useState, useEffect, useRef } from 'react'
import { T, pool, subsetPool } from './data/bank.js'
import { resolveTopicIndices } from './data/library.js'
import Quiz from './Quiz.jsx'
import Progress from './Progress.jsx'
import ProfileModal from './ProfileModal.jsx'
import LibraryHome, { SearchResults, SectionDetail } from './Library.jsx'
import {
  createProfileData,
  fetchFileStore,
  loadInitialStore,
  pushFileStore,
  saveLocalStore
} from './utils/profiles.js'

const sysDark = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches

const useStore = (k, d) => {
  const [v, s] = useState(() => {
    try {
      return { ...d, ...JSON.parse(localStorage.getItem(k)) }
    } catch {
      return d
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(k, JSON.stringify(v))
    } catch {
      // ignore storage errors
    }
  }, [v, k])
  return [v, s]
}

export default function App() {
  const [store, setStore] = useState(loadInitialStore)
  const [fileSync, setFileSync] = useState(false)
  const [profOpen, setProfOpen] = useState(false)
  const [ui, setUi] = useStore('aptiprep:ui', { theme: 'system' })
  const dark = ui.theme === 'dark' || (ui.theme !== 'light' && sysDark())
  const [tab, setTab] = useState('library')
  const [libView, setLibView] = useState(null) // { section, item? }
  const [query, setQuery] = useState('')
  const [run, setRun] = useState(null)

  const syncReady = useRef(false)
  const storeRef = useRef(store)
  storeRef.current = store

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])

  // Check if local Vite JSON file endpoint (/api/profiles) is available
  useEffect(() => {
    let alive = true
    ;(async () => {
      const res = await fetchFileStore()
      if (!alive || !res.supported) return
      setFileSync(true)
      if (res.exists && res.store) {
        setStore(res.store)
        saveLocalStore(res.store)
      } else {
        await pushFileStore(storeRef.current)
      }
      syncReady.current = true
    })()
    return () => {
      alive = false
    }
  }, [])

  // Persist store to localStorage and (if dev middleware active) data/profiles.json
  useEffect(() => {
    saveLocalStore(store)
    if (!fileSync || !syncReady.current) return
    const timer = setTimeout(() => {
      pushFileStore(store)
    }, 200)
    return () => clearTimeout(timer)
  }, [store, fileSync])

  const S = store.profiles[store.activeId] || Object.values(store.profiles)[0]
  const { n, tm } = S.cfg

  const updateActive = fn =>
    setStore(prev => {
      const cur = prev.profiles[prev.activeId]
      if (!cur) return prev
      const nextProf = { ...fn(cur), updatedAt: Date.now() }
      return { ...prev, profiles: { ...prev.profiles, [prev.activeId]: nextProf } }
    })

  const setC = (k, v) => updateActive(s => ({ ...s, cfg: { ...s.cfg, [k]: v } }))

  const onAnswer = (ti, ok, mode = 'p') =>
    updateActive(s => {
      const bump = map => {
        const cur = (map || {})[ti] || { c: 0, t: 0 }
        return { ...(map || {}), [ti]: { c: cur.c + (ok ? 1 : 0), t: cur.t + 1 } }
      }
      return {
        ...s,
        att: bump(s.att),
        attP: mode === 'p' ? bump(s.attP) : s.attP || {},
        attM: mode === 'm' ? bump(s.attM) : s.attM || {}
      }
    })

  const onFinish = h =>
    updateActive(s => {
      const mergedSeen = [...(s.seen || []), ...(h.seenPrompts || [])]
      const uniqueSeen = [...new Set(mergedSeen)].slice(-200)
      if (h.mode !== 't') {
        return { ...s, seen: uniqueSeen }
      }
      const { seenPrompts, ...histEntry } = h
      return {
        ...s,
        seen: uniqueSeen,
        hist: [histEntry, ...(s.hist || [])].slice(0, 40)
      }
    })

  const start = (i, test, tech = false) => {
    const qMode = test ? 'm' : 'p'
    const exclude = new Set(S.seen || [])
    const items = pool(i, n, { mode: qMode, exclude })
    setRun({
      id: Date.now(),
      mode: test ? 't' : 'p',
      tech,
      timed: test && !!tm,
      items,
      title: T[i].n + (test ? ' mock' : '')
    })
  }

  const startGroupMock = (title, indices) => {
    const exclude = new Set(S.seen || [])
    const items = subsetPool(indices, n, { mode: 'm', exclude })
    setRun({
      id: Date.now(),
      mode: 't',
      tech: false,
      timed: !!tm,
      items,
      title
    })
  }

  // Profile actions
  const handleSwitchProfile = id => {
    if (!store.profiles[id]) return
    setRun(null)
    setStore(prev => ({ ...prev, activeId: id }))
  }

  const handleCreateProfile = ({ name, goal, avatar }) => {
    const prof = createProfileData({ name, goal, avatar })
    setRun(null)
    setStore(prev => ({
      ...prev,
      activeId: prof.id,
      profiles: { ...prev.profiles, [prof.id]: prof }
    }))
  }

  const handleRenameProfile = (id, name) => {
    setStore(prev => {
      const p = prev.profiles[id]
      if (!p) return prev
      return {
        ...prev,
        profiles: { ...prev.profiles, [id]: { ...p, name, updatedAt: Date.now() } }
      }
    })
  }

  const handleDeleteProfile = id => {
    setStore(prev => {
      const ids = Object.keys(prev.profiles)
      if (ids.length <= 1 || !prev.profiles[id]) return prev
      const nextProfiles = { ...prev.profiles }
      delete nextProfiles[id]
      const nextActive = prev.activeId === id ? Object.keys(nextProfiles)[0] : prev.activeId
      return { ...prev, activeId: nextActive, profiles: nextProfiles }
    })
  }

  const handleImportProfile = prof => {
    setRun(null)
    setStore(prev => ({
      ...prev,
      activeId: prof.id,
      profiles: { ...prev.profiles, [prof.id]: prof }
    }))
  }

  const handleImportStore = importedStore => {
    setRun(null)
    setStore(importedStore)
  }

  const cfg = (
    <div className="box">
      <div className="tr">
        <b>Questions per test</b>
        <span>
          {[20, 30, 40, 50].map(v => (
            <button key={v} type="button" className={'btn sm ' + (n === v ? '' : 'g')} onClick={() => setC('n', v)}>
              {v}
            </button>
          ))}
        </span>
      </div>
      <div className="tr" style={{ marginTop: 8 }}>
        <b>Mock test timer</b>
        <span>
          {[
            [1, 'Timed'],
            [0, 'No timer']
          ].map(([v, l]) => (
            <button key={v} type="button" className={'btn sm ' + (tm === v ? '' : 'g')} onClick={() => setC('tm', v)}>
              {l}
            </button>
          ))}
        </span>
      </div>
      <small className="mu">
        {tm ? `Mock limit: ${n} min (1 min/question). Practice has no timer and shows instant explanations.` : 'No timer on mocks; Practice shows instant explanations.'}
      </small>
    </div>
  )

  const renderMainContent = () => {
    if (run) {
      return <Quiz key={run.id} run={run} onExit={() => setRun(null)} onAnswer={onAnswer} onFinish={onFinish} />
    }
    if (query.trim()) {
      return (
        <SearchResults
          query={query}
          S={S}
          onClear={() => setQuery('')}
          onOpenItem={(section, item) => {
            setQuery('')
            setTab('library')
            setLibView({ section, item })
          }}
          onStartTopic={(idx, isMock) => start(idx, isMock, T[idx]?.c === 'Technical')}
          onStartGroupMock={startGroupMock}
        />
      )
    }
    if (tab === 'library') {
      if (libView) {
        return (
          <SectionDetail
            view={libView}
            S={S}
            cfgUI={cfg}
            onBack={() => setLibView(null)}
            onStartTopic={(idx, isMock) => start(idx, isMock, T[idx]?.c === 'Technical')}
            onStartGroupMock={startGroupMock}
          />
        )
      }
      return (
        <div className="page">
          <LibraryHome
            onOpenSection={sec => setLibView({ section: sec, item: null })}
            onOpenItem={(sec, item) => setLibView({ section: sec, item })}
            onStartGroupMock={startGroupMock}
          />
        </div>
      )
    }
    return (
      <div className="page" key="prog">
        <Progress
          S={S}
          profile={S}
          onOpenProfiles={() => setProfOpen(true)}
          onReset={() => updateActive(s => ({ ...s, att: {}, attP: {}, attM: {}, hist: [], seen: [] }))}
        />
      </div>
    )
  }

  const activeTab = run ? 'library' : tab

  return (
    <>
      <header>
        <div className="in">
          <div className="top">
            <button
              type="button"
              className="brand-btn"
              onClick={() => {
                setRun(null)
                setQuery('')
                setLibView(null)
                setTab('library')
              }}
            >
              <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true" className="brand-logo">
                <rect x="2" y="2" width="28" height="28" rx="6" fill="#fbf6e9" stroke="#cbbd9a" strokeWidth="1.5" />
                <line x1="8.5" y1="3" x2="8.5" y2="29" stroke="#e57373" strokeWidth="1.5" />
                <line x1="3" y1="11.5" x2="29" y2="11.5" stroke="#9ec5e6" strokeWidth="1.2" opacity=".75" />
                <line x1="3" y1="19.5" x2="29" y2="19.5" stroke="#9ec5e6" strokeWidth="1.2" opacity=".75" />
                <path d="M12.2 24Q14.8 15.5 18.6 8.5Q21.2 15.2 24 23.5" fill="none" stroke="#2b5fd9" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M11.8 19.2Q18 17.6 25.2 17.2" fill="none" stroke="#2b5fd9" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
              <h1 className="brand-title">AptiPrep</h1>
            </button>

            <search className="top-search">
              <form onSubmit={e => e.preventDefault()} className="search-form">
                <label htmlFor="lib-search" className="visually-hidden">
                  Search topics, mock tests, programming, and puzzles
                </label>
                <input
                  id="lib-search"
                  type="search"
                  name="q"
                  className="search-inp"
                  placeholder="Search topics, tests, C, SQL, puzzles..."
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  autoComplete="off"
                />
              </form>
            </search>

            <div className="ctl">
              <button
                type="button"
                className="btn g sm"
                onClick={() => setProfOpen(true)}
                aria-label={`Active profile: ${S.name}. Open profiles and JSON backup`}
              >
                {S.avatar} {S.name} ▾
              </button>
              <button type="button" className="btn g sm" onClick={() => setUi({ ...ui, theme: dark ? 'light' : 'dark' })}>
                {dark ? '☀️ Light' : '🌙 Dark'}
              </button>
            </div>
          </div>

          <nav aria-label="Main navigation">
            {[
              ['library', '📚 Library'],
              ['prog', '📊 Progress']
            ].map(([k, l]) => (
              <button
                key={k}
                type="button"
                className={activeTab === k ? 'on' : ''}
                onClick={() => {
                  setRun(null)
                  setQuery('')
                  if (k === 'library') setLibView(null)
                  setTab(k)
                }}
              >
                {l}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="in">{renderMainContent()}</main>

      <ProfileModal
        open={profOpen}
        onClose={() => setProfOpen(false)}
        store={store}
        fileSync={fileSync}
        onSwitch={handleSwitchProfile}
        onCreate={handleCreateProfile}
        onRename={handleRenameProfile}
        onDelete={handleDeleteProfile}
        onImportProfile={handleImportProfile}
        onImportStore={handleImportStore}
      />
    </>
  )
}
