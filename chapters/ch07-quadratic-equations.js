// === Chapter 7: 一元二次方程 (Quadratic Equations) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch07',
    number: 7,
    title: '一元二次方程',
    subtitle: '二次方程的解法与判别式',
    sections: [
        // ========== Section 1: 一元二次方程的概念 ==========
        {
            id: 'sec-concept',
            title: '一元二次方程的概念',
            content: `
<h2>一元二次方程的概念</h2>

<p>在学习一元一次方程时，未知数的最高次数是 1。然而，许多实际问题需要建立未知数的平方才能描述。例如，已知一个正方形的面积为 25，求边长 \\(x\\)，就需要解方程 \\(x^2 = 25\\)。这类方程中未知数的最高次数是 2，我们称之为<strong>一元二次方程</strong>。</p>

<div class="env-block definition">
<div class="env-title">定义 7.1 一元二次方程</div>
<div class="env-body">
<p>只含有<strong>一个</strong>未知数（一元），且未知数的最高次数为 <strong>2</strong>（二次）的<strong>整式方程</strong>，叫做<strong>一元二次方程</strong>。</p>
<p>一般形式：</p>
<p>\\[ax^2 + bx + c = 0 \\quad (a \\neq 0)\\]</p>
<p>其中 \\(a\\) 是<strong>二次项系数</strong>，\\(b\\) 是<strong>一次项系数</strong>，\\(c\\) 是<strong>常数项</strong>。</p>
</div>
</div>

<p>注意 \\(a \\neq 0\\) 这一条件至关重要。如果 \\(a = 0\\)，方程就退化为一元一次方程 \\(bx + c = 0\\)，不再是二次方程。</p>

<div class="env-block example">
<div class="env-title">例 1：识别一元二次方程</div>
<div class="env-body">
<p>判断以下哪些是一元二次方程：</p>
<p>(1) \\(3x^2 - 5x + 1 = 0\\)&emsp;(2) \\(x^2 + y = 4\\)&emsp;(3) \\(x^3 - x = 0\\)&emsp;(4) \\(2x^2 = 8\\)</p>
<p><strong>解：</strong></p>
<p>(1) 是一元二次方程（\\(a = 3, b = -5, c = 1\\)）。</p>
<p>(2) 不是，因为含有两个未知数 \\(x\\) 和 \\(y\\)。</p>
<p>(3) 不是，因为最高次数是 3。</p>
<p>(4) 是一元二次方程，化为一般形式为 \\(2x^2 - 8 = 0\\)（\\(a = 2, b = 0, c = -8\\)）。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 2：化为一般形式</div>
<div class="env-body">
<p>将方程 \\((x+1)(x-3) = 5\\) 化为一般形式，并指出各项系数。</p>
<p><strong>解：</strong></p>
<p>展开左边：\\(x^2 - 3x + x - 3 = 5\\)</p>
<p>合并：\\(x^2 - 2x - 3 = 5\\)</p>
<p>移项：\\(x^2 - 2x - 8 = 0\\)</p>
<p>所以 \\(a = 1, b = -2, c = -8\\)。</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">直觉：为什么二次方程最多有两个解？</div>
<div class="env-body">
<p>一元二次方程 \\(ax^2 + bx + c = 0\\) 的左边是一条抛物线 \\(y = ax^2 + bx + c\\)。方程的解就是抛物线与 \\(x\\) 轴的交点。一条抛物线最多与 \\(x\\) 轴交于两点，所以一元二次方程最多有两个实数解。</p>
</div>
</div>

<div class="env-block warning">
<div class="env-title">常见错误</div>
<div class="env-body">
<p>将方程化为一般形式时，务必将右边全部移到左边，使右边为 0。例如 \\(x^2 = 3x - 2\\) 应化为 \\(x^2 - 3x + 2 = 0\\)，不能遗漏移项变号。</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-identify-quadratic"></div>
`,
            visualizations: [
                {
                    id: 'viz-identify-quadratic',
                    title: '一元二次方程识别器',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 380, scale: 40, originX: 280, originY: 280 });
                        var ctx = viz.ctx;
                        var a = 1, b = -2, c = -3;

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var W = viz.width, H = viz.height;

                            // Draw the parabola y = ax^2 + bx + c
                            if (Math.abs(a) > 0.01) {
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                var started = false;
                                for (var px = 0; px < W; px++) {
                                    var x = viz.toMath(px, 0)[0];
                                    var y = a * x * x + b * x + c;
                                    var sy = viz.toScreen(0, y)[1];
                                    if (sy >= -50 && sy <= H + 50) {
                                        if (!started) { ctx.moveTo(px, sy); started = true; }
                                        else ctx.lineTo(px, sy);
                                    }
                                }
                                ctx.stroke();
                            }

                            // Mark roots (where y = 0)
                            var disc = b * b - 4 * a * c;
                            if (Math.abs(a) > 0.01) {
                                if (disc > 0.01) {
                                    var x1 = (-b - Math.sqrt(disc)) / (2 * a);
                                    var x2 = (-b + Math.sqrt(disc)) / (2 * a);
                                    viz.drawPoint(x1, 0, viz.colors.green, 'x\u2081=' + x1.toFixed(2), 6);
                                    viz.drawPoint(x2, 0, viz.colors.orange, 'x\u2082=' + x2.toFixed(2), 6);
                                } else if (Math.abs(disc) <= 0.01) {
                                    var x0 = -b / (2 * a);
                                    viz.drawPoint(x0, 0, viz.colors.yellow, 'x=' + x0.toFixed(2), 6);
                                }
                            }

                            // Display equation
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var eqStr = '';
                            if (a !== 0) eqStr += (a === 1 ? '' : a === -1 ? '-' : a) + 'x\u00b2';
                            if (b > 0) eqStr += ' + ' + (b === 1 ? '' : b) + 'x';
                            else if (b < 0) eqStr += ' - ' + (b === -1 ? '' : Math.abs(b)) + 'x';
                            if (c > 0) eqStr += ' + ' + c;
                            else if (c < 0) eqStr += ' - ' + Math.abs(c);
                            eqStr += ' = 0';
                            ctx.fillText(eqStr, W / 2, 20);

                            // Discriminant info
                            ctx.font = '13px -apple-system,sans-serif';
                            if (Math.abs(a) < 0.01) {
                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText('a = 0, 不是二次方程！', W / 2, 42);
                            } else {
                                ctx.fillStyle = disc > 0.01 ? viz.colors.green : (Math.abs(disc) <= 0.01 ? viz.colors.yellow : viz.colors.red);
                                var rootInfo = disc > 0.01 ? '两个不等实根' : (Math.abs(disc) <= 0.01 ? '两个相等实根' : '无实根');
                                ctx.fillText('\u0394 = ' + disc.toFixed(1) + ', ' + rootInfo, W / 2, 42);
                            }
                        }

                        VizEngine.createSlider(controls, 'a (二次项系数)', -3, 3, a, 0.5, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b (一次项系数)', -6, 6, b, 0.5, function(v) { b = v; draw(); });
                        VizEngine.createSlider(controls, 'c (常数项)', -6, 6, c, 0.5, function(v) { c = v; draw(); });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '下列方程中，哪些是一元二次方程？<br>(A) \\(x^2 + 3x = 0\\)&emsp;(B) \\(x^2 + y^2 = 1\\)&emsp;(C) \\(\\dfrac{1}{x^2} = 4\\)&emsp;(D) \\(5x^2 - 2x + 7 = 0\\)',
                    hint: '一元二次方程要求：一个未知数，最高次数为 2，且是整式方程。',
                    solution: '(A) 和 (D) 是一元二次方程。(B) 含两个未知数。(C) 不是整式方程（分母含未知数）。'
                },
                {
                    question: '将方程 \\(3x(x - 2) = x + 6\\) 化为一般形式，并写出 \\(a, b, c\\) 的值。',
                    hint: '先展开左边，再移项。',
                    solution: '展开：\\(3x^2 - 6x = x + 6\\)。移项：\\(3x^2 - 7x - 6 = 0\\)。所以 \\(a = 3, b = -7, c = -6\\)。'
                },
                {
                    question: '如果方程 \\((m-1)x^2 + 3x - 5 = 0\\) 是一元二次方程，求 \\(m\\) 的条件。',
                    hint: '二次项系数不能为零。',
                    solution: '要求 \\(m - 1 \\neq 0\\)，即 \\(m \\neq 1\\)。'
                },
                {
                    question: '将方程 \\((x+3)^2 = 2x + 5\\) 化为一般形式。',
                    hint: '展开 \\((x+3)^2 = x^2 + 6x + 9\\)，再移项。',
                    solution: '展开：\\(x^2 + 6x + 9 = 2x + 5\\)。移项：\\(x^2 + 4x + 4 = 0\\)。所以 \\(a = 1, b = 4, c = 4\\)。'
                },
                {
                    question: '一个矩形的长比宽多 3 cm，面积为 28 cm\\(^2\\)。设宽为 \\(x\\) cm，列出关于 \\(x\\) 的方程。',
                    hint: '面积 = 长 \\(\\times\\) 宽 = \\((x+3) \\cdot x\\)。',
                    solution: '\\(x(x + 3) = 28\\)，展开得 \\(x^2 + 3x - 28 = 0\\)。这是一个一元二次方程。'
                }
            ]
        },

        // ========== Section 2: 解法：因式分解、配方与公式 ==========
        {
            id: 'sec-methods',
            title: '解法：因式分解、配方与公式',
            content: `
<h2>解法：因式分解、配方与公式</h2>

<p>解一元二次方程有多种方法。我们从最简单的情况开始，逐步掌握通用的求根公式。</p>

<h3>方法一：直接开方法</h3>

<div class="env-block theorem">
<div class="env-title">直接开方法</div>
<div class="env-body">
<p>对于形如 \\(x^2 = p\\) 的方程（\\(p \\geq 0\\)）：</p>
<p>\\[x = \\pm\\sqrt{p}\\]</p>
<p>更一般地，\\((mx + n)^2 = p\\)（\\(p \\geq 0\\)）的解为 \\(mx + n = \\pm\\sqrt{p}\\)。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 1：直接开方</div>
<div class="env-body">
<p>解方程 \\((2x - 1)^2 = 9\\)。</p>
<p><strong>解：</strong>\\(2x - 1 = \\pm 3\\)</p>
<p>当 \\(2x - 1 = 3\\) 时，\\(x = 2\\)；</p>
<p>当 \\(2x - 1 = -3\\) 时，\\(x = -1\\)。</p>
</div>
</div>

<h3>方法二：因式分解法</h3>

<div class="env-block theorem">
<div class="env-title">因式分解法</div>
<div class="env-body">
<p>将方程化为 \\(a(x - r_1)(x - r_2) = 0\\) 的形式，则：</p>
<p>\\[x - r_1 = 0 \\quad \\text{或} \\quad x - r_2 = 0\\]</p>
<p>即 \\(x = r_1\\) 或 \\(x = r_2\\)。</p>
<p>核心原理：如果两个因式的乘积为零，那么至少有一个因式为零。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 2：提公因式</div>
<div class="env-body">
<p>解方程 \\(x^2 - 5x = 0\\)。</p>
<p><strong>解：</strong>提取公因式 \\(x\\)：\\(x(x - 5) = 0\\)</p>
<p>所以 \\(x = 0\\) 或 \\(x = 5\\)。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 3：十字相乘</div>
<div class="env-body">
<p>解方程 \\(x^2 - 5x + 6 = 0\\)。</p>
<p><strong>解：</strong>寻找两个数，和为 \\(-5\\)，积为 \\(6\\)。这两个数是 \\(-2\\) 和 \\(-3\\)。</p>
<p>因式分解：\\((x - 2)(x - 3) = 0\\)</p>
<p>所以 \\(x = 2\\) 或 \\(x = 3\\)。</p>
</div>
</div>

<div class="env-block warning">
<div class="env-title">常见错误</div>
<div class="env-body"><p>解 \\(x^2 = 5x\\) 时，不要两边同除以 \\(x\\)！这样会丢掉 \\(x = 0\\) 这个解。正确做法是移项后因式分解：\\(x^2 - 5x = 0\\)，\\(x(x-5) = 0\\)。</p></div>
</div>

<h3>方法三：配方法</h3>

<div class="env-block theorem">
<div class="env-title">配方法</div>
<div class="env-body">
<p>配方法的核心思想是：将 \\(ax^2 + bx + c = 0\\) 转化为 \\((x + p)^2 = q\\) 的形式，然后用直接开方法求解。</p>
<p>对于 \\(x^2 + bx + c = 0\\)（\\(a = 1\\) 的情况）：</p>
<p>\\[x^2 + bx = -c\\]</p>
<p>\\[x^2 + bx + \\left(\\frac{b}{2}\\right)^2 = -c + \\left(\\frac{b}{2}\\right)^2\\]</p>
<p>\\[\\left(x + \\frac{b}{2}\\right)^2 = \\frac{b^2 - 4c}{4}\\]</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 4：配方法</div>
<div class="env-body">
<p>用配方法解 \\(x^2 + 6x + 5 = 0\\)。</p>
<p><strong>解：</strong></p>
<p>移常数项：\\(x^2 + 6x = -5\\)</p>
<p>两边加 \\(\\left(\\dfrac{6}{2}\\right)^2 = 9\\)：\\(x^2 + 6x + 9 = -5 + 9 = 4\\)</p>
<p>配方：\\((x + 3)^2 = 4\\)</p>
<p>开方：\\(x + 3 = \\pm 2\\)</p>
<p>所以 \\(x = -1\\) 或 \\(x = -5\\)。</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-completing-square"></div>

<h3>方法四：求根公式</h3>

<div class="env-block theorem">
<div class="env-title">一元二次方程的求根公式</div>
<div class="env-body">
<p>对方程 \\(ax^2 + bx + c = 0\\)（\\(a \\neq 0\\)）使用配方法，可以推导出通用的求根公式：</p>
<p>\\[x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\]</p>
<p>前提条件：\\(b^2 - 4ac \\geq 0\\)。</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">求根公式的推导</div>
<div class="env-body">
<p>从 \\(ax^2 + bx + c = 0\\) 出发，两边除以 \\(a\\)，再配方：</p>
<p>\\[x^2 + \\frac{b}{a}x = -\\frac{c}{a}\\]</p>
<p>\\[\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2 - 4ac}{4a^2}\\]</p>
<p>当 \\(b^2 - 4ac \\geq 0\\) 时，开方即得求根公式。配方法是推导求根公式的基础。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 5：用求根公式</div>
<div class="env-body">
<p>解方程 \\(2x^2 - 3x - 2 = 0\\)。</p>
<p><strong>解：</strong>\\(a = 2, b = -3, c = -2\\)</p>
<p>\\(\\Delta = b^2 - 4ac = 9 + 16 = 25\\)</p>
<p>\\(x = \\dfrac{3 \\pm \\sqrt{25}}{4} = \\dfrac{3 \\pm 5}{4}\\)</p>
<p>\\(x_1 = \\dfrac{3 + 5}{4} = 2\\)，\\(x_2 = \\dfrac{3 - 5}{4} = -\\dfrac{1}{2}\\)</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">选择解法的建议</div>
<div class="env-body">
<p><strong>直接开方法：</strong>适用于 \\((mx + n)^2 = p\\) 形式的方程。</p>
<p><strong>因式分解法：</strong>适用于容易分解的方程，是最快捷的方法。</p>
<p><strong>配方法：</strong>是推导求根公式的基础，帮助理解原理。</p>
<p><strong>求根公式：</strong>万能方法，适用于所有一元二次方程。</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-completing-square',
                    title: '配方法几何演示',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 440, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var bVal = 6;
                        var step = 0;

                        // Completing the square for x^2 + bx:
                        // We have a square x*x and a rectangle x*b.
                        // Split the rectangle into two: x*(b/2) and x*(b/2).
                        // Rearrange to almost form a (x + b/2)^2, missing (b/2)^2.

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var half = bVal / 2;

                            // Scale factor for drawing
                            var maxSide = Math.max(Math.abs(bVal) + 2, 4);
                            var unit = Math.min(280 / maxSide, 60);
                            var ox = 60, oy = 80;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('配方法几何演示：x\u00b2 + ' + bVal + 'x', W / 2, 25);

                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.teal;
                            var stepLabels = [
                                '第1步：x\u00b2 是一个正方形，' + bVal + 'x 是一个矩形',
                                '第2步：把矩形分成两半，各为 x \u00d7 ' + half,
                                '第3步：拼成 L 形，缺角是 ' + half + ' \u00d7 ' + half + ' = ' + (half * half),
                                '第4步：补上缺角，得到 (x + ' + half + ')\u00b2'
                            ];
                            ctx.fillText(stepLabels[step], W / 2, 50);

                            if (step === 0) {
                                // Draw x^2 square (blue)
                                var xSize = 3 * unit;
                                ctx.fillStyle = viz.colors.blue + '55';
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2;
                                ctx.fillRect(ox, oy, xSize, xSize);
                                ctx.strokeRect(ox, oy, xSize, xSize);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('x\u00b2', ox + xSize / 2, oy + xSize / 2);

                                // Label sides
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.blue;
                                ctx.fillText('x', ox + xSize / 2, oy - 10);
                                ctx.save();
                                ctx.translate(ox - 10, oy + xSize / 2);
                                ctx.rotate(-Math.PI / 2);
                                ctx.fillText('x', 0, 0);
                                ctx.restore();

                                // Draw bx rectangle (orange) to the right
                                var bWidth = bVal * unit;
                                ctx.fillStyle = viz.colors.orange + '55';
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.fillRect(ox + xSize + 20, oy, bWidth, xSize);
                                ctx.strokeRect(ox + xSize + 20, oy, bWidth, xSize);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText(bVal + 'x', ox + xSize + 20 + bWidth / 2, oy + xSize / 2);

                                // Label
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('' + bVal, ox + xSize + 20 + bWidth / 2, oy - 10);
                                ctx.save();
                                ctx.translate(ox + xSize + 10, oy + xSize / 2);
                                ctx.rotate(-Math.PI / 2);
                                ctx.fillText('x', 0, 0);
                                ctx.restore();

                            } else if (step === 1) {
                                // x^2 square
                                var xSize = 3 * unit;
                                ctx.fillStyle = viz.colors.blue + '55';
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2;
                                ctx.fillRect(ox, oy, xSize, xSize);
                                ctx.strokeRect(ox, oy, xSize, xSize);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('x\u00b2', ox + xSize / 2, oy + xSize / 2);

                                // Two half-rectangles
                                var halfWidth = half * unit;

                                // First half (right side)
                                ctx.fillStyle = viz.colors.orange + '55';
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.fillRect(ox + xSize + 15, oy, halfWidth, xSize);
                                ctx.strokeRect(ox + xSize + 15, oy, halfWidth, xSize);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText(half + 'x', ox + xSize + 15 + halfWidth / 2, oy + xSize / 2);

                                // Second half
                                ctx.fillStyle = viz.colors.green + '55';
                                ctx.strokeStyle = viz.colors.green;
                                ctx.fillRect(ox + xSize + halfWidth + 30, oy, halfWidth, xSize);
                                ctx.strokeRect(ox + xSize + halfWidth + 30, oy, halfWidth, xSize);
                                ctx.fillStyle = viz.colors.white;
                                ctx.fillText(half + 'x', ox + xSize + halfWidth + 30 + halfWidth / 2, oy + xSize / 2);

                                // Labels
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('' + half, ox + xSize + 15 + halfWidth / 2, oy - 10);
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('' + half, ox + xSize + halfWidth + 30 + halfWidth / 2, oy - 10);

                            } else if (step === 2) {
                                // L-shape: x^2 + two half-rectangles arranged as L
                                var xSize = 3 * unit;
                                var halfWidth = half * unit;

                                // x^2 square (top-left)
                                ctx.fillStyle = viz.colors.blue + '55';
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2;
                                ctx.fillRect(ox, oy, xSize, xSize);
                                ctx.strokeRect(ox, oy, xSize, xSize);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('x\u00b2', ox + xSize / 2, oy + xSize / 2);

                                // First half-rect: to the right of x^2
                                ctx.fillStyle = viz.colors.orange + '55';
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.fillRect(ox + xSize, oy, halfWidth, xSize);
                                ctx.strokeRect(ox + xSize, oy, halfWidth, xSize);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText(half + 'x', ox + xSize + halfWidth / 2, oy + xSize / 2);

                                // Second half-rect: below x^2 (rotated)
                                ctx.fillStyle = viz.colors.green + '55';
                                ctx.strokeStyle = viz.colors.green;
                                ctx.fillRect(ox, oy + xSize, xSize, halfWidth);
                                ctx.strokeRect(ox, oy + xSize, xSize, halfWidth);
                                ctx.fillStyle = viz.colors.white;
                                ctx.fillText(half + 'x', ox + xSize / 2, oy + xSize + halfWidth / 2);

                                // Dashed outline for missing corner
                                ctx.strokeStyle = viz.colors.red;
                                ctx.lineWidth = 2;
                                ctx.setLineDash([5, 4]);
                                ctx.strokeRect(ox + xSize, oy + xSize, halfWidth, halfWidth);
                                ctx.setLineDash([]);
                                ctx.fillStyle = viz.colors.red + '33';
                                ctx.fillRect(ox + xSize, oy + xSize, halfWidth, halfWidth);
                                ctx.fillStyle = viz.colors.red;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText('(' + half + ')\u00b2', ox + xSize + halfWidth / 2, oy + xSize + halfWidth / 2);
                                ctx.fillText('= ' + (half * half), ox + xSize + halfWidth / 2, oy + xSize + halfWidth / 2 + 16);

                                // Dimension labels
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('x', ox + xSize / 2, oy - 10);
                                ctx.fillText('' + half, ox + xSize + halfWidth / 2, oy - 10);
                                ctx.save();
                                ctx.translate(ox - 14, oy + xSize / 2);
                                ctx.rotate(-Math.PI / 2);
                                ctx.fillText('x', 0, 0);
                                ctx.restore();
                                ctx.save();
                                ctx.translate(ox - 14, oy + xSize + halfWidth / 2);
                                ctx.rotate(-Math.PI / 2);
                                ctx.fillText('' + half, 0, 0);
                                ctx.restore();

                            } else if (step === 3) {
                                // Complete square
                                var xSize = 3 * unit;
                                var halfWidth = half * unit;
                                var totalSize = xSize + halfWidth;

                                // x^2 square (top-left)
                                ctx.fillStyle = viz.colors.blue + '55';
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2;
                                ctx.fillRect(ox, oy, xSize, xSize);
                                ctx.strokeRect(ox, oy, xSize, xSize);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('x\u00b2', ox + xSize / 2, oy + xSize / 2);

                                // Right rectangle
                                ctx.fillStyle = viz.colors.orange + '55';
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.fillRect(ox + xSize, oy, halfWidth, xSize);
                                ctx.strokeRect(ox + xSize, oy, halfWidth, xSize);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText(half + 'x', ox + xSize + halfWidth / 2, oy + xSize / 2);

                                // Bottom rectangle
                                ctx.fillStyle = viz.colors.green + '55';
                                ctx.strokeStyle = viz.colors.green;
                                ctx.fillRect(ox, oy + xSize, xSize, halfWidth);
                                ctx.strokeRect(ox, oy + xSize, xSize, halfWidth);
                                ctx.fillStyle = viz.colors.white;
                                ctx.fillText(half + 'x', ox + xSize / 2, oy + xSize + halfWidth / 2);

                                // Filled corner (red/purple)
                                ctx.fillStyle = viz.colors.purple + '77';
                                ctx.strokeStyle = viz.colors.purple;
                                ctx.lineWidth = 2;
                                ctx.fillRect(ox + xSize, oy + xSize, halfWidth, halfWidth);
                                ctx.strokeRect(ox + xSize, oy + xSize, halfWidth, halfWidth);
                                ctx.fillStyle = viz.colors.white;
                                ctx.fillText('(' + half + ')\u00b2', ox + xSize + halfWidth / 2, oy + xSize + halfWidth / 2);

                                // Big outline
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 3;
                                ctx.strokeRect(ox, oy, totalSize, totalSize);

                                // Result label
                                ctx.fillStyle = viz.colors.teal;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('(x + ' + half + ')\u00b2', ox + totalSize / 2, oy + totalSize + 25);

                                // Dimension labels
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('x + ' + half, ox + totalSize / 2, oy - 12);
                                ctx.save();
                                ctx.translate(ox - 16, oy + totalSize / 2);
                                ctx.rotate(-Math.PI / 2);
                                ctx.fillText('x + ' + half, 0, 0);
                                ctx.restore();

                                // Summary equation
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('x\u00b2 + ' + bVal + 'x + ' + (half * half) + ' = (x + ' + half + ')\u00b2', W / 2, H - 20);
                            }
                        }

                        VizEngine.createSlider(controls, 'b (一次项系数)', 2, 10, bVal, 2, function(v) {
                            bVal = v; step = 0; draw();
                        });

                        VizEngine.createButton(controls, '\u4e0a\u4e00\u6b65', function() {
                            if (step > 0) { step--; draw(); }
                        });
                        VizEngine.createButton(controls, '\u4e0b\u4e00\u6b65', function() {
                            if (step < 3) { step++; draw(); }
                        });
                        VizEngine.createButton(controls, '\u91cd\u7f6e', function() {
                            step = 0; draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '用直接开方法解方程 \\((x - 4)^2 = 16\\)。',
                    hint: '\\(x - 4 = \\pm 4\\)。',
                    solution: '\\(x - 4 = \\pm 4\\)。当 \\(x - 4 = 4\\) 时，\\(x = 8\\)；当 \\(x - 4 = -4\\) 时，\\(x = 0\\)。'
                },
                {
                    question: '用因式分解法解方程 \\(x^2 - 7x + 12 = 0\\)。',
                    hint: '找两个数，和为 \\(-7\\)，积为 \\(12\\)。',
                    solution: '两个数为 \\(-3\\) 和 \\(-4\\)。\\((x-3)(x-4) = 0\\)，所以 \\(x = 3\\) 或 \\(x = 4\\)。'
                },
                {
                    question: '用配方法解方程 \\(x^2 - 4x + 1 = 0\\)。',
                    hint: '移项后两边加 \\(4\\)，使左边成为完全平方式。',
                    solution: '\\(x^2 - 4x = -1\\)。两边加 \\(4\\)：\\((x-2)^2 = 3\\)。\\(x = 2 \\pm \\sqrt{3}\\)。'
                },
                {
                    question: '用求根公式解方程 \\(3x^2 + 5x - 2 = 0\\)。',
                    hint: '\\(a = 3, b = 5, c = -2\\)，先算 \\(\\Delta\\)。',
                    solution: '\\(\\Delta = 25 + 24 = 49\\)。\\(x = \\dfrac{-5 \\pm 7}{6}\\)。\\(x_1 = \\dfrac{2}{6} = \\dfrac{1}{3}\\)，\\(x_2 = \\dfrac{-12}{6} = -2\\)。'
                },
                {
                    question: '解方程 \\(2x^2 + 4x = 0\\)，并说明用了哪种方法。',
                    hint: '提取公因式。',
                    solution: '因式分解法。\\(2x(x + 2) = 0\\)，所以 \\(x = 0\\) 或 \\(x = -2\\)。'
                }
            ]
        },

        // ========== Section 3: 判别式与根的关系 ==========
        {
            id: 'sec-discriminant',
            title: '判别式与根的关系',
            content: `
<h2>判别式与根的关系</h2>

<p>在使用求根公式 \\(x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\) 时，根号下的表达式 \\(b^2 - 4ac\\) 决定了方程是否有实数根，以及有几个实数根。我们用希腊字母 \\(\\Delta\\)（读作"Delta"）来表示它。</p>

<div class="env-block definition">
<div class="env-title">定义 7.2 判别式</div>
<div class="env-body">
<p>对于一元二次方程 \\(ax^2 + bx + c = 0\\)（\\(a \\neq 0\\)），称</p>
<p>\\[\\Delta = b^2 - 4ac\\]</p>
<p>为该方程的<strong>判别式</strong>（discriminant）。</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">定理 7.1 判别式与根的判定</div>
<div class="env-body">
<p>设 \\(\\Delta = b^2 - 4ac\\)，则：</p>
<p><strong>(1) \\(\\Delta > 0\\)</strong>：方程有两个<strong>不相等</strong>的实数根 \\(x_{1,2} = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}\\)。</p>
<p><strong>(2) \\(\\Delta = 0\\)</strong>：方程有两个<strong>相等</strong>的实数根（重根）\\(x_1 = x_2 = -\\dfrac{b}{2a}\\)。</p>
<p><strong>(3) \\(\\Delta < 0\\)</strong>：方程<strong>没有</strong>实数根。</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">几何直觉</div>
<div class="env-body">
<p>抛物线 \\(y = ax^2 + bx + c\\) 的顶点纵坐标为 \\(-\\dfrac{\\Delta}{4a}\\)。</p>
<p>当 \\(a > 0\\) 时，抛物线开口向上。\\(\\Delta > 0\\) 意味着顶点在 \\(x\\) 轴下方，抛物线与 \\(x\\) 轴有两个交点；\\(\\Delta = 0\\) 意味着顶点恰好在 \\(x\\) 轴上，只"碰"了一下；\\(\\Delta < 0\\) 意味着顶点在 \\(x\\) 轴上方，抛物线完全不与 \\(x\\) 轴相交。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 1：不解方程，判断根的情况</div>
<div class="env-body">
<p>(1) \\(x^2 - 4x + 3 = 0\\)：\\(\\Delta = 16 - 12 = 4 > 0\\)，有两个不等实根。</p>
<p>(2) \\(x^2 - 6x + 9 = 0\\)：\\(\\Delta = 36 - 36 = 0\\)，有两个相等实根（重根）。</p>
<p>(3) \\(2x^2 + x + 1 = 0\\)：\\(\\Delta = 1 - 8 = -7 < 0\\)，无实根。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 2：含参问题</div>
<div class="env-body">
<p>已知方程 \\(x^2 + 2kx + k + 2 = 0\\) 有两个不等实根，求 \\(k\\) 的取值范围。</p>
<p><strong>解：</strong>要求 \\(\\Delta > 0\\)。</p>
<p>\\(\\Delta = (2k)^2 - 4(1)(k + 2) = 4k^2 - 4k - 8 > 0\\)</p>
<p>\\(k^2 - k - 2 > 0\\)</p>
<p>\\((k - 2)(k + 1) > 0\\)</p>
<p>所以 \\(k > 2\\) 或 \\(k < -1\\)。</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-discriminant"></div>

