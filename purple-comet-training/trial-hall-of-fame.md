---
title: Purple Comet training — trial Hall of Fame
permalink: /purple-comet-training/trial-hall-of-fame
description: Results of the Purple Comet training trial
---

<style>
#hof table{border-collapse:collapse;width:100%;margin:10px 0 24px}#hof td,#hof th{border:1px solid #d0d7de;padding:4px 8px;text-align:left}
</style>

# Purple Comet training — trial Hall of Fame

{% include pc-hof-nav.html here="trial" %}

Results of the [trial](/purple-comet-training/trial), shown four ways for each paper: **students** (every sitting), **teams** (every sitting), **lasting teams** (a team that keeps its code, over all its sittings: best and average number correct) and **each student's best sitting**. In the sitting lists, each line is one sitting: the number of correct answers and the share of attempted answers that were correct. Students may sit the trial several times; the **attempt** column shows which sitting it was (1 = first sitting), and repeat sittings are marked in the team lists, because by then the student has seen the solutions. Students are listed by Student ID only. This page is cleared before the January evaluation rounds.

<details class="vn" markdown="1">
<summary>🇻🇳 Tiếng Việt (click to expand)</summary>

Chương trình có ba Bảng vàng: bài thi thử (trang này), [các vòng đánh giá](/purple-comet-training/evaluation-hall-of-fame) và [các tuần thi đội](/purple-comet-training/results). Kết quả của [bài thi thử](/purple-comet-training/trial). Với mỗi đề, kết quả được ghi theo bốn cách: **học sinh** (mọi lần làm), **đội** (mọi lần làm), **đội cố định** (đội giữ mã, tính trên mọi lần làm: số câu đúng cao nhất và trung bình) và **lần làm tốt nhất của mỗi em**. Trong các danh sách theo lần làm, mỗi dòng là một lần làm: số câu đúng và tỉ lệ đúng trên số câu đã trả lời; với mỗi đội, kèm danh sách thành viên. Các em được làm thử nhiều lần; cột **lần** cho biết đó là lần làm thứ mấy (1 = lần đầu), vì từ lần thứ hai các em đã xem lời giải. Chỉ ghi mã học sinh. Trang này sẽ được xoá trước các vòng đánh giá tháng 1.

</details>

<div id="hof">Loading…</div>

<script>
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwnt8x6vu_eief0GaJ1YguHjDa-mcHXD32Th3GZCy8YinbCwal5TeXYRoWHgOGwuA/exec';
  var el = document.getElementById('hof');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function people(list, div) {
    var r = list.filter(function (p) { return p.division === div; });
    if (!r.length) return '<p>No results yet.</p>';
    return '<table><tr><th>#</th><th>Student</th><th>Attempt</th><th>Section</th><th>Correct</th><th>Attempted</th><th>% correct</th><th>Team</th></tr>' +
      r.map(function (p, i) { return '<tr><td>' + (i + 1) + '</td><td>' + esc(p.id) + '</td><td>' + p.attempt + '</td><td>' + (p.section || '—') + '</td><td>' + p.correct + '</td><td>' + p.attempted + '</td><td>' + p.pct + '%</td><td>' + esc(p.team) + '</td></tr>'; }).join('') + '</table>';
  }
  function teams(list, div) {
    var r = list.filter(function (t) { return t.division === div; });
    if (!r.length) return '<p>No results yet.</p>';
    return '<table><tr><th>#</th><th>Team</th><th>Members (repeat sittings: attempt number)</th><th>Correct</th><th>Attempted</th><th>% correct</th></tr>' +
      r.map(function (t, i) { return '<tr><td>' + (i + 1) + '</td><td>' + esc(t.teamName) + '</td><td>' + t.members.map(esc).join(', ') + '</td><td>' + t.correct + ' / ' + t.total + '</td><td>' + t.attempted + '</td><td>' + t.pct + '%</td></tr>'; }).join('') + '</table>';
  }
  function lasting(list, div) {
    var r = (list || []).filter(function (t) { return t.division === div; });
    if (!r.length) return '<p>No results yet.</p>';
    return '<table><tr><th>#</th><th>Team</th><th>Members over time</th><th>Sittings</th><th>Best correct</th><th>Best % correct</th><th>Average correct</th></tr>' +
      r.map(function (t, i) { return '<tr><td>' + (i + 1) + '</td><td>' + esc(t.teamName) + '</td><td>' + t.members.map(esc).join(', ') + '</td><td>' + t.sittings + '</td><td>' + t.best + ' / ' + t.total + '</td><td>' + t.bestPct + '%</td><td>' + t.avg + '</td></tr>'; }).join('') + '</table>';
  }
  function best(list, div) {
    var r = (list || []).filter(function (p) { return p.division === div; });
    if (!r.length) return '<p>No results yet.</p>';
    return '<table><tr><th>#</th><th>Student</th><th>Sittings</th><th>Best: correct</th><th>Best: % correct</th><th>Best: section</th><th>Best: team</th><th>All sittings: correct</th><th>All sittings: % correct</th></tr>' +
      r.map(function (p, i) { return '<tr><td>' + (i + 1) + '</td><td>' + esc(p.id) + '</td><td>' + p.sittings + '</td><td>' + p.correct + '</td><td>' + p.pct + '%</td><td>' + (p.section || '—') + '</td><td>' + esc(p.team) + '</td><td>' + p.total + '</td><td>' + p.overallPct + '%</td></tr>'; }).join('') + '</table>';
  }
  fetch(URL + '?action=hof').then(function (r) { return r.json(); }).then(function (d) {
    if (!d.ok) { el.textContent = 'Results are not available right now.'; return; }
    el.innerHTML = ['MS', 'HS'].map(function (v) {
      var L = v === 'MS' ? 'Middle School' : 'High School';
      return '<h2>' + L + ' — students</h2>' + people(d.people, v) + '<h2>' + L + ' — teams</h2>' + teams(d.teams, v) +
        '<h2>' + L + ' — lasting teams</h2>' + lasting(d.lasting, v) + '<h2>' + L + ' — each student\'s best sitting</h2>' + best(d.best, v);
    }).join('');
  }).catch(function () { el.textContent = 'Results are not available right now.'; });
})();
</script>
