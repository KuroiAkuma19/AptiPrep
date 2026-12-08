import { r, pk, shuf, gcd, fr, rat, fa, mk, mkS, bs, flip, hx } from './helpers.js'

const P2 = [[10, 15, 6], [12, 24, 8], [20, 30, 12], [6, 12, 4], [15, 30, 10], [30, 60, 20], [12, 36, 9], [10, 40, 8]]

// Practice generators (mix of foundational + intermediate company-style problems)
const G = {}

G['Percentages'] = () => {
  const t = r(0, 4)
  if (t === 0) {
    const p = pk([5, 10, 12, 15, 20, 25, 30, 40]), n = r(2, 40) * 20
    return mk(`What is ${p}% of ${n}?`, (p * n) / 100, `${n} × ${p}/100 = ${(p * n) / 100}.`, '', 'Easy')
  }
  if (t === 1) {
    const n = r(2, 20) * 20, p = pk([10, 20, 25, 30, 40]), v = (n * (100 + p)) / 100
    return mk(`A number increased by ${p}% becomes ${v}. What is the original number?`, n, `x × ${100 + p}/100 = ${v}, so x = ${n}.`, '', 'Easy')
  }
  if (t === 2) {
    const a = r(1, 15) * 20, p = pk([10, 20, 25, 50]), v = (a * p) / 100
    return mk(`${v} is what percent of ${a}?`, p, `${v}/${a} × 100 = ${p}%.`, '%', 'Easy')
  }
  if (t === 3) {
    const p = pk([10, 20, 25, 30])
    const base = r(2, 8) * 1000
    const v = Math.round(base * (1 + p / 100) * (1 - p / 100))
    return mk(`A town's population of ${base} increases by ${p}% in the first year and decreases by ${p}% in the second year. Population after 2 years?`, v, `Net factor = (1 + ${p}/100)(1 − ${p}/100) = ${(1 - (p * p) / 10000).toFixed(4)}; ${base} × net = ${v}.`, '', 'Medium')
  }
  // Pass marks gap problem
  const T = pk([300, 400, 500, 600, 800])
  const req = pk([35, 40, 45])
  const gotPct = req - pk([5, 10])
  const got = (T * gotPct) / 100
  const failBy = (T * req) / 100 - got
  return mk(`In a placement test, a candidate needs ${req}% marks to pass. A student scores ${got} marks and fails by ${failBy} marks. What are the maximum marks?`, T, `Pass marks = ${got} + ${failBy} = ${(T * req) / 100} = ${req}% of Total, so Total = ${T}.`, '', 'Medium')
}

G['Profit & Loss'] = () => {
  const t = r(0, 4), cp = r(2, 40) * 20, p = pk([10, 20, 25, 30])
  if (t === 0) return mk(`Cost price is ₹${cp} and profit is ${p}%. Find the selling price.`, (cp * (100 + p)) / 100, `${cp} × ${100 + p}/100.`, '', 'Easy')
  if (t === 1) {
    const sp = (cp * (100 + p)) / 100
    return mk(`An article is sold for ₹${sp} at a ${p}% profit. What is its cost price?`, cp, `CP = ${sp} × 100/${100 + p} = ${cp}.`, '', 'Easy')
  }
  if (t === 2) {
    const l = pk([10, 20, 25]), sp = (cp * (100 - l)) / 100
    return mk(`Bought for ₹${cp} and sold for ₹${sp}. Find the loss percentage.`, l, `Loss ${cp - sp} on ${cp} = ${l}%.`, '%', 'Easy')
  }
  if (t === 3) {
    const m = r(2, 30) * 50, d = pk([10, 20, 40])
    return mk(`Marked price is ₹${m} with a ${d}% discount. Selling price?`, (m * (100 - d)) / 100, `${m} × ${100 - d}/100.`, '', 'Easy')
  }
  // Markup + discount
  const base = pk([200, 400, 500, 800, 1000])
  const mkp = pk([20, 25, 40, 50]), disc = pk([10, 20])
  const net = ((100 + mkp) * (100 - disc)) / 100 - 100
  return mk(`A trader marks goods (CP ₹${base}) ${mkp}% above cost price and allows a ${disc}% discount. Find the net profit %.`, net, `SP factor = ${1 + mkp / 100} × ${1 - disc / 100} = ${((100 + mkp) * (100 - disc)) / 10000}, giving ${net}% profit.`, '%', 'Medium')
}

G['Time & Work'] = () => {
  const t = r(0, 3)
  if (t === 0) {
    const [a, b, c] = pk(P2)
    return mk(`A can complete a project in ${a} days and B in ${b} days. Working together, how many days will they take?`, c, `1/${a} + 1/${b} = 1/${c}.`, ' days', 'Easy')
  }
  if (t === 1) {
    const [a, b, c] = pk(P2)
    return mk(`A and B together finish a job in ${c} days; A alone takes ${a} days. How many days does B alone take?`, b, `1/${c} − 1/${a} = 1/${b}.`, ' days', 'Easy')
  }
  if (t === 2) {
    const m = pk([6, 8, 12, 15, 20]), d = pk([10, 12, 15, 18, 20, 24]), W = m * d
    const m2 = pk([4, 5, 6, 8, 10, 12, 15, 20, 24, 30].filter(x => W % x === 0 && x !== m))
    return mk(`${m} engineers finish a deployment in ${d} days. How many days would ${m2} engineers take at the same pace?`, W / m2, `${W} person-days ÷ ${m2} = ${W / m2}.`, ' days', 'Easy')
  }
  // Partial work then remaining
  const [a, b, c] = pk([[12, 18, 36], [10, 15, 30], [15, 20, 60], [20, 30, 60]])
  const k = r(2, Math.floor(c / (c / a + c / b)) - 1)
  const totalUnits = c
  const doneTogether = k * (totalUnits / a + totalUnits / b)
  const rem = totalUnits - doneTogether
  const bRate = totalUnits / b
  if (rem > 0 && rem % bRate === 0) {
    return mk(`A and B can separately complete a task in ${a} days and ${b} days. They work together for ${k} days and then A leaves. How many more days will B take to finish the remaining work?`, rem / bRate, `Total work = ${totalUnits} units (A=${totalUnits / a}/d, B=${bRate}/d). In ${k} days together: ${doneTogether} units. Remaining ${rem} ÷ ${bRate} = ${rem / bRate} days.`, ' days', 'Medium')
  }
  return mk(`A does a job in ${a} days, B in ${b} days. Together they take?`, +(a * b / (a + b)).toFixed(2), `ab/(a+b) = ${(a * b / (a + b)).toFixed(2)}.`, ' days', 'Easy')
}

G['Speed, Time & Distance'] = () => {
  const t = r(0, 4)
  if (t === 0) {
    const s = pk([18, 36, 54, 72, 90, 108])
    return mk(`Convert ${s} km/h to m/s.`, (s * 5) / 18, 'Multiply by 5/18.', ' m/s', 'Easy')
  }
  if (t === 1) {
    const v = pk([5, 10, 15, 20, 25, 30, 35])
    return mk(`Convert ${v} m/s to km/h.`, (v * 18) / 5, 'Multiply by 18/5.', ' km/h', 'Easy')
  }
  if (t === 2) {
    const s = r(4, 16) * 5, h = pk([1.5, 2, 2.5, 3, 4, 5])
    return mk(`A car travels at ${s} km/h for ${h} hours. Distance covered?`, s * h, `${s} × ${h} = ${s * h} km.`, ' km', 'Easy')
  }
  if (t === 3) {
    const [a, b, c] = pk([[40, 60, 48], [30, 60, 40], [20, 30, 24], [60, 90, 72], [40, 120, 60], [50, 75, 60], [30, 45, 36], [60, 120, 80]])
    return mk(`A commuter drives from A to B at ${a} km/h and returns along the same route at ${b} km/h. What is the average speed for the round trip?`, c, `Harmonic mean 2ab/(a+b) = ${c} km/h.`, ' km/h', 'Medium')
  }
  const a = r(3, 8) * 10, b = r(3, 8) * 10, h = r(2, 6)
  return mk(`Two cars start simultaneously from cities ${(a + b) * h} km apart and travel towards each other at ${a} km/h and ${b} km/h. After how many hours do they meet?`, h, `Relative speed = ${a + b} km/h; ${(a + b) * h}/${a + b} = ${h} h.`, ' h', 'Medium')
}

G['Ratio & Proportion'] = () => {
  const t = r(0, 3), [a, b] = pk([[2, 3], [3, 5], [4, 5], [1, 4], [3, 7], [2, 7], [5, 6]]), k = r(3, 40)
  if (t === 0) return mk(`Divide ₹${(a + b) * k} in the ratio ${a}:${b}. What is the larger share?`, Math.max(a, b) * k, `${Math.max(a, b)}/${a + b} × ${(a + b) * k}.`, '', 'Easy')
  if (t === 1) return mk(`Two numbers are in the ratio ${a}:${b} and their sum is ${(a + b) * k}. Find the smaller number.`, Math.min(a, b) * k, `1 part = ${k}, smaller = ${Math.min(a, b) * k}.`, '', 'Easy')
  if (t === 2) {
    const [p, q, s] = pk([[2, 3, 4], [3, 4, 5], [1, 2, 3], [2, 5, 3]])
    const m = r(2, 10)
    const tot = (p + q + s) * m
    return mk(`A sum of ₹${tot} is distributed among A, B, C in the ratio ${p}:${q}:${s}. How much more does C get than A?`, (s - p) * m, `1 part = ${tot}/${p + q + s} = ${m}. Difference = (${s}−${p}) × ${m} = ${(s - p) * m}.`, '', 'Medium')
  }
  const n = pk([4, 5, 6, 8, 10]), u = r(3, 25), n2 = r(2, 20) * 2 + 1
  return mk(`${n} notebooks cost ₹${n * u}. What is the cost of ${n2} notebooks?`, u * n2, `₹${u} each × ${n2}.`, '', 'Easy')
}

G['Problems on Numbers'] = () => {
  const t = r(0, 2)
  if (t === 0) {
    const x = r(8, 40), y = r(2, x - 1)
    return mk(`The sum of two numbers is ${x + y} and their difference is ${x - y}. Find their product.`, x * y, `Numbers are ${x} and ${y}; product = ${x * y}.`, '', 'Easy')
  }
  if (t === 1) {
    const x = r(2, 30), k = r(2, 6), m = r(1, 20)
    return mk(`${k} times a number minus ${m} equals ${k * x - m}. Find the number.`, x, `${k}x = ${k * x}, so x = ${x}.`, '', 'Easy')
  }
  const n = r(5, 60)
  return mk(`The sum of three consecutive integers is ${3 * n + 3}. What is the largest of the three?`, n + 2, `Numbers are ${n}, ${n + 1}, ${n + 2}.`, '', 'Easy')
}

G['H.C.F & L.C.M'] = () => {
  const t = r(0, 2)
  let a = r(4, 36), b = r(4, 36)
  while (a === b) b = r(4, 36)
  const g = gcd(a, b)
  if (t === 0) return mk(`Find the HCF of ${a} and ${b}.`, g, `Largest common factor is ${g}.`, '', 'Easy')
  if (t === 1) return mk(`Find the LCM of ${a} and ${b}.`, (a * b) / g, `${a} × ${b} ÷ HCF(${g}).`, '', 'Easy')
  const h = pk([2, 3, 4, 5, 6, 7]), l = h * r(2, 12)
  return mk(`The product of two numbers is ${h * l} and their HCF is ${h}. Find their LCM.`, l, 'LCM = product ÷ HCF.', '', 'Easy')
}

