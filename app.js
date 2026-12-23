/* Nova engine v3 - kit. NOVA() expands short [en, ar] content into the full site + CRM shape. KIT.feat() builds an interactive feature. */
const P = a => a ? (Array.isArray(a) ? { en: a[0], ar: a[1] ?? a[0] } : a) : undefined;
const G = m => typeof m === 'number' ? { img: 'media/g' + m + '.webp' } : /\.(jpg|png)$/.test(m) ? { img: 'media/' + m } : { v: m };
function NOVA(o) {
 const X = o.crm, tr = { en: {}, ar: {} }, ctr = { en: {}, ar: {} };
 const put = (t, k, v) => { t.en[k] = v[0]; t.ar[k] = v[1] ?? v[0]; };
 Object.entries(o.t).forEach(([k, v]) => put(tr, k, v));
 put(tr, 'demoNote', o.note || [`A private demo by Nova Digital Foundry for ${o.name[0]}. Photos come from the business's public Google profile (enhanced), videos are free Pexels clips for display only, and reviews are real Google reviews.`, `نموذج تجريبي خاص من Nova Digital Foundry لصالح ${o.name[1]}. الصور من صفحة النشاط العامة على جوجل (بعد تحسينها)، ومقاطع الفيديو لقطات مجانية من Pexels للعرض فقط، والتقييمات حقيقية من جوجل.`]);
 Object.entries(X.w || {}).forEach(([k, v]) => put(ctr, k, v));
 const opt = a => a.map(x => ({ v: x[0], en: x[1], ar: x[2] ?? x[1] }));
 const TY = { s: 'select', n: 'number', d: 'date', t: 'text', a: 'textarea', h: 'times' };
 const fld = f => { const [k, ty, n, e = {}] = f, r = Object.assign({ k, type: TY[ty] }, P(n), e); if (ty === 's') r.opts = opt(e.opts); if (ty === 't') delete r.type; if (e.ph) r.ph = P(e.ph); return r; };
 const fill = (s, j, h) => s.replace(/\{(\w+)\}/g, (_, k) => k === 'name' ? j.name.split(' ')[0] : k === 'date' ? h.fmtD(j.date) : k === 'time' ? (j.time || '') : k === 'svc' ? h.svN(j) : k === 'id' ? j.id : k === 'left' ? h.money((+j.total || 0) - (+j.paid || 0)) : (h.fv(j, k) || '')).replace(/ +([,.،])/g, '$1');
 const L = h => h.lang === 'ar' ? 1 : 0;
 return {
  key: o.key, lang: 'en', name: P(o.name), sub: P(o.sub), title: P(o.title), look: o.look || {}, order: o.order,
  phone: o.phone, phoneShow: o.phone.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1 $2 $3'), wa: '2' + o.phone,
  soc: o.soc, rating: o.rating, ratingTxt: { en: o.count + ' Google reviews', ar: o.count + ' تقييمًا على جوجل' },
  stats: o.stats.map(s => ({ v: s[0], va: ARV[s[0]] || s[0], en: s[1], ar: s[2] })), marquee: { en: o.marquee[0].split('|'), ar: o.marquee[1].split('|') },
  hero: Object.assign({ mode: 'cine' }, o.hero), big: o.big,
  cats: o.cats.map(c => Object.assign({ id: c[0] }, P(c[1]))),
  services: o.services.map(s => Object.assign({ id: s[0], cat: s[1] }, G(s[2]), P(s[3]), { dEn: s[4][0], dAr: s[4][1], meta: s[5] ? [P(s[5])] : null, incEn: s[6][0].split('|'), incAr: s[6][1].split('|') })),
  works: o.works.map(w => Object.assign({ v: w[0] }, P(w[1]), { sEn: w[2][0], sAr: w[2][1] })),
  wall: o.wall.map(w => Array.isArray(w) ? Object.assign(G(w[0]), P(w[1])) : G(w)),
  why: o.why.map(w => Object.assign(P(w[0]), { dEn: w[1][0], dAr: w[1][1] })),
  reviews: o.reviews.map(r => ({ n: r[0], en: r[1], ar: r[2] })),
  visit: { addr: P(o.visit.addr), hours: P(o.visit.hours), note: P(o.visit.note), q: o.visit.q, map: 'https://www.google.com/maps/search/?api=1&query=' + (o.visit.mapq ? encodeURIComponent(o.visit.mapq) : o.visit.q) },
  form: { svcLabel: P(o.form.label), svcReq: o.form.req, fields: o.form.fields.map(fld) },
  T: tr,
  crm: {
   prefix: X.prefix, start: X.start, money: X.money !== false, item: P(X.item), flow: X.flow.map(f => ({ id: f[0], en: f[1], ar: f[2] })), doneId: X.done, lostId: 'lost', lost: P(X.lost || ['Cancelled', 'ملغي']),
   kpi: X.kpi, kpiExtra: X.extra ? (I, h) => X.extra.map(([l, f]) => [l[L(h)], f(I)]) : null,
   sources: X.sources.split(' '), fields: X.fields.map(fld), blank: X.blank || {}, custCol: X.custCol,
   line: (j, h) => X.line ? X.line.map(k => k === 'svc' ? h.svN(j) : h.fv(j, k)).filter(Boolean).join(' · ') : h.svN(j),
   msgs: (j, h) => X.msgs.map(m => Object.assign({}, P(m[0]), { text: fill(m[1 + L(h)], j, h) })),
   follow: Object.assign({ days: X.follow[0] }, P(X.follow[1]), { msg: (j, h) => fill(X.follow[2 + L(h)], j, h) }),
   print: P(X.print), T: ctr,
   seed: X.seed.map(s => Object.assign({ name: s[0], phone: s[1], services: s[2].split('|').filter(Boolean), d: s[3], time: s[4], status: s[5], source: s[6], total: s[8] || 0, paid: s[9] || 0 }, s[7]))
  }
 };
}
const ARV = {"24 h": "24 ساعة", "A/C": "مكيّفة", "By hand": "يدوي", "1 of 1": "قطعة واحدة", "Eng. Yasser": "م. ياسر", "1870s": "1870", "Zamalek": "الزمالك", "Your name": "اسمك", "One": "واحد", "On": "التزام", "Two brothers": "شقيقان", "Open air": "هواء طلق", "One team": "فريق واحد", "Made": "تفصيل", "Villa 152": "فيلا 152", "Family": "عائلة", "Korba": "الكوربة", "Vet": "بيطري", "Dog cab": "تاكسي", "Private": "خاص", "Dokki": "الدقي", "Fri": "الجمعة", "Ahmed Orabi": "أحمد عرابي", "18K": "عيار 18", "9 PM": "9 م", "2 AM": "2 ص", "11 PM": "11 م", "12–11 PM": "12–11 م", "10 AM": "10 ص", "3 AM": "3 ص", "2–10 PM": "2–10 م", "12 AM": "12 ص", "4–9 PM": "4–9 م", "8 AM": "8 ص"};
const KIT = {
 feat(F) {
  const st = F.st || {};
  const mk = ctx => {
   const i = ctx.lang === 'ar' ? 1 : 0, tx = a => Array.isArray(a) ? (a[i] ?? a[0]) : a;
   const on = (k, v) => Array.isArray(st[k]) ? st[k].includes(v) : String(st[k]) === String(v);
   return { ctx, st, i, tx, $: ctx.$, $$: ctx.$$,
    lab: a => `<p class="k-l">${tx(a)}</p>`,
    seg: (k, opts) => `<div class="k-seg" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}">${tx(o[1])}</button>`).join('')}</div>`,
    thumbs: (k, opts, cls = '') => `<div class="k-th ${cls}" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}"><img src="media/${o[2]}" alt="" loading="lazy"><span>${tx(o[1])}</span></button>`).join('')}</div>`,
    sw: (k, opts) => `<div class="k-sw" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}" title="${tx(o[1])}"><i style="background:${o[2]}"></i><span>${tx(o[1])}</span></button>`).join('')}</div>`,
    num: (k, min, max, step = 1) => `<div class="k-num" data-num="${k}" data-min="${min}" data-max="${max}" data-step="${step}"><button type="button" data-d="-1" aria-label="-">−</button><b>${st[k]}</b><button type="button" data-d="1" aria-label="+">+</button></div>`,
    form: o => `<div class="k-form"><div class="k-2"><label><span>${tx(['Name', 'الاسم'])}</span><input id="kN" autocomplete="name"></label><label><span>${tx(['WhatsApp', 'واتساب'])}</span><input id="kP" dir="ltr" inputmode="tel" autocomplete="tel"></label></div>
     ${o.day !== false ? `<div class="k-2"><label><span>${tx(o.day || ['Day', 'اليوم'])}</span><input id="kD" type="date" min="${ctx.DB.off(0)}" value="${ctx.DB.off(o.def ?? 1)}"></label>${o.times ? `<label><span>${tx(['Time', 'الساعة'])}</span><select id="kT">${o.times.map(x => `<option>${x}</option>`).join('')}</select></label>` : ''}</div>` : ''}
     <button type="button" class="btn pri wide" id="kB">${tx(o.btn)}</button><p class="err" id="kE" hidden>${tx(['Please add your name and number.', 'يرجى كتابة الاسم ورقم الهاتف.'])}</p><div class="k-ok" id="kO" hidden></div></div>`
   };
  };
  return {
   render(ctx) { const k = mk(ctx); return `<div class="feat"><div class="head"><p class="kick">${k.tx(F.head[0])}</p><h2>${k.tx(F.head[1])}</h2><p class="lead">${k.tx(F.head[2])}</p></div>${F.html(k)}</div>`; },
   after(ctx) {
    const k = mk(ctx), root = ctx.$('#feature'), $ = ctx.$;
    const mark = key => ctx.$$('[data-k="' + key + '"]', root).forEach(b => { const v = b.dataset.v, y = Array.isArray(st[key]) ? st[key].includes(v) : String(st[key]) === v; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); });
    const draw = key => { F.draw && F.draw(k, key); };
    k.draw = draw; k.mark = mark;
    root.onclick = e => {
     const b = e.target.closest('[data-k]'), n = e.target.closest('[data-num] [data-d]');
     if (b) { const key = b.dataset.k, v = b.dataset.v; if (Array.isArray(st[key])) st[key] = st[key].includes(v) ? st[key].filter(x => x !== v) : [...st[key], v].slice(-(F.max?.[key] || 99)); else st[key] = v; mark(key); draw(key); }
     if (n) { const w = n.parentNode, key = w.dataset.num; st[key] = Math.max(+w.dataset.min, Math.min(+w.dataset.max, st[key] + n.dataset.d * w.dataset.step)); w.querySelector('b').textContent = st[key]; draw(key); }
    };
    F.bind && F.bind(k); draw();
    ctx.watch(root);
    const B = $('#kB'); if (B) B.onclick = () => {
     const n = $('#kN').value.trim(), ph = $('#kP').value.replace(/\D/g, ''), okN = n.length > 1, okP = ph.length >= 8;
     $('#kN').classList.toggle('bad', !okN); $('#kP').classList.toggle('bad', !okP); $('#kE').hidden = okN && okP; if (!okN || !okP) return;
     const it = ctx.DB.add(Object.assign({ name: n, phone: ph, date: $('#kD')?.value || ctx.DB.off(0), time: $('#kT')?.value || '', status: C.crm.flow[0].id, source: 'website' }, F.rec(k)));
     const m = `${k.tx(C.name.en ? [C.name.en, C.name.ar] : '')} · ${it.id}\n${n}\n${F.msg(k)}${$('#kD') ? '\n' + it.date + (it.time ? ' ' + it.time : '') : ''}`;
     $('#kO').hidden = false; $('#kO').innerHTML = `<b>✓ ${k.tx(['Received. Your reference is', 'تم الاستلام. رقم الطلب'])} <bdi>${it.id}</bdi></b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(m)}">${k.tx(['Send on WhatsApp', 'إرسال على واتساب'])}</a>`;
    };
   }
  };
 }
};
/* Nova Lux: the short data shape for the bespoke sites */
const LX = o => Object.assign(NOVA(Object.assign({ stats: [], marquee: ['', ''], cats: [], works: [], wall: [], why: [], reviews: [], soc: [], t: {}, big: null }, o, { services: o.services.map(s => [s[0], 'x', 'x.webp', s[1], ['', ''], null, ['', '']]) })), { say: o.say });
const lxSay = (c, o) => { o.services.forEach((s, i) => { if (s[2]) c.services[i].say = P(s[2]); }); return c; };

