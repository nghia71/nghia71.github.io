---
title: Purple Comet training — evaluation Hall of Fame
permalink: /purple-comet-training/evaluation-hall-of-fame
description: Results of the two individual evaluation rounds of the Purple Comet training, each round and both together
---

# Purple Comet training: evaluation Hall of Fame

{% include pc-hof-nav.html here="evaluation" %}

The results of the two individual [evaluation rounds](/purple-comet-training/evaluation), published on the Monday after each round: **Evaluation 1** on 18 January, **Evaluation 2** on 25 January. Students are shown by **Student ID only**, never by name.

* **Both rounds together** comes first, one line per student and paper. Students who took harder sections come first (the two section numbers added up), then by the number of correct answers, then by the percentage correct.
* **Each round** follows, ranked within each section. A Middle School student who also sat the High School paper is marked "(MS)" in the High School tables.

<details class="vn" markdown="1">
<summary>🇻🇳 Tiếng Việt (click to expand)</summary>

Chương trình có ba Bảng vàng: [bài thi thử](/purple-comet-training/trial-hall-of-fame), các vòng đánh giá (trang này) và [các tuần thi đội](/purple-comet-training/results). Kết quả của hai [vòng đánh giá cá nhân](/purple-comet-training/evaluation), công bố vào thứ Hai sau mỗi vòng: **vòng 1** ngày 18/1, **vòng 2** ngày 25/1. Chỉ ghi **mã học sinh**, không bao giờ ghi tên.

* **Cả hai vòng cộng lại** ở trên cùng, mỗi em một dòng cho mỗi đề. Em làm phần khó hơn đứng trước (cộng số thứ tự phần của hai vòng), sau đó xếp theo số câu đúng, rồi theo tỉ lệ đúng.
* **Từng vòng** ở bên dưới, xếp hạng trong từng phần. Học sinh Middle School làm thêm đề High School được ghi "(MS)" trong bảng High School.

</details>

<div id="evhof"><div class="note" markdown="1">
**No results yet.** Evaluation 1 runs from 11 to 17 January 2027; its results appear here on Monday 18 January.
</div></div>

<style>
#evhof table{border-collapse:collapse;width:100%;margin:10px 0 24px}#evhof td,#evhof th{border:1px solid #d0d7de;padding:4px 8px;text-align:left}
</style>
<script>
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwnt8x6vu_eief0GaJ1YguHjDa-mcHXD32Th3GZCy8YinbCwal5TeXYRoWHgOGwuA/exec';
  var el = document.getElementById('evhof');
  var DIVS = [['MS', 'Middle School paper'], ['HS', 'High School paper']];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function who(r) { return esc(r.id) + (r.division === 'HS' && r.level === 'MS' ? ' (MS)' : ''); }
  function cell(x) { return x ? 'section ' + x.section + ': ' + x.correct + ' / ' + x.attempted : '—'; }
  fetch(URL + '?action=evalhof').then(function (r) { return r.json(); }).then(function (d) {
    if (!d.ok || !d.rounds.length) return;
    var h = '<h2>Both rounds together</h2>';
    DIVS.forEach(function (dv) {
      var rows = d.rows.filter(function (r) { return r.division === dv[0]; }); if (!rows.length) return;
      h += '<h3>' + dv[1] + '</h3><table><tr><th>#</th><th>Student</th><th>Grade</th>' + d.rounds.map(function (x) { return '<th>' + esc(x.title) + ' (correct / attempted)</th>'; }).join('') +
        '<th>Correct</th><th>% correct</th></tr>' + rows.map(function (r) {
          return '<tr><td>' + r.rank + '</td><td>' + who(r) + '</td><td>' + esc(r.grade || '—') + '</td>' + d.rounds.map(function (x) { return '<td>' + cell(r.rounds[x.paper]) + '</td>'; }).join('') +
            '<td>' + r.correct + '</td><td>' + r.pct + '%</td></tr>'; }).join('') + '</table>';
    });
    d.rounds.slice().reverse().forEach(function (x) {
      h += '<h2>' + esc(x.title) + '</h2>';
      DIVS.forEach(function (dv) {
        [3, 2, 1].forEach(function (sec) {
          var rows = d.rows.filter(function (r) { return r.division === dv[0] && r.rounds[x.paper] && r.rounds[x.paper].section === sec; })
            .sort(function (a, b) { return a.rounds[x.paper].rank - b.rounds[x.paper].rank; });
          if (!rows.length) return;
          h += '<h3>' + dv[1] + ' — section ' + sec + '</h3><table><tr><th>#</th><th>Student</th><th>Grade</th><th>Correct</th><th>Attempted</th><th>% correct</th></tr>' +
            rows.map(function (r) { var q = r.rounds[x.paper]; return '<tr><td>' + q.rank + '</td><td>' + who(r) + '</td><td>' + esc(r.grade || '—') + '</td><td>' + q.correct + '</td><td>' + q.attempted + '</td><td>' + q.pct + '%</td></tr>'; }).join('') + '</table>';
        });
      });
    });
    el.innerHTML = h;
  }).catch(function () {});
})();
</script>