G['Decimal Fractions'] = () => {
  if (r(0, 1)) {
    const x = r(2, 9), y = r(2, 9)
    return mk(`${x / 10} × ${y / 100} = ?`, (x * y) / 1000, `${x} × ${y} = ${x * y}, shifted 3 decimal places.`, '', 'Easy')
  }
  const d = pk([0.2, 0.5, 0.25, 0.04, 0.05, 0.4]), q = r(2, 30)
  return mk(`${+(q * d).toFixed(2)} ÷ ${d} = ?`, q, `Quotient is ${q}.`, '', 'Easy')
}

G['Simplification'] = () => {
  const t = r(0, 2)
  if (t === 0) {
    const e = pk([2, 4, 5]), d = e * r(1, 6), a = r(5, 30), b = r(2, 9), c = r(2, 9)
    return mk(`${a} + ${b} × ${c} − ${d} ÷ ${e} = ?`, a + b * c - d / e, 'Apply BODMAS: multiplication & division before addition & subtraction.', '', 'Easy')
  }
  const x = r(6, 30), y = r(2, x - 2)
  if (t === 1) return mk(`(${x}² − ${y}²) ÷ (${x} − ${y}) = ?`, x + y, 'a² − b² = (a+b)(a−b).', '', 'Easy')
  return mk(`((${x} + ${y})² − (${x} − ${y})²) ÷ (${x} × ${y}) = ?`, 4, '(a+b)² − (a−b)² = 4ab, so dividing by ab leaves 4.', '', 'Medium')
}

G['Square & Cube Roots'] = () => {
  if (r(0, 1)) {
    const n = r(11, 50)
    return mk(`√${n * n} = ?`, n, `${n}² = ${n * n}.`, '', 'Easy')
  }
  const n = r(3, 16)
  return mk(`Cube root of ${n ** 3}?`, n, `${n}³ = ${n ** 3}.`, '', 'Easy')
}

G['Surds & Indices'] = () => {
  const t = r(0, 2), a = pk([2, 3]), m = r(4, 6), n = r(2, 3)
  if (t === 0) return mk(`${a}^${m} × ${a}^${n} = ?`, a ** (m + n), `Add the powers: ${a}^${m + n}.`, '', 'Easy')
  if (t === 1) return mk(`${a}^${m} ÷ ${a}^${n} = ?`, a ** (m - n), `Subtract the powers: ${a}^${m - n}.`, '', 'Easy')
  const b = r(2, 5), k = pk([2, 3, 4])
  return mk(`${b ** k}^(1/${k}) = ?`, b, `${b}^${k} = ${b ** k}.`, '', 'Easy')
}

G['Averages'] = () => {
  const t = r(0, 2)
  if (t === 0) {
    const a = r(25, 60), v = [r(a - 4, a + 4), r(a - 4, a + 4), r(a - 4, a + 4), r(a - 4, a + 4)]
    v.push(5 * a - v[0] - v[1] - v[2] - v[3])
    return mk(`Find the average of ${v.join(', ')}.`, a, `Sum is ${5 * a}; divide by 5.`, '', 'Easy')
  }
  const n = pk([5, 6, 8, 10]), A = r(15, 40)
  if (t === 1) {
    const B = A - r(1, 4), x = n * A - (n - 1) * B
    return mk(`The average of ${n} numbers is ${A}. One number is removed and the average of the remaining drops to ${B}. What was the removed number?`, x, `${n}×${A} − ${n - 1}×${B} = ${x}.`, '', 'Medium')
  }
  const B = A + r(1, 3), m = (n + 1) * B - n * A
  return mk(`The average score of ${n} students is ${A}. A new student scoring ${m} joins the batch. What is the new average?`, B, `(${n * A} + ${m}) / ${n + 1} = ${B}.`, '', 'Medium')
}

G['Problems on Ages'] = () => {
  const t = r(0, 2)
  if (t === 0) {
    const k = pk([2, 3, 4, 5]), s = r(5, 20)
    return mk(`A father is ${k} times his son's age and the sum of their ages is ${s * (k + 1)}. Find the son's age.`, s, `${k + 1} parts = ${s * (k + 1)}.`, ' years', 'Easy')
  }
  if (t === 1) {
    const d = r(20, 35), y = r(3, 10)
    return mk(`A father is ${d} years older than his son. In ${y} years he will be twice as old as his son. Son's present age?`, d - y, `s + ${d} + ${y} = 2(s + ${y}) ⇒ s = ${d - y}.`, ' years', 'Medium')
  }
  const [a, b] = pk([[3, 4], [2, 3], [4, 5], [3, 5], [5, 6]]), k = r(4, 12)
  return mk(`Present ages of A and B are in ratio ${a}:${b}. A is ${a * k} years old. Find B's age.`, b * k, `1 part = ${k}.`, ' years', 'Easy')
}

G['Chain Rule'] = () => {
  if (r(0, 1)) {
    const m = pk([6, 8, 12, 15, 20]), d = pk([10, 12, 15, 18, 20, 24]), W = m * d
    const m2 = pk([4, 5, 6, 8, 10, 12, 15, 20, 24, 30].filter(x => W % x === 0 && x !== m))
    return mk(`${m} workers dig a trench in ${d} days. How many days will ${m2} workers take?`, W / m2, `${W} worker-days ÷ ${m2}.`, ' days', 'Easy')
  }
  const m = r(2, 8) * 2, d = r(2, 9), q = r(2, 9), m2 = r(2, 8) * 3, d2 = r(2, 9)
  return mk(`${m} machines assemble ${m * d * q} units in ${d} days. How many units will ${m2} machines assemble in ${d2} days?`, q * m2 * d2, `Each machine makes ${q} units/day.`, '', 'Medium')
}

G['Pipes & Cisterns'] = () => {
  if (r(0, 1)) {
    const [a, b, c] = pk(P2)
    return mk(`Pipe A fills a tank in ${a} h and B in ${b} h. Both open together fill it in?`, c, `1/${a} + 1/${b} = 1/${c}.`, ' h', 'Easy')
  }
  const [a, b, c] = pk([[6, 12, 12], [4, 12, 6], [10, 15, 30], [12, 18, 36], [6, 9, 18], [8, 24, 12]])
  return mk(`Pipe A fills a tank in ${a} h; drain B empties it in ${b} h. If both are open, time to fill?`, c, `1/${a} − 1/${b} = 1/${c}.`, ' h', 'Medium')
}

G['Boats & Streams'] = () => {
  const t = r(0, 3), b = r(8, 20), s = r(2, 6)
  if (t === 0) return mk(`Boat speed in still water is ${b} km/h, stream is ${s} km/h. Downstream speed?`, b + s, `${b} + ${s}.`, ' km/h', 'Easy')
  if (t === 1) return mk(`Boat speed in still water is ${b} km/h, stream is ${s} km/h. Upstream speed?`, b - s, `${b} − ${s}.`, ' km/h', 'Easy')
  if (t === 2) return mk(`Downstream speed is ${b + s} km/h and upstream is ${b - s} km/h. Stream speed?`, s, `(${b + s} − ${b - s})/2.`, ' km/h', 'Easy')
  const h = r(2, 6)
  return mk(`A boat moves at ${b} km/h in still water and stream speed is ${s} km/h. Time to travel ${(b + s) * h} km downstream?`, h, `${(b + s) * h} / (${b} + ${s}) = ${h} h.`, ' h', 'Easy')
}

G['Alligation & Mixture'] = () => {
  const c = r(10, 40), k = r(1, 8)
  if (r(0, 1)) return mk(`Rice at ₹${c}/kg and ₹${c + 2 * k}/kg are mixed in equal quantities. Price per kg of the mixture?`, c + k, 'Average of the two prices.', '', 'Easy')
  const d = pk([2, 4, 5, 10]), m = c + d * r(1, 2), c2 = m + d * r(1, 3)
  return mkS(`In what ratio must sugar at ₹${c}/kg and ₹${c2}/kg be mixed to get a mixture worth ₹${m}/kg?`, rat(c2 - m, m - c), [rat(m - c, c2 - m), rat(c2 - m, c2 - c), rat(c2 - c, m - c)], `(${c2}−${m}):(${m}−${c}).`, 'Medium')
}

G['Simple Interest'] = () => {
  const t = r(0, 3), P = r(2, 50) * 100, R = pk([5, 6, 8, 10, 12]), Y = r(2, 5), I = (P * R * Y) / 100
  if (t === 0) return mk(`Simple interest on ₹${P} at ${R}% p.a. for ${Y} years?`, I, `${P} × ${R} × ${Y} / 100.`, '', 'Easy')
  if (t === 1) return mk(`Simple interest on ₹${P} for ${Y} years is ₹${I}. Rate per annum?`, R, `Rate = ${I}×100 / (${P}×${Y}).`, '%', 'Easy')
  if (t === 2) return mk(`₹${P} earns ₹${I} simple interest at ${R}% p.a. Time in years?`, Y, `Time = ${I}×100 / (${P}×${R}).`, ' years', 'Easy')
  return mk(`Total amount after ${Y} years on ₹${P} at ${R}% p.a. simple interest?`, P + I, `${P} + ${I}.`, '', 'Easy')
}

G['Compound Interest'] = () => {
  const P = pk([2000, 4000, 5000, 8000, 10000, 20000]), R = pk([5, 10, 20])
  const A = +(P * (1 + R / 100) ** 2).toFixed(2)
  return r(0, 1)
    ? mk(`Compound interest on ₹${P} at ${R}% p.a. compounded annually for 2 years?`, +(A - P).toFixed(2), `Amount ${A} − ${P}.`, '', 'Medium')
    : mk(`Final amount of ₹${P} at ${R}% compounded annually for 2 years?`, A, `${P} × (1 + ${R}/100)².`, '', 'Easy')
}

G['Partnership'] = () => {
  const a = r(2, 9), b = r(2, 9), q = r(2, 9)
  return mk(`A and B invest ₹${a * 1000} and ₹${b * 1000} respectively. Total profit is ₹${(a + b) * q * 100}. Find A's share.`, a * q * 100, `Profit split in ratio ${a}:${b}.`, '', 'Easy')
}

G['Problems on Trains'] = () => {
  const t = r(0, 2)
  if (t === 0) {
    const v = pk([10, 15, 20, 25, 30]), s = r(5, 15)
    return mk(`A ${v * s} m train passes a pole in ${s} s. Speed in km/h?`, (v * 18) / 5, `${v} m/s × 18/5.`, ' km/h', 'Easy')
  }
  if (t === 1) {
    const v = pk([10, 15, 20, 25]), s = r(10, 30), W = v * s, L = 10 * r(5, 9)
    return mk(`A ${L} m train at ${v} m/s crosses a ${W - L} m platform in how many seconds?`, s, `(${L} + ${W - L}) / ${v}.`, ' s', 'Easy')
  }
  const S = pk([72, 90, 108, 126, 144]), rel = (S * 5) / 18, s = r(3, 12), W = rel * s
  const L = 10 * r(2, Math.floor(W / 20)), v1 = r(Math.ceil(S / 3), Math.floor(S / 2))
  return mk(`Two trains of lengths ${L} m and ${W - L} m run in opposite directions at ${v1} km/h and ${S - v1} km/h. Time to cross each other completely?`, s, `Relative speed = ${S} km/h = ${rel} m/s; ${W}/${rel} = ${s} s.`, ' s', 'Medium')
}

G['Races & Games'] = () => {
  if (r(0, 1)) {
    const R = pk([100, 200, 500, 1000]), m = pk([10, 20, 25, 50])
    return mk(`In a ${R} m race A beats B by ${m} m. When A finishes, how far has B run?`, R - m, `${R} − ${m}.`, ' m', 'Easy')
  }
  const R = pk([100, 200, 400, 1000]), d = pk([10, 20, 40, 50]), va = pk([5, 8, 10, 12])
  return mk(`In a ${R} m race A runs at ${va} m/s and beats B by ${d} m. Find B's speed.`, (va * (R - d)) / R, `${va} × ${R - d}/${R}.`, ' m/s', 'Medium')
}

