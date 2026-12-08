export const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1))
export const pk = a => a[r(0, a.length - 1)]
export const shuf = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1])
export const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a))

export const fr = (a, b) => {
  const g = gcd(a, b)
  return b / g === 1 ? '' + a / g : a / g + '/' + b / g
}

export const rat = (a, b) => {
  const g = gcd(a, b)
  return a / g + ':' + b / g
}

export const fa = n => (n < 2 ? 1 : n * fa(n - 1))

const fmtNum = v => {
  const n = +Number(v).toFixed(4)
  return Object.is(n, -0) ? 0 : n
}

export const mk = (q, a, e, u = '', diff = 'Medium') => {
  a = fmtNum(a)
  const s = new Set([a])
  const isInt = Number.isInteger(a)
  let k = 0
  while (s.size < 4 && k++ < 80) {
    let d
    if (a === 0) {
      d = pk([1, 2, 3, 4, 5, -1, 10])
    } else if (isInt) {
      const step = Math.max(1, Math.round(pk([1, 2, 3, 4, 5, 8, 10, Math.abs(a) * 0.1, Math.abs(a) * 0.2, Math.abs(a) * 0.25])))
      d = a + pk([-1, 1]) * step
    } else {
      d = fmtNum(a * pk([0.5, 0.8, 0.9, 1.1, 1.2, 1.25, 1.5, 2, 0.1, 10]))
    }
    if ((a >= 0 ? d >= 0 : true) && d !== a) s.add(d)
  }
  for (let j = 1; s.size < 4; j++) s.add(fmtNum(a + j * (isInt ? 3 : 1.5)))
  const o = shuf([...s])
  return [q, o.map(x => x + u), o.indexOf(a), e, diff]
}

export const mkS = (q, a, w, e, diff = 'Medium') => {
  const s = [...new Set([a, ...w])].slice(0, 4)
  for (const x of ['None of these', 'Cannot be determined', 'Data inadequate', 'Both A and B']) {
    if (s.length < 4 && !s.includes(x)) s.push(x)
  }
  const o = shuf(s)
  return [q, o, o.indexOf(a), e, diff]
}

export const bs = (n, l = 0) => n.toString(2).padStart(l, '0')
export const flip = s => {
  const i = r(0, s.length - 1)
  return s.slice(0, i) + (s[i] === '0' ? '1' : '0') + s.slice(i + 1)
}
export const hx = n => n.toString(16).toUpperCase()
