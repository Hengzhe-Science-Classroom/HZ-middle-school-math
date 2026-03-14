// === Chapter 9: 一次函数 (Linear Functions) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch09',
    number: 9,
    title: '一次函数',
    subtitle: '直线的方程与图像',
    sections: [
        // ============================================================
        // Section 1: 正比例函数
        // ============================================================
        {
            id: 'sec-direct-proportion',
            title: '正比例函数',
            content: `
<h2>正比例函数</h2>

<p>在现实生活中，许多量之间存在最简单的依赖关系：一个量变化时，另一个量以固定的倍数同步变化。例如，以恒定速度行驶时，路程是时间的固定倍数；购买同一种商品时，总价是数量的固定倍数。要研究这类关系，我们首先需要理解"函数"的含义。</p>

<div class="env-block definition"><div class="env-title">定义 9.1 函数</div><div class="env-body">
<p>在一个变化过程中，设有两个变量 \\(x\\) 与 \\(y\\)。如果对于 \\(x\\) 的每一个确定的值，\\(y\\) 都有<strong>唯一确定</strong>的值与之对应，那么称 \\(y\\) 是 \\(x\\) 的<strong>函数</strong>，\\(x\\) 叫做<strong>自变量</strong>。</p>
</div></div>

<p>函数概念的要点在于"对应的唯一性"：给定 \\(x\\)，\\(y\\) 不能有两个不同的值。理解这一点之后，我们来看最简单的一类函数。</p>

<div class="env-block definition"><div class="env-title">定义 9.2 正比例函数</div><div class="env-body">
<p>一般地，形如</p>
\\[y = kx \\quad (k \\text{ 为常数，} k \\neq 0)\\]
<p>的函数叫做<strong>正比例函数</strong>，其中 \\(k\\) 叫做<strong>比例系数</strong>。</p>
</div></div>

<p>正比例函数的核心特征是：\\(y\\) 与 \\(x\\) 的比值始终等于常数 \\(k\\)，即 \\(\\dfrac{y}{x} = k\\)。这意味着无论 \\(x\\) 取什么非零值，\\(y\\) 都是 \\(x\\) 的 \\(k\\) 倍。</p>

<div class="env-block example"><div class="env-title">例 1 识别正比例函数</div><div class="env-body">
<p>判断下列函数哪些是正比例函数：</p>
<p>(1) \\(y = 5x\\) — 是，\\(k = 5\\)</p>
<p>(2) \\(y = 3x + 1\\) — 不是，含常数项 \\(+1\\)</p>
<p>(3) \\(y = -\\dfrac{2}{3}x\\) — 是，\\(k = -\\dfrac{2}{3}\\)</p>
<p>(4) \\(y = x^2\\) — 不是，\\(x\\) 的指数不是 1</p>
</div></div>

<h3>正比例函数的图像</h3>

<p>正比例函数的图像是什么样的？我们可以取几个点描出来。取 \\(y = 2x\\)，当 \\(x = 0\\) 时 \\(y = 0\\)，当 \\(x = 1\\) 时 \\(y = 2\\)，当 \\(x = -1\\) 时 \\(y = -2\\)。把这些点连起来，得到一条过原点的直线。事实上，这对所有正比例函数都成立。</p>

<div class="env-block theorem"><div class="env-title">性质 9.1 正比例函数的图像与性质</div><div class="env-body">
<p>正比例函数 \\(y = kx\\)（\\(k \\neq 0\\)）的图像是一条<strong>过原点的直线</strong>。</p>
<ul>
<li>当 \\(k > 0\\) 时，直线经过第一、三象限，\\(y\\) 随 \\(x\\) 的增大而<strong>增大</strong>（直线从左下到右上）</li>
<li>当 \\(k < 0\\) 时，直线经过第二、四象限，\\(y\\) 随 \\(x\\) 的增大而<strong>减小</strong>（直线从左上到右下）</li>
<li>\\(|k|\\) 越大，直线越<strong>陡峭</strong>（越接近 \\(y\\) 轴）</li>
</ul>
</div></div>

<div class="viz-placeholder" data-viz="viz-direct-proportion"></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>\\(k\\) 的含义可以这样理解：\\(x\\) 每增加 1 个单位，\\(y\\) 就增加 \\(k\\) 个单位。想象走楼梯，\\(k\\) 就是每一步的高度。\\(k > 0\\) 是上坡，\\(k < 0\\) 是下坡，\\(|k|\\) 越大坡越陡。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 2 确定正比例函数</div><div class="env-body">
<p>已知正比例函数 \\(y = kx\\) 的图像经过点 \\((-3, 6)\\)，求 \\(k\\) 的值并判断图像经过哪些象限。</p>
<p><strong>解</strong>：将 \\((-3, 6)\\) 代入 \\(y = kx\\)：</p>
\\[6 = k \\cdot (-3) \\implies k = -2\\]
<p>因为 \\(k = -2 < 0\\)，图像经过第二、四象限，\\(y\\) 随 \\(x\\) 的增大而减小。</p>
</div></div>

<div class="env-block warning"><div class="env-title">注意</div><div class="env-body">
<p>正比例函数 \\(y = kx\\) 中，条件 \\(k \\neq 0\\) 不可缺少。若 \\(k = 0\\)，则 \\(y = 0\\) 恒成立，不再是正比例函数。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-direct-proportion',
                    title: '正比例函数 y = kx',
                    description: '拖动滑块改变比例系数 k 的值，观察直线如何变化。注意 k 的正负和绝对值大小对图像的影响。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;
                        var k = 1;

                        VizEngine.createSlider(controls, 'k', -5, 5, 1, 0.1, function(v) { k = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            if (Math.abs(k) > 0.01) {
                                // Draw the line y = kx
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                var started = false;
                                for (var px = 0; px < viz.width; px++) {
                                    var x = viz.toMath(px, 0)[0];
                                    var y = k * x;
                                    var sy = viz.toScreen(0, y)[1];
                                    if (sy >= -10 && sy <= viz.height + 10) {
                                        if (!started) { ctx.moveTo(px, sy); started = true; }
                                        else ctx.lineTo(px, sy);
                                    }
                                }
                                ctx.stroke();

                                // Slope triangle: show the rise over run=1 at x=0
                                viz.drawSegment(0, 0, 1, 0, viz.colors.teal, 1.5, true);
                                viz.drawSegment(1, 0, 1, k, viz.colors.teal, 1.5, true);
                                viz.drawText('1', 0.5, -0.4, viz.colors.teal, 11);
                                viz.drawText(k.toFixed(1), 1.4, k / 2, viz.colors.teal, 11);

                                // Mark a point at x=1
                                viz.drawPoint(1, k, viz.colors.orange, '(1, ' + k.toFixed(1) + ')', 5);

                                // Origin
                                viz.drawPoint(0, 0, viz.colors.green, 'O', 4);
                            }

                            // Formula label
                            var kStr = k.toFixed(1);
                            viz.screenText('y = ' + kStr + 'x', viz.width - 80, 25, viz.colors.blue, 16);

                            // Quadrant info
                            if (k > 0.01) {
                                viz.screenText('k > 0: 经过一、三象限，y 随 x 增大而增大', viz.width / 2, viz.height - 15, viz.colors.green, 12);
                            } else if (k < -0.01) {
                                viz.screenText('k < 0: 经过二、四象限，y 随 x 增大而减小', viz.width / 2, viz.height - 15, viz.colors.red, 12);
                            } else {
                                viz.screenText('k = 0: 不是正比例函数', viz.width / 2, viz.height - 15, viz.colors.muted, 12);
                            }
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '下列函数中，哪些是正比例函数？(1) \\(y = 3x\\); (2) \\(y = 2x + 1\\); (3) \\(y = -\\frac{x}{2}\\); (4) \\(y = x^2\\); (5) \\(y = \\frac{3}{x}\\)',
                    hint: '正比例函数的形式是 \\(y = kx\\)（\\(k \\neq 0\\)），不含常数项，且 \\(x\\) 的次数为 1。',
                    solution: '(1) 是，\\(k = 3\\)；(2) 不是，含常数项 \\(+1\\)；(3) 是，\\(k = -\\frac{1}{2}\\)；(4) 不是，是二次函数；(5) 不是，是反比例函数。'
                },
                {
                    question: '已知正比例函数 \\(y = kx\\) 的图像经过点 \\((2, -8)\\)，求 \\(k\\) 的值，并写出函数解析式。',
                    hint: '将点的坐标代入 \\(y = kx\\)。',
                    solution: '代入 \\((2, -8)\\)：\\(-8 = 2k\\)，解得 \\(k = -4\\)。函数解析式为 \\(y = -4x\\)。'
                },
                {
                    question: '正比例函数 \\(y = 3x\\) 和 \\(y = -3x\\) 的图像各经过哪些象限？它们有什么共同点？',
                    hint: '分别看 \\(k\\) 的正负。',
                    solution: '\\(y = 3x\\)（\\(k = 3 > 0\\)）经过一、三象限；\\(y = -3x\\)（\\(k = -3 < 0\\)）经过二、四象限。共同点：都过原点，且 \\(|k|\\) 相同，所以陡峭程度一样（关于 \\(x\\) 轴对称）。'
                },
                {
                    question: '若正比例函数 \\(y = (2m - 4)x\\) 的 \\(y\\) 随 \\(x\\) 的增大而减小，求 \\(m\\) 的取值范围。',
                    hint: '\\(y\\) 随 \\(x\\) 增大而减小，需要 \\(k < 0\\)。同时 \\(k \\neq 0\\) 才是正比例函数。',
                    solution: '需要 \\(k = 2m - 4 < 0\\)，即 \\(m < 2\\)。（\\(k \\neq 0\\) 在 \\(k < 0\\) 时自动满足。）'
                },
                {
                    question: '已知 \\(y\\) 与 \\(x\\) 成正比例，且当 \\(x = 4\\) 时 \\(y = 12\\)。(1) 求函数解析式；(2) 当 \\(y = -9\\) 时，求 \\(x\\) 的值。',
                    hint: '设 \\(y = kx\\)，先求 \\(k\\)。',
                    solution: '(1) \\(12 = 4k\\)，\\(k = 3\\)，函数为 \\(y = 3x\\)。(2) \\(-9 = 3x\\)，\\(x = -3\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 一次函数 y=kx+b
        // ============================================================
        {
            id: 'sec-linear-function',
            title: '一次函数 y=kx+b',
            content: `
<h2>一次函数 \\(y = kx + b\\)</h2>

<p>正比例函数描述的是"从零开始、按固定倍数变化"的关系。但现实中，很多线性关系并不从零开始。例如，水箱中已有 20 升水，之后每分钟注入 3 升，则水量 \\(y = 3x + 20\\)。这就是一次函数。</p>

<div class="env-block definition"><div class="env-title">定义 9.3 一次函数</div><div class="env-body">
<p>一般地，形如</p>
\\[y = kx + b \\quad (k, b \\text{ 为常数，} k \\neq 0)\\]
<p>的函数叫做<strong>一次函数</strong>。</p>
<p>当 \\(b = 0\\) 时，\\(y = kx\\) 就是正比例函数。因此，正比例函数是一次函数的<strong>特殊情况</strong>。</p>
</div></div>

<p>一次函数有两个参数 \\(k\\) 和 \\(b\\)，它们各自控制着直线的不同特征。理解这两个参数的几何意义，是掌握一次函数的关键。</p>

<h3>斜率 k 的意义</h3>

<div class="env-block theorem"><div class="env-title">性质 9.2 斜率</div><div class="env-body">
<p>在一次函数 \\(y = kx + b\\) 中，\\(k\\) 叫做直线的<strong>斜率</strong>（slope），它描述直线的倾斜程度和方向：</p>
<ul>
<li>\\(k > 0\\) 时，直线从左下到右上（上升）</li>
<li>\\(k < 0\\) 时，直线从左上到右下（下降）</li>
<li>\\(|k|\\) 越大，直线越陡峭</li>
</ul>
<p>几何上，\\(k = \\dfrac{\\Delta y}{\\Delta x}\\)，即 \\(x\\) 每增加 1 个单位时 \\(y\\) 的变化量。</p>
</div></div>

<h3>截距 b 的意义</h3>

<div class="env-block theorem"><div class="env-title">性质 9.3 y 轴截距</div><div class="env-body">
<p>在一次函数 \\(y = kx + b\\) 中，\\(b\\) 叫做<strong>y 轴截距</strong>（y-intercept）：</p>
<ul>
<li>令 \\(x = 0\\)，得 \\(y = b\\)，所以直线与 \\(y\\) 轴的交点为 \\((0, b)\\)</li>
<li>\\(b > 0\\) 时，交点在原点上方</li>
<li>\\(b < 0\\) 时，交点在原点下方</li>
<li>\\(b = 0\\) 时，直线过原点（退化为正比例函数）</li>
</ul>
</div></div>

<div class="viz-placeholder" data-viz="viz-kb-sliders"></div>

<p>通过滑块可以直观感受到：改变 \\(k\\) 相当于"旋转"直线（改变倾斜角），改变 \\(b\\) 相当于"上下平移"直线。两者互不干扰。</p>

<h3>待定系数法</h3>

<div class="env-block definition"><div class="env-title">方法：待定系数法求一次函数解析式</div><div class="env-body">
<p>已知两个点的坐标，求一次函数解析式的步骤：</p>
<ol>
<li>设 \\(y = kx + b\\)（\\(k \\neq 0\\)）</li>
<li>将两个已知点的坐标分别代入，得到关于 \\(k, b\\) 的方程组</li>
<li>解方程组，求出 \\(k\\) 和 \\(b\\)</li>
<li>写出函数解析式</li>
</ol>
</div></div>

<div class="env-block example"><div class="env-title">例 3 用待定系数法求解析式</div><div class="env-body">
<p>已知一次函数的图像经过点 \\(A(1, 3)\\) 和 \\(B(4, 9)\\)，求函数解析式。</p>
<p><strong>解</strong>：设 \\(y = kx + b\\)，代入两点：</p>
\\[\\begin{cases} 3 = k + b \\\\ 9 = 4k + b \\end{cases}\\]
<p>两式相减：\\(6 = 3k\\)，得 \\(k = 2\\)。代入第一式：\\(3 = 2 + b\\)，得 \\(b = 1\\)。</p>
<p>函数解析式为 \\(y = 2x + 1\\)。</p>
</div></div>

<div class="env-block warning"><div class="env-title">注意</div><div class="env-body">
<p>一次函数有两个未知参数 \\(k\\) 和 \\(b\\)，因此至少需要<strong>两个条件</strong>（通常是两个点的坐标）才能确定函数解析式。只有一个条件时，会有无穷多条直线满足要求。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 4 含参问题</div><div class="env-body">
<p>若一次函数 \\(y = (a+1)x + (2a - 3)\\) 是正比例函数，求 \\(a\\) 的值。</p>
<p><strong>解</strong>：正比例函数要求截距为 0 且斜率不为 0：</p>
\\[2a - 3 = 0 \\implies a = \\frac{3}{2}\\]
<p>验证：\\(k = a + 1 = \\frac{5}{2} \\neq 0\\)，满足条件。函数为 \\(y = \\frac{5}{2}x\\)。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-kb-sliders',
                    title: 'k/b 滑块控制直线',
                    description: '拖动 k 和 b 两个滑块，实时观察直线 y = kx + b 的变化。体会斜率和截距对图像的独立控制作用。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;
                        var k = 1, b = 0;

                        VizEngine.createSlider(controls, 'k (斜率)', -5, 5, 1, 0.1, function(v) { k = v; draw(); });
                        VizEngine.createSlider(controls, 'b (截距)', -5, 5, 0, 0.1, function(v) { b = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw the line y = kx + b
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var px = 0; px < viz.width; px++) {
                                var x = viz.toMath(px, 0)[0];
                                var y = k * x + b;
                                var sy = viz.toScreen(0, y)[1];
                                if (sy >= -50 && sy <= viz.height + 50) {
                                    if (!started) { ctx.moveTo(px, sy); started = true; }
                                    else ctx.lineTo(px, sy);
                                }
                            }
                            ctx.stroke();

                            // y-intercept point
                            viz.drawPoint(0, b, viz.colors.green, '(0, ' + b.toFixed(1) + ')', 6);

                            // x-intercept (if k != 0)
                            if (Math.abs(k) > 0.01) {
                                var xInt = -b / k;
                                if (Math.abs(xInt) < 8) {
                                    viz.drawPoint(xInt, 0, viz.colors.orange, '(' + xInt.toFixed(1) + ', 0)', 5);
                                }
                            }

                            // Slope triangle at y-intercept
                            if (Math.abs(k) > 0.01) {
                                viz.drawSegment(0, b, 1, b, viz.colors.teal, 1.5, true);
                                viz.drawSegment(1, b, 1, k + b, viz.colors.teal, 1.5, true);
                                viz.drawText('1', 0.5, b - 0.3, viz.colors.teal, 11);
                                viz.drawText(k.toFixed(1), 1.4, b + k / 2, viz.colors.teal, 11);
                            }

                            // Formula label
                            var kStr = k.toFixed(1);
                            var bStr = b >= 0 ? ' + ' + b.toFixed(1) : ' - ' + Math.abs(b).toFixed(1);
                            if (Math.abs(b) < 0.01) bStr = '';
                            viz.screenText('y = ' + kStr + 'x' + bStr, viz.width - 110, 25, viz.colors.blue, 15);

                            // k and b summary
                            var summary = 'k = ' + k.toFixed(1) + ' (斜率)    b = ' + b.toFixed(1) + ' (截距)';
                            viz.screenText(summary, viz.width / 2, viz.height - 15, viz.colors.muted, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '一次函数 \\(y = -3x + 6\\) 的斜率和 y 轴截距分别是多少？直线与 y 轴的交点坐标是什么？',
                    hint: '直接读取 \\(k\\) 和 \\(b\\) 的值，交点为 \\((0, b)\\)。',
                    solution: '斜率 \\(k = -3\\)，y 轴截距 \\(b = 6\\)，交点为 \\((0, 6)\\)。'
                },
                {
                    question: '求经过点 \\(A(-1, 5)\\) 和 \\(B(3, -3)\\) 的一次函数解析式。',
                    hint: '设 \\(y = kx + b\\)，分别代入两点列方程组。',
                    solution: '代入得 \\(\\begin{cases} 5 = -k + b \\\\ -3 = 3k + b \\end{cases}\\)。两式相减：\\(8 = -4k\\)，\\(k = -2\\)。代入得 \\(b = 3\\)。函数为 \\(y = -2x + 3\\)。'
                },
                {
                    question: '若一次函数 \\(y = (m+3)x + (2m+1)\\) 的图像经过原点，求 \\(m\\) 的值。',
                    hint: '经过原点意味着 \\(b = 0\\)，同时 \\(k \\neq 0\\)。',
                    solution: '经过原点需 \\(2m + 1 = 0\\)，即 \\(m = -\\frac{1}{2}\\)。此时 \\(k = m + 3 = \\frac{5}{2} \\neq 0\\)，满足条件。'
                },
                {
                    question: '已知一次函数 \\(y = kx + b\\)，当 \\(x = 0\\) 时 \\(y = -2\\)，当 \\(x\\) 增加 2 时 \\(y\\) 增加 6。求函数解析式。',
                    hint: '\\(x = 0\\) 时 \\(y = b\\)；\\(y\\) 的增量与 \\(x\\) 的增量之比就是斜率。',
                    solution: '由 \\(y(0) = -2\\) 得 \\(b = -2\\)。斜率 \\(k = \\frac{\\Delta y}{\\Delta x} = \\frac{6}{2} = 3\\)。函数为 \\(y = 3x - 2\\)。'
                },
                {
                    question: '一次函数 \\(y = 2x + b\\) 的图像与 y 轴交于点 \\((0, -4)\\)，求 \\(b\\) 的值及该直线与 x 轴的交点坐标。',
                    hint: 'y 轴交点坐标为 \\((0, b)\\)；x 轴交点令 \\(y = 0\\)。',
                    solution: '交点 \\((0, -4)\\) 说明 \\(b = -4\\)，函数为 \\(y = 2x - 4\\)。令 \\(y = 0\\)：\\(2x - 4 = 0\\)，\\(x = 2\\)，x 轴交点为 \\((2, 0)\\)。'
                }
            ]
        },

        // ============================================================
        // Section 3: 一次函数的图像与性质
        // ============================================================
        {
            id: 'sec-graph-properties',
            title: '一次函数的图像与性质',
            content: `
<h2>一次函数的图像与性质</h2>

<h3>画图：两点法</h3>

<p>一次函数的图像是一条直线，而两个点就能确定一条直线。因此，画一次函数图像只需要找到直线上的两个点，然后连线延长。</p>

<div class="env-block definition"><div class="env-title">方法：两点法画图</div><div class="env-body">
<p>画一次函数 \\(y = kx + b\\) 图像的最简便方法：</p>
<ol>
<li>令 \\(x = 0\\)，得 \\(y = b\\)，标出点 \\((0, b)\\)（y 轴截距）</li>
<li>令 \\(y = 0\\)，得 \\(x = -\\dfrac{b}{k}\\)，标出点 \\(\\left(-\\dfrac{b}{k}, 0\\right)\\)（x 轴截距）</li>
<li>过这两个点画直线</li>
</ol>
</div></div>

<div class="env-block example"><div class="env-title">例 5 两点法画图</div><div class="env-body">
<p>画一次函数 \\(y = 2x - 4\\) 的图像。</p>
<p><strong>解</strong>：令 \\(x = 0\\)，得 \\(y = -4\\)，点为 \\((0, -4)\\)。</p>
<p>令 \\(y = 0\\)，得 \\(2x - 4 = 0\\)，\\(x = 2\\)，点为 \\((2, 0)\\)。</p>
<p>过点 \\((0, -4)\\) 和 \\((2, 0)\\) 画直线即可。</p>
</div></div>

<h3>k 与 b 的符号对图像的影响</h3>

<p>一次函数 \\(y = kx + b\\) 的图像位置完全由 \\(k\\) 和 \\(b\\) 的符号决定。下面的分类表是中考的高频考点。</p>

<div class="env-block theorem"><div class="env-title">性质 9.4 图像经过的象限</div><div class="env-body">
<table style="width:100%;border-collapse:collapse;margin:8px 0;">
<tr style="border-bottom:1px solid #30363d;"><th style="padding:6px;text-align:left;">条件</th><th style="padding:6px;">方向</th><th style="padding:6px;">经过象限</th></tr>
<tr><td style="padding:6px;">\\(k > 0,\\; b > 0\\)</td><td style="padding:6px;">上升，截距为正</td><td style="padding:6px;">一、二、三</td></tr>
<tr><td style="padding:6px;">\\(k > 0,\\; b < 0\\)</td><td style="padding:6px;">上升，截距为负</td><td style="padding:6px;">一、三、四</td></tr>
<tr><td style="padding:6px;">\\(k > 0,\\; b = 0\\)</td><td style="padding:6px;">上升，过原点</td><td style="padding:6px;">一、三</td></tr>
<tr><td style="padding:6px;">\\(k < 0,\\; b > 0\\)</td><td style="padding:6px;">下降，截距为正</td><td style="padding:6px;">一、二、四</td></tr>
<tr><td style="padding:6px;">\\(k < 0,\\; b < 0\\)</td><td style="padding:6px;">下降，截距为负</td><td style="padding:6px;">二、三、四</td></tr>
<tr><td style="padding:6px;">\\(k < 0,\\; b = 0\\)</td><td style="padding:6px;">下降，过原点</td><td style="padding:6px;">二、四</td></tr>
</table>
</div></div>

<div class="env-block intuition"><div class="env-title">记忆技巧</div><div class="env-body">
<p>\\(k\\) 决定方向（上升或下降），\\(b\\) 决定起点（在 y 轴上的高低）。上升的线必过第一和第三象限，多出来的象限由 \\(b\\) 决定：\\(b > 0\\) 带入第二象限，\\(b < 0\\) 带入第四象限。下降的线同理。</p>
</div></div>

<h3>增减性</h3>

<div class="env-block theorem"><div class="env-title">性质 9.5 一次函数的增减性</div><div class="env-body">
<p>一次函数 \\(y = kx + b\\)：</p>
<ul>
<li>当 \\(k > 0\\) 时，\\(y\\) 随 \\(x\\) 的增大而<strong>增大</strong>（单调递增）</li>
<li>当 \\(k < 0\\) 时，\\(y\\) 随 \\(x\\) 的增大而<strong>减小</strong>（单调递减）</li>
</ul>
<p>增减性只与 \\(k\\) 的符号有关，与 \\(b\\) 无关。</p>
</div></div>

<h3>与坐标轴的交点</h3>

<div class="env-block theorem"><div class="env-title">性质 9.6 坐标轴交点</div><div class="env-body">
<p>一次函数 \\(y = kx + b\\)（\\(k \\neq 0\\)）：</p>
<ul>
<li>与 y 轴的交点：\\((0, b)\\)</li>
<li>与 x 轴的交点：\\(\\left(-\\dfrac{b}{k},\\; 0\\right)\\)</li>
</ul>
</div></div>

<div class="viz-placeholder" data-viz="viz-graph-quadrants"></div>

<h3>两直线的平行与相交</h3>

<div class="env-block theorem"><div class="env-title">性质 9.7 两直线的位置关系</div><div class="env-body">
<p>设 \\(l_1: y = k_1 x + b_1\\) 和 \\(l_2: y = k_2 x + b_2\\)：</p>
<ul>
<li>\\(l_1 \\parallel l_2\\)（平行） \\(\\iff k_1 = k_2\\) 且 \\(b_1 \\neq b_2\\)</li>
<li>\\(l_1\\) 与 \\(l_2\\) 重合 \\(\\iff k_1 = k_2\\) 且 \\(b_1 = b_2\\)</li>
<li>\\(l_1\\) 与 \\(l_2\\) 相交 \\(\\iff k_1 \\neq k_2\\)（交点横坐标为 \\(x = \\dfrac{b_2 - b_1}{k_1 - k_2}\\)）</li>
</ul>
</div></div>

<div class="viz-placeholder" data-viz="viz-two-lines-relation"></div>

<div class="env-block example"><div class="env-title">例 6 求交点</div><div class="env-body">
<p>求直线 \\(y = 2x - 1\\) 和 \\(y = -x + 5\\) 的交点坐标。</p>
<p><strong>解</strong>：联立方程 \\(2x - 1 = -x + 5\\)，得 \\(3x = 6\\)，\\(x = 2\\)。</p>
<p>代入 \\(y = 2 \\times 2 - 1 = 3\\)。交点为 \\((2, 3)\\)。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">函数、方程、不等式的统一</div><div class="env-body">
<p>一次函数、一元一次方程、一元一次不等式是同一件事的三种视角：</p>
<ul>
<li>解方程 \\(kx + b = 0\\) → 求直线与 x 轴的交点</li>
<li>解不等式 \\(kx + b > 0\\) → 找直线在 x 轴上方的部分</li>
<li>解方程组 → 求两条直线的交点</li>
</ul>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-graph-quadrants',
                    title: '象限分类互动演示',
                    description: '拖动 k 和 b 滑块，观察直线经过哪些象限，验证分类表中的规律。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;
                        var k = 2, b = 1;

                        VizEngine.createSlider(controls, 'k', -5, 5, 2, 0.1, function(v) { k = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -5, 5, 1, 0.1, function(v) { b = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Quadrant labels
                            viz.drawText('I', 4.5, 3.5, viz.colors.muted, 16);
                            viz.drawText('II', -4.5, 3.5, viz.colors.muted, 16);
                            viz.drawText('III', -4.5, -3.5, viz.colors.muted, 16);
                            viz.drawText('IV', 4.5, -3.5, viz.colors.muted, 16);

                            if (Math.abs(k) < 0.01) {
                                // Horizontal line y = b
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                var sy = viz.toScreen(0, b)[1];
                                ctx.moveTo(0, sy);
                                ctx.lineTo(viz.width, sy);
                                ctx.stroke();
                                viz.screenText('k = 0: 不是一次函数', viz.width / 2, viz.height - 15, viz.colors.red, 13);
                            } else {
                                // Draw the line y = kx + b
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                var started = false;
                                for (var px = 0; px < viz.width; px++) {
                                    var x = viz.toMath(px, 0)[0];
                                    var y = k * x + b;
                                    var sy2 = viz.toScreen(0, y)[1];
                                    if (sy2 >= -50 && sy2 <= viz.height + 50) {
                                        if (!started) { ctx.moveTo(px, sy2); started = true; }
                                        else ctx.lineTo(px, sy2);
                                    }
                                }
                                ctx.stroke();

                                // Mark intercepts
                                viz.drawPoint(0, b, viz.colors.green, '(0, ' + b.toFixed(1) + ')', 5);
                                var xInt = -b / k;
                                if (Math.abs(xInt) < 8) {
                                    viz.drawPoint(xInt, 0, viz.colors.orange, '(' + xInt.toFixed(1) + ', 0)', 5);
                                }

                                // Determine quadrants
                                var quads = [];
                                if (k > 0 && b > 0) quads = ['一', '二', '三'];
                                else if (k > 0 && b < 0) quads = ['一', '三', '四'];
                                else if (k > 0 && Math.abs(b) < 0.05) quads = ['一', '三'];
                                else if (k < 0 && b > 0) quads = ['一', '二', '四'];
                                else if (k < 0 && b < 0) quads = ['二', '三', '四'];
                                else if (k < 0 && Math.abs(b) < 0.05) quads = ['二', '四'];
                                var qStr = '经过第' + quads.join('、') + '象限';
                                viz.screenText(qStr, viz.width / 2, viz.height - 15, viz.colors.white, 13);
                            }

                            // Formula
                            var kStr = k.toFixed(1);
                            var bStr = b >= 0 ? ' + ' + b.toFixed(1) : ' - ' + Math.abs(b).toFixed(1);
                            if (Math.abs(b) < 0.01) bStr = '';
                            viz.screenText('y = ' + kStr + 'x' + bStr, viz.width - 110, 25, viz.colors.blue, 15);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-two-lines-relation',
                    title: '两直线平行与相交',
                    description: '分别设置两条直线的 k 和 b。当两条直线斜率相同时观察平行，斜率不同时找交点。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;
                        var k1 = 2, b1 = 1, k2 = -1, b2 = 3;

                        var row1 = document.createElement('div');
                        row1.style.cssText = 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;';
                        var label1 = document.createElement('span');
                        label1.style.cssText = 'font-size:0.78rem;color:#58a6ff;font-weight:bold;min-width:20px;';
                        label1.textContent = 'L\u2081:';
                        row1.appendChild(label1);
                        controls.appendChild(row1);
                        VizEngine.createSlider(row1, 'k\u2081', -5, 5, 2, 0.1, function(v) { k1 = v; draw(); });
                        VizEngine.createSlider(row1, 'b\u2081', -5, 5, 1, 0.1, function(v) { b1 = v; draw(); });

                        var row2 = document.createElement('div');
                        row2.style.cssText = 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;';
                        var label2 = document.createElement('span');
                        label2.style.cssText = 'font-size:0.78rem;color:#f0883e;font-weight:bold;min-width:20px;';
                        label2.textContent = 'L\u2082:';
                        row2.appendChild(label2);
                        controls.appendChild(row2);
                        VizEngine.createSlider(row2, 'k\u2082', -5, 5, -1, 0.1, function(v) { k2 = v; draw(); });
                        VizEngine.createSlider(row2, 'b\u2082', -5, 5, 3, 0.1, function(v) { b2 = v; draw(); });

                        function drawLine(k, b, color) {
                            ctx.strokeStyle = color;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var px = 0; px < viz.width; px++) {
                                var x = viz.toMath(px, 0)[0];
                                var y = k * x + b;
                                var sy = viz.toScreen(0, y)[1];
                                if (sy >= -50 && sy <= viz.height + 50) {
                                    if (!started) { ctx.moveTo(px, sy); started = true; }
                                    else ctx.lineTo(px, sy);
                                }
                            }
                            ctx.stroke();
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            drawLine(k1, b1, viz.colors.blue);
                            drawLine(k2, b2, viz.colors.orange);

                            // Relationship label
                            var relation = '';
                            if (Math.abs(k1 - k2) < 0.01) {
                                if (Math.abs(b1 - b2) < 0.01) {
                                    relation = '两直线重合';
                                } else {
                                    relation = '两直线平行 (k\u2081 = k\u2082, b\u2081 \u2260 b\u2082)';
                                }
                            } else {
                                var ix = (b2 - b1) / (k1 - k2);
                                var iy = k1 * ix + b1;
                                if (Math.abs(ix) < 10 && Math.abs(iy) < 10) {
                                    viz.drawPoint(ix, iy, viz.colors.green, '(' + ix.toFixed(1) + ', ' + iy.toFixed(1) + ')', 6);
                                }
                                relation = '相交于 (' + ix.toFixed(1) + ', ' + iy.toFixed(1) + ')';
                            }

                            viz.screenText(relation, viz.width / 2, viz.height - 15, viz.colors.white, 13);

                            // Legend
                            viz.screenText('L\u2081: y=' + k1.toFixed(1) + 'x+(' + b1.toFixed(1) + ')', 90, 18, viz.colors.blue, 12, 'left');
                            viz.screenText('L\u2082: y=' + k2.toFixed(1) + 'x+(' + b2.toFixed(1) + ')', 90, 34, viz.colors.orange, 12, 'left');
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '用两点法画出一次函数 \\(y = -\\frac{1}{2}x + 3\\) 的图像，并指出它经过哪些象限。',
                    hint: '令 \\(x = 0\\) 和 \\(y = 0\\) 分别求出截距点。',
                    solution: 'y 轴截距 \\((0, 3)\\)，x 轴截距：\\(-\\frac{1}{2}x + 3 = 0\\)，\\(x = 6\\)，即 \\((6, 0)\\)。因为 \\(k = -\\frac{1}{2} < 0\\)，\\(b = 3 > 0\\)，图像经过第一、二、四象限。'
                },
                {
                    question: '一次函数 \\(y = kx + b\\) 的图像经过第二、三、四象限，则 \\(k\\) 和 \\(b\\) 满足什么条件？',
                    hint: '不经过第一象限，经过第三象限。根据分类表查找。',
                    solution: '经过二、三、四象限，说明 \\(k < 0\\)（下降）且 \\(b < 0\\)（截距在下方）。'
                },
                {
                    question: '判断直线 \\(y = 3x + 2\\) 和 \\(y = 3x - 5\\) 的位置关系，并说明理由。',
                    hint: '比较两条直线的斜率。',
                    solution: '斜率 \\(k_1 = k_2 = 3\\)，截距 \\(b_1 = 2 \\neq b_2 = -5\\)，两直线<strong>平行</strong>。'
                },
                {
                    question: '求直线 \\(y = x + 2\\) 和 \\(y = -2x + 8\\) 的交点坐标，以及这两条直线与 x 轴围成的三角形的面积。',
                    hint: '先求交点，再求各直线与 x 轴的交点。',
                    solution: '交点：\\(x + 2 = -2x + 8\\)，\\(3x = 6\\)，\\(x = 2\\)，\\(y = 4\\)，交点为 \\((2, 4)\\)。\\(y = x + 2\\) 与 x 轴交点：\\((-2, 0)\\)。\\(y = -2x + 8\\) 与 x 轴交点：\\((4, 0)\\)。底 \\(= 4 - (-2) = 6\\)，高 \\(= 4\\)。面积 \\(= \\frac{1}{2} \\times 6 \\times 4 = 12\\)。'
                },
                {
                    question: '已知直线 \\(y = kx - 3\\) 与直线 \\(y = 2x + 1\\) 的交点的横坐标为 2，求 \\(k\\) 的值。',
                    hint: '交点在两条直线上，横坐标为 2。先用第二条直线求出交点的纵坐标。',
                    solution: '交点纵坐标：\\(y = 2 \\times 2 + 1 = 5\\)。代入第一条直线：\\(5 = 2k - 3\\)，\\(k = 4\\)。'
                }
            ]
        },

        // ============================================================
        // Section 4: 用一次函数解决问题
        // ============================================================
        {
            id: 'sec-applications',
            title: '用一次函数解决问题',
            content: `
<h2>用一次函数解决问题</h2>

<p>一次函数的价值在于应用。只要两个量之间存在<strong>匀速变化</strong>（每单位时间、每单位数量等的变化量恒定）的关系，就可以用一次函数来建模。本节学习如何从实际问题中提取一次函数模型，并用它来分析和决策。</p>

<h3>行程问题</h3>

<div class="env-block example"><div class="env-title">例 7 行程问题</div><div class="env-body">
<p>甲从 A 地出发去 B 地，速度为 60 km/h。乙在甲出发 1 小时后从 A 地出发，速度为 80 km/h。A、B 两地相距 240 km。</p>
<p>(1) 分别写出甲、乙距 A 地的距离 \\(y\\)（km）与甲出发后时间 \\(x\\)（h）的函数关系式。</p>
<p>(2) 乙何时追上甲？</p>
<p><strong>解</strong>：</p>
<p>(1) 甲：\\(y_1 = 60x\\)（\\(0 \\leq x \\leq 4\\)）</p>
<p>乙比甲迟 1 小时出发：\\(y_2 = 80(x - 1) = 80x - 80\\)（\\(1 \\leq x \\leq 4\\)）</p>
<p>(2) 令 \\(y_1 = y_2\\)：\\(60x = 80x - 80\\)，解得 \\(x = 4\\) h。</p>
<p>即甲出发 4 小时后（此时恰好到达 B 地），乙追上甲。</p>
</div></div>

<p>行程问题的关键是注意每个人的<strong>起始时间</strong>和<strong>有效定义域</strong>。迟出发的人需要用 \\((x - t_0)\\) 来调整时间。</p>

<h3>费用比较问题</h3>

<div class="env-block example"><div class="env-title">例 8 通信套餐比较</div><div class="env-body">
<p>移动公司有两种话费套餐：</p>
<ul>
<li>甲套餐：月租 38 元，通话每分钟 0.1 元</li>
<li>乙套餐：无月租，通话每分钟 0.5 元</li>
</ul>
<p>设每月通话 \\(x\\) 分钟，费用分别为 \\(y_1\\) 和 \\(y_2\\)（元）。</p>
<p>甲：\\(y_1 = 0.1x + 38\\)</p>
<p>乙：\\(y_2 = 0.5x\\)</p>
<p>令 \\(y_1 = y_2\\)：\\(0.1x + 38 = 0.5x\\)，解得 \\(x = 95\\) 分钟。</p>
<p>结论：通话不超过 95 分钟，选乙套餐；超过 95 分钟，选甲套餐。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-cost-comparison"></div>

<h3>方案比较的一般方法</h3>

<div class="env-block definition"><div class="env-title">方法：用一次函数比较方案</div><div class="env-body">
<ol>
<li>对每个方案，写出费用（或其他指标）关于自变量的一次函数</li>
<li>令两个函数值相等，求出临界点（交点的横坐标）</li>
<li>在临界点两侧分别比较大小，给出分段结论</li>
<li>注意定义域：自变量的实际取值范围可能排除某些区域</li>
</ol>
</div></div>

<h3>从图像中提取信息</h3>

<div class="env-block example"><div class="env-title">例 9 读图建模</div><div class="env-body">
<p>蜡烛点燃后，剩余长度 \\(y\\)（cm）与燃烧时间 \\(x\\)（min）的关系如图所示（图像为一条线段，经过点 \\((0, 20)\\) 和 \\((50, 0)\\)）。</p>
<p>(1) 求 \\(y\\) 与 \\(x\\) 的函数关系式；</p>
<p>(2) 点燃 30 分钟后蜡烛还剩多长？</p>
<p><strong>解</strong>：</p>
<p>(1) 由两点 \\((0, 20)\\) 和 \\((50, 0)\\)，用待定系数法：\\(b = 20\\)，\\(k = \\dfrac{0 - 20}{50 - 0} = -\\dfrac{2}{5}\\)。</p>
<p>\\(y = -\\dfrac{2}{5}x + 20\\)（\\(0 \\leq x \\leq 50\\)）</p>
<p>(2) \\(y = -\\dfrac{2}{5} \\times 30 + 20 = -12 + 20 = 8\\) cm。</p>
</div></div>

<div class="env-block warning"><div class="env-title">注意</div><div class="env-body">
<p>实际问题中，自变量 \\(x\\) 通常有取值限制。例如时间 \\(x \\geq 0\\)，数量为正整数，长度不能为负等。写出函数后，务必注明<strong>定义域</strong>。忘写定义域是常见的失分点。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">建模思路</div><div class="env-body">
<p>遇到应用题时，先问自己三个问题：(1) 自变量和因变量分别是什么？(2) 变化是匀速的吗？（如果是，就用一次函数）(3) 自变量的范围是什么？抓住这三点，建模就水到渠成。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-cost-comparison',
                    title: '方案比较：两条直线的交点',
                    description: '调整两个方案的参数（月租和单价），观察临界点如何移动。交点左侧选哪个方案更划算，右侧又如何？',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;
                        var fixedA = 38, rateA = 0.1, fixedB = 0, rateB = 0.5;

                        // Use custom origin at bottom-left
                        viz.originX = 70;
                        viz.originY = viz.height - 50;

                        var row1 = document.createElement('div');
                        row1.style.cssText = 'display:flex;gap:6px;align-items:center;flex-wrap:wrap;';
                        var la = document.createElement('span');
                        la.style.cssText = 'font-size:0.78rem;color:#58a6ff;font-weight:bold;';
                        la.textContent = '甲:';
                        row1.appendChild(la);
                        controls.appendChild(row1);
                        VizEngine.createSlider(row1, '月租', 0, 80, 38, 1, function(v) { fixedA = v; draw(); });
                        VizEngine.createSlider(row1, '单价', 0, 1, 0.1, 0.05, function(v) { rateA = v; draw(); });

                        var row2 = document.createElement('div');
                        row2.style.cssText = 'display:flex;gap:6px;align-items:center;flex-wrap:wrap;';
                        var lb = document.createElement('span');
                        lb.style.cssText = 'font-size:0.78rem;color:#f0883e;font-weight:bold;';
                        lb.textContent = '乙:';
                        row2.appendChild(lb);
                        controls.appendChild(row2);
                        VizEngine.createSlider(row2, '月租', 0, 80, 0, 1, function(v) { fixedB = v; draw(); });
                        VizEngine.createSlider(row2, '单价', 0, 1, 0.5, 0.05, function(v) { rateB = v; draw(); });

                        function draw() {
                            viz.clear();

                            // Background
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, 0, viz.width, viz.height);

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            var xMax = 200, yMax = 120;
                            var xScale = (viz.width - 90) / xMax;
                            var yScale = (viz.height - 70) / yMax;

                            for (var gx = 0; gx <= xMax; gx += 20) {
                                var sx = 70 + gx * xScale;
                                ctx.beginPath(); ctx.moveTo(sx, 20); ctx.lineTo(sx, viz.height - 50); ctx.stroke();
                            }
                            for (var gy = 0; gy <= yMax; gy += 20) {
                                var sy = viz.height - 50 - gy * yScale;
                                ctx.beginPath(); ctx.moveTo(70, sy); ctx.lineTo(viz.width - 20, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(70, 20); ctx.lineTo(70, viz.height - 50); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(70, viz.height - 50); ctx.lineTo(viz.width - 20, viz.height - 50); ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.muted;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var lx = 0; lx <= xMax; lx += 40) {
                                ctx.fillText(lx, 70 + lx * xScale, viz.height - 35);
                            }
                            ctx.textAlign = 'right';
                            for (var ly = 0; ly <= yMax; ly += 20) {
                                ctx.fillText(ly, 64, viz.height - 50 - ly * yScale + 4);
                            }

                            viz.screenText('通话 (分钟)', viz.width / 2, viz.height - 10, viz.colors.muted, 11);
                            viz.screenText('费用 (元)', 35, 15, viz.colors.muted, 11);

                            // Draw plan A
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= xMax; i++) {
                                var yA = rateA * i + fixedA;
                                var px = 70 + i * xScale;
                                var py = viz.height - 50 - yA * yScale;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Draw plan B
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var j = 0; j <= xMax; j++) {
                                var yB = rateB * j + fixedB;
                                var px2 = 70 + j * xScale;
                                var py2 = viz.height - 50 - yB * yScale;
                                if (j === 0) ctx.moveTo(px2, py2);
                                else ctx.lineTo(px2, py2);
                            }
                            ctx.stroke();

                            // Intersection
                            var dRate = rateA - rateB;
                            if (Math.abs(dRate) > 0.001) {
                                var ix = (fixedB - fixedA) / dRate;
                                var iy = rateA * ix + fixedA;
                                if (ix >= 0 && ix <= xMax && iy >= 0 && iy <= yMax) {
                                    var isx = 70 + ix * xScale;
                                    var isy = viz.height - 50 - iy * yScale;
                                    ctx.fillStyle = viz.colors.green;
                                    ctx.beginPath();
                                    ctx.arc(isx, isy, 6, 0, Math.PI * 2);
                                    ctx.fill();
                                    viz.screenText(Math.round(ix) + ' 分钟', isx, isy - 14, viz.colors.green, 12);

                                    // Dashed vertical
                                    ctx.strokeStyle = viz.colors.green;
                                    ctx.lineWidth = 1;
                                    ctx.setLineDash([4, 4]);
                                    ctx.beginPath();
                                    ctx.moveTo(isx, isy);
                                    ctx.lineTo(isx, viz.height - 50);
                                    ctx.stroke();
                                    ctx.setLineDash([]);

                                    // Region labels
                                    if (rateA < rateB) {
                                        viz.screenText('选乙', 70 + (ix / 2) * xScale, viz.height - 50 - (iy / 2) * yScale - 20, viz.colors.orange, 11);
                                        viz.screenText('选甲', 70 + ((ix + xMax) / 2) * xScale, viz.height - 50 - iy * yScale - 30, viz.colors.blue, 11);
                                    } else {
                                        viz.screenText('选甲', 70 + (ix / 2) * xScale, viz.height - 50 - (iy / 2) * yScale - 20, viz.colors.blue, 11);
                                        viz.screenText('选乙', 70 + ((ix + xMax) / 2) * xScale, viz.height - 50 - iy * yScale - 30, viz.colors.orange, 11);
                                    }
                                }
                            }

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(viz.width - 170, 30, 12, 12);
                            viz.screenText('甲: ' + fixedA + '+' + rateA.toFixed(2) + 'x', viz.width - 100, 36, viz.colors.blue, 11);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(viz.width - 170, 48, 12, 12);
                            viz.screenText('乙: ' + fixedB + '+' + rateB.toFixed(2) + 'x', viz.width - 100, 54, viz.colors.orange, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '小明骑车从家出发前往 15 km 外的图书馆，速度为 12 km/h。(1) 写出小明距图书馆距离 \\(y\\)（km）与时间 \\(x\\)（h）的函数关系式；(2) 骑行 0.5 小时后还剩多远？',
                    hint: '距离在减少，所以 \\(k < 0\\)。注意定义域。',
                    solution: '(1) \\(y = 15 - 12x = -12x + 15\\)（\\(0 \\leq x \\leq 1.25\\)）。(2) \\(y = -12 \\times 0.5 + 15 = 9\\) km。'
                },
                {
                    question: '一水池有 500 升水，打开排水阀后每分钟排出 8 升。(1) 写出水池中剩余水量 \\(y\\)（升）与排水时间 \\(x\\)（分）的函数关系；(2) 多久后水池排空？(3) 排水 40 分钟后剩余多少水？',
                    hint: '排水使水量减少，定义域上界由 \\(y \\geq 0\\) 确定。',
                    solution: '(1) \\(y = -8x + 500\\)（\\(0 \\leq x \\leq 62.5\\)）。(2) 令 \\(y = 0\\)：\\(x = 62.5\\) 分。(3) \\(y = -8 \\times 40 + 500 = 180\\) 升。'
                },
                {
                    question: '甲公司快递费：首重 1 kg 内 10 元，续重每 kg 加 3 元。乙公司：不分段，每 kg 收 5 元。设寄送重量为 \\(x\\) kg（\\(x \\geq 1\\)），何时甲公司更便宜？',
                    hint: '先写出两家公司的费用函数，再比较。',
                    solution: '甲：\\(y_1 = 3(x-1) + 10 = 3x + 7\\)。乙：\\(y_2 = 5x\\)。令 \\(y_1 = y_2\\)：\\(3x + 7 = 5x\\)，\\(x = 3.5\\) kg。当 \\(x > 3.5\\) kg 时甲更便宜，\\(x < 3.5\\) kg 时乙更便宜。'
                },
                {
                    question: '某商品原价 200 元。甲商场打八折销售，乙商场满 100 减 30。设购买 \\(x\\) 件（\\(x \\geq 1\\)），哪家更划算？',
                    hint: '甲价格 \\(= 200 \\times 0.8 \\times x\\)。乙的"满 100 减 30"意味着每 100 元减 30 元，即七折。',
                    solution: '甲：\\(y_1 = 160x\\)。乙：每件 200 元，满 100 减 30，相当于 \\(y_2 = 200x - 30 \\times \\lfloor\\frac{200x}{100}\\rfloor = 200x - 60x = 140x\\)。实际上乙每件只需 140 元。因此乙商场始终更划算（\\(140x < 160x\\)）。'
                },
                {
                    question: '直线 \\(y = -\\frac{3}{5}x + 12\\) 与两坐标轴围成的三角形面积是多少？',
                    hint: '求两个截距点。',
                    solution: 'y 轴截距 \\((0, 12)\\)。x 轴截距：\\(-\\frac{3}{5}x + 12 = 0\\)，\\(x = 20\\)，即 \\((20, 0)\\)。面积 \\(= \\frac{1}{2} \\times 20 \\times 12 = 120\\)。'
                }
            ]
        }
    ]
});