G['Calendar'] = () => {
  const D = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  if (r(0, 1)) {
    const s = r(0, 6), n = r(10, 200), a = D[(s + n) % 7]
    return mkS(`Today is ${D[s]}. What day will it be after ${n} days?`, a, shuf(D.filter(x => x !== a)).slice(0, 3), `${n} mod 7 = ${n % 7}; move ${n % 7} days forward.`, 'Easy')
  }
  const y = r(2, 20)
  return mk(`How many odd days are there in ${y} consecutive ordinary (non-leap) years?`, y % 7, `Each ordinary year has 1 odd day; ${y} mod 7 = ${y % 7}.`, '', 'Easy')
}

G['Clock'] = () => {
  const h = r(1, 11), m = pk([0, 10, 20, 30, 40, 50])
  const x = Math.abs(30 * h - 5.5 * m), a = Math.min(x, 360 - x)
  return mk(`Smaller angle between the hands of a clock at ${h}:${m ? m : '00'}?`, a, `|30×${h} − 5.5×${m}| = ${x}°${x > 180 ? `; smaller angle = ${a}°` : ''}.`, '°', 'Medium')
}

G['Area'] = () => {
  const t = r(0, 3)
  if (t === 0) {
    const b = 2 * r(3, 15), h = r(4, 20)
    return mk(`Area of a triangle with base ${b} cm and height ${h} cm?`, (b * h) / 2, `½ × ${b} × ${h}.`, '', 'Easy')
  }
  if (t === 1) {
    const R = pk([7, 14, 21])
    return mk(`Area of a circle of radius ${R} (π = 22/7)?`, (22 * R * R) / 7, `22/7 × ${R}².`, '', 'Easy')
  }
  if (t === 2) {
    const l = r(6, 30), b = r(3, l - 1)
    return mk(`Perimeter of a rectangle ${l} × ${b}?`, 2 * (l + b), '2(l + b).', '', 'Easy')
  }
  const n = r(4, 25)
  return mk(`A square has area ${n * n}. Its perimeter?`, 4 * n, `Side is ${n}.`, '', 'Easy')
}

G['Volume & Surface Area'] = () => {
  const t = r(0, 3), a = r(3, 15)
  if (t === 0) return mk(`Volume of a cube of side ${a}?`, a ** 3, `${a}³.`, '', 'Easy')
  if (t === 1) return mk(`Total surface area of a cube of side ${a}?`, 6 * a * a, '6a².', '', 'Easy')
  if (t === 2) {
    const b = r(3, 12), h = r(2, 10)
    return mk(`Volume of a cuboid ${a} × ${b} × ${h}?`, a * b * h, 'l × b × h.', '', 'Easy')
  }
  const R = pk([7, 14]), h = r(2, 15)
  return mk(`Volume of a cylinder with radius ${R} and height ${h} (π = 22/7)?`, (22 * R * R * h) / 7, `22/7 × ${R}² × ${h}.`, '', 'Easy')
}

G['Permutation & Combination'] = () => {
  const t = r(0, 3), n = r(5, 10), k = r(2, 3)
  if (t === 0) return mk(`${n}P${k} = ?`, fa(n) / fa(n - k), 'n! / (n − r)!', '', 'Easy')
  if (t === 1) return mk(`${n}C${k} = ?`, fa(n) / fa(n - k) / fa(k), 'n! / (r!(n − r)!)', '', 'Easy')
  if (t === 2) {
    const m = r(3, 7)
    return mk(`In how many ways can ${m} people sit in a row?`, fa(m), `${m}! = ${fa(m)}.`, '', 'Easy')
  }
  return mk(`Choose a committee of ${k} from ${n} people. Number of ways?`, fa(n) / fa(n - k) / fa(k), `${n}C${k}.`, '', 'Easy')
}

G['Probability'] = () => {
  const t = r(0, 2)
  if (t === 0) {
    const a = r(2, 9), b = r(2, 9)
    return mkS(`A bag has ${a} red and ${b} blue balls. Probability of drawing a red ball?`, fr(a, a + b), [fr(b, a + b), fr(a, b), fr(1, a + b)], `${a} favourable out of ${a + b}.`, 'Easy')
  }
  if (t === 1) {
    const k = r(1, 4)
    return mkS(`Probability of getting a number greater than ${k} on a fair die?`, fr(6 - k, 6), [fr(k, 6), fr(1, 6), fr(6 - k, k)], `${6 - k} favourable out of 6.`, 'Easy')
  }
  const n = r(2, 4)
  return mkS(`${n} fair coins are tossed. Probability that all are heads?`, fr(1, 2 ** n), [fr(1, 2 ** (n - 1)), fr(1, n), fr(n, 2 ** n)], `(1/2)^${n}.`, 'Easy')
}

G['Logarithms'] = () => {
  if (r(0, 1)) {
    const b = pk([2, 3, 5, 10]), n = r(2, 5)
    return mk(`log to base ${b} of ${b ** n} = ?`, n, `${b}^${n} = ${b ** n}.`, '', 'Easy')
  }
  const [x, y] = pk([[2, 50], [4, 25], [5, 20], [10, 100], [2, 5], [25, 40], [20, 50]])
  return mk(`log₁₀ ${x} + log₁₀ ${y} = ?`, Math.round(Math.log10(x * y)), `log(${x}×${y}) = log ${x * y}.`, '', 'Easy')
}

G['Stocks & Shares'] = () => {
  const n = r(2, 20) * 50, f = pk([10, 50, 100]), d = pk([5, 8, 10, 12, 15])
  if (r(0, 1)) return mk(`Annual dividend on ${n} shares of face value ₹${f} at ${d}%?`, (n * f * d) / 100, `${n} × ${f} × ${d}/100.`, '', 'Easy')
  const p = r(5, 40)
  return mk(`Cost of ${n} shares of face value ₹${f} bought at ₹${p} premium?`, n * (f + p), `${n} × ${f + p}.`, '', 'Easy')
}

G['True Discount'] = () => {
  const P = r(2, 20) * 100, R = pk([5, 10, 20]), A = (P * (100 + R)) / 100, t = r(0, 2)
  if (t === 0) return mk(`Sum due 1 year hence is ₹${A} at ${R}% simple interest. Present worth?`, P, `${A} × 100/${100 + R}.`, '', 'Easy')
  if (t === 1) return mk(`True discount on ₹${A} due 1 year hence at ${R}%?`, A - P, `${A} − ${P}.`, '', 'Easy')
  return mk(`True discount is ₹${P} (1 year, ${R}%). Find BD − TD (the interest on TD).`, (P * R) / 100, `${R}% of ${P}.`, '', 'Medium')
}

G['Banker’s Discount'] = () => {
  const A = r(2, 20) * 100, R = pk([5, 10, 20]), t = r(1, 2)
  return mk(`Banker's discount on ₹${A} due ${t} year${t > 1 ? 's' : ''} hence at ${R}% p.a.?`, (A * R * t) / 100, 'BD is the simple interest on the face value.', '', 'Easy')
}

G['Height & Distance'] = () => {
  const d = r(2, 12) * 10, t = r(0, 2)
  if (t === 0) return mk(`Angle of elevation is 45° from ${d} m away. Height of the tower?`, d, 'tan 45° = 1.', ' m', 'Easy')
  if (t === 1) return mk(`From a point ${d}√3 m away the angle of elevation is 30°. Height of the tower?`, d, `h = ${d}√3 × tan 30° = ${d}.`, ' m', 'Medium')
  return mkS(`Angle of elevation is 60° from ${d} m away. Height of the tower?`, `${d}√3 m`, [`${d} m`, `${d}√2 m`, `${d * 2} m`], `h = ${d} × tan 60° = ${d}√3.`, 'Medium')
}

G['Odd Man Out'] = () => {
  const t = r(0, 2)
  const pr = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
  const co = [9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51]
  let o, x, w
  if (t === 0) {
    o = shuf(pr).slice(0, 3); x = pk(co); w = `${x} is composite; the rest are prime.`
  } else if (t === 1) {
    o = shuf([2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24]).slice(0, 3); x = pk([3, 5, 7, 9, 11, 13, 15, 17]); w = `${x} is odd; the rest are even.`
  } else {
    o = shuf([4, 9, 16, 25, 36, 49, 64, 81, 100]).slice(0, 3); x = pk([8, 12, 20, 30, 40, 50, 60]); w = `${x} is not a perfect square.`
  }
  const l = shuf([...o, x])
  return [`Odd one out: ${l.join(', ')}`, l.map(String), l.indexOf(x), w, 'Easy']
}

G['Reasoning & Series'] = () => {
  const t = r(0, 3)
  let s = [], e = ''
  if (t === 0) {
    const a = r(2, 20), d = r(2, 9)
    s = [0, 1, 2, 3, 4, 5].map(i => a + d * i); e = `Add ${d} each time.`
  } else if (t === 1) {
    const a = r(1, 5), q = pk([2, 3])
    s = [0, 1, 2, 3, 4, 5].map(i => a * q ** i); e = `Multiply by ${q} each time.`
  } else if (t === 2) {
    const a = r(1, 10), d = r(1, 4), k = r(1, 3)
    s = [a]
    for (let i = 0; i < 5; i++) s.push(s[i] + d + k * i)
    e = `Differences grow by ${k}: ${d}, ${d + k}, ${d + 2 * k}...`
  } else {
    const n = r(2, 9), c = r(0, 5)
    s = [0, 1, 2, 3, 4, 5].map(i => (n + i) ** 2 + c)
    e = `Squares of ${n}, ${n + 1}, ... plus ${c}.`
  }
  return mk(`Next term in the series: ${s.slice(0, 5).join(', ')}, ?`, s[5], e, '', t >= 2 ? 'Medium' : 'Easy')
}

G['Logical Reasoning'] = () => {
  const D = ['North', 'East', 'South', 'West']
  if (r(0, 1)) {
    const s = r(0, 3), n = r(2, 3), tx = []
    let d = s
    for (let i = 0; i < n; i++) {
      const R = r(0, 1)
      d = (d + (R ? 1 : 3)) % 4
      tx.push(R ? 'right' : 'left')
    }
    return mkS(`You face ${D[s]} and turn ${tx.join(', then ')}. Which direction do you face now?`, D[d], D.filter(x => x !== D[d]), 'Right = 90° clockwise, left = 90° anticlockwise.', 'Easy')
  }
  const W = ['CAT', 'DOG', 'SUN', 'MAP', 'BAT', 'FAN', 'PEN', 'BOX', 'RAT', 'JAR', 'TOP', 'HEN']
  const w = pk(W)
  let w2 = pk(W)
  while (w2 === w) w2 = pk(W)
  const k = r(1, 3)
  const sh = (x, k2) => x.split('').map(c => String.fromCharCode(((c.charCodeAt(0) - 65 + k2 + 26) % 26) + 65)).join('')
  return mkS(`In a code language, ${w} is written as ${sh(w, k)}. How is ${w2} written?`, sh(w2, k), [sh(w2, k + 1), sh(w2, k - 1), sh(w2, -k)], `Each letter shifts ${k} place(s) forward.`, 'Easy')
}

