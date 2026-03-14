// === Chapter 5: 二元一次方程组 ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch05',
    number: 5,
    title: '二元一次方程组',
    subtitle: '用方程组解决多未知数问题',
    sections: [
        // ========== Section 1: 二元一次方程组的概念 ==========
        {
            id: 'sec-concept',
            title: '二元一次方程组的概念',
            content: `
<h2>二元一次方程组的概念</h2>

<p>在上一章中，我们学会了用一元一次方程求解含有一个未知数的问题。但现实中，许多问题涉及两个甚至更多的未知数。比如：小明和小红共有 15 本书，小明比小红多 3 本，各有多少本？这里有两个未知量，一个方程已经不够用了。</p>

<div class="env-block definition">
<div class="env-title">定义 1：二元一次方程</div>
<div class="env-body">
<p>含有<strong>两个</strong>未知数，并且每一项中未知数的次数都是 <strong>1</strong> 的方程，叫做<strong>二元一次方程</strong>。</p>
<p>一般形式为 \\(ax + by = c\\)，其中 \\(a\\)、\\(b\\) 不全为零。</p>
<p>例如：\\(2x + 3y = 12\\)，\\(x - y = 3\\)，\\(5x + y = 8\\) 都是二元一次方程。</p>
</div>
</div>

<p>与一元一次方程不同，一个二元一次方程通常有无穷多组解。例如 \\(x + y = 5\\) 的解可以是 \\(x = 1, y = 4\\)，也可以是 \\(x = 2, y = 3\\)，还可以是 \\(x = 0, y = 5\\)，等等。只要满足两数之和等于 5 即可。</p>

<p>我们把满足方程的一组 \\(x\\) 和 \\(y\\) 的值写成<strong>有序数对</strong> \\((x, y)\\)。例如 \\((1, 4)\\) 是 \\(x + y = 5\\) 的一组解，而 \\((4, 1)\\) 也是一组解，但 \\((1, 4)\\) 与 \\((4, 1)\\) 是不同的解（\\(x\\) 和 \\(y\\) 的值互换了）。</p>

<div class="env-block definition">
<div class="env-title">定义 2：二元一次方程组</div>
<div class="env-body">
<p>把两个含有<strong>相同未知数</strong>的二元一次方程联立起来，就组成了<strong>二元一次方程组</strong>。</p>
<p>\\[\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}\\]</p>
<p>花括号 "\\(\\{\\)" 表示这两个方程必须<strong>同时成立</strong>。</p>
</div>
</div>

<div class="env-block definition">
<div class="env-title">定义 3：方程组的解</div>
<div class="env-body">
<p>使方程组中<strong>每一个</strong>方程都成立的一组未知数的值，叫做方程组的<strong>解</strong>。方程组的解是一个有序数对 \\((x, y)\\)。</p>
<p>例如：\\((2, 3)\\) 是方程组 \\(\\begin{cases} x + y = 5 \\\\ 2x - y = 1 \\end{cases}\\) 的解，因为 \\(2 + 3 = 5\\) 且 \\(2 \\times 2 - 3 = 1\\)，两个方程同时成立。</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">直觉：为什么需要两个方程？</div>
<div class="env-body">
<p>一个二元一次方程有无穷多组解。要从中"锁定"唯一的一组，就需要再加一个<strong>独立的</strong>约束条件，也就是第二个方程。</p>
<p>打个比方：如果告诉你"两个数的和是 10"，你无法确定这两个数分别是多少；但如果再告诉你"它们的差是 2"，你就能算出这两个数是 6 和 4。两条信息共同确定了唯一的答案。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 1</div>
<div class="env-body">
<p>验证 \\((3, 1)\\) 是否为方程组 \\(\\begin{cases} 2x + y = 7 \\\\ x - y = 2 \\end{cases}\\) 的解。</p>
<p><strong>解：</strong></p>
<p>将 \\(x = 3, y = 1\\) 代入第一个方程：\\(2 \\times 3 + 1 = 7\\)，左边 = 右边。</p>
<p>将 \\(x = 3, y = 1\\) 代入第二个方程：\\(3 - 1 = 2\\)，左边 = 右边。</p>
<p>两个方程都成立，因此 \\((3, 1)\\) 是这个方程组的解。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 2</div>
<div class="env-body">
<p>写出方程 \\(x + 2y = 10\\) 的四组整数解。</p>
<p><strong>解：</strong></p>
<p>取 \\(x = 0\\)：\\(2y = 10\\)，\\(y = 5\\)，得 \\((0, 5)\\)。</p>
<p>取 \\(x = 2\\)：\\(2y = 8\\)，\\(y = 4\\)，得 \\((2, 4)\\)。</p>
<p>取 \\(x = 4\\)：\\(2y = 6\\)，\\(y = 3\\)，得 \\((4, 3)\\)。</p>
<p>取 \\(x = 10\\)：\\(2y = 0\\)，\\(y = 0\\)，得 \\((10, 0)\\)。</p>
</div>
</div>

<div class="env-block remark">
<div class="env-title">有序数对的重要性</div>
<div class="env-body">
<p>写方程组的解时，\\(x\\) 和 \\(y\\) 的顺序不能颠倒。\\((2, 3)\\) 表示 \\(x = 2, y = 3\\)，而 \\((3, 2)\\) 表示 \\(x = 3, y = 2\\)，这是两个不同的解。</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">方程组解的三种情况</div>
<div class="env-body">
<p>对于二元一次方程组 \\(\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}\\)，根据系数关系：</p>
<p><strong>唯一解</strong>（两条直线相交）：\\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\)。</p>
<p><strong>无解</strong>（两条直线平行）：\\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}\\)。</p>
<p><strong>无穷多解</strong>（两条直线重合）：\\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\)。</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-solution-verify"></div>
`,
            visualizations: [
                {
                    id: 'viz-solution-verify',
                    title: '方程组解的验证器',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 40, originX: 280, originY: 240 });
                        var ctx = viz.ctx;

                        // System: a1*x + b1*y = c1, a2*x + b2*y = c2
                        var a1 = 2, b1 = 1, c1 = 7;
                        var a2 = 1, b2 = -1, c2 = 2;
                        var testX = 3, testY = 1;

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var W = viz.width, H = viz.height;

                            // Draw line 1: a1*x + b1*y = c1 => y = (c1 - a1*x)/b1
                            if (Math.abs(b1) > 0.01) {
                                var x1a = -8, y1a = (c1 - a1 * x1a) / b1;
                                var x1b = 8, y1b = (c1 - a1 * x1b) / b1;
                                viz.drawLine(x1a, y1a, x1b, y1b, viz.colors.blue, 2);
                            } else {
                                var xv = c1 / a1;
                                viz.drawLine(xv, -8, xv, 8, viz.colors.blue, 2);
                            }

                            // Draw line 2: a2*x + b2*y = c2 => y = (c2 - a2*x)/b2
                            if (Math.abs(b2) > 0.01) {
                                var x2a = -8, y2a = (c2 - a2 * x2a) / b2;
                                var x2b = 8, y2b = (c2 - a2 * x2b) / b2;
                                viz.drawLine(x2a, y2a, x2b, y2b, viz.colors.orange, 2);
                            } else {
                                var xv2 = c2 / a2;
                                viz.drawLine(xv2, -8, xv2, 8, viz.colors.orange, 2);
                            }

                            // Line labels
                            viz.drawText(a1 + 'x + ' + (b1 < 0 ? '(' + b1 + ')' : b1) + 'y = ' + c1, 5.5, (b1 !== 0 ? (c1 - a1 * 5.5) / b1 + 0.5 : 4), viz.colors.blue, 11, 'left');
                            viz.drawText(a2 + 'x + ' + (b2 < 0 ? '(' + b2 + ')' : b2) + 'y = ' + c2, -5, (b2 !== 0 ? (c2 - a2 * (-5)) / b2 + 0.5 : -4), viz.colors.orange, 11, 'left');

                            // Test point
                            var eq1val = a1 * testX + b1 * testY;
                            var eq2val = a2 * testX + b2 * testY;
                            var ok1 = Math.abs(eq1val - c1) < 0.01;
                            var ok2 = Math.abs(eq2val - c2) < 0.01;
                            var ptColor = (ok1 && ok2) ? viz.colors.green : viz.colors.red;

                            viz.drawPoint(testX, testY, ptColor, '', 7);
                            viz.drawText('(' + testX.toFixed(1) + ', ' + testY.toFixed(1) + ')', testX + 0.3, testY + 0.5, ptColor, 12, 'left');

                            // Dashed lines from point to axes
                            viz.drawSegment(testX, 0, testX, testY, ptColor, 1, true);
                            viz.drawSegment(0, testY, testX, testY, ptColor, 1, true);

                            // Verification info
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';

                            ctx.fillStyle = ok1 ? viz.colors.green : viz.colors.red;
                            ctx.fillText('方程1: ' + a1 + '(' + testX.toFixed(1) + ') + ' + b1 + '(' + testY.toFixed(1) + ') = ' + eq1val.toFixed(1) + (ok1 ? ' = ' + c1 + ' ✓' : ' ≠ ' + c1 + ' ✗'), 10, 20);

                            ctx.fillStyle = ok2 ? viz.colors.green : viz.colors.red;
                            ctx.fillText('方程2: ' + a2 + '(' + testX.toFixed(1) + ') + (' + b2 + ')(' + testY.toFixed(1) + ') = ' + eq2val.toFixed(1) + (ok2 ? ' = ' + c2 + ' ✓' : ' ≠ ' + c2 + ' ✗'), 10, 38);

                            if (ok1 && ok2) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('是方程组的解！点在两条直线的交点上。', 10, 58);
                            } else {
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText('拖动点到两条直线的交点处', 10, 58);
                            }
                        }

                        var dragPt = viz.addDraggable('test-pt', testX, testY, viz.colors.green, 8, function(x, y) {
                            testX = Math.round(x * 2) / 2;
                            testY = Math.round(y * 2) / 2;
                            dragPt.x = testX;
                            dragPt.y = testY;
                            draw();
                        });

                        viz.animate(function() {
                            draw();
                            viz.drawDraggables();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '判断下列哪些是二元一次方程：<br>(A) \\(3x + 2 = 11\\)&emsp;(B) \\(x + y = 6\\)&emsp;(C) \\(xy = 8\\)&emsp;(D) \\(2x - 3y = 5\\)',
                    hint: '二元一次方程必须含有两个未知数，且每项中未知数的次数为 1。',
                    solution: '(B) 和 (D) 是二元一次方程。(A) 只含一个未知数（一元）；(C) 中 \\(xy\\) 是二次项（\\(x\\) 和 \\(y\\) 相乘），不符合"一次"的要求。'
                },
                {
                    question: '验证 \\((1, 2)\\) 是否为方程组 \\(\\begin{cases} 3x + y = 5 \\\\ x - 2y = -3 \\end{cases}\\) 的解。',
                    hint: '分别代入两个方程检验。',
                    solution: '方程 1：\\(3(1) + 2 = 5\\) ✓。方程 2：\\(1 - 2(2) = 1 - 4 = -3\\) ✓。两个方程都成立，所以 \\((1, 2)\\) 是方程组的解。'
                },
                {
                    question: '写出方程 \\(2x + y = 8\\) 的三组正整数解。',
                    hint: '取 \\(x = 1, 2, 3\\) 分别算出 \\(y\\) 的值，检查 \\(y\\) 是否为正整数。',
                    solution: '\\(x = 1\\)：\\(y = 6\\)，得 \\((1, 6)\\)。\\(x = 2\\)：\\(y = 4\\)，得 \\((2, 4)\\)。\\(x = 3\\)：\\(y = 2\\)，得 \\((3, 2)\\)。'
                },
                {
                    question: '\\((2, 5)\\) 和 \\((5, 2)\\) 都是方程 \\(x + y = 7\\) 的解吗？它们是同一组解吗？',
                    hint: '分别代入方程检验，注意有序数对中 \\(x\\) 和 \\(y\\) 的顺序。',
                    solution: '代入检验：\\(2 + 5 = 7\\) ✓ 和 \\(5 + 2 = 7\\) ✓，两者都是方程的解。但它们不是同一组解，因为 \\((2, 5)\\) 表示 \\(x = 2, y = 5\\)，而 \\((5, 2)\\) 表示 \\(x = 5, y = 2\\)。'
                },
                {
                    question: '方程组 \\(\\begin{cases} x + y = 6 \\\\ 2x + 2y = 10 \\end{cases}\\) 有解吗？为什么？',
                    hint: '将第一个方程两边乘以 2，与第二个方程比较。',
                    solution: '第一个方程两边乘 2 得 \\(2x + 2y = 12\\)，但第二个方程是 \\(2x + 2y = 10\\)，\\(12 \\neq 10\\)，矛盾。因此方程组无解。'
                }
            ]
        },

        // ========== Section 2: 代入消元法与加减消元法 ==========
        {
            id: 'sec-elimination',
            title: '代入消元法与加减消元法',
            content: `
<h2>代入消元法与加减消元法</h2>

<p>解二元一次方程组的核心思想叫做<strong>消元</strong>：通过变换，把含有两个未知数的问题，转化为只含一个未知数的问题。学过一元一次方程后，一个未知数的方程我们已经会解了。所以关键就在于如何"消掉"一个未知数。</p>

<p>消元有两种基本方法：<strong>代入消元法</strong>和<strong>加减消元法</strong>。两种方法的目标相同，只是操作路径不同。</p>

<div class="env-block theorem">
<div class="env-title">方法一：代入消元法（代入法）</div>
<div class="env-body">
<p>基本思路：从一个方程中，把一个未知数用另一个未知数的表达式代替，然后代入另一个方程。</p>
<p><strong>步骤：</strong></p>
<p>1. 从一个方程中，将一个未知数用另一个未知数表示出来（如 \\(y = \\cdots\\)）。</p>
<p>2. 把这个表达式代入<strong>另一个</strong>方程，消去一个未知数，得到一元一次方程。</p>
<p>3. 解这个一元一次方程，求出一个未知数的值。</p>
<p>4. 将求出的值代回第 1 步的表达式，求出另一个未知数。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 1：代入消元法</div>
<div class="env-body">
<p>解方程组 \\(\\begin{cases} y = 2x - 1 \\quad \\cdots ① \\\\ 3x + 2y = 12 \\quad \\cdots ② \\end{cases}\\)</p>
<p><strong>解：</strong></p>
<p>① 已经表示为 \\(y = 2x - 1\\) 的形式，直接代入 ②：</p>
<p>\\(3x + 2(2x - 1) = 12\\)</p>
<p>去括号：\\(3x + 4x - 2 = 12\\)</p>
<p>合并：\\(7x = 14\\)</p>
<p>解得：\\(x = 2\\)</p>
<p>将 \\(x = 2\\) 代入 ①：\\(y = 2(2) - 1 = 3\\)</p>
<p>所以方程组的解为 \\(\\begin{cases} x = 2 \\\\ y = 3 \\end{cases}\\)</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 2：代入消元法（需要先变形）</div>
<div class="env-body">
<p>解方程组 \\(\\begin{cases} x + 2y = 5 \\quad \\cdots ① \\\\ 3x - y = 1 \\quad \\cdots ② \\end{cases}\\)</p>
<p><strong>解：</strong>由 ① 得 \\(x = 5 - 2y \\quad \\cdots ③\\)</p>
<p>将 ③ 代入 ②：\\(3(5 - 2y) - y = 1\\)</p>
<p>展开：\\(15 - 6y - y = 1\\)</p>
<p>合并：\\(-7y = -14\\)，解得 \\(y = 2\\)</p>
<p>代入 ③：\\(x = 5 - 2(2) = 1\\)</p>
<p>解为 \\(\\begin{cases} x = 1 \\\\ y = 2 \\end{cases}\\)</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">方法二：加减消元法（加减法）</div>
<div class="env-body">
<p>基本思路：通过两个方程相加或相减，直接消去一个未知数。</p>
<p><strong>步骤：</strong></p>
<p>1. 观察两个方程，看某个未知数的系数是否<strong>相同</strong>或<strong>互为相反数</strong>。</p>
<p>2. 如果不满足，先将一个或两个方程<strong>乘以适当的数</strong>，使某个未知数的系数相同或相反。</p>
<p>3. 将两个方程<strong>相减</strong>（系数相同时）或<strong>相加</strong>（系数相反时），消去该未知数。</p>
<p>4. 解得到的一元一次方程，再代回求另一个未知数。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 3：加减消元法（系数相反）</div>
<div class="env-body">
<p>解方程组 \\(\\begin{cases} 3x + 2y = 16 \\quad \\cdots ① \\\\ 5x - 2y = 8 \\quad \\cdots ② \\end{cases}\\)</p>
<p><strong>解：</strong>观察到 \\(y\\) 的系数互为相反数（\\(+2\\) 和 \\(-2\\)），两式相加可消去 \\(y\\)。</p>
<p>① + ②：\\((3x + 5x) + (2y - 2y) = 16 + 8\\)</p>
<p>即 \\(8x = 24\\)，解得 \\(x = 3\\)</p>
<p>代入 ①：\\(9 + 2y = 16\\)，\\(2y = 7\\)，\\(y = 3.5\\)</p>
<p>解为 \\(\\begin{cases} x = 3 \\\\ y = 3.5 \\end{cases}\\)</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 4：加减消元法（需要先变形）</div>
<div class="env-body">
<p>解方程组 \\(\\begin{cases} 2x + 3y = 13 \\quad \\cdots ① \\\\ 5x + 2y = 16 \\quad \\cdots ② \\end{cases}\\)</p>
<p><strong>解：</strong>没有现成可消的系数。为消去 \\(y\\)，令 ① \\(\\times 2\\)，② \\(\\times 3\\)：</p>
<p>\\(4x + 6y = 26 \\quad \\cdots ③\\)</p>
<p>\\(15x + 6y = 48 \\quad \\cdots ④\\)</p>
<p>④ \\(-\\) ③：\\(11x = 22\\)，解得 \\(x = 2\\)</p>
<p>代入 ①：\\(4 + 3y = 13\\)，\\(y = 3\\)</p>
<p>解为 \\(\\begin{cases} x = 2 \\\\ y = 3 \\end{cases}\\)</p>
</div>
</div>

<div class="env-block warning">
<div class="env-title">如何选择方法？</div>
<div class="env-body">
<p>如果某个方程已经是 \\(y = \\cdots\\) 或 \\(x = \\cdots\\) 的形式，或者某个未知数的系数为 \\(\\pm 1\\)，用<strong>代入法</strong>比较方便。</p>
<p>如果某个未知数的系数已经相同或相反，用<strong>加减法</strong>更直接。</p>
<p>两种方法的本质相同（都是消元），根据具体题目灵活选择即可。</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">消元的本质</div>
<div class="env-body">
<p>"消元"的核心思想是：把复杂问题转化为已经会解的简单问题。两个未知数太多？消掉一个，变成一个未知数的方程。这种"化归"的思想，在整个数学学习中反复出现。</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-elimination-steps"></div>
`,
            visualizations: [
                {
                    id: 'viz-elimination-steps',
                    title: '消元过程步骤动画',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 440, scale: 30, originX: 280, originY: 220 });
                        var ctx = viz.ctx;

                        var method = 'substitution';
                        var step = 0;

                        // Substitution: y = 2x - 1, 3x + 2y = 12
                        var subSteps = [
                            {
                                title: '原方程组',
                                lines: ['① y = 2x - 1', '② 3x + 2y = 12'],
                                desc: '观察：①已经把 y 用 x 表示，适合代入法',
                                tag: ''
                            },
                            {
                                title: '将①代入②',
                                lines: ['把 y 替换为 (2x-1)：', '3x + 2(2x - 1) = 12'],
                                desc: '用 2x-1 替换②中的 y，消去 y',
                                tag: '代入'
                            },
                            {
                                title: '展开并合并同类项',
                                lines: ['3x + 4x - 2 = 12', '7x - 2 = 12', '7x = 14'],
                                desc: '现在只有一个未知数 x 了！',
                                tag: '消元成功'
                            },
                            {
                                title: '解出 x',
                                lines: ['7x = 14', 'x = 2'],
                                desc: '两边除以 7',
                                tag: '求解'
                            },
                            {
                                title: '代回求 y',
                                lines: ['y = 2(2) - 1', 'y = 4 - 1 = 3', '', '解：x = 2, y = 3'],
                                desc: '将 x = 2 代入① 求 y',
                                tag: '完成'
                            }
                        ];

                        // Addition: 3x + 2y = 16, 5x - 2y = 8
                        var addSteps = [
                            {
                                title: '原方程组',
                                lines: ['① 3x + 2y = 16', '② 5x - 2y = 8'],
                                desc: '观察：y 的系数 +2 和 -2 互为相反数',
                                tag: ''
                            },
                            {
                                title: '① + ② 消去 y',
                                lines: ['   3x + 2y = 16', ' + 5x - 2y =  8', '────────────', '   8x      = 24'],
                                desc: '+2y 与 -2y 相加得 0，y 被消去',
                                tag: '加法消元'
                            },
                            {
                                title: '解出 x',
                                lines: ['8x = 24', 'x = 3'],
                                desc: '两边除以 8',
                                tag: '求解'
                            },
                            {
                                title: '代回求 y',
                                lines: ['3(3) + 2y = 16', '9 + 2y = 16', '2y = 7', 'y = 3.5'],
                                desc: '将 x = 3 代入①',
                                tag: '求解'
                            },
                            {
                                title: '最终解',
                                lines: ['x = 3, y = 3.5', '', '验证②：5(3)-2(3.5)=15-7=8 ✓'],
                                desc: '别忘了验证！',
                                tag: '完成'
                            }
                        ];

                        function getSteps() {
                            return method === 'substitution' ? subSteps : addSteps;
                        }

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var steps = getSteps();
                            var curStep = Math.min(step, steps.length - 1);
                            var s = steps[curStep];

                            // Title bar
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(method === 'substitution' ? '代入消元法' : '加减消元法', W / 2, 25);

                            // Step indicator
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('步骤 ' + (curStep + 1) + ' / ' + steps.length + '：' + s.title, W / 2, 50);

                            // Content box
                            var boxX = 50, boxY = 70, boxW = W - 100, boxH = 220;
                            ctx.fillStyle = viz.colors.grid;
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.roundRect(boxX, boxY, boxW, boxH, 10);
                            ctx.fill();
                            ctx.stroke();

                            // Lines content
                            ctx.font = '17px monospace';
                            ctx.textAlign = 'center';
                            var lineH = 28;
                            var filteredLines = s.lines.filter(function(l) { return l.indexOf('────') < 0; });
                            var totalLines = s.lines.length;
                            var startY = boxY + 30 + (boxH - 60 - totalLines * lineH) / 2;

                            for (var i = 0; i < s.lines.length; i++) {
                                var line = s.lines[i];
                                var y = startY + i * lineH;
                                if (line.indexOf('────') >= 0) {
                                    ctx.strokeStyle = viz.colors.text;
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.moveTo(boxX + 60, y + 5);
                                    ctx.lineTo(boxX + boxW - 60, y + 5);
                                    ctx.stroke();
                                } else {
                                    var isResult = (s.tag === '完成' && i >= s.lines.length - 1 && line.indexOf('解') >= 0);
                                    ctx.fillStyle = isResult ? viz.colors.green : viz.colors.white;
                                    ctx.fillText(line, W / 2, y + 10);
                                }
                            }

                            // Tag badge
                            if (s.tag) {
                                var tagColor = s.tag === '完成' ? viz.colors.green : viz.colors.orange;
                                var tagW = ctx.measureText(s.tag).width + 20;
                                ctx.fillStyle = tagColor + '44';
                                ctx.beginPath();
                                ctx.roundRect(W / 2 - tagW / 2, boxY + boxH + 12, tagW, 26, 6);
                                ctx.fill();
                                ctx.fillStyle = tagColor;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(s.tag, W / 2, boxY + boxH + 29);
                            }

                            // Description
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(s.desc, W / 2, boxY + boxH + 55);

                            // Progress dots
                            for (var j = 0; j < steps.length; j++) {
                                ctx.beginPath();
                                ctx.arc(W / 2 + (j - (steps.length - 1) / 2) * 20, H - 20, 5, 0, Math.PI * 2);
                                ctx.fillStyle = j === curStep ? viz.colors.teal : viz.colors.grid;
                                ctx.fill();
                            }
                        }

                        VizEngine.createButton(controls, '代入法', function() {
                            method = 'substitution'; step = 0; draw();
                        });
                        VizEngine.createButton(controls, '加减法', function() {
                            method = 'addition'; step = 0; draw();
                        });
                        VizEngine.createButton(controls, '上一步', function() {
                            if (step > 0) { step--; draw(); }
                        });
                        VizEngine.createButton(controls, '下一步', function() {
                            var steps = getSteps();
                            if (step < steps.length - 1) { step++; draw(); }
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
                    question: '用代入法解方程组 \\(\\begin{cases} x = y + 3 \\\\ 2x + y = 9 \\end{cases}\\)',
                    hint: '将 \\(x = y + 3\\) 代入第二个方程。',
                    solution: '代入得 \\(2(y + 3) + y = 9\\)，展开 \\(2y + 6 + y = 9\\)，合并 \\(3y = 3\\)，\\(y = 1\\)。代回得 \\(x = 1 + 3 = 4\\)。解为 \\(x = 4, y = 1\\)。'
                },
                {
                    question: '用代入法解方程组 \\(\\begin{cases} 2x + y = 7 \\\\ x - 3y = 0 \\end{cases}\\)',
                    hint: '由第二个方程得 \\(x = 3y\\)，代入第一个方程。',
                    solution: '由②得 \\(x = 3y\\)。代入①：\\(2(3y) + y = 7\\)，\\(7y = 7\\)，\\(y = 1\\)。\\(x = 3(1) = 3\\)。解为 \\(x = 3, y = 1\\)。'
                },
                {
                    question: '用加减法解方程组 \\(\\begin{cases} 3x + 4y = 10 \\\\ 5x - 4y = 6 \\end{cases}\\)',
                    hint: '\\(y\\) 的系数互为相反数，两式相加。',
                    solution: '① + ②：\\(8x = 16\\)，\\(x = 2\\)。代入①：\\(6 + 4y = 10\\)，\\(4y = 4\\)，\\(y = 1\\)。解为 \\(x = 2, y = 1\\)。'
                },
                {
                    question: '用加减法解方程组 \\(\\begin{cases} 2x + 5y = 21 \\\\ 3x + 2y = 10 \\end{cases}\\)',
                    hint: '需要先将方程乘以适当的数使某个未知数的系数相同。例如：①\\(\\times 3\\)，②\\(\\times 2\\)，消去 \\(x\\)。',
                    solution: '①\\(\\times 3\\)：\\(6x + 15y = 63\\)。②\\(\\times 2\\)：\\(6x + 4y = 20\\)。相减得 \\(11y = 43\\)，\\(y = \\dfrac{43}{11}\\)。代入②：\\(3x = 10 - \\dfrac{86}{11} = \\dfrac{24}{11}\\)，\\(x = \\dfrac{8}{11}\\)。'
                },
                {
                    question: '鸡兔同笼：笼中共有鸡和兔 20 只，脚共 54 只。鸡和兔各多少只？',
                    hint: '设鸡 \\(x\\) 只、兔 \\(y\\) 只。鸡有 2 只脚，兔有 4 只脚。列出两个方程。',
                    solution: '\\(\\begin{cases} x + y = 20 \\\\ 2x + 4y = 54 \\end{cases}\\)。由①得 \\(x = 20 - y\\)。代入②：\\(2(20 - y) + 4y = 54\\)，\\(40 + 2y = 54\\)，\\(y = 7\\)。\\(x = 13\\)。鸡 13 只，兔 7 只。'
                }
            ]
        },

        // ========== Section 3: 方程组的图解法 ==========
        {
            id: 'sec-graphical',
            title: '方程组的图解法',
            content: `
<h2>方程组的图解法</h2>

<p>在前一节中，我们用代数方法（代入法和加减法）来解方程组。现在我们换一个角度，用<strong>图形</strong>来理解方程组。这将揭示方程组的一个美妙的几何含义。</p>

<div class="env-block theorem">
<div class="env-title">核心思想：方程 = 直线</div>
<div class="env-body">
<p>每一个二元一次方程 \\(ax + by = c\\) 在平面直角坐标系中，对应一条<strong>直线</strong>。</p>
<p>方程的每一组解 \\((x_0, y_0)\\) 对应直线上的一个<strong>点</strong>；反过来，直线上每一个点的坐标都是方程的一组解。</p>
<p>因此，方程组的解就是两条直线的<strong>交点坐标</strong>。</p>
</div>
</div>

<p>这就把代数问题转化为了几何问题：解方程组，就是找两条直线的交点！</p>

<div class="env-block theorem">
<div class="env-title">图解法的步骤</div>
<div class="env-body">
<p>1. 将每个方程改写为 \\(y = kx + b\\) 的形式（斜截式）。</p>
<p>2. 在坐标系中分别画出两条直线。</p>
<p>3. 读出交点的坐标，即为方程组的解。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 1：图解法</div>
<div class="env-body">
<p>用图解法求方程组 \\(\\begin{cases} x + y = 4 \\\\ x - y = 2 \\end{cases}\\) 的解。</p>
<p><strong>解：</strong>改写为斜截式：</p>
<p>方程 1：\\(y = -x + 4\\)（斜率 \\(-1\\)，截距 \\(4\\)）</p>
<p>方程 2：\\(y = x - 2\\)（斜率 \\(1\\)，截距 \\(-2\\)）</p>
<p>画图可得两条直线交于点 \\((3, 1)\\)。</p>
<p>验证：\\(3 + 1 = 4\\) ✓，\\(3 - 1 = 2\\) ✓。</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">两条直线的三种位置关系</div>
<div class="env-body">
<p>两条直线在平面上只可能有三种关系，对应方程组的三种情况：</p>
<p><strong>1. 相交（唯一解）：</strong>两直线斜率不同（\\(k_1 \\neq k_2\\)），交于唯一一点。方程组有<strong>唯一解</strong>。</p>
<p><strong>2. 平行（无解）：</strong>两直线斜率相同但截距不同（\\(k_1 = k_2\\)，\\(b_1 \\neq b_2\\)），永不相交。方程组<strong>无解</strong>。</p>
<p><strong>3. 重合（无穷多解）：</strong>两直线完全重叠（\\(k_1 = k_2\\)，\\(b_1 = b_2\\)），本质上是同一条线。方程组有<strong>无穷多解</strong>。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 2：三种情况</div>
<div class="env-body">
<p><strong>(a) 相交：</strong>\\(\\begin{cases} y = x + 1 \\\\ y = -x + 3 \\end{cases}\\)，斜率分别为 \\(1\\) 和 \\(-1\\)，交于 \\((1, 2)\\)。</p>
<p><strong>(b) 平行：</strong>\\(\\begin{cases} y = 2x + 1 \\\\ y = 2x - 3 \\end{cases}\\)，斜率都是 \\(2\\)，截距不同。无解。</p>
<p><strong>(c) 重合：</strong>\\(\\begin{cases} x + y = 3 \\\\ 2x + 2y = 6 \\end{cases}\\)，第二个方程是第一个的 2 倍，本质相同。无穷多解。</p>
</div>
</div>

<div class="env-block warning">
<div class="env-title">图解法的局限性</div>
<div class="env-body">
<p>图解法直观、形象，有助于理解方程组解的几何意义。但它的精度取决于画图的精确度，当解不是整数时，从图上读取的坐标会有误差。因此，精确求解仍然需要代数方法（代入法或加减法）。图解法更多用于<strong>估计解的范围</strong>和<strong>理解解的含义</strong>。</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">从代数到几何</div>
<div class="env-body">
<p>方程组的图解法展示了数学中一个深刻的思想：<strong>代数与几何的对应</strong>。一个等式对应一条曲线，一组解对应一个点。这种对应（解析几何）是数学中最强大的工具之一，将在高中阶段更系统地学习。</p>
</div>
</div>

<p>拖动下方的滑块，调整两条直线的斜率和截距，观察交点如何变化。试试让两条直线平行或重合：</p>

<div class="viz-placeholder" data-viz="viz-two-lines-intersection"></div>
`,
            visualizations: [
                {
                    id: 'viz-two-lines-intersection',
                    title: '两条直线交点动画',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 440, scale: 40, originX: 280, originY: 260 });
                        var ctx = viz.ctx;

                        // Line 1: y = k1*x + b1
                        // Line 2: y = k2*x + b2
                        var k1 = 1, b1 = 1;
                        var k2 = -0.5, b2 = 3;

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var W = viz.width, H = viz.height;

                            // Draw line 1 (blue)
                            var xa = -8, ya = k1 * xa + b1;
                            var xb = 8, yb = k1 * xb + b1;
                            viz.drawLine(xa, ya, xb, yb, viz.colors.blue, 2.5);

                            // Draw line 2 (orange)
                            var xc = -8, yc = k2 * xc + b2;
                            var xd = 8, yd = k2 * xd + b2;
                            viz.drawLine(xc, yc, xd, yd, viz.colors.orange, 2.5);

                            // Labels on lines
                            var labelX1 = 4.5;
                            var labelY1 = k1 * labelX1 + b1;
                            var bStr1 = b1 >= 0 ? ' + ' + b1.toFixed(1) : ' - ' + Math.abs(b1).toFixed(1);
                            viz.drawText('y = ' + k1.toFixed(1) + 'x' + bStr1, labelX1, labelY1 + 0.6, viz.colors.blue, 11, 'left');

                            var labelX2 = -5;
                            var labelY2 = k2 * labelX2 + b2;
                            var bStr2 = b2 >= 0 ? ' + ' + b2.toFixed(1) : ' - ' + Math.abs(b2).toFixed(1);
                            viz.drawText('y = ' + k2.toFixed(1) + 'x' + bStr2, labelX2, labelY2 + 0.6, viz.colors.orange, 11, 'left');

                            // Determine relationship
                            var slopeDiff = Math.abs(k1 - k2);

                            if (slopeDiff < 0.001) {
                                // Parallel or coincident
                                if (Math.abs(b1 - b2) < 0.01) {
                                    // Coincident
                                    ctx.fillStyle = viz.colors.green;
                                    ctx.font = 'bold 15px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.fillText('两直线重合：无穷多解', W / 2, 22);
                                    ctx.font = '12px -apple-system,sans-serif';
                                    ctx.fillStyle = viz.colors.text;
                                    ctx.fillText('k\u2081 = k\u2082 且 b\u2081 = b\u2082，本质是同一条直线', W / 2, 42);
                                } else {
                                    // Parallel
                                    ctx.fillStyle = viz.colors.red;
                                    ctx.font = 'bold 15px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.fillText('两直线平行：无解', W / 2, 22);
                                    ctx.font = '12px -apple-system,sans-serif';
                                    ctx.fillStyle = viz.colors.text;
                                    ctx.fillText('k\u2081 = k\u2082 但 b\u2081 \u2260 b\u2082，永不相交', W / 2, 42);
                                }
                            } else {
                                // Intersecting
                                var ix = (b2 - b1) / (k1 - k2);
                                var iy = k1 * ix + b1;

                                // Highlight intersection point
                                viz.drawPoint(ix, iy, viz.colors.green, '', 8);

                                // Dashed lines to axes
                                viz.drawSegment(ix, 0, ix, iy, viz.colors.green, 1, true);
                                viz.drawSegment(0, iy, ix, iy, viz.colors.green, 1, true);

                                // Label the point
                                viz.drawText('(' + ix.toFixed(2) + ', ' + iy.toFixed(2) + ')', ix + 0.3, iy + 0.7, viz.colors.green, 12, 'left');

                                // Status text
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 15px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('两直线相交：唯一解 (' + ix.toFixed(2) + ', ' + iy.toFixed(2) + ')', W / 2, 22);
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('k\u2081 \u2260 k\u2082，两条直线交于一点', W / 2, 42);
                            }
                        }

                        VizEngine.createSlider(controls, '直线1 斜率 k\u2081', -3, 3, k1, 0.1, function(v) { k1 = v; draw(); });
                        VizEngine.createSlider(controls, '直线1 截距 b\u2081', -5, 5, b1, 0.5, function(v) { b1 = v; draw(); });
                        VizEngine.createSlider(controls, '直线2 斜率 k\u2082', -3, 3, k2, 0.1, function(v) { k2 = v; draw(); });
                        VizEngine.createSlider(controls, '直线2 截距 b\u2082', -5, 5, b2, 0.5, function(v) { b2 = v; draw(); });

                        VizEngine.createButton(controls, '相交示例', function() {
                            k1 = 1; b1 = 1; k2 = -1; b2 = 3;
                            draw();
                            // Update sliders by re-creating - simplified: just redraw
                        });
                        VizEngine.createButton(controls, '平行示例', function() {
                            k1 = 2; b1 = 1; k2 = 2; b2 = -2;
                            draw();
                        });
                        VizEngine.createButton(controls, '重合示例', function() {
                            k1 = 1; b1 = 2; k2 = 1; b2 = 2;
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '方程组 \\(\\begin{cases} y = x + 1 \\\\ y = -x + 5 \\end{cases}\\) 的两条直线交于哪一点？用代数方法验证。',
                    hint: '令 \\(x + 1 = -x + 5\\)，解出 \\(x\\)。',
                    solution: '\\(x + 1 = -x + 5\\)，\\(2x = 4\\)，\\(x = 2\\)，\\(y = 3\\)。交于 \\((2, 3)\\)。验证：\\(2 + 1 = 3\\) ✓，\\(-2 + 5 = 3\\) ✓。'
                },
                {
                    question: '两条直线 \\(y = 3x + 2\\) 和 \\(y = 3x - 1\\) 有交点吗？对应的方程组有解吗？',
                    hint: '比较两条直线的斜率。',
                    solution: '两条直线的斜率都是 3，但截距不同（2 和 -1），因此两直线平行，没有交点。对应方程组无解。'
                },
                {
                    question: '在坐标系中画出 \\(x + y = 5\\) 和 \\(2x - y = 1\\) 的图像，估计交点坐标，并用代数方法求精确解。',
                    hint: '改写：\\(y = 5 - x\\) 和 \\(y = 2x - 1\\)。取几个点画图，再用加减法精确求解。',
                    solution: '图像交于 \\((2, 3)\\) 附近。精确解：两式相加 \\(3x = 6\\)，\\(x = 2\\)，\\(y = 3\\)。验证：\\(2 + 3 = 5\\) ✓，\\(2(2) - 3 = 1\\) ✓。'
                },
                {
                    question: '方程组 \\(\\begin{cases} 2x + y = 6 \\\\ 4x + 2y = 12 \\end{cases}\\) 对应的两条直线是什么关系？方程组有多少组解？',
                    hint: '把两个方程都改写为 \\(y = \\cdots\\) 的形式，比较斜率和截距。',
                    solution: '方程1：\\(y = -2x + 6\\)。方程2：\\(y = -2x + 6\\)。两个方程完全相同（第二个是第一个的 2 倍），对应同一条直线（重合）。方程组有无穷多组解。'
                },
                {
                    question: '直线 \\(y = kx + 1\\) 过点 \\((2, 5)\\)，求 \\(k\\) 的值。这条直线与 \\(y = x + 3\\) 的交点是什么？',
                    hint: '将 \\((2, 5)\\) 代入 \\(y = kx + 1\\) 求 \\(k\\)；再令两个 \\(y\\) 的表达式相等求交点。',
                    solution: '代入 \\(5 = 2k + 1\\)，\\(k = 2\\)。直线为 \\(y = 2x + 1\\)。令 \\(2x + 1 = x + 3\\)，\\(x = 2\\)，\\(y = 5\\)。交于 \\((2, 5)\\)。'
                }
            ]
        }
    ]
});
