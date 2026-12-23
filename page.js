(() => {
const { $, $$, scene, reserve, start } = LUX, gate = $('.gate'), ins = $('.ins'), hi = $('.hi'), come = $('.come'), d = $('.insd'), warm = $('.warm');
const IW = 2000, IH = 1335, OX = .472, OY = .725, PX = .48, PY = .6;
scene('.enter', p => {
 const vw = innerWidth, vh = $('.enter .stage').clientHeight, k = Math.max(vw / IW, vh / IH), px = vw < 900 ? .48 : .47, ox = OX * IW * k - (IW * k - vw) * px, oy = OY * IH * k - (IH * k - vh) * PY;
 const t = Math.min(1, p / .78), z = 1 + Math.pow(t, 2.3) * 7.4; gate.style.transformOrigin = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`; gate.style.transform = `scale(${z.toFixed(3)})`; gate.style.opacity = t > .82 ? Math.max(0, 1 - (t - .82) / .18).toFixed(3) : 1; gate.style.visibility = t >= 1 ? 'hidden' : 'visible';
 /* keep the terrace exactly behind the opening, then let it fill the room */
 const w = IW * k * z, h = IH * k * z, c = (a, m) => Math.max(0, Math.min(m, a)), l = c(ox - .125 * w, vw), r = c(ox + .13 * w, vw), a = c(oy - .175 * h, vh), b = c(oy + .13 * h, vh), cx = (l + r) / 2, cy = (a + b) / 2, s = 1.03 * Math.max((r - l) / vw, (b - a) / vh) * (1 + .06 * Math.max(0, (p - .78) / .22));
 ins.style.transform = `translate3d(${(cx - vw / 2).toFixed(1)}px,${(cy - vh / 2).toFixed(1)}px,0) scale(${s.toFixed(4)})`;
 come.style.opacity = Math.max(0, 1 - p * 9); warm.style.opacity = 1 - t; d.style.opacity = Math.max(0, Math.min(1, (p - .62) / .2)); hi.classList.toggle('on', p > .74);
});
scene('.long', p => { const im = $('.strip img'), w = im.getBoundingClientRect().width || innerHeight * 1.18 * 1.58, x = Math.max(0, w - innerWidth); $('.strip').style.transform = `translate3d(${(-x * p).toFixed(1)}px,0,0)`; });
let pl = 'terrace', tm = '20:30'; const sw = (sel, b) => $$(sel).forEach(x => x.classList.toggle('on', x === b));
$$('[data-pl]').forEach((b, i) => { const f = () => { pl = b.dataset.pl; sw('[data-pl]', b); $$('.sv img').forEach((m, n) => m.classList.toggle('on', n === i)); }; b.onclick = f; });
$$('[data-tm]').forEach(b => b.onclick = () => { tm = b.dataset.tm; sw('[data-tm]', b); });
const N = { terrace: ['On the terrace', 'في التراس'], tent: ['Under the drapes', 'تحت الستائر'], moon: ['By the moon', 'بجوار القمر'] }, T = { '09:30': ['breakfast', 'إفطار'], '14:00': ['lunch', 'غداء'], '20:30': ['dinner', 'عشاء'], '23:30': ['late evening', 'آخر الليل'] };
$('#seatB').onclick = () => reserve({ svc: 'table', place: pl, time: tm === '14:00' ? '13:00' : tm }, [N[pl][0] + ', ' + T[tm][0], N[pl][1] + '، ' + T[tm][1]]);
start();
})();
