---
title: The Mystical Egg Puzzle Cup — Hall of Fame
permalink: /mystical-egg-cup-hall-of-fame
description: Points of every entry in the Mystical Egg Puzzle Cup, week by week, by student ID
---
<!-- Public Hall of Fame of the Mystical Egg Puzzle Cup: "<Student ID> Family" only, no names.
     Data from the mcc-automation web app (src/eggCup.js, app "egg", action "fame"): confirmed marks of released weeks. -->

<h1>🥚 The Mystical Egg Puzzle Cup — Hall of Fame</h1>

<p>Points of every entry, week by week, listed as <strong>"S302 Family"</strong>: Student ID only, never names. A week appears here once it has been graded. The puzzles, the rules and the form are on <a href="/mystical-egg-cup">The Mystical Egg Puzzle Cup</a>; your own points and comments are on <a href="/my-mcc">My MCC</a>.</p>

<div id="egg-fame-status" class="note">Loading the Hall of Fame…</div>
<div id="egg-fame-table"></div>

<details class="vn">
  <summary>&#x1F1FB;&#x1F1F3; Tiếng Việt</summary>
  <p>Điểm của mọi bài dự thi theo từng tuần, ghi là <strong>"S302 Family"</strong>: chỉ mã học sinh, không ghi tên. Một tuần chỉ hiện ở đây sau khi đã chấm. Câu đố, thể lệ và mẫu gửi bài có ở trang <a href="/mystical-egg-cup">Cúp Giải đố Quả trứng Thần kỳ</a>; điểm và nhận xét của riêng em có trên <a href="/my-mcc">My MCC</a>.</p>
</details>

<style>
.egg-fame { border-collapse: collapse; margin: .8em 0; }
.egg-fame td, .egg-fame th { border: 1px solid #ccc; padding: .3em .7em; text-align: left; }
.egg-fame td.num { text-align: right; font-variant-numeric: tabular-nums; }
.egg-fame tr.top td { background: var(--gold-soft, #fbe9c2); }
</style>

<script>
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwLkVQCWDLRiopawD9g9FyvEAVnAlsm3V-Rvok2oE3tdtf_Nu4_u55BgNVQI_zQaPuzcg/exec';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var st = document.getElementById('egg-fame-status'), box = document.getElementById('egg-fame-table');
  fetch(URL, { method: 'POST', body: JSON.stringify({ app: 'egg', action: 'fame' }) }).then(function (r) { return r.json(); }).then(function (f) {
    if (!f || !f.ok || !f.rows || !f.rows.length) {
      st.innerHTML = 'No results yet: the first results follow week 1, which closes on Sunday 17 January 2027. <span style="display:block;color:#666;font-size:.92em">Chưa có kết quả: kết quả đầu tiên có sau tuần 1, đóng vào Chủ nhật 17/1/2027.</span>';
      return;
    }
    st.hidden = true;
    var weeks = f.released.slice().sort(function (a, b) { return a - b; });
    box.innerHTML = '<table class="egg-fame"><thead><tr><th>#</th><th>Entry</th>' + weeks.map(function (w) { return '<th>Week ' + w + '</th>'; }).join('') +
      '<th>Total</th></tr></thead><tbody>' + f.rows.map(function (r) {
        return '<tr' + (r.rank <= 3 ? ' class="top"' : '') + '><td class="num">' + r.rank + '</td><td>' + esc(r.entry) + '</td>' +
          weeks.map(function (w) { return '<td class="num">' + (r.weeks[w] == null ? '–' : r.weeks[w]) + '</td>'; }).join('') +
          '<td class="num"><strong>' + r.total + '</strong></td></tr>';
      }).join('') + '</tbody></table>';
  }).catch(function () { st.textContent = 'The Hall of Fame could not be loaded just now. Please reload the page.'; });
})();
</script>