G['Data Interpretation'] = () => {
  const t = r(0, 3)
  if (t === 0) {
    const a = r(3, 12) * 10, b = r(3, 12) * 10, c = r(3, 12) * 10, s = a + b + c, x = s % 3 ? s + (3 - (s % 3)) : s
    return mk(`Sales (₹ lakh): Jan ${a}, Feb ${b}, Mar ${c + (x - s)}. Average monthly sales?`, x / 3, `Total ${x} ÷ 3.`, '', 'Easy')
  }
  if (t === 1) {
    const a = r(1, 15) * 20, p = pk([10, 20, 25, 50])
    return mk(`Production: 2019 = ${a} units, 2020 = ${(a * (100 + p)) / 100} units. Percentage increase?`, p, `Increase ${(a * p) / 100} on ${a}.`, '%', 'Easy')
  }
  if (t === 2) {
    const g = pk([36, 54, 72, 90, 108, 126, 144, 180])
    return mk(`In a pie chart, a sector of ${g}° represents what percentage?`, g / 3.6, `${g}/360 × 100.`, '%', 'Easy')
  }
  const n1 = pk([20, 30, 40, 50]), p1 = pk([40, 50, 60, 80]), n2 = pk([20, 30, 40, 50]), p2 = pk([40, 50, 60, 80])
  return mk(`Class A has ${n1} students (${p1}% pass), Class B has ${n2} (${p2}% pass). Total students passed?`, (n1 * p1) / 100 + (n2 * p2) / 100, `${(n1 * p1) / 100} + ${(n2 * p2) / 100}.`, '', 'Easy')
}

const V = [
  ['Abundant', 'Plentiful', 'Scarce'], ['Brave', 'Courageous', 'Cowardly'], ['Rapid', 'Swift', 'Slow'],
  ['Ancient', 'Old', 'Modern'], ['Genuine', 'Authentic', 'Fake'], ['Huge', 'Enormous', 'Tiny'],
  ['Happy', 'Joyful', 'Sad'], ['Difficult', 'Hard', 'Easy'], ['Begin', 'Start', 'End'],
  ['Silent', 'Quiet', 'Noisy'], ['Strong', 'Powerful', 'Weak'], ['Rich', 'Wealthy', 'Poor'],
  ['Smart', 'Clever', 'Foolish'], ['Increase', 'Grow', 'Decrease'], ['Victory', 'Triumph', 'Defeat'],
  ['Honest', 'Truthful', 'Dishonest'], ['Expand', 'Enlarge', 'Shrink'], ['Permit', 'Allow', 'Forbid'],
  ['Fragile', 'Delicate', 'Sturdy'], ['Generous', 'Charitable', 'Selfish']
]
G['Verbal Ability'] = () => {
  const e = pk(V), y = r(0, 1), o = shuf(V.filter(x => x !== e)).slice(0, 3)
  return mkS(`${y ? 'Synonym' : 'Antonym'} of ${e[0].toUpperCase()}?`, e[y ? 1 : 2], o.map(x => x[y ? 1 : 2]), `${e[0]} ≈ ${e[1]}; opposite: ${e[2]}.`, 'Easy')
}

G['Number Systems & Logic'] = () => {
  const t = r(0, 4)
  if (t === 0) {
    const n = r(5, 63)
    return mkS(`Convert decimal ${n} to binary.`, bs(n), [flip(bs(n)), flip(bs(n)), bs(n + 1)], 'Repeated division by 2.', 'Easy')
  }
  if (t === 1) {
    const n = r(5, 63)
    return mk(`Convert binary ${bs(n)} to decimal.`, n, 'Add the place values of the 1 bits.', '', 'Easy')
  }
  if (t === 2) {
    const n = r(16, 255)
    return mkS(`Convert decimal ${n} to hexadecimal.`, hx(n), [hx(n + 1), hx(n - 1), hx(n + 16)], 'Divide by 16 repeatedly.', 'Easy')
  }
  if (t === 3) {
    const k = r(1, 100)
    return mkS(`8-bit two's complement of −${k}?`, bs(256 - k, 8), [flip(bs(256 - k, 8)), bs(k, 8), bs(255 - k, 8)], `Invert the bits of ${k} and add 1.`, 'Medium')
  }
  const n = r(16, 255)
  return mk(`Convert hexadecimal ${hx(n)} to decimal.`, n, 'Multiply digits by powers of 16.', '', 'Easy')
}

G['Data Structures & Algorithms'] = () => {
  const t = r(0, 4), [a, b, c] = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9])
  if (t === 0) return mk(`Push ${a}, ${b}, ${c} onto an empty stack, then pop once. What is on top?`, b, 'Pop removes the last pushed element.', '', 'Easy')
  if (t === 1) return mk(`Enqueue ${a}, ${b}, ${c} into an empty queue, then dequeue once. What is at the front?`, b, 'FIFO: the first element leaves.', '', 'Easy')
  if (t === 2) {
    const L = r(2, 7)
    return mk(`Maximum nodes at level ${L} of a binary tree (root at level 0)?`, 2 ** L, `2^${L}.`, '', 'Easy')
  }
  if (t === 3) {
    const n = r(5, 40)
    return mk(`A full binary tree has ${n} leaf nodes. Number of internal nodes?`, n - 1, 'Internal nodes = leaves − 1.', '', 'Medium')
  }
  const k = r(3, 10)
  return mk(`Worst-case comparisons in binary search over ${2 ** k} sorted elements?`, k + 1, `⌊log₂(${2 ** k})⌋ + 1 = ${k + 1}.`, '', 'Medium')
}

G['C Programming'] = () => {
  const t = r(0, 6), a = r(10, 99), b = r(2, 9)
  if (t === 0) return mk(`int a = ${a}, b = ${b};\nWhat is the value of a / b?`, Math.floor(a / b), 'Integer division truncates towards zero.', '', 'Easy')
  if (t === 1) return mk(`int a = ${a}, b = ${b};\nWhat is the value of a % b?`, a % b, 'Remainder after division.', '', 'Easy')
  if (t === 2) {
    const k = r(1, 4)
    return mk(`What is the value of ${b} << ${k}?`, b << k, `Shifting left by ${k} multiplies by 2^${k}.`, '', 'Easy')
  }
  if (t === 3) return mk(`What is the value of ${a} & ${b}?`, a & b, 'Bitwise AND.', '', 'Medium')
  if (t === 4) return mk(`What is the value of ${a} ^ ${b}?`, a ^ b, 'Bitwise XOR.', '', 'Medium')
  if (t === 5) {
    const n = r(4, 20)
    return mk(`int sum = 0;\nfor (int i = 1; i <= ${n}; i++) sum += i;\nWhat is the final value of sum?`, (n * (n + 1)) / 2, `n(n+1)/2 = ${(n * (n + 1)) / 2}.`, '', 'Easy')
  }
  const c = r(2, 5)
  return mk(`int x = ${a};\nx += ${b};\nx *= ${c};\nWhat is the final value of x?`, (a + b) * c, `(${a} + ${b}) × ${c}.`, '', 'Easy')
}

G['Web, JS & Python'] = () => {
  const t = r(0, 5), a = r(2, 9), b = r(2, 9)
  if (t === 0) return mk(`Python: len([1, 2, 3] * ${a})?`, 3 * a, 'List repetition multiplies the length.', '', 'Easy')
  if (t === 1) return mk(`Python: ${a * b + r(0, b - 1)} // ${b}?`, a, 'Floor division.', '', 'Easy')
  if (t === 2) {
    const e = r(2, 4)
    return mk(`Python: ${a} ** ${e}?`, a ** e, `${a} raised to ${e}.`, '', 'Easy')
  }
  if (t === 3) {
    const s = r(0, 5), st = r(2, 4), n = r(3, 8)
    return mk(`Python: len(range(${s}, ${s + st * n - r(0, st - 1)}, ${st}))?`, n, `Steps of ${st} from ${s}.`, '', 'Medium')
  }
  if (t === 4) return mkS(`JavaScript: '${a}' + ${b} evaluates to?`, `${a}${b}`, [`${a + b}`, 'NaN', `${a - b}`], '+ with a string concatenates.', 'Easy')
  return mk(`JavaScript: '${a + b}' - ${b} evaluates to?`, a, '- coerces the string to a number.', '', 'Easy')
}

G['Operating Systems'] = () => {
  if (r(0, 1)) {
    let x, y, z
    do { x = r(2, 12); y = r(2, 12); z = r(2, 12) } while ((2 * x + y) % 3)
    return mk(`In FCFS scheduling, three processes arrive at t = 0 with burst times ${x}, ${y}, ${z} ms. Average waiting time?`, (2 * x + y) / 3, `Waits are 0, ${x}, ${x + y}; sum ${2 * x + y} ÷ 3.`, ' ms', 'Medium')
  }
  const m = r(12, 20), p = r(8, 11)
  return mk(`Logical address space is ${2 ** m} bytes and page size is ${2 ** p} bytes. Number of pages?`, 2 ** (m - p), `2^${m} / 2^${p} = 2^${m - p}.`, '', 'Medium')
}

G['Computer Networks'] = () => {
  const t = r(0, 2)
  if (t === 0) {
    const n = r(24, 30)
    return mk(`Usable host addresses in a /${n} IPv4 subnet?`, 2 ** (32 - n) - 2, `2^${32 - n} − 2.`, '', 'Medium')
  }
  if (t === 1) {
    const o = r(1, 239), c = o < 128 ? 'A' : o < 192 ? 'B' : o < 224 ? 'C' : 'D'
    return mkS(`An IPv4 address starts with ${o}. Its classful network class?`, c, ['A', 'B', 'C', 'D'].filter(x => x !== c), 'A: 1–127, B: 128–191, C: 192–223, D: 224–239.', 'Easy')
  }
  const n = r(16, 30)
  return mk(`Number of host bits in a /${n} IPv4 network?`, 32 - n, `32 − ${n}.`, '', 'Easy')
}

G['DBMS & SQL'] = () => {
  const t = r(0, 2), m = r(3, 20), n = r(3, 20)
  if (t === 0) return mk(`Table A has ${m} rows and Table B has ${n} rows. Rows in A CROSS JOIN B?`, m * n, 'Cartesian product: m × n.', '', 'Easy')
  if (t === 1) {
    const l = r(2, 15)
    return mk(`SELECT * FROM orders LIMIT ${l}; the table has ${n} rows. Rows returned?`, Math.min(l, n), 'At most LIMIT, fewer if the table is smaller.', '', 'Easy')
  }
  const p = r(1, Math.min(m, n) - 1)
  return mk(`Tables with ${m} and ${n} rows share ${p} identical rows. Rows returned by their UNION?`, m + n - p, 'UNION removes duplicates: m + n − common.', '', 'Medium')
}

// =========================================================================
// MOCK-ONLY GENERATORS (MG): Company-level multi-step scenarios, distinct from G
// =========================================================================
const MG = {}

