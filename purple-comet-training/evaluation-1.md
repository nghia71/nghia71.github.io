---
title: Purple Comet training — Evaluation 1
permalink: /purple-comet-training/evaluation-1
description: Sit Evaluation 1 of the Purple Comet training (11–17 January 2027) with your Student ID and PIN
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

# Purple Comet training — Evaluation 1

**Monday 11 January 00:00 – Sunday 17 January 23:59, in your own time zone.** Sit **alone**, once, at any time during the week: sign in with your **Student ID and PIN**, choose your paper, read the whole paper for 5 minutes, choose **one section**, then work for **60 minutes (Middle School)** or **90 minutes (High School)**. Every answer is a whole number and is saved as soon as you type it. **No AI of any kind;** calculators are fine. How to choose a section, and how results work: see the [evaluation rounds](/purple-comet-training/evaluation) page.

Results, answers and solutions: **Monday 18 January at 06:00 Vancouver time** (13:00 UTC, 20:00 in Vietnam), here and on the [evaluation rounds](/purple-comet-training/evaluation) page.

<details class="vn" markdown="1">
<summary>🇻🇳 Tiếng Việt (click to expand)</summary>

**Từ 0:00 thứ Hai 11/1 đến 23:59 Chủ nhật 17/1, theo giờ địa phương của em.** Làm bài **một mình**, một lần, vào lúc nào trong tuần cũng được: đăng nhập bằng **mã học sinh và mã PIN**, chọn đề, đọc toàn bộ đề trong 5 phút, chọn **một phần**, rồi làm bài trong **60 phút (Middle School)** hoặc **90 phút (High School)**. Mọi đáp số là số nguyên và được lưu ngay khi gõ. **Không dùng AI dưới bất kỳ hình thức nào;** được dùng máy tính bỏ túi. Cách chọn phần và cách tính kết quả: xem trang [các vòng đánh giá](/purple-comet-training/evaluation).

Kết quả, đáp án và lời giải: **6:00 sáng thứ Hai 18/1 giờ Vancouver** (20:00 giờ Việt Nam), trên trang này và trang [các vòng đánh giá](/purple-comet-training/evaluation).

</details>

{% include pc-now.html here="eval1" %}

First time? See the [quick guide with pictures](/purple-comet-training/guide). · *Lần đầu? Xem [hướng dẫn nhanh có hình](/purple-comet-training/guide).*

<div id="pct"><div class="box">Loading…</div></div>

