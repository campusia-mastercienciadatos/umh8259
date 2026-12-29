/* ══ Núcleo de la 8259: entropía, distribuciones, estimadores, intervalos, atípicos, imputación, ejes y k-medias. Lógica pura. ══ */
const entropia = P => suma(P.map(p => p > 0 ? -p * Math.log2(p) : 0));
/* longitudes de un código de Huffman */
function huffman(P) { let N = P.map((p, i) => ({p, h: [i]})).filter(n => n.p > 0); const L0 = P.map(() => 0); if (N.length === 1) { L0[N[0].h[0]] = 0; return L0; } while (N.length > 1) { N.sort((a, b) => a.p - b.p || a.h.length - b.h.length); const [a, b, ...R] = N; [...a.h, ...b.h].forEach(i => L0[i]++); N = [...R, {p: a.p + b.p, h: [...a.h, ...b.h]}]; } return L0; }
const lchoose = (n, k) => lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1);
const dbin = (k, n, p) => k < 0 || k > n ? 0 : Math.exp(lchoose(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
const dpoi = (k, l) => k < 0 ? 0 : Math.exp(k * Math.log(l) - l - lgamma(k + 1));
/* {disc, f, media, dt, prob(a,b), hi} */
function distri(d, s) { if (d === 'binom' || d === 'pois') { const f = d === 'binom' ? k => dbin(k, s.n, s.p) : k => dpoi(k, s.l), m = d === 'binom' ? s.n * s.p : s.l, v = d === 'binom' ? m * (1 - s.p) : m; return {disc: 1, f, media: m, dt: Math.sqrt(v), prob: (a, b) => { let t = 0; for (let k = Math.max(0, Math.ceil(a)); k <= Math.floor(b); k++) t += f(k); return t; }}; } if (d === 'norm') return {f: x => Math.exp(-((x - s.m) ** 2) / (2 * s.s * s.s)) / (s.s * Math.sqrt(2 * Math.PI)), media: s.m, dt: s.s, prob: (a, b) => normCdf((b - s.m) / s.s) - normCdf((a - s.m) / s.s)}; const F = x => x <= 0 ? 0 : 1 - Math.exp(-x / s.e); return {f: x => x < 0 ? 0 : Math.exp(-x / s.e) / s.e, media: s.e, dt: s.e, prob: (a, b) => F(b) - F(a)}; }
const difPoi = (n, p) => { let d = 0; for (let k = 0; k <= n; k++) d = Math.max(d, Math.abs(dbin(k, n, p) - dpoi(k, n * p))); return d; };
/* estimadores: la población limpia es N(50, 10); la sucia lleva un 10 % de N(110, 10) */
const EST = {media: media, mediana: mediana, recort: a => { const b = a.slice().sort((x, y) => x - y), k = Math.floor(b.length * 0.2); return media(b.slice(k, b.length - k)); }, var_n: a => varianza(a) * (a.length - 1) / a.length, var_n1: varianza};
const verdad = e => e.startsWith('var') ? 100 : 50;
function muestreo(e, n, sucia, sem, B0 = 400) { const r = prng(sem * 7 + n), E = Array.from({length: B0}, () => EST[e](Array.from({length: n}, () => (sucia && r() < 0.1 ? 110 : 50) + 10 * normal(r)))), m = media(E); return {E, sesgo: m - verdad(e), et: dt(E), ecm: Math.sqrt(media(E.map(v => (v - verdad(e)) ** 2)))}; }
function intervalos(n, nivel, t, sem, B0 = 1000) { const r = prng(sem * 13 + n), q = t ? tCrit(n - 1, nivel) : normInv(1 - (1 - nivel) / 2); return Array.from({length: B0}, () => { const X = Array.from({length: n}, () => 50 + 10 * normal(r)), m = media(X), h = q * dt(X) / Math.sqrt(n); return [m - h, m + h]; }); }
/* dispersión en dos dimensiones */
function cov2(P) { const mx = media(P.map(p => p[0])), my = media(P.map(p => p[1])), n = P.length - 1; let a = 0, b = 0, c = 0; P.forEach(([x, y]) => { a += (x - mx) ** 2; b += (x - mx) * (y - my); c += (y - my) ** 2; }); return {mx, my, a: a / n, b: b / n, c: c / n}; }
const maha = (K, [x, y]) => { const u = x - K.mx, v = y - K.my, det = K.a * K.c - K.b * K.b; return (K.c * u * u - 2 * K.b * u * v + K.a * v * v) / det; };
/* versión reducida del MCD: concentración desde los puntos más cercanos a las medianas */
function robusta(P) { const X = P.map(p => p[0]), Y = P.map(p => p[1]), mx = mediana(X), my = mediana(Y), sx = iqr(X) || 1, sy = iqr(Y) || 1, h = Math.floor((P.length + 3) / 2); let S0 = P.slice().sort((p, q) => Math.hypot((p[0] - mx) / sx, (p[1] - my) / sy) - Math.hypot((q[0] - mx) / sx, (q[1] - my) / sy)).slice(0, h), K; for (let i = 0; i < 30; i++) { K = cov2(S0); const N = P.slice().sort((p, q) => maha(K, p) - maha(K, q)).slice(0, h); if (N.every(p => S0.includes(p))) break; S0 = N; } const f = mediana(P.map(p => maha(K, p))) / 1.3863; let Q = {...K, a: K.a * f, b: K.b * f, c: K.c * f}; const G = P.filter(p => maha(Q, p) <= 7.378); if (G.length > h) { Q = cov2(G); } return Q; }
const CORTE = 7.378;
const NUBE0 = (() => { const r = prng(21); return Array.from({length: 40}, () => { const a = normal(r), b = 0.85 * a + Math.sqrt(1 - 0.85 ** 2) * normal(r); return [redondea(170 + 8 * a, 1), redondea(70 + 9 * b, 1)]; }); })();
/* datos ausentes: horas (completa) y nota (con huecos) */
const COMP = (() => { const r = prng(35); return Array.from({length: 300}, () => { const a = normal(r); return [6 + 2 * a, 6 + 1.4 * (0.7 * a + Math.sqrt(0.51) * normal(r))]; }); })();
function borra(mec, fr) { const r = prng(8), n = COMP.length, S0 = COMP.map(([x, y], i) => [mec === 'mcar' ? r() : mec === 'mar' ? (x - 6) / 2 + 0.5 * normal(r) : (y - 6) / 1.4 + 0.5 * normal(r), i]).sort((a, b) => a[0] - b[0]), F = Array(n).fill(false); S0.slice(0, Math.round(n * fr)).forEach(s => { F[s[1]] = true; }); return F; }
function imputa(F, met) { const O = COMP.filter((_p, i) => !F[i]), r = prng(12); if (met === 'quita') return O.map(p => [...p, 0]); const my = media(O.map(p => p[1])), g = regresion(O.map(p => p[0]), O.map(p => p[1])); return COMP.map(([x, y], i) => !F[i] ? [x, y, 0] : [x, met === 'media' ? my : g.a + g.b * x + (met === 'ruido' ? g.s * normal(r) : 0), 1]); }
const resu = P => ({m: media(P.map(p => p[1])), s: dt(P.map(p => p[1])), r: (() => { const K = cov2(P); return K.b / Math.sqrt(K.a * K.c); })()});
/* componentes: x en una unidad que se puede cambiar */
const NUBE1 = (() => { const r = prng(64); return Array.from({length: 60}, () => { const a = normal(r); return [a, 0.75 * a + 0.66 * normal(r)]; }); })();
function ejes(esc0, tip) { let P = NUBE1.map(([x, y]) => [x * esc0, y]); const K0 = cov2(P); P = P.map(([x, y]) => tip ? [(x - K0.mx) / Math.sqrt(K0.a), (y - K0.my) / Math.sqrt(K0.c)] : [x - K0.mx, y - K0.my]); const K = cov2(P), t = K.a + K.c, d = Math.sqrt((K.a - K.c) ** 2 / 4 + K.b ** 2), l1 = t / 2 + d, ang = Math.atan2(2 * K.b, K.a - K.c) / 2 * 180 / Math.PI; return {P, K, t, l1, l2: t - l1, ang: (ang + 180) % 180}; }
const varEn = (K, g) => { const c = Math.cos(g * Math.PI / 180), s = Math.sin(g * Math.PI / 180); return K.a * c * c + 2 * K.b * c * s + K.c * s * s; };
/* k-medias: tres grupos y otros dos muy juntos */
const PUN = (() => { const r = prng(17), C = [[18, 72], [30, 60], [78, 74], [62, 20]]; return C.flatMap(([x, y], i) => Array.from({length: 25}, () => [clamp(x + (i === 3 ? 7 : 5) * normal(r), 0, 100), clamp(y + (i === 3 ? 7 : 5) * normal(r), 0, 100)])); })();
const d2p = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
const asigna = C => PUN.map(p => { let b = 0; C.forEach((c, i) => { if (d2p(p, c) < d2p(p, C[b])) b = i; }); return b; });
const centros = (A, C) => C.map((c, i) => { const G = PUN.filter((_p, j) => A[j] === i); return G.length ? [media(G.map(p => p[0])), media(G.map(p => p[1]))] : c; });
const dentro = (A, C) => suma(PUN.map((p, i) => d2p(p, C[A[i]])));
function lloyd(C) { let A = asigna(C), n = 0; for (; n < 200; n++) { C = centros(A, C); const B = asigna(C); if (B.every((v, i) => v === A[i])) break; A = B; } return {C, A, n: n + 1, w: dentro(A, C)}; }
const inicio = (k, sem) => { const r = prng(sem * 41 + k); return eligeN(r, PUN, k).map(p => p.slice()); };
const mejorK = (() => { const M = {}; return k => M[k] || (M[k] = Array.from({length: 40}, (_x, s) => lloyd(inicio(k, s + 1))).sort((a, b) => a.w - b.w)[0]); })();
function silueta(A, k) { return media(PUN.map((p, i) => { const D = Array.from({length: k}, () => []); PUN.forEach((q, j) => { if (j !== i) D[A[j]].push(Math.sqrt(d2p(p, q))); }); if (!D[A[i]].length) return 0; const a = media(D[A[i]]), b = Math.min(...D.filter((d, j) => j !== A[i] && d.length).map(media)); return (b - a) / Math.max(a, b); })); }