MG['Percentages'] = () => {
  const t = r(0, 4)
  if (t === 0) {
    // Election with abstainers & invalid votes
    const total = pk([10000, 20000, 25000, 40000, 50000])
    const castPct = pk([80, 90])
    const invPct = pk([10, 20])
    const winPct = pk([55, 60, 65])
    const valid = (total * castPct / 100) * (100 - invPct) / 100
    const diff = Math.round(valid * (2 * winPct - 100) / 100)
    return mk(`In a corporate union election of ${total} registered members, ${100 - castPct}% did not cast their vote and ${invPct}% of the polled votes were declared invalid. The winning candidate secured ${winPct}% of the valid votes. By what margin of votes did the winner defeat the sole opponent?`, diff, `Polled = ${total * castPct / 100}; Valid = ${valid}. Margin = (${winPct}% − ${100 - winPct}%) = ${2 * winPct - 100}% of ${valid} = ${diff}.`, '', 'Hard')
  }
  if (t === 1) {
    // Two candidates pass/fail comparison
    const T = pk([400, 500, 600, 800, 1000])
    const p1 = pk([25, 30]), p2 = pk([45, 50]), passPct = pk([35, 40])
    const failBy = (T * (passPct - p1)) / 100
    const aboveBy = (T * (p2 - passPct)) / 100
    return mk(`In an aptitude assessment, Candidate A scored ${p1}% and failed by ${failBy} marks, while Candidate B scored ${p2}% and got ${aboveBy} marks more than the passing threshold. What is the passing score (in marks)?`, (T * passPct) / 100, `(${p2}% − ${p1}%) of Max = ${failBy + aboveBy} ⇒ Max = ${T}. Pass score = ${passPct}% of ${T} = ${(T * passPct) / 100}.`, '', 'Hard')
  }
  if (t === 2) {
    // Income, expenditure & savings change
    const inc = pk([20000, 25000, 30000, 40000])
    const expPct = pk([60, 70, 75, 80])
    const incUp = pk([10, 20]), expUp = pk([10, 20])
    const oldSav = (inc * (100 - expPct)) / 100
    const newInc = (inc * (100 + incUp)) / 100
    const newExp = ((inc * expPct) / 100) * (100 + expUp) / 100
    const newSav = newInc - newExp
    const savPct = +(((newSav - oldSav) / oldSav) * 100).toFixed(2)
    return mk(`An engineer spends ${expPct}% of her monthly salary of ₹${inc}. When her salary rises by ${incUp}%, her monthly expenditure also rises by ${expUp}%. By what percentage do her monthly savings increase?`, savPct, `Old savings = ₹${oldSav}. New income = ₹${newInc}, new exp = ₹${newExp}, new savings = ₹${newSav}. Increase = ${savPct}%.`, '%', 'Hard')
  }
  if (t === 3) {
    // Successive price changes + consumption adjustment
    const p = pk([25, 20, 60])
    const red = +((p / (100 + p)) * 100).toFixed(2)
    return mk(`Fuel prices surge by ${p}%. By what percentage must a logistics fleet cut its fuel consumption so that total monthly fuel expenditure rises by 0%?`, red, `Reduction = ${p}/(100 + ${p}) × 100 = ${red}%.`, '%', 'Medium')
  }
  // Machine depreciation over 3 years
  const P = pk([100000, 200000, 500000]), rate = 10
  const val = Math.round(P * 0.9 * 0.9 * 0.9)
  return mk(`A server rack bought for ₹${P} depreciates by ${rate}% annually on its diminishing value. What is its value after 3 years?`, val, `${P} × (0.9)³ = ₹${val}.`, '', 'Medium')
}

MG['Profit & Loss'] = () => {
  const t = r(0, 3)
  if (t === 0) {
    // Dishonest dealer: marks up + uses false weight
    const mkp = pk([20, 25, 30, 50])
    const wt = pk([800, 750, 900])
    const gain = +((((100 + mkp) / 100) * (1000 / wt) - 1) * 100).toFixed(2)
    return mk(`A dishonest merchant marks his goods ${mkp}% above cost price and simultaneously uses a faulty ${wt} g weight instead of 1 kg. What is his actual profit percentage?`, gain, `Effective factor = ${(100 + mkp) / 100} × (1000/${wt}) = ${(((100 + mkp) / 100) * (1000 / wt)).toFixed(4)} ⇒ ${gain}% profit.`, '%', 'Hard')
  }
  if (t === 1) {
    // Sold at L% loss, if sold for X more would gain G%
    const cp = pk([400, 500, 800, 1000, 1200, 1500])
    const l = pk([5, 10, 15]), g = pk([10, 15, 20])
    const diff = (cp * (l + g)) / 100
    return mk(`A gadget was sold at a ${l}% loss. Had it been sold for ₹${diff} more, the seller would have earned a ${g}% profit. What is the cost price of the gadget?`, cp, `(${l}% + ${g}%) of CP = ₹${diff} ⇒ CP = ₹${cp}.`, '', 'Medium')
  }
  if (t === 2) {
    // Successive discounts + profit target -> find MP
    const cp = pk([800, 1000, 1200, 1500])
    const d1 = 20, d2 = 10, prof = 8
    // MP * 0.8 * 0.9 = CP * 1.08 => MP = CP * 1.08 / 0.72 = 1.5 * CP
    const mp = cp * 1.5
    return mk(`A wholesaler wants a ${prof}% profit on an item whose cost price is ₹${cp} even after offering two successive discounts of ${d1}% and ${d2}% on the marked price. What should the marked price be?`, mp, `SP = ${cp} × 1.08 = ${cp * 1.08}. Net discount factor = 0.8 × 0.9 = 0.72. MP = ${cp * 1.08} / 0.72 = ₹${mp}.`, '', 'Hard')
  }
  // Equal SP, one profit p%, one loss p%
  const sp = pk([1200, 1800, 2400, 3600]), p = pk([10, 20, 25])
  const totalSP = 2 * sp
  const totalCP = sp / (1 + p / 100) + sp / (1 - p / 100)
  const netLoss = +(totalCP - totalSP).toFixed(2)
  return mk(`Two laptops are sold at ₹${sp} each. On the first the seller gains ${p}% and on the second loses ${p}%. What is the net loss (in ₹) across both transactions?`, netLoss, `CP1 = ${+(sp / (1 + p / 100)).toFixed(2)}, CP2 = ${+(sp / (1 - p / 100)).toFixed(2)}. Net loss = CP_total − ${totalSP} = ₹${netLoss}.`, '', 'Hard')
}

MG['Time & Work'] = () => {
  const t = r(0, 3)
  if (t === 0) {
    // Three workers with one leaving before finish
    const [a, b, c, tot] = pk([[12, 15, 20, 60], [10, 12, 15, 60], [15, 20, 30, 60], [12, 18, 36, 36]])
    const ra = tot / a, rb = tot / b, rc = tot / c
    const leaveBefore = pk([2, 3])
    const num = tot + ra * leaveBefore
    const sumR = ra + rb + rc
    if (num % sumR === 0) {
      const days = num / sumR
      return mk(`A, B, and C can finish a module independently in ${a}, ${b}, and ${c} days respectively. All three start together, but A leaves ${leaveBefore} days before completion. In how many total days is the module completed?`, days, `Total work = ${tot} units (rates ${ra}, ${rb}, ${rc}). Adding A's missing ${leaveBefore} days (${ra * leaveBefore} units): (${tot} + ${ra * leaveBefore}) / ${sumR} = ${days} days.`, ' days', 'Hard')
    }
  }
  if (t === 1) {
    // Alternate days
    const [a, b, tot] = pk([[10, 15, 30], [12, 18, 36], [8, 12, 24], [6, 12, 12]])
    const ra = tot / a, rb = tot / b
    const pairWork = ra + rb
    const fullCycles = Math.floor(tot / pairWork)
    const rem = tot - fullCycles * pairWork
    let days = fullCycles * 2
    if (rem > 0) days += rem <= ra ? 1 : 2
    return mk(`A can complete a task in ${a} days and B in ${b} days. If they work on alternate days starting with A on Day 1, in how many days will the task be completed?`, days, `Work = ${tot} units (A=${ra}/d, B=${rb}/d). In 2 days = ${pairWork} units. ${fullCycles} cycles = ${fullCycles * 2} days (${fullCycles * pairWork} units); remaining ${rem} units finished on day ${days}.`, ' days', 'Hard')
  }
  if (t === 2) {
    // Efficiency ratio
    const effExtra = pk([25, 50, 60])
    const bDays = pk([15, 20, 24, 30])
    const aDays = +(bDays * 100 / (100 + effExtra)).toFixed(2)
    const tog = +((aDays * bDays) / (aDays + bDays)).toFixed(2)
    return mk(`A is ${effExtra}% more efficient than B. If B alone takes ${bDays} days to complete an audit, how many days will A and B take working together?`, tog, `A takes ${bDays} × 100/${100 + effExtra} = ${aDays} days. Together = ${tog} days.`, ' days', 'Medium')
  }
  // Men and women
  const m1 = 4, w1 = 6, d1 = 8 // 32m + 48w
  const m2 = 3, w2 = 7, d2 = 10 // 30m + 70w => 2m = 22w => 1m = 11w
  // Wait: let's pick clean numbers: 2m + 3w = 10d -> 20m + 30w; 3m + 2w = 8d -> 24m + 16w => 4m = 14w => 2m = 7w. Total = 70w + 30w = 100w.
  const qW = pk([5, 10, 20])
  return mk(`If 2 men and 3 women can finish a project in 10 days, while 3 men and 2 women can finish it in 8 days, in how many days can ${qW} women alone complete the same project?`, 100 / qW, `20m + 30w = 24m + 16w ⇒ 2m = 7w. Total work = 10(7w + 3w) = 100 woman-days. ${qW} women take ${100 / qW} days.`, ' days', 'Hard')
}

MG['Speed, Time & Distance'] = () => {
  const t = r(0, 3)
  if (t === 0) {
    // Staggered start catch-up
    const v1 = pk([30, 40, 45, 50])
    const gap = pk([2, 3])
    const v2 = v1 + pk([15, 20, 25, 30])
    const catchTime = +((v1 * gap) / (v2 - v1)).toFixed(2)
    const dist = +(v2 * catchTime).toFixed(2)
    return mk(`A cargo truck leaves a depot at ${v1} km/h. ${gap} hours later, an express van leaves the same depot in the same direction at ${v2} km/h. At what distance from the depot does the van overtake the truck?`, dist, `Head start = ${v1 * gap} km. Catch-up time = ${v1 * gap}/(${v2}−${v1}) = ${catchTime} h. Distance = ${v2} × ${catchTime} = ${dist} km.`, ' km', 'Hard')
  }
  if (t === 1) {
    // Fractional usual speed late problem
    const num = pk([3, 4, 5]), den = num + 1
    const late = pk([10, 12, 15, 20])
    const usual = late * num
    return mk(`Walking at ${num}/${den} of his usual speed, an employee reaches office ${late} minutes late. What is his usual travel time (in minutes)?`, usual, `Time becomes ${den}/${num} of usual T, so (1/${num})T = ${late} ⇒ T = ${usual} min.`, ' min', 'Medium')
  }
  if (t === 2) {
    // Two trains crossing a platform and a pole
    const v = pk([15, 20, 25]) // m/s
    const tp = pk([8, 10, 12])
    const L = v * tp
    const plat = pk([150, 200, 250, 300])
    const tPlat = (L + plat) / v
    return mk(`A train passes a signal post in ${tp} seconds and a ${plat} m long platform in ${tPlat} seconds at constant speed. What is the length of the train (in m)?`, L, `Extra ${plat} m takes ${tPlat - tp} s ⇒ speed = ${plat}/${tPlat - tp} = ${v} m/s. Train length = ${v} × ${tp} = ${L} m.`, ' m', 'Hard')
  }
  // Upstream + downstream round trip
  const b = pk([10, 12, 15]), s = pk([2, 3, 5])
  const d = (b * b - s * s) * pk([1, 2])
  const totTime = d / (b + s) + d / (b - s)
  return mk(`A motorboat whose speed in still water is ${b} km/h takes ${totTime} hours in total to go ${d} km downstream and return to the starting point. What is the speed of the stream?`, s, `${d}/(${b}+s) + ${d}/(${b}−s) = ${totTime} ⇒ s = ${s} km/h.`, ' km/h', 'Hard')
}

