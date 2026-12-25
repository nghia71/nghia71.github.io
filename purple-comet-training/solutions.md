---
title: Purple Comet training — solutions
permalink: /purple-comet-training/solutions
description: Official answers and full solutions of every Purple Comet training paper, published after each paper closes
---

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>

# Purple Comet training: solutions

Every paper of the training (the trial, the two evaluation rounds and the nine team weeks) appears here, with the official answers and full solutions, as soon as it has closed for everyone: **on the Monday after its week at 06:00 Vancouver time** (13:00 UTC, 20:00 in Vietnam). The trial's solutions appear on Monday 11 January, after the trial closes. No sign-in is needed, so you can read a paper even if you did not sit it.

Most problems have at least two different solutions. Read them even for the problems you got right: a second method is often the faster one in a contest. If you sat the paper, the contest page also shows your own answers beside the official ones.

<details class="vn" markdown="1">
<summary>🇻🇳 Tiếng Việt (click to expand)</summary>

Mọi đề của chương trình (bài thi thử, hai vòng đánh giá và chín tuần thi đội) được đăng ở đây, có đáp án chính thức và lời giải đầy đủ, ngay khi đề đã đóng với mọi người: **6:00 sáng thứ Hai sau tuần thi, giờ Vancouver** (20:00 giờ Việt Nam). Lời giải bài thi thử có vào thứ Hai 11/1, sau khi bài thi thử đóng. Không cần đăng nhập, nên em đọc được cả những đề mình chưa làm.

Phần lớn các bài có ít nhất hai cách giải. Hãy đọc cả những bài đã làm đúng: cách giải thứ hai thường nhanh hơn khi thi. Nếu em đã làm đề, trang thi còn hiện đáp số của em bên cạnh đáp án chính thức.

</details>

<div id="sol" markdown="0"><p>Loading…</p></div>

<style>
#sol table{border-collapse:collapse;width:100%;margin:8px 0 18px}#sol td,#sol th{border:1px solid #d0d7de;padding:4px 8px;text-align:left}
#sol .prob{border:1px solid #d0d7de;border-radius:10px;padding:12px 16px;margin:12px 0}
#sol .pn{font-weight:700}#sol .sol{border-left:3px solid #d0d7de;padding-left:10px;margin:8px 0}
#sol .fig{text-align:center;margin:10px 0}#sol .fig img{background:#fff;max-width:100%}
#sol .tabs button{font-size:1em;padding:5px 12px;margin:0 6px 6px 0;cursor:pointer}
#sol .tabs button.on{background:#fff8c5;border:1px solid #d4a72c}
#sol .muted{color:#57606a}
</style>
<script>
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwnt8x6vu_eief0GaJ1YguHjDa-mcHXD32Th3GZCy8YinbCwal5TeXYRoWHgOGwuA/exec';
  var el = document.getElementById('sol');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function get(q) { return fetch(URL + '?action=solutions' + (q || '')).then(function (r) { return r.json(); }); }
  function local(ms) { try { return new Date(ms).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }); } catch (x) { return new Date(ms).toString(); } }
  function math(node) { if (window.renderMathInElement) renderMathInElement(node, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], output: 'html', throwOnError: false }); }
  var list = [], shown = null, div = 'MS';
  function table() {
    return '<table><tr><th>Paper</th><th>Published (your time)</th><th></th></tr>' + list.map(function (p) {
      return '<tr><td>' + esc(p.title) + (p.week ? ' <span class="muted">(week ' + p.week + ')</span>' : '') + '</td><td>' + local(p.release) + '</td><td>' +
        (p.released ? '<button data-p="' + esc(p.paper) + '">' + (shown && shown.paper === p.paper ? 'Shown below' : 'Show the solutions') + '</button>' : '<span class="muted">not yet</span>') + '</td></tr>';
    }).join('') + '</table>';
  }
  function paper() {
    if (!shown) return '';
    var ps = shown.problems[div] || [];
    return '<h2 id="paper">' + esc(shown.title) + ' — answers and solutions</h2><p class="tabs"><button data-d="MS" class="' + (div === 'MS' ? 'on' : '') + '">Middle School (20 problems)</button><button data-d="HS" class="' + (div === 'HS' ? 'on' : '') + '">High School (30 problems)</button></p>' +
      ps.map(function (p) {
        return '<div class="prob"><div><span class="pn">Problem ' + p.n + '.</span> ' + p.st + '</div><p>Official answer: <b>' + esc(p.ans) + '</b></p><details><summary>Solutions</summary>' +
          (p.sols || []).map(function (x, i) { return '<div class="sol"><b>Solution ' + (i + 1) + (x.t ? ' — ' + esc(x.t) : '') + '.</b> ' + x.s + '</div>'; }).join('') + '</details></div>';
      }).join('');
  }
  function render(scroll) {
    el.innerHTML = table() + paper(); math(el);
    Array.prototype.forEach.call(el.querySelectorAll('button[data-p]'), function (b) { b.onclick = function () { open(b.getAttribute('data-p'), true); }; });
    Array.prototype.forEach.call(el.querySelectorAll('button[data-d]'), function (b) { b.onclick = function () { div = b.getAttribute('data-d'); render(false); }; });
    if (scroll) { var a = document.getElementById('paper'); if (a && a.scrollIntoView) a.scrollIntoView(); }
  }
  function open(p, scroll) {
    get('&paper=' + encodeURIComponent(p)).then(function (d) {
      if (!d.ok || !d.released) return;
      shown = d; try { history.replaceState(null, '', location.pathname + '?paper=' + p); } catch (x) {}
      render(scroll);
    });
  }
  get('').then(function (d) {
    if (!d.ok) { el.textContent = 'The solutions are not available right now.'; return; }
    list = d.papers; render(false);
    var want = new URLSearchParams(location.search).get('paper');
    if (want && list.some(function (p) { return p.paper === want && p.released; })) open(want, true);
  }).catch(function () { el.textContent = 'The solutions are not available right now.'; });
})();
</script>
