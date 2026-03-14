window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch01',
    number: 1,
    title: '实数',
    subtitle: '从有理数到实数的扩展',
    sections: [
        // ============================================================
        // Section 1: 平方根与立方根
        // ============================================================
        {
            id: 'sec-square-cube-root',
            title: '平方根与立方根',
            content: `
<h2>平方根与立方根</h2>

<p>在学习了有理数的四则运算和乘方之后，我们自然会问一个"反问题"：已知一个数的平方（或立方）结果，能否反过来找到原来的数？例如，已知 \\(x^2 = 9\\)，\\(x\\) 等于多少？这就是<strong>开方运算</strong>的起源。开方与乘方互为逆运算，就像加法与减法、乘法与除法的关系一样。</p>

<p>先从最简单的情况开始：哪个数的平方等于 4？我们知道 \\(2^2 = 4\\)，所以 \\(2\\) 是一个答案。但别忘了 \\((-2)^2 = 4\\) 也成立！因此 \\(4\\) 的平方根有两个：\\(2\\) 和 \\(-2\\)。这个"一正一负、绝对值相等"的规律对所有正数都成立。</p>

<div class="env-block definition">
    <div class="env-title">定义 1.1 — 平方根</div>
    <div class="env-body">
        <p>如果一个数 \\(x\\) 满足 \\(x^2 = a\\)，那么 \\(x\\) 叫做 \\(a\\) 的<strong>平方根</strong>（square root），也叫<strong>二次方根</strong>。</p>
        <p>正数 \\(a\\) 有两个平方根：\\(\\sqrt{a}\\) 和 \\(-\\sqrt{a}\\)，记作 \\(\\pm\\sqrt{a}\\)。</p>
        <p>\\(0\\) 的平方根是 \\(0\\)。</p>
        <p>负数没有平方根（因为任何数的平方都是非负数）。</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">定义 1.2 — 算术平方根</div>
    <div class="env-body">
        <p>正数 \\(a\\) 的<strong>非负的</strong>平方根叫做 \\(a\\) 的<strong>算术平方根</strong>，记作 \\(\\sqrt{a}\\)。</p>
        <p>\\(\\sqrt{a} \\geq 0\\)（算术平方根一定是非负数）。</p>
        <p>规定 \\(\\sqrt{0} = 0\\)。</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意</div>
    <div class="env-body">
        <p>\\(\\sqrt{a}\\) 表示算术平方根，是<strong>非负数</strong>。例如 \\(\\sqrt{9} = 3\\)，而不是 \\(\\pm 3\\)。</p>
        <p>"\\(9\\) 的平方根"是 \\(\\pm 3\\)（两个数），但"\\(\\sqrt{9}\\)"只等于 \\(3\\)（一个数）。区分"平方根"和"算术平方根"是初学者最常见的易错点。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 1.1 — 求平方根</div>
    <div class="env-body">
        <p>（1）\\(25\\) 的平方根：因为 \\((\\pm 5)^2 = 25\\)，所以 \\(25\\) 的平方根是 \\(\\pm 5\\)。</p>
        <p>（2）\\(\\frac{4}{9}\\) 的算术平方根：\\(\\sqrt{\\frac{4}{9}} = \\frac{2}{3}\\)。</p>
        <p>（3）\\(0.01\\) 的平方根：因为 \\((\\pm 0.1)^2 = 0.01\\)，所以平方根为 \\(\\pm 0.1\\)。</p>
        <p>（4）\\(-16\\) 没有平方根，因为任何数的平方都不会是负数。</p>
    </div>
</div>

<p>现在考虑立方的逆运算。因为 \\(2^3 = 8\\)，所以 \\(8\\) 的立方根是 \\(2\\)。与平方根不同，立方根的结果只有一个：正数的立方根是正数，负数的立方根是负数，\\(0\\) 的立方根是 \\(0\\)。</p>

<div class="env-block definition">
    <div class="env-title">定义 1.3 — 立方根</div>
    <div class="env-body">
        <p>如果一个数 \\(x\\) 满足 \\(x^3 = a\\)，那么 \\(x\\) 叫做 \\(a\\) 的<strong>立方根</strong>（cube root），记作 \\(\\sqrt[3]{a}\\)。</p>
        <p>每个实数都有且只有一个立方根：</p>
        <p>\\[\\sqrt[3]{8} = 2, \\quad \\sqrt[3]{-8} = -2, \\quad \\sqrt[3]{0} = 0\\]</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 为什么负数有立方根但没有平方根？</div>
    <div class="env-body">
        <p>平方运算总是"吃掉"符号：不论正负，平方后都变成正数，所以反过来不可能从正数的平方"找回"一个负数。但立方运算保留符号：正数的立方是正数，负数的立方是负数。因此，负数可以通过立方的逆运算被"还原"出来。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 1.2 — 求立方根</div>
    <div class="env-body">
        <p>（1）\\(\\sqrt[3]{27} = 3\\)，因为 \\(3^3 = 27\\)。</p>
        <p>（2）\\(\\sqrt[3]{-64} = -4\\)，因为 \\((-4)^3 = -64\\)。</p>
        <p>（3）\\(\\sqrt[3]{\\frac{1}{8}} = \\frac{1}{2}\\)，因为 \\(\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}\\)。</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">小结 — 平方根与立方根的对比</div>
    <div class="env-body">
        <p>平方根：正数有两个（\\(\\pm\\sqrt{a}\\)），\\(0\\) 有一个（\\(0\\)），负数没有。</p>
        <p>立方根：任何实数恰好有一个立方根。</p>
        <p>算术平方根 \\(\\sqrt{a}\\) 总是非负数；立方根 \\(\\sqrt[3]{a}\\) 的符号与 \\(a\\) 相同。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-square-root-geometry"></div>
`,
            visualizations: [
                {
                    id: 'viz-square-root-geometry',
                    title: '螺旋尺规作图 — 在数轴上构造 √n',
                    description: '观察如何利用直角三角形的斜边，从 √1 开始逐步构造 √2, √3, √4, ... 的螺旋。拖拽滑块控制构造的步数。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 60, originX: 280, originY: 260 });
                        var steps = { value: 5 };

                        VizEngine.createSlider(controls, '构造步数 n', 1, 12, 5, 1, function(v) {
                            steps.value = v;
                        });

                        var showNumberLine = { value: true };
                        VizEngine.createButton(controls, '显示/隐藏数轴', function() {
                            showNumberLine.value = !showNumberLine.value;
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ox = viz.originX;
                            var oy = viz.originY;
                            var s = viz.scale;
                            var n = steps.value;

                            // Draw number line if enabled
                            if (showNumberLine.value) {
                                ctx.strokeStyle = viz.colors.muted || '#555';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(20, oy);
                                ctx.lineTo(viz.width - 20, oy);
                                ctx.stroke();

                                // Arrow
                                ctx.fillStyle = viz.colors.muted || '#555';
                                ctx.beginPath();
                                ctx.moveTo(viz.width - 20, oy);
                                ctx.lineTo(viz.width - 28, oy - 4);
                                ctx.lineTo(viz.width - 28, oy + 4);
                                ctx.closePath();
                                ctx.fill();

                                // Tick marks
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillStyle = viz.colors.text;
                                for (var t = 0; t <= 4; t++) {
                                    var tx = ox + t * s;
                                    if (tx > viz.width - 30) break;
                                    ctx.beginPath();
                                    ctx.moveTo(tx, oy - 5);
                                    ctx.lineTo(tx, oy + 5);
                                    ctx.strokeStyle = viz.colors.text;
                                    ctx.lineWidth = 1;
                                    ctx.stroke();
                                    ctx.fillText(t, tx, oy + 18);
                                }
                            }

                            // Draw the spiral of square roots
                            // Start at origin, first segment along x-axis length 1
                            // Each triangle: one leg = 1, hypotenuse = sqrt(k) from previous
                            var cx = ox;  // current x (center of spiral)
                            var cy = oy;  // current y

                            // The spiral starts: point at origin, go right 1 unit
                            // Triangle 1: legs 1 and 1, hypotenuse sqrt(2)
                            // But the classic Theodorus spiral:
                            // Start at (0,0), go to (1,0).
                            // Build right triangle with legs sqrt(1)=1 and 1, hyp = sqrt(2)
                            // Then from hypotenuse, build next triangle with legs sqrt(2) and 1, hyp = sqrt(3)

                            var points = [];
                            points.push({ x: 0, y: 0 });  // center
                            points.push({ x: 1, y: 0 });  // first point

                            // angle starts at 0
                            var angle = 0;

                            for (var k = 1; k <= n; k++) {
                                var prevLen = Math.sqrt(k); // length of hypotenuse so far = sqrt(k)
                                // The new perpendicular leg has length 1
                                // Turn left 90 degrees from hypotenuse direction, go 1 unit
                                // The direction from center to current point
                                var dx = points[k].x - points[0].x;
                                var dy = points[k].y - points[0].y;
                                var ang = Math.atan2(dy, dx);
                                // Perpendicular direction (turn left = add pi/2)
                                var perpAng = ang + Math.PI / 2;
                                var newX = points[k].x + Math.cos(perpAng) * 1;
                                var newY = points[k].y + Math.sin(perpAng) * 1;
                                points.push({ x: newX, y: newY });
                            }

                            // Draw the triangles
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange,
                                          viz.colors.green, viz.colors.purple, viz.colors.red,
                                          viz.colors.blue, viz.colors.teal, viz.colors.orange,
                                          viz.colors.green, viz.colors.purple, viz.colors.red];

                            for (var k = 1; k <= n; k++) {
                                var p0 = points[0];  // center (origin)
                                var p1 = points[k];  // previous outer point
                                var p2 = points[k + 1]; // new outer point

                                var sx0 = ox + p0.x * s;
                                var sy0 = oy - p0.y * s;
                                var sx1 = ox + p1.x * s;
                                var sy1 = oy - p1.y * s;
                                var sx2 = ox + p2.x * s;
                                var sy2 = oy - p2.y * s;

                                var col = colors[(k - 1) % colors.length];

                                // Fill triangle
                                ctx.fillStyle = col + '22';
                                ctx.beginPath();
                                ctx.moveTo(sx0, sy0);
                                ctx.lineTo(sx1, sy1);
                                ctx.lineTo(sx2, sy2);
                                ctx.closePath();
                                ctx.fill();

                                // Draw triangle edges
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(sx0, sy0);
                                ctx.lineTo(sx1, sy1);
                                ctx.lineTo(sx2, sy2);
                                ctx.closePath();
                                ctx.stroke();

                                // Right angle mark at p1
                                var markSize = 6;
                                var d1x = (sx0 - sx1);
                                var d1y = (sy0 - sy1);
                                var len1 = Math.sqrt(d1x * d1x + d1y * d1y);
                                var d2x = (sx2 - sx1);
                                var d2y = (sy2 - sy1);
                                var len2 = Math.sqrt(d2x * d2x + d2y * d2y);
                                if (len1 > 0 && len2 > 0) {
                                    var u1x = d1x / len1 * markSize;
                                    var u1y = d1y / len1 * markSize;
                                    var u2x = d2x / len2 * markSize;
                                    var u2y = d2y / len2 * markSize;
                                    ctx.strokeStyle = col + '88';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.moveTo(sx1 + u1x, sy1 + u1y);
                                    ctx.lineTo(sx1 + u1x + u2x, sy1 + u1y + u2y);
                                    ctx.lineTo(sx1 + u2x, sy1 + u2y);
                                    ctx.stroke();
                                }

                                // Label the leg "1"
                                var midLegX = (sx1 + sx2) / 2;
                                var midLegY = (sy1 + sy2) / 2;
                                var perpX = -(sy2 - sy1);
                                var perpY = (sx2 - sx1);
                                var perpLen = Math.sqrt(perpX * perpX + perpY * perpY);
                                if (perpLen > 0) {
                                    perpX = perpX / perpLen * 12;
                                    perpY = perpY / perpLen * 12;
                                }
                                ctx.fillStyle = col;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('1', midLegX + perpX, midLegY + perpY);

                                // Label the hypotenuse sqrt(k+1)
                                var midHypX = (sx0 + sx2) / 2;
                                var midHypY = (sy0 + sy2) / 2;
                                var hperpX = -(sy2 - sy0);
                                var hperpY = (sx2 - sx0);
                                var hperpLen = Math.sqrt(hperpX * hperpX + hperpY * hperpY);
                                if (hperpLen > 0) {
                                    hperpX = hperpX / hperpLen * 14;
                                    hperpY = hperpY / hperpLen * 14;
                                }
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.fillText('√' + (k + 1), midHypX - hperpX, midHypY - hperpY);
                            }

                            // Draw origin point
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath();
                            ctx.arc(ox, oy, 4, 0, Math.PI * 2);
                            ctx.fill();

                            // Project sqrt(2) onto number line if showing it and n >= 1
                            if (showNumberLine.value && n >= 1) {
                                var sqrt2x = ox + Math.sqrt(2) * s;
                                ctx.strokeStyle = viz.colors.orange + '88';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath();
                                ctx.moveTo(sqrt2x, oy - 8);
                                ctx.lineTo(sqrt2x, oy + 8);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = 'bold 11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('√2≈1.414', sqrt2x, oy + 32);
                            }

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Theodorus 螺旋 — 逐步构造 √n', viz.width / 2, 20);

                            // Explanation
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('每个直角三角形：一条直角边=1，斜边=√(k+1)', 15, viz.height - 10);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '求下列各数的平方根：（1）\\(64\\)；（2）\\(\\frac{9}{16}\\)；（3）\\(0.49\\)。',
                    hint: '找一个数使得它的平方等于被开方数，注意平方根有正负两个。',
                    solution: '（1）因为 \\((\\pm 8)^2 = 64\\)，所以 \\(64\\) 的平方根是 \\(\\pm 8\\)。（2）因为 \\(\\left(\\pm\\frac{3}{4}\\right)^2 = \\frac{9}{16}\\)，所以平方根是 \\(\\pm\\frac{3}{4}\\)。（3）因为 \\((\\pm 0.7)^2 = 0.49\\)，所以平方根是 \\(\\pm 0.7\\)。'
                },
                {
                    question: '求下列各式的值：（1）\\(\\sqrt{36}\\)；（2）\\(-\\sqrt{49}\\)；（3）\\(\\sqrt[3]{-125}\\)。',
                    hint: '\\(\\sqrt{a}\\) 表示算术平方根（非负数），\\(-\\sqrt{a}\\) 表示负的那个平方根。',
                    solution: '（1）\\(\\sqrt{36} = 6\\)。（2）\\(-\\sqrt{49} = -7\\)。（3）因为 \\((-5)^3 = -125\\)，所以 \\(\\sqrt[3]{-125} = -5\\)。'
                },
                {
                    question: '判断正误并说明理由：（1）\\(\\sqrt{(-3)^2} = -3\\)；（2）\\(\\pm\\sqrt{16} = \\pm 4\\)；（3）\\(-4\\) 没有立方根。',
                    hint: '算术平方根的值一定非负。负数可以有立方根。',
                    solution: '（1）错误。\\(\\sqrt{(-3)^2} = \\sqrt{9} = 3\\)，算术平方根一定非负。（2）正确。\\(16\\) 的平方根是 \\(\\pm 4\\)。（3）错误。\\(\\sqrt[3]{-4}\\) 存在，任何实数都有立方根。'
                },
                {
                    question: '已知 \\(\\sqrt{x+1} = 3\\)，求 \\(x\\) 的值。',
                    hint: '两边平方，消去根号。',
                    solution: '两边平方得 \\(x + 1 = 9\\)，所以 \\(x = 8\\)。验证：\\(\\sqrt{8+1} = \\sqrt{9} = 3\\) ✓。'
                },
                {
                    question: '估算 \\(\\sqrt{50}\\) 的值在哪两个相邻整数之间，并精确到十分位。',
                    hint: '找两个相邻的完全平方数，使 \\(50\\) 夹在它们之间。',
                    solution: '因为 \\(7^2 = 49 < 50 < 64 = 8^2\\)，所以 \\(7 < \\sqrt{50} < 8\\)。进一步，\\(7.0^2 = 49.00\\)，\\(7.1^2 = 50.41\\)，所以 \\(\\sqrt{50} \\approx 7.1\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 无理数的发现
        // ============================================================
        {
            id: 'sec-irrational',
            title: '无理数的发现',
            content: `
<h2>无理数的发现</h2>

<p>在上一节中，我们学会了开方运算。\\(\\sqrt{4} = 2\\)，\\(\\sqrt{9} = 3\\)，这些结果都是整数。\\(\\sqrt{\\frac{1}{4}} = \\frac{1}{2}\\)，结果也是有理数。但 \\(\\sqrt{2}\\) 等于多少？它是有理数吗？</p>

<p>这个问题在两千五百年前就困扰过古希腊的毕达哥拉斯学派。他们相信"万物皆数"，即一切量都可以用整数之比（分数）来表示。但当他们考察正方形对角线的长度时，惊人的结论出现了。</p>

<div class="env-block example">
    <div class="env-title">例 1.3 — 正方形对角线的长度</div>
    <div class="env-body">
        <p>一个边长为 1 的正方形，其对角线长度 \\(d\\) 满足（由勾股定理）：</p>
        <p>\\[d^2 = 1^2 + 1^2 = 2\\]</p>
        <p>因此 \\(d = \\sqrt{2}\\)。这个数到底是多少？</p>
    </div>
</div>

<p>毕达哥拉斯学派的弟子希帕索斯（Hippasus）通过严格的逻辑推理证明了：\\(\\sqrt{2}\\) 不可能表示成任何两个整数的比。换言之，\\(\\sqrt{2}\\) 不是有理数。这个发现震动了整个学派，因为它打破了"万物皆数"的信仰。据传说，希帕索斯因此被抛入大海。</p>

<div class="env-block theorem">
    <div class="env-title">定理 1.1 — \\(\\sqrt{2}\\) 是无理数</div>
    <div class="env-body">
        <p><strong>证明</strong>（反证法）：假设 \\(\\sqrt{2}\\) 是有理数，则可以写成最简分数 \\(\\sqrt{2} = \\frac{p}{q}\\)，其中 \\(p, q\\) 为正整数且互素（没有公因数）。</p>
        <p>两边平方得 \\(2 = \\frac{p^2}{q^2}\\)，即 \\(p^2 = 2q^2\\)。</p>
        <p>这说明 \\(p^2\\) 是偶数，因此 \\(p\\) 也是偶数（奇数的平方一定是奇数）。设 \\(p = 2k\\)。</p>
        <p>代入得 \\(4k^2 = 2q^2\\)，即 \\(q^2 = 2k^2\\)。同理，\\(q\\) 也是偶数。</p>
        <p>但 \\(p, q\\) 都是偶数，与"\\(p, q\\) 互素"矛盾。因此假设不成立，\\(\\sqrt{2}\\) 不是有理数。\\(\\square\\)</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">定义 1.4 — 无理数</div>
    <div class="env-body">
        <p><strong>无理数</strong>（irrational number）是不能表示成两个整数之比的数。</p>
        <p>无理数的小数表示是<strong>无限不循环小数</strong>，即小数部分无限延伸且没有周期性重复的模式。</p>
    </div>
</div>

<p>有理数与无理数在小数表示上有本质的区别。有理数的小数要么是有限小数（如 \\(0.75\\)），要么是无限循环小数（如 \\(\\frac{1}{3} = 0.333\\ldots\\)）。无理数则是无限不循环小数，数字的排列永远不会出现周期性的重复。</p>

<div class="env-block example">
    <div class="env-title">例 1.4 — 常见的无理数</div>
    <div class="env-body">
        <p>（1）\\(\\sqrt{2} = 1.41421356\\ldots\\)（无限不循环）</p>
        <p>（2）\\(\\sqrt{3} = 1.73205080\\ldots\\)（无限不循环）</p>
        <p>（3）\\(\\pi = 3.14159265\\ldots\\)（圆周率，无限不循环）</p>
        <p>（4）\\(0.1010010001\\ldots\\)（每两个 1 之间的 0 的个数依次增加，人为构造的无理数）</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意</div>
    <div class="env-body">
        <p>并非所有带根号的数都是无理数。例如 \\(\\sqrt{4} = 2\\) 是有理数。判断的关键是：被开方数是否是完全平方数。</p>
        <p>\\(\\pi \\neq \\frac{22}{7}\\)。\\(\\frac{22}{7}\\) 只是 \\(\\pi\\) 的一个近似值，它是有理数，而 \\(\\pi\\) 是无理数。</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 无理数"有多少"？</div>
    <div class="env-body">
        <p>虽然有理数已经"密密麻麻"地布满了数轴（任意两个有理数之间还有无穷多个有理数），但无理数其实比有理数还要"多得多"。如果把数轴想象成一根线，有理数只是线上零星的"打孔点"，而无理数才填满了整根线的"实质"。这正是"实数"（real numbers）这个名字的由来：它们让数轴变得"实心"、没有缝隙。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-sqrt2-geometry"></div>
`,
            visualizations: [
                {
                    id: 'viz-sqrt2-geometry',
                    title: '√2 的几何构造 — 单位正方形的对角线',
                    description: '展示边长为 1 的正方形，其对角线长度恰好等于 √2。拖拽滑块把 √2 投影到数轴上。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 100, originX: 80, originY: 300 });
                        var animPhase = { value: 0 };

                        VizEngine.createSlider(controls, '动画阶段', 0, 3, 0, 1, function(v) {
                            animPhase.value = v;
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ox = viz.originX;
                            var oy = viz.originY;
                            var s = viz.scale;
                            var phase = animPhase.value;

                            // Draw number line
                            ctx.strokeStyle = viz.colors.muted || '#555';
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(20, oy);
                            ctx.lineTo(viz.width - 20, oy);
                            ctx.stroke();

                            // Arrow
                            ctx.fillStyle = viz.colors.muted || '#555';
                            ctx.beginPath();
                            ctx.moveTo(viz.width - 20, oy);
                            ctx.lineTo(viz.width - 28, oy - 4);
                            ctx.lineTo(viz.width - 28, oy + 4);
                            ctx.closePath();
                            ctx.fill();

                            // Tick marks 0, 1, 2
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillStyle = viz.colors.text;
                            for (var i = 0; i <= 4; i++) {
                                var tx = ox + i * s;
                                if (tx > viz.width - 30) break;
                                ctx.beginPath();
                                ctx.moveTo(tx, oy - 6);
                                ctx.lineTo(tx, oy + 6);
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                                ctx.fillText(i, tx, oy + 22);
                            }

                            // Phase 0: just the number line
                            if (phase >= 1) {
                                // Phase 1: draw unit square on the number line
                                var sqX = ox;       // bottom-left at (0, 0)
                                var sqY = oy;
                                var sqSize = s;     // 1 unit = s pixels

                                // Fill square
                                ctx.fillStyle = viz.colors.blue + '22';
                                ctx.fillRect(sqX, sqY - sqSize, sqSize, sqSize);

                                // Outline square
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(sqX, sqY - sqSize, sqSize, sqSize);

                                // Label sides "1"
                                ctx.fillStyle = viz.colors.blue;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('1', sqX + sqSize / 2, sqY - sqSize - 8);
                                ctx.save();
                                ctx.translate(sqX - 10, sqY - sqSize / 2);
                                ctx.rotate(-Math.PI / 2);
                                ctx.fillText('1', 0, 0);
                                ctx.restore();
                            }

                            if (phase >= 2) {
                                // Phase 2: draw diagonal
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                ctx.moveTo(ox, oy);
                                ctx.lineTo(ox + s, oy - s);
                                ctx.stroke();

                                // Label diagonal "√2"
                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = 'bold 15px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                var diagMidX = ox + s / 2 + 12;
                                var diagMidY = oy - s / 2 + 5;
                                ctx.fillText('√2', diagMidX, diagMidY);

                                // Pythagorean label
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('勾股定理: 1² + 1² = (√2)²', ox + s + 30, oy - s + 10);
                            }

                            if (phase >= 3) {
                                // Phase 3: arc from diagonal down to number line
                                var radius = Math.sqrt(2) * s;
                                ctx.strokeStyle = viz.colors.orange + '88';
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([5, 4]);
                                ctx.beginPath();
                                // Arc from top-right corner of square down to number line
                                // Center at origin (ox, oy), radius = sqrt(2)*s
                                // From angle -PI/4 (diagonal direction) to angle 0 (positive x)
                                ctx.arc(ox, oy, radius, -Math.PI / 4, 0);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Mark sqrt(2) on number line
                                var sqrt2px = ox + Math.sqrt(2) * s;
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.arc(sqrt2px, oy, 6, 0, Math.PI * 2);
                                ctx.fill();

                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('√2 ≈ 1.414', sqrt2px, oy + 38);

                                // Arrow annotation
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('以原点为圆心，对角线为半径画弧', viz.width / 2 + 40, oy - s - 30);
                                ctx.fillText('交数轴于 √2 的位置', viz.width / 2 + 40, oy - s - 12);
                            }

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('尺规作图：在数轴上构造 √2', viz.width / 2, 20);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '判断下列各数是有理数还是无理数：（1）\\(\\sqrt{5}\\)；（2）\\(\\sqrt{16}\\)；（3）\\(0.\\overline{3}\\)；（4）\\(\\pi - 3\\)。',
                    hint: '有理数可以表示为两个整数之比（或有限小数、无限循环小数），无理数不能。',
                    solution: '（1）\\(\\sqrt{5}\\) 是无理数（5 不是完全平方数）。（2）\\(\\sqrt{16} = 4\\)，是有理数。（3）\\(0.\\overline{3} = \\frac{1}{3}\\)，是有理数（无限循环小数）。（4）\\(\\pi - 3 = 0.14159\\ldots\\) 是无理数（\\(\\pi\\) 是无理数，减去有理数仍是无理数）。'
                },
                {
                    question: '用反证法说明 \\(\\sqrt{3}\\) 是无理数。（提示：模仿 \\(\\sqrt{2}\\) 的证明思路）',
                    hint: '假设 \\(\\sqrt{3} = \\frac{p}{q}\\) 是最简分数，两边平方后分析 \\(p\\) 和 \\(q\\) 是否都是 3 的倍数。',
                    solution: '假设 \\(\\sqrt{3} = \\frac{p}{q}\\)（最简分数）。两边平方得 \\(p^2 = 3q^2\\)。所以 \\(3 \\mid p^2\\)，从而 \\(3 \\mid p\\)。设 \\(p = 3k\\)，代入得 \\(9k^2 = 3q^2\\)，即 \\(q^2 = 3k^2\\)，故 \\(3 \\mid q\\)。\\(p, q\\) 都是 3 的倍数，与互素矛盾。因此 \\(\\sqrt{3}\\) 是无理数。'
                },
                {
                    question: '在 \\(1\\) 和 \\(2\\) 之间，写出两个不同的无理数。',
                    hint: '考虑 \\(\\sqrt{n}\\)，使得 \\(1 < \\sqrt{n} < 2\\)，即 \\(1 < n < 4\\)。',
                    solution: '\\(\\sqrt{2} \\approx 1.414\\) 和 \\(\\sqrt{3} \\approx 1.732\\) 都在 1 和 2 之间，且都是无理数。'
                },
                {
                    question: '\\(\\pi\\) 的小数展开为 \\(3.14159265\\ldots\\) 为什么我们知道它不是无限循环小数？',
                    hint: '如果一个数是无限循环小数，那么它可以表示成分数。',
                    solution: '如果 \\(\\pi\\) 是无限循环小数，就可以表示成两个整数之比，即 \\(\\pi\\) 是有理数。但数学家已经严格证明了 \\(\\pi\\) 是无理数（1761 年 Lambert 证明），因此它的小数表示一定是无限不循环的。'
                }
            ]
        },

        // ============================================================
        // Section 3: 实数的分类与运算
        // ============================================================
        {
            id: 'sec-real-classification',
            title: '实数的分类与运算',
            content: `
<h2>实数的分类与运算</h2>

<p>有了有理数和无理数两大家族，我们可以为"数"建立一个完整的分类体系。有理数和无理数合在一起，统称为<strong>实数</strong>（real numbers）。从自然数到整数，从整数到有理数，再从有理数到实数，每一次扩展都是为了解决前一个数集中"不够用"的问题。</p>

<div class="env-block definition">
    <div class="env-title">定义 1.5 — 实数</div>
    <div class="env-body">
        <p><strong>实数</strong>是有理数和无理数的总称。实数集通常用字母 \\(\\mathbb{R}\\) 表示。</p>
        <p>\\[\\mathbb{R} = \\text{有理数} \\cup \\text{无理数}\\]</p>
    </div>
</div>

<p>实数可以从不同的角度进行分类。从"是否可以表示为分数"的角度，分为有理数和无理数。从"正负性"的角度，分为正实数、零和负实数。下面的分类树展示了完整的层次结构。</p>

<div class="env-block theorem">
    <div class="env-title">性质 1.1 — 实数与数轴的一一对应</div>
    <div class="env-body">
        <p>实数与数轴上的点是<strong>一一对应</strong>的关系：</p>
        <p>（1）每个实数都对应数轴上唯一的一个点；</p>
        <p>（2）数轴上的每一个点都对应唯一的一个实数。</p>
        <p>在有理数阶段，数轴上还存在"空隙"（对应无理数的点没有数来表示）。实数的引入填满了这些空隙，使得数轴变成了一条<strong>连续的</strong>直线。</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 为什么叫"实"数？</div>
    <div class="env-body">
        <p>"实数"之所以叫"实"，是因为它们对应数轴上"实实在在"的点，没有任何遗漏。有理数虽然稠密（任意两个有理数之间还有有理数），但仍有"缝隙"（无理数对应的位置）。实数把这些缝隙全部填上，让数轴成为不间断的连续体。后来人们还引入了"虚数"（imaginary numbers），那是另一个故事了。</p>
    </div>
</div>

<p>既然实数是有理数的扩展，我们自然希望有理数的运算法则在实数范围内仍然成立。好消息是：加法交换律、结合律、乘法交换律、结合律、分配律等基本法则对所有实数都成立。</p>

<div class="env-block theorem">
    <div class="env-title">性质 1.2 — 实数的运算律</div>
    <div class="env-body">
        <p>对任意实数 \\(a, b, c\\)，以下法则成立：</p>
        <p>加法交换律：\\(a + b = b + a\\)</p>
        <p>加法结合律：\\((a + b) + c = a + (b + c)\\)</p>
        <p>乘法交换律：\\(a \\cdot b = b \\cdot a\\)</p>
        <p>乘法结合律：\\((a \\cdot b) \\cdot c = a \\cdot (b \\cdot c)\\)</p>
        <p>分配律：\\(a \\cdot (b + c) = a \\cdot b + a \\cdot c\\)</p>
    </div>
</div>

<p>在实数范围内，相反数、绝对值、倒数等概念同样适用。每个实数都有相反数，每个非零实数都有倒数，绝对值的定义和性质不变。</p>

<div class="env-block example">
    <div class="env-title">例 1.5 — 实数的运算</div>
    <div class="env-body">
        <p>（1）\\(\\sqrt{2} + \\sqrt{2} = 2\\sqrt{2}\\)（同类根式可以合并）</p>
        <p>（2）\\(\\sqrt{3} \\times \\sqrt{3} = 3\\)（\\(\\sqrt{a} \\times \\sqrt{a} = a\\)）</p>
        <p>（3）\\(\\sqrt{2} \\times \\sqrt{8} = \\sqrt{2 \\times 8} = \\sqrt{16} = 4\\)</p>
        <p>（4）\\((\\sqrt{5} + 1)(\\sqrt{5} - 1) = (\\sqrt{5})^2 - 1^2 = 5 - 1 = 4\\)（平方差公式）</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">补充 — 实数的大小比较</div>
    <div class="env-body">
        <p>比较含根号的实数大小，常用方法有：（1）分别求近似值进行比较；（2）利用平方（或立方）比较，即若 \\(a > 0, b > 0\\) 且 \\(a^2 > b^2\\)，则 \\(a > b\\)。</p>
        <p>例如比较 \\(\\sqrt{7}\\) 和 \\(2.6\\)：\\((\\sqrt{7})^2 = 7\\)，\\(2.6^2 = 6.76\\)，因为 \\(7 > 6.76\\)，所以 \\(\\sqrt{7} > 2.6\\)。</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意</div>
    <div class="env-body">
        <p>不同类的根式不能直接合并。例如 \\(\\sqrt{2} + \\sqrt{3}\\) 不能化简为 \\(\\sqrt{5}\\)。可以验证：\\((\\sqrt{5})^2 = 5\\)，而 \\((\\sqrt{2} + \\sqrt{3})^2 = 2 + 2\\sqrt{6} + 3 = 5 + 2\\sqrt{6} \\neq 5\\)。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-real-classification"></div>
`,
            visualizations: [
                {
                    id: 'viz-real-classification',
                    title: '实数的分类树',
                    description: '点击各个节点展开或收起分类层次，查看实数家族的完整结构。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var expanded = { rational: true, irrational: true, integer: true, fraction: false, positive: false, negative: false };

                        VizEngine.createButton(controls, '全部展开', function() {
                            expanded.rational = true;
                            expanded.irrational = true;
                            expanded.integer = true;
                            expanded.fraction = true;
                            expanded.positive = true;
                            expanded.negative = true;
                        });
                        VizEngine.createButton(controls, '全部收起', function() {
                            expanded.rational = false;
                            expanded.irrational = false;
                            expanded.integer = false;
                            expanded.fraction = false;
                            expanded.positive = false;
                            expanded.negative = false;
                        });

                        // Track click regions
                        var clickRegions = [];

                        // Handle clicks
                        viz.ctx.canvas.addEventListener('click', function(e) {
                            var rect = viz.ctx.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left;
                            var my = e.clientY - rect.top;
                            for (var i = 0; i < clickRegions.length; i++) {
                                var r = clickRegions[i];
                                if (mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h) {
                                    expanded[r.key] = !expanded[r.key];
                                    break;
                                }
                            }
                        });

                        function drawNode(ctx, x, y, text, color, key, hasChildren) {
                            var w = ctx.measureText(text).width + 28;
                            var h = 28;
                            var rx = x - w / 2;
                            var ry = y - h / 2;

                            // Background
                            ctx.fillStyle = color + '33';
                            ctx.strokeStyle = color;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.roundRect(rx, ry, w, h, 6);
                            ctx.fill();
                            ctx.stroke();

                            // Text
                            ctx.fillStyle = color;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText(text, x, y);

                            // Expand indicator
                            if (hasChildren && key) {
                                var indicator = expanded[key] ? '−' : '+';
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.fillText(indicator, rx + w - 10, y);
                                clickRegions.push({ x: rx, y: ry, w: w, h: h, key: key });
                            }

                            return { x: x, y: y + h / 2, w: w, h: h };
                        }

                        function drawEdge(ctx, x1, y1, x2, y2, color) {
                            ctx.strokeStyle = color + '66';
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(x1, y1);
                            ctx.lineTo(x1, (y1 + y2) / 2);
                            ctx.lineTo(x2, (y1 + y2) / 2);
                            ctx.lineTo(x2, y2);
                            ctx.stroke();
                        }

                        function drawLeaf(ctx, x, y, text, examples, color) {
                            ctx.fillStyle = color + '22';
                            ctx.strokeStyle = color + '88';
                            ctx.lineWidth = 1;
                            var w = ctx.measureText(text).width + 20;
                            ctx.beginPath();
                            ctx.roundRect(x - w / 2, y - 11, w, 22, 4);
                            ctx.fill();
                            ctx.stroke();

                            ctx.fillStyle = color;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText(text, x, y);

                            if (examples) {
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillText(examples, x, y + 18);
                            }

                            return { x: x, y: y + 11 };
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width;
                            clickRegions = [];

                            ctx.textBaseline = 'middle';

                            // Level 0: 实数
                            var rootNode = drawNode(ctx, W / 2, 28, '实数 ℝ', viz.colors.white, null, false);

                            // Level 1: 有理数 and 无理数
                            var ratX = W * 0.35;
                            var irrX = W * 0.72;
                            var level1Y = 75;

                            drawEdge(ctx, W / 2, rootNode.y, ratX, level1Y - 14, viz.colors.blue);
                            drawEdge(ctx, W / 2, rootNode.y, irrX, level1Y - 14, viz.colors.orange);

                            var ratNode = drawNode(ctx, ratX, level1Y, '有理数 ℚ', viz.colors.blue, 'rational', true);
                            var irrNode = drawNode(ctx, irrX, level1Y, '无理数', viz.colors.orange, 'irrational', true);

                            var curY = level1Y;

                            // Rational subtree
                            if (expanded.rational) {
                                var intX = W * 0.2;
                                var fracX = W * 0.48;
                                var level2Y = curY + 52;

                                drawEdge(ctx, ratX, ratNode.y, intX, level2Y - 14, viz.colors.blue);
                                drawEdge(ctx, ratX, ratNode.y, fracX, level2Y - 14, viz.colors.teal);

                                var intNode = drawNode(ctx, intX, level2Y, '整数 ℤ', viz.colors.blue, 'integer', true);
                                var fracNode = drawNode(ctx, fracX, level2Y, '分数', viz.colors.teal, 'fraction', true);

                                // Integer subtree
                                if (expanded.integer) {
                                    var level3Y = level2Y + 50;
                                    var posIntX = intX - 55;
                                    var zeroX = intX;
                                    var negIntX = intX + 55;

                                    drawEdge(ctx, intX, intNode.y, posIntX, level3Y - 11, viz.colors.green);
                                    drawEdge(ctx, intX, intNode.y, zeroX, level3Y - 11, viz.colors.white);
                                    drawEdge(ctx, intX, intNode.y, negIntX, level3Y - 11, viz.colors.purple);

                                    drawLeaf(ctx, posIntX, level3Y, '正整数', '1, 2, 3, ...', viz.colors.green);
                                    drawLeaf(ctx, zeroX, level3Y, '0', '', viz.colors.white);
                                    drawLeaf(ctx, negIntX, level3Y, '负整数', '-1, -2, ...', viz.colors.purple);
                                }

                                // Fraction subtree
                                if (expanded.fraction) {
                                    var level3Y2 = level2Y + 50;
                                    var posFracX = fracX - 40;
                                    var negFracX = fracX + 40;

                                    drawEdge(ctx, fracX, fracNode.y, posFracX, level3Y2 - 11, viz.colors.green);
                                    drawEdge(ctx, fracX, fracNode.y, negFracX, level3Y2 - 11, viz.colors.purple);

                                    drawLeaf(ctx, posFracX, level3Y2, '正分数', '½, 0.3', viz.colors.green);
                                    drawLeaf(ctx, negFracX, level3Y2, '负分数', '-¾, -0.1', viz.colors.purple);
                                }
                            }

                            // Irrational subtree
                            if (expanded.irrational) {
                                var irrLevel2Y = (expanded.rational ? curY + 52 : curY + 52);
                                var posIrrX = irrX - 40;
                                var negIrrX = irrX + 40;

                                drawEdge(ctx, irrX, irrNode.y, posIrrX, irrLevel2Y - 11, viz.colors.green);
                                drawEdge(ctx, irrX, irrNode.y, negIrrX, irrLevel2Y - 11, viz.colors.purple);

                                drawLeaf(ctx, posIrrX, irrLevel2Y, '正无理数', '√2, π', viz.colors.green);
                                drawLeaf(ctx, negIrrX, irrLevel2Y, '负无理数', '-√3, -π', viz.colors.purple);
                            }

                            // Side note: classification by sign
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('按定义分类：有理数 ∪ 无理数', 10, viz.height - 38);
                            ctx.fillText('按符号分类：正实数 ∪ {0} ∪ 负实数', 10, viz.height - 20);

                            ctx.textBaseline = 'middle';
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '把下列各数填入相应的集合中：\\(\\sqrt{9}, \\; -3, \\; 0.5, \\; \\pi, \\; 0, \\; -\\sqrt{2}, \\; \\frac{22}{7}, \\; \\sqrt{5}\\)。<br>有理数集合：{&emsp;&emsp;}；无理数集合：{&emsp;&emsp;}。',
                    hint: '先化简能化简的（如 \\(\\sqrt{9} = 3\\)），再判断是否能表示为分数。',
                    solution: '有理数：\\(\\{\\sqrt{9}(=3), \\; -3, \\; 0.5, \\; 0, \\; \\frac{22}{7}\\}\\)。无理数：\\(\\{\\pi, \\; -\\sqrt{2}, \\; \\sqrt{5}\\}\\)。注意 \\(\\frac{22}{7}\\) 是有理数，虽然它近似于 \\(\\pi\\)。'
                },
                {
                    question: '比较大小：\\(\\sqrt{7}\\) 和 \\(2.65\\)。',
                    hint: '将两者都平方后比较。',
                    solution: '\\((\\sqrt{7})^2 = 7\\)，\\(2.65^2 = 7.0225\\)。因为 \\(7 < 7.0225\\)，所以 \\(\\sqrt{7} < 2.65\\)。'
                },
                {
                    question: '计算：（1）\\(\\sqrt{12} \\times \\sqrt{3}\\)；（2）\\((\\sqrt{3} + \\sqrt{2})(\\sqrt{3} - \\sqrt{2})\\)。',
                    hint: '利用 \\(\\sqrt{a} \\times \\sqrt{b} = \\sqrt{ab}\\) 和平方差公式。',
                    solution: '（1）\\(\\sqrt{12} \\times \\sqrt{3} = \\sqrt{36} = 6\\)。（2）利用平方差公式 \\((a+b)(a-b) = a^2 - b^2\\)：\\((\\sqrt{3})^2 - (\\sqrt{2})^2 = 3 - 2 = 1\\)。'
                },
                {
                    question: '实数与数轴上的点是什么关系？为什么在有理数阶段数轴上还有"空隙"？',
                    hint: '思考无理数（如 \\(\\sqrt{2}\\)）在数轴上的位置。',
                    solution: '实数与数轴上的点一一对应。在有理数阶段，数轴上对应无理数的点（如 \\(\\sqrt{2} \\approx 1.414\\ldots\\) 对应的点）没有有理数来表示，形成了"空隙"。引入无理数后，这些空隙被填满，数轴成为连续的直线。'
                },
                {
                    question: '已知 \\(a = 2 + \\sqrt{3}\\)，求 \\(a + \\frac{1}{a}\\) 的值。',
                    hint: '先对 \\(\\frac{1}{a}\\) 进行有理化，即分子分母同乘 \\(2 - \\sqrt{3}\\)。',
                    solution: '\\(\\frac{1}{a} = \\frac{1}{2+\\sqrt{3}} = \\frac{2-\\sqrt{3}}{(2+\\sqrt{3})(2-\\sqrt{3})} = \\frac{2-\\sqrt{3}}{4-3} = 2 - \\sqrt{3}\\)。所以 \\(a + \\frac{1}{a} = (2+\\sqrt{3}) + (2-\\sqrt{3}) = 4\\)。'
                }
            ]
        }
    ]
});