MG['Ratio & Proportion'] = () => {
  const t = r(0, 2)
  if (t === 0) {
    // Income / Expenditure / Savings
    const incA = 5, incB = 4, expA = 3, expB = 2
    const sav = pk([4000, 6000, 8000, 10000])
    const x = sav / 2
    return mk(`The monthly incomes of A and B are in the ratio ${incA}:${incB} and their expenditures are in the ratio ${expA}:${expB}. If each saves ₹${sav} per month, what is A's monthly income?`, incA * x, `5x − 3y = ${sav} and 4x − 2y = ${sav} ⇒ x = y = ${x}. A's income = 5 × ${x} = ₹${incA * x}.`, '', 'Hard')
  }
  if (t === 1) {
    // Coin bag
    const r1 = r(2, 5), r2 = r(2, 5), r5 = r(1, 4)
    const unitVal = r1 * 1 + r2 * 2 + r5 * 5
    const mult = pk([10, 15, 20, 25])
    const total = unitVal * mult
    return mk(`A cash box contains ₹1, ₹2, and ₹5 coins in the ratio ${r1}:${r2}:${r5}, amounting to ₹${total} in total. How many ₹2 coins are in the box?`, r2 * mult, `Value of 1 set = ₹${unitVal}. Sets = ${total}/${unitVal} = ${mult}. ₹2 coins = ${r2} × ${mult} = ${r2 * mult}.`, '', 'Medium')
  }
  // Mixture replacement twice
  const init = pk([40, 50, 80, 100])
  const drawn = init * pk([0.1, 0.2, 0.25])
  const left = +(init * (1 - drawn / init) ** 2).toFixed(2)
  return mk(`A ${init}-litre cask is full of pure milk. ${drawn} litres of milk are drawn and replaced with water; this operation is performed one more time. How many litres of milk remain in the cask?`, left, `Milk left = ${init} × (1 − ${drawn}/${init})² = ${left} L.`, ' L', 'Hard')
}

MG['Problems on Numbers'] = () => {
  const t = r(0, 1)
  if (t === 0) {
    // Two-digit number digit reversal
    const a = r(4, 9), b = r(1, a - 1)
    const num = 10 * a + b
    const diff = num - (10 * b + a)
    return mk(`In a two-digit number, the sum of the digits is ${a + b}. When the digits are reversed, the number decreases by ${diff}. Find the original two-digit number.`, num, `a + b = ${a + b}, and 9(a − b) = ${diff} ⇒ a − b = ${a - b}. Thus a = ${a}, b = ${b} ⇒ ${num}.`, '', 'Medium')
  }
  // Remainder theorem style
  const d1 = pk([12, 15, 18, 24]), d2 = pk([3, 4, 6].filter(x => d1 % x === 0))
  const r1 = r(d2 + 1, d1 - 1)
  return mk(`A number N when divided by ${d1} leaves a remainder of ${r1}. What remainder will N leave when divided by ${d2}?`, r1 % d2, `Since ${d2} divides ${d1}, the remainder is simply ${r1} mod ${d2} = ${r1 % d2}.`, '', 'Medium')
}

MG['H.C.F & L.C.M'] = () => {
  if (r(0, 1)) {
    // Traffic lights / bells ringing together
    const [a, b, c, l] = pk([[12, 15, 20, 60], [10, 12, 15, 60], [15, 20, 30, 60], [18, 24, 36, 72], [16, 24, 32, 96]])
    const mins = pk([4, 6, 8, 10])
    const totalSec = mins * 60
    const count = Math.floor(totalSec / l) + 1
    return mk(`Three network beacons blink at intervals of ${a} s, ${b} s, and ${c} s respectively. If they blink together at t = 0, how many times in total do they blink together over the next ${mins} minutes (including t = 0)?`, count, `LCM(${a}, ${b}, ${c}) = ${l} s. In ${totalSec} s: ⌊${totalSec}/${l}⌋ + 1 = ${count} times.`, '', 'Hard')
  }
  // Greatest number leaving same/different remainders
  const x = pk([24, 36, 48]), m1 = 3, m2 = 5, m3 = 7
  const r1 = r(2, 6), r2 = r(2, 6)
  const a = x * m1 + r1, b = x * m2 + r2
  const g = gcd(a - r1, b - r2)
  return mk(`Find the largest integer that divides ${a} and ${b} leaving remainders ${r1} and ${r2} respectively.`, g, `HCF(${a} − ${r1}, ${b} − ${r2}) = HCF(${a - r1}, ${b - r2}) = ${g}.`, '', 'Medium')
}

MG['Decimal Fractions'] = () => {
  const a = r(12, 25) / 10, b = r(3, 9) / 10
  const val = +(a * a + a * b + b * b).toFixed(4)
  return mk(`Evaluate: (${a}³ − ${b}³) ÷ (${a} − ${b})`, val, `Using a³ − b³ = (a−b)(a² + ab + b²), result is ${a}² + ${a}×${b} + ${b}² = ${val}.`, '', 'Medium')
}

MG['Simplification'] = () => {
  const x = r(10, 30), y = r(2, 9)
  return mk(`Evaluate: (${x}² + ${y}² + 2×${x}×${y}) ÷ (${x} + ${y}) − (${x} − ${y})`, 2 * y, `Numerator = (${x}+${y})², so (${x}+${y}) − (${x}−${y}) = 2×${y} = ${2 * y}.`, '', 'Medium')
}

MG['Square & Cube Roots'] = () => {
  const n = r(12, 40)
  const k = r(2, 9)
  return mk(`Find the least number to be added to ${n * n - k} to make it a perfect square (closer above).`, k, `Next square above ${n * n - k} is ${n}² = ${n * n}; add ${k}.`, '', 'Medium')
}

MG['Surds & Indices'] = () => {
  const x = r(2, 5), a = r(2, 4), b = r(1, 3)
  return mk(`If 2^x = ${2 ** a} and 2^(x+y) = ${2 ** (a + b)}, find the value of ${x}y + ${b}.`, x * b + b, `x = ${a}, x+y = ${a + b} ⇒ y = ${b}. Value = ${x}×${b} + ${b} = ${x * b + b}.`, '', 'Medium')
}

MG['Averages'] = () => {
  // Wrong entry correction + replaced student
  if (r(0, 1)) {
    const n = pk([10, 15, 20, 25]), avg = r(40, 70)
    const wrong = r(20, 50), right = wrong + n * pk([1, 2, 3])
    const newAvg = avg + (right - wrong) / n
    return mk(`The average score of ${n} candidates was calculated as ${avg}. Later it was found that one score of ${right} was wrongly entered as ${wrong}. What is the correct average?`, newAvg, `Difference = +${right - wrong} across ${n} candidates ⇒ +${(right - wrong) / n}. Correct average = ${newAvg}.`, '', 'Medium')
  }
  const n = pk([10, 12, 15]), A = r(20, 35), diff = n * pk([1, 2]), oldMem = r(25, 40)
  return mk(`The average age of a committee of ${n} members is ${A} years. One member aged ${oldMem} retires and is replaced by a new member, raising the average age by ${diff / n} years. Age of the new member?`, oldMem + diff, `Total age rises by ${n} × ${diff / n} = ${diff}. New member = ${oldMem} + ${diff} = ${oldMem + diff}.`, ' years', 'Hard')
}

MG['Problems on Ages'] = () => {
  // Past and future ratio
  const [a, b] = pk([[3, 4], [2, 3], [4, 5]])
  const k = pk([4, 6, 8])
  const pA = a * k, pB = b * k
  const y = pk([4, 6, 8])
  const fA = pA + y, fB = pB + y
  const g = gcd(fA, fB)
  return mk(`Present ages of P and Q are in the ratio ${a}:${b}. After ${y} years their ages will be in the ratio ${fA / g}:${fB / g}. What is P's present age?`, pA, `(${a}k+${y})/(${b}k+${y}) = ${fA / g}/${fB / g} ⇒ k = ${k}, so P = ${pA} years.`, ' years', 'Hard')
}

MG['Chain Rule'] = () => {
  // Contractors + hours per day
  const m1 = 12, h1 = 8, d1 = 15 // 1440 man-hours
  const m2 = pk([10, 16, 18, 20]), h2 = pk([6, 8, 9, 12].filter(h => (1440 / m2) % h === 0))
  const d2 = 1440 / (m2 * h2)
  return mk(`${m1} technicians working ${h1} hours/day complete a server migration in ${d1} days. How many days will ${m2} technicians working ${h2} hours/day take to finish twice the workload?`, 2 * d2, `M₁H₁D₁/W₁ = M₂H₂D₂/W₂ ⇒ D₂ = 2 × (${m1}×${h1}×${d1})/(${m2}×${h2}) = ${2 * d2} days.`, ' days', 'Hard')
}

MG['Pipes & Cisterns'] = () => {
  // 2 fill + 1 leak, or staggered opening
  const [a, b, c] = pk([[10, 15, 30], [12, 15, 20], [15, 20, 60]])
  const lcm = 60
  const ra = lcm / a, rb = lcm / b, rc = lcm / c
  const net = ra + rb - rc
  const ans = +(lcm / net).toFixed(2)
  return mk(`Pipes A and B can fill a reservoir in ${a} hours and ${b} hours respectively, while drain C can empty the full reservoir in ${c} hours. If all three are opened simultaneously, in how many hours will the reservoir be full?`, ans, `Per-hour rates (of ${lcm} units): +${ra} + ${rb} − ${rc} = +${net}. Time = ${lcm}/${net} = ${ans} h.`, ' h', 'Medium')
}

MG['Boats & Streams'] = () => {
  const b = pk([12, 15, 18]), s = pk([3, 4, 5])
  const d1 = (b + s) * 2, d2 = (b - s) * 3
  return mk(`A boat covers ${d1} km downstream in 2 hours and ${d2} km upstream in 3 hours. Find the speed of the boat in still water.`, b, `Downstream = ${b + s} km/h, Upstream = ${b - s} km/h. Still water = (${b + s} + ${b - s})/2 = ${b} km/h.`, ' km/h', 'Medium')
}

MG['Alligation & Mixture'] = () => {
  // Milk:water added water to change ratio
  const initM = pk([30, 40, 50, 60])
  const a = 3, b = 1 // 3:1 => M = 3/4, W = 1/4
  const m = (initM * a) / (a + b), w = (initM * b) / (a + b)
  const addW = pk([m - w, 2 * m - w])
  const g = gcd(m, w + addW)
  return mk(`A ${initM}-litre mixture contains milk and water in the ratio ${a}:${b}. How many litres of water must be added to make the ratio of milk to water ${m / g}:${(w + addW) / g}?`, addW, `Milk = ${m} L, Water = ${w} L. To get ${m / g}:${(w + addW) / g}, total water needed = ${w + addW} L ⇒ add ${addW} L.`, ' L', 'Hard')
}

MG['Simple Interest'] = () => {
  const P = pk([4000, 5000, 8000, 10000]), r1 = pk([6, 8, 10]), t1 = r(2, 4), r2 = r1 + pk([2, 3, 4])
  const extra = (P * (r2 - r1) * t1) / 100
  return mk(`A sum was lent at simple interest at a certain rate for ${t1} years. Had it been lent at ${r2 - r1}% higher rate per annum, it would have yielded ₹${extra} more interest. Find the principal sum.`, P, `${t1} × ${r2 - r1}% of P = ₹${extra} ⇒ P = ₹${P}.`, '', 'Medium')
}

MG['Compound Interest'] = () => {
  // CI - SI difference for 2 years
  const P = pk([5000, 8000, 10000, 20000, 25000]), R = pk([4, 5, 8, 10, 12])
  const diff = +(P * (R / 100) ** 2).toFixed(2)
  return mk(`The difference between compound interest (compounded annually) and simple interest on a sum of money at ${R}% per annum for 2 years is ₹${diff}. What is the principal sum?`, P, `CI − SI (2 yrs) = P(R/100)² ⇒ ${diff} = P(${R}/100)² ⇒ P = ₹${P}.`, '', 'Hard')
}

MG['Partnership'] = () => {
  // Time-varying partnership
  const a = pk([4000, 5000, 6000]), b = pk([6000, 8000, 9000])
  const mA = 12, mB = 8
  const pA = a * mA, pB = b * mB
  const g = gcd(pA, pB)
  const k = pk([1000, 2000, 3000])
  const tot = ((pA + pB) / g) * k
  return mk(`A starts a business with ₹${a}. After 4 months, B joins with ₹${b}. At the end of the year, the total profit is ₹${tot}. What is B's share?`, (pB / g) * k, `Ratio = ${a}×12 : ${b}×8 = ${pA / g}:${pB / g}. B's share = ₹${(pB / g) * k}.`, '', 'Medium')
}

