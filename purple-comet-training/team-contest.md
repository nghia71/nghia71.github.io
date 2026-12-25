---
title: Purple Comet training — team week contest
permalink: /purple-comet-training/team-contest
description: Sit this week's team set (team weeks 3–11)
---

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>

<style>
#pct .box{border:1px solid var(--rule,#d0d7de);border-radius:10px;padding:14px 18px;margin:14px 0}
#pct label{display:block;margin:8px 0 2px;font-weight:600}
#pct input[type=text],#pct input[type=password],#pct select{font-size:1em;padding:5px 8px;max-width:260px;width:100%}
#pct button{font-size:1em;padding:6px 14px;margin:8px 8px 0 0;cursor:pointer}
#pct .msg{color:#b3261e;margin-top:8px}
#pct .timer{display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;background:#fffaf0;border:1px solid #f2cc60;border-radius:8px;padding:6px 12px;font-weight:700;z-index:5}
#pct .prob{border:1px solid #d0d7de;border-radius:10px;padding:12px 16px;margin:12px 0}
#pct .pn{font-weight:700}
#pct .ansrow{margin-top:8px}#pct .ansrow input{width:110px}
#pct .saved{color:#137333;font-size:.9em;margin-left:8px}
#pct table{border-collapse:collapse;width:100%}#pct td,#pct th{border:1px solid #d0d7de;padding:4px 8px;text-align:left}
#pct .ok{color:#137333;font-weight:700}#pct .no{color:#b3261e;font-weight:700}
#pct .sol{border-left:3px solid #d0d7de;padding-left:10px;margin:8px 0}
#pct .fig{text-align:center;margin:10px 0}#pct .fig img{background:#fff}
</style>

# Purple Comet training — team week contest

This is the contest page for the [team weeks](/purple-comet-training/team-weeks) (weeks 3–11, 25 January – 28 March 2027, the last two are dress rehearsals). Sign in with your **Student ID and PIN**, then continue with one of **My teams**, create a new team or join one by its code. Each student sits each paper of the week **once**, with any team. Results, answers and solutions appear on the Monday after the week, here and on the [Hall of Fame](/purple-comet-training/results). **No AI of any kind;** calculators are fine.

<details class="vn" markdown="1">
<summary>🇻🇳 Tiếng Việt (click to expand)</summary>

Đây là trang thi của [các tuần thi đội](/purple-comet-training/team-weeks) (tuần 3–11, 25/1 – 28/3/2027, hai tuần cuối là tổng duyệt). Đăng nhập bằng **mã học sinh và mã PIN**, rồi làm tiếp với một đội trong **My teams**, lập đội mới hoặc vào đội bằng mã. Mỗi em làm mỗi đề của tuần **một lần**, với đội nào cũng được. Đáp án, lời giải và kết quả có vào thứ Hai sau tuần thi, tại đây và trên [Bảng vàng](/purple-comet-training/results). **Không dùng AI dưới bất kỳ hình thức nào;** được dùng máy tính bỏ túi.

</details>

{% include pc-now.html here="team" %}

First time? See the [quick guide with pictures](/purple-comet-training/guide). · *Lần đầu? Xem [hướng dẫn nhanh có hình](/purple-comet-training/guide).*

<div id="pct"><div class="box">Loading…</div></div>

