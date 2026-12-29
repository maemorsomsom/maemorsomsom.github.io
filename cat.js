/* ลูกเล่นแม่หมอส้มส้ม: เดินผ่านจอ หยุดหันมาทักแล้วเดินต่อ สลับกับโผล่มาจากขอบล่าง ใช้ร่วมกันทุกหน้า ไม่เก็บข้อมูลใด ๆ */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var K = 'som_cat_off', off = false; try { off = sessionStorage.getItem(K) === '1'; } catch (e) {}
  if (off) return;
  var D = document, EN = function () { return D.documentElement.lang === 'en'; }, P = location.pathname, n = 0, MAX = 6;
  /* คำทักของแม่หมอ แก้หรือเพิ่มได้ในรายการนี้ สุ่มทีละประโยค ไม่ซ้ำจนกว่าจะครบ */
  var ALL = ['แอบดูอยู่น้า 👀|ดูดวงเพื่อใครเอ่ย', 'อย่าจ้องนาน เดี๋ยวส้มส้มเขิน 🙈', 'เดินผ่านเฉย ๆ ไม่ได้มาขอปลาทูเลย 🐟', 'ดูดวงเสร็จ เกาคางให้ส้มส้มด้วยน้า 😽',
    'ถอนหายใจทำไมคะ มา ๆ ส้มส้มดูให้ 🔮', 'ขอโทษค่ะ แมวเดินผ่านกล้อง 🐈', 'เลื่อนเร็วจัง ส้มส้มเดินตามไม่ทัน 😹', 'แชร์ให้เพื่อนยัง หรือจะเก็บไว้คนเดียว 🤭'];
  var TH = P.indexOf('/pichong') === 0 ? ['ชงกาแฟเป็นไหมคะ ส้มส้มชงไม่เป็น ☕', 'ปีชงไม่กลัว กลัวปลาทูหมดมากกว่า 🐟', 'มาเช็กให้ตัวเอง หรือเช็กให้แฟนเก่า 🤭', 'ปีแมวไม่มี ส้มส้มเลยรอดทุกปี 😹']
    : P.indexOf('/wallpaper') === 0 ? ['เลือกนานจัง เลือกแฟนนานงี้ไหมคะ 🤭', 'เลือกรูปส้มส้มสิ น่ารักสุดแล้ว 😽', 'โหลดไปแล้ว อย่าลืมเปลี่ยนจริง ๆ น้า 📱', 'รูปไหนก็สวย แต่ตัวจริงสวยกว่า ✨']
    : P.indexOf('/duang') === 0 ? ['อ่านเรื่องความรักก่อนใช่ไหม รู้นะ 😏', 'จำเวลาเกิดไม่ได้ โทรถามแม่ด่วน 📞', 'เงินจะเข้าไหมไม่รู้ แต่แมวเข้าแล้ว 🐾', 'อ่านครบทุกข้อยัง ส้มส้มเขียนจนเมื่อยเท้า 🐾']
    : ['ได้ลัคนาอะไร กระซิบส้มส้มหน่อย 🤫', 'มาถามเรื่องเขาคนนั้นใช่ไหมล่ะ 😏', 'ลัคนาส้มส้มเหรอ ลัคนาปลาทูค่ะ 🐟', 'การ์ดสีทองนั่นน่ะ กดเลย ส้มส้มเชียร์ 👉'];
  ALL.push('ที่บ้านมีแมวไหมคะ|ฝากบอกว่าส้มส้มคิดถึง 🐱', 'มีแมวที่บ้านหรือยัง|รับส้มส้มเพิ่มอีกตัวไหม 😹', 'ขนแมวติดเสื้ออยู่|ทาสแมวตัวจริงแน่เลย 🐾', 'วันนี้ให้ข้าวแมวหรือยัง|ถามเผื่อเพื่อนค่ะ 😽', 'แมวที่บ้านชื่ออะไรคะ|หวังว่าไม่ใช่ส้มส้มนะ 😾');
  var BEG = ['นุด ๆ|มีแมวเลียมาฝากเลามั๊ย 🥺', 'นุดจ๋า เลาหิวแย้ว|ปลาทูอยู่หนาย 🐟', 'นุด ๆ|เกาคางให้เลาหน่อยจิ 🥺', 'นุดจ๋า|อยู่กับเลาอีกแป๊บนึงน้า 🧡'],
    SIDE = ['จ๊ะเอ๋!|ตกใจไหมคะ 🙈', 'แอบอยู่ข้างจอตั้งนาน|ไม่เห็นเลยเหรอ 😹'], TOPL = ['ห้อยหัวอยู่ค่ะ|เลือดลงหัวแล้ว 🙃', 'ดาวตกไม่มี|มีแต่แมวตก 🌠'],
    CH = ['จิ้งจกหายไปไหนแล้ว|เห็นไหมคะ 🦎', 'หยุดนะ เจ้าจิ้งจก!|ขอดูดวงหน่อยเดียว 🔮', 'เกือบจับได้แล้วเชียว|อย่าบอกใครนะ 😼', 'ส้มส้มไม่ได้พลาด|แค่ออกกำลังกาย 😹'];
  /* แซวตามลัคนา (เมษถึงมีน) และวันเกิด (อาทิตย์ถึงเสาร์ ตามด้วยพุธกลางคืน) ใช้ผลที่อยู่ในหน้านี้เท่านั้น ไม่เก็บและไม่ส่งไปไหน */
  var LG = [['ใจร้อนกว่าแกงส้มส้มอีก 🔥', 'เลื่อนไปอ่านตอนจบก่อนใช่ไหม 😹'], ['หิวอีกแล้วใช่ไหมคะ 🍰', 'ดื้อเงียบเก่งนะเราน่ะ 😼'], ['เปิดค้างไว้กี่แท็บคะ 😹', 'คุยเก่งกว่าแมวหิวข้าวอีก 😽'], ['แคปแชตเก่าไว้กี่รูปคะ 🥹', 'ดูแลทุกคน ดูแลส้มส้มด้วยน้า 🧡'],
    ['แมวใหญ่เจอแมวเล็กแล้ว 🦁', 'ชมนิดเดียวยิ้มเลยนะ 😹'], ['เจอคำผิดในเว็บแล้วใช่ไหม 🙈', 'จัดโต๊ะก่อนค่อยดูดวงไหม 🧹'], ['เลือกร้านข้าวได้หรือยังคะ 🍜', 'ลังเลอยู่ล่ะสิ ส้มส้มรอได้ 😹'], ['ส่องเงียบ ๆ รู้นะคะ 👀', 'ความลับเยอะกว่าขนแมวอีก 🤫'],
    ['จองตั๋วเที่ยวอีกแล้วเหรอ ✈️', 'พูดตรงจนแมวสะดุ้ง 🏹'], ['ทำงานอยู่ล่ะสิ พักได้แล้ว 💼', 'เครียดไปแล้ว เกาพุงแมวไหม 😽'], ['คิดไม่เหมือนใคร แมวยังงง 🛸', 'หายไปจากแชตกี่วันแล้วคะ 😹'], ['เหม่ออยู่ใช่ไหม ฮัลโหล 💭', 'เป็นปลาเหรอ ส้มส้มชอบปลา 🐟']];
  var LN = 'เมษ พฤษภ เมถุน กรกฎ สิงห์ กันย์ ตุลย์ พิจิก ธนู มังกร กุมภ์ มีน'.split(' '), DN = 'อาทิตย์ จันทร์ อังคาร พุธ พฤหัสบดี ศุกร์ เสาร์ พุธกลางคืน'.split(' ');
  var DY = [['ใจดีนะ แต่ดุเก่งด้วยใช่ไหม ☀️', 'หัวหน้าแก๊งใช่ไหม ดูออก 😎'], ['อ้อนเก่งจนแมวยังต้องเรียน 🌙', 'บอกไม่เป็นไร แปลว่าเป็นใช่ไหม 🥺'], ['ใจเย็น ๆ ส้มส้มมาดี 😹', 'ขยันแบบนี้ ช่วยแกะปลาทูที 🐟'], ['คุยเก่งขนาดนี้ ขายปลาทูให้หน่อย 🐟', 'มุกเยอะกว่าขนแมวอีก 😹'],
    ['เตรียมสอนส้มส้มอยู่ใช่ไหม 📚', 'วันนี้ให้คำปรึกษากี่คนแล้วคะ 🧡'], ['ในตะกร้ามีของรอจ่ายกี่ชิ้น 🛍️', 'หน้าตาดีไม่ไหว แมวขอลายเซ็น 😽'], ['ยิ้มหน่อย แมวเริ่มเกร็งแล้ว 😼', 'ข้างนอกนิ่ง ข้างในทาสแมว 🐾'], ['ยังไม่นอนเหมือนแมวเลยนะ 🌚', 'ลึกลับจัง แมวยังเดาไม่ออก 🌙']];
  var mine = [], pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var hr = new Date().getHours(); if (hr >= 23 || hr < 4) ALL.push('ดึกแล้วยังไม่นอน คิดถึงใครอยู่คะ 🌙', 'นอนได้แล้วน้า ดวงไม่หนีไปไหน 😴'); else if (hr < 9) ALL.push('ตื่นมาหาส้มส้มก่อนกาแฟเลยเหรอ ☕');
  var ENL = ['Just a cat walking by.|Carry on 🐈', 'Asking about|someone special, huh? 😏', 'Not here for snacks.|Okay, maybe 🐟', "Don't stare, I'm shy 🙈", 'My rising sign? Definitely Tuna 🐟'];
  var KS = 'som_cat_said', said = []; try { said = JSON.parse(sessionStorage.getItem(KS)) || []; } catch (e) {}
  var BYE = ['ไล่กันเหรอ งอนแล้วนะ 😿', 'ไปก็ได้ แต่ปลาทูขอด้วย 🐟', 'โอ๊ย จั๊กจี้! ไปแล้วค่ะ 😹'][Math.floor(Math.random() * 3)];
  function say(el, t) { /* ตัดบรรทัดที่ช่องไฟใกล้กลางประโยค ไม่ตัดกลางคำ */
    var bar = t.indexOf('|'), end = t.lastIndexOf(' '), best = bar; if (bar < 0) for (var i = 1; i < end; i++) if (t[i] === ' ' && /[ก-ฮเ-ไa-zA-Z]/.test(t[i + 1]) && (best < 0 || Math.abs(i - end / 2) < Math.abs(best - end / 2))) best = i;
    el.textContent = ''; (best > 0 && (bar > 0 || t.length > 22) ? [t.slice(0, best), t.slice(best + 1)] : [t]).forEach(function (x) { var r = D.createElement('span'); r.style.cssText = 'display:block;white-space:nowrap'; r.textContent = x; el.appendChild(r); });
  }
  function line(first, set) {
    if (EN()) set = null; else if (mine.length) return mine.shift();
    var a = set || (EN() ? ENL : first ? TH : TH.concat(ALL)), b = a.filter(function (x) { return said.indexOf(x) < 0; });
    if (!b.length && first) b = ALL.filter(function (x) { return said.indexOf(x) < 0; }); if (!b.length) { said = []; b = a; }
    var x = b[Math.floor(Math.random() * b.length)]; said.push(x); try { sessionStorage.setItem(KS, JSON.stringify(said)); } catch (e) {} return x;
  }
  var css = D.createElement('style');
  css.textContent = '#somcat{position:fixed;inset:auto 0 0 0;height:0;z-index:' + (P.indexOf('/duang') === 0 ? 4 : 20) + ';pointer-events:none;font-family:Sarabun,Prompt,sans-serif}'
    + '#somcat svg{position:absolute;width:26px;height:26px;pointer-events:none;opacity:0;animation:scp 2.6s ease-out forwards}'
    + '@keyframes scp{0%{opacity:0;scale:.4}12%{opacity:1;scale:1.12}20%{scale:1}65%{opacity:.9}100%{opacity:0}}'
    + '#somcat .c{position:absolute;bottom:0;min-height:0;margin:0;padding:0;border:0;background:none;box-shadow:none;cursor:pointer;pointer-events:auto;transform:translateY(105%);transition:transform .75s cubic-bezier(.2,1.35,.4,1);-webkit-tap-highlight-color:transparent}'
    + '#somcat .c.up{transform:translateY(6%)}#somcat .c.dn{transition:transform .5s ease-in;transform:translateY(105%)}#somcat .m{position:absolute;inset:0;display:grid;place-items:center}#somcat .c img{display:block;max-width:none;flex:none;filter:drop-shadow(0 0 14px rgba(255,205,110,.55))}'
    + '#somcat .b{position:absolute;left:50%;bottom:97%;translate:-50% 0;width:max-content;max-width:84vw;padding:9px 15px;border-radius:18px;background:#fff8e6;color:#3a1470;font-size:16px;font-weight:700;line-height:1.45;text-align:center;text-wrap:balance;box-shadow:0 0 0 2px #ffd257,0 6px 20px rgba(0,0,0,.35);opacity:0;scale:.6;transition:.3s cubic-bezier(.2,1.5,.4,1)}'
    + '#somcat .b::after{content:"";position:absolute;left:50%;bottom:-7px;width:14px;height:14px;margin-left:-7px;background:#fff8e6;rotate:45deg}#somcat .say .b{opacity:1;scale:1}#somcat .w{position:absolute;left:0;bottom:2px;padding:0;border:0;margin:0;width:auto;min-height:0;background:none;box-shadow:none;cursor:pointer;pointer-events:auto;will-change:transform;-webkit-tap-highlight-color:transparent}#somcat .w .b{left:50%;bottom:84%}#somcat .w:focus-visible{outline:3px solid #ffd257;border-radius:20px}#somcat .c:focus-visible{outline:3px solid #ffd257;border-radius:20px}';
  css.textContent += '#somcat .k-left{transform:translateX(-105%)}#somcat .k-left.up{transform:translateX(-7%)}#somcat .k-left.dn{transform:translateX(-105%)}#somcat .k-left img{rotate:90deg}#somcat .k-right{transform:translateX(105%)}#somcat .k-right.up{transform:translateX(7%)}#somcat .k-right.dn{transform:translateX(105%)}#somcat .k-right img{rotate:-90deg}'
    + '#somcat .k-top{transform:translateY(-105%)}#somcat .k-top.up{transform:translateY(-6%)}#somcat .k-top.dn{transform:translateY(-105%)}#somcat .k-top img{rotate:180deg}#somcat .k-top .b{bottom:auto;top:98%}#somcat .k-top .b::after{bottom:auto;top:-7px}'
    + '#somcat .k-left .b{left:22px;translate:0 0;bottom:104%}#somcat .k-left .b::after{left:70%}#somcat .k-right .b{left:auto;right:22px;translate:0 0;bottom:104%}#somcat .k-right .b::after{left:30%}'
    + '#somcat .k-beg.up{transform:translateY(9%)}#somcat .k-beg.up .m{transform-origin:50% 100%;animation:sbg 2.6s ease-in-out .7s infinite}@keyframes sbg{0%,100%{transform:rotate(0)}25%,45%{transform:rotate(-8deg)}70%,90%{transform:rotate(7deg)}}'
    + '#somcat .gk{position:absolute;left:0;bottom:0;display:block;transform-origin:50% 50%}#somcat .gk svg{position:static;display:block;width:100%;height:auto;opacity:1;animation:none;overflow:visible;filter:drop-shadow(0 0 1px #3a1f0c) drop-shadow(0 0 1px #3a1f0c) drop-shadow(0 2px 4px rgba(20,5,46,.6))}#somcat .ga,#somcat .gb{transform-origin:32px 52px;animation:sga .2s linear infinite alternate}#somcat .gb{animation-direction:alternate-reverse}@keyframes sga{from{transform:rotate(-13deg)}to{transform:rotate(13deg)}}#somcat .gt{transform-origin:32px 72px;animation:sgt .26s ease-in-out infinite alternate}@keyframes sgt{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}';
  var PAW = '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#ffd257" stroke="#4a1b8a" stroke-width="2.2"><ellipse cx="16" cy="21.5" rx="7" ry="5.8"/><ellipse cx="6.4" cy="14" rx="2.8" ry="3.8"/><ellipse cx="12" cy="8" rx="2.9" ry="4"/><ellipse cx="20" cy="8" rx="2.9" ry="4"/><ellipse cx="25.6" cy="14" rx="2.8" ry="3.8"/></g></svg>';
  function busy() { var a = D.activeElement, k = D.getElementById('ask'), m = D.getElementById('cardModal'); return D.hidden || (a && /^(SELECT|INPUT|TEXTAREA)$/.test(a.tagName)) || (k && !k.hidden && k.offsetHeight) || (m && !m.classList.contains('hidden')); }
  var tm; function later(s) { clearTimeout(tm); tm = setTimeout(run, s * 1000); }
  /* วิธีโผล่: ครั้งแรกเดิน แล้วอ้อน จากนั้นสุ่ม จำลำดับไว้ข้ามหน้า จะได้ไม่ซ้ำ */
  var KK = 'som_cat_kinds', kinds = null, live = false; try { kinds = JSON.parse(sessionStorage.getItem(KK)); } catch (e) {}
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function next() {
    if (!kinds) kinds = ['walk', 'beg', 'chase'].concat(shuffle(['left', 'right', 'top', 'walkR', 'bottom'])); else if (!kinds.length) kinds = shuffle(['walk', 'beg', 'chase', 'chase', 'left', 'right', 'top', 'walkR', 'bottom']);
    var k = kinds.shift(); if (mine.length && (k === 'beg' || k === 'top' || k === 'chase')) { kinds.unshift(k); k = pick(['walk', 'walkR', 'bottom', 'right']); }
    try { sessionStorage.setItem(KK, JSON.stringify(kinds)); } catch (e) {} return k;
  }
  function run() {
    clearTimeout(tm); if (off || live || (n >= MAX && !mine.length)) return; if (busy()) return later(5);
    var i = new Image(), k = window.SOMKIND || next(), w = k === 'walk' || k === 'walkR' || k === 'chase'; live = true;
    i.onload = function () { if (!css.parentNode) D.head.appendChild(css); (w ? walk : show)(i, k); }; i.onerror = function () { live = false; }; i.src = w ? '/catwalk.webp' : k === 'beg' ? '/catbeg.webp' : '/cat.webp'; i.alt = '';
  }
  function gone(box) { box.remove(); live = false; if (!off) later(mine.length ? 14 : 45); }
  D.addEventListener('somread', function (e) {
    var d = e.detail || {}; mine = []; if (LG[d.l]) mine.push('คนลัคนา' + LN[d.l] + '|' + pick(LG[d.l])); if (DY[d.d]) mine.push('คนวัน' + DN[d.d] + '|' + pick(DY[d.d])); if (mine.length && !off) later(6);
  });
  /* แผ่นภาพเดิน: ช่องละ FW x FH เรียงแถวละ 8, 0..LOOP-1 คือวงก้าวเดิน, ต่อด้วย LOOK ภาพหันมามอง ต่อเข้าที่ภาพ STOP */
  var FW = 360, FH = 232, LOOP = 19, LOOK = 18, STOP = 6;
  var GK = '<svg viewBox="0 0 64 124"><g stroke="#5b3a1e" stroke-width="2" stroke-linejoin="round"><path class="gt" d="M26 70C25 88 35 94 31 106C29 113 24 117 25 121C33 118 38 111 39 103C41 91 37 86 38 70Z" fill="#c79f6e"/><g class="ga"><path d="M24 38L10 28L5 31M10 28L8 22M10 28L14 21" fill="none" stroke="#d9b07a" stroke-width="5.5" stroke-linecap="round"/><path d="M39 66L54 75L58 71M54 75L57 81M54 75L50 82" fill="none" stroke="#d9b07a" stroke-width="5.5" stroke-linecap="round"/></g><g class="gb"><path d="M40 38L54 28L59 31M54 28L56 22M54 28L50 21" fill="none" stroke="#d9b07a" stroke-width="5.5" stroke-linecap="round"/><path d="M25 66L10 75L6 71M10 75L7 81M10 75L14 82" fill="none" stroke="#d9b07a" stroke-width="5.5" stroke-linecap="round"/></g><path d="M32 3C41 3 44 13 42 21C41 26 40 28 41 36C43 50 42 62 38 72H26C22 62 21 50 23 36C24 28 23 26 22 21C20 13 23 3 32 3Z" fill="#e2c08f"/></g><g fill="#a97b4a" opacity=".75"><circle cx="29" cy="37" r="2.4"/><circle cx="36" cy="44" r="2.6"/><circle cx="28" cy="52" r="2.6"/><circle cx="35" cy="60" r="2.3"/></g><g fill="#fff" stroke="#2a1608" stroke-width="1.4"><circle cx="24.5" cy="13" r="4"/><circle cx="39.5" cy="13" r="4"/></g><g fill="#2a1608"><circle cx="24.5" cy="12" r="1.9"/><circle cx="39.5" cy="12" r="1.9"/></g></svg>';
  function walk(img, kind) {
    var W = D.documentElement.clientWidth, H = window.innerHeight, s = n, box = D.createElement('div'), c = D.createElement('button'), b = D.createElement('span'), v = D.createElement('canvas'), g = v.getContext('2d');
    var chase = kind === 'chase', cw = Math.round(Math.max(190, Math.min(W * .56, 300))), ch = cw * FH / FW, rtl = kind === 'walkR' || (chase && Math.random() < .5); n++;
    /* ไล่จิ้งจก: ตรง เฉียงขึ้น หรือเฉียงลง */
    var dir = chase ? (window.SOMDIR != null ? window.SOMDIR : pick([0, 1, 1, -1, -1])) : 0, span = W + cw, rise = dir ? Math.min(H * .38, span * .36) : 0, ang = Math.atan2(rise, span) * 180 / Math.PI * dir;
    box.id = 'somcat'; v.width = FW; v.height = FH; v.style.cssText = 'display:block;width:' + cw + 'px;height:' + ch + 'px;filter:drop-shadow(0 3px 7px rgba(20,5,46,.6))' + (rtl ? ';transform:scaleX(-1)' : '');
    c.type = 'button'; c.className = 'w'; c.setAttribute('aria-label', EN() ? 'Hide the cat' : 'แม่หมอส้มส้มเดินผ่านมาทัก แตะเพื่อให้กลับไป'); b.className = 'b'; say(b, line(s === 0, chase ? CH : null)); b.style.rotate = (rtl ? -1 : 1) * ang + 'deg'; c.appendChild(b); c.appendChild(v); box.appendChild(c); D.body.appendChild(box);
    var x = -cw, mid = Math.min((W - cw) / 2, chase ? W : 380), run_ = chase ? 2.1 : 1, sp = cw * .47, fps = 19, f = 0, look = 0, st = 'in', t = 0, last = 0, held = 0, foot = 0, k = 0, fast = run_, K_ = null, gx = 0, gy = 0, gu = 0, gw = Math.round(cw * .23);
    if (chase) { K_ = D.createElement('i'); K_.className = 'gk'; K_.innerHTML = GK; K_.style.width = gw + 'px'; box.appendChild(K_); mid = (W - cw) / 2; }
    function py(q) { var u = (q + cw) / span; return dir > 0 ? rise * u : dir < 0 ? rise * (1 - u) : 0; }
    function put() { c.style.transform = 'translate(' + (rtl ? W - cw - x : x) + 'px,' + -py(x) + 'px) rotate(' + (rtl ? 1 : -1) * ang + 'deg)'; }
    function geck(dt, now) {
      if (!K_) return;
      if (st === 'in') { gx = x + cw * 1.12 + 10 * Math.sin(now / 160); gy = py(gx) + cw * .13; gu = 0; }
      else { gu += dt; gy += dt * (gu < .45 ? 0 : H * .75); gx += dt * 26 * Math.sin(now / 90); }
      if (gy > H + 80) { K_.remove(); K_ = null; return; }
      var up = st !== 'in' && gu > .3, h = up ? 0 : 90 - ang; K_.style.transform = 'translate(' + (rtl ? W - gx - gw : gx) + 'px,' + -gy + 'px) rotate(' + ((rtl ? -h : h) + (up ? 9 : 5) * Math.sin(now / 75)) + 'deg)';
    }
    function draw(i) { g.clearRect(0, 0, FW, FH); g.drawImage(img, i % 8 * FW, (i / 8 | 0) * FH, FW, FH, 0, 0, FW, FH); }
    function paw() { box.insertAdjacentHTML('afterbegin', PAW); var p = box.firstElementChild, px = x + cw * .24; p.style.left = ((rtl ? W - px : px) - 11) + 'px'; p.style.bottom = (k++ % 2 ? 9 : 1) + py(px - cw * .3) + 'px'; p.style.width = p.style.height = '21px'; p.style.rotate = (rtl ? -90 + ang : 90 - ang) + 'deg'; setTimeout(function () { p.remove(); }, 2700); }
    function tick(now) {
      var dt = Math.min(.05, last ? (now - last) / 1000 : 0); last = now;
      if (st === 'in' || st === 'out') {
        f += dt * fps * fast; x += dt * sp * fast; foot += dt * sp * fast; if (foot > cw * .17) { foot = 0; if (x > -cw * .1) paw(); }
        draw(Math.floor(f) % LOOP);
        if (st === 'in' && x >= mid && (chase || Math.floor(f) % LOOP === STOP)) { st = 'look'; look = 0; t = 0; }
        if (x > W + 10) return gone(box);
      } else if (st === 'look') {
        t += dt; look = t < 1 ? 11 * t : 11 + 1.9 * Math.sin((t - 1) * 1.5); draw(LOOP + Math.floor(look));
        if (t > 1.0) c.classList.add('say'); if (t > 6.2 || off) { if (off) held += dt; if (!off || held > 1.3) { c.classList.remove('say'); st = 'back'; } }
      } else { look -= dt * 20; draw(LOOP + Math.max(0, Math.floor(look))); if (look <= 0) { st = 'out'; f = STOP; if (!off) fast = 1; } }
      put(); geck(dt, now); requestAnimationFrame(tick);
    }
    c.onclick = function () { if (off) return; off = true; fast = 2.2; try { sessionStorage.setItem(K, '1'); } catch (e) {} say(b, EN() ? 'Okay, bye~ 😽' : BYE); if (st === 'look') c.classList.add('say'); };
    put(); requestAnimationFrame(tick);
  }
  /* โผล่จากขอบจอ: bottom beg ขอบล่าง, left right ข้างจอ, top ห้อยหัวจากข้างบน */
  function show(img, kind) {
    var W = D.documentElement.clientWidth, H = window.innerHeight, box = D.createElement('div'), c = D.createElement('button'), b = D.createElement('span'), m = D.createElement('span'), s = n, side = kind === 'left' || kind === 'right', done = false; n++;
    var cw = Math.round(Math.min(W * (kind === 'beg' ? .46 : .38), kind === 'beg' ? 230 : 190)), ih = Math.round(cw * 1.163), steps = kind === 'bottom' ? Math.max(8, Math.min(16, Math.round(W / 62))) : 0;
    box.id = 'somcat'; D.body.appendChild(box);
    for (var j = 0; j < steps; j++) (function (j) {
      setTimeout(function () {
        box.insertAdjacentHTML('beforeend', PAW); var p = box.lastElementChild, q = (j + .5) / steps;
        p.style.left = (q * W - 13) + 'px'; p.style.bottom = (74 + (j % 2 ? 20 : 0) + 10 * Math.sin(q * 6)) + 'px'; p.style.rotate = 90 + (j % 2 ? 8 : -8) + 'deg';
      }, j * 190);
    })(j);
    c.type = 'button'; c.className = 'c k-' + kind; c.setAttribute('aria-label', EN() ? 'Hide the cat' : 'แม่หมอส้มส้มแวะมาทัก แตะเพื่อให้กลับไป'); b.className = 'b'; m.className = 'm';
    say(b, line(s === 0, kind === 'beg' ? BEG : side && Math.random() < .5 ? SIDE : kind === 'top' && Math.random() < .7 ? TOPL : null));
    img.style.width = cw + 'px'; img.style.height = ih + 'px'; m.appendChild(img); c.appendChild(b); c.appendChild(m); box.appendChild(c);
    c.style.width = (side ? ih : cw) + 'px'; c.style.height = (side ? cw : ih) + 'px';
    if (side) { c.style[kind] = '0'; c.style.bottom = Math.round(H * .34) + 'px'; } else { c.style.left = Math.round((W - cw) * (kind === 'top' ? .5 : .52)) + 'px'; if (kind === 'top') { c.style.bottom = (H - ih) + 'px'; } }
    var t0 = steps ? steps * 190 + 250 : 80;
    function bye() { if (done) return; done = true; c.classList.remove('say', 'up'); c.classList.add('dn'); setTimeout(function () { gone(box); }, 700); }
    setTimeout(function () { c.classList.add('up'); }, t0); setTimeout(function () { if (!done) c.classList.add('say'); }, t0 + 650); setTimeout(bye, t0 + 6400);
    c.onclick = function () { if (done || off) return; off = true; try { sessionStorage.setItem(K, '1'); } catch (e) {} say(b, EN() ? 'Okay, bye~ 😽' : BYE); setTimeout(bye, 1300); };
  }
  later(5);
})();