;const O = {
 key: 'al', name: ['Alira', 'أليرا'], sub: ['Restaurant, New Cairo', 'مطعم، القاهرة الجديدة'], title: ['Alira | Restaurant, New Cairo', 'أليرا | مطعم، القاهرة الجديدة'], phone: '01557049004', rating: 4.7, count: 227,
 services: [['table', ['A table', 'طاولة'], ['a table', 'طاولة']], ['birthday', ['Birthday', 'عيد ميلاد'], ['a birthday table', 'طاولة عيد ميلاد']], ['family', ['Family gathering', 'تجمع عائلي'], ['a family gathering', 'تجمعًا عائليًا']], ['work', ['Company evening', 'أمسية شركة'], ['a company evening', 'أمسية للشركة']]],
 visit: { addr: ['South 90, New Cairo', 'التسعين الجنوبي، القاهرة الجديدة'], hours: ['Every day, 9 AM to 2 AM', 'يوميًا من 9 صباحًا إلى 2 بعد منتصف الليل'], note: ['', ''], q: '30.0247483,31.5006607' },
 say: ['{name} would like {svc} for {people}, {place}, {date} at {time}. Please confirm on {phone}.', '{name} يود حجز {svc} لعدد {people}، {place}، {date} {time}. التأكيد على {phone}.'],
 form: { label: ['Occasion', 'المناسبة'], req: true, fields: [['people', 's', ['Guests', 'الضيوف'], { def: '2', opts: [['1', 'one', 'شخص'], ['2', 'two', 'شخصين'], ['3', 'three', '3 أشخاص'], ['4', 'four', '4 أشخاص'], ['5', 'five', '5 أشخاص'], ['6', 'six', '6 أشخاص'], ['8', 'eight', '8 أشخاص'], ['12', 'twelve', '12 شخصًا'], ['20', 'twenty or more', '20 أو أكثر']] }], ['place', 's', ['Where', 'المكان'], { def: 'terrace', opts: [['terrace', 'on the terrace', 'في التراس'], ['tent', 'under the drapes', 'تحت الستائر'], ['moon', 'by the moon', 'بجوار القمر']] }], ['date', 'd', ['Day', 'اليوم'], { def: 0, days: 30 }], ['time', 'h', ['Time', 'الساعة'], { list: ['09:30', '11:00', '13:00', '15:00', '17:30', '19:00', '20:30', '22:00', '23:30'] }]] },
 crm: {
  prefix: 'AL', start: 2210, money: false, item: ['reservation', 'حجز'], done: 'done', kpi: ['new', 'ok', 'seated', 'done'],
  flow: [['new', 'New request', 'طلب جديد'], ['ok', 'Confirmed', 'مؤكد'], ['seated', 'Seated', 'على الطاولة'], ['done', 'Finished', 'انتهى']],
  sources: 'website instagram referral walkin repeat google', custCol: 'likes', line: ['people', 'place', 'svc'],
  fields: [['people', 's', ['Guests', 'الضيوف'], { card: 1, opts: [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['5', '5'], ['6', '6'], ['8', '8'], ['12', '12'], ['20', '20+']] }], ['place', 's', ['Where', 'المكان'], { card: 1, opts: [['terrace', 'Terrace', 'التراس'], ['tent', 'Under the drapes', 'تحت الستائر'], ['moon', 'By the moon', 'بجوار القمر']] }], ['tab', 't', ['Table', 'رقم الطاولة'], { card: 1 }], ['diet', 't', ['Allergies', 'حساسية الطعام']], ['likes', 't', ['Remembers', 'ملاحظات الضيف']], ['pick', 't', ['Chosen on the website', 'اختيار الموقع']]],
  w: { v_board: ['Reservations', 'الحجوزات'], newItem: ['+ New reservation', '+ حجز جديد'], v_cust: ['Guests', 'الضيوف'] },
  extra: [[['Guests expected tonight', 'ضيوف الليلة'], I => I.filter(j => j.date === DB.off(0) && ['new', 'ok', 'seated'].includes(j.status)).reduce((a, j) => a + (+j.people || 0), 0)]],
  msgs: [[['Confirm the table', 'تأكيد الطاولة'], 'Good evening {name}, your table at Alira is confirmed for {date} {time}, {place}. We are looking forward to it.', 'مساء الخير {name}، طاولتك في أليرا مؤكدة يوم {date} {time}، {place}. ننتظركم.'], [['Remind tonight', 'تذكير الليلة'], 'Hello {name}, a small reminder of your table at Alira tonight at {time}. If plans change, just reply here.', 'أهلًا {name}، تذكير بطاولتك في أليرا الليلة {time}. لو تغيرت الخطة رد علينا هنا.']],
  follow: [1, ['Say thank you', 'رسالة شكر'], 'Hello {name}, thank you for last night. If you enjoyed Alira, a few words on Google would mean a lot to the team.', 'أهلًا {name}، شكرًا على ليلة أمس. لو أعجبتكم أليرا، كلمات قليلة على جوجل تسعد الفريق جدًا.'], print: ['Table card', 'بطاقة الطاولة'],
  seed: [['Nour Hatem', '01055503101', 'birthday', 0, '20:30', 'ok', 'instagram', { people: '8', place: 'terrace', tab: 'T4', likes: 'Cake at 10 PM' }], ['Karim Adel', '01055503102', 'table', 0, '21:00', 'new', 'website', { people: '2', place: 'moon' }], ['Heba Mostafa', '01055503103', 'family', 0, '14:00', 'seated', 'repeat', { people: '6', place: 'terrace', tab: 'T1', diet: 'Nuts', likes: 'High chair' }], ['Ziad Sameh', '01055503104', 'work', 2, '19:00', 'new', 'website', { people: '20', place: 'tent' }], ['Lina Farag', '01055503105', 'table', 1, '22:00', 'ok', 'google', { people: '4', place: 'tent', tab: 'D2' }], ['Omar Sabry', '01055503106', 'table', 0, '19:30', 'ok', 'repeat', { people: '2', place: 'terrace', tab: 'T7', likes: 'Quiet corner' }], ['Yara Magdy', '01055503107', 'family', 3, '13:00', 'ok', 'referral', { people: '12', place: 'terrace', tab: 'T2-T3' }], ['Seif Tamer', '01055503108', 'table', -1, '21:00', 'done', 'instagram', { people: '2', place: 'moon' }], ['Amira Nabil', '01055503109', 'birthday', -2, '20:00', 'done', 'repeat', { people: '12', place: 'tent', fu: 1 }], ['Hany Wagdy', '01055503110', 'table', -3, '23:30', 'done', 'walkin', { people: '4', place: 'terrace' }]]
 }
};
const C = lxSay(LX(O), O);

