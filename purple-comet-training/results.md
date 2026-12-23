---
title: Purple Comet training — team weeks Hall of Fame
permalink: /purple-comet-training/results
---

# Purple Comet training: team weeks Hall of Fame

The training has three Halls of Fame. This page is the one for the [team weeks](/purple-comet-training/team-weeks) (weeks 3–11), updated every Monday after the week closes.

{% include pc-hof-nav.html here="team" %}

**All weeks so far** comes first: one line per student over every team week sat so far, with the weeks sat, the sections, the total number of correct answers and the **percentage correct** of the answers attempted, ranked within each paper. Then, for each week:

* **Teams**: the team's number of correct answers out of 20 (Middle School) or 30 (High School), and how each member did in their own section: section, problems attempted, problems correct, percentage correct.
* **Students**, ranked within each section (Middle School sections 1, 2, 3 and High School sections 1, 2, 3) and by grade: **best in grade, best in section**, with the number of correct answers and the **percentage correct** of the answers attempted.

Students are shown by **Student ID only**, never by name. Families can use the results to form or change teams for the next week.

Teams that keep their code from week to week also appear under **Lasting teams**: the team's best and average number of correct answers over the weeks it sat.

<div id="tw" markdown="0"><p>Loading…</p></div>

<details class="vn" markdown="1">
<summary>🇻🇳 Tiếng Việt (click to expand)</summary>

Chương trình có ba Bảng vàng: [bài thi thử](/purple-comet-training/trial-hall-of-fame), [các vòng đánh giá](/purple-comet-training/evaluation-hall-of-fame) và [các tuần thi đội](/purple-comet-training/results). Trang này là Bảng vàng của [các tuần thi đội](/purple-comet-training/team-weeks) (tuần 3–11), cập nhật mỗi thứ Hai sau khi tuần kết thúc.

**Tất cả các tuần đến nay** ở trên cùng: mỗi em một dòng, cộng dồn mọi tuần thi đội đã làm, với số tuần đã làm, các phần, tổng số câu đúng và **tỉ lệ đúng** trên số câu đã trả lời, xếp hạng trong từng đề. Sau đó, mỗi tuần, trang này ghi:

* **Đội:** số câu đúng của đội trên 20 (MS) hoặc 30 (HS), và kết quả của từng thành viên trong phần của mình: phần, số bài đã trả lời, số bài đúng, tỉ lệ đúng.
* **Học sinh**, xếp hạng trong từng phần (MS phần 1, 2, 3 và HS phần 1, 2, 3) và theo lớp: **giỏi nhất theo lớp, giỏi nhất theo phần**, với số câu đúng và **tỉ lệ đúng** trên số câu đã trả lời.

Chỉ ghi **mã học sinh**, không bao giờ ghi tên. Các gia đình có thể dựa vào kết quả để lập hoặc đổi đội cho tuần sau. Các đội giữ mã qua nhiều tuần có thêm mục **Đội cố định**: số câu đúng cao nhất và trung bình qua các tuần đội đã thi. Tuần thi đội đầu tiên diễn ra từ 25 đến 31/1/2027, kết quả có vào thứ Hai 1/2.

</details>

<style>
#tw table{border-collapse:collapse;width:100%;margin:8px 0 22px}#tw td,#tw th{border:1px solid #d0d7de;padding:4px 8px;text-align:left}
</style>
<script>
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwnt8x6vu_eief0GaJ1YguHjDa-mcHXD32Th3GZCy8YinbCwal5TeXYRoWHgOGwuA/exec';
  var el = document.getElementById('tw');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var DIV = { MS: 'Middle School', HS: 'High School' };
  function table(head, rows) { return rows.length ? '<table><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>' : '<p>No results yet.</p>'; }
  fetch(URL + '?action=teamhof').then(function (r) { return r.json(); }).then(function (d) {
    if (!d.ok) { el.textContent = 'Results are not available right now.'; return; }
    if (!d.weeks.length) { el.innerHTML = '<p><b>No team results yet.</b> The first team week runs from 25 to 31 January 2027; its results appear here on Monday 1 February.</p>'; return; }
    var h = '';
    ['MS', 'HS'].forEach(function (v) {
      h += '<h2>All weeks so far — ' + DIV[v] + '</h2>' + table(['#', 'Student', 'Grade', 'Weeks', 'Correct', '% correct'],
        d.total.filter(function (x) { return x.division === v; }).map(function (x, i) { return [i + 1, esc(x.id), esc(x.grade), x.weeks.join(', '), x.correct, x.pct + '%']; }));
      h += '<h3>Lasting teams — ' + DIV[v] + '</h3>' + table(['#', 'Team', 'Members over time', 'Weeks', 'Best correct', 'Average correct'],
        d.lasting.filter(function (x) { return x.division === v; }).map(function (x, i) { return [i + 1, esc(x.teamName), x.members.map(esc).join(', '), x.weeks, x.best + ' / ' + x.total, x.avg]; }));
    });
    d.weeks.slice().reverse().forEach(function (w) {
      h += '<h2>' + esc(w.title) + '</h2>';
      ['MS', 'HS'].forEach(function (v) {
        h += '<h3>' + DIV[v] + ' — teams</h3>' + table(['#', 'Team', 'Correct', 'Members: section, correct / attempted'],
          w.teams.filter(function (t) { return t.division === v; }).map(function (t, i) { return [i + 1, esc(t.teamName), t.correct + ' / ' + t.total,
            t.members.map(function (m) { return esc(m.id) + ': ' + (m.section || '—') + ', ' + m.correct + ' / ' + m.attempted; }).join('; ')]; }));
        h += '<h3>' + DIV[v] + ' — students by section</h3>' + table(['Section', 'Student', 'Grade', 'Correct', 'Attempted', '% correct', 'Team'],
          w.people.filter(function (p) { return p.division === v; }).map(function (p) { return [p.section, esc(p.id), esc(p.grade), p.correct, p.attempted, p.pct + '%', esc(p.team)]; }));
      });
    });
    el.innerHTML = h;
  }).catch(function () { el.textContent = 'Results are not available right now.'; });
})();
</script>
