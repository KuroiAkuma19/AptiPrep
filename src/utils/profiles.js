const STORE_KEY = 'aptiprep:profiles:v1'
const LEGACY_KEY = 'aptiprep:v2'

export const AVATARS = ['🎓', '💻', '🚀', '🧠', '⚡', '🎯', '🦉', '🔥']

export function createProfileData({ id, name, avatar = '🎓', goal = '', att = {}, attP = {}, attM = {}, hist = [], cfg = { n: 20, tm: 1 }, seen = [] } = {}) {
  const now = Date.now()
  return {
    id: id || 'p_' + now.toString(36) + '_' + Math.random().toString(36).slice(2, 6),
    name: (name || 'Student').trim().slice(0, 32),
    avatar: AVATARS.includes(avatar) ? avatar : '🎓',
    goal: (goal || '').trim().slice(0, 48),
    createdAt: now,
    updatedAt: now,
    att: att && typeof att === 'object' ? att : {},
    attP: attP && typeof attP === 'object' ? attP : {},
    attM: attM && typeof attM === 'object' ? attM : {},
    hist: Array.isArray(hist) ? hist.slice(0, 40) : [],
    cfg: { n: [20, 30, 40, 50].includes(cfg?.n) ? cfg.n : 20, tm: cfg?.tm ? 1 : 0 },
    seen: Array.isArray(seen) ? seen.slice(-200) : []
  }
}

export function normalizeStore(raw) {
  if (!raw || typeof raw !== 'object' || !raw.profiles || typeof raw.profiles !== 'object') {
    return null
  }
  const profiles = {}
  for (const [key, val] of Object.entries(raw.profiles)) {
    if (val && typeof val === 'object') {
      const p = createProfileData({ ...val, id: val.id || key })
      if (val.createdAt) p.createdAt = val.createdAt
      if (val.updatedAt) p.updatedAt = val.updatedAt
      profiles[p.id] = p
    }
  }
  const ids = Object.keys(profiles)
  if (!ids.length) return null
  const activeId = profiles[raw.activeId] ? raw.activeId : ids[0]
  return { version: 1, activeId, profiles }
}

export function loadInitialStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY))
    const norm = normalizeStore(saved)
    if (norm) return norm
  } catch {
    // ignore corrupt localStorage
  }

  // Migrate legacy v2 progress if present
  let legacy = null
  try {
    legacy = JSON.parse(localStorage.getItem(LEGACY_KEY))
  } catch {
    legacy = null
  }

  const def = createProfileData({
    id: 'default',
    name: 'Default Profile',
    avatar: '🎓',
    goal: 'Placement Prep',
    att: legacy?.att || {},
    hist: legacy?.hist || [],
    cfg: legacy?.cfg || { n: 20, tm: 1 }
  })
  return { version: 1, activeId: def.id, profiles: { [def.id]: def } }
}

export function saveLocalStore(store) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store))
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchFileStore() {
  try {
    const res = await fetch('/api/profiles', { cache: 'no-store' })
    if (!res.ok) return { supported: false }
    const ct = res.headers.get('content-type') || ''
    if (!ct.includes('application/json')) return { supported: false }
    const data = await res.json()
    return { supported: true, exists: !!data.exists, store: normalizeStore(data.store) }
  } catch {
    return { supported: false }
  }
}

export async function pushFileStore(store) {
  try {
    const res = await fetch('/api/profiles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(store)
    })
    return res.ok
  } catch {
    return false
  }
}

const downloadJson = (filename, payload) => {
  const blob = new Blob([JSON.stringify(payload, null, 2) + '\n'], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function exportProfileJson(profile) {
  const slug = (profile.name || 'profile').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'profile'
  downloadJson(`aptiprep-${slug}.json`, {
    kind: 'aptiprep-profile',
    version: 1,
    exportedAt: new Date().toISOString(),
    profile
  })
}

export function exportAllProfilesJson(store) {
  downloadJson('aptiprep-all-profiles.json', {
    ...store,
    exportedAt: new Date().toISOString()
  })
}

export function parseImportedJson(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object') throw new Error('JSON must be an object.')

  // Full store backup
  if (data.profiles && typeof data.profiles === 'object') {
    const norm = normalizeStore(data)
    if (!norm) throw new Error('No valid profiles found in JSON file.')
    return { kind: 'store', store: norm }
  }

  // Single exported profile
  if (data.kind === 'aptiprep-profile' && data.profile && typeof data.profile === 'object') {
    return { kind: 'profile', profile: createProfileData({ ...data.profile, id: undefined }) }
  }

  // Raw single profile / legacy v2 progress
  if (data.att || data.hist || data.name) {
    return {
      kind: 'profile',
      profile: createProfileData({
        name: data.name || 'Imported Profile',
        avatar: data.avatar,
        goal: data.goal,
        att: data.att,
        attP: data.attP,
        attM: data.attM,
        hist: data.hist,
        cfg: data.cfg,
        seen: data.seen
      })
    }
  }

  throw new Error('Unrecognized AptiPrep JSON format.')
}

export function profileSummary(p) {
  let c = 0, t = 0
  Object.values(p.att || {}).forEach(x => {
    c += x.c || 0
    t += x.t || 0
  })
  return {
    answered: t,
    accuracy: t ? Math.round((100 * c) / t) : 0,
    mocks: (p.hist || []).length
  }
}