;/* Nova engine v2 - demo store in the browser (localStorage). Website requests land in the CRM at once. */
const DB = (() => {
 const K = (C.key || 'demo') + '2_', day = 864e5;
 const iso = d => { const x = new Date(d); return new Date(x.getTime() - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
 const off = n => iso(Date.now() + n * day);
 const get = k => { try { return JSON.parse(localStorage.getItem(K + k)) || []; } catch (e) { return []; } };
 const put = (k, v) => localStorage.setItem(K + k, JSON.stringify(v));
 const P = C.crm.prefix || 'B', N0 = C.crm.start || 1200;
 function seed() {
  if (localStorage.getItem(K + 'seeded')) return;
  const items = (C.crm.seed || []).map((r, i) => {
   const o = Object.assign({ services: [], status: C.crm.flow[0].id, source: 'walkin', notes: '', total: 0, paid: 0, time: '' }, r);
   o.id = P + (N0 + i); o.date = off(r.d || 0); o.created = off((r.d || 0) - (r.c ?? 2)); delete o.d; delete o.c;
   if (o.status === C.crm.doneId) o.doneOn = o.date;
   if (r.fu) { o.followed = o.date; delete o.fu; }
   return o;
  });
  put('items', items); localStorage.setItem(K + 'seeded', '1');
 }
 seed();
 return {
  iso, off,
  items: () => get('items'),
  save: v => put('items', v),
  add(o) { const a = get('items'); const n = Object.assign({ id: P + (N0 + a.length + 40 + Math.floor(Math.random() * 50)), created: iso(Date.now()), status: C.crm.flow[0].id, total: 0, paid: 0, notes: '', services: [] }, o); a.unshift(n); put('items', a); return n; },
  reset() { Object.keys(localStorage).filter(k => k.startsWith(K)).forEach(k => localStorage.removeItem(k)); seed(); }
 };
})();

;/* Nova Lux core. Page text is English in the HTML with its Arabic beside it in data-ar. Everything specific to a site is in page.js and data.js */
document.documentElement.classList.add('js');
const LUX = (() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const H = document.documentElement, LK = C.key + '_lang', still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem(LK) || 'en'; if (lang !== 'ar') lang = 'en';
const hooks = [], scenes = [], tx = a => Array.isArray(a) ? a[lang === 'ar' ? 1 : 0] : a, nm = o => o ? (lang === 'ar' ? o.ar ?? o.en : o.en) : '';
const U = {
 svc: ['a visit', 'زيارة'], fPick: ['Your choice', 'اختيارك'], bad: ['Please add your name and a number we can reach.', 'من فضلك اكتب اسمك ورقمًا نصل إليك عليه.'],
 send: ['Send request', 'إرسال الطلب'], fine: ['We reply on WhatsApp or by phone. Nothing is paid online.', 'نرد على واتساب أو بالهاتف. لا يوجد دفع إلكتروني.'], notes: ['Anything we should know? (optional)', 'هل هناك ما نحتاج أن نعرفه؟ (اختياري)'],
 okT: ['Thank you. It is with us.', 'شكرًا لك. وصلنا طلبك.'], okP: ['We will confirm with you shortly. For a faster answer, send the same request on WhatsApp.', 'سنؤكد معك قريبًا. وللرد الأسرع أرسل الطلب نفسه على واتساب.'], okW: ['Send on WhatsApp', 'إرسال على واتساب'], again: ['Make another request', 'طلب آخر'], ref: ['Reference', 'رقم الطلب'], hello: ['Hello, a new request from the website', 'السلام عليكم، طلب جديد من الموقع'], name: ['your name', 'اسمك'], phone: ['mobile number', 'رقم الهاتف'], any: ['any time', 'أي وقت'], nameL: ['Name', 'الاسم'], choice: ['Request', 'الطلب']
};
const wa = m => `https://wa.me/${C.wa}?text=${encodeURIComponent(m)}`;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* language */
function split(el) {
 let i = 0; const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { f.append(' '); return; } const s = document.createElement('span'), t = document.createElement('i'); s.className = 'w'; t.style.setProperty('--i', i++); t.textContent = w; s.append(t); f.append(s); }); c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'SVG') walk(c); }); };
 walk(el);
}
function setLang(l) {
 lang = l; H.lang = l; H.dir = l === 'ar' ? 'rtl' : 'ltr'; localStorage.setItem(LK, l);
 $$('[data-ar]').forEach(e => { if (e._en === undefined) e._en = e.innerHTML; e.innerHTML = l === 'ar' ? e.dataset.ar : e._en; if (e.hasAttribute('data-split')) split(e); });
 [['alt', 'arAlt'], ['aria-label', 'arLabel']].forEach(([a, d]) => $$(`[data-${d.replace(/[A-Z]/g, c => '-' + c.toLowerCase())}]`).forEach(e => { const k = '_' + d; if (e[k] === undefined) e[k] = e.getAttribute(a) || ''; e.setAttribute(a, l === 'ar' ? e.dataset[d] : e[k]); }));
 $$('[data-lang]').forEach(b => { b.textContent = l === 'ar' ? 'English' : 'العربية'; b.lang = l === 'ar' ? 'en' : 'ar'; });
 document.title = nm(C.title); $$('[data-crm]').forEach(a => a.href = 'crm.html?lang=' + l); $$('[data-wa]').forEach(a => a.href = wa(tx(a.dataset.wa ? JSON.parse(a.dataset.wa) : ['Hello, I have a question.', 'السلام عليكم، لدي سؤال.'])));
 booking(); hooks.forEach(f => f(l)); requestAnimationFrame(tick);
}

