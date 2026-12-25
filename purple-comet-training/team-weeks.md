---
title: Purple Comet training — team weeks
permalink: /purple-comet-training/team-weeks
description: The team weeks of the Purple Comet training, 25 January – 28 March 2027
---

# Purple Comet training: the team weeks

From **week 3 (25 January) to week 11 (28 March)**, every week brings one new Middle School set and one new High School set, sat by **teams of 1 to 6**. Weeks 10 and 11 are the **dress rehearsals**, the closest match to the real contest. Teams are formed on the contest page: a team can keep its code from week to week, or change.

## Week by week

<div class="ls-wrap" markdown="0">
<table class="ls-table">
<thead><tr><th class="ls-num">Week</th><th>Dates (your own time zone)</th><th>What</th><th>Sit the set</th><th>After the week</th></tr></thead>
<tbody>
{% for w in site.data.pc_training.weeks %}{% if w.kind != "eval" %}<tr>
<td class="ls-num">{{ w.n }}</td><td>{{ w.when_en }}</td><td>{{ w.what_en }}</td>
<td>{% if w.page %}<a href="{{ w.page }}">Contest page</a>{% else %}—{% endif %}</td>
<td><a href="/purple-comet-training/solutions?paper=WEEK{{ w.n }}">Solutions</a> · <a href="/purple-comet-training/results">Results</a></td>
</tr>{% endif %}
{% endfor %}</tbody>
</table>
</div>

Each week runs from Monday 00:00 to Sunday 23:59 in your own time zone. Every team week uses the same [contest page](/purple-comet-training/team-contest), which opens the week's papers automatically; the solutions and the results appear on the Monday after the week, at 06:00 Vancouver time.

## Forming a team

* **Choose your teammates** using the [evaluation results](/purple-comet-training/evaluation), the [Hall of Fame](/purple-comet-training/results), the [compare page](/purple-comet-training/compare) (any students or teams side by side) and your first-semester results. Teams may mix students from different chapter-test teams, levels and countries.
* **1 to 6 members.** A team of one or two is fine.
* **Middle School or High School.** A Middle School team has only Middle School students. Any team with a High School student sits the High School paper. A Middle School student may sit both sets of a week, with two different teams.
* **Keep your team, or form a new one.** A team keeps its 5-letter code from one week to the next (also a team formed in the trial): each week one member opens a sitting for it under **My teams**, and the others join with the same code. Members can change, and a student may belong to several teams, sitting with them at different times but never in two sittings at once. You can also create a new team at any time. A result stays with the team that sat it.

## Sitting the week's set

