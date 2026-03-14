window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch03',
    number: 3,
    title: '分式与根式',
    subtitle: '分式运算与根式化简',
    sections: [
        // ============================================================
        // Section 1: 分式及其基本性质
        // ============================================================
        {
            id: 'sec-fraction-properties',
            title: '分式及其基本性质',
            content: `
<h2>分式及其基本性质</h2>

<p>在学习整式的过程中，我们见到了形如 \\(2x + 3\\)、\\(x^2 - 1\\) 这样的代数表达式。但在实际问题中，经常会出现两个整式相除的情况。例如，一段路程为 \\(s\\) 千米，时间为 \\(t\\) 小时，则速度为 \\(\\dfrac{s}{t}\\)。当分母中含有字母时，我们就进入了"分式"的世界。</p>

<p>分式的概念是分数的推广。小学所学的分数 \\(\\dfrac{3}{5}\\) 中，分子分母都是具体的数；而分式中，分子分母可以是含字母的整式。这种推广使代数表达能力大大增强，也为后续学习函数、方程奠定了基础。</p>

<div class="env-block definition">
    <div class="env-title">定义 3.1 — 分式</div>
    <div class="env-body">
        <p>一般地，形如 \\(\\dfrac{A}{B}\\) 的式子，其中 \\(A\\)、\\(B\\) 是整式，且 \\(B\\) 中<strong>含有字母</strong>，叫做<strong>分式</strong>（algebraic fraction）。</p>
        <p>\\(A\\) 叫做分式的<strong>分子</strong>，\\(B\\) 叫做分式的<strong>分母</strong>。</p>
        <p>例如：\\(\\dfrac{1}{x}\\)，\\(\\dfrac{x+1}{x-2}\\)，\\(\\dfrac{3a}{a^2+1}\\) 都是分式。</p>
    </div>
</div>

<p>注意分式与整式的区别：如果分母中不含字母（即分母是一个非零常数），那么整个式子就是一个整式，不是分式。例如 \\(\\dfrac{x+1}{3}\\) 实际上等于 \\(\\dfrac{1}{3}x + \\dfrac{1}{3}\\)，它是一个整式。</p>

<div class="env-block warning">
    <div class="env-title">注意 — 分式有意义的条件</div>
    <div class="env-body">
        <p>分式 \\(\\dfrac{A}{B}\\) 有意义的前提条件是<strong>分母 \\(B \\neq 0\\)</strong>。</p>
        <p>当分母的值等于零时，分式<strong>无意义</strong>。因此在使用分式时，必须注意字母的取值范围。</p>
        <p>例如：\\(\\dfrac{1}{x-3}\\) 在 \\(x = 3\\) 时无意义，即要求 \\(x \\neq 3\\)。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 3.1 — 判断分式有意义的条件</div>
    <div class="env-body">
        <p>求下列分式有意义的条件：</p>
        <p>（1）\\(\\dfrac{2}{x+1}\\)：分母 \\(x + 1 \\neq 0\\)，即 \\(x \\neq -1\\)。</p>
        <p>（2）\\(\\dfrac{x}{x^2 - 4}\\)：分母 \\(x^2 - 4 = (x+2)(x-2) \\neq 0\\)，即 \\(x \\neq 2\\) 且 \\(x \\neq -2\\)。</p>
        <p>（3）\\(\\dfrac{3}{x^2 + 1}\\)：因为 \\(x^2 \\geq 0\\)，所以 \\(x^2 + 1 \\geq 1 > 0\\)，分母恒不为零，对任意实数 \\(x\\) 都有意义。</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 分母为零时发生了什么？</div>
    <div class="env-body">
        <p>想象你有 6 块饼干，要平均分给 \\(n\\) 个人，每人得到 \\(\\dfrac{6}{n}\\) 块。当 \\(n = 3\\) 时，每人 2 块；当 \\(n = 1\\) 时，每人 6 块。但如果 \\(n = 0\\)，就是"分给 0 个人"，这在现实中没有任何意义。除以零是数学中的禁区，就像物理学中不能超过光速一样。</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">定理 3.1 — 分式的基本性质</div>
    <div class="env-body">
        <p>分式的分子与分母同乘（或同除以）一个<strong>不等于零</strong>的整式，分式的值不变：</p>
        <p>\\[\\frac{A}{B} = \\frac{A \\cdot C}{B \\cdot C} = \\frac{A \\div C}{B \\div C} \\quad (C \\neq 0)\\]</p>
        <p>这一性质是分式约分和通分的理论基础。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 3.2 — 利用基本性质化简</div>
    <div class="env-body">
        <p>（1）约分：\\(\\dfrac{6x^2y}{9xy^2} = \\dfrac{6x^2y \\div 3xy}{9xy^2 \\div 3xy} = \\dfrac{2x}{3y}\\)。</p>
        <p>（2）约分：\\(\\dfrac{x^2 - 1}{x^2 + x} = \\dfrac{(x+1)(x-1)}{x(x+1)} = \\dfrac{x-1}{x}\\)（其中 \\(x \\neq 0\\) 且 \\(x \\neq -1\\)）。</p>
        <p>（3）通分：将 \\(\\dfrac{1}{x}\\) 和 \\(\\dfrac{2}{x+1}\\) 通分为同一个分母：公分母为 \\(x(x+1)\\)，</p>
        <p>\\[\\frac{1}{x} = \\frac{x+1}{x(x+1)}, \\quad \\frac{2}{x+1} = \\frac{2x}{x(x+1)}\\]</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-fraction-denominator"></div>
`,
            visualizations: [
                {
                    id: 'viz-fraction-denominator',
                    title: '分式分母变化动画',
                    description: '拖动滑块改变分母的值，观察分式值的变化趋势。注意分母趋近于零时分式值的剧烈变化。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 40, originX: 280, originY: 200 });
                        var ctx = viz.ctx;
                        var denomVal = 2;
                        var numerator = 6;

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('分式 ' + numerator + ' / x 的值随 x 变化', W / 2, 25);

                            // Draw coordinate axes for the graph
                            var graphLeft = 60, graphRight = W - 40;
                            var graphTop = 50, graphBottom = H - 60;
                            var graphW = graphRight - graphLeft;
                            var graphH = graphBottom - graphTop;
                            var midY = graphTop + graphH / 2;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            // x-axis
                            ctx.beginPath();
                            ctx.moveTo(graphLeft, midY);
                            ctx.lineTo(graphRight, midY);
                            ctx.stroke();
                            // y-axis
                            ctx.beginPath();
                            ctx.moveTo(graphLeft + graphW * 0.3, graphTop);
                            ctx.lineTo(graphLeft + graphW * 0.3, graphBottom);
                            ctx.stroke();

                            var originPx = graphLeft + graphW * 0.3;
                            var xRange = 10; // x from -3 to 7
                            var xMin = -3, xMax = 7;
                            var yScale = graphH / 2 / 8; // y range approx -8 to 8

                            function toPixelX(x) { return originPx + (x / xRange) * graphW * 0.7; }
                            function toPixelY(y) { return midY - y * yScale; }

                            // x-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var xi = -2; xi <= 6; xi++) {
                                if (xi === 0) continue;
                                var px = toPixelX(xi);
                                if (px < graphLeft || px > graphRight) continue;
                                ctx.fillText(xi, px, midY + 4);
                                ctx.beginPath();
                                ctx.moveTo(px, midY - 3);
                                ctx.lineTo(px, midY + 3);
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 0.5;
                                ctx.stroke();
                            }
                            // Origin label
                            ctx.fillText('0', originPx - 10, midY + 4);

                            // y-axis labels
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var yi = -6; yi <= 6; yi += 2) {
                                if (yi === 0) continue;
                                var py = toPixelY(yi);
                                if (py < graphTop || py > graphBottom) continue;
                                ctx.fillText(yi, originPx - 6, py);
                            }

                            // Draw curve y = numerator / x
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            // Left branch (x < 0)
                            ctx.beginPath();
                            var started = false;
                            for (var t = xMin; t < -0.05; t += 0.05) {
                                var val = numerator / t;
                                var sx = toPixelX(t);
                                var sy = toPixelY(val);
                                if (sy < graphTop - 20 || sy > graphBottom + 20) { started = false; continue; }
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Right branch (x > 0)
                            ctx.beginPath();
                            started = false;
                            for (var t2 = 0.05; t2 <= xMax; t2 += 0.05) {
                                var val2 = numerator / t2;
                                var sx2 = toPixelX(t2);
                                var sy2 = toPixelY(val2);
                                if (sy2 < graphTop - 20 || sy2 > graphBottom + 20) { started = false; continue; }
                                if (!started) { ctx.moveTo(sx2, sy2); started = true; }
                                else ctx.lineTo(sx2, sy2);
                            }
                            ctx.stroke();

                            // Asymptote at x = 0
                            ctx.strokeStyle = viz.colors.red + '66';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([5, 4]);
                            ctx.beginPath();
                            ctx.moveTo(originPx, graphTop);
                            ctx.lineTo(originPx, graphBottom);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.red;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('x = 0 (无意义)', originPx + 4, graphTop + 12);

                            // Current point
                            if (Math.abs(denomVal) > 0.01) {
                                var curY = numerator / denomVal;
                                var cpx = toPixelX(denomVal);
                                var cpy = toPixelY(curY);

                                if (cpy >= graphTop - 10 && cpy <= graphBottom + 10) {
                                    // Dashed lines to axes
                                    ctx.strokeStyle = viz.colors.orange + '88';
                                    ctx.lineWidth = 1;
                                    ctx.setLineDash([3, 3]);
                                    ctx.beginPath();
                                    ctx.moveTo(cpx, midY);
                                    ctx.lineTo(cpx, cpy);
                                    ctx.stroke();
                                    ctx.beginPath();
                                    ctx.moveTo(originPx, cpy);
                                    ctx.lineTo(cpx, cpy);
                                    ctx.stroke();
                                    ctx.setLineDash([]);

                                    // Point
                                    ctx.fillStyle = viz.colors.orange;
                                    ctx.beginPath();
                                    ctx.arc(cpx, cpy, 6, 0, Math.PI * 2);
                                    ctx.fill();
                                }

                                // Value display
                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(numerator + ' / ' + denomVal.toFixed(1) + ' = ' + curY.toFixed(2), W / 2, H - 15);
                            } else {
                                ctx.fillStyle = viz.colors.red;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('x = 0 时分式无意义!', W / 2, H - 15);
                            }

                            // Visual fraction bar representation
                            var barX = W - 120, barY = 55, barW = 90, barH = 35;
                            ctx.fillStyle = viz.colors.grid;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.roundRect(barX, barY, barW, barH * 2 + 10, 6);
                            ctx.fill();
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = 'bold 18px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(numerator, barX + barW / 2, barY + barH / 2 + 2);
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(barX + 10, barY + barH + 2);
                            ctx.lineTo(barX + barW - 10, barY + barH + 2);
                            ctx.stroke();
                            ctx.fillStyle = Math.abs(denomVal) < 0.01 ? viz.colors.red : viz.colors.teal;
                            ctx.fillText(denomVal.toFixed(1), barX + barW / 2, barY + barH + barH / 2 + 6);
                        }

                        VizEngine.createSlider(controls, '分子', 1, 12, numerator, 1, function(v) {
                            numerator = v; draw();
                        });
                        VizEngine.createSlider(controls, '分母 x', -5, 7, denomVal, 0.1, function(v) {
                            denomVal = v; draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '下列各式中，哪些是分式？<br>(A) \\(\\dfrac{x+1}{3}\\)&emsp;(B) \\(\\dfrac{2}{x}\\)&emsp;(C) \\(\\dfrac{x^2+1}{x-1}\\)&emsp;(D) \\(\\dfrac{5}{7}\\)',
                    hint: '分式的定义要求分母中含有字母。',
                    solution: '(B) 和 (C) 是分式。(A) 的分母是常数 3，不是分式而是整式；(D) 的分子分母都是常数，是分数而非分式。'
                },
                {
                    question: '分式 \\(\\dfrac{x+3}{x^2 - 9}\\) 有意义的条件是什么？能否化简？',
                    hint: '分母 \\(x^2 - 9 = (x+3)(x-3)\\)，令分母不为零。',
                    solution: '分母 \\(x^2 - 9 = (x+3)(x-3) \\neq 0\\)，所以 \\(x \\neq 3\\) 且 \\(x \\neq -3\\)。化简：\\(\\dfrac{x+3}{(x+3)(x-3)} = \\dfrac{1}{x-3}\\)（当 \\(x \\neq -3\\) 时）。'
                },
                {
                    question: '约分：\\(\\dfrac{4a^2b}{6ab^2}\\)。',
                    hint: '找分子分母的公因式 \\(2ab\\)。',
                    solution: '\\(\\dfrac{4a^2b}{6ab^2} = \\dfrac{4a^2b \\div 2ab}{6ab^2 \\div 2ab} = \\dfrac{2a}{3b}\\)。'
                },
                {
                    question: '将分式 \\(\\dfrac{2}{x-1}\\) 和 \\(\\dfrac{3}{x+1}\\) 通分。',
                    hint: '最简公分母为 \\((x-1)(x+1)\\)。',
                    solution: '公分母为 \\((x-1)(x+1)\\)。\\(\\dfrac{2}{x-1} = \\dfrac{2(x+1)}{(x-1)(x+1)}\\)，\\(\\dfrac{3}{x+1} = \\dfrac{3(x-1)}{(x-1)(x+1)}\\)。'
                },
                {
                    question: '当 \\(x\\) 取什么值时，分式 \\(\\dfrac{x-2}{(x+1)(x-3)}\\) 的值为零？',
                    hint: '分式值为零，需要分子为零且分母不为零。',
                    solution: '分子 \\(x - 2 = 0\\) 得 \\(x = 2\\)。验证分母：\\((2+1)(2-3) = 3 \\times (-1) = -3 \\neq 0\\)。所以 \\(x = 2\\) 时分式值为零。'
                }
            ]
        },

        // ============================================================
        // Section 2: 分式的运算
        // ============================================================
        {
            id: 'sec-fraction-operations',
            title: '分式的运算',
            content: `
<h2>分式的运算</h2>

<p>分式的四则运算法则与分数完全类似。掌握分数运算的同学，学习分式运算会非常顺畅。核心思想是：乘除直接做，加减先通分。</p>

<p>在进行分式运算时，始终要牢记两点：第一，分母不能为零；第二，结果要化简到最简分式。所谓"最简分式"，就是分子与分母没有公因式的分式。</p>

<div class="env-block theorem">
    <div class="env-title">法则 3.1 — 分式的乘除法</div>
    <div class="env-body">
        <p><strong>乘法：</strong>分子乘分子，分母乘分母。</p>
        <p>\\[\\frac{A}{B} \\cdot \\frac{C}{D} = \\frac{A \\cdot C}{B \\cdot D}\\]</p>
        <p><strong>除法：</strong>除以一个分式，等于乘以它的倒数。</p>
        <p>\\[\\frac{A}{B} \\div \\frac{C}{D} = \\frac{A}{B} \\cdot \\frac{D}{C} = \\frac{A \\cdot D}{B \\cdot C} \\quad (C \\neq 0)\\]</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 3.3 — 分式乘除法</div>
    <div class="env-body">
        <p>（1）\\(\\dfrac{x}{y} \\cdot \\dfrac{y^2}{x^2} = \\dfrac{x \\cdot y^2}{y \\cdot x^2} = \\dfrac{y}{x}\\)。</p>
        <p>（2）\\(\\dfrac{x^2 - 1}{x} \\div \\dfrac{x+1}{x^2} = \\dfrac{x^2 - 1}{x} \\cdot \\dfrac{x^2}{x+1} = \\dfrac{(x+1)(x-1) \\cdot x^2}{x \\cdot (x+1)} = x(x-1)\\)。</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">法则 3.2 — 分式的加减法</div>
    <div class="env-body">
        <p><strong>同分母加减：</strong>分母不变，分子相加减。</p>
        <p>\\[\\frac{A}{C} \\pm \\frac{B}{C} = \\frac{A \\pm B}{C}\\]</p>
        <p><strong>异分母加减：</strong>先通分（化为同分母），再按同分母法则计算。</p>
        <p>\\[\\frac{A}{B} \\pm \\frac{C}{D} = \\frac{A \\cdot D \\pm C \\cdot B}{B \\cdot D}\\]</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 3.4 — 同分母加减</div>
    <div class="env-body">
        <p>计算 \\(\\dfrac{x+1}{x-2} - \\dfrac{3}{x-2}\\)。</p>
        <p><strong>解：</strong>分母相同，直接分子相减：</p>
        <p>\\[\\frac{x+1}{x-2} - \\frac{3}{x-2} = \\frac{(x+1) - 3}{x-2} = \\frac{x-2}{x-2} = 1 \\quad (x \\neq 2)\\]</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 3.5 — 异分母加减</div>
    <div class="env-body">
        <p>计算 \\(\\dfrac{1}{x} + \\dfrac{1}{x+1}\\)。</p>
        <p><strong>解：</strong>公分母为 \\(x(x+1)\\)，通分后：</p>
        <p>\\[\\frac{1}{x} + \\frac{1}{x+1} = \\frac{x+1}{x(x+1)} + \\frac{x}{x(x+1)} = \\frac{(x+1) + x}{x(x+1)} = \\frac{2x+1}{x(x+1)}\\]</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 3.6 — 混合运算</div>
    <div class="env-body">
        <p>化简 \\(\\left(\\dfrac{x}{x+1} - \\dfrac{1}{x+1}\\right) \\div \\dfrac{x-1}{x^2+x}\\)。</p>
        <p><strong>解：</strong>先算括号内（同分母减法）：</p>
        <p>\\[\\frac{x}{x+1} - \\frac{1}{x+1} = \\frac{x-1}{x+1}\\]</p>
        <p>注意 \\(x^2 + x = x(x+1)\\)，再做除法：</p>
        <p>\\[\\frac{x-1}{x+1} \\div \\frac{x-1}{x(x+1)} = \\frac{x-1}{x+1} \\cdot \\frac{x(x+1)}{x-1} = x \\quad (x \\neq 0, \\, x \\neq \\pm 1)\\]</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意 — 常见错误</div>
    <div class="env-body">
        <p><strong>错误 1：</strong>异分母直接加减分子。\\(\\dfrac{1}{x} + \\dfrac{1}{y} \\neq \\dfrac{2}{x+y}\\)，正确结果是 \\(\\dfrac{x+y}{xy}\\)。</p>
        <p><strong>错误 2：</strong>约分时只约分子或分母的一部分。\\(\\dfrac{x+2}{x} \\neq 2\\)（不能把 \\(x\\) 从分子的一项中约去）。</p>
        <p><strong>错误 3：</strong>忘记结果要化为最简分式。运算完成后检查分子分母是否有公因式。</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 通分就是"找共同语言"</div>
    <div class="env-body">
        <p>两个异分母分式无法直接比较大小或相加，就像用不同单位（米和英尺）的量不能直接相加一样。通分的过程就是把它们"翻译"成同一种分母（同一种单位），这样分子才能直接运算。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-fraction-operations"></div>
`,
            visualizations: [
                {
                    id: 'viz-fraction-operations',
                    title: '分式加法：通分过程演示',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 40, originX: 280, originY: 200 });
                        var ctx = viz.ctx;
                        var d1 = 2, d2 = 3; // denominators for 1/d1 + 1/d2
                        var step = 0; // 0=original, 1=identify LCD, 2=convert, 3=add

                        function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var lcd = d1 * d2 / gcd(d1, d2);
                            var m1 = lcd / d1, m2 = lcd / d2;

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('计算  1/' + d1 + ' + 1/' + d2, W / 2, 30);

                            var boxY = 70, boxH = 70, boxW = 180, gap = 30;

                            // Step 0: Original fractions
                            var leftX = W / 2 - boxW - gap / 2;
                            var rightX = W / 2 + gap / 2;

                            function drawFractionBox(x, y, numer, denom, color, label) {
                                ctx.fillStyle = viz.colors.grid;
                                ctx.strokeStyle = color;
                                ctx.lineWidth = step >= 0 ? 2 : 1;
                                ctx.beginPath();
                                ctx.roundRect(x, y, boxW, boxH, 8);
                                ctx.fill();
                                ctx.stroke();

                                // Fraction bar
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(x + boxW / 2 - 25, y + boxH / 2);
                                ctx.lineTo(x + boxW / 2 + 25, y + boxH / 2);
                                ctx.stroke();

                                ctx.fillStyle = color;
                                ctx.font = 'bold 20px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(numer, x + boxW / 2, y + boxH / 2 - 12);
                                ctx.fillText(denom, x + boxW / 2, y + boxH / 2 + 24);

                                if (label) {
                                    ctx.fillStyle = viz.colors.text;
                                    ctx.font = '11px -apple-system,sans-serif';
                                    ctx.fillText(label, x + boxW / 2, y - 8);
                                }
                            }

                            // Plus sign
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 24px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('+', W / 2, boxY + boxH / 2 + 4);

                            if (step === 0) {
                                drawFractionBox(leftX, boxY, '1', d1, viz.colors.blue, '');
                                drawFractionBox(rightX, boxY, '1', d2, viz.colors.orange, '');

                                ctx.fillStyle = viz.colors.teal;
                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.fillText('分母不同，不能直接相加', W / 2, boxY + boxH + 30);
                            }

                            if (step >= 1) {
                                drawFractionBox(leftX, boxY, '1', d1, viz.colors.blue, '');
                                drawFractionBox(rightX, boxY, '1', d2, viz.colors.orange, '');

                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('最小公分母 LCD = ' + lcd, W / 2, boxY + boxH + 28);
                            }

                            if (step >= 2) {
                                var row2Y = boxY + boxH + 50;

                                ctx.fillStyle = viz.colors.teal;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText('\u2193 \u00d7' + m1, leftX + boxW / 2, row2Y - 8);
                                ctx.fillText('\u2193 \u00d7' + m2, rightX + boxW / 2, row2Y - 8);

                                drawFractionBox(leftX, row2Y, m1, lcd, viz.colors.blue, '');
                                drawFractionBox(rightX, row2Y, m2, lcd, viz.colors.orange, '');

                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 24px -apple-system,sans-serif';
                                ctx.fillText('+', W / 2, row2Y + boxH / 2 + 4);

                                ctx.fillStyle = viz.colors.green;
                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.fillText('分母相同，可以相加', W / 2, row2Y + boxH + 20);
                            }

                            if (step >= 3) {
                                var row3Y = boxY + boxH + 50 + boxH + 40;
                                var resultNum = m1 + m2;
                                var g = gcd(resultNum, lcd);
                                var simpNum = resultNum / g;
                                var simpDen = lcd / g;

                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 16px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('=', W / 2 - 80, row3Y + 20);

                                var resultX = W / 2 - 50;
                                // Result fraction
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 22px -apple-system,sans-serif';
                                ctx.fillText(resultNum, resultX, row3Y + 6);
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(resultX - 20, row3Y + 14);
                                ctx.lineTo(resultX + 20, row3Y + 14);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText(lcd, resultX, row3Y + 38);

                                if (g > 1) {
                                    ctx.fillStyle = viz.colors.white;
                                    ctx.font = 'bold 16px -apple-system,sans-serif';
                                    ctx.fillText('=', W / 2 + 30, row3Y + 20);

                                    var simpX = W / 2 + 70;
                                    ctx.fillStyle = viz.colors.teal;
                                    ctx.font = 'bold 22px -apple-system,sans-serif';
                                    ctx.fillText(simpNum, simpX, row3Y + 6);
                                    ctx.strokeStyle = viz.colors.white;
                                    ctx.lineWidth = 2;
                                    ctx.beginPath();
                                    ctx.moveTo(simpX - 15, row3Y + 14);
                                    ctx.lineTo(simpX + 15, row3Y + 14);
                                    ctx.stroke();
                                    ctx.fillStyle = viz.colors.teal;
                                    ctx.fillText(simpDen, simpX, row3Y + 38);

                                    ctx.fillStyle = viz.colors.text;
                                    ctx.font = '11px -apple-system,sans-serif';
                                    ctx.fillText('(约分 \u00f7' + g + ')', simpX + 55, row3Y + 20);
                                }
                            }
                        }

                        VizEngine.createSlider(controls, '分母 d\u2081', 2, 8, d1, 1, function(v) {
                            d1 = v; step = 0; draw();
                        });
                        VizEngine.createSlider(controls, '分母 d\u2082', 2, 8, d2, 1, function(v) {
                            d2 = v; step = 0; draw();
                        });

                        VizEngine.createButton(controls, '下一步', function() {
                            if (step < 3) { step++; draw(); }
                        });
                        VizEngine.createButton(controls, '重置', function() {
                            step = 0; draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '计算 \\(\\dfrac{2a}{3b} \\cdot \\dfrac{9b^2}{4a^2}\\)。',
                    hint: '分子乘分子，分母乘分母，然后约分。',
                    solution: '\\(\\dfrac{2a \\cdot 9b^2}{3b \\cdot 4a^2} = \\dfrac{18ab^2}{12a^2b} = \\dfrac{3b}{2a}\\)。'
                },
                {
                    question: '计算 \\(\\dfrac{x^2 - 4}{x} \\div \\dfrac{x - 2}{x^2}\\)。',
                    hint: '除法变乘法，翻转后面的分式，然后因式分解约分。',
                    solution: '\\(\\dfrac{x^2-4}{x} \\cdot \\dfrac{x^2}{x-2} = \\dfrac{(x+2)(x-2) \\cdot x^2}{x \\cdot (x-2)} = x(x+2)\\)。'
                },
                {
                    question: '计算 \\(\\dfrac{3}{x+2} + \\dfrac{2}{x-2}\\)。',
                    hint: '公分母为 \\((x+2)(x-2)\\)。',
                    solution: '\\(\\dfrac{3(x-2)}{(x+2)(x-2)} + \\dfrac{2(x+2)}{(x+2)(x-2)} = \\dfrac{3x-6+2x+4}{(x+2)(x-2)} = \\dfrac{5x-2}{(x+2)(x-2)}\\)。'
                },
                {
                    question: '化简 \\(\\dfrac{1}{x-1} - \\dfrac{1}{x+1} - \\dfrac{2}{x^2-1}\\)。',
                    hint: '注意 \\(x^2 - 1 = (x-1)(x+1)\\)，公分母为 \\((x-1)(x+1)\\)。',
                    solution: '公分母 \\((x-1)(x+1)\\)。通分得 \\(\\dfrac{x+1-(x-1)-2}{(x-1)(x+1)} = \\dfrac{x+1-x+1-2}{(x-1)(x+1)} = \\dfrac{0}{(x-1)(x+1)} = 0\\)。'
                },
                {
                    question: '化简 \\(\\left(1 - \\dfrac{1}{x}\\right) \\div \\dfrac{x^2 - 1}{x}\\)。',
                    hint: '先将括号内化为一个分式：\\(1 - \\dfrac{1}{x} = \\dfrac{x-1}{x}\\)。',
                    solution: '\\(\\dfrac{x-1}{x} \\div \\dfrac{x^2-1}{x} = \\dfrac{x-1}{x} \\cdot \\dfrac{x}{x^2-1} = \\dfrac{x-1}{x^2-1} = \\dfrac{x-1}{(x-1)(x+1)} = \\dfrac{1}{x+1}\\)。'
                }
            ]
        },

        // ============================================================
        // Section 3: 二次根式
        // ============================================================
        {
            id: 'sec-radicals',
            title: '二次根式',
            content: `
<h2>二次根式</h2>

<p>平方根的概念我们已经有所了解：如果 \\(x^2 = a\\)，那么 \\(x\\) 就是 \\(a\\) 的平方根。二次根式 \\(\\sqrt{a}\\) 是指 \\(a\\) 的<strong>算术平方根</strong>（即非负的那个平方根）。这一节我们将系统学习二次根式的性质和运算。</p>

<p>根式在数学中有着深远的历史意义。古希腊数学家在研究正方形对角线长度时，发现了 \\(\\sqrt{2}\\) 这个无法表示为分数的数，由此引发了数学史上第一次"危机"。如今，根式运算是代数基本功的重要组成部分。</p>

<div class="env-block definition">
    <div class="env-title">定义 3.2 — 二次根式</div>
    <div class="env-body">
        <p>一般地，形如 \\(\\sqrt{a}\\)（\\(a \\geq 0\\)）的式子叫做<strong>二次根式</strong>（quadratic radical）。</p>
        <p>其中 \\(a\\) 叫做<strong>被开方数</strong>。被开方数 \\(a\\) 必须是非负数，否则 \\(\\sqrt{a}\\) 在实数范围内无意义。</p>
        <p>\\(\\sqrt{a}\\) 的结果是非负数：\\(\\sqrt{a} \\geq 0\\)。</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">性质 3.1 — 二次根式的基本性质</div>
    <div class="env-body">
        <p>（1）\\((\\sqrt{a})^2 = a \\quad (a \\geq 0)\\)</p>
        <p>（2）\\(\\sqrt{a^2} = |a| = \\begin{cases} a, & a \\geq 0 \\\\ -a, & a < 0 \\end{cases}\\)</p>
        <p>第二条性质非常重要：\\(\\sqrt{a^2}\\) 的结果是 \\(|a|\\) 而不是 \\(a\\)。因为根号的结果必须非负。</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意 — \\(\\sqrt{a^2} = |a|\\)，不是 \\(a\\)</div>
    <div class="env-body">
        <p>这是最常见的错误之一。例如 \\(\\sqrt{(-3)^2} = \\sqrt{9} = 3 = |-3|\\)，而不是 \\(-3\\)。</p>
        <p>只有当确定 \\(a \\geq 0\\) 时，才能写 \\(\\sqrt{a^2} = a\\)。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 3.7 — 化简含根号的表达式</div>
    <div class="env-body">
        <p>（1）\\(\\sqrt{16} = 4\\)。</p>
        <p>（2）\\(\\sqrt{(-5)^2} = |-5| = 5\\)。</p>
        <p>（3）当 \\(x < 0\\) 时，\\(\\sqrt{x^2} = |x| = -x\\)（注意 \\(x < 0\\) 时 \\(-x > 0\\)）。</p>
        <p>（4）\\(\\sqrt{(x-1)^2} = |x - 1|\\)，当 \\(x \\geq 1\\) 时等于 \\(x-1\\)，当 \\(x < 1\\) 时等于 \\(1 - x\\)。</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">定义 3.3 — 最简根式</div>
    <div class="env-body">
        <p>满足以下条件的二次根式叫做<strong>最简根式</strong>：</p>
        <p>（1）被开方数中不含可以开尽的因数或因式；</p>
        <p>（2）被开方数中不含分母。</p>
        <p>例如：\\(\\sqrt{3}\\) 是最简根式，而 \\(\\sqrt{12} = 2\\sqrt{3}\\) 和 \\(\\sqrt{\\dfrac{1}{2}} = \\dfrac{\\sqrt{2}}{2}\\) 都不是最简根式。</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">性质 3.2 — 根式运算法则</div>
    <div class="env-body">
        <p><strong>乘法：</strong>\\(\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab} \\quad (a \\geq 0, \\, b \\geq 0)\\)</p>
        <p><strong>除法：</strong>\\(\\dfrac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\dfrac{a}{b}} \\quad (a \\geq 0, \\, b > 0)\\)</p>
        <p><strong>加减法：</strong>只有<strong>同类根式</strong>（被开方数相同的根式）才能合并。</p>
        <p>\\[m\\sqrt{a} + n\\sqrt{a} = (m+n)\\sqrt{a}\\]</p>
        <p>不同类的根式不能直接合并，如 \\(\\sqrt{2} + \\sqrt{3}\\) 无法化简。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 3.8 — 根式的乘法与化简</div>
    <div class="env-body">
        <p>（1）\\(\\sqrt{3} \\times \\sqrt{12} = \\sqrt{3 \\times 12} = \\sqrt{36} = 6\\)。</p>
        <p>（2）化简 \\(\\sqrt{48}\\)：\\(\\sqrt{48} = \\sqrt{16 \\times 3} = 4\\sqrt{3}\\)。</p>
        <p>（3）化简 \\(\\sqrt{50} - \\sqrt{18} + \\sqrt{8}\\)：</p>
        <p>\\[= 5\\sqrt{2} - 3\\sqrt{2} + 2\\sqrt{2} = (5 - 3 + 2)\\sqrt{2} = 4\\sqrt{2}\\]</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 3.9 — 分母有理化</div>
    <div class="env-body">
        <p><strong>分母有理化</strong>是将分母中的根号去掉的过程。</p>
        <p>（1）\\(\\dfrac{1}{\\sqrt{3}} = \\dfrac{1 \\cdot \\sqrt{3}}{\\sqrt{3} \\cdot \\sqrt{3}} = \\dfrac{\\sqrt{3}}{3}\\)。</p>
        <p>（2）\\(\\dfrac{6}{\\sqrt{2}} = \\dfrac{6\\sqrt{2}}{2} = 3\\sqrt{2}\\)。</p>
        <p>（3）\\(\\dfrac{1}{\\sqrt{3} - \\sqrt{2}} = \\dfrac{\\sqrt{3} + \\sqrt{2}}{(\\sqrt{3} - \\sqrt{2})(\\sqrt{3} + \\sqrt{2})} = \\dfrac{\\sqrt{3} + \\sqrt{2}}{3 - 2} = \\sqrt{3} + \\sqrt{2}\\)。</p>
        <p>在（3）中利用了平方差公式 \\((a-b)(a+b) = a^2 - b^2\\)。</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 根式的几何意义</div>
    <div class="env-body">
        <p>\\(\\sqrt{a}\\) 的几何意义是：面积为 \\(a\\) 的正方形的边长。例如，面积为 4 的正方形边长是 \\(\\sqrt{4} = 2\\)，面积为 2 的正方形边长是 \\(\\sqrt{2} \\approx 1.414\\)。这就是为什么正方形的对角线长（面积为 2 的"倾斜正方形"）是 \\(\\sqrt{2}\\)。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-radical-number-line"></div>

<div class="viz-placeholder" data-viz="viz-radical-geometry"></div>
`,
            visualizations: [
                {
                    id: 'viz-radical-number-line',
                    title: '根式在数轴上的位置',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 280, scale: 80, originX: 60, originY: 140 });
                        var ctx = viz.ctx;
                        var n = 2;

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var oX = viz.originX, oY = viz.originY;
                            var s = viz.scale;

                            // Draw number line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(20, oY);
                            ctx.lineTo(W - 20, oY);
                            ctx.stroke();

                            // Arrow at right end
                            ctx.beginPath();
                            ctx.moveTo(W - 20, oY);
                            ctx.lineTo(W - 30, oY - 5);
                            ctx.lineTo(W - 30, oY + 5);
                            ctx.closePath();
                            ctx.fillStyle = viz.colors.axis;
                            ctx.fill();

                            // Tick marks for integers 0 to 5
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= 5; i++) {
                                var tx = oX + i * s;
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(tx, oY - 6);
                                ctx.lineTo(tx, oY + 6);
                                ctx.stroke();
                                ctx.fillText('' + i, tx, oY + 10);
                            }

                            // Mark sqrt(n)
                            var sqrtN = Math.sqrt(n);
                            var sqrtX = oX + sqrtN * s;

                            // Highlight region
                            var intBelow = Math.floor(sqrtN);
                            var intAbove = intBelow + 1;

                            // Bracket
                            ctx.strokeStyle = viz.colors.teal + '55';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(oX + intBelow * s, oY - 35);
                            ctx.lineTo(oX + intBelow * s, oY - 25);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(oX + intAbove * s, oY - 35);
                            ctx.lineTo(oX + intAbove * s, oY - 25);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(oX + intBelow * s, oY - 30);
                            ctx.lineTo(oX + intAbove * s, oY - 30);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // sqrt(n) point
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.arc(sqrtX, oY, 7, 0, Math.PI * 2);
                            ctx.fill();

                            // Label
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'bottom';
                            ctx.fillText('\u221A' + n, sqrtX, oY - 40);

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('\u2248 ' + sqrtN.toFixed(4), sqrtX, oY - 55);

                            // Additional info
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText(intBelow + ' < \u221A' + n + ' < ' + intAbove, W / 2, oY + 50);

                            // Verify: (sqrt(n))^2
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('(\u221A' + n + ')\u00B2 = ' + n, W / 2, oY + 75);

                            // Is it rational?
                            var isInteger = (sqrtN === Math.floor(sqrtN));
                            ctx.fillStyle = isInteger ? viz.colors.green : viz.colors.purple;
                            ctx.fillText(isInteger ? '\u221A' + n + ' = ' + sqrtN + '\uFF08\u6709\u7406\u6570\uFF09' : '\u221A' + n + ' \u662F\u65E0\u7406\u6570', W / 2, oY + 100);
                        }

                        VizEngine.createSlider(controls, 'n', 1, 25, n, 1, function(v) {
                            n = v; draw();
                        });

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-radical-geometry',
                    title: '根式的几何意义：正方形面积与边长',
                    description: '拖动滑块改变面积 a，观察边长 sqrt(a) 如何变化。正方形的边长就是 sqrt(a) 的几何含义。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 420, scale: 50, originX: 80, originY: 350 });
                        var ctx = viz.ctx;
                        var area = 4;

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var side = Math.sqrt(area);

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('sqrt(a) = 面积为 a 的正方形的边长', W / 2, 22);

                            // Draw grid background
                            var ox = 80, oy = 350;
                            var sc = 50;

                            // Light grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= 8; gx++) {
                                ctx.beginPath();
                                ctx.moveTo(ox + gx * sc, oy);
                                ctx.lineTo(ox + gx * sc, oy - 8 * sc);
                                ctx.stroke();
                            }
                            for (var gy = 0; gy <= 8; gy++) {
                                ctx.beginPath();
                                ctx.moveTo(ox, oy - gy * sc);
                                ctx.lineTo(ox + 8 * sc, oy - gy * sc);
                                ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(ox, oy);
                            ctx.lineTo(ox + 8 * sc, oy);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(ox, oy);
                            ctx.lineTo(ox, oy - 8 * sc);
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var lx = 1; lx <= 7; lx++) {
                                ctx.fillText(lx, ox + lx * sc, oy + 4);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var ly = 1; ly <= 7; ly++) {
                                ctx.fillText(ly, ox - 6, oy - ly * sc);
                            }

                            // Draw the square
                            var sqSize = side * sc;
                            if (sqSize > 0) {
                                // Filled square
                                ctx.fillStyle = viz.colors.blue + '44';
                                ctx.fillRect(ox, oy - sqSize, sqSize, sqSize);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2.5;
                                ctx.strokeRect(ox, oy - sqSize, sqSize, sqSize);

                                // Fill with small unit squares for integer areas
                                if (area === Math.round(area) && area <= 25) {
                                    // Show unit area squares along the diagonal concept
                                    ctx.fillStyle = viz.colors.blue + '22';
                                    for (var ui = 0; ui < Math.floor(side); ui++) {
                                        for (var uj = 0; uj < Math.floor(side); uj++) {
                                            ctx.strokeStyle = viz.colors.blue + '33';
                                            ctx.lineWidth = 0.5;
                                            ctx.strokeRect(ox + ui * sc, oy - (uj + 1) * sc, sc, sc);
                                        }
                                    }
                                }

                                // Bottom edge label (side length)
                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'top';
                                ctx.fillText('sqrt(' + area + ') = ' + side.toFixed(3), ox + sqSize / 2, oy + 18);

                                // Left edge label
                                ctx.save();
                                ctx.translate(ox - 20, oy - sqSize / 2);
                                ctx.rotate(-Math.PI / 2);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText('sqrt(' + area + ')', 0, 0);
                                ctx.restore();

                                // Area label in center
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 18px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                if (sqSize > 40) {
                                    ctx.fillText('S = ' + area, ox + sqSize / 2, oy - sqSize / 2);
                                }

                                // Diagonal for sqrt(2a) relationship
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath();
                                ctx.moveTo(ox, oy);
                                ctx.lineTo(ox + sqSize, oy - sqSize);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                var diag = side * Math.sqrt(2);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('d = ' + diag.toFixed(3), ox + sqSize / 2 + 5, oy - sqSize / 2 - 10);
                            }

                            // Info panel
                            ctx.fillStyle = viz.colors.grid;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.roundRect(W - 195, 45, 180, 100, 6);
                            ctx.fill();
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('a = ' + area, W - 180, 68);
                            ctx.fillText('sqrt(a) = ' + side.toFixed(4), W - 180, 88);
                            ctx.fillText('(sqrt(a))\u00b2 = ' + (side * side).toFixed(4), W - 180, 108);

                            var isInt = Math.abs(side - Math.round(side)) < 0.001;
                            ctx.fillStyle = isInt ? viz.colors.green : viz.colors.orange;
                            ctx.fillText(isInt ? '\u221a' + area + ' \u662f\u6574\u6570' : '\u221a' + area + ' \u662f\u65e0\u7406\u6570', W - 180, 132);
                        }

                        VizEngine.createSlider(controls, '\u9762\u79ef a', 1, 25, area, 1, function(v) {
                            area = v; draw();
                        });

                        // Preset buttons for interesting values
                        VizEngine.createButton(controls, 'a=2', function() { area = 2; draw(); });
                        VizEngine.createButton(controls, 'a=4', function() { area = 4; draw(); });
                        VizEngine.createButton(controls, 'a=9', function() { area = 9; draw(); });
                        VizEngine.createButton(controls, 'a=16', function() { area = 16; draw(); });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '\u4e0b\u5217\u54ea\u4e9b\u5f0f\u5b50\u5728\u5b9e\u6570\u8303\u56f4\u5185\u6709\u610f\u4e49\uff1f<br>(A) \\(\\sqrt{5}\\)&emsp;(B) \\(\\sqrt{-3}\\)&emsp;(C) \\(\\sqrt{0}\\)&emsp;(D) \\(\\sqrt{x^2 + 1}\\)',
                    hint: '\u88ab\u5f00\u65b9\u6570\u5fc5\u987b\u5927\u4e8e\u7b49\u4e8e 0\u3002',
                    solution: '(A) \u6709\u610f\u4e49\uff0c5 > 0\u3002(B) \u65e0\u610f\u4e49\uff0c-3 < 0\u3002(C) \u6709\u610f\u4e49\uff0c\\(\\sqrt{0} = 0\\)\u3002(D) \u6709\u610f\u4e49\uff0c\u56e0\u4e3a \\(x^2 + 1 \\geq 1 > 0\\) \u6052\u6210\u7acb\u3002\u6240\u4ee5 (A)(C)(D) \u6709\u610f\u4e49\u3002'
                },
                {
                    question: '\u5316\u7b80\uff1a(1) \\(\\sqrt{72}\\)\uff1b(2) \\(\\sqrt{\\dfrac{3}{4}}\\)\uff1b(3) \\(\\dfrac{2}{\\sqrt{5}}\\)\u3002',
                    hint: '(1) \u5206\u89e3\u4e3a\u5b8c\u5168\u5e73\u65b9\u6570 \u00d7 \u5176\u4ed6\uff1b(2) \u5206\u5b50\u5206\u6bcd\u5206\u522b\u5f00\u65b9\uff1b(3) \u5206\u6bcd\u6709\u7406\u5316\u3002',
                    solution: '(1) \\(\\sqrt{72} = \\sqrt{36 \\times 2} = 6\\sqrt{2}\\)\u3002(2) \\(\\sqrt{\\dfrac{3}{4}} = \\dfrac{\\sqrt{3}}{2}\\)\u3002(3) \\(\\dfrac{2}{\\sqrt{5}} = \\dfrac{2\\sqrt{5}}{5}\\)\u3002'
                },
                {
                    question: '\u8ba1\u7b97 \\(3\\sqrt{2} + \\sqrt{8} - \\sqrt{18}\\)\u3002',
                    hint: '\u5148\u5316\u7b80\u6bcf\u4e2a\u6839\u5f0f\u4e3a\u6700\u7b80\u6839\u5f0f\uff0c\u518d\u5408\u5e76\u540c\u7c7b\u6839\u5f0f\u3002',
                    solution: '\\(\\sqrt{8} = 2\\sqrt{2}\\)\uff0c\\(\\sqrt{18} = 3\\sqrt{2}\\)\u3002\u6240\u4ee5 \\(3\\sqrt{2} + 2\\sqrt{2} - 3\\sqrt{2} = 2\\sqrt{2}\\)\u3002'
                },
                {
                    question: '\u5206\u6bcd\u6709\u7406\u5316\uff1a\\(\\dfrac{1}{\\sqrt{5} + \\sqrt{3}}\\)\u3002',
                    hint: '\u5206\u5b50\u5206\u6bcd\u540c\u4e58 \\(\\sqrt{5} - \\sqrt{3}\\)\uff0c\u5229\u7528\u5e73\u65b9\u5dee\u516c\u5f0f\u3002',
                    solution: '\\(\\dfrac{1}{\\sqrt{5}+\\sqrt{3}} = \\dfrac{\\sqrt{5}-\\sqrt{3}}{(\\sqrt{5})^2 - (\\sqrt{3})^2} = \\dfrac{\\sqrt{5}-\\sqrt{3}}{5 - 3} = \\dfrac{\\sqrt{5}-\\sqrt{3}}{2}\\)\u3002'
                },
                {
                    question: '\u5df2\u77e5 \\(x < 2\\)\uff0c\u5316\u7b80 \\(\\sqrt{(x-2)^2}\\)\u3002',
                    hint: '\\(\\sqrt{a^2} = |a|\\)\uff0c\u518d\u6839\u636e \\(x - 2\\) \u7684\u7b26\u53f7\u53bb\u7edd\u5bf9\u503c\u3002',
                    solution: '\\(\\sqrt{(x-2)^2} = |x - 2|\\)\u3002\u56e0\u4e3a \\(x < 2\\)\uff0c\u6240\u4ee5 \\(x - 2 < 0\\)\uff0c\u4e8e\u662f \\(|x-2| = -(x-2) = 2 - x\\)\u3002'
                }
            ]
        }
    ]
});