/* reveals and films */
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -9% 0px', threshold: .05 });
const watch = (r = document) => $$('[data-rv],[data-split],[data-img],[data-line]', r).forEach(e => seen.observe(e));
const film = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = innerWidth < 900 ? v.dataset.src.replace('.mp4', '-m.mp4') : v.dataset.src; if (!still) v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '220px 0px' });
const films = (r = document) => $$('video[data-src]', r).forEach(v => { v.muted = true; v.loop = true; v.playsInline = true; film.observe(v); });

/* scroll scenes: smoothed progress, no hijacked scrolling */
function scene(el, fn, { pin = true } = {}) { if (typeof el === 'string') el = $(el); if (!el) return; scenes.push({ el, fn, pin, p: -1 }); }
let run = false, lastY = -1;
const goal = s => { const r = s.el.getBoundingClientRect(), v = innerHeight; return s.pin ? Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - v))) : Math.min(1, Math.max(0, (v - r.top) / (v + r.height))); };
function tick() {
 let busy = false; for (const s of scenes) { const g = goal(s); if (s.p < 0 || still) s.p = g; else { const d = g - s.p; if (Math.abs(d) > .0004) { s.p += d * .11; busy = true; } else s.p = g; } if (s.l !== s.p) { s.l = s.p; s.fn(s.p); } }
 run = busy; if (busy) requestAnimationFrame(tick);
}
const kick = () => { if (!run) { run = true; requestAnimationFrame(tick); } };
$$('[data-par]').forEach(e => scene(e.parentElement, p => { e.style.transform = `translate3d(0,${((p - .5) * -100 * e.dataset.par).toFixed(2)}%,0) scale(${1 + Math.abs(e.dataset.par)})`; }, { pin: false }));
const top = $('.top'), bar = $('.pbar');
addEventListener('scroll', () => { const y = scrollY; if (top) { top.classList.toggle('solid', y > innerHeight * .7); top.classList.toggle('hide', y > lastY + 4 && y > 300 && !H.classList.contains('menu-on')); if (y < lastY - 4) top.classList.remove('hide'); } if (bar) bar.classList.toggle('on', y > innerHeight * .8 && !nearBook()); lastY = y; kick(); }, { passive: true });
const nearBook = () => { const b = $('#book'); if (!b) return false; const r = b.getBoundingClientRect(); return r.top < innerHeight * .75 && r.bottom > 120; };
addEventListener('resize', () => { scenes.forEach(s => s.l = undefined); kick(); });
const to = s => { const e = typeof s === 'string' ? $(s) : s; if (e) e.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); };