MG['Problems on Trains'] = () => {
  // Same direction overtaking
  const l1 = pk([120, 150, 180]), l2 = pk([130, 150, 170])
  const L = l1 + l2
  const vDiff = pk([18, 36]) // km/h => 5 or 10 m/s
  const vRel = (vDiff * 5) / 18
  const v2 = pk([36, 45, 54]), v1 = v2 + vDiff
  return mk(`Two trains of lengths ${l1} m and ${l2} m are running on parallel tracks in the same direction at ${v1} km/h and ${v2} km/h. How long will the faster train take to completely overtake the slower train?`, L / vRel, `Relative speed = ${vDiff} km/h = ${vRel} m/s. Distance = ${L} m ⇒ ${L / vRel} s.`, ' s', 'Hard')
}

MG['Races & Games'] = () => {
  // 3-runner transitive race
  const R = 1000
  const bBeat = pk([100, 200]), cBeat = pk([100, 200])
  // A runs 1000 while B runs 1000-bBeat; B runs 1000 while C runs 1000-cBeat
  const cWhenA = ((R - bBeat) * (R - cBeat)) / R
  return mk(`In a 1000 m race, A beats B by ${bBeat} m, and in the same race distance B beats C by ${cBeat} m. By how many metres does A beat C in a 1000 m race?`, R - cWhenA, `When A runs 1000, B runs ${R - bBeat}, so C runs ${R - bBeat} × ${(R - cBeat) / R} = ${cWhenA}. Margin = ${R - cWhenA} m.`, ' m', 'Hard')
}

MG['Calendar'] = () => {
  const D = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const y1 = pk([2019, 2021, 2022, 2023]), y2 = y1 + pk([3, 4, 5])
  // Use exact JS Date to be 100% immune to leap-year edge errors!
  const m = pk([0, 2, 4, 6, 8, 10]), day = r(5, 25)
  const d1 = new Date(Date.UTC(y1, m, day)), d2 = new Date(Date.UTC(y2, m, day))
  const mNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const ans = D[d2.getUTCDay()]
  return mkS(`If ${day} ${mNames[m]} ${y1} fell on a ${D[d1.getUTCDay()]}, what day of the week was ${day} ${mNames[m]} ${y2}?`, ans, shuf(D.filter(x => x !== ans)).slice(0, 3), `Count odd days across ${y1}–${y2} (1 per ordinary year, 2 per leap year spanning Feb 29).`, 'Medium')
}

MG['Clock'] = () => {
  const h = r(1, 11), m = pk([15, 24, 36, 42, 48])
  const x = Math.abs(30 * h - 5.5 * m), a = Math.min(x, 360 - x)
  return mk(`What is the smaller angle between the hour and minute hands of a clock at ${h}:${m}?`, a, `|30×${h} − 5.5×${m}| = ${x}°${x > 180 ? ` ⇒ smaller angle = ${a}°` : ''}.`, '°', 'Medium')
}

MG['Area'] = () => {
  // Path around rectangle
  const l = r(15, 30), b = r(10, l - 2), w = pk([2, 3, 4])
  const areaPath = (l + 2 * w) * (b + 2 * w) - l * b
  return mk(`A rectangular lawn ${l} m long and ${b} m wide is surrounded externally by a uniform paved path ${w} m wide. Find the area of the path.`, areaPath, `Outer (${l + 2 * w} × ${b + 2 * w}) − Inner (${l} × ${b}) = ${areaPath} m².`, ' m²', 'Medium')
}

MG['Volume & Surface Area'] = () => {
  // Melting spheres / cones into smaller ones
  const R = pk([6, 8, 9, 12]), rSmall = pk([2, 3])
  if (R % rSmall === 0) {
    const count = (R / rSmall) ** 3
    return mk(`A solid metallic sphere of radius ${R} cm is melted and recast into identical smaller spheres of radius ${rSmall} cm. How many smaller spheres are formed?`, count, `(R/r)³ = (${R}/${rSmall})³ = ${count}.`, '', 'Medium')
  }
  const k = r(1, 4)
  return mk(`Three solid cubes of edges ${3 * k} cm, ${4 * k} cm, and ${5 * k} cm are melted to form a single large cube. Find the total surface area of the new cube (in cm²).`, 6 * (6 * k) ** 2, `Volume = (${3 * k})³ + (${4 * k})³ + (${5 * k})³ = (${6 * k})³, so edge = ${6 * k} cm. TSA = 6 × (${6 * k})² = ${6 * (6 * k) ** 2} cm².`, ' cm²', 'Hard')
}

MG['Permutation & Combination'] = () => {
  // Vowels together
  const word = pk([
    { w: 'CORPORATE', ans: 4320, note: 'Vowels (O,O,A,E) = 4!/2! = 12; 5 consonants (with R×2) + 1 vowel block = 6!/2! = 360; 360 × 12 = 4320.' },
    { w: 'LEADING', ans: 720, note: 'Vowels (E,A,I) = 3! = 6; 5 blocks (L,D,N,G,V) = 5! = 120; 120 × 6 = 720.' },
    { w: 'DETAIL', ans: 144, note: 'Vowels (E,A,I) = 3! = 6; 4 blocks (D,T,L,V) = 4! = 24; 24 × 6 = 144.' },
    { w: 'OPTICAL', ans: 720, note: 'Vowels (O,I,A) = 3! = 6; 5 blocks = 120; 120 × 6 = 720.' },
    { w: 'BANKING', ans: 720, note: 'Vowels (A,I) = 2! = 2; 6 blocks (B,N,K,N,G,V) with N×2 = 6!/2! = 360; 360 × 2 = 720.' }
  ])
  return mk(`In how many distinct ways can the letters of the word "${word.w}" be arranged so that all the vowels always come together?`, word.ans, word.note, '', 'Hard')
}

MG['Probability'] = () => {
  // At least one / without replacement
  const rBall = pk([4, 5, 6]), bBall = pk([3, 4, 5])
  const tot = rBall + bBall
  // Prob both red without replacement = (rBall * (rBall - 1)) / (tot * (tot - 1))
  const num = rBall * (rBall - 1), den = tot * (tot - 1)
  return mkS(`A box contains ${rBall} red and ${bBall} blue marbles. Two marbles are drawn one after another without replacement. What is the probability that both are red?`, fr(num, den), [fr(rBall * rBall, tot * tot), fr(bBall * (bBall - 1), den), fr(2 * rBall * bBall, den)], `(${rBall}/${tot}) × (${rBall - 1}/${tot - 1}) = ${fr(num, den)}.`, 'Hard')
}

MG['Logarithms'] = () => {
  const [b, p, diff, x] = pk([
    [2, 3, 2, 4],   // log2(x) + log2(x-2) = 3 => 4*2 = 8
    [2, 5, 4, 8],   // log2(x) + log2(x-4) = 5 => 8*4 = 32
    [3, 3, 6, 9],   // log3(x) + log3(x-6) = 3 => 9*3 = 27
    [5, 3, 20, 25], // log5(x) + log5(x-20) = 3 => 25*5 = 125
    [10, 3, 15, 40] // log10(x) + log10(x-15) = 3 => 40*25 = 1000
  ])
  return mk(`Solve for positive x: log_${b}(x) + log_${b}(x − ${diff}) = ${p}`, x, `x(x − ${diff}) = ${b}^${p} = ${b ** p} ⇒ x = ${x} (since x > ${diff}).`, '', 'Hard')
}

MG['Stocks & Shares'] = () => {
  const inv = pk([4500, 6000, 9000, 12000])
  const mv = pk([90, 120, 150])
  const div = pk([10, 12, 15])
  const shares = inv / mv
  const income = shares * div
  return mk(`An investor puts ₹${inv} into ₹100 face-value shares quoted at ₹${mv} paying ${div}% dividend. What is the annual income?`, income, `Shares = ${inv}/${mv} = ${shares}. Dividend per share = ₹${div}. Income = ₹${income}.`, '', 'Medium')
}

MG['True Discount'] = () => {
  const P = pk([1000, 1500, 2000, 2500]), R = pk([5, 10]), T = 2
  const A = P + (P * R * T) / 100
  return mk(`A bill of ₹${A} is due ${T} years hence at ${R}% p.a. simple interest. Find the true discount.`, A - P, `PW = ${A} × 100 / (100 + ${R * T}) = ${P}. TD = ${A} − ${P} = ${A - P}.`, '', 'Medium')
}

MG['Banker’s Discount'] = () => {
  const TD = pk([100, 200, 400, 500]), R = pk([5, 10]), T = 2
  const BD = TD + (TD * R * T) / 100
  return mk(`The true discount on a sum due ${T} years hence at ${R}% p.a. is ₹${TD}. What is the banker's discount on the same sum?`, BD, `BD = TD + SI on TD = ${TD} + ${TD}×${R}×${T}/100 = ₹${BD}.`, '', 'Hard')
}

MG['Height & Distance'] = () => {
  // Two points of observation (30° and 60° or 45° and 30°)
  const h = pk([20, 30, 40, 50])
  // From 60° to 30°: d = 2h/sqrt(3) -> let's use h * sqrt(3) so d is integer!
  // Let's use 45° and 60° or shadow length increase: at 45° shadow=h, at 30° shadow=h*sqrt(3)
  return mkS(`Two ships are sailing in the sea on the two sides of a ${h} m lighthouse. The angles of elevation of the top of the lighthouse from the ships are 30° and 45° respectively. Distance between the two ships?`, `${h}(√3 + 1) m`, [`${h}(√3 − 1) m`, `${h * 2} m`, `${h}√3 m`], `d₁ = ${h} cot 30° = ${h}√3, d₂ = ${h} cot 45° = ${h}. Total = ${h}(√3 + 1) m.`, 'Hard')
}

MG['Odd Man Out'] = () => {
  // Cubes / n^3 - n pattern (or n^2 + n)
  const start = r(2, 4)
  const seq = [0, 1, 2, 3, 4].map(i => (start + i) ** 3 - (start + i))
  const idx = r(1, 4)
  const wrong = seq[idx] + pk([2, 4, 6])
  const show = seq.map((v, i) => (i === idx ? wrong : v))
  const opts = shuf([wrong, ...shuf(show.filter(v => v !== wrong)).slice(0, 3)]).map(String)
  return [`Find the wrong number in the series: ${show.join(', ')}`, opts, opts.indexOf(String(wrong)), `Pattern is n³ − n for n = ${start}..${start + 4} (${seq.join(', ')}). ${wrong} breaks the pattern.`, 'Hard']
}

MG['Reasoning & Series'] = () => {
  // Alternating or multi-level difference or n^2 + n
  const t = r(0, 2)
  if (t === 0) {
    const n0 = r(2, 6)
    const s = [0, 1, 2, 3, 4, 5].map(i => (n0 + i) * (n0 + i + 1))
    return mk(`Find the missing number: ${s.slice(0, 5).join(', ')}, ?`, s[5], `Terms are n(n+1): ${n0}×${n0 + 1}, ${n0 + 1}×${n0 + 2}, ..., ${(n0 + 5)}×${n0 + 6} = ${s[5]}.`, '', 'Medium')
  }
  if (t === 1) {
    // ×2 + 1, ×2 + 2, ×2 + 3...
    let x = r(2, 5)
    const s = [x]
    for (let i = 1; i <= 5; i++) {
      x = x * 2 + i
      s.push(x)
    }
    return mk(`Find the next number in the series: ${s.slice(0, 5).join(', ')}, ?`, s[5], 'Rule: ×2 + 1, ×2 + 2, ×2 + 3, ×2 + 4, ×2 + 5.', '', 'Hard')
  }
  // Interleaved two series
  const a0 = r(10, 25), d1 = r(3, 7), b0 = r(40, 60), d2 = r(2, 6)
  const s = [a0, b0, a0 + d1, b0 - d2, a0 + 2 * d1, b0 - 2 * d2, a0 + 3 * d1]
  return mk(`Find the next number: ${s.slice(0, 6).join(', ')}, ?`, s[6], `Interleaved series: odd positions +${d1}, even positions −${d2}.`, '', 'Medium')
}

