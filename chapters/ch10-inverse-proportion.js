// === Chapter 10: 反比例函数 (Inverse Proportion Functions) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch10',
    number: 10,
    title: '反比例函数',
    subtitle: '反比例关系与双曲线',
    sections: [
        // ============================================================
        // Section 1: 反比例函数的概念
        // ============================================================
        {
            id: 'sec-concept',
            title: '反比例函数的概念',
            content: `
<h2>反比例函数的概念</h2>

<h3>从实际问题出发</h3>

<p>假设你要骑车去一个 30 km 外的目的地。如果你骑得快一些，花的时间就少一些；骑得慢一些，花的时间就多一些。设骑车速度为 \\(v\\) km/h，所需时间为 \\(t\\) h，那么速度和时间满足关系</p>
\\[v \\cdot t = 30\\]
<p>即 \\(t = \\dfrac{30}{v}\\)。这里的核心特征是：<strong>两个量的乘积是一个固定的常数</strong>。速度翻倍，时间就减半；速度变为原来的三分之一，时间就变为原来的三倍。一个量变大，另一个量就成比例地变小，这种关系叫做"反比例"。</p>

<p>类似的例子在生活中随处可见。面积固定为 24 cm\\(^2\\) 的长方形，长和宽满足 \\(l \\cdot w = 24\\)；总量为 600 mL 的液体平均分装到 \\(n\\) 个瓶子中，每瓶容量 \\(q = \\dfrac{600}{n}\\)。这些都是同一类数学模型。</p>

<div class="env-block definition"><div class="env-title">定义 10.1 反比例函数</div><div class="env-body">
<p>一般地，形如</p>
\\[y = \\frac{k}{x} \\quad (k \\neq 0)\\]
<p>的函数叫做<strong>反比例函数</strong>，其中 \\(k\\) 叫做<strong>比例系数</strong>。</p>
<p>等价形式：\\(xy = k\\)，即自变量 \\(x\\) 和因变量 \\(y\\) 的乘积恒为常数 \\(k\\)。</p>
<p>自变量的取值范围：\\(x \\neq 0\\)（分母不能为零）。</p>
</div></div>

<p>反比例函数还可以写成 \\(y = kx^{-1}\\) 的形式。从指数的角度看，正比例函数 \\(y = kx^1\\) 中 \\(x\\) 的指数是 \\(1\\)，反比例函数 \\(y = kx^{-1}\\) 中 \\(x\\) 的指数是 \\(-1\\)。名称中的"反"字，正是因为指数从正变为负，对应着"一个增大、另一个减小"的变化方向。</p>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>正比例函数 \\(y = kx\\)："\\(x\\) 扩大几倍，\\(y\\) 就扩大几倍"，两个量同方向变化。</p>
<p>反比例函数 \\(y = \\dfrac{k}{x}\\)："\\(x\\) 扩大几倍，\\(y\\) 就缩小几倍"，两个量反方向变化。</p>
<p>记忆口诀：正比例"同增同减"，反比例"此消彼长"。</p>
</div></div>

<h3>判断一个函数是否为反比例函数</h3>

<p>判断的关键在于：能否将函数化成 \\(y = \\dfrac{k}{x}\\)（\\(k \\neq 0\\)）的标准形式。常见的变形包括 \\(xy = k\\)、\\(y = kx^{-1}\\) 等，它们都是反比例函数。但如果分母中 \\(x\\) 出现了平方、加了常数，或者式子中有额外的项，就不是反比例函数了。</p>

<div class="env-block example"><div class="env-title">例 1 识别反比例函数</div><div class="env-body">
<p>判断下列函数哪些是反比例函数，若是则指出 \\(k\\) 的值：</p>
<p>(1) \\(y = \\dfrac{5}{x}\\) &mdash; 是，\\(k = 5\\)。</p>
<p>(2) \\(y = \\dfrac{x}{5}\\) &mdash; 不是。这是正比例函数 \\(y = \\dfrac{1}{5}x\\)。</p>
<p>(3) \\(xy = -7\\) &mdash; 是。化为 \\(y = \\dfrac{-7}{x}\\)，\\(k = -7\\)。</p>
<p>(4) \\(y = \\dfrac{3}{x} + 2\\) &mdash; 不是。多了常数项 \\(+2\\)，不能化成标准形式。</p>
<p>(5) \\(y = 4x^{-1}\\) &mdash; 是。即 \\(y = \\dfrac{4}{x}\\)，\\(k = 4\\)。</p>
<p>(6) \\(y = \\dfrac{1}{x^2}\\) &mdash; 不是。分母是 \\(x^2\\) 而非 \\(x\\)。</p>
</div></div>

<div class="env-block warning"><div class="env-title">常见错误</div><div class="env-body">
<p>\\(y = \\dfrac{k}{x^2}\\) 不是反比例函数！反比例函数要求分母恰好是 \\(x\\) 的一次方。</p>
<p>\\(y = \\dfrac{k}{x+1}\\) 也不是反比例函数！分母必须是 \\(x\\) 本身，不能有额外的加减项。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">确定反比例函数的解析式</div><div class="env-body">
<p>反比例函数 \(y = \dfrac{k}{x}\) 中只有一个待定系数 \(k\)，因此<strong>只需知道一组对应值</strong> \((x_0, y_0)\) 即可确定解析式：</p>
\[k = x_0 \cdot y_0\]
<p>这就是"一点定曲线"的原理。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 2 由条件确定反比例函数</div><div class="env-body">
<p>已知 \\(y\\) 是 \\(x\\) 的反比例函数，且当 \\(x = 4\\) 时 \\(y = -3\\)。</p>
<p>(1) 求函数解析式。</p>
<p>(2) 当 \\(x = -6\\) 时，求 \\(y\\) 的值。</p>
<p><strong>解</strong>：(1) 设 \\(y = \\dfrac{k}{x}\\)，代入 \\(x = 4, y = -3\\)：\\(k = 4 \\times (-3) = -12\\)。所以 \\(y = \\dfrac{-12}{x}\\)。</p>
<p>(2) \\(y = \\dfrac{-12}{-6} = 2\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 3 含参数的反比例函数</div><div class="env-body">
<p>若函数 \\(y = (m - 3)x^{m^2 - 10}\\) 是反比例函数，求 \\(m\\) 的值。</p>
<p><strong>解</strong>：反比例函数中，\\(x\\) 的指数必须为 \\(-1\\)，且系数不为零。</p>
<p>由 \\(m^2 - 10 = -1\\) 得 \\(m^2 = 9\\)，即 \\(m = 3\\) 或 \\(m = -3\\)。</p>
<p>又要求系数 \\(m - 3 \\neq 0\\)，所以 \\(m \\neq 3\\)。</p>
<p>因此 \\(m = -3\\)，此时函数为 \\(y = \\dfrac{-6}{x}\\)。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-concept-explore"></div>
`,
            visualizations: [
                {
                    id: 'viz-concept-explore',
                    title: '反比例关系探索：速度与时间',
                    description: '拖动滑块改变路程 s，观察速度-时间的反比例关系。点击图上的点查看具体数值。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30 });
                        var ctx = viz.ctx;
                        var s = 30;

                        VizEngine.createSlider(controls, '路程 s (km)', 5, 60, 30, 5, function(v) { s = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Axis labels
                            viz.screenText('v (km/h)', viz.width - 50, viz.toScreen(0, 0)[1] - 10, viz.colors.muted, 11);
                            viz.screenText('t (h)', viz.toScreen(0, 0)[0] + 15, 15, viz.colors.muted, 11);

                            // Draw hyperbola t = s/v (positive branch only, since v > 0 and t > 0)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var px = 0; px < viz.width; px++) {
                                var v = viz.toMath(px, 0)[0];
                                if (v <= 0.1) continue;
                                var t = s / v;
                                var sy = viz.toScreen(0, t)[1];
                                if (sy < -50 || sy > viz.height + 50) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, sy); started = true; }
                                else ctx.lineTo(px, sy);
                            }
                            ctx.stroke();

                            // Mark several example points
                            var examples = [2, 3, 5, 6, 10];
                            for (var i = 0; i < examples.length; i++) {
                                var v0 = examples[i];
                                var t0 = s / v0;
                                if (t0 > 0 && t0 < 20 && v0 < 15) {
                                    viz.drawPoint(v0, t0, viz.colors.orange, '(' + v0 + ', ' + t0.toFixed(1) + ')', 4);
                                }
                            }

                            // Label
                            viz.screenText('t = ' + s + '/v', viz.width - 80, 30, viz.colors.blue, 15);
                            viz.screenText('v \u00d7 t = ' + s + ' (恒为常数)', viz.width / 2, viz.height - 15, viz.colors.green, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '下列函数中哪些是反比例函数？(1) \\(y = \\dfrac{-3}{x}\\); (2) \\(y = 3x\\); (3) \\(y = \\dfrac{2}{x+1}\\); (4) \\(xy = 8\\); (5) \\(y = 5x^{-1}\\)',
                    hint: '反比例函数的标准形式是 \\(y = \\dfrac{k}{x}\\)（\\(k \\neq 0\\)），分母必须恰好是 \\(x\\)。',
                    solution: '(1) 是，\\(k = -3\\)。(2) 不是，是正比例函数。(3) 不是，分母是 \\(x+1\\) 而非 \\(x\\)。(4) 是，化为 \\(y = \\dfrac{8}{x}\\)，\\(k = 8\\)。(5) 是，即 \\(y = \\dfrac{5}{x}\\)，\\(k = 5\\)。'
                },
                {
                    question: '已知 \\(y\\) 是 \\(x\\) 的反比例函数，且当 \\(x = 5\\) 时 \\(y = -2\\)。(1) 求函数解析式；(2) 求当 \\(y = 4\\) 时 \\(x\\) 的值。',
                    hint: '利用 \\(xy = k\\) 先求出 \\(k\\)。',
                    solution: '(1) \\(k = 5 \\times (-2) = -10\\)，所以 \\(y = \\dfrac{-10}{x}\\)。(2) \\(x = \\dfrac{-10}{4} = -2.5\\)。'
                },
                {
                    question: '若函数 \\(y = (a+1)x^{a^2-3}\\) 是反比例函数，求 \\(a\\) 的值。',
                    hint: '\\(x\\) 的指数为 \\(-1\\)，且系数 \\(a+1 \\neq 0\\)。',
                    solution: '需 \\(a^2 - 3 = -1\\)，即 \\(a^2 = 2\\)，\\(a = \\pm\\sqrt{2}\\)。又需 \\(a + 1 \\neq 0\\)，即 \\(a \\neq -1\\)，两个值均满足。所以 \\(a = \\sqrt{2}\\) 或 \\(a = -\\sqrt{2}\\)。'
                },
                {
                    question: '某学校用 3600 元购买一批练习本。每本单价 \\(p\\) 元，能买 \\(n\\) 本。(1) 写出 \\(n\\) 与 \\(p\\) 的函数关系式；(2) 单价为 3 元时能买多少本？(3) 想买至少 900 本，单价不能超过多少？',
                    hint: '\\(p \\cdot n = 3600\\)。',
                    solution: '(1) \\(n = \\dfrac{3600}{p}\\)（\\(p > 0\\)），反比例函数，\\(k = 3600\\)。(2) \\(n = \\dfrac{3600}{3} = 1200\\) 本。(3) \\(\\dfrac{3600}{p} \\geq 900\\)，\\(p \\leq 4\\)，单价不能超过 4 元。'
                },
                {
                    question: '已知反比例函数 \\(y = \\dfrac{k}{x}\\) 经过点 \\((2, 6)\\) 和 \\((a, 3)\\)，求 \\(k\\) 和 \\(a\\) 的值。',
                    hint: '先用第一个点求 \\(k\\)，再用 \\(k\\) 和第二个点求 \\(a\\)。',
                    solution: '\\(k = 2 \\times 6 = 12\\)，所以 \\(y = \\dfrac{12}{x}\\)。代入 \\(y = 3\\)：\\(a = \\dfrac{12}{3} = 4\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 反比例函数的图像与性质
        // ============================================================
        {
            id: 'sec-graph-properties',
            title: '反比例函数的图像与性质',
            content: `
<h2>反比例函数的图像与性质</h2>

<h3>画出双曲线</h3>

<p>让我们用描点法画出反比例函数 \\(y = \\dfrac{6}{x}\\) 的图像。先列表：</p>

<table style="margin:0.5em auto; border-collapse:collapse;">
<tr><td style="border:1px solid #555;padding:4px 12px;">\\(x\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(-6\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(-3\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(-2\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(-1\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(1\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(2\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(3\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(6\\)</td></tr>
<tr><td style="border:1px solid #555;padding:4px 12px;">\\(y\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(-1\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(-2\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(-3\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(-6\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(6\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(3\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(2\\)</td><td style="border:1px solid #555;padding:4px 12px;">\\(1\\)</td></tr>
</table>

<p>把这些点连成光滑曲线，就得到一条<strong>双曲线</strong>。它由两支组成：一支在第一象限，一支在第三象限。两支关于原点对称，永远不会与坐标轴相交。</p>

<p>特别注意：双曲线不是两段独立的弧线，而是同一个函数在 \\(x > 0\\) 和 \\(x < 0\\) 两个区间上的图像。中间的"断裂"是因为 \\(x = 0\\) 时函数没有定义。</p>

<div class="env-block theorem"><div class="env-title">性质 10.1 反比例函数的图像与性质</div><div class="env-body">
<p>反比例函数 \\(y = \\dfrac{k}{x}\\)（\\(k \\neq 0\\)）的图像是<strong>双曲线</strong>，具有以下性质：</p>
<ul>
<li>当 \\(k &gt; 0\\) 时，两支分别在<strong>第一、三象限</strong>；在每一象限内，\\(y\\) 随 \\(x\\) 增大而<strong>减小</strong></li>
<li>当 \\(k &lt; 0\\) 时，两支分别在<strong>第二、四象限</strong>；在每一象限内，\\(y\\) 随 \\(x\\) 增大而<strong>增大</strong></li>
<li>图像关于<strong>原点中心对称</strong>：若 \\((a, b)\\) 在双曲线上，则 \\((-a, -b)\\) 也在双曲线上</li>
<li>图像无限趋近坐标轴但永远<strong>不与坐标轴相交</strong>（坐标轴是双曲线的渐近线）</li>
<li>\\(|k|\\) 越大，双曲线离原点越<strong>远</strong></li>
</ul>
</div></div>

<div class="viz-placeholder" data-viz="viz-hyperbola-k"></div>

<div class="env-block warning"><div class="env-title">注意：单调性必须限定象限</div><div class="env-body">
<p>绝对不能说"当 \\(k > 0\\) 时，\\(y\\) 随 \\(x\\) 增大而减小"！这个结论只在<strong>同一个象限内</strong>成立。</p>
<p>例如 \\(y = \\dfrac{1}{x}\\)，取 \\(x_1 = -1\\) 得 \\(y_1 = -1\\)，取 \\(x_2 = 1\\) 得 \\(y_2 = 1\\)。虽然 \\(x_2 > x_1\\)，但 \\(y_2 > y_1\\)，这与"减小"矛盾。原因是这两个点分属不同象限，不能直接比较。</p>
</div></div>

<h3>渐近线的直观理解</h3>

<p>当 \\(x\\) 非常大时（比如 \\(x = 1000\\)），\\(y = \\dfrac{k}{1000}\\) 非常接近 \\(0\\)，但永远不等于 \\(0\\)。所以双曲线无限接近 x 轴但不会碰到它。同样，当 \\(x\\) 非常接近 \\(0\\) 时，\\(|y|\\) 会变得极大，双曲线无限接近 y 轴但也不会碰到它。这两条坐标轴就是双曲线的<strong>渐近线</strong>。</p>

<div class="env-block remark"><div class="env-title">备注</div><div class="env-body">
<p>渐近线的概念在高中会更系统地学习。在初中阶段，理解为"图像无限接近但永远不相交的直线"即可。</p>
</div></div>

<h3>比较函数值的大小</h3>

<div class="env-block example"><div class="env-title">例 4 比较同一象限内的函数值</div><div class="env-body">
<p>反比例函数 \\(y = \\dfrac{10}{x}\\) 的图像上有点 \\(A(2, y_1)\\)、\\(B(5, y_2)\\)，比较 \\(y_1\\) 和 \\(y_2\\) 的大小。</p>
<p><strong>解法一</strong>（代入法）：\\(y_1 = \\dfrac{10}{2} = 5\\)，\\(y_2 = \\dfrac{10}{5} = 2\\)，所以 \\(y_1 > y_2\\)。</p>
<p><strong>解法二</strong>（性质法）：\\(k = 10 > 0\\)，\\(A, B\\) 都在第一象限（\\(x > 0\\)）。在第一象限内 \\(y\\) 随 \\(x\\) 增大而减小，而 \\(2 < 5\\)，所以 \\(y_1 > y_2\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 5 跨象限的比较</div><div class="env-body">
<p>已知反比例函数 \\(y = \\dfrac{k}{x}\\) 的图像经过点 \\((-2, 3)\\)，求解析式，并判断点 \\((3, -2)\\) 是否在图像上。</p>
<p><strong>解</strong>：\\(k = (-2) \\times 3 = -6\\)，所以 \\(y = \\dfrac{-6}{x}\\)。</p>
<p>验证 \\((3, -2)\\)：\\(y = \\dfrac{-6}{3} = -2\\)，等于 \\(y\\) 坐标。所以该点在图像上。</p>
<p>注意：\\((-2, 3)\\) 在第二象限，\\((3, -2)\\) 在第四象限，恰好关于原点对称。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 10.2 双曲线上点的坐标关系</div><div class="env-body">
<p>双曲线 \\(y = \\dfrac{k}{x}\\) 上任意一点 \\(P(x_0, y_0)\\) 满足 \\(x_0 \\cdot y_0 = k\\)。因此：</p>
<ul>
<li>已知双曲线上一个点的坐标，就能确定 \\(k\\)，从而确定整个函数</li>
<li>若 \\(k > 0\\)，则 \\(x_0\\) 和 \\(y_0\\) 同号（同在一、三象限）</li>
<li>若 \\(k < 0\\)，则 \\(x_0\\) 和 \\(y_0\\) 异号（分在二、四象限）</li>
</ul>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-hyperbola-k',
                    title: '反比例函数 y = k/x 的图像',
                    description: '拖动滑块改变 k 的值，观察双曲线的形状、位置和所在象限。注意 k 的正负和绝对值大小的影响。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;
                        var k = 4;

                        VizEngine.createSlider(controls, 'k', -10, 10, 4, 0.5, function(v) { k = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            if (Math.abs(k) < 0.1) {
                                viz.screenText('k \u2248 0: 不构成反比例函数', viz.width / 2, viz.height / 2, viz.colors.muted, 14);
                                return;
                            }

                            // Draw hyperbola y = k/x
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var px = 0; px < viz.width; px++) {
                                var x = viz.toMath(px, 0)[0];
                                if (Math.abs(x) < 0.05) { started = false; continue; }
                                var y = k / x;
                                var sy = viz.toScreen(0, y)[1];
                                if (sy < -100 || sy > viz.height + 100) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, sy); started = true; }
                                else ctx.lineTo(px, sy);
                            }
                            ctx.stroke();

                            // Draw a second, fainter curve for comparison (|k|/2)
                            var k2 = k / 2;
                            if (Math.abs(k2) > 0.1) {
                                ctx.strokeStyle = viz.colors.muted;
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([5, 4]);
                                ctx.beginPath();
                                started = false;
                                for (var px2 = 0; px2 < viz.width; px2++) {
                                    var x2 = viz.toMath(px2, 0)[0];
                                    if (Math.abs(x2) < 0.05) { started = false; continue; }
                                    var y2 = k2 / x2;
                                    var sy2 = viz.toScreen(0, y2)[1];
                                    if (sy2 < -100 || sy2 > viz.height + 100) { started = false; continue; }
                                    if (!started) { ctx.moveTo(px2, sy2); started = true; }
                                    else ctx.lineTo(px2, sy2);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Mark key points
                            if (k > 0) {
                                var py1 = k;
                                if (py1 < 8) {
                                    viz.drawPoint(1, py1, viz.colors.orange, '(1, ' + k.toFixed(1) + ')', 5);
                                }
                                if (k < 8) {
                                    viz.drawPoint(k, 1, viz.colors.teal, '(' + k.toFixed(1) + ', 1)', 5);
                                }
                            } else {
                                var py3 = k;
                                if (Math.abs(py3) < 8) {
                                    viz.drawPoint(1, py3, viz.colors.orange, '(1, ' + k.toFixed(1) + ')', 5);
                                }
                                if (Math.abs(k) < 8) {
                                    viz.drawPoint(k, -1, viz.colors.teal, '(' + k.toFixed(1) + ', -1)', 5);
                                }
                            }

                            // Labels
                            viz.screenText('y = ' + k.toFixed(1) + '/x', viz.width - 90, 25, viz.colors.blue, 15);
                            viz.screenText('y = ' + k2.toFixed(1) + '/x (对比)', viz.width - 110, 45, viz.colors.muted, 11);

                            var quadrants = k > 0 ? '一、三象限' : '二、四象限';
                            viz.screenText('k = ' + k.toFixed(1) + ': 图像在第' + quadrants, viz.width / 2, viz.height - 15, viz.colors.green, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '反比例函数 \\(y = \\dfrac{-8}{x}\\) 的图像在哪些象限？在第二象限内，\\(y\\) 随 \\(x\\) 如何变化？',
                    hint: '\\(k = -8 < 0\\)，先确定象限，再判断该象限内的增减性。',
                    solution: '因为 \\(k = -8 < 0\\)，图像在第<strong>二、四象限</strong>。在第二象限内（\\(x < 0\\)），\\(y\\) 随 \\(x\\) 增大而<strong>增大</strong>（即 \\(x\\) 从 \\(-\\infty\\) 向 \\(0\\) 靠近时，\\(y\\) 从 \\(0\\) 向 \\(+\\infty\\) 增大）。'
                },
                {
                    question: '已知反比例函数 \\(y = \\dfrac{k}{x}\\) 的图像经过点 \\((3, -5)\\)，求 \\(k\\) 和函数解析式。',
                    hint: '代入 \\(xy = k\\)。',
                    solution: '\\(k = 3 \\times (-5) = -15\\)，解析式为 \\(y = \\dfrac{-15}{x}\\)。'
                },
                {
                    question: '在反比例函数 \\(y = \\dfrac{12}{x}\\) 的图像上，有三点 \\(A(2, y_1)\\)、\\(B(4, y_2)\\)、\\(C(-3, y_3)\\)。比较 \\(y_1, y_2, y_3\\) 的大小。',
                    hint: '先判断各点所在象限，同象限内可用单调性比较，不同象限需用符号判断。',
                    solution: '\\(y_1 = 6, y_2 = 3, y_3 = -4\\)。\\(A, B\\) 在第一象限，\\(y_1 > y_2\\)；\\(C\\) 在第三象限，\\(y_3 < 0\\)。所以 \\(y_1 > y_2 > y_3\\)。'
                },
                {
                    question: '若反比例函数 \\(y = \\dfrac{m+2}{x}\\) 的图像在第一、三象限，求 \\(m\\) 的范围。',
                    hint: '图像在第一、三象限，需要比例系数为正。',
                    solution: '需 \\(k = m + 2 > 0\\)，即 \\(m > -2\\)。'
                },
                {
                    question: '已知点 \\(P(a, b)\\) 在反比例函数 \\(y = \\dfrac{-4}{x}\\) 的图像上，且 \\(a > 0\\)。判断 \\(b\\) 的符号，并说明 \\(P\\) 在第几象限。',
                    hint: '\\(k < 0\\) 意味着 \\(x\\) 和 \\(y\\) 异号。',
                    solution: '\\(ab = k = -4 < 0\\)，因为 \\(a > 0\\)，所以 \\(b < 0\\)。点 \\(P\\) 在第四象限。'
                }
            ]
        },

        // ============================================================
        // Section 3: 反比例函数的应用
        // ============================================================
        {
            id: 'sec-applications',
            title: '反比例函数的应用',
            content: `
<h2>反比例函数的应用</h2>

<h3>面积不变性</h3>

<p>反比例函数有一个极为优美的几何性质。在双曲线 \\(y = \\dfrac{k}{x}\\) 上任取一点 \\(P\\)，从 \\(P\\) 向 x 轴作垂线，垂足为 \\(A\\)；向 y 轴作垂线，垂足为 \\(B\\)。那么矩形 \\(OAPB\\)（\\(O\\) 为原点）的面积是多少？</p>

<p>设 \\(P(a, b)\\)，则矩形面积为 \\(|a| \\cdot |b| = |ab| = |k|\\)。无论 \\(P\\) 在曲线上哪个位置，这个面积都不变！</p>

<div class="env-block theorem"><div class="env-title">定理 10.1 面积不变性</div><div class="env-body">
<p>在反比例函数 \\(y = \\dfrac{k}{x}\\) 的图像上任取一点 \\(P(a, b)\\)，过 \\(P\\) 向 x 轴和 y 轴分别作垂线，与坐标轴围成矩形 \\(OAPB\\)，则</p>
\\[S_{\\text{矩形}} = |a| \\cdot |b| = |ab| = |k|\\]
<p>面积恒为 \\(|k|\\)，与 \\(P\\) 的位置无关。</p>
<p>推论：\\(\\triangle OAP\\) 的面积 \\(= \\dfrac{1}{2}|k|\\)。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-area-invariance"></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>面积不变性正是反比例关系 \\(xy = k\\) 的几何表达。矩形的两条边长分别等于点的横纵坐标的绝对值，而它们的乘积恒为 \\(|k|\\)。当 \\(P\\) 沿曲线移动时，矩形变得又长又扁（或又窄又高），但面积始终保持不变。这就是"反比例"最直观的图像。</p>
</div></div>

<h3>反比例函数与一次函数的交点</h3>

<p>反比例函数的图像是曲线，一次函数的图像是直线。它们的交点就是联立两个方程的解。</p>

<div class="env-block example"><div class="env-title">例 6 求交点</div><div class="env-body">
<p>求反比例函数 \\(y = \\dfrac{8}{x}\\) 与一次函数 \\(y = x + 2\\) 的交点。</p>
<p><strong>解</strong>：联立 \\(\\dfrac{8}{x} = x + 2\\)，两边乘 \\(x\\)（注意 \\(x \\neq 0\\)）：</p>
<p>\\(8 = x^2 + 2x\\)，即 \\(x^2 + 2x - 8 = 0\\)。</p>
<p>分解因式：\\((x + 4)(x - 2) = 0\\)，得 \\(x_1 = -4, x_2 = 2\\)。</p>
<p>对应 \\(y_1 = -4 + 2 = -2\\)，\\(y_2 = 2 + 2 = 4\\)。</p>
<p>交点为 \\((-4, -2)\\) 和 \\((2, 4)\\)。</p>
</div></div>

<div class="env-block remark"><div class="env-title">备注</div><div class="env-body">
<p>过原点的直线 \\(y = mx\\)（\\(m \\neq 0\\)）与反比例函数 \\(y = \\dfrac{k}{x}\\) 的交点有一个特点：若 \\(k\\) 和 \\(m\\) 同号，则有两个交点，且它们关于原点对称。若异号，则没有实数交点。</p>
</div></div>

<h3>实际问题建模</h3>

<p>许多实际问题可以用反比例函数建模。关键是识别出"两个量的乘积为常数"的关系。</p>

<div class="env-block example"><div class="env-title">例 7 电流与电阻</div><div class="env-body">
<p>在电压 \\(U = 24\\) V 的电路中，电流 \\(I\\)（A）与电阻 \\(R\\)（\\(\\Omega\\)）满足欧姆定律 \\(U = IR\\)，即 \\(I = \\dfrac{24}{R}\\)。</p>
<p>(1) 当电阻为 6 \\(\\Omega\\) 时，电流是多少？</p>
<p>(2) 要使电流不超过 3 A，电阻至少为多少？</p>
<p><strong>解</strong>：(1) \\(I = \\dfrac{24}{6} = 4\\) A。</p>
<p>(2) \\(\\dfrac{24}{R} \\leq 3\\)，因为 \\(R > 0\\)，两边乘 \\(R\\) 得 \\(24 \\leq 3R\\)，即 \\(R \\geq 8\\) \\(\\Omega\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 8 面积不变性的应用</div><div class="env-body">
<p>在反比例函数 \\(y = \\dfrac{6}{x}\\) 的图像上取第一象限内一点 \\(P\\)，过 \\(P\\) 作 \\(PA \\perp x\\) 轴于 \\(A\\)，\\(PB \\perp y\\) 轴于 \\(B\\)。</p>
<p>(1) 求矩形 \\(OAPB\\) 的面积。</p>
<p>(2) 求 \\(\\triangle OAP\\) 的面积。</p>
<p>(3) 若直线 \\(y = x\\) 与双曲线交于点 \\(P_0\\)，过 \\(P_0\\) 围成的矩形是正方形吗？</p>
<p><strong>解</strong>：(1) \\(S_{\\text{矩形}} = |k| = 6\\)。</p>
<p>(2) \\(S_{\\triangle OAP} = \\dfrac{1}{2} \\times 6 = 3\\)。</p>
<p>(3) \\(P_0\\) 是 \\(y = x\\) 与 \\(y = \\dfrac{6}{x}\\) 的交点。联立得 \\(x^2 = 6\\)，\\(x = \\sqrt{6}\\)（第一象限），\\(P_0(\\sqrt{6}, \\sqrt{6})\\)。此时矩形两边长都等于 \\(\\sqrt{6}\\)，所以确实是正方形。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 9 杠杆原理</div><div class="env-body">
<p>杠杆平衡条件为"力 \\(\\times\\) 力臂 = 力 \\(\\times\\) 力臂"。如果一端固定力臂为 \\(l = 2\\) m、力为 \\(F_1 = 30\\) N，另一端的力 \\(F_2\\) 与力臂 \\(d\\) 满足 \\(F_2 \\cdot d = 30 \\times 2 = 60\\)，即 \\(F_2 = \\dfrac{60}{d}\\)。</p>
<p>这是反比例函数。力臂越长，需要的力越小，这就是"给我一个足够长的杠杆，我就能撬动地球"的数学表达。</p>
</div></div>

<div class="env-block warning"><div class="env-title">建模提醒</div><div class="env-body">
<p>实际问题中，自变量通常有取值限制。例如速度、时间、电阻等物理量都必须为正，所以只需考虑第一象限的图像。在列函数解析式时，要注明自变量的范围，如 \\(y = \\dfrac{k}{x}\\)（\\(x > 0\\)）。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-area-invariance',
                    title: '面积不变性演示',
                    description: '拖动双曲线上的点 P，观察矩形面积始终等于 |k|。调整 k 值看面积如何变化。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;
                        var k = 6;
                        var ptX = 2;

                        VizEngine.createSlider(controls, 'k', 1, 12, 6, 0.5, function(v) {
                            k = v;
                            // Keep point on curve
                            pt.y = k / ptX;
                            draw();
                        });

                        var pt = viz.addDraggable('pt', 2, 3, viz.colors.blue, 8, function(wx, wy) {
                            if (Math.abs(wx) > 0.2) {
                                ptX = wx;
                                pt.x = ptX;
                                pt.y = k / ptX;
                            }
                            draw();
                        });

                        function draw() {
                            if (Math.abs(ptX) < 0.2) ptX = 0.5;
                            pt.x = ptX;
                            pt.y = k / ptX;

                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw both branches of hyperbola
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;

                            // Positive branch
                            ctx.beginPath();
                            var started = false;
                            for (var px = 0; px < viz.width; px++) {
                                var x = viz.toMath(px, 0)[0];
                                if (x <= 0.05) continue;
                                var y = k / x;
                                var sy = viz.toScreen(0, y)[1];
                                if (sy < -50 || sy > viz.height + 50) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, sy); started = true; }
                                else ctx.lineTo(px, sy);
                            }
                            ctx.stroke();

                            // Negative branch
                            ctx.beginPath();
                            started = false;
                            for (var px2 = 0; px2 < viz.width; px2++) {
                                var x2 = viz.toMath(px2, 0)[0];
                                if (x2 >= -0.05) continue;
                                var y2 = k / x2;
                                var sy2 = viz.toScreen(0, y2)[1];
                                if (sy2 < -50 || sy2 > viz.height + 50) { started = false; continue; }
                                if (!started) { ctx.moveTo(px2, sy2); started = true; }
                                else ctx.lineTo(px2, sy2);
                            }
                            ctx.stroke();

                            // Draw rectangle from origin to point
                            var cx = pt.x, cy = pt.y;
                            var corners = [[0, 0], [cx, 0], [cx, cy], [0, cy]];
                            viz.drawPolygon(corners, 'rgba(240,136,62,0.2)', viz.colors.orange, 1.5);

                            // Dashed projection lines
                            viz.drawSegment(cx, 0, cx, cy, viz.colors.orange, 1, true);
                            viz.drawSegment(0, cy, cx, cy, viz.colors.orange, 1, true);

                            // Dimension labels
                            viz.drawText('|x|=' + Math.abs(cx).toFixed(1), cx / 2, -0.6, viz.colors.teal, 11);
                            viz.drawText('|y|=' + Math.abs(cy).toFixed(1), -1.5, cy / 2, viz.colors.teal, 11);

                            // Area label inside rectangle
                            var area = Math.abs(cx * cy);
                            viz.drawText('S = ' + area.toFixed(1), cx / 2, cy / 2, viz.colors.orange, 15);

                            // Draw the triangle OAP
                            ctx.fillStyle = 'rgba(62,200,180,0.15)';
                            var o = viz.toScreen(0, 0);
                            var a = viz.toScreen(cx, 0);
                            var p = viz.toScreen(cx, cy);
                            ctx.beginPath();
                            ctx.moveTo(o[0], o[1]);
                            ctx.lineTo(a[0], a[1]);
                            ctx.lineTo(p[0], p[1]);
                            ctx.closePath();
                            ctx.fill();

                            viz.drawText('\u25b3OAP = ' + (area / 2).toFixed(1), cx * 0.65, cy * 0.3, viz.colors.teal, 11);

                            // Draw draggable point
                            viz.drawDraggables();
                            viz.drawText('P(' + cx.toFixed(1) + ', ' + cy.toFixed(1) + ')', cx + 0.4, cy + 0.5, viz.colors.white, 12, 'left');

                            // Bottom info
                            viz.screenText('S\u2098\u2097\u2093\u2096 = |k| = ' + k.toFixed(1) + ' (恒不变!)', viz.width / 2, viz.height - 30, viz.colors.green, 13);
                            viz.screenText('S\u25b3 = |k|/2 = ' + (k / 2).toFixed(1), viz.width / 2, viz.height - 12, viz.colors.teal, 12);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '在反比例函数 \\(y = \\dfrac{k}{x}\\) 的图像上有一点 \\(P(4, 3)\\)，过 \\(P\\) 向坐标轴作垂线围成的矩形面积是多少？三角形 \\(\\triangle OAP\\) 的面积呢？',
                    hint: '利用面积不变性：矩形面积 \\(= |k|\\)，三角形面积 \\(= \\dfrac{1}{2}|k|\\)。',
                    solution: '\\(k = 4 \\times 3 = 12\\)。矩形面积 \\(= |k| = 12\\)。\\(\\triangle OAP\\) 面积 \\(= \\dfrac{12}{2} = 6\\)。'
                },
                {
                    question: '求反比例函数 \\(y = \\dfrac{6}{x}\\) 与直线 \\(y = 2x - 1\\) 的交点坐标。',
                    hint: '联立两个方程，消去 \\(y\\) 得关于 \\(x\\) 的一元二次方程。',
                    solution: '联立 \\(\\dfrac{6}{x} = 2x - 1\\)，即 \\(6 = 2x^2 - x\\)，化为 \\(2x^2 - x - 6 = 0\\)。分解因式 \\((2x + 3)(x - 2) = 0\\)，得 \\(x_1 = -\\dfrac{3}{2}, x_2 = 2\\)。对应 \\(y_1 = 2 \\times (-\\dfrac{3}{2}) - 1 = -4\\)，\\(y_2 = 2 \\times 2 - 1 = 3\\)。交点为 \\((-\\dfrac{3}{2}, -4)\\) 和 \\((2, 3)\\)。'
                },
                {
                    question: '在反比例函数 \\(y = \\dfrac{-10}{x}\\) 的图像上取第二象限内一点 \\(M\\)，过 \\(M\\) 向 x 轴作垂线，垂足为 \\(N\\)。求 \\(\\triangle OMN\\) 的面积。',
                    hint: '虽然 \\(k < 0\\)，面积不变性仍然成立：矩形面积 \\(= |k|\\)。',
                    solution: '\\(|k| = 10\\)，矩形面积 \\(= 10\\)。\\(\\triangle OMN\\) 的底为 \\(|x_M|\\)，高为 \\(|y_M|\\)，面积 \\(= \\dfrac{1}{2} \\times |x_M| \\times |y_M| = \\dfrac{1}{2} \\times 10 = 5\\)。'
                },
                {
                    question: '某水库蓄水量为 \\(4800\\) 万 m\\(^3\\)，每天放水 \\(x\\) 万 m\\(^3\\)，需要 \\(y\\) 天放完。(1) 写出 \\(y\\) 与 \\(x\\) 的函数关系式。(2) 每天放 200 万 m\\(^3\\)，需要多少天？(3) 若需在 20 天内放完，每天至少放多少？',
                    hint: '\\(xy = 4800\\)，注意 \\(x > 0\\)。',
                    solution: '(1) \\(y = \\dfrac{4800}{x}\\)（\\(x > 0\\)），\\(k = 4800\\)。(2) \\(y = \\dfrac{4800}{200} = 24\\) 天。(3) \\(\\dfrac{4800}{x} \\leq 20\\)，\\(x \\geq 240\\)，每天至少放 240 万 m\\(^3\\)。'
                },
                {
                    question: '已知反比例函数 \\(y = \\dfrac{k}{x}\\) 的图像上一点 \\(P\\) 到原点的距离为 \\(\\sqrt{13}\\)，且 \\(P\\) 在第一象限，\\(k = 6\\)。求 \\(P\\) 的坐标。',
                    hint: '设 \\(P(a, \\dfrac{6}{a})\\)，利用 \\(a^2 + (\\dfrac{6}{a})^2 = 13\\)。',
                    solution: '设 \\(P(a, \\dfrac{6}{a})\\)（\\(a > 0\\)），则 \\(a^2 + \\dfrac{36}{a^2} = 13\\)。令 \\(t = a^2\\)，得 \\(t + \\dfrac{36}{t} = 13\\)，即 \\(t^2 - 13t + 36 = 0\\)，\\((t - 4)(t - 9) = 0\\)。\\(t = 4\\) 或 \\(t = 9\\)。所以 \\(a = 2\\) 或 \\(a = 3\\)（取正值），对应 \\(P(2, 3)\\) 或 \\(P(3, 2)\\)。'
                }
            ]
        }
    ]
});
