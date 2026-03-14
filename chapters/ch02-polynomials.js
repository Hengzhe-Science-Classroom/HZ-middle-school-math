window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch02',
    number: 2,
    title: '整式与因式分解',
    subtitle: '从单项式到因式分解',
    sections: [
        // ============================================================
        // Section 1: 单项式与多项式
        // ============================================================
        {
            id: 'sec-monomials-polynomials',
            title: '单项式与多项式',
            content: `
<h2>单项式与多项式</h2>

<p>在第一章中，我们用字母表示数，写出了像 \\(2a\\)、\\(3x + 1\\)、\\(\\pi r^2\\) 这样的代数式。这些代数式中，有些只含有数与字母的乘积，有些则是多个这样的乘积之和。为了更精确地研究它们的结构和运算规律，我们需要给它们分类命名。</p>

<div class="env-block definition">
    <div class="env-title">定义 2.1 — 单项式</div>
    <div class="env-body">
        <p>由数与字母的<strong>乘积</strong>组成的代数式叫做<strong>单项式</strong>（monomial）。单独的一个数或一个字母也是单项式。</p>
        <p>例如：\\(3x^2y\\)、\\(-5a\\)、\\(\\dfrac{2}{3}m^3\\)、\\(7\\)、\\(x\\) 都是单项式。</p>
    </div>
</div>

<p>每个单项式都有两个重要的"身份信息"：<strong>系数</strong>和<strong>次数</strong>。系数告诉我们"倍率是多少"，次数告诉我们"字母乘了多少次"。</p>

<div class="env-block definition">
    <div class="env-title">定义 2.2 — 系数与次数</div>
    <div class="env-body">
        <p><strong>系数</strong>：单项式中的数字因数叫做这个单项式的系数（coefficient）。</p>
        <p><strong>次数</strong>：单项式中所有字母的指数之和叫做这个单项式的次数（degree）。</p>
        <p>例如：\\(3x^2y\\) 的系数是 \\(3\\)，次数是 \\(2 + 1 = 3\\)（三次单项式）。</p>
        <p>\\(-5a\\) 的系数是 \\(-5\\)，次数是 \\(1\\)。单独的数 \\(7\\) 的次数是 \\(0\\)。</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意</div>
    <div class="env-body">
        <p>（1）系数包括前面的符号。例如 \\(-5a\\) 的系数是 \\(-5\\)，不是 \\(5\\)。</p>
        <p>（2）当系数为 \\(1\\) 或 \\(-1\\) 时，"1" 通常省略不写：\\(x^2\\) 的系数是 \\(1\\)，\\(-ab\\) 的系数是 \\(-1\\)。</p>
        <p>（3）\\(\\pi\\) 是数字，不是字母。所以 \\(\\pi r^2\\) 的系数是 \\(\\pi\\)，次数是 \\(2\\)。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 2.1 — 辨认单项式的系数和次数</div>
    <div class="env-body">
        <p>指出下列单项式的系数和次数：</p>
        <p>（1）\\(-\\dfrac{1}{3}x^2y^3\\)：系数为 \\(-\\dfrac{1}{3}\\)，次数为 \\(2 + 3 = 5\\)。</p>
        <p>（2）\\(ab^2c\\)：系数为 \\(1\\)（省略不写），次数为 \\(1 + 2 + 1 = 4\\)。</p>
        <p>（3）\\(-x\\)：系数为 \\(-1\\)，次数为 \\(1\\)。</p>
    </div>
</div>

<p>在实际问题中，一个表达式往往是多个单项式的和。比如长方形的周长 \\(2a + 2b\\) 就是两个单项式 \\(2a\\) 和 \\(2b\\) 的和。</p>

<div class="env-block definition">
    <div class="env-title">定义 2.3 — 多项式</div>
    <div class="env-body">
        <p>几个单项式的<strong>和</strong>叫做<strong>多项式</strong>（polynomial）。其中每个单项式叫做多项式的<strong>项</strong>（term），不含字母的项叫做<strong>常数项</strong>。</p>
        <p>多项式中次数最高的项的次数，就是这个多项式的<strong>次数</strong>。</p>
        <p>例如：\\(3x^2 - 5x + 1\\) 是二次三项式，各项为 \\(3x^2\\)、\\(-5x\\)、\\(1\\)，常数项为 \\(1\\)。</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 单项式和多项式的关系</div>
    <div class="env-body">
        <p>单项式就像积木的"单块"，多项式就像用若干单块积木拼成的"组合"。每一块有自己的大小（系数）和复杂度（次数），组合的复杂度取决于其中最复杂的那一块。</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">定义 2.4 — 整式</div>
    <div class="env-body">
        <p>单项式与多项式统称为<strong>整式</strong>。</p>
        <p>注意：含有分母中有字母的式子（如 \\(\\dfrac{1}{x}\\)）不是整式，而是分式，将在后续章节学习。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 2.2 — 多项式的分类</div>
    <div class="env-body">
        <p>指出下列多项式的项、次数和常数项：</p>
        <p>（1）\\(x^3 - 2x^2 + x - 4\\)：四项，三次多项式，常数项为 \\(-4\\)。</p>
        <p>（2）\\(a^2b + 3ab - 7\\)：三项，三次多项式（\\(a^2b\\) 的次数是 \\(2 + 1 = 3\\)），常数项为 \\(-7\\)。</p>
        <p>（3）\\(5y - 1\\)：两项，一次多项式（一次二项式），常数项为 \\(-1\\)。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-monomial-anatomy"></div>
`,
            visualizations: [
                {
                    id: 'viz-monomial-anatomy',
                    title: '单项式解剖器',
                    description: '调整系数和各字母的指数，观察单项式的构成、系数和次数如何变化。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 340, scale: 40, originX: 280, originY: 170 });
                        var ctx = viz.ctx;
                        var coeff = 3, expX = 2, expY = 1;

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;

                            // Build monomial string
                            var monoStr = '';
                            var absCoeff = Math.abs(coeff);
                            if (coeff < 0) monoStr += '-';
                            if (absCoeff !== 1 || (expX === 0 && expY === 0)) monoStr += absCoeff;
                            if (expX > 0) { monoStr += 'x'; if (expX > 1) monoStr += '^' + expX; }
                            if (expY > 0) { monoStr += 'y'; if (expY > 1) monoStr += '^' + expY; }
                            if (coeff === 1 && expX === 0 && expY === 0) monoStr = '1';
                            if (coeff === -1 && expX === 0 && expY === 0) monoStr = '-1';

                            var degree = (coeff === 0) ? 0 : expX + expY;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 28px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(monoStr, W / 2, 50);

                            // Divider line
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(60, 80);
                            ctx.lineTo(W - 60, 80);
                            ctx.stroke();

                            // Info boxes
                            var boxW = 140, boxH = 70, gap = 30;
                            var startX = (W - 3 * boxW - 2 * gap) / 2;
                            var boxY = 110;

                            var labels = ['系数', '次数', '类型'];
                            var values = ['' + coeff, '' + degree, degree === 0 ? '常数' : degree + '次单项式'];
                            var colors = [viz.colors.blue, viz.colors.orange, viz.colors.teal];

                            for (var i = 0; i < 3; i++) {
                                var bx = startX + i * (boxW + gap);
                                ctx.fillStyle = colors[i] + '22';
                                ctx.strokeStyle = colors[i];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.roundRect(bx, boxY, boxW, boxH, 8);
                                ctx.fill();
                                ctx.stroke();

                                ctx.fillStyle = colors[i];
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(labels[i], bx + boxW / 2, boxY + 20);

                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 20px -apple-system,sans-serif';
                                ctx.fillText(values[i], bx + boxW / 2, boxY + 52);
                            }

                            // Visual: colored blocks representing "multiplied letters"
                            var blockY = 220;
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('字母因子分解：', W / 2, blockY);

                            var factors = [];
                            for (var ix = 0; ix < expX; ix++) factors.push({ letter: 'x', color: viz.colors.blue });
                            for (var iy = 0; iy < expY; iy++) factors.push({ letter: 'y', color: viz.colors.orange });

                            if (factors.length === 0) {
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('(无字母因子)', W / 2, blockY + 40);
                            } else {
                                var bSize = 36;
                                var totalW = factors.length * (bSize + 8) - 8;
                                var sx = (W - totalW) / 2;
                                for (var fi = 0; fi < factors.length; fi++) {
                                    var fx = sx + fi * (bSize + 8);
                                    ctx.fillStyle = factors[fi].color + '44';
                                    ctx.strokeStyle = factors[fi].color;
                                    ctx.lineWidth = 2;
                                    ctx.beginPath();
                                    ctx.roundRect(fx, blockY + 20, bSize, bSize, 6);
                                    ctx.fill();
                                    ctx.stroke();

                                    ctx.fillStyle = viz.colors.white;
                                    ctx.font = 'bold 18px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.fillText(factors[fi].letter, fx + bSize / 2, blockY + 20 + bSize / 2 + 6);
                                }

                                // Multiplication signs between
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '16px -apple-system,sans-serif';
                                for (var mi = 0; mi < factors.length - 1; mi++) {
                                    var mx = sx + (mi + 1) * (bSize + 8) - 8;
                                    ctx.fillText('\u00d7', mx, blockY + 20 + bSize / 2 + 6);
                                }
                            }

                            // Bottom note
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('次数 = 所有字母指数之和 = ' + expX + ' + ' + expY + ' = ' + degree, W / 2, H - 20);
                        }

                        VizEngine.createSlider(controls, '系数', -9, 9, coeff, 1, function(v) { coeff = v; draw(); });
                        VizEngine.createSlider(controls, 'x 的指数', 0, 5, expX, 1, function(v) { expX = v; draw(); });
                        VizEngine.createSlider(controls, 'y 的指数', 0, 5, expY, 1, function(v) { expY = v; draw(); });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '指出单项式 \\(-\\dfrac{2}{5}x^3y^2z\\) 的系数和次数。',
                    hint: '系数是数字因数（含符号），次数是所有字母指数之和。',
                    solution: '系数为 \\(-\\dfrac{2}{5}\\)，次数为 \\(3 + 2 + 1 = 6\\)。'
                },
                {
                    question: '下列代数式中，哪些是单项式？哪些是多项式？<br>\\(3a^2b\\)，\\(x + y\\)，\\(\\dfrac{1}{x}\\)，\\(7\\)，\\(m^2 - 2m + 1\\)',
                    hint: '单项式是数与字母的乘积；多项式是几个单项式的和；分母含字母的不是整式。',
                    solution: '单项式：\\(3a^2b\\)、\\(7\\)。多项式：\\(x + y\\)、\\(m^2 - 2m + 1\\)。\\(\\dfrac{1}{x}\\) 不是整式（分式）。'
                },
                {
                    question: '多项式 \\(4x^3 - 2x^2y + xy^2 - 5\\) 有几项？是几次多项式？常数项是多少？',
                    hint: '找出次数最高的项。注意 \\(-2x^2y\\) 的次数是 \\(2 + 1 = 3\\)。',
                    solution: '共四项。最高次项为 \\(4x^3\\) 或 \\(-2x^2y\\) 或 \\(xy^2\\)，次数均为 3，所以是<strong>三次</strong>四项式。常数项为 \\(-5\\)。'
                },
                {
                    question: '写出一个三次二项式，使其含有字母 \\(a\\) 和 \\(b\\)。',
                    hint: '二项式有两项，其中至少一项的次数为 3。',
                    solution: '答案不唯一。例如 \\(a^2b + 3\\)（\\(a^2b\\) 的次数为 \\(2+1=3\\)），或 \\(a^3 - b\\)，或 \\(2ab^2 + a\\) 等。'
                },
                {
                    question: '若单项式 \\(5x^{m+1}y^3\\) 与 \\(-3x^4y^{2n-1}\\) 是同类项，求 \\(m\\) 和 \\(n\\) 的值。',
                    hint: '同类项要求字母相同且各字母的指数分别相等。',
                    solution: '同类项要求：\\(m + 1 = 4\\)，所以 \\(m = 3\\)；\\(3 = 2n - 1\\)，所以 \\(n = 2\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 整式的加减乘
        // ============================================================
        {
            id: 'sec-operations',
            title: '整式的加减乘',
            content: `
<h2>整式的加减乘</h2>

<p>学会了单项式和多项式的概念之后，我们来研究它们的运算。整式的加减运算建立在"合并同类项"和"去括号"两个基本操作之上，而整式的乘法则需要用到分配律（乘法对加法的分配）。</p>

<div class="env-block definition">
    <div class="env-title">定义 2.5 — 同类项</div>
    <div class="env-body">
        <p>所含字母相同，并且相同字母的指数也分别相等的项叫做<strong>同类项</strong>（like terms）。</p>
        <p>例如：\\(3x^2y\\) 与 \\(-7x^2y\\) 是同类项；\\(2ab\\) 与 \\(5ba\\) 是同类项（乘法交换律）。</p>
        <p>但 \\(3x^2y\\) 与 \\(3xy^2\\) 不是同类项（指数不同）。</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">合并同类项法则</div>
    <div class="env-body">
        <p>合并同类项时，将<strong>系数相加</strong>，字母和字母的指数不变。</p>
        <p>\\[3x^2y + (-7x^2y) = (3 + (-7))x^2y = -4x^2y\\]</p>
        <p>这本质上就是分配律的逆用：\\(3a + (-7)a = (3 - 7)a = -4a\\)。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 2.3 — 合并同类项</div>
    <div class="env-body">
        <p>化简 \\(5a^2b - 3ab + 2a^2b + ab - 1\\)。</p>
        <p><strong>解：</strong>找出同类项并合并：</p>
        <p>\\(= (5a^2b + 2a^2b) + (-3ab + ab) - 1\\)</p>
        <p>\\(= 7a^2b - 2ab - 1\\)</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">去括号法则</div>
    <div class="env-body">
        <p><strong>括号前是"+"号</strong>：去掉括号和前面的"+"号，括号内各项符号不变。</p>
        <p>\\[a + (b - c) = a + b - c\\]</p>
        <p><strong>括号前是"-"号</strong>：去掉括号和前面的"-"号，括号内各项<strong>变号</strong>。</p>
        <p>\\[a - (b - c) = a - b + c\\]</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意</div>
    <div class="env-body">
        <p>去括号时，"-"号后面的括号中<strong>每一项</strong>都要变号，不能只变第一项。</p>
        <p>常见错误：\\(3 - (2x - 1) = 3 - 2x - 1\\)（错！\\(-1\\) 应变为 \\(+1\\)）</p>
        <p>正确：\\(3 - (2x - 1) = 3 - 2x + 1 = 4 - 2x\\)</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 2.4 — 整式的加减</div>
    <div class="env-body">
        <p>化简 \\((3x^2 - 2x + 1) - (x^2 + 4x - 3)\\)。</p>
        <p><strong>解：</strong></p>
        <p>去括号：\\(3x^2 - 2x + 1 - x^2 - 4x + 3\\)</p>
        <p>合并同类项：\\(2x^2 - 6x + 4\\)</p>
    </div>
</div>

<p>整式的加减解决了"把同类的合起来"的问题。接下来我们看整式的乘法，它需要用到指数的运算法则和分配律。</p>

<div class="env-block theorem">
    <div class="env-title">整式乘法</div>
    <div class="env-body">
        <p><strong>单项式 \\(\\times\\) 单项式：</strong>系数相乘，相同字母的指数相加。</p>
        <p>\\[3x^2 \\cdot 2x^3 = 6x^5\\]</p>
        <p><strong>单项式 \\(\\times\\) 多项式：</strong>用分配律，单项式分别乘多项式的每一项。</p>
        <p>\\[2x(3x^2 - x + 4) = 6x^3 - 2x^2 + 8x\\]</p>
        <p><strong>多项式 \\(\\times\\) 多项式：</strong>用分配律，第一个多项式的每一项分别乘第二个多项式的每一项，再合并同类项。</p>
        <p>\\[(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6\\]</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 2.5 — 多项式乘法</div>
    <div class="env-body">
        <p>计算 \\((2x - 1)(3x + 4)\\)。</p>
        <p><strong>解：</strong></p>
        <p>\\(= 2x \\cdot 3x + 2x \\cdot 4 + (-1) \\cdot 3x + (-1) \\cdot 4\\)</p>
        <p>\\(= 6x^2 + 8x - 3x - 4\\)</p>
        <p>\\(= 6x^2 + 5x - 4\\)</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 乘法与面积</div>
    <div class="env-body">
        <p>多项式乘法可以用面积来理解。\\((x + 2)(x + 3)\\) 相当于一个长为 \\(x + 3\\)、宽为 \\(x + 2\\) 的长方形面积，可以分割成四个小矩形：\\(x^2\\)、\\(3x\\)、\\(2x\\)、\\(6\\)。总面积就是 \\(x^2 + 5x + 6\\)。这个"面积模型"的思想在下一节将更加重要。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-like-terms"></div>
`,
            visualizations: [
                {
                    id: 'viz-like-terms',
                    title: '多项式乘法面积模型',
                    description: '调整 \\(a\\) 和 \\(b\\) 的值，观察 \\((x+a)(x+b)\\) 的面积如何分解为四块。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var aVal = 2, bVal = 3, xVal = 4;

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var margin = 60;
                            var maxDim = Math.max(xVal + aVal, xVal + bVal, 1);
                            var scale = (Math.min(W, H) - 2 * margin - 40) / maxDim;

                            var ox = margin + 20, oy = margin;
                            var xPx = xVal * scale, aPx = aVal * scale, bPx = bVal * scale;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('(x + ' + aVal + ')(x + ' + bVal + ') 的面积分解', W / 2, 25);

                            // Draw 4 rectangles
                            // Top-left: x * x = x^2
                            ctx.fillStyle = viz.colors.blue + '55';
                            ctx.fillRect(ox, oy, xPx, xPx);
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(ox, oy, xPx, xPx);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('x\u00b2', ox + xPx / 2, oy + xPx / 2 + 5);

                            // Top-right: x * b = bx
                            ctx.fillStyle = viz.colors.teal + '55';
                            ctx.fillRect(ox + xPx, oy, bPx, xPx);
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.strokeRect(ox + xPx, oy, bPx, xPx);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText(bVal + 'x', ox + xPx + bPx / 2, oy + xPx / 2 + 5);

                            // Bottom-left: a * x = ax
                            ctx.fillStyle = viz.colors.orange + '55';
                            ctx.fillRect(ox, oy + xPx, xPx, aPx);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.strokeRect(ox, oy + xPx, xPx, aPx);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText(aVal + 'x', ox + xPx / 2, oy + xPx + aPx / 2 + 5);

                            // Bottom-right: a * b
                            ctx.fillStyle = viz.colors.purple + '55';
                            ctx.fillRect(ox + xPx, oy + xPx, bPx, aPx);
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.strokeRect(ox + xPx, oy + xPx, bPx, aPx);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('' + (aVal * bVal), ox + xPx + bPx / 2, oy + xPx + aPx / 2 + 5);

                            // Dimension labels
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            // top edge
                            ctx.fillText('x = ' + xVal, ox + xPx / 2, oy - 10);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('' + bVal, ox + xPx + bPx / 2, oy - 10);
                            // left edge
                            ctx.save();
                            ctx.translate(ox - 12, oy + xPx / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('x = ' + xVal, 0, 0);
                            ctx.restore();
                            ctx.save();
                            ctx.translate(ox - 12, oy + xPx + aPx / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('' + aVal, 0, 0);
                            ctx.restore();

                            // Result
                            var product = xVal * xVal + (aVal + bVal) * xVal + aVal * bVal;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            var ry = oy + xPx + aPx + 30;
                            ctx.fillText('= x\u00b2 + ' + bVal + 'x + ' + aVal + 'x + ' + (aVal * bVal), ox, ry);
                            ctx.fillText('= x\u00b2 + ' + (aVal + bVal) + 'x + ' + (aVal * bVal), ox, ry + 24);
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('当 x = ' + xVal + ' 时，面积 = ' + product, ox, ry + 52);
                        }

                        VizEngine.createSlider(controls, 'x', 1, 8, xVal, 1, function(v) { xVal = v; draw(); });
                        VizEngine.createSlider(controls, 'a', 1, 6, aVal, 1, function(v) { aVal = v; draw(); });
                        VizEngine.createSlider(controls, 'b', 1, 6, bVal, 1, function(v) { bVal = v; draw(); });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '合并同类项：\\(4x^2y - 3xy + 2x^2y + 5xy - 1\\)。',
                    hint: '找出同类项：\\(4x^2y\\) 与 \\(2x^2y\\)，\\(-3xy\\) 与 \\(5xy\\)。',
                    solution: '\\(= (4 + 2)x^2y + (-3 + 5)xy - 1 = 6x^2y + 2xy - 1\\)。'
                },
                {
                    question: '化简 \\(2(3a - b) - 3(a - 2b)\\)。',
                    hint: '先去括号（注意"-"号后每一项变号），再合并同类项。',
                    solution: '去括号：\\(6a - 2b - 3a + 6b\\)。合并：\\(3a + 4b\\)。'
                },
                {
                    question: '计算 \\(-2x^2 \\cdot 3x^3y\\)。',
                    hint: '系数相乘，同底数幂的指数相加。',
                    solution: '\\((-2) \\times 3 = -6\\)，\\(x^{2+3} = x^5\\)，\\(y\\) 保留。结果为 \\(-6x^5y\\)。'
                },
                {
                    question: '计算 \\(3a(2a^2 - a + 4)\\)。',
                    hint: '用分配律，\\(3a\\) 分别乘括号内每一项。',
                    solution: '\\(= 3a \\cdot 2a^2 + 3a \\cdot (-a) + 3a \\cdot 4 = 6a^3 - 3a^2 + 12a\\)。'
                },
                {
                    question: '计算 \\((x + 5)(x - 2)\\)。',
                    hint: '逐项相乘再合并：\\(x \\cdot x + x \\cdot (-2) + 5 \\cdot x + 5 \\cdot (-2)\\)。',
                    solution: '\\(= x^2 - 2x + 5x - 10 = x^2 + 3x - 10\\)。'
                }
            ]
        },

        // ============================================================
        // Section 3: 乘法公式
        // ============================================================
        {
            id: 'sec-formulas',
            title: '乘法公式',
            content: `
<h2>乘法公式</h2>

<p>在多项式乘法中，有一些特殊形式的乘法结果可以总结为公式，称为<strong>乘法公式</strong>。掌握它们不仅能加速计算，更重要的是为下一节的因式分解打好基础。</p>

<div class="env-block theorem">
    <div class="env-title">乘法公式 I — 完全平方公式</div>
    <div class="env-body">
        <p>\\[(a + b)^2 = a^2 + 2ab + b^2\\]</p>
        <p>\\[(a - b)^2 = a^2 - 2ab + b^2\\]</p>
        <p><strong>口诀：</strong>首平方，尾平方，二倍乘积在中央。</p>
    </div>
</div>

<p>为什么 \\((a + b)^2 = a^2 + 2ab + b^2\\)？我们可以用多项式乘法来推导：</p>

<div class="env-block proof">
    <div class="env-title">推导</div>
    <div class="env-body">
        <p>\\((a + b)^2 = (a + b)(a + b)\\)</p>
        <p>\\(= a \\cdot a + a \\cdot b + b \\cdot a + b \\cdot b\\)</p>
        <p>\\(= a^2 + ab + ab + b^2\\)</p>
        <p>\\(= a^2 + 2ab + b^2\\)</p>
    </div>
</div>

<p>但代数推导只是其中一种理解方式。更直观的方法是用几何面积来理解：一个边长为 \\(a + b\\) 的正方形，可以被分割成四块。这正是下面的可视化所展示的。</p>

<div class="viz-placeholder" data-viz="viz-square-formula"></div>

<div class="env-block warning">
    <div class="env-title">注意</div>
    <div class="env-body">
        <p>\\((a + b)^2 \\neq a^2 + b^2\\)！中间的 \\(2ab\\) 不能丢掉。</p>
        <p>这是初学者最常犯的错误之一。从几何上看，如果漏掉 \\(2ab\\)，就等于漏掉了两个宽为 \\(a\\)、高为 \\(b\\) 的长方形面积。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 2.6 — 完全平方公式的应用</div>
    <div class="env-body">
        <p>（1）\\((3x + 2)^2 = (3x)^2 + 2 \\cdot 3x \\cdot 2 + 2^2 = 9x^2 + 12x + 4\\)</p>
        <p>（2）\\((5a - 3b)^2 = (5a)^2 - 2 \\cdot 5a \\cdot 3b + (3b)^2 = 25a^2 - 30ab + 9b^2\\)</p>
        <p>（3）\\(101^2 = (100 + 1)^2 = 10000 + 200 + 1 = 10201\\)</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">乘法公式 II — 平方差公式</div>
    <div class="env-body">
        <p>\\[(a + b)(a - b) = a^2 - b^2\\]</p>
        <p>两个数的和与差的积，等于这两个数的平方差。</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">推导</div>
    <div class="env-body">
        <p>\\((a + b)(a - b) = a^2 - ab + ab - b^2 = a^2 - b^2\\)</p>
        <p>中间的 \\(-ab\\) 和 \\(+ab\\) 恰好抵消。</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 平方差的几何意义</div>
    <div class="env-body">
        <p>想象一个边长为 \\(a\\) 的大正方形（面积 \\(a^2\\)），从它的一角挖去一个边长为 \\(b\\) 的小正方形（面积 \\(b^2\\)），剩下的 L 形区域面积为 \\(a^2 - b^2\\)。把这个 L 形剪开重新拼成一个长方形，恰好是长 \\(a + b\\)、宽 \\(a - b\\) 的矩形。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-diff-squares"></div>

<div class="env-block example">
    <div class="env-title">例 2.7 — 平方差公式的应用</div>
    <div class="env-body">
        <p>（1）\\((x + 5)(x - 5) = x^2 - 25\\)</p>
        <p>（2）\\((3m + 2n)(3m - 2n) = 9m^2 - 4n^2\\)</p>
        <p>（3）\\(99 \\times 101 = (100 - 1)(100 + 1) = 10000 - 1 = 9999\\)</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 2.8 — 综合运用</div>
    <div class="env-body">
        <p>计算 \\((a + 2b)^2 - (a + 2b)(a - 2b)\\)。</p>
        <p><strong>解：</strong></p>
        <p>\\(= (a^2 + 4ab + 4b^2) - (a^2 - 4b^2)\\)</p>
        <p>\\(= a^2 + 4ab + 4b^2 - a^2 + 4b^2\\)</p>
        <p>\\(= 4ab + 8b^2\\)</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-square-formula',
                    title: '代数面积模型：\\((a+b)^2 = a^2 + 2ab + b^2\\)',
                    description: '拖动滑块改变 \\(a\\) 和 \\(b\\) 的值，观察正方形如何分解为四个区域。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 440, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var a = 4, b = 2;

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var margin = 70;
                            var maxSide = a + b;
                            var scale = (Math.min(W - 40, H - 120) - margin) / maxSide;

                            var ox = margin, oy = 50;
                            var aPx = a * scale, bPx = b * scale;
                            var side = aPx + bPx;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('(a + b)\u00b2 = a\u00b2 + 2ab + b\u00b2', W / 2, 28);

                            // Draw outer square border
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2.5;
                            ctx.strokeRect(ox, oy, side, side);

                            // a^2 block (top-left)
                            ctx.fillStyle = viz.colors.blue + '66';
                            ctx.fillRect(ox, oy, aPx, aPx);
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(ox, oy, aPx, aPx);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('a\u00b2', ox + aPx / 2, oy + aPx / 2 + 6);
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('= ' + (a * a), ox + aPx / 2, oy + aPx / 2 + 24);

                            // ab block (top-right)
                            ctx.fillStyle = viz.colors.teal + '55';
                            ctx.fillRect(ox + aPx, oy, bPx, aPx);
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.strokeRect(ox + aPx, oy, bPx, aPx);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('ab', ox + aPx + bPx / 2, oy + aPx / 2 + 6);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('= ' + (a * b), ox + aPx + bPx / 2, oy + aPx / 2 + 22);

                            // ab block (bottom-left)
                            ctx.fillStyle = viz.colors.orange + '55';
                            ctx.fillRect(ox, oy + aPx, aPx, bPx);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.strokeRect(ox, oy + aPx, aPx, bPx);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('ab', ox + aPx / 2, oy + aPx + bPx / 2 + 6);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('= ' + (a * b), ox + aPx / 2, oy + aPx + bPx / 2 + 22);

                            // b^2 block (bottom-right)
                            ctx.fillStyle = viz.colors.purple + '55';
                            ctx.fillRect(ox + aPx, oy + aPx, bPx, bPx);
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.strokeRect(ox + aPx, oy + aPx, bPx, bPx);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('b\u00b2', ox + aPx + bPx / 2, oy + aPx + bPx / 2 + 6);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.purple;
                            ctx.fillText('= ' + (b * b), ox + aPx + bPx / 2, oy + aPx + bPx / 2 + 22);

                            // Dimension labels (top)
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('a = ' + a, ox + aPx / 2, oy - 10);
                            ctx.fillStyle = viz.colors.purple;
                            ctx.fillText('b = ' + b, ox + aPx + bPx / 2, oy - 10);

                            // Dimension labels (left)
                            ctx.save();
                            ctx.translate(ox - 14, oy + aPx / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.textAlign = 'center';
                            ctx.fillText('a = ' + a, 0, 0);
                            ctx.restore();

                            ctx.save();
                            ctx.translate(ox - 14, oy + aPx + bPx / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.purple;
                            ctx.textAlign = 'center';
                            ctx.fillText('b = ' + b, 0, 0);
                            ctx.restore();

                            // Total dimension (right)
                            ctx.save();
                            ctx.translate(ox + side + 16, oy + side / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('a + b = ' + (a + b), 0, 0);
                            ctx.restore();

                            // Formula result at bottom
                            var fy = oy + side + 30;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var total = a * a + 2 * a * b + b * b;
                            ctx.fillText('(' + a + ' + ' + b + ')\u00b2 = ' + (a * a) + ' + 2\u00d7' + (a * b) + ' + ' + (b * b) + ' = ' + total, W / 2, fy);

                            // Color legend
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            var ly = fy + 25;
                            var items = [
                                { c: viz.colors.blue, t: 'a\u00b2 = ' + (a * a) },
                                { c: viz.colors.teal, t: 'ab = ' + (a * b) },
                                { c: viz.colors.orange, t: 'ab = ' + (a * b) },
                                { c: viz.colors.purple, t: 'b\u00b2 = ' + (b * b) }
                            ];
                            var lx = (W - items.length * 110) / 2;
                            for (var i = 0; i < items.length; i++) {
                                ctx.fillStyle = items[i].c;
                                ctx.fillRect(lx + i * 110, ly - 8, 12, 12);
                                ctx.fillText(items[i].t, lx + i * 110 + 16, ly + 2);
                            }
                        }

                        VizEngine.createSlider(controls, 'a', 1, 8, a, 1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', 1, 6, b, 1, function(v) { b = v; draw(); });

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-diff-squares',
                    title: '平方差公式几何证明：\\((a+b)(a-b) = a^2 - b^2\\)',
                    description: '观察如何将 L 形区域重新排列为长方形，直观理解平方差公式。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 420, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var a = 5, b = 2;
                        var showRearrange = false;

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var scale = (Math.min(W / 2 - 60, H - 140)) / a;

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('(a+b)(a\u2212b) = a\u00b2 \u2212 b\u00b2', W / 2, 28);

                            if (!showRearrange) {
                                // Left: show a^2 square with b^2 cut out
                                var ox = 80, oy = 60;
                                var aPx = a * scale, bPx = b * scale;

                                // Full a^2 square (faint)
                                ctx.fillStyle = viz.colors.blue + '22';
                                ctx.fillRect(ox, oy, aPx, aPx);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(ox, oy, aPx, aPx);

                                // b^2 square to cut (top-right corner)
                                ctx.fillStyle = viz.colors.red + '44';
                                ctx.fillRect(ox + aPx - bPx, oy, bPx, bPx);
                                ctx.strokeStyle = viz.colors.red;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(ox + aPx - bPx, oy, bPx, bPx);

                                // L-shape highlight: bottom strip + left strip of top
                                // Bottom strip: a x (a-b)
                                ctx.fillStyle = viz.colors.teal + '44';
                                ctx.fillRect(ox, oy + bPx, aPx, aPx - bPx);
                                // Left of top strip: (a-b) x b
                                ctx.fillStyle = viz.colors.orange + '44';
                                ctx.fillRect(ox, oy, aPx - bPx, bPx);

                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 1.5;
                                ctx.strokeRect(ox, oy + bPx, aPx, aPx - bPx);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.strokeRect(ox, oy, aPx - bPx, bPx);

                                // Labels
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('a\u00b2', ox + aPx / 2, oy + aPx + 20);

                                ctx.fillStyle = viz.colors.red;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.fillText('b\u00b2', ox + aPx - bPx / 2, oy + bPx / 2 + 5);
                                ctx.fillText('(cut)', ox + aPx - bPx / 2, oy + bPx / 2 + 20);

                                // Dimension labels
                                ctx.fillStyle = viz.colors.blue;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText('a = ' + a, ox + aPx / 2, oy - 10);

                                ctx.save();
                                ctx.translate(ox - 14, oy + aPx / 2);
                                ctx.rotate(-Math.PI / 2);
                                ctx.fillText('a = ' + a, 0, 0);
                                ctx.restore();

                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText('b=' + b, ox + aPx - bPx / 2, oy - 24);

                                // Explanation text
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('L \u5f62\u533a\u57df\u9762\u79ef = a\u00b2 \u2212 b\u00b2 = ' + (a * a) + ' \u2212 ' + (b * b) + ' = ' + (a * a - b * b), W / 2, oy + aPx + 50);
                                ctx.fillText('\u70b9\u51fb "\u91cd\u65b0\u62fc\u63a5" \u770b\u5982\u4f55\u53d8\u6210\u77e9\u5f62', W / 2, oy + aPx + 72);

                            } else {
                                // Right: rearranged as rectangle (a+b) x (a-b)
                                var ox2 = (W - (a + b) * scale) / 2, oy2 = 70;
                                var abPx = (a + b) * scale;
                                var ambPx = (a - b) * scale;

                                // Bottom strip: a x (a-b)
                                ctx.fillStyle = viz.colors.teal + '44';
                                ctx.fillRect(ox2, oy2, a * scale, ambPx);
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(ox2, oy2, a * scale, ambPx);

                                // Top piece rotated: b x (a-b) placed next to it
                                ctx.fillStyle = viz.colors.orange + '44';
                                ctx.fillRect(ox2 + a * scale, oy2, b * scale, ambPx);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.strokeRect(ox2 + a * scale, oy2, b * scale, ambPx);

                                // Labels inside
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('a \u00d7 (a\u2212b)', ox2 + a * scale / 2, oy2 + ambPx / 2 + 5);
                                ctx.fillText('b \u00d7 (a\u2212b)', ox2 + a * scale + b * scale / 2, oy2 + ambPx / 2 + 5);

                                // Outer rectangle border
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 2.5;
                                ctx.strokeRect(ox2, oy2, abPx, ambPx);

                                // Dimension labels
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.fillText('a + b = ' + (a + b), ox2 + abPx / 2, oy2 - 12);

                                ctx.save();
                                ctx.translate(ox2 - 16, oy2 + ambPx / 2);
                                ctx.rotate(-Math.PI / 2);
                                ctx.fillText('a \u2212 b = ' + (a - b), 0, 0);
                                ctx.restore();

                                // Result
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                var ry = oy2 + ambPx + 40;
                                ctx.fillText('\u77e9\u5f62\u9762\u79ef = (a+b)(a\u2212b) = ' + (a + b) + ' \u00d7 ' + (a - b) + ' = ' + ((a + b) * (a - b)), W / 2, ry);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.fillText('\u6240\u4ee5 a\u00b2 \u2212 b\u00b2 = (a+b)(a\u2212b)', W / 2, ry + 28);
                            }
                        }

                        VizEngine.createSlider(controls, 'a', 3, 8, a, 1, function(v) {
                            a = v;
                            if (b >= a) b = a - 1;
                            draw();
                        });
                        VizEngine.createSlider(controls, 'b', 1, 7, b, 1, function(v) {
                            if (v < a) { b = v; draw(); }
                        });
                        VizEngine.createButton(controls, '\u91cd\u65b0\u62fc\u63a5', function() {
                            showRearrange = !showRearrange;
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '用完全平方公式计算 \\((2x + 3y)^2\\)。',
                    hint: '令 \\(a = 2x\\)，\\(b = 3y\\)，代入 \\((a+b)^2 = a^2 + 2ab + b^2\\)。',
                    solution: '\\((2x)^2 + 2 \\cdot 2x \\cdot 3y + (3y)^2 = 4x^2 + 12xy + 9y^2\\)。'
                },
                {
                    question: '用完全平方公式计算 \\((4a - b)^2\\)。',
                    hint: '代入 \\((a-b)^2 = a^2 - 2ab + b^2\\)，其中"a"替换为 \\(4a\\)，"b"替换为 \\(b\\)。',
                    solution: '\\((4a)^2 - 2 \\cdot 4a \\cdot b + b^2 = 16a^2 - 8ab + b^2\\)。'
                },
                {
                    question: '用平方差公式计算 \\((5x + 3)(5x - 3)\\)。',
                    hint: '\\((a+b)(a-b) = a^2 - b^2\\)，令 \\(a = 5x\\)，\\(b = 3\\)。',
                    solution: '\\((5x)^2 - 3^2 = 25x^2 - 9\\)。'
                },
                {
                    question: '利用乘法公式计算 \\(998 \\times 1002\\)。',
                    hint: '\\(998 = 1000 - 2\\)，\\(1002 = 1000 + 2\\)。',
                    solution: '\\((1000 - 2)(1000 + 2) = 1000^2 - 2^2 = 1000000 - 4 = 999996\\)。'
                },
                {
                    question: '化简 \\((x + 1)^2 - (x - 1)^2\\)。',
                    hint: '分别展开两个完全平方，再相减；或者把整体看成平方差公式 \\(A^2 - B^2 = (A+B)(A-B)\\)。',
                    solution: '<strong>方法一（展开）：</strong>\\((x^2 + 2x + 1) - (x^2 - 2x + 1) = 4x\\)。<br><strong>方法二（平方差）：</strong>\\(= [(x+1) + (x-1)][(x+1) - (x-1)] = 2x \\cdot 2 = 4x\\)。'
                }
            ]
        },

        // ============================================================
        // Section 4: 因式分解
        // ============================================================
        {
            id: 'sec-factoring',
            title: '因式分解',
            content: `
<h2>因式分解</h2>

<p>在上一节我们学习了如何将乘积展开为多项式（乘法公式），这一节的任务恰好相反：把多项式写成几个整式的<strong>乘积</strong>。这个过程叫做<strong>因式分解</strong>（factoring），它是乘法展开的逆运算。</p>

<div class="env-block definition">
    <div class="env-title">定义 2.6 — 因式分解</div>
    <div class="env-body">
        <p>把一个多项式化为几个整式的<strong>乘积</strong>的形式，叫做把这个多项式<strong>因式分解</strong>（或分解因式）。</p>
        <p>例如：\\(6x^2 + 3x = 3x(2x + 1)\\) 就是一个因式分解。</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 展开与因式分解的关系</div>
    <div class="env-body">
        <p>乘法展开和因式分解是一对逆运算，就像加法和减法、乘法和除法的关系一样。</p>
        <p>\\[3x(2x + 1) \\xrightarrow{\\text{展开}} 6x^2 + 3x \\xrightarrow{\\text{因式分解}} 3x(2x + 1)\\]</p>
        <p>展开是"拆开包装"，因式分解是"重新打包"。</p>
    </div>
</div>

<p>因式分解是代数中极其重要的技能。它能简化计算，也是解方程、化简分式的基础。下面介绍三种基本方法。</p>

<div class="env-block theorem">
    <div class="env-title">方法一：提公因式法</div>
    <div class="env-body">
        <p>如果多项式的各项都含有公因式，可以把这个公因式提到括号外面。</p>
        <p>\\[ma + mb + mc = m(a + b + c)\\]</p>
        <p>这实际上是分配律 \\(m(a + b + c) = ma + mb + mc\\) 的逆用。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 2.9 — 提公因式法</div>
    <div class="env-body">
        <p>（1）\\(6x^3 - 4x^2 + 2x = 2x(3x^2 - 2x + 1)\\)</p>
        <p>公因式为 \\(2x\\)（系数的最大公因数是 2，字母取最低次幂）。</p>
        <p>（2）\\(3a(x - y) + 2b(x - y) = (x - y)(3a + 2b)\\)</p>
        <p>公因式为整体 \\((x - y)\\)。</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">方法二：公式法</div>
    <div class="env-body">
        <p><strong>平方差公式（逆用）：</strong></p>
        <p>\\[a^2 - b^2 = (a + b)(a - b)\\]</p>
        <p><strong>完全平方公式（逆用）：</strong></p>
        <p>\\[a^2 + 2ab + b^2 = (a + b)^2\\]</p>
        <p>\\[a^2 - 2ab + b^2 = (a - b)^2\\]</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 2.10 — 公式法</div>
    <div class="env-body">
        <p>（1）\\(x^2 - 9 = x^2 - 3^2 = (x + 3)(x - 3)\\)（平方差）</p>
        <p>（2）\\(4a^2 - 25b^2 = (2a)^2 - (5b)^2 = (2a + 5b)(2a - 5b)\\)（平方差）</p>
        <p>（3）\\(x^2 + 6x + 9 = x^2 + 2 \\cdot x \\cdot 3 + 3^2 = (x + 3)^2\\)（完全平方）</p>
        <p>（4）\\(9m^2 - 12m + 4 = (3m)^2 - 2 \\cdot 3m \\cdot 2 + 2^2 = (3m - 2)^2\\)（完全平方）</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意</div>
    <div class="env-body">
        <p>因式分解要分解到不能再分解为止。例如：</p>
        <p>\\(2x^2 - 8 = 2(x^2 - 4) = 2(x + 2)(x - 2)\\)</p>
        <p>如果只写 \\(2(x^2 - 4)\\) 就停下来，分解还不彻底。</p>
        <p>另外，提公因式法通常先于公式法使用：先提公因式，再对括号内的部分用公式。</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">方法三：十字相乘法</div>
    <div class="env-body">
        <p>对于形如 \\(x^2 + (p + q)x + pq\\) 的二次三项式，可以分解为：</p>
        <p>\\[x^2 + (p + q)x + pq = (x + p)(x + q)\\]</p>
        <p>关键是找到两个数 \\(p, q\\)，使得它们的<strong>和</strong>等于一次项系数，<strong>积</strong>等于常数项。</p>
        <p>更一般地，对于 \\(ax^2 + bx + c\\)，找 \\(m, n\\) 和 \\(r, s\\) 使得 \\(a = mr\\)，\\(c = ns\\)，\\(b = ms + nr\\)，则：</p>
        <p>\\[ax^2 + bx + c = (mx + n)(rx + s)\\]</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 2.11 — 十字相乘法</div>
    <div class="env-body">
        <p>（1）分解 \\(x^2 + 5x + 6\\)。</p>
        <p>找两个数，和为 5，积为 6：\\(p = 2, q = 3\\)。</p>
        <p>\\(x^2 + 5x + 6 = (x + 2)(x + 3)\\)</p>
        <p>（2）分解 \\(x^2 - x - 12\\)。</p>
        <p>找两个数，和为 \\(-1\\)，积为 \\(-12\\)：\\(p = 3, q = -4\\)。</p>
        <p>\\(x^2 - x - 12 = (x + 3)(x - 4)\\)</p>
        <p>（3）分解 \\(2x^2 + 7x + 3\\)。</p>
        <p>十字相乘：\\(2x^2 + 7x + 3 = (2x + 1)(x + 3)\\)</p>
        <p>验证：\\(2x \\cdot 3 + 1 \\cdot x = 6x + x = 7x\\)。正确。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 2.12 — 综合运用多种方法</div>
    <div class="env-body">
        <p>分解 \\(3x^3 - 12x\\)。</p>
        <p><strong>解：</strong></p>
        <p>第一步（提公因式）：\\(= 3x(x^2 - 4)\\)</p>
        <p>第二步（平方差公式）：\\(= 3x(x + 2)(x - 2)\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-factoring-cross"></div>
`,
            visualizations: [
                {
                    id: 'viz-factoring-cross',
                    title: '十字相乘法可视化',
                    description: '输入二次三项式 \\(x^2 + bx + c\\) 的系数，观察如何找到分解因子。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var bCoeff = 5, cCoeff = 6;

                        function findFactors(b, c) {
                            // Find p, q such that p + q = b and p * q = c
                            var absC = Math.abs(c);
                            for (var i = -absC; i <= absC; i++) {
                                if (i === 0 && c !== 0) continue;
                                if (c % i === 0) {
                                    var j = c / i;
                                    if (i + j === b) return [i, j];
                                }
                            }
                            return null;
                        }

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 18px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var polyStr = 'x\u00b2';
                            if (bCoeff > 0) polyStr += ' + ' + bCoeff + 'x';
                            else if (bCoeff < 0) polyStr += ' \u2212 ' + Math.abs(bCoeff) + 'x';
                            if (cCoeff > 0) polyStr += ' + ' + cCoeff;
                            else if (cCoeff < 0) polyStr += ' \u2212 ' + Math.abs(cCoeff);
                            ctx.fillText(polyStr, W / 2, 35);

                            var factors = findFactors(bCoeff, cCoeff);

                            if (factors) {
                                var p = factors[0], q = factors[1];

                                // Draw cross diagram
                                var cx = W / 2, cy = 160;
                                var crossW = 160, crossH = 100;

                                // Vertical line
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(cx, cy - crossH / 2);
                                ctx.lineTo(cx, cy + crossH / 2);
                                ctx.stroke();

                                // Horizontal line
                                ctx.beginPath();
                                ctx.moveTo(cx - crossW / 2, cy);
                                ctx.lineTo(cx + crossW / 2, cy);
                                ctx.stroke();

                                // Cross lines (the actual "X")
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath();
                                ctx.moveTo(cx - crossW / 2 + 20, cy - crossH / 2 + 10);
                                ctx.lineTo(cx + crossW / 2 - 20, cy + crossH / 2 - 10);
                                ctx.stroke();
                                ctx.beginPath();
                                ctx.moveTo(cx - crossW / 2 + 20, cy + crossH / 2 - 10);
                                ctx.lineTo(cx + crossW / 2 - 20, cy - crossH / 2 + 10);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Numbers
                                ctx.font = 'bold 20px -apple-system,sans-serif';
                                ctx.textAlign = 'center';

                                // Top-left: 1 (coeff of x from first factor)
                                ctx.fillStyle = viz.colors.blue;
                                ctx.fillText('1', cx - crossW / 3, cy - crossH / 3);

                                // Bottom-left: 1 (coeff of x from second factor)
                                ctx.fillStyle = viz.colors.blue;
                                ctx.fillText('1', cx - crossW / 3, cy + crossH / 3 + 6);

                                // Top-right: p
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('' + p, cx + crossW / 3, cy - crossH / 3);

                                // Bottom-right: q
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('' + q, cx + crossW / 3, cy + crossH / 3 + 6);

                                // Product labels (left side)
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'right';
                                ctx.fillText('1 \u00d7 1 = 1', cx - crossW / 2 - 10, cy + 5);

                                // Product labels (right side)
                                ctx.textAlign = 'left';
                                ctx.fillText(p + ' \u00d7 ' + q + ' = ' + (p * q), cx + crossW / 2 + 10, cy + 5);

                                // Sum labels (top)
                                ctx.textAlign = 'center';
                                ctx.fillText('1\u00d7' + q + ' + 1\u00d7' + p + ' = ' + (q + p), cx, cy - crossH / 2 - 10);

                                // Result box
                                var ry = 260;
                                ctx.fillStyle = viz.colors.green + '22';
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.roundRect(W / 2 - 180, ry, 360, 50, 10);
                                ctx.fill();
                                ctx.stroke();

                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 16px -apple-system,sans-serif';
                                ctx.textAlign = 'center';

                                var f1 = p >= 0 ? '(x + ' + p + ')' : '(x \u2212 ' + Math.abs(p) + ')';
                                var f2 = q >= 0 ? '(x + ' + q + ')' : '(x \u2212 ' + Math.abs(q) + ')';
                                ctx.fillText('= ' + f1 + f2, W / 2, ry + 30);

                                // Verification
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText('\u9a8c\u8bc1\uff1a\u548c = ' + p + ' + ' + q + ' = ' + (p + q) + ' = b\uff0c\u79ef = ' + p + ' \u00d7 ' + q + ' = ' + (p * q) + ' = c', W / 2, ry + 70);

                                // Key insight
                                ctx.fillStyle = viz.colors.teal;
                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.fillText('\u627e\u4e24\u4e2a\u6570\uff0c\u548c\u4e3a b = ' + bCoeff + '\uff0c\u79ef\u4e3a c = ' + cCoeff, W / 2, ry + 100);

                            } else {
                                // Cannot factor with integers
                                ctx.fillStyle = viz.colors.red;
                                ctx.font = '16px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('\u627e\u4e0d\u5230\u6574\u6570 p, q \u4f7f\u5f97 p + q = ' + bCoeff + ' \u4e14 p \u00d7 q = ' + cCoeff, W / 2, 160);
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.fillText('\u8be5\u591a\u9879\u5f0f\u4e0d\u80fd\u7528\u6574\u6570\u8fdb\u884c\u5341\u5b57\u76f8\u4e58\u6cd5\u5206\u89e3', W / 2, 190);
                            }
                        }

                        VizEngine.createSlider(controls, 'b (\u4e00\u6b21\u9879\u7cfb\u6570)', -10, 10, bCoeff, 1, function(v) { bCoeff = v; draw(); });
                        VizEngine.createSlider(controls, 'c (\u5e38\u6570\u9879)', -12, 12, cCoeff, 1, function(v) { cCoeff = v; draw(); });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '因式分解 \\(8a^2b - 12ab^2\\)。',
                    hint: '找公因式：系数的最大公因数是 4，字母公因式是 \\(ab\\)。',
                    solution: '\\(= 4ab(2a - 3b)\\)。'
                },
                {
                    question: '因式分解 \\(x^2 - 16\\)。',
                    hint: '\\(16 = 4^2\\)，用平方差公式。',
                    solution: '\\(= (x + 4)(x - 4)\\)。'
                },
                {
                    question: '因式分解 \\(x^2 + 10x + 25\\)。',
                    hint: '\\(25 = 5^2\\)，\\(10x = 2 \\cdot x \\cdot 5\\)，符合完全平方公式。',
                    solution: '\\(= (x + 5)^2\\)。'
                },
                {
                    question: '因式分解 \\(x^2 + 2x - 15\\)。',
                    hint: '用十字相乘法：找两个数，和为 2，积为 \\(-15\\)。',
                    solution: '\\(5 + (-3) = 2\\)，\\(5 \\times (-3) = -15\\)。所以 \\(x^2 + 2x - 15 = (x + 5)(x - 3)\\)。'
                },
                {
                    question: '因式分解 \\(3x^2 - 27\\)。',
                    hint: '先提公因式 3，再对括号内用平方差公式。',
                    solution: '\\(= 3(x^2 - 9) = 3(x + 3)(x - 3)\\)。'
                }
            ]
        }
    ]
});
