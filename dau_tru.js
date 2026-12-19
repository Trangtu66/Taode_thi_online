// dau_tru.js – nút "±" đổi dấu cạnh ô nhập đáp số trả lời ngắn trong các game (GV hỏi 19/12/2026):
// bàn phím số của iPhone (inputmode="decimal") chỉ có 0–9 và dấu phẩy, không có phím "-" → HS bấm ± để thêm / bỏ dấu trừ.
// Tự gắn cho mọi <input inputmode="decimal"> kể cả ô vẽ lại sau (MutationObserver). Trang làm bài lam_bai.html có nút ± riêng.
(function () {
  'use strict';
  var CSS = '.dtru-o{display:flex;gap:8px;align-items:stretch;width:100%;flex:1 1 auto;min-width:0}' +
    '.dtru-o>input{flex:1 1 auto;min-width:0;width:auto!important;margin-top:0!important;margin-bottom:0!important}' +
    '.dtru-b{flex:0 0 auto;min-width:56px;border:2px solid #a5b4fc;background:#eef2ff;color:#4338ca;border-radius:12px;font-size:24px;font-weight:900;line-height:1;cursor:pointer;padding:0 12px;touch-action:manipulation}' +
    '.dtru-b:active{background:#c7d2fe}.dtru-b:disabled{opacity:.45;cursor:not-allowed}';

  function gan(inp) {
    if (inp.dataset.dtru || (inp.nextElementSibling && inp.nextElementSibling.classList.contains('sa-sign'))) return;
    inp.dataset.dtru = '1';
    var o = document.createElement('span'); o.className = 'dtru-o';
    var cs = inp.style; if (cs.marginTop) o.style.marginTop = cs.marginTop; if (cs.marginBottom) o.style.marginBottom = cs.marginBottom;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'dtru-b'; b.textContent = '±';
    b.title = 'Đổi dấu: thêm / bỏ dấu trừ (-)'; b.setAttribute('aria-label', 'Đổi dấu âm dương');
    b.disabled = inp.disabled;
    b.addEventListener('pointerdown', function (e) { e.preventDefault(); });   // giữ bàn phím đang mở
    b.addEventListener('click', function () {
      if (inp.disabled || inp.readOnly) return;
      var v = inp.value.trim(), am = v.charAt(0) === '-' || v.charAt(0) === '−';
      var moi = am ? v.slice(1) : '-' + v;
      if (inp.maxLength > 0 && moi.length > inp.maxLength) return;
      inp.value = moi;
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      try { inp.focus(); var n = inp.value.length; inp.setSelectionRange(n, n); } catch (e) {}
    });
    inp.parentNode.insertBefore(o, inp); o.appendChild(inp); o.appendChild(b);
    new MutationObserver(function () { b.disabled = inp.disabled; }).observe(inp, { attributes: true, attributeFilter: ['disabled'] });
  }
  function quet(goc) { (goc.querySelectorAll ? goc : document).querySelectorAll('input[inputmode="decimal"]').forEach(gan); }

  function batDau() {
    var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    quet(document);
    // Một số bàn phím (Samsung, Laban Key, bàn phím ký hiệu) gõ ra dấu trừ “−”, “–” → đổi ngay thành "-" để chấm đúng
    document.addEventListener('input', function (e) {
      var t = e.target; if (!t || !t.matches || !t.matches('input[inputmode="decimal"]')) return;
      var v = t.value.replace(/[−‐-―﹣－]/g, '-');
      if (v !== t.value) { var c = t.selectionStart; t.value = v; try { t.setSelectionRange(c, c); } catch (x) {} }
    }, true);
    new MutationObserver(function (ds) {
      ds.forEach(function (d) { d.addedNodes.forEach(function (n) { if (n.nodeType !== 1) return; if (n.matches && n.matches('input[inputmode="decimal"]')) gan(n); else quet(n); }); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', batDau); else batDau();
})();