<script>
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwnt8x6vu_eief0GaJ1YguHjDa-mcHXD32Th3GZCy8YinbCwal5TeXYRoWHgOGwuA/exec';           // set after deployment
  var PAPER = 'EVAL1', TITLE = 'Evaluation 1';   // the round this page runs
  var TZ = -new Date().getTimezoneOffset();        // minutes east of UTC: the round's week is the student's own week
  var root = document.getElementById('pct');
  var token = null, timer = null, poll = null, offset = 0, lastState = null, pending = {};
  try { token = sessionStorage.getItem('pcTrialToken'); } catch (e) {}

  function api(q) {
    if (token && !q.token) q.token = token;
    q.paper = PAPER; q.tz = TZ;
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
  function paperName(d) { return d === 'MS' ? 'Middle School paper (20 problems, 60 min)' : 'High School paper (30 problems, 90 min)'; }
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
        token = r.token; try { sessionStorage.setItem('pcTrialToken', token); } catch (e) {}
        refresh();
      }).catch(function () { msg('Could not reach the server. Try again.'); });
    };
  }
  function lobbyChoice(s) {
    var lines = '<div class="box"><b>' + TITLE + ' · signed in as ' + esc(s.me) + '.</b> ';
    if (!s.open) {
      if (s.now < s.opens) return show(lines + TITLE + ' opens on <b>' + when(s.opens) + '</b> (your time) and closes on ' + when(s.closes - 60000) + '. Come back then. Meanwhile, try the <a href="/purple-comet-training/trial">trial</a>.</div>');
      return show(lines + TITLE + ' is closed. ' + (s.released ? 'Your results: <button id="res">Show my results</button>' : 'Results, answers and solutions: <b>' + when(s.release) + '</b>.') + '</div>');
    }
    var sat = s.sat || [], lvl = s.registered || '';
    var papers = ['MS', 'HS'].filter(function (d) { return (s.tester || sat.indexOf(d) < 0) && !(d === 'MS' && lvl === 'HS'); });
    if (!papers.length) return show(lines + 'You have sat ' + TITLE + '. Results, answers and solutions: <b>' + when(s.release) + '</b>.</div>');
    show(lines + 'You sit alone, once per paper. The round is open until <b>' + when(s.closes - 60000) + '</b> (your time).' + (sat.length ? ' You have already sat the ' + (sat[0] === 'MS' ? 'Middle School' : 'High School') + ' paper.' : '') + '</div>' +
      '<div class="box"><b>Choose your paper</b><label>Paper</label><select id="div">' + papers.map(function (d) { return '<option value="' + d + '">' + paperName(d) + '</option>'; }).join('') + '</select>' +
      (lvl ? '<p>Your school level (from your registration): <b>' + (lvl === 'MS' ? 'Middle School' : 'High School') + '</b></p>' :
        '<label>Your school level</label><select id="mine1"><option value="MS">Middle School (not yet finished grade 8, under 16)</option><option value="HS">High School</option></select>') +
      '<div><button id="mk">Continue</button></div><div class="msg"></div><p style="font-size:.9em">A High School student cannot sit the Middle School paper. A Middle School student may sit both papers, as two separate sittings.</p></div>');
    root.querySelector('#mk').onclick = function () {
      var m = root.querySelector('#mine1');
      api({ action: 'create', division: root.querySelector('#div').value, mine: m ? m.value : lvl })
        .then(function (r) { r.ok ? refresh() : msg(r.error); });
    };
  }
  function lobby(s) {
    show('<div class="box"><b>' + TITLE + ' · ' + esc(s.me) + '</b> · ' + paperName(s.division) +
      '<p>When you press <b>Start</b>, the clock starts: 5 minutes to read the whole paper and choose your section, then ' + (s.division === 'MS' ? '60' : '90') + ' minutes of work. Be ready, in a quiet place, with paper, pencil and a calculator. No AI of any kind.</p>' +
      '<p>You can sit this paper <b>once</b>.</p><button id="st">Start</button><button id="lv">Choose another paper</button><div class="msg"></div></div>');
    root.querySelector('#st').onclick = function () { if (confirm('Start ' + TITLE + ' now? You cannot sit this paper again.')) api({ action: 'start' }).then(function (r) { r.ok ? refresh() : msg(r.error); }); };
    root.querySelector('#lv').onclick = function () { api({ action: 'leave' }).then(function () { refresh(); }); };
  }
  function preview(s) {
    var secs = Object.keys(s.sections).map(function (k) { var r = s.sections[k];
      return '<button data-sec="' + k + '"' + (Number(s.mySection) === Number(k) ? ' style="font-weight:700;outline:2px solid #137333"' : '') + '>Section ' + k + ': problems ' + r[0] + '–' + r[1] + (Number(s.mySection) === Number(k) ? ' ✓' : '') + '</button>'; }).join('');
    var rd = s.ready || [];
    var who = s.members.map(function (m) { return esc(m.id) + ': ' + (m.section ? 'section ' + m.section : '—') + (rd.indexOf(m.id) >= 0 ? ' ✓ ready' : ''); }).join(' · ');
    var rb = s.mySection ? '<p><button id="rdy">' + (s.myReady ? 'Not ready yet' : 'Ready to start') + '</button> ' +
      'Press it when you have chosen: the working time starts at once.</p>' : '';
    show(bar('Preview') + '<div class="box"><b>5-minute preview.</b> Read the whole paper, then choose your section. ' +
      (s.mySection ? 'Your section: <b>' + s.mySection + '</b>. You can still change it until the preview ends; then it is locked.' : 'You can change your choice until the preview ends; then it is locked.') + '<div>' + secs + '</div>' + rb + '<div class="msg"></div></div>' +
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
      show(bar('Working time') + '<div class="box">' + (s.myDone ? 'You have finished; your answers are locked.' : 'You did not choose a section during the preview, so you have no problems to answer.') + ' The sitting ends when the time is up.' +
        (s.myDone ? '' : '<p><button id="fin">I\'m finished</button></p>') + '<div class="msg"></div></div>');
      finBtn(s);
      tick('tm', s.end - now());
      timer = setInterval(function () { var left = s.end - now(); tick('tm', left); if (left <= 0) refresh(); }, 1000);
      poll = setInterval(refresh, 10000); return;
    }
    show(bar('Working time · Section ' + s.mySection) + '<div class="box">Section ' + s.mySection + '. Type whole numbers only; each answer is saved as you type. <button id="fin">I\'m finished</button><div class="msg"></div></div>' +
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
          if (inp.value !== v) { inp.value = v; document.getElementById('sv' + k).textContent = 'updated from another window'; }
        });
      });
    }, 10000);
  }
  function finBtn(s) {
    var b = document.getElementById('fin'); if (!b) return;
    b.onclick = function () {
      if (Object.keys(pending).length || [].some.call(root.querySelectorAll('.saved'), function (x) { return x.textContent === '…'; })) return msg('Wait a moment: an answer is still being saved.');
      if (!confirm('Finish now? Your answers will be locked and the sitting ends.')) return;
      b.disabled = true; api({ action: 'finish' }).then(function (r) { r.ok ? refresh() : (b.disabled = false, msg(r.error)); });
    };
  }
  function results(code) {
    clearTimers();
    api({ action: 'results', code: code || '' }).then(function (r) {
      if (!r.ok) {
        var again = lastState && lastState.open ? '<p><button id="again">Sit the other paper</button></p>' : '';
        show('<div class="box">' + (r.held ? '<b>Done.</b> Your answers are saved and locked. Results, answers and solutions appear on <b>' + when(r.release) + '</b> (your time), on this page and on the <a href="/purple-comet-training/evaluation">evaluation rounds</a> page.' : esc(r.error)) + again + '</div>');
        var g = document.getElementById('again'); if (g) g.onclick = function () { lobbyChoice(lastState); };
        return;
      }
      var s = r.result, m = s.members[0];
      var tabs = r.sittings.length > 1 ? '<p>' + r.sittings.map(function (x) { return '<button data-code="' + esc(x.code) + '">' + (x.division === 'MS' ? 'Middle School paper' : 'High School paper') + (x.code === s.code ? ' ✓' : '') + '</button>'; }).join('') + '</p>' : '';
      var probs = r.problems.map(function (p) {
        return '<div class="prob"><span class="pn">Problem ' + p.n + '.</span> ' + p.st +
          (p.mine ? '<p>Your answer: <b>' + (p.team === '' ? '—' : esc(p.team)) + '</b> ' + (p.team === '' ? '' : p.ok ? '<span class="ok">correct</span>' : '<span class="no">wrong</span>') + ' · ' : '<p>') +
          'Official answer: <b>' + p.ans + '</b></p><details><summary>Solutions</summary>' +
          p.sols.map(function (x, i) { return '<div class="sol"><b>Solution ' + (i + 1) + (x.t ? ' — ' + esc(x.t) : '') + '.</b> ' + x.s + '</div>'; }).join('') + '</details></div>';
      }).join('');
      show('<div class="box"><b>' + TITLE + ' · ' + esc(r.me) + '</b> · ' + (s.division === 'MS' ? 'Middle School paper' : 'High School paper') + tabs +
        '<p>Section <b>' + (m.section || '—') + '</b> · attempted ' + m.attempted + ' · correct <b>' + m.correct + '</b> · ' + m.pct + '% of attempted answers correct</p>' +
        '<p>All results: <a href="/purple-comet-training/evaluation">evaluation rounds</a> page.</p></div>' + probs);
      root.querySelectorAll('button[data-code]').forEach(function (b) { b.onclick = function () { results(b.getAttribute('data-code')); }; });
    });
  }
  var seq = 0;
  function refresh() {
    clearTimers();
    if (!token) return signIn();
    var mine = ++seq;
    api({ action: 'state' }).then(function (s) {
      if (mine !== seq) return;   // a newer request is on its way; drawing this one would start a second set of timers
      if (!s.ok) { token = null; try { sessionStorage.removeItem('pcTrialToken'); } catch (e) {} return signIn(); }
      offset = s.now - Date.now(); lastState = s;
      if (s.phase === 'none') { lobbyChoice(s); var rb = document.getElementById('res'); if (rb) rb.onclick = function () { results(); }; return; }
      if (s.phase === 'lobby') return lobby(s);
      if (s.phase === 'preview') return preview(s);
      if (s.phase === 'work') return work(s);
      return results();
    }).catch(function () { show('<div class="box">Could not reach the server. <button onclick="location.reload()">Try again</button></div>'); });
  }
  refresh();
})();
</script>
