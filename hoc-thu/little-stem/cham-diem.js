/* Chấm điểm câu nói: so câu mẫu với những gì trình duyệt nghe được, từng từ một.
   chamDiem(cauMau, [cac phuong an nghe duoc]) -> {score 0-100, heard, words:[{w, s}]}
   s: 2 = rõ, 1 = gần đúng, 0 = chưa nghe ra, null = tên riêng, không tính điểm. */
{
const NAMES = new Set(['lan','bin','na','hoa','mai','nam']);
const ONE = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TEN = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const num = n => n < 20 ? ONE[n] : n < 100 ? TEN[n / 10 | 0] + (n % 10 ? ' ' + ONE[n % 10] : '') : String(n);
// Các từ đọc giống nhau hoặc chỉ khác chính tả Anh – Mỹ thì coi là một.
const SAME = {};
for (const g of ['to too two','for four','there their theyre','by bye buy','right write','see sea','son sun','here hear','wear where','no know','road rode','our hour','meet meat','red read','ate eight','i eye','be bee','pee pea p','you u','are r','oh o','one won','not knot','new knew','some sum','tea t','ok okay','mum mom','mummy mommy mommie','mums moms','colour color','favourite favorite','pyjamas pajamas','grandma grandmama','dad dads','flower flour','week weak','high hi','brake break','tie thai','wait weight','whole hole','him hymn','pyjama pajama','cafe caf'])
  { const [k, ...r] = g.split(' '); r.forEach(x => SAME[x] = k); }
delete SAME.dads;
const canon = w => SAME[w] || w;
const IS = /^(it|he|she|that|what|who|where|there|here|how)'s$/;
// Tách câu thành các từ chuẩn; mỗi từ nhớ vị trí từ gốc (at).
const split = text => {
  const words = text.replace(/’/g, "'").replace(/[-–/]/g, ' ').split(/\s+/).filter(x => /[a-z0-9é]/i.test(x)), out = [];
  words.forEach((raw, at) => {
    let w = raw.toLowerCase().replace(/é/g, 'e');
    const time = /^(\d{1,2})[:.](\d\d)\D*$/.exec(w), money = /^\$(\d+)\D*$/.exec(w), n = /^(\d+)[.,!?]*$/.exec(w);
    if (time) w = num(+time[1]) + (+time[2] ? ' ' + num(+time[2]) : '');
    else if (money) w = num(+money[1]) + ' dollars';
    else if (n) w = num(+n[1]);
    w = w.replace(/[^a-z' ]/g, '').replace(/^'+|'+$/g, '');
    if (w === "can't") w = 'cant'; else if (w === "won't") w = 'wont'; else if (w === "let's") w = 'lets';
    else if (w === 'its') w = 'it is'; else if (w === 'im') w = 'i am'; else if (w === 'cannot') w = 'cant';
    else if (IS.test(w)) w = w.replace("'s", ' is');
    else w = w.replace(/n't$/, ' not').replace(/'m$/, ' am').replace(/'re$/, ' are').replace(/'ll$/, ' will').replace(/'ve$/, ' have').replace(/'d$/, ' would');
    w.replace(/'/g, '').split(' ').filter(Boolean).forEach(t => out.push({ t, at }));
  });
  return { words, out };
};
const near = (a, b) => { // độ giống nhau về mặt chữ, 0..1
  const m = a.length, n = b.length; let p = [...Array(n + 1).keys()];
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; }
  return 1 - p[n] / Math.max(m, n);
};
const pair = (a, b) => canon(a) === canon(b) ? 1 : a.length > 2 && b.length > 2 && near(a, b) >= .6 ? .5 : 0;
const align = (T, H) => {
  const m = T.length, n = H.length, f = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0)), b = Array.from({ length: m + 1 }, () => Array(n + 1).fill(''));
  for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) {
    if (!i && !j) continue; let v = -1e9, k = '';
    const tryIt = (x, key) => { if (x > v) { v = x; k = key; } };
    if (i && j) tryIt(f[i - 1][j - 1] + pair(T[i - 1].t, H[j - 1].t), 'm');
    if (i && j > 1 && T[i - 1].t === H[j - 2].t + H[j - 1].t) tryIt(f[i - 1][j - 2] + 1, 'h2');
    if (i > 1 && j && T[i - 2].t + T[i - 1].t === H[j - 1].t) tryIt(f[i - 2][j - 1] + 2, 't2');
    if (i) tryIt(f[i - 1][j], 'd'); if (j) tryIt(f[i][j - 1] - .15, 'x'); // từ nói thừa trừ nhẹ
    f[i][j] = v; b[i][j] = k;
  }
  const s = Array(m).fill(0); let i = m, j = n, extra = 0;
  while (i || j) { const k = b[i][j];
    if (k === 'm') { s[i - 1] = pair(T[i - 1].t, H[j - 1].t); i--; j--; }
    else if (k === 'h2') { s[i - 1] = 1; i--; j -= 2; }
    else if (k === 't2') { s[i - 1] = s[i - 2] = 1; i -= 2; j--; }
    else if (k === 'd') i--; else { j--; extra++; } }
  return { s, extra };
};
window.chamDiem = (target, alts) => {
  const T = split(target); let best = null;
  const half = /half past/i.test(target), clock = /o'clock/i.test(target);
  for (const heard of alts) {
    if (!heard.trim()) continue;
    const text = heard.replace(/\b1\/2\b|½/g, 'half').replace(/\b(\d{1,2})[:.]30\b/g, half ? 'half past $1' : '$1:30').replace(/\b(\d{1,2})[:.]00\b/g, clock ? "$1 o'clock" : '$1');
    const { s, extra } = align(T.out, split(text).out);
    const words = T.words.map((w, at) => {
      if (NAMES.has(w.toLowerCase().replace(/'s\b/, '').replace(/[^a-z]/g, ''))) return { w, s: null };
      const p = T.out.map((o, i) => o.at === at ? s[i] : -1).filter(x => x >= 0), a = p.reduce((x, y) => x + y, 0) / (p.length || 1);
      return { w, s: a >= .99 ? 2 : a >= .4 ? 1 : 0 };
    });
    const c = words.filter(x => x.s !== null), names = words.length - c.length;
    const sum = c.reduce((a, x) => a + x.s / 2, 0);
    const score = Math.max(0, Math.round(100 * sum / (c.length || 1) - 4 * Math.max(0, extra - names)));
    if (!best || score > best.score) best = { score, heard: heard.trim(), words };
  }
  return best;
};
}
