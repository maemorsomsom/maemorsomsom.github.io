/* ลูกเล่นแม่หมอส้มส้ม: รอยเท้าเดินผ่านจอ แล้วโผล่มาทักจากขอบล่าง ใช้ร่วมกันทุกหน้า ไม่เก็บข้อมูลใด ๆ */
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
    + '#somcat svg{position:absolute;width:26px;height:26px;opacity:0;animation:scp 2.6s ease-out forwards}'
    + '@keyframes scp{0%{opacity:0;scale:.4}12%{opacity:1;scale:1.12}20%{scale:1}65%{opacity:.9}100%{opacity:0}}'
    + '#somcat .c{position:absolute;bottom:0;width:min(38vw,190px);padding:0;border:0;background:none;box-shadow:none;cursor:pointer;pointer-events:auto;transform:translateY(105%);transition:transform .75s cubic-bezier(.2,1.35,.4,1);-webkit-tap-highlight-color:transparent}'
    + '#somcat .c.up{transform:translateY(6%)}#somcat .c.dn{transition:transform .5s ease-in;transform:translateY(105%)}#somcat .c img{display:block;width:100%;height:auto;filter:drop-shadow(0 0 14px rgba(255,205,110,.55))}'
    + '#somcat .b{position:absolute;left:50%;bottom:97%;translate:-50% 0;width:max-content;max-width:min(62vw,250px);padding:9px 15px;border-radius:18px;background:#fff8e6;color:#3a1470;font-size:16px;font-weight:700;line-height:1.45;text-align:center;text-wrap:balance;box-shadow:0 0 0 2px #ffd257,0 6px 20px rgba(0,0,0,.35);opacity:0;scale:.6;transition:.3s cubic-bezier(.2,1.5,.4,1)}'
    + '#somcat .b::after{content:"";position:absolute;left:50%;bottom:-7px;width:14px;height:14px;margin-left:-7px;background:#fff8e6;rotate:45deg}#somcat .c.say .b{opacity:1;scale:1}#somcat .c:focus-visible{outline:3px solid #ffd257;border-radius:20px}';
  var PAW = '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#ffd257" stroke="#4a1b8a" stroke-width="2.2"><ellipse cx="16" cy="21.5" rx="7" ry="5.8"/><ellipse cx="6.4" cy="14" rx="2.8" ry="3.8"/><ellipse cx="12" cy="8" rx="2.9" ry="4"/><ellipse cx="20" cy="8" rx="2.9" ry="4"/><ellipse cx="25.6" cy="14" rx="2.8" ry="3.8"/></g></svg>';
  function busy() { var a = D.activeElement, k = D.getElementById('ask'), m = D.getElementById('cardModal'); return D.hidden || (a && /^(SELECT|INPUT|TEXTAREA)$/.test(a.tagName)) || (k && !k.hidden && k.offsetHeight) || (m && !m.classList.contains('hidden')); }
  function later(s) { setTimeout(run, s * 1000); }
  function run() {
    if (off || n >= MAX) return; if (busy()) return later(6);
    var i = new Image(); i.onload = function () { show(i); }; i.onerror = function () {}; i.src = '/cat.webp'; i.alt = '';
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
