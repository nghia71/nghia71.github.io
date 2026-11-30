---
title: Purple Comet training — the weekly sets
permalink: /purple-comet-training/mocks
---

# Purple Comet training: the weekly sets

Eleven weeks, from 11 January to 28 March 2027, each with one new Middle School set (20 problems, 60 minutes) and one new High School set (30 problems, 90 minutes). How to form a team and sit a set is explained step by step on the [Purple Comet training](/purple-comet-training#how-to-take-part) page.

**During the week**, the contest page link appears in the table. **After the week** (on Monday), the table links to that week's solutions and results.

<div class="ls-wrap" markdown="0">
<table class="ls-table">
<thead><tr><th class="ls-num">Week</th><th>Dates</th><th>What</th><th>Sit the set</th><th>After the week</th></tr></thead>
<tbody>
{% for w in site.data.pc_training.weeks %}<tr>
<td class="ls-num">{{ w.n }}</td><td>{{ w.when_en }}</td><td>{{ w.what_en }}</td>
<td>{% if w.page %}<a href="{{ w.page }}">Contest page</a>{% else %}—{% endif %}</td>
<td>{% if w.solutions %}<a href="{{ w.solutions }}">Solutions</a>{% endif %}{% if w.results %}{% if w.solutions %} · {% endif %}<a href="{{ w.results }}">Results</a>{% endif %}{% unless w.solutions or w.results %}—{% endunless %}</td>
</tr>
{% endfor %}</tbody>
</table>
</div>

Before January, try the page with the [trial](/purple-comet-training/trial).

<details class="vn" markdown="1">
<summary>🇻🇳 Tiếng Việt (click to expand)</summary>

Mười một tuần, từ 11/1 đến 28/3/2027, mỗi tuần một đề Middle School mới (20 bài, 60 phút) và một đề High School mới (30 bài, 90 phút). Cách lập đội và làm đề được hướng dẫn từng bước ở trang [Luyện thi Purple Comet](/purple-comet-training#how-to-take-part). **Trong tuần**, đường dẫn tới trang thi hiện trong bảng trên. **Sau mỗi tuần** (thứ Hai), bảng có đường dẫn tới lời giải và kết quả của tuần đó. Trước tháng 1, các em có thể làm quen với trang thi bằng [bài thi thử](/purple-comet-training/trial).

</details>
