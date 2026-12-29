/* ลูกเล่นแม่หมอส้มส้ม: เดินผ่านจอ หยุดหันมาทักแล้วเดินต่อ สลับกับโผล่มาจากขอบล่าง ใช้ร่วมกันทุกหน้า ไม่เก็บข้อมูลใด ๆ */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var K = 'som_cat_off', off = false; try { off = sessionStorage.getItem(K) === '1'; } catch (e) {}
  if (off) return;
  var D = document, EN = function () { return D.documentElement.lang === 'en'; }, P = location.pathname, n = 0, MAX = 3;
  var TH = P.indexOf('/pichong') === 0 ? ['ปีนี้ชงไหมน้า ให้ส้มส้มเช็กให้ 🧧', 'ชงก็ไม่ต้องกลัว ส้มส้มอยู่ตรงนี้ 🧡', 'แวะมาดูค่ะ เมี้ยว~ 🐾']
    : P.indexOf('/wallpaper') === 0 ? ['ชอบภาพไหน โหลดไปได้เลยน้า 🎁', 'มีรูปส้มส้มด้วยนะ เห็นยัง 😽', 'แวะมาดูค่ะ เมี้ยว~ 🐾']
    : ['เมี้ยว~ ส้มส้มแวะมาดูค่ะ 🐾', 'ได้ลัคนาอะไร มาบอกส้มส้มด้วยน้า 🔮', 'เห็นปลาทูของส้มส้มไหมคะ 🐟'];
  var ENL = ['Meow~ just passing by 🐾', 'What is your rising sign? 🔮', 'Have you seen my fish? 🐟'];
  var css = D.createElement('style');
  css.textContent = '#somcat{position:fixed;inset:auto 0 0 0;height:0;z-index:' + (P.indexOf('/duang') === 0 ? 4 : 20) + ';pointer-events:none;font-family:Sarabun,Prompt,sans-serif}'
    + '#somcat svg{position:absolute;width:26px;height:26px;pointer-events:none;opacity:0;animation:scp 2.6s ease-out forwards}'
    + '@keyframes scp{0%{opacity:0;scale:.4}12%{opacity:1;scale:1.12}20%{scale:1}65%{opacity:.9}100%{opacity:0}}'
    + '#somcat .c{position:absolute;bottom:0;width:min(38vw,190px);padding:0;border:0;background:none;box-shadow:none;cursor:pointer;pointer-events:auto;transform:translateY(105%);transition:transform .75s cubic-bezier(.2,1.35,.4,1);-webkit-tap-highlight-color:transparent}'
    + '#somcat .c.up{transform:translateY(6%)}#somcat .c.dn{transition:transform .5s ease-in;transform:translateY(105%)}#somcat .c img{display:block;width:100%;height:auto;filter:drop-shadow(0 0 14px rgba(255,205,110,.55))}'
    + '#somcat .b{position:absolute;left:50%;bottom:97%;translate:-50% 0;width:max-content;max-width:min(62vw,250px);padding:9px 15px;border-radius:18px;background:#fff8e6;color:#3a1470;font-size:16px;font-weight:700;line-height:1.45;text-align:center;text-wrap:balance;box-shadow:0 0 0 2px #ffd257,0 6px 20px rgba(0,0,0,.35);opacity:0;scale:.6;transition:.3s cubic-bezier(.2,1.5,.4,1)}'
    + '#somcat .b::after{content:"";position:absolute;left:50%;bottom:-7px;width:14px;height:14px;margin-left:-7px;background:#fff8e6;rotate:45deg}#somcat .say .b{opacity:1;scale:1}#somcat .w{position:absolute;left:0;bottom:2px;padding:0;border:0;margin:0;width:auto;min-height:0;background:none;box-shadow:none;cursor:pointer;pointer-events:auto;will-change:transform;-webkit-tap-highlight-color:transparent}#somcat .w .b{left:50%;bottom:84%}#somcat .w:focus-visible{outline:3px solid #ffd257;border-radius:20px}#somcat .c:focus-visible{outline:3px solid #ffd257;border-radius:20px}';
  var PAW = '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#ffd257" stroke="#4a1b8a" stroke-width="2.2"><ellipse cx="16" cy="21.5" rx="7" ry="5.8"/><ellipse cx="6.4" cy="14" rx="2.8" ry="3.8"/><ellipse cx="12" cy="8" rx="2.9" ry="4"/><ellipse cx="20" cy="8" rx="2.9" ry="4"/><ellipse cx="25.6" cy="14" rx="2.8" ry="3.8"/></g></svg>';
  function busy() { var a = D.activeElement, k = D.getElementById('ask'), m = D.getElementById('cardModal'); return D.hidden || (a && /^(SELECT|INPUT|TEXTAREA)$/.test(a.tagName)) || (k && !k.hidden && k.offsetHeight) || (m && !m.classList.contains('hidden')); }
  function later(s) { setTimeout(run, s * 1000); }
  function run() {
    if (off || n >= MAX) return; if (busy()) return later(6);
    var i = new Image(), w = n % 2 === 0; i.onload = function () { (w ? walk : show)(i); }; i.onerror = function () {}; i.src = w ? '/catwalk.webp' : '/cat.webp'; i.alt = '';
  }
  /* แผ่นภาพเดิน: ช่องละ FW x FH เรียงแถวละ 8, 0..LOOP-1 คือวงก้าวเดิน, ต่อด้วย LOOK ภาพหันมามอง ต่อเข้าที่ภาพ STOP */
  var FW = 360, FH = 232, LOOP = 19, LOOK = 18, STOP = 6;
  function walk(img) {
    if (busy()) return later(6);
    if (!css.parentNode) D.head.appendChild(css);
    var W = D.documentElement.clientWidth, s = n, box = D.createElement('div'), c = D.createElement('button'), b = D.createElement('span'), v = D.createElement('canvas'), g = v.getContext('2d');
    var cw = Math.round(Math.max(190, Math.min(W * .56, 300))), ch = cw * FH / FW, rtl = n % 4 === 2; n++;
    box.id = 'somcat'; v.width = FW; v.height = FH; v.style.cssText = 'display:block;width:' + cw + 'px;height:' + ch + 'px;filter:drop-shadow(0 3px 7px rgba(20,5,46,.6))' + (rtl ? ';transform:scaleX(-1)' : '');
    c.type = 'button'; c.className = 'w'; c.setAttribute('aria-label', EN() ? 'Hide the cat' : 'แม่หมอส้มส้มเดินผ่านมาทัก แตะเพื่อให้กลับไป'); b.className = 'b'; b.textContent = (EN() ? ENL : TH)[s % 3]; c.appendChild(b); c.appendChild(v); box.appendChild(c); D.body.appendChild(box);
    var x = -cw, mid = Math.min((W - cw) / 2, 380), sp = cw * .47, fps = 19, f = 0, look = 0, st = 'in', t = 0, last = 0, held = 0, foot = 0, k = 0, fast = 1;
    function put() { c.style.transform = 'translateX(' + (rtl ? W - cw - x : x) + 'px)'; }
    function draw(i, a) { g.globalAlpha = a; g.drawImage(img, i % 8 * FW, (i / 8 | 0) * FH, FW, FH, 0, 0, FW, FH); }
    function paw() { box.insertAdjacentHTML('afterbegin', PAW); var p = box.firstElementChild, px = x + cw * .24; p.style.left = ((rtl ? W - px : px) - 11) + 'px'; p.style.bottom = (k++ % 2 ? 9 : 1) + 'px'; p.style.width = p.style.height = '21px'; p.style.rotate = (rtl ? -90 : 90) + 'deg'; setTimeout(function () { p.remove(); }, 2700); }
    function tick(now) {
      var dt = Math.min(.05, last ? (now - last) / 1000 : 0); last = now;
      if (st === 'in' || st === 'out') {
        f += dt * fps * fast; x += dt * sp * fast; foot += dt * sp * fast; if (foot > cw * .17) { foot = 0; if (x > -cw * .1) paw(); }
        g.clearRect(0, 0, FW, FH); draw(Math.floor(f) % LOOP, 1);
        if (st === 'in' && x >= mid && Math.floor(f) % LOOP === STOP) { st = 'look'; look = 0; t = 0; }
        if (x > W + 10) { box.remove(); if (!off) later(70); return; }
      } else if (st === 'look') {
        t += dt; look = t < 1 ? 11 * t : 11 + 1.9 * Math.sin((t - 1) * 1.5); g.clearRect(0, 0, FW, FH); draw(LOOP + Math.floor(look), 1);
        if (t > 1.0) c.classList.add('say'); if (t > 6.2 || off) { if (off) held += dt; if (!off || held > 1.1) { c.classList.remove('say'); st = 'back'; } }
      } else { look -= dt * 20; g.clearRect(0, 0, FW, FH); draw(LOOP + Math.max(0, Math.floor(look)), 1); if (look <= 0) { st = 'out'; f = STOP; } }
      put(); requestAnimationFrame(tick);
    }
    c.onclick = function () { if (off) return; off = true; fast = 2; try { sessionStorage.setItem(K, '1'); } catch (e) {} b.textContent = EN() ? 'Okay, bye~ 😽' : 'ไปก็ได้น้า ไว้เจอกันค่ะ 😽'; if (st === 'look') c.classList.add('say'); };
    put(); requestAnimationFrame(tick);
  }
  function show(img) {
    if (busy()) return later(6);
    if (!css.parentNode) D.head.appendChild(css);
    var W = D.documentElement.clientWidth, box = D.createElement('div'), ltr = n % 2 === 0, steps = Math.max(8, Math.min(16, Math.round(W / 62))), s = n; n++;
    box.id = 'somcat'; D.body.appendChild(box);
    for (var j = 0; j < steps; j++) (function (j) {
      setTimeout(function () {
        box.insertAdjacentHTML('beforeend', PAW); var p = box.lastElementChild, q = (j + .5) / steps;
        p.style.left = ((ltr ? q : 1 - q) * W - 13) + 'px'; p.style.bottom = (74 + (j % 2 ? 20 : 0) + 10 * Math.sin(q * 6)) + 'px'; p.style.rotate = (ltr ? 90 : -90) + (j % 2 ? 8 : -8) + 'deg';
      }, j * 190);
    })(j);
    var c = D.createElement('button'), b = D.createElement('span'), cw = Math.min(W * .38, 190); c.type = 'button'; c.className = 'c'; c.setAttribute('aria-label', EN() ? 'Hide the cat' : 'แม่หมอส้มส้มแวะมาทัก แตะเพื่อให้กลับไป');
    b.className = 'b'; b.textContent = (EN() ? ENL : TH)[s % 3]; c.appendChild(b); c.appendChild(img); c.style.left = ((W - cw) * (ltr ? .56 : .5)) + 'px'; box.appendChild(c);
    var t0 = steps * 190 + 250, done = false;
    function bye() { if (done) return; done = true; c.classList.remove('say', 'up'); c.classList.add('dn'); setTimeout(function () { box.remove(); }, 700); later(70); }
    setTimeout(function () { c.classList.add('up'); }, t0); setTimeout(function () { if (!done) c.classList.add('say'); }, t0 + 650); setTimeout(bye, t0 + 6200);
    c.onclick = function () { if (done || off) return; off = true; try { sessionStorage.setItem(K, '1'); } catch (e) {} b.textContent = EN() ? 'Okay, bye~ 😽' : 'ไปก็ได้น้า ไว้เจอกันค่ะ 😽'; setTimeout(bye, 1100); };
  }
  later(5);
})();
