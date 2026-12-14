/* Semester 1 results page (semester-1-results.md).
 * Reads the 'Semester 1 Results' and 'Semester 1 Prizes' tabs of the website
 * data spreadsheet (written by publishSemesterResults() in mcc-automation) and draws
 * three tables: the prizes (Top Teams, Teacher's Prize), the Snowflake Cup,
 * and every team ranked by semester score.
 * Links to grading notes, certificates and letters open only for the team's
 * own students, parents and coordinator (shared on Drive by the club).
 */
(function () {
  "use strict";
  // The website data spreadsheet "MCC Semester 1 Results (website data)", written by
  // publishSemesterResults() in mcc-automation (not the Public Roster).
  var ROSTER_ID = "1TxT4lxL9InlhhHSTztOpLT7QrwLQ1QgdE4Kq_ih80bQ";
  var SCORE = "Score (Insight + Rigour + Clarity + Difficulty)";
  var CERT_LABEL = {
    pass: "Semester exam", cup: "Snowflake Cup", gold: "Gold medal", silver: "Silver medal",
    bronze: "Bronze medal", mention: "Honourable mention", teacher: "Teacher's Prize",
    top1s: "Top Team, 1st", top2s: "Top Team, 2nd", top3s: "Top Team, 3rd",
    top1j: "Top Team, 1st", top2j: "Top Team, 2nd", top3j: "Top Team, 3rd"
  };

  function gviz(sheet) {
    var url = "https://docs.google.com/spreadsheets/d/" + ROSTER_ID +
      "/gviz/tq?tqx=out:json&headers=1&sheet=" + encodeURIComponent(sheet);
    return fetch(url, { credentials: "omit" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.text();
    }).then(function (text) {
      var json = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
      if (json.status !== "ok") throw new Error("query failed");
      var labels = json.table.cols.map(function (c) { return (c.label || "").trim(); });
      if (labels.indexOf("TeamID") === -1) throw new Error("no such tab");
      return json.table.rows.map(function (row) {
        var o = {};
        labels.forEach(function (l, i) { var c = row.c[i]; o[l] = c && c.v !== null && c.v !== undefined ? c.v : ""; });
        return o;
      });
    });
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function num(v, d) { return v === "" || v === null ? "" : Number(v).toFixed(d); }
  function link(url, text) { return url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(text) + "</a>" : ""; }
  function teamCell(id, name) {
    if (!id) return esc(name || "");
    return name && name !== id ? esc(name) + ' <span class="ls-teamname">(' + esc(id) + ")</span>" : esc(id);
  }
  function certLinks(cell) {
    return String(cell || "").split("\n").filter(Boolean).map(function (line) {
      var i = line.indexOf(": "), type = line.slice(0, i), url = line.slice(i + 2);
      return link(url, CERT_LABEL[type] || "Certificate");
    }).join("<br>");
  }
  function table(head, rows, cls) {
    return '<div class="ls-wrap"><table class="ls-table s1-table ' + (cls || "") + '"><thead><tr>' +
      head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.join("") + "</tbody></table></div>";
  }

  function drawPrizes(prizes, el) {
    var top = prizes.filter(function (p) { return p.Award === "Top Teams"; });
    var html = "";
    ["Senior", "Junior"].forEach(function (g) {
      var rows = top.filter(function (p) { return p.Group === g; }).sort(function (a, b) { return a.Place - b.Place; })
        .map(function (p) {
          // Decoration (Nghia, 13 Dec 17:14): a medal and a tint for each place.
          var k = ["", "gold", "silver", "bronze"][p.Place] || "bronze";
          var medal = { gold: "\uD83E\uDD47", silver: "\uD83E\uDD48", bronze: "\uD83E\uDD49" }[k];
          return '<tr class="s1-aw s1-aw-' + k + '"><td class="s1-award"><span class="s1-icon" aria-hidden="true">' + medal + "</span> " +
            ["", "1st", "2nd", "3rd"][p.Place] + "</td><td class=\"ls-team\">" + teamCell(p.TeamID, p.Team) +
            '</td><td class="ls-num s1-score"><span class="s1-total">' + esc(Number(p.For).toFixed(1)) + "</span></td><td>" + link(p.Certificate, "Certificate") + "</td></tr>";
        });
      var head = "<h3>" + (g === "Senior" ? "\uD83C\uDF93 " : "\uD83C\uDF31 ") + g + " group (" + (g === "Senior" ? "Levels 3 and 4" : "Levels 1 and 2") + ")</h3>";
      // A place still waiting for confirmation: show the whole group as "To be announced"
      // (Nghia, 13 Dec 17:12), not a table with a gap.
      var waiting = top.some(function (p) { return p.Group === g && !p.TeamID; });
      if (waiting) html += head + '<p class="s1-tba">\u2728 To be announced</p>';
      else if (rows.length) html += head + table(["Place", "Team", "Semester score", "Certificate"], rows, "s1-cup s1-top");
    });
    var teacher = prizes.filter(function (p) { return p.Award === "Teacher's Prize"; });
    if (teacher.length) {
      var tp = teacher[0];
      html += '<div class="s1-teacher"><span class="s1-icon" aria-hidden="true">\uD83C\uDF4E</span> <strong>The Teacher\'s Prize</strong>' +
        (tp.TeamID ? ': ' + teamCell(tp.TeamID, tp.Team) : '') + "<br>" + esc(tp.For) +
        (tp.Certificate ? ' &middot; ' + link(tp.Certificate, "Certificate") : "") + "</div>";
    }
    el.innerHTML = html || '<p class="ls-status">The prizes will be posted here once they are final.</p>';
  }

  function drawCup(prizes, el) {
    var order = { "Snowflake Cup": 0, "Snowflake Cup: Gold Medal": 1, "Snowflake Cup: Silver Medal": 2,
      "Snowflake Cup: Bronze Medal": 3, "Snowflake Cup: Honourable Mention": 4 };
    var rows = prizes.filter(function (p) { return order[p.Award] !== undefined; })
      .sort(function (a, b) { return order[a.Award] - order[b.Award] || String(a.TeamID).localeCompare(String(b.TeamID)); })
      .map(function (p) {
        // Decoration (Nghia, 13 Dec 17:13): a badge and a tint for each award.
        var k = ["cup", "gold", "silver", "bronze", "mention"][order[p.Award]];
        var icon = { cup: "\uD83C\uDFC6", gold: "\uD83E\uDD47", silver: "\uD83E\uDD48", bronze: "\uD83E\uDD49", mention: "\uD83C\uDF96\uFE0F" }[k];
        var label = esc(p.Award === "Snowflake Cup" ? "Snowflake Cup" : p.Award.replace("Snowflake Cup: ", ""));
        var total = String(p[SCORE] || "").split("=")[1];
        return '<tr class="s1-aw s1-aw-' + k + '"><td class="s1-award"><span class="s1-icon" aria-hidden="true">' + icon + "</span> " + label +
          "</td><td class=\"ls-team\">" + teamCell(p.TeamID, p.Team) +
          "</td><td class=\"s1-for\">" + esc(p.For) + "</td><td class=\"ls-num s1-score\">" +
          (total ? '<span class="s1-total">' + esc(total.trim()) + '</span><span class="s1-parts">' + esc(String(p[SCORE]).split("=")[0].trim()) + "</span>" : "") +
          "</td><td>" + link(p.Citation, "Why it won") + "</td><td>" + link(p.Certificate, "Certificate") + "</td></tr>";
      });
    el.innerHTML = rows.length ? '<p class="s1-snow" aria-hidden="true">\u2744 \u2745 \u2746 \u2744 \u2745 \u2746 \u2744</p>' +
      table(["Award", "Team", "Solution", "Score<br><small>insight + rigour + clarity + difficulty</small>", "Citation", "Certificate"], rows, "s1-cup")
      : '<p class="ls-status">The Snowflake Cup will be posted here once it is final.</p>';
  }

  function drawResults(res, el) {
    var rows = res.map(function (r) {
      var passed = r.Status === "Passed", nums = r["Exam score"] !== "" && r["Exam score"] !== null;
      var best = String(r["Best four"] || "").split(/,\s*/);
      var pcells = ["P1", "P2", "P3", "P4", "P5", "P6"].map(function (p) {
        if (!nums) return '<td class="ls-num ls-notyet"></td>';
        return '<td class="ls-num' + (best.indexOf(p) !== -1 ? " s1-best" : "") + '">' + num(r[p], 1) + "</td>";
      }).join("");
      return "<tr" + (passed ? "" : ' class="s1-other"') + "><td class=\"ls-num ls-rank ls-pin1\">" + esc(r.Rank) +
        "</td><td class=\"ls-team ls-pin2\">" + teamCell(r.TeamID, r.Team) + "</td><td class=\"ls-num\">" + esc(r.Level) +
        "</td>" + pcells +
        '<td class="ls-num ls-first"><strong>' + (nums ? num(r["Exam score"], 0) : "") + "</strong></td>" +
        '<td class="ls-num">' + (passed ? num(r["Chapter average"], 1) : "") + "</td>" +
        '<td class="ls-num"><strong>' + (passed ? num(r["Semester score"], 1) : "") + "</strong></td>" +
        // No Status column (Nghia, 13 Dec 17:22): a team that has not passed shows its status
        // in the Certificates column, where it has nothing else.
        "<td>" + link(r["Grading notes"], "Notes") + "</td><td>" + (passed ? certLinks(r.Certificates) : '<span class="ls-status">' + esc(r.Status) + "</span>") + "</td><td>" +
        link(r["Review letter"], "Letter") + "</td></tr>";
    });
    // "Last chapter passed" removed and short headers (Nghia, 13 Dec 17:18) so the link columns fit.
    el.innerHTML = table(["#", "Team", "Level", "P1", "P2", "P3", "P4", "P5", "P6", "Exam", "Chapter avg", "Semester",
      "Notes", "Certificates", "Letter"], rows, "s1-results");
  }

  function start() {
    var elP = document.getElementById("s1-prizes"), elC = document.getElementById("s1-cup"), elR = document.getElementById("s1-results");
    if (!elR) return;
    var wait = '<p class="ls-status">Loading…</p>';
    [elP, elC, elR].forEach(function (e) { if (e) e.innerHTML = wait; });
    gviz("Semester 1 Results").then(function (res) { drawResults(res, elR); })
      .catch(function () { elR.innerHTML = '<p class="ls-status">The results will appear here once they are published.</p>'; });
    gviz("Semester 1 Prizes").then(function (p) { if (elP) drawPrizes(p, elP); if (elC) drawCup(p, elC); })
      .catch(function () {
        if (elP) elP.innerHTML = '<p class="ls-status">The prizes will be posted here once they are final.</p>';
        if (elC) elC.innerHTML = '<p class="ls-status">The Snowflake Cup will be posted here once it is final.</p>';
      });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