MG['Logical Reasoning'] = () => {
  // Multi-turn distance from origin (3-4-5 / 5-12-13 Pythagorean)
  const [dx, dy, hyp] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]])
  const extra = r(3, 9)
  return mk(`Arjun walks ${dx + extra} km North, turns right and walks ${dy} km, then turns right again and walks ${extra} km. How far (shortest distance) is he from his starting point?`, hyp, `Net North = (${dx + extra} − ${extra}) = ${dx} km; Net East = ${dy} km. Shortest distance = √(${dx}² + ${dy}²) = ${hyp} km.`, ' km', 'Medium')
}

MG['Data Interpretation'] = () => {
  // Multi-row tabular DI
  const c1 = [r(20, 40) * 10, r(20, 40) * 10, r(20, 40) * 10]
  const c2 = [r(15, 35) * 10, r(15, 35) * 10, r(15, 35) * 10]
  const qType = r(0, 1)
  const tbl = `Study the table of Company Revenue & Expense (in ₹ Crore):\nYear | Revenue | Expense\n2022 |   ${c1[0]}   |   ${c2[0]}\n2023 |   ${c1[1]}   |   ${c2[1]}\n2024 |   ${c1[2]}   |   ${c2[2]}`
  if (qType === 0) {
    const totRev = c1[0] + c1[1] + c1[2]
    const totExp = c2[0] + c2[1] + c2[2]
    const profit = totRev - totExp
    return mk(`${tbl}\n\nWhat is the total net profit (Revenue − Expense) across all three years?`, profit, `Total Revenue = ${totRev}, Total Expense = ${totExp}. Profit = ${profit} Cr.`, ' Cr', 'Medium')
  }
  const bestIdx = [0, 1, 2].reduce((best, i) => (c1[i] - c2[i] > c1[best] - c2[best] ? i : best), 0)
  const yrs = ['2022', '2023', '2024']
  const margin = +(((c1[bestIdx] - c2[bestIdx]) / c2[bestIdx]) * 100).toFixed(2)
  return mk(`${tbl}\n\nIn ${yrs[bestIdx]}, what is the profit percentage over Expense?`, margin, `Profit = ${c1[bestIdx]} − ${c2[bestIdx]} = ${c1[bestIdx] - c2[bestIdx]}. % = (${c1[bestIdx] - c2[bestIdx]}/${c2[bestIdx]}) × 100 = ${margin}%.`, '%', 'Hard')
}

MG['Number Systems & Logic'] = () => {
  // 2's complement subtraction or multi-base addition
  const a = r(20, 60), b = r(10, 30)
  const sum = a + b
  return mkS(`Evaluate in binary: (${bs(a)})₂ + (${bs(b)})₂`, bs(sum), [flip(bs(sum)), bs(sum + 2), bs(Math.abs(a - b))], `${bs(a)}₂ = ${a}, ${bs(b)}₂ = ${b}. Sum = ${sum} = (${bs(sum)})₂.`, 'Medium')
}

MG['Data Structures & Algorithms'] = () => {
  const t = r(0, 2)
  if (t === 0) {
    const n = pk([8, 16, 32, 64])
    const cnt = Math.log2(n) + 1
    const sum = 2 * n - 1
    return mk(`Consider the loop:\nint s = 0;\nfor (int i = 1; i <= ${n}; i *= 2)\n  for (int j = 0; j < i; j++) s++;\nWhat is the final value of s?`, sum, `Inner loop runs 1 + 2 + 4 + ... + ${n} = ${2 * n - 1} times (${cnt} outer iterations).`, '', 'Hard')
  }
  if (t === 1) {
    const h = r(3, 6)
    return mk(`What is the maximum number of edges in an undirected simple graph with ${h + 2} vertices?`, ((h + 2) * (h + 1)) / 2, `n(n−1)/2 = ${h + 2}×${h + 1}/2.`, '', 'Medium')
  }
  // Linear probing slot
  const mod = pk([7, 11]), k1 = r(10, 40), k2 = k1 + mod
  return mk(`In a hash table of size ${mod} using h(k) = k mod ${mod} with linear probing, keys ${k1} and ${k2} are inserted in order. At which index is ${k2} stored?`, (k1 % mod + 1) % mod, `${k1} mod ${mod} = ${k1 % mod}; ${k2} collides at ${k1 % mod} and probes to (${k1 % mod} + 1) mod ${mod} = ${(k1 % mod + 1) % mod}.`, '', 'Hard')
}

MG['C Programming'] = () => {
  const t = r(0, 2)
  if (t === 0) {
    const a = r(2, 5), b = r(3, 6), n = r(3, 5)
    // static variable across loop calls
    const res = a + n * b
    return mk(`int fn(int x) {\n  static int c = ${a};\n  c += x;\n  return c;\n}\nIf fn(${b}) is called ${n} times in a row, what does the ${n}th call return?`, res, `static c retains value across calls: ${a} + ${n}×${b} = ${res}.`, '', 'Hard')
  }
  if (t === 1) {
    const arr = [r(10, 20), r(21, 30), r(31, 40), r(41, 50)]
    const idx = r(1, 2)
    return mk(`int a[] = {${arr.join(', ')}};\nint *p = a + ${idx};\nWhat is the value of *(p + 1) − p[-1]?`, arr[idx + 1] - arr[idx - 1], `p points to a[${idx}]=${arr[idx]}; *(p+1)=a[${idx + 1}]=${arr[idx + 1]}, p[-1]=a[${idx - 1}]=${arr[idx - 1]}.`, '', 'Hard')
  }
  // Bitwise loop count set bits
  const v = pk([29, 45, 53, 59, 62, 77, 91])
  const bits = v.toString(2).split('').filter(c => c === '1').length
  return mk(`int f(unsigned int n) {\n  int c = 0;\n  while (n) { n &= (n - 1); c++; }\n  return c;\n}\nWhat does f(${v}) return?`, bits, `Brian Kernighan's algorithm counts set bits in ${v} (${v.toString(2)}₂) ⇒ ${bits}.`, '', 'Hard')
}

MG['Web, JS & Python'] = () => {
  const a = r(2, 5), b = r(2, 5)
  if (r(0, 1)) {
    return mk(`Python:\ndef f(x, acc=[]):\n  acc.append(x)\n  return acc\nf(${a})\nres = f(${b})\nWhat is len(res)?`, 2, 'Default mutable list acc is shared across calls, so res has 2 elements.', '', 'Hard')
  }
  const s = [r(1, 5), r(6, 9), r(10, 15), r(16, 20), r(21, 25)]
  return mk(`Python:\narr = [${s.join(', ')}]\nprint(sum(arr[1::2]))\nWhat is printed?`, s[1] + s[3], `arr[1::2] slices odd indices [1, 3] ⇒ ${s[1]} + ${s[3]} = ${s[1] + s[3]}.`, '', 'Medium')
}

MG['Operating Systems'] = () => {
  // TLB Effective Access Time
  const hitPct = pk([80, 90]), tlb = pk([10, 20]), mem = pk([100, 120])
  const h = hitPct / 100
  const eat = +(h * (tlb + mem) + (1 - h) * (tlb + 2 * mem)).toFixed(2)
  return mk(`A paging system uses a TLB with ${hitPct}% hit ratio. TLB lookup takes ${tlb} ns and main memory access takes ${mem} ns. What is the effective memory access time (in ns)?`, eat, `EAT = ${h}(${tlb}+${mem}) + ${(1 - h).toFixed(1)}(${tlb}+2×${mem}) = ${eat} ns.`, ' ns', 'Hard')
}

MG['Computer Networks'] = () => {
  // Bandwidth-Delay Product
  const bwMbps = pk([10, 20, 40, 50]), rttMs = pk([20, 40, 50])
  const bytes = (bwMbps * 1000 * rttMs) / 8 // Wait: Mbps * ms = 10^6 * 10^-3 = 10^3 bits -> /8 = bytes? Check: 10 Mbps * 20 ms = 200,000 bits = 25,000 bytes = 25 KB
  const kb = bytes / 1000
  return mk(`A link has bandwidth ${bwMbps} Mbps and round-trip propagation time (RTT) ${rttMs} ms. What is the bandwidth-delay product in kilobytes (1 KB = 1000 bytes)?`, kb, `BDP = (${bwMbps}×10⁶ b/s × ${rttMs}×10⁻³ s) / 8 = ${bytes} bytes = ${kb} KB.`, ' KB', 'Hard')
}

MG['DBMS & SQL'] = () => {
  const m = r(4, 8), n = r(3, 6)
  return mk(`Table Emp(id, dept_id) has ${m} rows; Dept(dept_id, name) has ${n} rows where 1 Dept row has no matching Emp rows and all Emp rows have valid dept_id. How many rows does\nSELECT * FROM Dept LEFT JOIN Emp ON Dept.dept_id = Emp.dept_id\nreturn?`, m + 1, `Each of the ${m} Emp rows matches its Dept, plus 1 unmatched Dept row preserved with NULL ⇒ ${m + 1} rows.`, '', 'Medium')
}

const VMock = [
  ['Mitigate', 'Alleviate', 'Aggravate', 'To make less severe or painful'],
  ['Ubiquitous', 'Omnipresent', 'Scarce', 'Present, appearing, or found everywhere'],
  ['Pragmatic', 'Practical', 'Idealistic', 'Dealing with things sensibly and realistically'],
  ['Ephemeral', 'Transient', 'Enduring', 'Lasting for a very short time'],
  ['Laconic', 'Terse', 'Verbose', 'Using very few words'],
  ['Lucid', 'Clear', 'Obscure', 'Expressed clearly and easy to understand'],
  ['Candid', 'Frank', 'Deceptive', 'Truthful and straightforward'],
  ['Tenacious', 'Persistent', 'Yielding', 'Tending to keep a firm hold; determined'],
  ['Ambiguous', 'Equivocal', 'Explicit', 'Open to more than one interpretation'],
  ['Meticulous', 'Scrupulous', 'Careless', 'Showing great attention to detail'],
  ['Resilient', 'Hardy', 'Fragile', 'Able to withstand or recover quickly from difficulty'],
  ['Bolster', 'Reinforce', 'Undermine', 'To support or strengthen'],
  ['Disparate', 'Dissimilar', 'Uniform', 'Essentially different in kind'],
  ['Proliferate', 'Multiply', 'Dwindle', 'To increase rapidly in numbers']
]
MG['Verbal Ability'] = () => {
  const e = pk(VMock), y = r(0, 2), o = shuf(VMock.filter(x => x !== e)).slice(0, 3)
  if (y === 2) {
    return mkS(`Choose the word that best matches the definition:\n"${e[3]}"`, e[0], o.map(x => x[0]), `${e[0]} means "${e[3].toLowerCase()}".`, 'Medium')
  }
  return mkS(`In a formal business context, choose the closest ${y ? 'SYNONYM' : 'ANTONYM'} of "${e[0].toUpperCase()}":`, e[y ? 1 : 2], o.map(x => x[y ? 1 : 2]), `${e[0]} (${e[3]}) ≈ ${e[1]}; opposite: ${e[2]}.`, 'Medium')
}

export { G, MG }