The steps are on the main page ([how a sitting works](/purple-comet-training#how-a-sitting-works)). In short:

1. **Agree on a time** with your teammates, any time in the week.
2. Everyone **signs in** on the contest page. One of you chooses the paper and **creates the team**, then sends the **5-letter code** to the others, who **join** with it.
3. When everyone is in, any member presses **Start**. Nobody can join after Start.
4. In the **5-minute preview**, read the whole paper and agree who takes which section; each member chooses a section and may change it until the preview ends, when it locks. When everyone has pressed **Ready to start**, the working time begins at once.
5. Work for **60 minutes (Middle School) or 90 minutes (High School)**. Answers are saved as you type; the team's answer is the last one entered by anyone on the team. When every member has pressed **I'm finished**, the sitting ends at once.

**Each student sits each week's set once**, with the team of their choice: teams may change from week to week, but nobody sits the same paper twice. A Middle School student may sit both the Middle School and the High School set of a week (two different papers), with the same team or two different teams.

## After the week

On the Monday after the week, at 06:00 Vancouver time (13:00 UTC, 20:00 in Vietnam), the contest page shows the official answers, the full solutions and your team's report: the team's number of correct answers, and each member's section, problems attempted, problems correct and percentage correct. The week's results go on the [Hall of Fame](/purple-comet-training/results).

<details class="vn" markdown="1">
<summary>🇻🇳 Tiếng Việt (click to expand)</summary>

Từ **tuần 3 (25/1) đến tuần 11 (28/3)**, mỗi tuần có một đề Middle School mới và một đề High School mới, làm theo **đội từ 1 đến 6 em**. Tuần 10 và 11 là **tổng duyệt**, sát với cuộc thi thật nhất. Đội được lập trên trang thi; đội có thể giữ mã từ tuần này sang tuần khác, hoặc thay đổi. Mỗi tuần tính từ 0:00 thứ Hai đến 23:59 Chủ nhật theo giờ địa phương. Mọi tuần thi đội dùng chung một [trang thi](/purple-comet-training/team-contest), trang tự mở đề của tuần; lời giải và kết quả có vào thứ Hai tuần sau.

**Lập đội**

* **Chọn bạn cùng đội** dựa vào [kết quả vòng đánh giá](/purple-comet-training/evaluation), [Bảng vàng](/purple-comet-training/results), [trang so sánh](/purple-comet-training/compare) (đặt các em hoặc các đội cạnh nhau) và kết quả học kỳ 1. Đội có thể gồm các em từ nhiều đội thi chương, nhiều cấp độ và nhiều nước.
* **1 đến 6 em**; đội một hai người cũng được.
* **Giữ đội hoặc lập đội mới:** đội giữ nguyên mã 5 ký tự từ tuần này sang tuần khác (cả đội lập từ bài thi thử). Mỗi tuần, một em mở buổi thi cho đội trong mục **My teams**, các bạn vào bằng chính mã đó. Thành viên có thể thay đổi; một em có thể ở nhiều đội, làm với từng đội vào những lúc khác nhau nhưng không bao giờ ở hai buổi thi cùng lúc. Lập đội mới lúc nào cũng được.
* **Middle School hay High School:** đội Middle School chỉ gồm học sinh Middle School; đội có học sinh High School thì làm đề High School. Học sinh Middle School được làm cả hai đề của một tuần, với hai đội khác nhau.
* **Mỗi tuần một đội mới, nếu muốn:** không có gì giữ lại từ tuần trước; mỗi tuần các em tạo đội lại trên trang thi. Kết quả thuộc về đội đã làm bài.

**Làm đề của tuần** (các bước chi tiết ở [trang chính](/purple-comet-training#how-a-sitting-works)):

1. **Hẹn giờ** với các bạn, lúc nào trong tuần cũng được.
2. Mọi người **đăng nhập** trang thi. Một em chọn đề, **tạo đội** và gửi **mã đội 5 ký tự** cho các bạn để **vào đội**.
3. Khi đủ người, bất kỳ thành viên nào bấm **Start**. Sau khi bắt đầu thì không ai vào thêm được.
4. Trong **5 phút xem đề**, đọc toàn bộ đề và thống nhất ai làm phần nào; mỗi em chọn một phần và đổi được cho đến khi hết 5 phút, lúc đó phần được khoá lại. Khi mọi người đều bấm **Ready to start**, thời gian làm bài bắt đầu ngay.
5. Làm bài **60 phút (MS) hoặc 90 phút (HS)**. Đáp số được lưu ngay khi gõ; đáp án của đội là đáp số được nhập sau cùng, bất kể ai nhập. Khi mọi thành viên đều bấm **I'm finished**, buổi thi kết thúc ngay.

**Mỗi em làm mỗi đề của tuần một lần**, với đội em chọn: đội có thể thay đổi từ tuần này sang tuần khác, nhưng không ai làm cùng một đề hai lần. Học sinh Middle School được làm cả đề Middle School và đề High School của một tuần (hai đề khác nhau), với cùng một đội hoặc hai đội khác nhau.

**Sau mỗi tuần:** 6:00 sáng thứ Hai giờ Vancouver (20:00 giờ Việt Nam), trang thi hiện đáp án chính thức, lời giải đầy đủ và báo cáo của đội: số câu đúng của đội, và với từng thành viên là phần đã làm, số bài đã trả lời, số bài đúng và tỉ lệ đúng. Kết quả của tuần lên [Bảng vàng](/purple-comet-training/results).

</details>