/* menu */
const mb = $('#menuBtn'), setMenu = o => { H.classList.toggle('menu-on', o); mb.setAttribute('aria-expanded', o); };
if (mb) { mb.onclick = () => setMenu(!H.classList.contains('menu-on')); $$('.menu a[href^="#"]').forEach((a, i) => { a.style.setProperty('--n', i); }); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href').length > 1) { e.preventDefault(); if (mb) setMenu(false); to(a.getAttribute('href')); } const l = e.target.closest('[data-lang]'); if (l) { setLang(lang === 'ar' ? 'en' : 'ar'); watch(); } const v = e.target.closest('[data-view]'); if (v) openView(v); });

/* viewer */
let V, set = [], at = 0;
function openView(el) {
 if (!V) { V = document.createElement('div'); V.className = 'view'; V.setAttribute('role', 'dialog'); V.innerHTML = '<img alt=""><p></p><button class="x" aria-label="Close">×</button><button class="p" aria-label="Previous">←</button><button class="n" aria-label="Next">→</button>'; document.body.append(V); V.onclick = e => { const c = e.target.className; if (c === 'p') show(-1); else if (c === 'n') show(1); else if (e.target.tagName !== 'IMG') V.classList.remove('on'); }; let sx = 0; V.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true }); V.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show((d < 0 ? 1 : -1) * (lang === 'ar' ? -1 : 1)); }); }
 set = $$(`[data-view="${el.dataset.view}"]`); at = set.indexOf(el); V.classList.add('on'); show(0);
}
function show(d) { at = (at + d + set.length) % set.length; const e = set[at], im = e.tagName === 'IMG' ? e : $('img', e), i = $('img', V); i.classList.add('sw'); setTimeout(() => { i.src = e.dataset.full || im.currentSrc || im.src; i.alt = im.alt; $('p', V).textContent = im.alt; i.onload = () => i.classList.remove('sw'); }, d ? 260 : 0); }
addEventListener('keydown', e => { if (e.key === 'Escape') { V?.classList.remove('on'); if (mb) setMenu(false); } if (V?.classList.contains('on')) { if (e.key === 'ArrowRight') show(lang === 'ar' ? -1 : 1); if (e.key === 'ArrowLeft') show(lang === 'ar' ? 1 : -1); } });