<h3>韦达定理（根与系数的关系）</h3>

<div class="env-block theorem">
<div class="env-title">定理 7.2 韦达定理</div>
<div class="env-body">
<p>若 \\(x_1, x_2\\) 是方程 \\(ax^2 + bx + c = 0\\)（\\(a \\neq 0\\)）的两个根，则：</p>
<p>\\[x_1 + x_2 = -\\frac{b}{a} \\qquad x_1 \\cdot x_2 = \\frac{c}{a}\\]</p>
<p>这就是<strong>韦达定理</strong>（Vieta's formulas），也称"根与系数的关系"。</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">韦达定理的推导</div>
<div class="env-body">
<p>由求根公式，\\(x_1 = \\dfrac{-b + \\sqrt{\\Delta}}{2a}\\)，\\(x_2 = \\dfrac{-b - \\sqrt{\\Delta}}{2a}\\)，直接相加和相乘即可验证韦达定理。</p>
<p>另一个角度：\\(ax^2 + bx + c = a(x - x_1)(x - x_2)\\)，展开后比较系数即得。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 3：韦达定理的应用</div>
<div class="env-body">
<p>已知方程 \\(x^2 - 5x + 3 = 0\\) 的两根为 \\(x_1, x_2\\)，求 \\(x_1^2 + x_2^2\\) 的值。</p>
<p><strong>解：</strong>由韦达定理：\\(x_1 + x_2 = 5\\)，\\(x_1 x_2 = 3\\)。</p>
<p>\\(x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 25 - 6 = 19\\)。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 4：由根反求方程</div>
<div class="env-body">
<p>已知两个数的和为 7，积为 10，求这两个数。</p>
<p><strong>解：</strong>设这两个数为 \\(x_1, x_2\\)，则 \\(x_1 + x_2 = 7\\)，\\(x_1 x_2 = 10\\)。</p>
<p>由韦达定理的逆运用，\\(x_1, x_2\\) 是方程 \\(x^2 - 7x + 10 = 0\\) 的两个根。</p>
<p>因式分解：\\((x - 2)(x - 5) = 0\\)，所以这两个数是 2 和 5。</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-discriminant',
                    title: '判别式交互器',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 440, scale: 35, originX: 280, originY: 300 });
                        var ctx = viz.ctx;
                        var a = 1, b = -2, c = -3;

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var W = viz.width, H = viz.height;
                            var disc = b * b - 4 * a * c;

                            // Draw the parabola y = ax^2 + bx + c
                            if (Math.abs(a) > 0.01) {
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                var started = false;
                                for (var px = 0; px < W; px++) {
                                    var x = viz.toMath(px, 0)[0];
                                    var y = a * x * x + b * x + c;
                                    var sy = viz.toScreen(0, y)[1];
                                    if (sy >= -100 && sy <= H + 100) {
                                        if (!started) { ctx.moveTo(px, sy); started = true; }
                                        else ctx.lineTo(px, sy);
                                    }
                                }
                                ctx.stroke();

                                // Draw vertex
                                var vx = -b / (2 * a);
                                var vy = a * vx * vx + b * vx + c;
                                viz.drawPoint(vx, vy, viz.colors.purple, '', 5);

                                // Dashed line from vertex to x-axis
                                viz.drawSegment(vx, vy, vx, 0, viz.colors.purple, 1, true);

                                // Draw roots
                                if (disc > 0.01) {
                                    var x1 = (-b - Math.sqrt(disc)) / (2 * a);
                                    var x2 = (-b + Math.sqrt(disc)) / (2 * a);
                                    viz.drawPoint(x1, 0, viz.colors.green, 'x\u2081=' + x1.toFixed(2), 6);
                                    viz.drawPoint(x2, 0, viz.colors.orange, 'x\u2082=' + x2.toFixed(2), 6);

                                    // Show Vieta's info
                                    ctx.fillStyle = viz.colors.text;
                                    ctx.font = '12px -apple-system,sans-serif';
                                    ctx.textAlign = 'left';
                                    ctx.fillText('x\u2081 + x\u2082 = ' + (x1 + x2).toFixed(2) + '  (\u2212b/a = ' + (-b / a).toFixed(2) + ')', 10, H - 40);
                                    ctx.fillText('x\u2081 \u00d7 x\u2082 = ' + (x1 * x2).toFixed(2) + '  (c/a = ' + (c / a).toFixed(2) + ')', 10, H - 22);
                                } else if (Math.abs(disc) <= 0.01) {
                                    var x0 = -b / (2 * a);
                                    viz.drawPoint(x0, 0, viz.colors.yellow, 'x=' + x0.toFixed(2) + ' (\u91cd\u6839)', 6);
                                }
                            }

                            // Info panel at top
                            // Background for info
                            ctx.fillStyle = viz.colors.bg + 'cc';
                            ctx.fillRect(0, 0, W, 70);

                            // Equation display
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var eqStr = '';
                            if (a !== 0) {
                                if (a === 1) eqStr += 'x\u00b2';
                                else if (a === -1) eqStr += '-x\u00b2';
                                else eqStr += a + 'x\u00b2';
                            }
                            if (b > 0) eqStr += ' + ' + (b === 1 ? '' : b) + 'x';
                            else if (b < 0) eqStr += ' - ' + (b === -1 ? '' : Math.abs(b)) + 'x';
                            if (c > 0) eqStr += ' + ' + c;
                            else if (c < 0) eqStr += ' - ' + Math.abs(c);
                            eqStr += ' = 0';
                            ctx.fillText('y = ' + eqStr.replace(' = 0', ''), W / 2, 20);

                            // Delta display
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            if (Math.abs(a) < 0.01) {
                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText('a = 0, \u4e0d\u662f\u4e8c\u6b21\u65b9\u7a0b', W / 2, 42);
                            } else {
                                var discColor = disc > 0.01 ? viz.colors.green : (Math.abs(disc) <= 0.01 ? viz.colors.yellow : viz.colors.red);
                                ctx.fillStyle = discColor;
                                var rootDesc = disc > 0.01 ? '\u4e24\u4e2a\u4e0d\u7b49\u5b9e\u6839' : (Math.abs(disc) <= 0.01 ? '\u4e24\u4e2a\u76f8\u7b49\u5b9e\u6839\uff08\u91cd\u6839\uff09' : '\u65e0\u5b9e\u6839');
                                ctx.fillText('\u0394 = b\u00b2 - 4ac = ' + disc.toFixed(1), W / 2, 42);
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText('\u0394 ' + (disc > 0.01 ? '> 0' : (Math.abs(disc) <= 0.01 ? '= 0' : '< 0')) + ': ' + rootDesc, W / 2, 62);
                            }
                        }

                        VizEngine.createSlider(controls, 'a', -3, 3, a, 0.5, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -8, 8, b, 0.5, function(v) { b = v; draw(); });
                        VizEngine.createSlider(controls, 'c', -8, 8, c, 0.5, function(v) { c = v; draw(); });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '不解方程，判断 \\(2x^2 + 3x + 5 = 0\\) 的根的情况。',
                    hint: '计算 \\(\\Delta = b^2 - 4ac\\)。',
                    solution: '\\(\\Delta = 9 - 40 = -31 < 0\\)，方程无实数根。'
                },
                {
                    question: '若方程 \\(x^2 - mx + 4 = 0\\) 有两个相等实根，求 \\(m\\) 的值。',
                    hint: '\\(\\Delta = 0\\) 时有重根。',
                    solution: '\\(\\Delta = m^2 - 16 = 0\\)，\\(m^2 = 16\\)，\\(m = \\pm 4\\)。'
                },
                {
                    question: '已知方程 \\(x^2 - 3x + 1 = 0\\) 的两根为 \\(x_1, x_2\\)，求 \\(\\dfrac{1}{x_1} + \\dfrac{1}{x_2}\\) 的值。',
                    hint: '通分后利用韦达定理。',
                    solution: '\\(\\dfrac{1}{x_1} + \\dfrac{1}{x_2} = \\dfrac{x_1 + x_2}{x_1 x_2} = \\dfrac{3}{1} = 3\\)。'
                },
                {
                    question: '以 2 和 \\(-5\\) 为根的一元二次方程（二次项系数为 1）是什么？',
                    hint: '由韦达定理逆用：和为 \\(-3\\)，积为 \\(-10\\)。',
                    solution: '\\(x_1 + x_2 = 2 + (-5) = -3\\)，\\(x_1 x_2 = 2 \\times (-5) = -10\\)。方程为 \\(x^2 + 3x - 10 = 0\\)。验证：\\((x-2)(x+5) = 0\\)。'
                },
                {
                    question: '已知方程 \\(2x^2 + kx + 3 = 0\\) 的一个根为 \\(x_1 = 1\\)，求另一个根 \\(x_2\\) 和 \\(k\\) 的值。',
                    hint: '将 \\(x = 1\\) 代入求 \\(k\\)，或用韦达定理 \\(x_1 x_2 = c/a\\)。',
                    solution: '由韦达定理：\\(x_1 x_2 = \\dfrac{3}{2}\\)，所以 \\(x_2 = \\dfrac{3}{2}\\)。又 \\(x_1 + x_2 = -\\dfrac{k}{2}\\)，\\(1 + \\dfrac{3}{2} = -\\dfrac{k}{2}\\)，\\(\\dfrac{5}{2} = -\\dfrac{k}{2}\\)，\\(k = -5\\)。'
                }
            ]
        }
    ]
});
