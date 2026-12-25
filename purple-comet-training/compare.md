---
title: Purple Comet training — compare students and teams
permalink: /purple-comet-training/compare
description: Every student's Purple Comet training results on one page, with side-by-side comparison of chosen students and teams
---

# Purple Comet training: compare students and teams

{% include pc-hof-nav.html here="compare" %}

This page puts **every result of the training together**: the trial (each student's best sitting), the two evaluation rounds and every team week released so far. It reads the same live results as the three Halls of Fame, so it changes when they do (results of a round or a team week appear on the Monday after it).

* **Every student** (at the bottom): one line per student and paper (Middle School or High School). Type part of a Student ID to filter, click a column heading to sort, and tick the box to add the student to the comparison.
* **Compare**: add Student IDs or teams, and they appear side by side, paper by paper. The best value in each line is in bold. Use it to choose teammates: who is strong in which section, who has been steady, which teams worked well together.
* The address of the page keeps your choice, so you can copy it and send the same comparison to a teammate or a parent.

Students are shown by **Student ID only**, never by name. "Section 2: 5 / 6" means section 2, 5 correct out of 6 attempted. The **overall** columns add up the evaluations and the team weeks (the trial is practice and is not counted).

<details class="vn" markdown="1">
<summary>🇻🇳 Tiếng Việt (click to expand)</summary>

Trang này gom **mọi kết quả của chương trình** vào một chỗ: bài thi thử (lần làm tốt nhất của mỗi em), hai vòng đánh giá và mọi tuần thi đội đã công bố. Trang đọc cùng dữ liệu trực tiếp với ba Bảng vàng, nên thay đổi cùng lúc với chúng (kết quả một vòng hay một tuần thi đội có vào thứ Hai sau đó).

* **Mọi học sinh** (cuối trang): mỗi em một dòng cho mỗi đề (MS hoặc HS). Gõ một phần mã học sinh để lọc, bấm vào tiêu đề cột để sắp xếp, đánh dấu ô để thêm em đó vào bảng so sánh.
* **So sánh**: thêm mã học sinh hoặc đội, chúng hiện cạnh nhau theo từng đề. Giá trị tốt nhất mỗi dòng được in đậm. Dùng để chọn đồng đội: ai mạnh ở phần nào, ai ổn định, đội nào phối hợp tốt.
* Địa chỉ trang giữ lựa chọn của bạn, có thể sao chép gửi cho đồng đội hoặc phụ huynh để xem cùng bảng so sánh.

Chỉ ghi **mã học sinh**, không bao giờ ghi tên. "Section 2: 5 / 6" nghĩa là phần 2, đúng 5 trên 6 câu đã trả lời. Các cột **tổng** cộng hai vòng đánh giá và các tuần thi đội (bài thi thử là luyện tập, không tính).

</details>

<div id="cmp" markdown="0"><p>Loading…</p></div>

<style>
#cmp table{border-collapse:collapse;width:100%;margin:8px 0 22px}#cmp td,#cmp th{border:1px solid #d0d7de;padding:4px 8px;text-align:left;vertical-align:top}
#cmp th.sort{cursor:pointer;white-space:nowrap}#cmp th.sort:hover{background:#f6f8fa}
#cmp .chip{display:inline-block;background:#fff8c5;border:1px solid #d4a72c;border-radius:12px;padding:1px 8px;margin:2px 4px 2px 0}
#cmp .chip button{border:0;background:none;cursor:pointer;padding:0 0 0 4px;font-weight:bold}
#cmp .pick{margin:6px 0}#cmp .pick input,#cmp .pick select{padding:3px 6px;margin-right:6px}
#cmp .muted{color:#57606a}#cmp .wrap{overflow-x:auto}
</style>
<script>
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwnt8x6vu_eief0GaJ1YguHjDa-mcHXD32Th3GZCy8YinbCwal5TeXYRoWHgOGwuA/exec';
  var TESTERS = ['S007', 'S008'];
  var DIV = { MS: 'Middle School', HS: 'High School' };
  var el = document.getElementById('cmp');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function get(a) { return fetch(URL + '?action=' + a).then(function (r) { return r.json(); }).catch(function () { return { ok: false }; }); }
  function pct(c, a) { return a ? Math.round(1000 * c / a) / 10 : 0; }

  var S = {}, T = {}, cols = [], pick = { s: [], t: [] }, view = { q: '', div: '', key: 'overall', dir: -1 };
  function stu(id, div) {
    id = String(id).toUpperCase(); var k = id + '|' + div;
    return S[k] || (S[k] = { key: k, id: id, div: div, grade: '', trial: null, res: {}, teams: [] });
  }
  function team(name, div) {
    var k = name + '|' + div;
    return T[k] || (T[k] = { key: k, name: name, div: div, res: {}, members: [], best: null, avg: null });
  }
  function addTeamName(s, name) { if (name && s.teams.indexOf(name) < 0) s.teams.push(name); }

  function build(hof, ev, tw) {
    if (hof && hof.ok) (hof.best || []).forEach(function (b) {
      if (TESTERS.indexOf(b.id) >= 0) return;
      var s = stu(b.id, b.division); s.trial = { section: b.section, correct: b.correct, attempted: b.attempted, sittings: b.sittings }; addTeamName(s, b.team);
    });
    if (ev && ev.ok) {
      (ev.rounds || []).forEach(function (r) { cols.push({ paper: r.paper, title: r.title, kind: 'eval' }); });
      (ev.rows || []).forEach(function (r) {
        var s = stu(r.id, r.division); if (r.grade) s.grade = r.grade;
        Object.keys(r.rounds).forEach(function (p) { var x = r.rounds[p]; s.res[p] = { section: x.section, correct: x.correct, attempted: x.attempted }; });
      });
    }
    if (tw && tw.ok) {
      (tw.weeks || []).forEach(function (w) {
        cols.push({ paper: w.paper, title: w.title, kind: 'week' });
        (w.people || []).forEach(function (p) {
          var s = stu(p.id, p.division); if (p.grade) s.grade = p.grade;
          s.res[w.paper] = { section: p.section, correct: p.correct, attempted: p.attempted, team: p.team }; addTeamName(s, p.team);
        });
        (w.teams || []).forEach(function (t) {
          var x = team(t.teamName, t.division);
          x.res[w.paper] = { correct: t.correct, total: t.total, members: t.members };
          t.members.forEach(function (m) { if (x.members.indexOf(m.id) < 0) x.members.push(m.id); });
        });
      });
      (tw.lasting || []).forEach(function (c) { var x = team(c.teamName, c.division); x.best = c.best; x.avg = c.avg; x.total = c.total;
        c.members.forEach(function (id) { if (x.members.indexOf(id) < 0) x.members.push(id); }); });
    }
    Object.keys(S).forEach(function (k) {
      var s = S[k], e = { c: 0, a: 0 }, w = { c: 0, a: 0, n: 0 };
      cols.forEach(function (c) { var r = s.res[c.paper]; if (!r) return; var o = c.kind === 'eval' ? e : w; o.c += r.correct; o.a += r.attempted; if (c.kind === 'week') w.n++; });
      s.evalC = e.c; s.weekC = w.c; s.weeks = w.n; s.overall = e.c + w.c; s.attempted = e.a + w.a; s.pct = pct(s.overall, s.attempted);
    });
  }

  function cell(r) { return r ? 'Section ' + r.section + ': ' + r.correct + ' / ' + r.attempted : '—'; }
  function readUrl() {
    var q = new URLSearchParams(location.search);
    pick.s = q.getAll('s').filter(Boolean); pick.t = q.getAll('t').filter(Boolean);
  }
  function writeUrl() {
    try {
      var q = new URLSearchParams(); pick.s.forEach(function (k) { q.append('s', k); }); pick.t.forEach(function (k) { q.append('t', k); });
      var s = q.toString(); history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
    } catch (e) {}
  }
  function toggleS(k) { var i = pick.s.indexOf(k); if (i >= 0) pick.s.splice(i, 1); else pick.s.push(k); writeUrl(); render(); }
  function toggleT(k) { var i = pick.t.indexOf(k); if (i >= 0) pick.t.splice(i, 1); else pick.t.push(k); writeUrl(); render(); }
  function label(s) { return esc(s.id) + ' <span class="muted">(' + s.div + ')</span>'; }

  function compareStudents() {
    var list = pick.s.map(function (k) { return S[k]; }).filter(Boolean);
    if (!list.length) return '<p class="muted">No students chosen yet.</p>';
    var rows = [], best = function (vals) { var m = Math.max.apply(null, vals.filter(function (v) { return v != null; })); return function (v) { return v != null && v === m && list.length > 1; }; };
    function line(name, f, num) {
      var vals = list.map(num || function () { return null; }), b = best(vals);
      rows.push('<tr><th>' + name + '</th>' + list.map(function (s, i) { var t = f(s); return '<td>' + (b(vals[i]) ? '<b>' + t + '</b>' : t) + '</td>'; }).join('') + '</tr>');
    }
    line('Grade', function (s) { return esc(s.grade || '—'); });
    line('Trial (best sitting)', function (s) { return s.trial ? cell(s.trial) + ' <span class="muted">(' + s.trial.sittings + ' sitting' + (s.trial.sittings > 1 ? 's' : '') + ')</span>' : '—'; }, function (s) { return s.trial ? s.trial.correct : null; });
    cols.forEach(function (c) {
      line(esc(c.title), function (s) { var r = s.res[c.paper]; return cell(r) + (r && r.team ? '<br><span class="muted">team ' + esc(r.team) + '</span>' : ''); },
        function (s) { var r = s.res[c.paper]; return r ? r.correct : null; });
    });
    line('Evaluations, correct', function (s) { return s.evalC; }, function (s) { return s.evalC; });
    line('Team weeks, correct', function (s) { return s.weekC + ' <span class="muted">(' + s.weeks + ' week' + (s.weeks === 1 ? '' : 's') + ')</span>'; }, function (s) { return s.weekC; });
    line('Overall, correct', function (s) { return s.overall; }, function (s) { return s.overall; });
    line('Overall, % correct', function (s) { return s.pct + '%'; }, function (s) { return s.attempted ? s.pct : null; });
    line('Teams sat with', function (s) { return s.teams.length ? s.teams.map(esc).join(', ') : '—'; });
    return '<div class="wrap"><table><tr><th></th>' + list.map(function (s) { return '<th>' + label(s) + '</th>'; }).join('') + '</tr>' + rows.join('') + '</table></div>';
  }

  function compareTeams() {
    var list = pick.t.map(function (k) { return T[k]; }).filter(Boolean);
    if (!list.length) return '<p class="muted">No teams chosen yet.</p>';
    var weeks = cols.filter(function (c) { return c.kind === 'week'; }), rows = [];
    weeks.forEach(function (c) {
      var vals = list.map(function (t) { return t.res[c.paper] ? t.res[c.paper].correct : null; }), m = Math.max.apply(null, vals.filter(function (v) { return v != null; }));
      rows.push('<tr><th>' + esc(c.title) + '</th>' + list.map(function (t, i) {
        var r = t.res[c.paper]; if (!r) return '<td>—</td>';
        var v = r.correct + ' / ' + r.total; if (list.length > 1 && vals[i] === m) v = '<b>' + v + '</b>';
        return '<td>' + v + '<br><span class="muted">' + r.members.map(function (x) { return esc(x.id) + ': ' + (x.section ? 'section ' + x.section : '—') + ', ' + x.correct + ' / ' + x.attempted; }).join('<br>') + '</span></td>';
      }).join('') + '</tr>');
    });
    rows.push('<tr><th>Lasting team: best, average</th>' + list.map(function (t) { return '<td>' + (t.best != null ? t.best + ' / ' + t.total + ', ' + t.avg : '—') + '</td>'; }).join('') + '</tr>');
    rows.push('<tr><th>Members over time</th>' + list.map(function (t) { return '<td>' + t.members.map(esc).join(', ') + '</td>'; }).join('') + '</tr>');
    return '<div class="wrap"><table><tr><th></th>' + list.map(function (t) { return '<th>' + esc(t.name) + ' <span class="muted">(' + t.div + ')</span></th>'; }).join('') + '</tr>' + rows.join('') + '</table></div>';
  }

  var SORT = {
    id: function (s) { return s.id; }, grade: function (s) { return s.grade; }, trial: function (s) { return s.trial ? s.trial.correct : -1; },
    weeks: function (s) { return s.weeks; }, evalC: function (s) { return s.evalC; }, weekC: function (s) { return s.weekC; },
    overall: function (s) { return s.overall; }, pct: function (s) { return s.attempted ? s.pct : -1; }
  };
  function everyStudent() {
    var list = Object.keys(S).map(function (k) { return S[k]; }).filter(function (s) {
      return (!view.div || s.div === view.div) && (!view.q || s.id.indexOf(view.q.toUpperCase()) >= 0);
    });
    var f = SORT[view.key] || function (s) { var r = s.res[view.key]; return r ? r.correct : -1; };
    list.sort(function (a, b) { var x = f(a), y = f(b); return (x < y ? -1 : x > y ? 1 : 0) * view.dir || b.overall - a.overall || (a.id < b.id ? -1 : 1); });
    function th(k, t) { return '<th class="sort" data-sort="' + k + '">' + t + (view.key === k ? (view.dir < 0 ? ' ▼' : ' ▲') : '') + '</th>'; }
    var head = '<tr><th>Compare</th>' + th('id', 'Student') + '<th>Paper</th>' + th('grade', 'Grade') + th('trial', 'Trial (best)') +
      cols.map(function (c) { return th(c.paper, esc(c.title)); }).join('') + th('evalC', 'Evaluations') + th('weekC', 'Team weeks') + th('overall', 'Overall') + th('pct', '% correct') + '</tr>';
    var body = list.map(function (s) {
      return '<tr><td><input type="checkbox" data-s="' + esc(s.key) + '"' + (pick.s.indexOf(s.key) >= 0 ? ' checked' : '') + '></td><td>' + esc(s.id) + '</td><td>' + s.div + '</td><td>' + esc(s.grade || '—') + '</td><td>' + cell(s.trial) + '</td>' +
        cols.map(function (c) { return '<td>' + cell(s.res[c.paper]) + '</td>'; }).join('') + '<td>' + s.evalC + '</td><td>' + s.weekC + '</td><td>' + s.overall + '</td><td>' + (s.attempted ? s.pct + '%' : '—') + '</td></tr>';
    }).join('');
    return '<p class="pick">Filter: <input id="q" placeholder="part of a Student ID" value="' + esc(view.q) + '"> <select id="dv"><option value="">both papers</option><option value="MS"' + (view.div === 'MS' ? ' selected' : '') + '>Middle School</option><option value="HS"' + (view.div === 'HS' ? ' selected' : '') + '>High School</option></select> <span class="muted">' + list.length + ' shown</span></p>' +
      (list.length ? '<div class="wrap"><table>' + head + body + '</table></div>' : '<p>No student matches.</p>');
  }

  function render() {
    var keys = Object.keys(S).sort(), tkeys = Object.keys(T).sort();
    var chips = pick.s.filter(function (k) { return S[k]; }).map(function (k) { return '<span class="chip">' + label(S[k]) + '<button data-us="' + esc(k) + '" title="remove">×</button></span>'; }).join('') +
      pick.t.filter(function (k) { return T[k]; }).map(function (k) { return '<span class="chip">team ' + esc(T[k].name) + ' <span class="muted">(' + T[k].div + ')</span><button data-ut="' + esc(k) + '" title="remove">×</button></span>'; }).join('');
    var h = '<h2>Compare</h2><p class="pick">Student: <input id="addS" list="ids" placeholder="Student ID, e.g. S101"><datalist id="ids">' +
      keys.map(function (k) { return '<option value="' + esc(S[k].id + ' ' + S[k].div) + '">'; }).join('') + '</datalist><button id="goS">Add</button>' +
      (tkeys.length ? ' Team: <select id="addT"><option value="">choose a team</option>' + tkeys.map(function (k) { return '<option value="' + esc(k) + '">' + esc(T[k].name + ' (' + T[k].div + ')') + '</option>'; }).join('') + '</select>' : '') +
      (pick.s.length || pick.t.length ? ' <button id="clr">Clear all</button>' : '') + '</p>' + (chips ? '<p>' + chips + '</p>' : '') +
      '<h3>Students side by side</h3>' + compareStudents() + (tkeys.length ? '<h3>Teams side by side</h3>' + compareTeams() : '') +
      '<h2>Every student</h2>' + everyStudent();
    el.innerHTML = h;
    var q = el.querySelector('#q');
    q.oninput = function () { view.q = q.value; var pos = q.selectionStart; render(); var n = el.querySelector('#q'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} };
    el.querySelector('#dv').onchange = function () { view.div = this.value; render(); };
    function addStudent() {
      var v = el.querySelector('#addS').value.trim().toUpperCase().split(/\s+/), id = v[0], dv = v[1];
      if (!id) return;
      var ks = keys.filter(function (k) { return S[k].id === id && (!dv || S[k].div === dv); });
      if (!ks.length) { alertMsg('No results for ' + id + ' yet.'); return; }
      ks.forEach(function (k) { if (pick.s.indexOf(k) < 0) pick.s.push(k); }); writeUrl(); render();
    }
    el.querySelector('#goS').onclick = addStudent;
    el.querySelector('#addS').onkeydown = function (e) { if (e.key === 'Enter') addStudent(); };
    var at = el.querySelector('#addT'); if (at) at.onchange = function () { if (this.value && pick.t.indexOf(this.value) < 0) { pick.t.push(this.value); writeUrl(); render(); } };
    var c = el.querySelector('#clr'); if (c) c.onclick = function () { pick.s = []; pick.t = []; writeUrl(); render(); };
    Array.prototype.forEach.call(el.querySelectorAll('[data-us]'), function (b) { b.onclick = function () { toggleS(b.getAttribute('data-us')); }; });
    Array.prototype.forEach.call(el.querySelectorAll('[data-ut]'), function (b) { b.onclick = function () { toggleT(b.getAttribute('data-ut')); }; });
    Array.prototype.forEach.call(el.querySelectorAll('input[data-s]'), function (b) { b.onchange = function () { toggleS(b.getAttribute('data-s')); }; });
    Array.prototype.forEach.call(el.querySelectorAll('th[data-sort]'), function (t) { t.onclick = function () {
      var k = t.getAttribute('data-sort'); if (view.key === k) view.dir = -view.dir; else { view.key = k; view.dir = k === 'id' || k === 'grade' ? 1 : -1; } render(); }; });
  }
  function alertMsg(m) { var p = el.querySelector('.pick'); var s = document.createElement('span'); s.className = 'muted'; s.id = 'msg'; s.textContent = ' ' + m; p.appendChild(s); }

  readUrl();
  Promise.all([get('hof'), get('evalhof'), get('teamhof')]).then(function (d) {
    if (!d[0].ok && !d[1].ok && !d[2].ok) { el.textContent = 'Results are not available right now.'; return; }
    build(d[0], d[1], d[2]);
    if (!Object.keys(S).length) { el.innerHTML = '<p><b>No results yet.</b> Trial results appear straight after each sitting; Evaluation 1 results on Monday 18 January, Evaluation 2 on Monday 25 January, and each team week on the Monday after it, from 1 February.</p>'; return; }
    render();
  });
})();
</script>
