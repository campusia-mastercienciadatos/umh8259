/* ══ Generadores de retos de la 8259. ══ */
const PLANTILLAS = {sorpresa: ['bits', 'calcula', 'maxima', 'mayor'], distri: ['cual', 'binomial', 'momentos', 'zeta'], estima: ['error', 'multiplica', 'cuasi', 'dichos'], interv: ['limite', 'decide', 'tam', 'lee'], raros: ['zeta', 'maha', 'desliza', 'hacer'], falta: ['tipo', 'filas', 'encoge', 'metodo'], ejes: ['explica', 'cuantas', 'puntua', 'dichos'], grupos: ['centro', 'enlace', 'silu', 'asigna']};
const TEMA_PL = {sorpresa: _tm('A1', PLANTILLAS.sorpresa), distri: _tm('A2', PLANTILLAS.distri), estima: _tm('B1', PLANTILLAS.estima), interv: _tm('B2', PLANTILLAS.interv), raros: _tm('C1', PLANTILLAS.raros), falta: _tm('C2', PLANTILLAS.falta), ejes: _tm('D1', PLANTILLAS.ejes), grupos: _tm('E1', PLANTILLAS.grupos)};
const ABC = 'ABCDEFGH';
const vfDe = (r, L) => { const k = entre(r, 0, L.length - 1), [q, b, z] = L[k]; return {tipo: 'vf', ok: !!b, a: [q], solA: [z], data: {k, z: r()}}; };
const omDe = (r, L) => { const k = entre(r, 0, L.length - 1), [q, b, ...m] = L[k]; return {tipo: 'om', ...om(r, b, m), a: [q], solA: [b], data: {k, z: r()}}; };
const numr = (v, tol, a, solA, data) => ({tipo: 'num', ok: v, tolAbs: tol, a, solA, numeros: [v], data});
const GEN = {
  sorpresa: {
    pre: r => { const O = LABS.sorpresa.op, p = entre(r, 90, 98); return {tipo: 'om', ...om(r, O.menos, [O.uno, O.mas, O.nada]), a: [p], solA: [p, fx(entropia([p / 100, 1 - p / 100]), 2)], clave: [O.menos], data: {p}}; },
    bits: r => { const k = entre(r, 1, 9), n = 2 ** k; return numr(k, 0.01, [n], [n, k], {k, z: r()}); },
    calcula: r => { const a = entre(r, 1, 7), b = entre(r, 1, 8 - a), c = 10 - a - b, P = [a / 10, b / 10, c / 10], v = entropia(P); return numr(v, 0.02, [une(P.map(num2), '; ')], [une(P.map(p => cad`${num2(p)}·${fx(-Math.log2(p), 3)}`), ' + '), fx(v, 3)], {P}); },
    maxima: r => { const n = entre(r, 3, 40), v = Math.log2(n); return numr(v, 0.02, [n], [n, fx(v, 3)], {n}); },
    mayor: r => { const f = () => { const a = entre(r, 1, 8), b = entre(r, 1, 9 - a); return mezcla([a, b, 10 - a - b], r).map(v => v / 10); }, A = f(), B = f(), ha = entropia(A), hb = entropia(B); if (Math.abs(ha - hb) < 0.08) return GEN.sorpresa.mayor(r); return {tipo: 'vf', ok: ha > hb, a: [une(A.map(num2), '; '), une(B.map(num2), '; ')], solA: [fx(ha, 2), fx(hb, 2)], data: {A, B}}; }
  },
  distri: {
    pre: r => { const O = LABS.distri.op, m = entre(r, 3, 12); return {tipo: 'om', ...om(r, O.pois, [O.binom, O.norm, O.expo]), a: [m], solA: [m], clave: [O.pois], data: {m, z: r()}}; },
    cual: r => omDe(r, LABS.distri.op.casos),
    binomial: r => { const n = entre(r, 3, 8), k = entre(r, 0, Math.min(n, 4)), p = entre(r, 1, 9) / 10, v = 100 * dbin(k, n, p); if (v < 0.5) return GEN.distri.binomial(r); return numr(v, 0.6, [n, k, num2(p)], [Math.round(combi2(n, k)), num2(p), k, num2(redondea(1 - p, 1)), n - k, fx(v, 1)], {n, k, p}); },
    momentos: r => { const n = entre(r, 10, 200, 5), p = entre(r, 1, 9) / 10, v = Math.sqrt(n * p * (1 - p)); return numr(v, 0.06, [n, num2(p)], [n, num2(p), num2(redondea(1 - p, 1)), num2(R2(v))], {n, p}); },
    zeta: r => { const m = entre(r, 40, 180), s = entre(r, 2, 20), x = m + entre(r, -60, 60), v = (x - m) / s; return numr(v, 0.02, [m, s, x], [x, m, s, num2(R2(v))], {m, s, x}); }
  },
  estima: {
    pre: r => { const O = LABS.estima.op, n = entre(r, 3, 6); return {tipo: 'om', ...om(r, O.corta, [O.larga, O.justa, O.media]), a: [n], solA: [n, n - 1], clave: [O.corta], data: {n, z: r()}}; },
    error: r => { const s = entre(r, 2, 40), n = elige(r, [4, 9, 16, 25, 36, 49, 64, 81, 100, 144]), v = s / Math.sqrt(n); return numr(v, 0.02, [s, n], [s, n, num2(R2(v))], {s, n}); },
    multiplica: r => { const k = entre(r, 2, 10), n = entre(r, 10, 60, 5); return numr(n * k * k, 0.01, [n, k], [k, n, n * k * k], {k, n}); },
    cuasi: r => { const X = Array.from({length: 5}, () => entre(r, 2, 20)), v = varianza(X); return numr(v, 0.02, [X.join('; ')], [num2(R2(media(X))), num2(R2(v * 4)), num2(R2(v))], {X}); },
    dichos: r => vfDe(r, LABS.estima.op.dichos)
  },
  interv: {
    pre: r => { const O = LABS.interv.op, a = entre(r, 20, 60), b = a + entre(r, 4, 14); return {tipo: 'om', ...om(r, O.metodo, [O.datos, O.prob, O.media]), a: [a, b], solA: [a, b], clave: [O.metodo], data: {a, b}}; },
    limite: r => { const m = entre(r, 40, 120), s = entre(r, 4, 24, 2), n = elige(r, [16, 25, 36, 64, 100]), t0 = redondea(tCrit(n - 1), 3), v = m + t0 * s / Math.sqrt(n); return numr(v, 0.06, [n, m, s, num2(t0)], [m, num2(t0), s, n, num2(R2(v))], {n, m, s}); },
    decide: r => { const a = entre(r, 10, 60), b = a + entre(r, 3, 15), m = entre(r, a - 8, b + 8); if (m === a || m === b) return GEN.interv.decide(r); const v = m < a || m > b; return {tipo: 'vf', ok: v, a: [a, b, m], solA: [m, v ? LABS.interv.op.fuera : LABS.interv.op.dentro], data: {a, b, m}}; },
    tam: r => { const s = entre(r, 5, 30), e = entre(r, 1, 6), v = Math.ceil((1.96 * s / e) ** 2 - 1e-9); return numr(v, 0.01, [s, e], [s, e, num2(R2((1.96 * s / e) ** 2)), v], {s, e}); },
    lee: r => vfDe(r, LABS.interv.op.lecturas)
  },
  raros: {
    pre: r => { const O = LABS.raros.op, n = entre(r, 100, 500, 50); return {tipo: 'om', ...om(r, O.combina, [O.normal, O.altura, O.error]), a: [n], solA: [n], clave: [O.combina], data: {n}}; },
    zeta: r => { const m = entre(r, 20, 100), s = entre(r, 2, 15), x = m + s * entre(r, -5, 5) + entre(r, -3, 3), v = (x - m) / s; return numr(v, 0.02, [m, s, x], [x, m, s, num2(R2(v))], {m, s, x}); },
    maha: r => { const q = entre(r, -9, 9) / 10, a = entre(r, -5, 5) / 2, b = entre(r, -5, 5) / 2, v = (a * a - 2 * q * a * b + b * b) / (1 - q * q); if (!a || !b) return GEN.raros.maha(r); return numr(v, 0.06, [num2(a), num2(b), num2(q)], [num2(a), num2(b), num2(q), num2(R2(v))], {q, a, b}); },
    desliza: r => { const n = entre(r, 10, 60, 5), x = entre(r, 2, 9) * 10, v = (x * 10 - x) / n; return numr(v, 0.02, [n, x, x * 10], [x * 10, x, n, num2(R2(v))], {n, x}); },
    hacer: r => vfDe(r, LABS.raros.op.dichos)
  },
  falta: {
    pre: r => { const O = LABS.falta.op, p = entre(r, 20, 50, 5); return {tipo: 'om', ...om(r, O.encoge, [O.crece, O.igual, O.media]), a: [p], solA: [p], clave: [O.encoge], data: {p}}; },
    tipo: r => omDe(r, LABS.falta.op.casos),
    filas: r => { const p = entre(r, 2, 20), k = entre(r, 3, 15), v = 100 * (1 - p / 100) ** k; return numr(v, 0.6, [k, p], [num2(R2(1 - p / 100)), k, fx(v, 1)], {p, k}); },
    encoge: r => { const n = entre(r, 50, 200, 10), f = entre(r, 10, 60, 10), m = Math.round(n * (1 - f / 100)), s = entre(r, 4, 30), v = s * Math.sqrt((m - 1) / (n - 1)); return numr(v, 0.06, [n, m, s], [s, m - 1, n - 1, num2(R2(v))], {n, m, s}); },
    metodo: r => vfDe(r, LABS.falta.op.dichos)
  },
  ejes: {
    pre: r => { const O = LABS.ejes.op, n = entre(r, 50, 400, 10); return {tipo: 'om', ...om(r, O.gramos, [O.metros, O.mitad, O.ninguna]), a: [n], solA: [n], clave: [O.gramos], data: {n}}; },
    explica: r => { const L0 = Array.from({length: 4}, () => entre(r, 1, 50) / 10).sort((a, b) => b - a), v = 100 * (L0[0] + L0[1]) / suma(L0); return numr(v, 0.6, [une(L0.map(num2), '; ')], [num2(redondea(L0[0] + L0[1], 1)), num2(redondea(suma(L0), 1)), fx(v, 1)], {L0}); },
    cuantas: r => { const L0 = Array.from({length: 6}, () => entre(r, 1, 40)).sort((a, b) => b - a), t = suma(L0), q = elige(r, [70, 80, 90]); let s = 0, k = 0; while (100 * s / t < q) s += L0[k++]; return numr(k, 0.01, [L0.join('; '), q], [k, fx(100 * s / t, 1), q], {L0, q}); },
    puntua: r => { const [a, b] = elige(r, [[0.6, 0.8], [0.8, 0.6], [0.8, -0.6], [0.6, -0.8]]), x = entre(r, -30, 30) / 10, y = entre(r, -30, 30) / 10, v = a * x + b * y; return numr(v, 0.02, [num2(a), num2(b), num2(x), num2(y)], [num2(a), num2(x), num2(b), num2(y), num2(R3(v))], {a, b, x, y}); },
    dichos: r => vfDe(r, LABS.ejes.op.dichos)
  },
  grupos: {
    pre: r => { const O = LABS.grupos.op, k = entre(r, 3, 6); return {tipo: 'om', ...om(r, O.distintos, [O.siempre, O.error, O.nunca]), a: [k], solA: [k], clave: [O.distintos], data: {k, z: r()}}; },
    centro: r => { const n = entre(r, 3, 5), P = Array.from({length: n}, () => [entre(r, 0, 20), entre(r, 0, 20)]), e = entre(r, 0, 1), v = media(P.map(p => p[e])); return numr(v, 0.02, [P.map(p => `(${p.join(', ')})`).join(' '), 'xy'[e]], [P.map(p => p[e] ).join(' + '), n, num2(R2(v))], {P, e}); },
    enlace: r => { const a = entre(r, 0, 5), A = [a, a + entre(r, 1, 4), a + entre(r, 5, 9)], b = A[2] + entre(r, 3, 12), B = [b, b + entre(r, 1, 4), b + entre(r, 5, 9)], k = entre(r, 0, 2), v = [B[0] - A[2], B[2] - A[0], media(B) - media(A)][k]; return numr(v, 0.02, [A.join('; '), B.join('; '), LABS.grupos.op.enl[k]], [[`${B[0]} − ${A[2]}`, `${B[2]} − ${A[0]}`, cad`${num2(R2(media(B)))} − ${num2(R2(media(A)))}`][k], num2(R2(v))], {A, B, k}); },
    silu: r => { const a = entre(r, 5, 60) / 10, b = entre(r, 5, 60) / 10, v = (b - a) / Math.max(a, b); return numr(v, 0.02, [num2(a), num2(b)], [num2(b), num2(a), num2(Math.max(a, b)), num2(R2(v))], {a, b}); },
    asigna: r => { const C = [[entre(r, 0, 6), entre(r, 0, 6)], [entre(r, 8, 14), entre(r, 0, 6)], [entre(r, 3, 11), entre(r, 9, 15)]], p = [entre(r, 3, 10), entre(r, 3, 10)], D = C.map(c => d2p(p, c)), S0 = D.slice().sort((a, b) => a - b); if (S0[0] === S0[1]) return GEN.grupos.asigna(r); const i = D.indexOf(S0[0]); return {tipo: 'om', ...om(r, `C${i + 1}`, [0, 1, 2].filter(j => j !== i).map(j => `C${j + 1}`)), a: [p.join(', '), C.map((c, j) => `C${j + 1} (${c.join(', ')})`).join('; ')], solA: [D.map((d, j) => `C${j + 1}: ${d}`).join('; '), `C${i + 1}`], data: {C, p}}; }
  }
};
const combi2 = (n, k) => Math.exp(lchoose(n, k));
