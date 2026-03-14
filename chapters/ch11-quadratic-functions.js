// === Chapter 11: 二次函数 (Quadratic Functions) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch11',
    number: 11,
    title: '二次函数',
    subtitle: '抛物线的变换与应用',
    sections: [
        // ============================================================
        // Section 1: 二次函数 y=ax²
        // ============================================================
        {
            id: 'sec-basic',
            title: '二次函数y=ax²',
            content: `
<h2>二次函数 \\(y = ax^2\\)</h2>

<p>我们已经学习了正比例函数 \\(y = kx\\) 和一次函数 \\(y = kx + b\\)，它们的图像都是直线。现在，我们将认识一种图像是曲线的函数，它在自然界和工程中无处不在：从篮球的飞行轨迹到拱桥的弧线，从喷泉的水柱到卫星天线的形状。</p>

<p>观察一个简单的实验：将一个小球从斜面上滚下，记录它在不同时刻走过的距离。实验发现，路程 \\(s\\) 与时间 \\(t\\) 之间不是线性关系，而是 \\(s = 2t^2\\)。这里出现了自变量的<strong>平方</strong>，这就是二次函数。</p>

<div class="env-block definition"><div class="env-title">定义 11.1 二次函数</div><div class="env-body">
<p>一般地，形如</p>
\\[y = ax^2 + bx + c \\quad (a \\neq 0)\\]
<p>的函数叫做<strong>二次函数</strong>，其中 \\(a, b, c\\) 是常数，\\(a\\) 叫做<strong>二次项系数</strong>，\\(b\\) 叫做<strong>一次项系数</strong>，\\(c\\) 叫做<strong>常数项</strong>。</p>
<p>注意：\\(a \\neq 0\\) 是必要条件。若 \\(a = 0\\)，则退化为一次函数或常数函数。</p>
</div></div>

<p>最简单的二次函数是 \\(y = ax^2\\)（即 \\(b = 0, c = 0\\)）。它的图像叫做<strong>抛物线</strong>，顶点在原点，对称轴是 y 轴。我们先研究这个最基本的形式，理解系数 \\(a\\) 的作用。</p>

<div class="env-block theorem"><div class="env-title">性质 11.1 \\(y = ax^2\\) 的图像特征</div><div class="env-body">
<p>二次函数 \\(y = ax^2\\)（\\(a \\neq 0\\)）的图像是一条<strong>抛物线</strong>：</p>
<ul>
<li><strong>顶点</strong>在原点 \\((0, 0)\\)</li>
<li><strong>对称轴</strong>是 y 轴（即直线 \\(x = 0\\)）</li>
<li>当 \\(a > 0\\) 时，抛物线<strong>开口向上</strong>，顶点是最低点，函数有<strong>最小值</strong> \\(0\\)</li>
<li>当 \\(a < 0\\) 时，抛物线<strong>开口向下</strong>，顶点是最高点，函数有<strong>最大值</strong> \\(0\\)</li>
<li>\\(|a|\\) 越大，抛物线开口越<strong>窄</strong>（越"瘦"）；\\(|a|\\) 越小，开口越<strong>宽</strong>（越"胖"）</li>
</ul>
</div></div>

<div class="viz-placeholder" data-viz="viz-basic-parabola"></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>系数 \\(a\\) 对抛物线的影响可以这样理解：\\(a\\) 的正负决定"碗口朝上还是朝下"，\\(|a|\\) 的大小决定"碗有多深"。\\(a = 1\\) 时是"标准碗"，\\(a = 2\\) 时碗更窄更深，\\(a = 0.5\\) 时碗更宽更浅。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 1 列表描点画图</div><div class="env-body">
<p>画出 \\(y = x^2\\) 和 \\(y = -x^2\\) 的图像。</p>
<p>列表：</p>
<table style="width:100%;border-collapse:collapse;margin:8px 0;">
<tr style="border-bottom:1px solid #30363d;"><td style="padding:4px;">\\(x\\)</td><td style="padding:4px;">-3</td><td style="padding:4px;">-2</td><td style="padding:4px;">-1</td><td style="padding:4px;">0</td><td style="padding:4px;">1</td><td style="padding:4px;">2</td><td style="padding:4px;">3</td></tr>
<tr style="border-bottom:1px solid #30363d;"><td style="padding:4px;">\\(y = x^2\\)</td><td style="padding:4px;">9</td><td style="padding:4px;">4</td><td style="padding:4px;">1</td><td style="padding:4px;">0</td><td style="padding:4px;">1</td><td style="padding:4px;">4</td><td style="padding:4px;">9</td></tr>
<tr><td style="padding:4px;">\\(y = -x^2\\)</td><td style="padding:4px;">-9</td><td style="padding:4px;">-4</td><td style="padding:4px;">-1</td><td style="padding:4px;">0</td><td style="padding:4px;">-1</td><td style="padding:4px;">-4</td><td style="padding:4px;">-9</td></tr>
</table>
<p>观察：两条抛物线关于 x 轴对称。\\(y = x^2\\) 开口向上，\\(y = -x^2\\) 开口向下。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 2 比较开口大小</div><div class="env-body">
<p>比较 \\(y = 2x^2\\)、\\(y = x^2\\)、\\(y = \\frac{1}{2}x^2\\) 三条抛物线的开口大小。</p>
<p><strong>解</strong>：三条抛物线的 \\(|a|\\) 分别为 2、1、\\(\\frac{1}{2}\\)。因为 \\(2 > 1 > \\frac{1}{2}\\)，所以开口大小为：</p>
<p>\\(y = 2x^2\\) 最窄，\\(y = x^2\\) 居中，\\(y = \\frac{1}{2}x^2\\) 最宽。</p>
</div></div>

<div class="env-block warning"><div class="env-title">常见错误</div><div class="env-body">
<p>不要把"\\(|a|\\) 越大，开口越窄"记反了。可以代入具体值验证：当 \\(x = 1\\) 时，\\(y = 2 \\times 1^2 = 2\\) 比 \\(y = \\frac{1}{2} \\times 1^2 = 0.5\\) 更大，说明 \\(a = 2\\) 的抛物线在同一 \\(x\\) 处"更高"（离 x 轴更远），因此开口更窄。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-basic-parabola',
                    title: '二次函数 y = ax²',
                    description: '拖动滑块改变 a 的值，观察抛物线的开口方向和大小如何变化。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;
                        var a = 1;

                        VizEngine.createSlider(controls, 'a', -3, 3, 1, 0.1, function(v) { a = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            if (Math.abs(a) < 0.01) {
                                viz.screenText('a = 0: 不是二次函数', viz.width / 2, viz.height / 2, viz.colors.muted, 14);
                                return;
                            }

                            // Draw parabola y = ax²
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var px = 0; px < viz.width; px++) {
                                var x = viz.toMath(px, 0)[0];
                                var y = a * x * x;
                                var sy = viz.toScreen(0, y)[1];
                                if (sy < -100 || sy > viz.height + 100) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, sy); started = true; }
                                else ctx.lineTo(px, sy);
                            }
                            ctx.stroke();

                            // Mark vertex at origin
                            viz.drawPoint(0, 0, viz.colors.green, '顶点(0,0)', 6);

                            // Draw axis of symmetry (y-axis is already drawn, just label)
                            viz.screenText('对称轴: x = 0', viz.width - 90, 50, viz.colors.teal, 11);

                            // Mark points at x = 1 and x = -1 to show symmetry
                            var y1 = a * 1;
                            if (Math.abs(y1) < 8) {
                                viz.drawPoint(1, y1, viz.colors.orange, '(1, ' + y1.toFixed(1) + ')', 4);
                                viz.drawPoint(-1, y1, viz.colors.orange, '(-1, ' + y1.toFixed(1) + ')', 4);
                                // Dashed symmetry lines
                                viz.drawSegment(-1, y1, 1, y1, viz.colors.teal, 1, true);
                            }

                            // Label
                            var aStr = a.toFixed(1);
                            viz.screenText('y = ' + aStr + 'x\u00B2', viz.width - 90, 25, viz.colors.blue, 15);

                            // Info about opening
                            var info = a > 0 ? '\u5F00\u53E3\u5411\u4E0A, \u6709\u6700\u5C0F\u503C 0' : '\u5F00\u53E3\u5411\u4E0B, \u6709\u6700\u5927\u503C 0';
                            info += ' | |a|=' + Math.abs(a).toFixed(1);
                            viz.screenText(info, viz.width / 2, viz.height - 15, viz.colors.muted, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '下列函数中哪些是二次函数？(1) \\(y = 3x^2\\); (2) \\(y = x^2 + 1\\); (3) \\(y = x^3\\); (4) \\(y = -\\frac{1}{2}x^2\\); (5) \\(y = (x+1)^2 - x^2\\)',
                    hint: '二次函数要求自变量的最高次数为 2，且二次项系数 \\(a \\neq 0\\)。',
                    solution: '(1) 是，\\(a = 3\\)；(2) 是，\\(a = 1, b = 0, c = 1\\)；(3) 不是，最高次为 3；(4) 是，\\(a = -\\frac{1}{2}\\)；(5) 展开得 \\(y = 2x + 1\\)，不是二次函数（二次项消掉了）。'
                },
                {
                    question: '已知 \\(y = (m-1)x^{m^2+1}\\) 是二次函数，求 \\(m\\) 的值。',
                    hint: '需要 \\(x\\) 的指数为 2，且系数 \\(m - 1 \\neq 0\\)。',
                    solution: '需要 \\(m^2 + 1 = 2\\)，即 \\(m^2 = 1\\)，\\(m = \\pm 1\\)。又需要 \\(m - 1 \\neq 0\\)，所以 \\(m \\neq 1\\)。因此 \\(m = -1\\)。'
                },
                {
                    question: '抛物线 \\(y = 3x^2\\) 和 \\(y = -3x^2\\) 有什么关系？它们的顶点和对称轴分别是什么？',
                    hint: '比较 \\(a\\) 的正负和绝对值。',
                    solution: '两条抛物线关于 x 轴对称。\\(y = 3x^2\\) 开口向上，\\(y = -3x^2\\) 开口向下，开口大小相同（\\(|a| = 3\\)）。顶点都是 \\((0, 0)\\)，对称轴都是 y 轴。'
                },
                {
                    question: '将 \\(y = x^2\\)、\\(y = 3x^2\\)、\\(y = \\frac{1}{3}x^2\\) 的开口从窄到宽排列。',
                    hint: '\\(|a|\\) 越大，开口越窄。',
                    solution: '\\(|a|\\) 从大到小：\\(3 > 1 > \\frac{1}{3}\\)。所以从窄到宽依次为：\\(y = 3x^2\\)、\\(y = x^2\\)、\\(y = \\frac{1}{3}x^2\\)。'
                },
                {
                    question: '若抛物线 \\(y = ax^2\\) 经过点 \\((2, 12)\\)，求 \\(a\\) 的值，并判断该抛物线开口方向。',
                    hint: '将点代入 \\(y = ax^2\\)。',
                    solution: '代入 \\((2, 12)\\)：\\(12 = a \\times 4\\)，\\(a = 3\\)。因为 \\(a = 3 > 0\\)，开口向上。'
                }
            ]
        },

        // ============================================================
        // Section 2: 二次函数 y=a(x-h)²+k（顶点式）
        // ============================================================
        {
            id: 'sec-vertex',
            title: '二次函数y=a(x-h)²+k',
            content: `
<h2>二次函数 \\(y = a(x-h)^2 + k\\)</h2>

<p>我们已经知道 \\(y = ax^2\\) 的图像是以原点为顶点的抛物线。那么，如何将这条抛物线移动到其他位置？答案是<strong>平移变换</strong>。正如一次函数 \\(y = kx\\) 通过加上常数 \\(b\\) 变成 \\(y = kx + b\\)（图像上下平移），二次函数也可以通过类似的方法进行平移。</p>

<h3>上下平移：\\(y = ax^2 + k\\)</h3>

<p>在 \\(y = ax^2\\) 的基础上加上常数 \\(k\\)，得到 \\(y = ax^2 + k\\)。这相当于将抛物线沿 y 轴方向平移：\\(k > 0\\) 时向上移，\\(k < 0\\) 时向下移。移动后顶点变为 \\((0, k)\\)，对称轴仍为 y 轴。</p>

<h3>左右平移：\\(y = a(x-h)^2\\)</h3>

<p>将 \\(x\\) 替换为 \\(x - h\\)，得到 \\(y = a(x-h)^2\\)。这相当于将抛物线沿 x 轴方向平移：\\(h > 0\\) 时向<strong>右</strong>移，\\(h < 0\\) 时向<strong>左</strong>移。移动后顶点变为 \\((h, 0)\\)，对称轴变为 \\(x = h\\)。</p>

<div class="env-block warning"><div class="env-title">常见错误</div><div class="env-body">
<p>左右平移的方向容易搞反！记住口诀："<strong>左加右减</strong>"，指的是括号内的符号。\\(y = a(x - 3)^2\\) 是向右移 3 个单位（减 3），而 \\(y = a(x + 2)^2 = a(x - (-2))^2\\) 是向左移 2 个单位。</p>
</div></div>

<h3>综合平移：顶点式</h3>

<div class="env-block definition"><div class="env-title">定义 11.2 顶点式</div><div class="env-body">
<p>二次函数</p>
\\[y = a(x - h)^2 + k \\quad (a \\neq 0)\\]
<p>叫做二次函数的<strong>顶点式</strong>。其中：</p>
<ul>
<li><strong>顶点坐标</strong>为 \\((h, k)\\)</li>
<li><strong>对称轴</strong>为直线 \\(x = h\\)</li>
<li>\\(a\\) 决定开口方向和大小（与 \\(y = ax^2\\) 相同）</li>
</ul>
<p>该抛物线可以看作 \\(y = ax^2\\) 向右平移 \\(h\\) 个单位、再向上平移 \\(k\\) 个单位得到的（当 \\(h < 0\\) 或 \\(k < 0\\) 时，实际方向相反）。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-parabola-transform"></div>

<div class="env-block example"><div class="env-title">例 3 确定顶点和对称轴</div><div class="env-body">
<p>写出下列二次函数的顶点坐标和对称轴：</p>
<p>(1) \\(y = 2(x - 1)^2 + 3\\)：顶点 \\((1, 3)\\)，对称轴 \\(x = 1\\)</p>
<p>(2) \\(y = -(x + 2)^2 - 1\\)：即 \\(y = -(x - (-2))^2 + (-1)\\)，顶点 \\((-2, -1)\\)，对称轴 \\(x = -2\\)</p>
<p>(3) \\(y = 3(x - 4)^2\\)：顶点 \\((4, 0)\\)，对称轴 \\(x = 4\\)</p>
<p>(4) \\(y = -x^2 + 5\\)：即 \\(y = -(x - 0)^2 + 5\\)，顶点 \\((0, 5)\\)，对称轴 \\(x = 0\\)（即 y 轴）</p>
</div></div>

<div class="env-block example"><div class="env-title">例 4 平移变换</div><div class="env-body">
<p>将抛物线 \\(y = 2x^2\\) 平移得到 \\(y = 2(x - 3)^2 + 1\\)，描述平移过程。</p>
<p><strong>解</strong>：原抛物线 \\(y = 2x^2\\) 的顶点在 \\((0, 0)\\)。目标抛物线的顶点在 \\((3, 1)\\)。</p>
<p>因此，将原抛物线<strong>向右平移 3 个单位，再向上平移 1 个单位</strong>。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 11.2 顶点式的增减性</div><div class="env-body">
<p>二次函数 \\(y = a(x-h)^2 + k\\)：</p>
<ul>
<li>当 \\(a > 0\\) 时：在 \\(x < h\\) 时 \\(y\\) 随 \\(x\\) 增大而<strong>减小</strong>；在 \\(x > h\\) 时 \\(y\\) 随 \\(x\\) 增大而<strong>增大</strong>。最小值为 \\(k\\)，在 \\(x = h\\) 时取得</li>
<li>当 \\(a < 0\\) 时：在 \\(x < h\\) 时 \\(y\\) 随 \\(x\\) 增大而<strong>增大</strong>；在 \\(x > h\\) 时 \\(y\\) 随 \\(x\\) 增大而<strong>减小</strong>。最大值为 \\(k\\)，在 \\(x = h\\) 时取得</li>
</ul>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>顶点式 \\(y = a(x-h)^2 + k\\) 的三个参数各管各的：\\(a\\) 管"形状"（开口方向和宽窄），\\(h\\) 管"左右位置"，\\(k\\) 管"上下位置"。记住这个分工，就能快速读出抛物线的全部信息。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-parabola-transform',
                    title: '抛物线变换器 y = a(x-h)\u00B2+k',
                    description: '拖动 a, h, k 三个滑块，观察抛物线的形状和位置变化。顶点和对称轴会自动标注。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;
                        var a = 1, h = 0, k = 0;

                        VizEngine.createSlider(controls, 'a', -3, 3, 1, 0.1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'h', -5, 5, 0, 0.1, function(v) { h = v; draw(); });
                        VizEngine.createSlider(controls, 'k', -5, 5, 0, 0.1, function(v) { k = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            if (Math.abs(a) < 0.01) {
                                viz.screenText('a = 0: \u4E0D\u662F\u4E8C\u6B21\u51FD\u6570', viz.width / 2, viz.height / 2, viz.colors.muted, 14);
                                return;
                            }

                            // Draw reference parabola y = ax² in dashed gray
                            ctx.save();
                            ctx.strokeStyle = viz.colors.muted;
                            ctx.setLineDash([5, 5]);
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            var started = false;
                            for (var px = 0; px < viz.width; px++) {
                                var x = viz.toMath(px, 0)[0];
                                var y = a * x * x;
                                var sy = viz.toScreen(0, y)[1];
                                if (sy < -100 || sy > viz.height + 100) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, sy); started = true; }
                                else ctx.lineTo(px, sy);
                            }
                            ctx.stroke();
                            ctx.restore();

                            // Draw transformed parabola y = a(x-h)² + k
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            started = false;
                            for (var px2 = 0; px2 < viz.width; px2++) {
                                var x2 = viz.toMath(px2, 0)[0];
                                var y2 = a * (x2 - h) * (x2 - h) + k;
                                var sy2 = viz.toScreen(0, y2)[1];
                                if (sy2 < -100 || sy2 > viz.height + 100) { started = false; continue; }
                                if (!started) { ctx.moveTo(px2, sy2); started = true; }
                                else ctx.lineTo(px2, sy2);
                            }
                            ctx.stroke();

                            // Draw axis of symmetry x = h
                            var axisScreenX = viz.toScreen(h, 0)[0];
                            if (axisScreenX > 0 && axisScreenX < viz.width) {
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 1;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath();
                                ctx.moveTo(axisScreenX, 0);
                                ctx.lineTo(axisScreenX, viz.height);
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Mark vertex
                            viz.drawPoint(h, k, viz.colors.orange, '\u9876\u70B9(' + h.toFixed(1) + ', ' + k.toFixed(1) + ')', 6);

                            // Formula label
                            var hStr = h >= 0 ? '(x - ' + h.toFixed(1) + ')' : '(x + ' + Math.abs(h).toFixed(1) + ')';
                            if (Math.abs(h) < 0.01) hStr = 'x';
                            var kStr = k >= 0 ? ' + ' + k.toFixed(1) : ' - ' + Math.abs(k).toFixed(1);
                            if (Math.abs(k) < 0.01) kStr = '';
                            var sqStr = (Math.abs(h) < 0.01) ? 'x\u00B2' : hStr + '\u00B2';
                            viz.screenText('y = ' + a.toFixed(1) + sqStr + kStr, viz.width / 2, 20, viz.colors.blue, 14);

                            // Info
                            var direction = a > 0 ? '\u5F00\u53E3\u5411\u4E0A' : '\u5F00\u53E3\u5411\u4E0B';
                            viz.screenText(direction + ' | \u5BF9\u79F0\u8F74: x = ' + h.toFixed(1), viz.width / 2, viz.height - 15, viz.colors.muted, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '写出 \\(y = -3(x + 1)^2 + 4\\) 的顶点坐标、对称轴和开口方向。',
                    hint: '将 \\(x + 1\\) 写成 \\(x - (-1)\\) 的形式。',
                    solution: '\\(y = -3(x - (-1))^2 + 4\\)，所以顶点为 \\((-1, 4)\\)，对称轴为 \\(x = -1\\)，因为 \\(a = -3 < 0\\)，开口向下。'
                },
                {
                    question: '将抛物线 \\(y = -2x^2\\) 先向左平移 3 个单位，再向下平移 4 个单位，写出平移后的函数解析式。',
                    hint: '向左平移 3 个单位：\\(x\\) 替换为 \\(x + 3\\)；向下平移 4 个单位：减去 4。',
                    solution: '向左平移 3 个单位：\\(y = -2(x + 3)^2\\)。再向下平移 4 个单位：\\(y = -2(x + 3)^2 - 4\\)。顶点从 \\((0, 0)\\) 移到 \\((-3, -4)\\)。'
                },
                {
                    question: '抛物线 \\(y = \\frac{1}{2}(x - 2)^2 + 1\\) 与 \\(y = \\frac{1}{2}x^2\\) 的形状相同吗？如何由后者得到前者？',
                    hint: '比较两条抛物线的 \\(a\\) 值。',
                    solution: '两条抛物线的 \\(a\\) 值都是 \\(\\frac{1}{2}\\)，形状完全相同。将 \\(y = \\frac{1}{2}x^2\\) 向右平移 2 个单位、再向上平移 1 个单位即可。'
                },
                {
                    question: '二次函数 \\(y = 2(x-1)^2 - 3\\) 在 \\(x < 1\\) 时，\\(y\\) 随 \\(x\\) 如何变化？该函数的最小值是多少？',
                    hint: '\\(a = 2 > 0\\)，对称轴为 \\(x = 1\\)。',
                    solution: '因为 \\(a = 2 > 0\\)，开口向上。在对称轴 \\(x = 1\\) 左侧（即 \\(x < 1\\)），\\(y\\) 随 \\(x\\) 增大而减小。最小值为 \\(k = -3\\)，在 \\(x = 1\\) 时取得。'
                },
                {
                    question: '已知抛物线 \\(y = a(x - h)^2 + k\\) 的顶点为 \\((3, -2)\\)，且经过点 \\((1, 6)\\)，求解析式。',
                    hint: '先由顶点写出 \\(h, k\\)，再代入已知点求 \\(a\\)。',
                    solution: '由顶点 \\((3, -2)\\) 知 \\(h = 3, k = -2\\)，所以 \\(y = a(x - 3)^2 - 2\\)。代入 \\((1, 6)\\)：\\(6 = a(1-3)^2 - 2 = 4a - 2\\)，解得 \\(a = 2\\)。所以 \\(y = 2(x-3)^2 - 2\\)。'
                }
            ]
        },

        // ============================================================
        // Section 3: 二次函数 y=ax²+bx+c（一般式）
        // ============================================================
        {
            id: 'sec-general',
            title: '二次函数y=ax²+bx+c',
            content: `
<h2>二次函数 \\(y = ax^2 + bx + c\\)</h2>

<p>顶点式 \\(y = a(x-h)^2 + k\\) 直接告诉了我们顶点和对称轴，非常直观。但在很多实际问题中，二次函数常以<strong>一般式</strong> \\(y = ax^2 + bx + c\\) 的形式出现。我们需要学会如何在两种形式之间转换。</p>

<h3>配方法：一般式化顶点式</h3>

<div class="env-block definition"><div class="env-title">方法：配方法</div><div class="env-body">
<p>将 \\(y = ax^2 + bx + c\\) 化为顶点式的步骤：</p>
<ol>
<li>提取二次项系数 \\(a\\)：\\(y = a\\left(x^2 + \\frac{b}{a}x\\right) + c\\)</li>
<li>括号内配方（加上并减去一次项系数一半的平方）：</li>
</ol>
\\[y = a\\left(x^2 + \\frac{b}{a}x + \\frac{b^2}{4a^2} - \\frac{b^2}{4a^2}\\right) + c\\]
\\[= a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2}{4a} + c\\]
\\[= a\\left(x + \\frac{b}{2a}\\right)^2 + \\frac{4ac - b^2}{4a}\\]
</div></div>

<div class="env-block theorem"><div class="env-title">定理 11.1 一般式的顶点与对称轴</div><div class="env-body">
<p>二次函数 \\(y = ax^2 + bx + c\\)（\\(a \\neq 0\\)）的：</p>
<ul>
<li><strong>对称轴</strong>：\\(x = -\\dfrac{b}{2a}\\)</li>
<li><strong>顶点坐标</strong>：\\(\\left(-\\dfrac{b}{2a},\\; \\dfrac{4ac - b^2}{4a}\\right)\\)</li>
</ul>
<p>记忆技巧：对称轴公式 \\(x = -\\dfrac{b}{2a}\\) 是最常用的公式之一，务必牢记。顶点的 y 坐标可以将 \\(x = -\\dfrac{b}{2a}\\) 代入原函数求得，不必死记。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-completing-square"></div>

<div class="env-block example"><div class="env-title">例 5 配方实练</div><div class="env-body">
<p>将 \\(y = 2x^2 - 8x + 5\\) 化为顶点式，并求顶点和对称轴。</p>
<p><strong>解</strong>：</p>
<p>\\(y = 2(x^2 - 4x) + 5\\)</p>
<p>\\(= 2(x^2 - 4x + 4 - 4) + 5\\)</p>
<p>\\(= 2(x - 2)^2 - 8 + 5\\)</p>
<p>\\(= 2(x - 2)^2 - 3\\)</p>
<p>顶点为 \\((2, -3)\\)，对称轴为 \\(x = 2\\)。</p>
<p><strong>验证</strong>：\\(-\\dfrac{b}{2a} = -\\dfrac{-8}{2 \\times 2} = 2\\) ，与配方结果一致。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 6 配方求最值</div><div class="env-body">
<p>将 \\(y = -x^2 + 6x - 4\\) 化为顶点式，并指出函数的最大值。</p>
<p><strong>解</strong>：</p>
<p>\\(y = -(x^2 - 6x) - 4\\)</p>
<p>\\(= -(x^2 - 6x + 9 - 9) - 4\\)</p>
<p>\\(= -(x - 3)^2 + 9 - 4\\)</p>
<p>\\(= -(x - 3)^2 + 5\\)</p>
<p>因为 \\(a = -1 < 0\\)，开口向下，函数有<strong>最大值 5</strong>，在 \\(x = 3\\) 时取得。</p>
</div></div>

<h3>一般式中系数的几何意义</h3>

<div class="env-block theorem"><div class="env-title">性质 11.3 系数 a, b, c 的几何意义</div><div class="env-body">
<p>在 \\(y = ax^2 + bx + c\\) 中：</p>
<ul>
<li><strong>\\(a\\)</strong>：决定开口方向和大小</li>
<li><strong>\\(c\\)</strong>：是抛物线与 y 轴的交点的纵坐标（令 \\(x = 0\\) 得 \\(y = c\\)）</li>
<li><strong>\\(b\\)</strong> 和 \\(a\\) 共同决定对称轴位置：\\(-\\dfrac{b}{2a}\\)。当 \\(a\\) 和 \\(b\\) 同号时，对称轴在 y 轴左侧；异号时在右侧</li>
</ul>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>配方的本质是什么？就是"凑完全平方"。\\(x^2 - 4x\\) 本身不是完全平方，但加上 4 就变成了 \\((x-2)^2\\)。配方法让我们把"散乱"的一般式整理成"整齐"的顶点式，从而直接读出顶点位置。</p>
</div></div>

<div class="env-block warning"><div class="env-title">常见错误</div><div class="env-body">
<p>配方时，提取 \\(a\\) 后括号内加上的数必须同时减去！例如 \\(2(x^2 - 4x + 4) + 5\\) 是错误的，正确的做法是 \\(2(x^2 - 4x + 4) - 2 \\times 4 + 5 = 2(x-2)^2 - 3\\)。加了 4 在括号内，但括号外有系数 2，所以实际多加了 \\(2 \\times 4 = 8\\)，要减去 8。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-completing-square',
                    title: '一般式配方动画',
                    description: '调整 a, b, c 的值，观察一般式自动配方为顶点式的结果。顶点和对称轴会实时标注。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;
                        var a = 1, b = -4, c = 3;

                        VizEngine.createSlider(controls, 'a', -3, 3, 1, 0.1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -6, 6, -4, 0.5, function(v) { b = v; draw(); });
                        VizEngine.createSlider(controls, 'c', -5, 5, 3, 0.5, function(v) { c = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            if (Math.abs(a) < 0.01) {
                                viz.screenText('a = 0: \u4E0D\u662F\u4E8C\u6B21\u51FD\u6570', viz.width / 2, viz.height / 2, viz.colors.muted, 14);
                                return;
                            }

                            // Compute vertex
                            var h = -b / (2 * a);
                            var kv = (4 * a * c - b * b) / (4 * a);

                            // Draw parabola
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var px = 0; px < viz.width; px++) {
                                var x = viz.toMath(px, 0)[0];
                                var y = a * x * x + b * x + c;
                                var sy = viz.toScreen(0, y)[1];
                                if (sy < -100 || sy > viz.height + 100) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, sy); started = true; }
                                else ctx.lineTo(px, sy);
                            }
                            ctx.stroke();

                            // Draw axis of symmetry
                            var axisScreenX = viz.toScreen(h, 0)[0];
                            if (axisScreenX > 0 && axisScreenX < viz.width) {
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 1;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath();
                                ctx.moveTo(axisScreenX, 0);
                                ctx.lineTo(axisScreenX, viz.height);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                viz.drawText('x=' + h.toFixed(1), h, viz.toMath(0, 15)[1], viz.colors.teal, 11);
                            }

                            // Mark vertex
                            viz.drawPoint(h, kv, viz.colors.orange, '\u9876\u70B9(' + h.toFixed(1) + ', ' + kv.toFixed(1) + ')', 6);

                            // Mark y-intercept
                            viz.drawPoint(0, c, viz.colors.green, '(0, ' + c.toFixed(1) + ')', 5);

                            // Show general form at top-left
                            var bStr = b >= 0 ? '+' + b.toFixed(1) : b.toFixed(1);
                            var cStr = c >= 0 ? '+' + c.toFixed(1) : c.toFixed(1);
                            viz.screenText('\u4E00\u822C\u5F0F: y = ' + a.toFixed(1) + 'x\u00B2 ' + bStr + 'x ' + cStr, viz.width / 2, 18, viz.colors.white, 13);

                            // Show vertex form at second line
                            var hSign = h >= 0 ? '-' + h.toFixed(1) : '+' + Math.abs(h).toFixed(1);
                            var kvStr = kv >= 0 ? '+' + kv.toFixed(1) : kv.toFixed(1);
                            viz.screenText('\u9876\u70B9\u5F0F: y = ' + a.toFixed(1) + '(x' + hSign + ')\u00B2 ' + kvStr, viz.width / 2, 38, viz.colors.orange, 13);

                            // Info
                            var extremum = a > 0 ? '\u6700\u5C0F\u503C ' + kv.toFixed(1) : '\u6700\u5927\u503C ' + kv.toFixed(1);
                            viz.screenText('\u5BF9\u79F0\u8F74 x=' + h.toFixed(1) + ' | ' + extremum, viz.width / 2, viz.height - 15, viz.colors.muted, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '将 \\(y = x^2 + 4x + 1\\) 化为顶点式，并求顶点和对称轴。',
                    hint: '配方：\\(x^2 + 4x = (x+2)^2 - 4\\)。',
                    solution: '\\(y = (x^2 + 4x + 4) - 4 + 1 = (x + 2)^2 - 3\\)。顶点为 \\((-2, -3)\\)，对称轴为 \\(x = -2\\)。'
                },
                {
                    question: '将 \\(y = -3x^2 + 12x - 7\\) 化为顶点式，并求最大值。',
                    hint: '先提取 \\(-3\\)：\\(y = -3(x^2 - 4x) - 7\\)。',
                    solution: '\\(y = -3(x^2 - 4x + 4 - 4) - 7 = -3(x - 2)^2 + 12 - 7 = -3(x - 2)^2 + 5\\)。因为 \\(a = -3 < 0\\)，最大值为 5，在 \\(x = 2\\) 时取得。'
                },
                {
                    question: '二次函数 \\(y = 2x^2 - 4x + 5\\) 的对称轴和顶点坐标是什么？（用公式法）',
                    hint: '对称轴 \\(x = -\\dfrac{b}{2a}\\)。',
                    solution: '对称轴 \\(x = -\\dfrac{-4}{2 \\times 2} = 1\\)。代入求 \\(y\\)：\\(y = 2(1)^2 - 4(1) + 5 = 3\\)。顶点为 \\((1, 3)\\)。'
                },
                {
                    question: '已知二次函数 \\(y = ax^2 + bx + c\\) 的图像与 y 轴交于 \\((0, -3)\\)，对称轴为 \\(x = 1\\)，经过点 \\((3, 1)\\)。求函数解析式。',
                    hint: '\\(c = -3\\)，\\(-\\dfrac{b}{2a} = 1\\)，代入 \\((3, 1)\\) 列方程。',
                    solution: '由 \\(c = -3\\) 和 \\(-\\dfrac{b}{2a} = 1\\) 得 \\(b = -2a\\)。代入 \\((3, 1)\\)：\\(1 = 9a + 3b - 3 = 9a - 6a - 3 = 3a - 3\\)，得 \\(a = \\dfrac{4}{3}\\)，\\(b = -\\dfrac{8}{3}\\)。所以 \\(y = \\dfrac{4}{3}x^2 - \\dfrac{8}{3}x - 3\\)。'
                },
                {
                    question: '若二次函数 \\(y = x^2 - 2mx + m^2 + m\\) 的最小值为 3，求 \\(m\\) 的值。',
                    hint: '配方得到最小值，令其等于 3。',
                    solution: '\\(y = (x - m)^2 + m\\)。因为 \\(a = 1 > 0\\)，最小值为 \\(m\\)。令 \\(m = 3\\)，所以 \\(m = 3\\)。'
                }
            ]
        },

        // ============================================================
        // Section 4: 二次函数的应用
        // ============================================================
        {
            id: 'sec-applications',
            title: '二次函数的应用',
            content: `
<h2>二次函数的应用</h2>

<p>二次函数在现实生活中有广泛的应用。最值问题、面积优化、抛物线桥梁、篮球投篮轨迹，都涉及二次函数。本节我们将二次函数与实际问题结合，体会数学建模的力量。</p>

<h3>最值问题</h3>

<p>二次函数的最值性质是解决优化问题的核心工具。当 \\(a > 0\\) 时有最小值，当 \\(a < 0\\) 时有最大值。</p>

<div class="env-block example"><div class="env-title">例 7 最大利润问题</div><div class="env-body">
<p>某商品的成本价为 20 元/件。经调研，售价 \\(x\\) 元时，日销量为 \\((100 - 2x)\\) 件（其中 \\(20 \\leq x \\leq 50\\)）。求使日利润最大的售价。</p>
<p><strong>解</strong>：每件利润为 \\((x - 20)\\) 元，日销量为 \\((100 - 2x)\\) 件。</p>
<p>日利润 \\(W = (x - 20)(100 - 2x)\\)</p>
<p>\\(= -2x^2 + 140x - 2000\\)</p>
<p>\\(= -2(x^2 - 70x) - 2000\\)</p>
<p>\\(= -2(x - 35)^2 + 2 \\times 35^2 - 2000\\)</p>
<p>\\(= -2(x - 35)^2 + 450\\)</p>
<p>因为 \\(a = -2 < 0\\)，当 \\(x = 35\\) 时，\\(W\\) 取最大值 450。</p>
<p>又 \\(20 \\leq 35 \\leq 50\\)，在定义域内。所以售价<strong>35 元</strong>时日利润最大，为<strong>450 元</strong>。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 8 最大面积问题</div><div class="env-body">
<p>用 20 m 的篱笆靠墙围一个矩形菜园（一面靠墙不需要篱笆）。设垂直于墙的一边长为 \\(x\\) m，求菜园面积的最大值。</p>
<p><strong>解</strong>：平行于墙的一边长为 \\((20 - 2x)\\) m。</p>
<p>面积 \\(S = x(20 - 2x) = -2x^2 + 20x\\)</p>
<p>\\(= -2(x - 5)^2 + 50\\)</p>
<p>因为 \\(a = -2 < 0\\)，当 \\(x = 5\\) 时，\\(S\\) 取最大值 50。</p>
<p>此时平行于墙的边长为 \\(20 - 2 \\times 5 = 10\\) m。面积最大为<strong>50 m\\(^2\\)</strong>。</p>
</div></div>

<h3>二次函数与一元二次方程</h3>

<div class="env-block theorem"><div class="env-title">定理 11.2 抛物线与 x 轴的交点</div><div class="env-body">
<p>二次函数 \\(y = ax^2 + bx + c\\) 的图像与 x 轴的交点，就是方程 \\(ax^2 + bx + c = 0\\) 的实数根对应的点。</p>
<p>设判别式 \\(\\Delta = b^2 - 4ac\\)：</p>
<ul>
<li>\\(\\Delta > 0\\)：抛物线与 x 轴交于<strong>两点</strong> \\((x_1, 0)\\) 和 \\((x_2, 0)\\)</li>
<li>\\(\\Delta = 0\\)：抛物线与 x 轴<strong>相切</strong>（交于一点），该点就是顶点</li>
<li>\\(\\Delta < 0\\)：抛物线与 x 轴<strong>没有交点</strong></li>
</ul>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>二次函数、一元二次方程、一元二次不等式是"三位一体"的（和一次函数类似）：</p>
<ul>
<li>解方程 \\(ax^2 + bx + c = 0\\) 就是找抛物线与 x 轴的交点</li>
<li>解不等式 \\(ax^2 + bx + c > 0\\) 就是找抛物线在 x 轴上方的部分</li>
<li>从图像上可以直观地看出方程有几个解、不等式的解集是什么</li>
</ul>
</div></div>

<div class="env-block example"><div class="env-title">例 9 与 x 轴交点</div><div class="env-body">
<p>求抛物线 \\(y = x^2 - 4x + 3\\) 与 x 轴的交点坐标。</p>
<p><strong>解</strong>：令 \\(y = 0\\)：\\(x^2 - 4x + 3 = 0\\)。</p>
<p>分解因式：\\((x - 1)(x - 3) = 0\\)，解得 \\(x_1 = 1, x_2 = 3\\)。</p>
<p>交点为 \\((1, 0)\\) 和 \\((3, 0)\\)。</p>
</div></div>

<h3>抛物线拱桥问题</h3>

<div class="env-block example"><div class="env-title">例 10 拱桥问题</div><div class="env-body">
<p>一座拱桥的桥拱是抛物线形。桥拱跨度为 20 m，拱高为 5 m。以拱桥最高点为原点，建立坐标系（x 轴水平，y 轴竖直向下为负），求抛物线的解析式。</p>
<p><strong>解</strong>：以最高点为原点，抛物线开口向下，设 \\(y = ax^2\\)（\\(a < 0\\)）。</p>
<p>桥拱跨度 20 m，所以拱脚在 \\((\\pm 10, -5)\\)。</p>
<p>代入 \\((10, -5)\\)：\\(-5 = a \\times 100\\)，得 \\(a = -\\frac{1}{20}\\)。</p>
<p>抛物线解析式为 \\(y = -\\frac{1}{20}x^2\\)。</p>
<p>若要求距拱顶水平距离 4 m 处的拱高：\\(y = -\\frac{1}{20} \\times 16 = -0.8\\)，即该处拱高为 \\(5 - 0.8 = 4.2\\) m。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-basketball"></div>

<div class="viz-placeholder" data-viz="viz-arch-bridge"></div>

<div class="env-block warning"><div class="env-title">建模提醒</div><div class="env-body">
<p>建立坐标系时，选择合适的原点可以简化计算。对于对称图形（如拱桥），将原点放在对称中心（拱顶或跨度中点）往往最方便。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-basketball',
                    title: '篮球轨迹（抛物线）',
                    description: '调整投篮角度和初速，观察篮球飞行的抛物线轨迹。投篮是一个典型的二次函数模型。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            scale: 30,
                            originX: 60,
                            originY: body.clientHeight ? body.clientHeight - 50 : 280
                        });
                        var ctx = viz.ctx;

                        viz.originX = 60;
                        viz.originY = viz.height - 50;

                        var angle = 55;
                        var speed = 9;
                        var g = 9.8;

                        VizEngine.createSlider(controls, '\u89D2\u5EA6(\u00B0)', 30, 75, 55, 1, function(v) { angle = v; draw(); });
                        VizEngine.createSlider(controls, '\u901F\u5EA6(m/s)', 5, 14, 9, 0.5, function(v) { speed = v; draw(); });

                        function draw() {
                            viz.clear();

                            // Background
                            ctx.fillStyle = '#0c0c20';
                            ctx.fillRect(0, 0, viz.width, viz.height);

                            // Ground line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(0, viz.originY);
                            ctx.lineTo(viz.width, viz.originY);
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var i = 0; i <= 15; i += 1) {
                                var sx = viz.originX + i * viz.scale;
                                if (sx > viz.width - 10) break;
                                ctx.fillText(i, sx, viz.originY + 14);
                            }
                            ctx.textAlign = 'right';
                            for (var j = 1; j <= 10; j += 1) {
                                var sy = viz.originY - j * viz.scale;
                                if (sy < 10) break;
                                ctx.fillText(j, viz.originX - 6, sy + 4);
                            }

                            // Compute trajectory: y = x*tan(θ) - g*x²/(2*v²*cos²(θ))
                            var rad = angle * Math.PI / 180;
                            var cosA = Math.cos(rad);
                            var tanA = Math.tan(rad);
                            var coeff = -g / (2 * speed * speed * cosA * cosA);

                            // Draw basketball hoop at ~x = 8m, height ~ 3.05m
                            var hoopX = 8;
                            var hoopY = 3.05;
                            var hoopSX = viz.originX + hoopX * viz.scale;
                            var hoopSY = viz.originY - hoopY * viz.scale;

                            // Backboard
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(hoopSX + 15, hoopSY - 25);
                            ctx.lineTo(hoopSX + 15, hoopSY + 15);
                            ctx.stroke();

                            // Rim
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(hoopSX - 18, hoopSY);
                            ctx.lineTo(hoopSX + 15, hoopSY);
                            ctx.stroke();

                            // Pole
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(hoopSX + 15, hoopSY + 15);
                            ctx.lineTo(hoopSX + 15, viz.originY);
                            ctx.stroke();

                            // Release point: height 2m, x = 0
                            var releaseY = 2;

                            // Draw trajectory from release point
                            // y_actual = releaseY + x*tanA + coeff*x²
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var firstPoint = true;
                            var maxX = 15;
                            for (var px = 0; px <= maxX * viz.scale; px += 1) {
                                var x = px / viz.scale;
                                var y_val = releaseY + x * tanA + coeff * x * x;
                                if (y_val < 0) break;
                                var screenX = viz.originX + x * viz.scale;
                                var screenY = viz.originY - y_val * viz.scale;
                                if (screenX > viz.width) break;
                                if (firstPoint) { ctx.moveTo(screenX, screenY); firstPoint = false; }
                                else ctx.lineTo(screenX, screenY);
                            }
                            ctx.stroke();

                            // Release point marker
                            var relSX = viz.originX;
                            var relSY = viz.originY - releaseY * viz.scale;
                            ctx.fillStyle = viz.colors.green;
                            ctx.beginPath();
                            ctx.arc(relSX, relSY, 5, 0, Math.PI * 2);
                            ctx.fill();

                            // Check if ball hits hoop area
                            var yAtHoop = releaseY + hoopX * tanA + coeff * hoopX * hoopX;
                            var hitText = '';
                            if (Math.abs(yAtHoop - hoopY) < 0.4) {
                                hitText = '\u8FDB\u7403\uFF01';
                                ctx.fillStyle = viz.colors.green;
                            } else if (yAtHoop > hoopY) {
                                hitText = '\u504F\u9AD8 (' + yAtHoop.toFixed(1) + 'm)';
                                ctx.fillStyle = viz.colors.red;
                            } else {
                                hitText = '\u504F\u4F4E (' + yAtHoop.toFixed(1) + 'm)';
                                ctx.fillStyle = viz.colors.red;
                            }
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText(hitText, hoopSX + 25, hoopSY);

                            // Vertex info
                            var vertexX = -tanA / (2 * coeff);
                            var vertexY = releaseY + vertexX * tanA + coeff * vertexX * vertexX;
                            if (vertexX > 0 && vertexX < 15) {
                                var vsx = viz.originX + vertexX * viz.scale;
                                var vsy = viz.originY - vertexY * viz.scale;
                                ctx.fillStyle = viz.colors.purple;
                                ctx.beginPath();
                                ctx.arc(vsx, vsy, 4, 0, Math.PI * 2);
                                ctx.fill();
                                viz.screenText('\u6700\u9AD8\u70B9(' + vertexX.toFixed(1) + ', ' + vertexY.toFixed(1) + ')', vsx, vsy - 12, viz.colors.purple, 11);
                            }

                            // Labels
                            viz.screenText('\u7BEE\u7403\u8F68\u8FF1: y = ' + releaseY.toFixed(0) + ' + ' + tanA.toFixed(2) + 'x ' + coeff.toFixed(3) + 'x\u00B2', viz.width / 2, 18, viz.colors.blue, 12);
                            viz.screenText('\u89D2\u5EA6: ' + angle + '\u00B0 | \u901F\u5EA6: ' + speed.toFixed(1) + ' m/s', viz.width / 2, viz.height - 15, viz.colors.muted, 12);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-arch-bridge',
                    title: '抛物线拱桥',
                    description: '调整跨度和拱高，观察拱桥的抛物线形状。显示拱桥方程和任意位置的高度。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            scale: 25,
                            originX: body.clientWidth ? body.clientWidth / 2 - 16 : 260,
                            originY: body.clientHeight ? body.clientHeight - 80 : 250
                        });
                        var ctx = viz.ctx;

                        viz.originX = viz.width / 2;
                        viz.originY = viz.height - 70;

                        var span = 20;
                        var archHeight = 5;

                        VizEngine.createSlider(controls, '\u8DE8\u5EA6(m)', 10, 30, 20, 1, function(v) { span = v; draw(); });
                        VizEngine.createSlider(controls, '\u62F1\u9AD8(m)', 2, 10, 5, 0.5, function(v) { archHeight = v; draw(); });

                        function draw() {
                            viz.clear();

                            // Water level / ground
                            ctx.fillStyle = 'rgba(58,166,255,0.08)';
                            ctx.fillRect(0, viz.originY, viz.width, viz.height - viz.originY);
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(0, viz.originY);
                            ctx.lineTo(viz.width, viz.originY);
                            ctx.stroke();

                            // a = -archHeight / (span/2)²
                            var halfSpan = span / 2;
                            var a = -archHeight / (halfSpan * halfSpan);

                            // Draw arch: y = a*x² + archHeight (origin at base center)
                            // Shift so x=0 is at center of bridge base
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            var firstPoint = true;
                            for (var px = 0; px < viz.width; px++) {
                                var x = (px - viz.originX) / viz.scale;
                                if (Math.abs(x) > halfSpan) continue;
                                var y = a * x * x + archHeight;
                                if (y < 0) continue;
                                var screenY = viz.originY - y * viz.scale;
                                if (firstPoint) { ctx.moveTo(px, screenY); firstPoint = false; }
                                else ctx.lineTo(px, screenY);
                            }
                            ctx.stroke();

                            // Fill bridge deck (road surface on top of arch)
                            ctx.fillStyle = 'rgba(240,136,62,0.1)';
                            ctx.beginPath();
                            firstPoint = true;
                            for (var px2 = 0; px2 < viz.width; px2++) {
                                var x2 = (px2 - viz.originX) / viz.scale;
                                if (Math.abs(x2) > halfSpan) continue;
                                var y2 = a * x2 * x2 + archHeight;
                                if (y2 < 0) continue;
                                var sY2 = viz.originY - y2 * viz.scale;
                                if (firstPoint) { ctx.moveTo(px2, sY2); firstPoint = false; }
                                else ctx.lineTo(px2, sY2);
                            }
                            ctx.lineTo(viz.originX + halfSpan * viz.scale, viz.originY);
                            ctx.lineTo(viz.originX - halfSpan * viz.scale, viz.originY);
                            ctx.closePath();
                            ctx.fill();

                            // Mark key points
                            // Vertex (top of arch)
                            viz.drawPoint(0, archHeight, viz.colors.green, '\u62F1\u9876(0, ' + archHeight.toFixed(1) + ')', 6);

                            // Base points
                            viz.drawPoint(-halfSpan, 0, viz.colors.teal, '(-' + halfSpan.toFixed(0) + ', 0)', 4);
                            viz.drawPoint(halfSpan, 0, viz.colors.teal, '(' + halfSpan.toFixed(0) + ', 0)', 4);

                            // Span dimension
                            viz.drawSegment(-halfSpan, -0.8, halfSpan, -0.8, viz.colors.muted, 1, true);
                            viz.drawText('\u8DE8\u5EA6 = ' + span + ' m', 0, -1.3, viz.colors.muted, 11);

                            // Height dimension
                            viz.drawSegment(-halfSpan - 0.8, 0, -halfSpan - 0.8, archHeight, viz.colors.muted, 1, true);
                            viz.drawText('\u62F1\u9AD8 = ' + archHeight.toFixed(1) + ' m', -halfSpan - 2.5, archHeight / 2, viz.colors.muted, 11);

                            // Show a sample height at x = halfSpan/2
                            var sampleX = halfSpan / 2;
                            var sampleY = a * sampleX * sampleX + archHeight;
                            viz.drawSegment(sampleX, 0, sampleX, sampleY, viz.colors.purple, 1.5, true);
                            viz.drawPoint(sampleX, sampleY, viz.colors.purple, '', 4);
                            viz.drawText(sampleY.toFixed(1) + 'm', sampleX + 1.2, sampleY / 2, viz.colors.purple, 11);

                            // Formula
                            viz.screenText('y = ' + a.toFixed(3) + 'x\u00B2 + ' + archHeight.toFixed(1), viz.width / 2, 18, viz.colors.orange, 13);
                            viz.screenText('\u62F1\u6865\u6A21\u578B: \u4EE5\u62F1\u9876\u4E3A\u539F\u70B9', viz.width / 2, 38, viz.colors.muted, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '某商品成本为 30 元/件，售价 \\(x\\) 元时日销量为 \\((200 - 4x)\\) 件（\\(30 \\leq x \\leq 50\\)）。求使日利润最大的售价和最大日利润。',
                    hint: '日利润 \\(W = (x - 30)(200 - 4x)\\)，展开后配方。',
                    solution: '\\(W = (x - 30)(200 - 4x) = -4x^2 + 320x - 6000 = -4(x - 40)^2 + 400\\)。因为 \\(30 \\leq 40 \\leq 50\\)，售价 40 元时日利润最大为 400 元。'
                },
                {
                    question: '用 24 m 长的铁丝围成一个矩形。设一边长为 \\(x\\) m，求面积的最大值。',
                    hint: '另一边长为 \\((12 - x)\\) m，面积 \\(S = x(12 - x)\\)。',
                    solution: '\\(S = x(12 - x) = -x^2 + 12x = -(x - 6)^2 + 36\\)（\\(0 < x < 12\\)）。当 \\(x = 6\\) 时面积最大，为 36 m\\(^2\\)。此时矩形为正方形。'
                },
                {
                    question: '抛物线 \\(y = x^2 - 2x - 3\\) 与 x 轴的交点坐标是什么？',
                    hint: '令 \\(y = 0\\)，解一元二次方程。',
                    solution: '\\(x^2 - 2x - 3 = 0\\)，分解因式 \\((x - 3)(x + 1) = 0\\)，\\(x = 3\\) 或 \\(x = -1\\)。交点为 \\((3, 0)\\) 和 \\((-1, 0)\\)。'
                },
                {
                    question: '一拱形门洞可以用抛物线表示。门洞宽 4 m，高 3 m。以门洞底边中点为原点建立坐标系，求抛物线方程。距中心 1 m 处的门洞高度是多少？',
                    hint: '抛物线开口向下，顶点为 \\((0, 3)\\)，经过 \\((\\pm 2, 0)\\)。',
                    solution: '设 \\(y = ax^2 + 3\\)，代入 \\((2, 0)\\)：\\(0 = 4a + 3\\)，\\(a = -\\frac{3}{4}\\)。方程为 \\(y = -\\frac{3}{4}x^2 + 3\\)。当 \\(x = 1\\) 时，\\(y = -\\frac{3}{4} + 3 = \\frac{9}{4} = 2.25\\) m。'
                },
                {
                    question: '若二次函数 \\(y = ax^2 + bx + c\\) 的图像与 x 轴只有一个交点，且顶点为 \\((2, 0)\\)，又经过 \\((0, 4)\\)，求解析式。',
                    hint: '顶点在 x 轴上，说明 \\(\\Delta = 0\\)。用顶点式 \\(y = a(x-2)^2\\)。',
                    solution: '由顶点 \\((2, 0)\\) 知 \\(y = a(x - 2)^2\\)。代入 \\((0, 4)\\)：\\(4 = a \\cdot 4\\)，\\(a = 1\\)。所以 \\(y = (x - 2)^2 = x^2 - 4x + 4\\)。'
                }
            ]
        }
    ]
});