/* booking, written as a sentence */
const long = d => d ? new Date(d + 'T12:00').toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '…';
const day = (d, o = { weekday: 'long', day: 'numeric', month: 'long' }) => d === DB.off(0) ? tx(['today', 'اليوم']) : d === DB.off(1) ? tx(['tomorrow', 'غدًا']) : new Date(d + 'T12:00').toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', o);
let pick = null;
const F = () => $('#bookForm');
function control(k, old) {
 if (k === 'name') return `<input type="text" name="name" autocomplete="name" aria-label="${tx(U.nameL)}" placeholder="${tx(U.name)}" value="${esc(old.name)}">`;
 if (k === 'phone') return `<input type="tel" name="phone" autocomplete="tel" inputmode="tel" dir="ltr" aria-label="${tx(U.phone)}" placeholder="${tx(U.phone)}" value="${esc(old.phone)}">`;
 if (k === 'svc') return `<select name="svc" aria-label="${nm(C.form.svcLabel)}">${C.services.map(s => `<option value="${s.id}" ${old.svc === s.id ? 'selected' : ''}>${nm(s.say || s)}</option>`).join('')}</select>`;
 const f = C.form.fields.find(x => x.k === k); if (!f) return ''; const v = old[k] ?? (f.type === 'date' ? DB.off(f.def ?? 1) : f.def ?? '');
 if (f.type === 'date' && f.days) return `<select name="${k}" aria-label="${nm(f)}">${Array.from({ length: f.days }, (_, i) => DB.off(i + (f.from || 0))).map(x => `<option value="${x}" ${x === v ? 'selected' : ''}>${day(x)}</option>`).join('')}</select>`;
 if (f.type === 'date') return `<span class="dt"><b>${long(v)}</b><input type="date" name="${k}" aria-label="${nm(f)}" min="${DB.off(0)}" value="${v}"></span>`;
 if (f.type === 'select' || f.type === 'times') { const O = f.type === 'times' ? [{ v: '', en: U.any[0], ar: U.any[1] }, ...f.list.map(t => ({ v: t, en: t, ar: t }))] : f.opts; return `<select name="${k}" aria-label="${nm(f)}">${O.map(o => `<option value="${o.v}" ${String(v) === String(o.v) ? 'selected' : ''}>${nm(o)}</option>`).join('')}</select>`; }
 return `<input type="${f.type || 'text'}" name="${k}" aria-label="${nm(f)}" ${f.type === 'date' ? `min="${DB.off(0)}"` : ''} placeholder="${esc(nm(f.ph) || nm(f))}" value="${esc(v)}">`;
}
function booking() {
 const f = F(); if (!f) return; const old = {}; if (f.elements.name) new FormData(f).forEach((v, k) => old[k] = v);
 f.noValidate = true; f.innerHTML = `<div class="picked" hidden><span></span><button type="button" aria-label="×">×</button></div><p class="say">${tx(C.say).replace(/\{(\w+)\}/g, (_, k) => control(k, old))}</p>
 <label class="say-n"><span>${tx(U.notes)}</span><textarea name="notes" rows="1">${esc(old.notes)}</textarea></label><p class="err" hidden>${tx(U.bad)}</p><button class="send" type="submit">${tx(U.send)}</button><p class="fine">${tx(U.fine)}</p>`;
 $('.picked button', f).onclick = () => { pick = null; showPick(); }; showPick();
 $$('.dt input', f).forEach(i => { i.onchange = () => { i.previousElementSibling.textContent = long(i.value); }; i.onclick = () => { try { i.showPicker(); } catch {} }; });
 f.onsubmit = e => {
  e.preventDefault(); const d = Object.fromEntries(new FormData(f)), n = (d.name || '').trim(), ph = (d.phone || '').replace(/[٠-٩]/g, x => '٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/\D/g, ''); const a = n.length > 1, b = ph.length >= 8;
  f.elements.name.classList.toggle('bad', !a); f.elements.phone.classList.toggle('bad', !b); $('.err', f).hidden = a && b; if (!a || !b) { (a ? f.elements.phone : f.elements.name).focus({ preventScroll: false }); return; }
  const r = { name: n, phone: ph, services: d.svc ? [d.svc] : [], source: 'website', notes: (d.notes || '').trim(), pick: pick ? pick.text[0] : '' }; C.form.fields.forEach(x => r[x.k] = x.type === 'number' ? +d[x.k] || 0 : d[x.k] ?? ''); if (pick?.rec) Object.assign(r, pick.rec);
  const it = DB.add(r), L = [`${tx(U.hello)} (${it.id})`, `${tx(U.nameL)}: ${n}`]; if (d.svc) L.push(`${tx(U.choice)}: ${nm(C.services.find(s => s.id === d.svc))}`); C.form.fields.forEach(x => { const v = d[x.k]; if (v) L.push(`${nm(x)}: ${x.opts ? nm(x.opts.find(o => o.v === v)) : x.type === 'date' ? new Date(v + 'T12:00').toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : v}`); }); if (pick) L.push(`${tx(U.fPick)}: ${tx(pick.text)}`); if (r.notes) L.push(r.notes);
  const o = $('#bookDone'); o.innerHTML = `<h3>${tx(U.okT)}</h3><p>${tx(U.okP)}</p><p class="ref">${tx(U.ref)} <bdi>${it.id}</bdi></p><div class="row"><a class="send" id="okWa" target="_blank" rel="noopener" href="${wa(L.join('\n'))}">${tx(U.okW)}</a><button type="button" class="go" id="okAgain">${tx(U.again)}</button></div>`; o.hidden = false; f.hidden = true; pick = null;
  $('#okAgain').onclick = () => { o.hidden = true; f.reset(); f.hidden = false; f.elements.name.value = ''; f.elements.phone.value = ''; showPick(); };
 };
}
function showPick() { const p = $('.picked', F()); if (!p) return; p.hidden = !pick; if (pick) $('span', p).textContent = `${tx(U.fPick)}: ${tx(pick.text)}`; }
/* send a choice made anywhere on the page to the booking sentence */
function reserve(vals = {}, text, rec) { const f = F(); if (f.hidden) $('#okAgain')?.click(); Object.entries(vals).forEach(([k, v]) => { const e = f.elements[k]; if (e) { e.value = v; e.onchange?.(); } }); if (text) { pick = { text, rec }; showPick(); } to('#book'); }

/* map waits until it is near, then fades in */
const mp = $('.map iframe'); if (mp) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); mp.onload = () => mp.classList.add('on'); mp.src = `https://www.google.com/maps?q=${C.visit.q}&z=16&output=embed&hl=${lang}`; } }, { rootMargin: '400px' }).observe(mp);

function start() {
 setLang(lang); films();
 const first = !H.classList.contains('seen'), hold = first && !still ? 1700 : 0; try { sessionStorage.setItem(C.key + '_in', 1); } catch {}
 let gone = false; const go = () => { if (gone) return; gone = true; H.classList.add('ready'); watch(); tick(); };
 if (!first) return go();
 /* the intro stays until the first photograph is ready, but never longer than about three seconds after this file arrives */
 const im = $('main img'), later = () => setTimeout(go, Math.max(0, hold - performance.now())); (im?.decode ? im.decode() : Promise.resolve()).then(later, later); setTimeout(go, Math.max(hold - performance.now(), 3200));
}
return { $, $$, day, tx, nm, wa, esc, scene, hooks, reserve, to, watch, films, start, still, tick: kick, get lang() { return lang; } };
})();

;(() => {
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
