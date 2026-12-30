---
title: My MCC
permalink: /my-mcc
description: Your own page in the club - sign in to see your team, your Purple Comet and AMC 8 contests, your reports and solutions
---

# My MCC

**Your own page in the club: your team, your tests and contests, your results.** For the club's students (T0–T4) and their parents.

<div class="mm-quick" markdown="0">
  <a class="mm-btn" href="https://docs.google.com/forms/d/e/1FAIpQLSdrDdmflJ9K6IR7BCAlTU_7ziffSilCjkywuVJT_MoEoDFPGg/viewform" target="_blank" rel="noopener">Test Paper Open/Submit Form</a>
  <a class="mm-btn mm-btn2" href="/family-pacing#team-sheets">Find your team's sheet</a>
  <a class="mm-btn mm-btn2" href="/purple-comet-training">Purple Comet training</a>
  <a class="mm-btn mm-btn2" href="/amc8.html">AMC 8 mock tests</a>
  <a class="mm-btn mm-btn2" href="/mystical-egg-cup">Mystical Egg Puzzle Cup</a>
</div>

Rules for the day of a test (opening the paper, submitting, being late, checking your status): [How tests work → Test day](./tests.md#test-day). Where solutions and feedback are: [How tests work → Solutions](./tests.md#your-solutions). How your team's sheet works: [Family Pacing](./family-pacing.md).

<div id="mm" class="mm" markdown="0">
  <div id="mm-signin" class="note">
    <p><strong>Sign in</strong> with your <strong>Student ID and PIN</strong> (from the Sign-in tab of your team's sheet) to see your own team, contests and results. <span class="mm-vn">Đăng nhập bằng mã học sinh và mã PIN để xem đội, các cuộc thi và kết quả của em.</span></p>
    <form id="mm-form" class="mm-form">
      <label>Student ID <input id="mm-id" autocomplete="username" required></label>
      <label>PIN <input id="mm-pin" type="password" autocomplete="current-password" required></label>
      <button type="submit">Sign in</button>
    </form>
    <p id="mm-msg" class="mm-msg"></p>
  </div>
  <div id="mm-me" hidden>
    <p class="mm-who"><strong id="mm-name"></strong> <button type="button" id="mm-out" class="mm-link">Sign out</button></p>
    <h3>Your team</h3><div id="mm-team"></div>
    <h3>Purple Comet training</h3><div id="mm-pc"></div>
    <h3>AMC 8 mock tests</h3><div id="mm-amc8"></div>
    <h3>The Mystical Egg Puzzle Cup</h3><div id="mm-egg"></div>
    <p class="mm-note">You stay signed in on the contest pages too, until you close this browser tab.</p>
  </div>
</div>
<noscript><p>Sign-in needs JavaScript.</p></noscript>

<details class="vn" id="tieng-viet" markdown="1">
<summary>🇻🇳 Tiếng Việt — My MCC (click to expand)</summary>

**Trang riêng của em trong câu lạc bộ: đội, bài thi và các cuộc thi, kết quả của em.** Em đăng nhập ở trên bằng mã học sinh và mã PIN (trong thẻ Sign-in của bảng của đội) để xem đội và đường dẫn đến bảng Family Pacing, các bài luyện thi Purple Comet và thi thử AMC 8 của em, cùng báo cáo và lời giải, và bài dự thi cùng điểm của em ở Cúp Giải đố Quả trứng Thần kỳ. Sau đó em cũng đã đăng nhập sẵn trên các trang thi.

Các nút ở đầu trang: **Test Paper Open/Submit Form** (mở đề và nộp bài), tìm bảng của đội, luyện thi Purple Comet, thi thử AMC 8. Quy định ngày thi (có bản tiếng Việt): [How tests work → Test day](./tests.md#test-day).

</details>

<style>
.mm-form { display: flex; flex-wrap: wrap; gap: .6em 1em; align-items: center; margin: .5em 0; }
.mm-form input { padding: .35em .5em; border: 1px solid #ccc; border-radius: 6px; font: inherit; width: 11em; }
.mm-form button, .mm-btn { padding: .4em 1.1em; border: 0; border-radius: 999px; background: var(--gold, #f5c451); font: inherit; font-weight: 600; cursor: pointer; }
.mm-msg { color: #a40000; margin: .3em 0 0; }
.mm-vn { display: block; color: #666; font-size: .92em; margin-top: .2em; }
.mm-link { background: none; border: 0; color: inherit; text-decoration: underline; cursor: pointer; font: inherit; font-size: .9em; margin-left: .6em; }
.mm-who { font-size: 1.1em; margin: .2em 0 .4em; }
#mm-me h3 { margin: 1.1em 0 .4em; }
.mm-table { border-collapse: collapse; margin: .3em 0; } .mm-table td, .mm-table th { border: 1px solid #ddd; padding: .3em .6em; text-align: left; vertical-align: top; }
.mm-note { color: #666; font-size: .92em; }
.mm-quick { display: flex; flex-wrap: wrap; gap: .5em; margin: .8em 0 1em; }
.mm-quick a.mm-btn { text-decoration: none; color: #1a1a1a; display: inline-block; }
.mm-quick a.mm-btn2 { background: none; box-shadow: inset 0 0 0 2px var(--gold, #f5c451); }
</style>

<script>
(function () {
  var PC = "https://script.google.com/macros/s/AKfycbwnt8x6vu_eief0GaJ1YguHjDa-mcHXD32Th3GZCy8YinbCwal5TeXYRoWHgOGwuA/exec";
  var AMC8 = "https://script.google.com/macros/s/AKfycbwLkVQCWDLRiopawD9g9FyvEAVnAlsm3V-Rvok2oE3tdtf_Nu4_u55BgNVQI_zQaPuzcg/exec";
  var PAGE = { TRIAL: '/purple-comet-training/trial', EVAL1: '/purple-comet-training/evaluation-1', EVAL2: '/purple-comet-training/evaluation-2' };
  var $ = function (id) { return document.getElementById(id); };
  function post(url, body) {
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) }).then(function (r) { return r.json(); });
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function day(t) { var d = new Date(t); return isNaN(d) ? '' : d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }); }
  function when(ms) { return new Date(ms).toLocaleString(undefined, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }); }
  function msg(t) { $('mm-msg').textContent = t || ''; }
  function store(k, v) { try { if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } catch (e) {} }
  function load(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }

  function renderTeam(t) {
    if (!t) { $('mm-team').innerHTML = '<p>Your team was not found in the club register. Find your sheet in the <a href="/family-pacing#team-sheets">list of team sheets</a>, or ask your <a href="/organization">coordinator</a>.</p>'; return; }
    $('mm-team').innerHTML = '<p><strong>' + esc(t.name || t.id) + '</strong> (' + esc(t.id) + ') &middot; ' +
      (t.url ? '<a href="' + esc(t.url) + '" target="_blank" rel="noopener">Open your Family Pacing sheet</a>' : '<a href="/family-pacing#team-sheets">Find your Family Pacing sheet</a>') +
      ' (next test date, pace, graded tests, PINs).</p><div id="mm-tests"><p class="mm-note">Loading your chapter tests…</p></div>';
    loadTests(t.id);
  }
  // The team's chapter tests, from the public roster (Exams tab): the booked test and the last graded one.
  var ROSTER = '1m_CzWRfQxUt7puw1mVBqAZCpm1zvYDrxievSJXKGGFI';
  function gviz(tq) {
    return fetch('https://docs.google.com/spreadsheets/d/' + ROSTER + '/gviz/tq?tqx=out:json&headers=1&sheet=Exams&tq=' + encodeURIComponent(tq), { credentials: 'omit' })
      .then(function (r) { return r.text(); }).then(function (t) { var j = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); if (j.status !== 'ok') throw new Error('query'); return j.table; });
  }
  function gdate(v) { var m = /^Date\((\d+),(\d+),(\d+)/.exec(String(v || '')); return m ? new Date(+m[1], +m[2], +m[3]) : null; }
  function loadTests(teamId) {
    var box = function () { return $('mm-tests'); };
    gviz('select * limit 0').then(function (t) {
      var c = {}; t.cols.forEach(function (x) { c[(x.label || '').trim()] = x.id; });
      var want = ['Chapter', 'Attempt', 'ExamDate', 'Status', 'Total', 'Result', 'GradedUTC'];
      if (want.some(function (k) { return !c[k]; }) || !c.TeamID) throw new Error('columns');
      return gviz('select ' + want.map(function (k) { return c[k]; }).join(', ') + " where " + c.TeamID + " = '" + String(teamId).replace(/'/g, '') + "' order by " + c.ExamDate + ' desc limit 12');
    }).then(function (t) {
      var rows = t.rows.map(function (r) { var v = r.c.map(function (x) { return x ? x.v : null; }); return { ch: v[0], att: v[1], date: gdate(v[2]), status: v[3], total: v[4], result: v[5], graded: !!v[6] }; });
      var next = rows.filter(function (r) { return !r.graded; })[0], last = rows.filter(function (r) { return r.graded; })[0];
      var d = function (x) { return x ? x.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : ''; };
      var h = [];
      h.push(next ? '<p><strong>Next chapter test:</strong> Chapter ' + esc(next.ch) + ', attempt ' + esc(next.att) + ', on ' + d(next.date) + '. <span class="mm-note">' + esc(next.status || '') + '</span></p>'
                  : '<p><strong>Next chapter test:</strong> none booked yet. Tests are booked about 4 weeks ahead; your date is in your Family Pacing sheet.</p>');
      if (last) h.push('<p><strong>Last graded test:</strong> Chapter ' + esc(last.ch) + ', attempt ' + esc(last.att) + ', ' + d(last.date) + ': ' + esc(last.total) + ' points, ' + esc(last.result || '') + '. <span class="mm-note">Comments and solutions: Results tab of your Family Pacing sheet.</span></p>');
      if (box()) box().innerHTML = h.join('');
    }).catch(function () { if (box()) box().innerHTML = '<p class="mm-note">Your chapter tests could not be loaded just now; they are on your Family Pacing sheet.</p>'; });
  }
  function renderPC(m) {
    var h = [];
    if (!m.sittings.length) h.push('<p>No sittings yet. <a href="/purple-comet-training">Purple Comet training</a></p>');
    else {
      h.push('<table class="mm-table"><thead><tr><th>Paper</th><th>Started</th><th>Team</th><th>Your result</th><th></th></tr></thead><tbody>');
      m.sittings.slice().reverse().forEach(function (s) {
        var link = PAGE[s.paper] || '/purple-comet-training/team-contest', res, act;
        if (s.phase === 'running') { res = 'In progress'; act = '<a href="' + link + '">Continue</a>'; }
        else if (s.released) {
          res = (s.me.section ? 'Section ' + s.me.section + ': ' + s.me.correct + ' of ' + s.me.attempted + ' attempted correct' : 'No section') +
            '<br><span class="mm-note">Team: ' + s.team.correct + ' / ' + s.team.total + '</span>';
          act = '<a href="' + link + '">Report</a> &middot; <a href="/purple-comet-training/solutions?paper=' + esc(s.paper) + '">Solutions</a>';
        } else { res = 'Results on ' + when(s.release); act = ''; }
        h.push('<tr><td>' + esc(s.title) + ' (' + esc(s.division) + ')</td><td>' + day(s.started) + '</td><td>' + esc(s.crew || s.code) + '</td><td>' + res + '</td><td>' + act + '</td></tr>');
      });
      h.push('</tbody></table>');
    }
    if (m.crews.length) h.push('<p><strong>Your lasting teams:</strong> ' + m.crews.map(function (c) { return esc(c.name) + ' (code <strong>' + esc(c.code) + '</strong>: ' + c.members.map(esc).join(', ') + ')'; }).join('; ') + '</p>');
    h.push('<p class="mm-note">Sit a paper: <a href="/purple-comet-training">Purple Comet training</a>. Public results: <a href="/purple-comet-training/compare">compare page</a>.</p>');
    $('mm-pc').innerHTML = h.join('');
  }
  function renderAMC8(j) {
    if (!j || !j.ok) { $('mm-amc8').innerHTML = '<p>Your AMC 8 tests could not be loaded just now. <a href="/amc8.html">AMC 8 mock</a></p>'; return; }
    if (!j.tests.length) { $('mm-amc8').innerHTML = '<p>No AMC 8 mock tests are booked for you.</p>'; return; }
    var h = ['<table class="mm-table"><thead><tr><th>Test</th><th>Booked day</th><th>Status</th></tr></thead><tbody>'];
    j.tests.forEach(function (x) {
      var st = x.phase === 'done' ? 'Finished: ' + x.score + ' / 25' : x.phase !== 'ready' ? 'In progress' : !x.ready ? 'Paper not ready yet' : x.today ? 'Open today' : x.past ? 'Missed' : 'Opens on its day';
      h.push('<tr><td>' + esc(x.paper) + '</td><td>' + esc(x.date) + '</td><td>' + st + '</td></tr>');
    });
    var allDone = j.tests.every(function (x) { return x.phase === 'done' || (x.phase === 'ready' && x.past); });
    h.push('</tbody></table>' + (allDone ? '<p><strong>Your AMC 8 mock tests are all done.</strong> The series ends with R3-T2; your results and solutions stay on the AMC 8 mock page.</p>' : '') +
      '<p class="mm-note">' + (allDone ? 'Your results and solutions' : 'Take a test, see your results and solutions') + ': <a href="/amc8.html">AMC 8 mock</a>. <a href="/amc8-results">Hall of Fame</a>.</p>');
    $('mm-amc8').innerHTML = h.join('');
  }
  // The Mystical Egg Puzzle Cup (mcc-automation eggCup.js, same web app as the AMC 8 mock).
  function renderEgg(w, m) {
    if (!w || !w.ok || !m || !m.ok) { $('mm-egg').innerHTML = '<p>Your puzzle cup entries could not be loaded just now. <a href="/mystical-egg-cup">The Mystical Egg Puzzle Cup</a></p>'; return; }
    var h = [], open = w.weeks.filter(function (x) { return x.status === 'open'; })[0];
    var next = w.weeks.filter(function (x) { return x.status === 'upcoming'; })[0];
    var sub = {}; (m.submissions || []).forEach(function (x) { sub[x.week] = x; });
    if (open) {
      var mine = sub[open.week];
      h.push('<p><strong>Week ' + open.week + '</strong> is open until ' + when(open.closes - 60000) + '. ' +
        (mine ? 'You sent your answers on ' + when(mine.submitted) + (mine.version > 1 ? ' (version ' + mine.version + ')' : '') + '; you can send again until the week closes.'
              : 'No answers sent yet.') + ' <a href="/mystical-egg-cup">Puzzles and the form</a></p>');
    } else if (next) h.push('<p>Week ' + next.week + ' opens on ' + when(next.opens) + '. <a href="/mystical-egg-cup">The Mystical Egg Puzzle Cup</a></p>');
    var g = (m.grades || []).slice().sort(function (a, b) { return a.week - b.week; });
    if (g.length) {
      var total = 0;
      h.push('<table class="mm-table"><thead><tr><th>Week</th><th>Your points</th><th>Comment</th></tr></thead><tbody>');
      g.forEach(function (x) {
        var s = x.points.reduce(function (a, b) { return a + b; }, 0); total += s;
        h.push('<tr><td>' + x.week + '</td><td>' + x.points.join(' + ') + ' = <strong>' + Math.round(s * 100) / 100 + '</strong></td><td>' + esc(x.comment || '') + '</td></tr>');
      });
      h.push('</tbody></table><p><strong>Total: ' + Math.round(total * 100) / 100 + ' points.</strong></p>');
    }
    var waiting = Object.keys(sub).map(Number).filter(function (k) { return !g.some(function (x) { return x.week === k; }) && (!open || k !== open.week); });
    if (waiting.length) h.push('<p class="mm-note">Being graded: week ' + waiting.join(', ') + '.</p>');
    h.push('<p class="mm-note">Solutions of graded weeks: <a href="/mystical-egg-cup#results">The Mystical Egg Puzzle Cup</a>. All entries: <a href="/mystical-egg-cup-hall-of-fame">Hall of Fame</a>.</p>');
    $('mm-egg').innerHTML = h.join('');
  }
  function loadEgg(s) {
    var tz = -new Date().getTimezoneOffset();
    Promise.all([post(AMC8, { app: 'egg', action: 'weeks', tz: tz }), post(AMC8, { app: 'egg', action: 'mine', id: s.id, pin: s.pin, tz: tz })])
      .then(function (r) { renderEgg(r[0], r[1]); }, function () { renderEgg(null, null); });
  }
  function showMe(s) {
    $('mm-signin').hidden = true; $('mm-me').hidden = false;
    $('mm-name').textContent = (s.name || '') + ' (' + s.id + ')';
    $('mm-team').innerHTML = $('mm-pc').innerHTML = $('mm-amc8').innerHTML = $('mm-egg').innerHTML = '<p class="mm-note">Loading…</p>';
    post(PC, { action: 'mine', token: s.token }).then(function (m) {
      if (!m.ok) { signOut(); msg('Please sign in again.'); return; }
      renderTeam(m.team); renderPC(m);
    }, function () { $('mm-pc').innerHTML = '<p>The Purple Comet server could not be reached just now. Please reload the page.</p>'; $('mm-team').innerHTML = ''; });
    post(AMC8, { action: 'status', id: s.id, pin: s.pin }).then(renderAMC8, function () { renderAMC8(null); });
    loadEgg(s);
  }
  function signIn(e) {
    if (e) e.preventDefault();
    var id = $('mm-id').value.trim().toUpperCase(), pin = $('mm-pin').value.trim();
    msg('Signing in…');
    post(PC, { action: 'signin', id: id, pin: pin }).then(function (r) {
      if (!r.ok) { msg(r.error || 'Student ID or PIN not recognised.'); return; }
      var s = { id: r.id, name: r.name, token: r.token, pin: pin };
      store('myMcc', s); store('pcTrialToken', r.token); store('pcTeamToken', r.token); store('amc8', { id: r.id, pin: pin });
      msg(''); showMe(s);
    }, function () { msg('Cannot reach the server. Check your connection and try again.'); });
  }
  function signOut() {
    ['myMcc', 'pcTrialToken', 'pcTeamToken', 'amc8', 'eggMe'].forEach(function (k) { store(k, null); });
    $('mm-me').hidden = true; $('mm-signin').hidden = false; msg('');
  }
  document.addEventListener('DOMContentLoaded', function () {
    $('mm-form').onsubmit = signIn; $('mm-out').onclick = signOut;
    var s = null; try { s = JSON.parse(load('myMcc') || 'null'); } catch (x) {}
    if (s && s.token) showMe(s);
  });
})();
</script>