<script>
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwnt8x6vu_eief0GaJ1YguHjDa-mcHXD32Th3GZCy8YinbCwal5TeXYRoWHgOGwuA/exec';           // set after deployment
  var root = document.getElementById('pct');
  var PAPER = null, TITLE = '', WEEK = null, TZ = -new Date().getTimezoneOffset();   // the open team week, found from the server
  var token = null, timer = null, poll = null, offset = 0, lastState = null, pending = {};
  try { token = sessionStorage.getItem('pcTeamToken'); } catch (e) {}

  function api(q) {
    if (token && !q.token) q.token = token;
    if (PAPER && !q.paper) q.paper = PAPER; q.tz = TZ;
    return fetch(URL, { method: 'POST', body: JSON.stringify(q) }).then(function (r) { return r.json(); });
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function math(el) {
    if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], output: 'html', throwOnError: false });
    else setTimeout(function () { math(el); }, 300);
  }
  function show(html) { clearTimers(); root.innerHTML = html; math(root); }   // every new screen stops the old screen's timers
  function bar(label) { return '<div class="timer"><span>' + label + '</span><span id="tm"></span></div>'; }
  function tick(id, ms) { var el = document.getElementById(id); if (el) el.textContent = mmss(ms) + ' left'; }
  function msg(t) { var m = root.querySelector('.msg'); if (m) m.textContent = t || ''; }
  function clearTimers() { clearInterval(timer); clearInterval(poll); timer = poll = null; }
  function now() { return Date.now() + offset; }
  function when(ms) { return new Date(ms).toLocaleString(undefined, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }); }
  function mmss(ms) { ms = Math.max(0, ms); var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

  // ---------- events (sent only while a sitting is running) ----------
  var lastEv = {};
  function ev(type, detail) {
    if (!token || !lastState || ['preview', 'work'].indexOf(lastState.phase) < 0) return;
    var t = Date.now(); if (lastEv[type] && t - lastEv[type] < 1500) return; lastEv[type] = t;
    api({ action: 'event', type: type, detail: detail || '' }).catch(function () {});
  }
  document.addEventListener('visibilitychange', function () { ev(document.hidden ? 'hidden' : 'visible'); });
  window.addEventListener('blur', function () { ev('blur'); });
  window.addEventListener('focus', function () { ev('focus'); });
  document.addEventListener('copy', function () { ev('copy'); });
  document.addEventListener('paste', function () { ev('paste'); });
  window.addEventListener('beforeprint', function () { ev('print'); });
  document.addEventListener('contextmenu', function () { ev('contextmenu'); });

  // ---------- screens ----------
  function signIn() {
    clearTimers();
    show('<div class="box"><b>Sign in</b><label>Student ID</label><input type="text" id="sid" autocomplete="username">' +
      '<label>PIN</label><input type="password" id="spin" autocomplete="current-password">' +
      '<div><button id="go">Sign in</button></div><div class="msg"></div>' +
      '<p style="font-size:.9em">Your Student ID and PIN are in the <b>Sign-in</b> tab of your team\'s <a href="/family-pacing">Family Pacing</a> sheet; your coordinator can help if one is missing. · Mã học sinh và mã PIN có trong thẻ <b>Sign-in</b> của bảng Family Pacing của đội; thiếu thì hỏi điều phối viên.</p></div>');
    root.querySelector('#go').onclick = function () {
      msg('Checking…');
      api({ action: 'signin', id: root.querySelector('#sid').value, pin: root.querySelector('#spin').value }).then(function (r) {
        if (!r.ok) return msg(r.error);
        token = r.token; try { sessionStorage.setItem('pcTeamToken', token); } catch (e) {}
        refresh();
      }).catch(function () { msg('Could not reach the server. Try again.'); });
    };
  }
  var PAPER_OPTS = '<option value="MS">Middle School (20 problems, 60 min)</option><option value="HS">High School (30 problems, 90 min)</option>';
  function myTeams(s) {        // the student's lasting teams: continue with one of them
    if (!s.crews || !s.crews.length) return '';
    return '<div class="box"><b>My teams</b><p style="font-size:.9em">Teams you have sat with. Continue with one: if a teammate is already waiting you join them; otherwise you open a new sitting and your teammates join with the same code.</p>' +
      s.crews.map(function (c, i) {
        var wait = c.waiting ? '<b>Waiting now:</b> ' + c.waiting.members.map(esc).join(', ') + ' (' + (c.waiting.division === 'MS' ? 'Middle School' : 'High School') + ' paper)' : 'Nobody is waiting.';
        return '<div style="border-top:1px solid #d0d7de;padding:8px 0"><b>' + esc(c.name) + '</b> · code <b style="letter-spacing:2px">' + esc(c.code) + '</b> · ' + c.sittings + (c.sittings === 1 ? ' sitting' : ' sittings') +
          '<br><span style="font-size:.9em">Last time: ' + c.lastMembers.map(esc).join(', ') + '. ' + wait + '</span>' +
          (c.waiting ? '' : '<label>Paper</label><select id="cdiv' + i + '">' + PAPER_OPTS + '</select>') +
          '<label>Your school level</label><select id="cmine' + i + '"><option value="MS">Middle School</option><option value="HS">High School</option></select>' +
          '<div><button data-crew="' + i + '">' + (c.waiting ? 'Join them' : 'Open a sitting for this team') + '</button></div></div>';
      }).join('') + '</div>';
  }
  function lobbyChoice(s) {
    if (!s.open) return show('<div class="box">' + esc(TITLE) + ' is closed. See the <a href="/purple-comet-training/results">Hall of Fame</a>.</div>');
    if (!s.crews) return api({ action: 'crews' }).then(function (r) { s.crews = r.ok ? r.crews : []; lobbyChoice(s); }).catch(function () { s.crews = []; lobbyChoice(s); });
    show('<div class="box"><b>' + esc(TITLE) + ' · signed in as ' + esc(s.me) + '.</b> Open until <b>' + when(s.closes - 60000) + '</b> (your time). Each student sits each paper of the week <b>once</b>, with any team; a Middle School student may sit both papers. Results, answers and solutions: <b>' + when(s.release) + '</b>.' + (s.sat && s.sat.length ? ' You have already sat the ' + s.sat.map(function (d) { return d === 'MS' ? 'Middle School' : 'High School'; }).join(' and the ') + ' paper.' : '') + '</div>' + myTeams(s) +
      '<div class="box"><b>Create a new team</b><label>Paper</label><select id="div">' + PAPER_OPTS + '</select>' +
      '<label>Your school level</label><select id="mine1"><option value="MS">Middle School (not yet finished grade 8, under 16)</option><option value="HS">High School</option></select>' +
      '<label>Team name (optional)</label><input type="text" id="tname" maxlength="40"><div><button id="mk">Create</button></div></div>' +
      '<div class="box"><b>Join a team</b><label>Team code</label><input type="text" id="code" maxlength="5">' +
      '<label>Your school level</label><select id="mine2"><option value="MS">Middle School</option><option value="HS">High School</option></select>' +
      '<div id="jdivbox" style="display:none"><label>Paper (nobody from this team is waiting yet, so you open a new sitting)</label><select id="jdiv">' + PAPER_OPTS + '</select></div><div><button id="jn">Join</button></div></div>' +
      '<div class="box" style="font-size:.9em">In France, 3e is High School for Purple Comet; in Vietnam, lớp 9 is High School. A High School student cannot sit the Middle School paper. <div class="msg"></div></div>');
    root.querySelector('#mk').onclick = function () {
      api({ action: 'create', division: root.querySelector('#div').value, mine: root.querySelector('#mine1').value, teamName: root.querySelector('#tname').value })
        .then(function (r) { r.ok ? refresh() : msg(r.error); });
    };
    root.querySelector('#jn').onclick = function () {
      var box = root.querySelector('#jdivbox'), q = { action: 'join', code: root.querySelector('#code').value, mine: root.querySelector('#mine2').value };
      if (box.style.display !== 'none') q.division = root.querySelector('#jdiv').value;
      api(q).then(function (r) {
        if (r.ok) return refresh();
        if (r.needPaper) { box.style.display = ''; root.querySelector('#jn').textContent = 'Open a sitting for ' + r.team; }
        msg(r.error);
      });
    };
    root.querySelector('#code').oninput = function () { root.querySelector('#jdivbox').style.display = 'none'; root.querySelector('#jn').textContent = 'Join'; };
    root.querySelectorAll('button[data-crew]').forEach(function (b) {
      b.onclick = function () {
        var i = b.getAttribute('data-crew'), c = s.crews[i], d = root.querySelector('#cdiv' + i);
        var q = { action: 'join', code: c.code, mine: root.querySelector('#cmine' + i).value }; if (d) q.division = d.value;
        api(q).then(function (r) {
          if (r.ok) return refresh();
          if (r.needPaper) { s.crews = null; lobbyChoice(s); setTimeout(function () { msg(r.error); }, 400); } else msg(r.error);   // the waiting teammate left: show the list again
        });
      };
    });
  }
  function lobby(s) {
    var rows = s.members.map(function (m) { return '<li>' + esc(m.id) + (m.id === s.leader ? ' (created the team)' : '') + '</li>'; }).join('');
    show('<div class="box"><b>Team ' + esc(s.teamName) + '</b> · ' + (s.division === 'MS' ? 'Middle School paper' : 'High School paper') +
      '<p>Team code: <b style="font-size:1.3em;letter-spacing:2px">' + esc(s.code) + '</b> — friends join with this code (up to 6).' + (s.lasting ? ' The code stays with the team: use it again for later sittings.' : '') + '</p>' +
      '<ul>' + rows + '</ul><p>When everyone is here, any member presses <b>Start</b>. The clock starts for the whole team.</p>' +
      '<button id="st">Start</button><button id="lv">Leave the team</button><div class="msg"></div></div>');
    root.querySelector('#st').onclick = function () { if (confirm('Start now for the whole team?')) api({ action: 'start' }).then(function (r) { r.ok ? refresh() : msg(r.error); }); };
    root.querySelector('#lv').onclick = function () { api({ action: 'leave' }).then(function () { refresh(); }); };
    poll = setInterval(refresh, 5000);
  }
  function preview(s) {
    var secs = Object.keys(s.sections).map(function (k) { var r = s.sections[k];
      return '<button data-sec="' + k + '"' + (Number(s.mySection) === Number(k) ? ' style="font-weight:700;outline:2px solid #137333"' : '') + '>Section ' + k + ': problems ' + r[0] + '–' + r[1] + (Number(s.mySection) === Number(k) ? ' ✓' : '') + '</button>'; }).join('');
    var rd = s.ready || [];
    var who = s.members.map(function (m) { return esc(m.id) + ': ' + (m.section ? 'section ' + m.section : '—') + (rd.indexOf(m.id) >= 0 ? ' ✓ ready' : ''); }).join(' · ');
    var rb = s.mySection ? '<p><button id="rdy">' + (s.myReady ? 'Not ready yet' : 'Ready to start') + '</button> ' +
      (s.myReady ? 'Waiting for the others. ' : '') + 'When every member is ready, the working time starts at once.</p>' : '';
    show(bar('Preview') + '<div class="box"><b>5-minute preview.</b> Read the whole paper, then choose your section. ' +
      (s.mySection ? 'Your section: <b>' + s.mySection + '</b>. You can still change it until the preview ends; then it is locked.' : 'You can change your choice until the preview ends; then it is locked.') + '<div>' + secs + '</div>' + rb + '<p style="font-size:.9em">' + who + '</p><div class="msg"></div></div>' +
      s.problems.map(function (p) { return '<div class="prob"><span class="pn">Problem ' + p.n + '.</span> ' + p.st + '</div>'; }).join(''));
    root.querySelectorAll('button[data-sec]').forEach(function (b) { b.onclick = function () {
      api({ action: 'choose', section: b.getAttribute('data-sec') }).then(function (r) { r.ok ? refresh() : msg(r.error); }); }; });
    var rdy = document.getElementById('rdy');
    if (rdy) rdy.onclick = function () { rdy.disabled = true; api({ action: 'ready', ready: !s.myReady }).then(function (r) { r.ok ? refresh() : msg(r.error); }); };
    tick('tm', s.previewEnd - now());
    timer = setInterval(function () { var left = s.previewEnd - now(); tick('tm', left);
      if (left <= 0) refresh(); }, 500);
    poll = setInterval(refresh, 5000);
  }
  function save(n, v, el) {
    pending[n] = true;
    api({ action: 'answer', problem: n, value: v }).then(function (r) {
      delete pending[n]; var sp = document.getElementById('sv' + n);
      if (sp) sp.textContent = r.ok ? (v === '' ? 'cleared' : 'saved') : r.error;
    }).catch(function () { delete pending[n]; var sp = document.getElementById('sv' + n); if (sp) sp.textContent = 'not saved — check your connection'; });
  }
  function work(s) {
    var others = s.members.filter(function (m) { return (s.done || []).indexOf(m.id) < 0; }).map(function (m) { return esc(m.id); });
    if (!s.mySection || s.myDone) {
      show(bar('Working time') + '<div class="box">' + (s.myDone ? 'You have finished; your answers are locked.' : 'You did not choose a section during the preview, so you have no problems to answer.') +
        ' Your teammates can still work' + (others.length ? ' (still working: ' + others.join(', ') + ')' : '') + '; the results appear when everyone has finished or the time is up.' +
        (s.myDone ? '' : '<p><button id="fin">I\'m finished</button></p>') + '<div class="msg"></div></div>');
      finBtn(s);
      tick('tm', s.end - now());
      timer = setInterval(function () { var left = s.end - now(); tick('tm', left); if (left <= 0) refresh(); }, 1000);
      poll = setInterval(refresh, 10000); return;
    }
    show(bar('Working time · Section ' + s.mySection) + '<div class="box">Section ' + s.mySection + '. Type whole numbers only; each answer is saved as you type. Teammates in the same section share these boxes. <button id="fin">I\'m finished</button><div class="msg"></div></div>' +
      s.problems.map(function (p) { var v = s.teamAnswers && s.teamAnswers[p.n] !== undefined ? s.teamAnswers[p.n] : '';
        return '<div class="prob"><span class="pn">Problem ' + p.n + '.</span> ' + p.st +
          '<div class="ansrow">Answer: <input type="text" inputmode="numeric" data-n="' + p.n + '" value="' + esc(v) + '"><span class="saved" id="sv' + p.n + '"></span></div></div>'; }).join(''));
    finBtn(s);
    var deb = {};
    root.querySelectorAll('input[data-n]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var n = Number(inp.getAttribute('data-n')); inp.value = inp.value.replace(/[^0-9]/g, '');
        clearTimeout(deb[n]); document.getElementById('sv' + n).textContent = '…';
        deb[n] = setTimeout(function () { save(n, inp.value, inp); }, 700);
      });
    });
    tick('tm', s.end - now());
    timer = setInterval(function () { var left = s.end - now(); tick('tm', left);
      if (left <= 0) { clearTimers(); setTimeout(refresh, 3000); } }, 500);
    poll = setInterval(function () {
      api({ action: 'state' }).then(function (n) {
        if (!n.ok || n.phase !== 'work') return refresh();
        offset = n.now - Date.now();
        root.querySelectorAll('input[data-n]').forEach(function (inp) {
          var k = Number(inp.getAttribute('data-n'));
          if (document.activeElement === inp || pending[k]) return;
          var v = n.teamAnswers && n.teamAnswers[k] !== undefined ? n.teamAnswers[k] : '';
          if (inp.value !== v) { inp.value = v; document.getElementById('sv' + k).textContent = 'updated by a teammate'; }
        });
      });
    }, 10000);
  }
  function finBtn(s) {
    var b = document.getElementById('fin'); if (!b) return;
    b.onclick = function () {
      if (Object.keys(pending).length || [].some.call(root.querySelectorAll('.saved'), function (x) { return x.textContent === '…'; })) return msg('Wait a moment: an answer is still being saved.');
      var solo = s.members.length === 1;
      if (!confirm(solo ? 'Finish now? Your answers will be locked and the sitting ends.' : 'Finish now? Your answers will be locked. The sitting ends when every member has finished or the time is up.')) return;
      b.disabled = true; api({ action: 'finish' }).then(function (r) { r.ok ? refresh() : (b.disabled = false, msg(r.error)); });
    };
  }
  function results() {
    clearTimers();
    api({ action: 'results' }).then(function (r) {
      if (!r.ok) return show('<div class="box">' + esc(r.error) + (r.held ? ' <a href="/purple-comet-training/results">Hall of Fame</a>' : '') + '<p><button id="back">Back</button></p></div>'), backBtn();
      var s = r.result;
      var mem = s.members.map(function (m) { return '<tr><td>' + esc(m.id) + '</td><td>' + (m.section || '—') + '</td><td>' + m.attempted + '</td><td>' + m.correct + '</td><td>' + m.pct + '%</td><td>' + m.changes + '</td></tr>'; }).join('');
      var probs = r.problems.map(function (p) {
        return '<div class="prob"><span class="pn">Problem ' + p.n + '.</span> ' + p.st +
          '<p>Your team: <b>' + (p.team === '' ? '—' : esc(p.team)) + '</b> ' + (p.team === '' ? '' : p.ok ? '<span class="ok">correct</span>' : '<span class="no">wrong</span>') +
          ' · Official answer: <b>' + p.ans + '</b></p><details><summary>Solutions</summary>' +
          p.sols.map(function (x, i) { return '<div class="sol"><b>Solution ' + (i + 1) + (x.t ? ' — ' + esc(x.t) : '') + '.</b> ' + x.s + '</div>'; }).join('') + '</details></div>';
      }).join('');
      show('<div class="box"><b>' + esc(TITLE) + ' · team ' + esc(s.teamName) + '</b> · ' + (s.division === 'MS' ? 'Middle School' : 'High School') +
        '<p>Correct: <b>' + s.correct + '</b> of ' + s.total + ' · attempted ' + s.attempted + ' · ' + s.pct + '% of attempted answers correct</p>' +
        '<table><tr><th>Member</th><th>Section</th><th>Attempted</th><th>Correct</th><th>% correct</th><th>Changes</th></tr>' + mem + '</table>' +
        '<p><button id="back">Back</button> <a href="/purple-comet-training/results">Hall of Fame</a></p></div>' + probs);
      backBtn();
    });
  }
  var choose = false;   // Back from a result: show the team choices (for the other paper) instead of the result again
  function backBtn() { var b = document.getElementById('back'); if (b) b.onclick = function () { PAPER = null; choose = true; refresh(); }; }
  function pickWeek() {   // the week open now in this time zone; otherwise the schedule and the released weeks
    return api({ action: 'weeks' }).then(function (r) {
      var open = (r.weeks || []).filter(function (w) { return w.open; })[0];
      if (open) { PAPER = open.paper; TITLE = open.title; WEEK = open; return true; }
      var next = (r.weeks || []).filter(function (w) { return r.now < w.opens; })[0];
      var past = (r.weeks || []).filter(function (w) { return w.released; });
      show('<div class="box">No team week is open right now.' + (next ? ' Next: <b>' + esc(next.title) + '</b>, from <b>' + when(next.opens) + '</b> to ' + when(next.closes - 60000) + ' (your time).' : '') + '</div>' +
        (past.length && token ? '<div class="box"><b>Your results</b><div>' + past.map(function (w) { return '<button data-res="' + w.paper + '">' + esc(w.title) + '</button>'; }).join('') + '</div></div>' : '') +
        '<div class="box"><a href="/purple-comet-training/team-weeks">Team weeks</a> · <a href="/purple-comet-training/results">Hall of Fame</a></div>');
      root.querySelectorAll('button[data-res]').forEach(function (b) { b.onclick = function () {
        var w = r.weeks.filter(function (x) { return x.paper === b.getAttribute('data-res'); })[0]; PAPER = w.paper; TITLE = w.title; results(); }; });
      return false;
    });
  }
  var seq = 0;
  function refresh() {
    clearTimers();
    if (!token) return signIn();
    if (!PAPER) return pickWeek().then(function (open) { if (open) refresh(); });
    var mine = ++seq;
    api({ action: 'state' }).then(function (s) {
      if (mine !== seq) return;   // a newer request is on its way; drawing this one would start a second set of timers
      if (!s.ok) { token = null; try { sessionStorage.removeItem('pcTeamToken'); } catch (e) {} return signIn(); }
      offset = s.now - Date.now(); lastState = s;
      if (s.phase === 'none' || (choose && ['lobby', 'preview', 'work'].indexOf(s.phase) < 0)) { choose = false; return lobbyChoice(s); }
      if (s.phase === 'lobby') return lobby(s);
      if (s.phase === 'preview') return preview(s);
      if (s.phase === 'work') return work(s);
      return results();
    }).catch(function () { show('<div class="box">Could not reach the server. <button onclick="location.reload()">Try again</button></div>'); });
  }
  refresh();
})();
</script>
