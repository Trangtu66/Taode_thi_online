// Nạp KaTeX (hiển thị công thức Toán) lần lượt từ nhiều máy chủ – 28/12/2026.
// cdn.jsdelivr.net có lúc trả 403 nên Đấu trường, Nhịp độ hiện mã thô $P(A|B)$; nay thử cdnjs → jsdelivr → unpkg.
// Nạp xong phát sự kiện "katex-san-sang" để trang vẽ lại công thức đã hiện trước đó.
(function () {
  var V = '0.16.9', NGUON = [
    'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/' + V + '/',
    'https://cdn.jsdelivr.net/npm/katex@' + V + '/dist/',
    'https://unpkg.com/katex@' + V + '/dist/'
  ];
  function css(i) {
    if (i >= NGUON.length) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = NGUON[i] + 'katex.min.css';
    l.onerror = function () { l.remove(); css(i + 1); };
    document.head.appendChild(l);
  }
  function nap(i, tep, xong) {
    if (i >= NGUON.length) { console.warn('Không nạp được KaTeX: ' + tep); return; }
    var s = document.createElement('script'); s.src = NGUON[i] + tep;
    s.onload = xong;
    s.onerror = function () { s.remove(); nap(i + 1, tep, xong); };
    document.head.appendChild(s);
  }
  css(0);
  nap(0, 'katex.min.js', function () {
    nap(0, 'contrib/auto-render.min.js', function () {
      window.katexSanSang = true;
      document.dispatchEvent(new Event('katex-san-sang'));
    });
  });
})();
