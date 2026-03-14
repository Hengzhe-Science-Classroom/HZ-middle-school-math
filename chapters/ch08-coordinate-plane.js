// === Chapter 8: 平面直角坐标系 (The Coordinate Plane) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch08',
    number: 8,
    title: '平面直角坐标系',
    subtitle: '用坐标描述位置',
    sections: [
        // ============================================================
        // Section 1: 有序数对与坐标系
        // ============================================================
        {
            id: 'sec-ordered-pairs',
            title: '有序数对与坐标系',
            content: `
<h2>有序数对与坐标系</h2>

<p>在日常生活中，确定一个位置往往需要两个信息。电影院里，你需要知道"第几排、第几号"才能找到自己的座位；棋盘上，用"列号和行号"才能唯一确定一颗棋子的位置。这种用两个有顺序的数来描述位置的方法，蕴含着一个重要的数学思想。</p>

<p>想象你在教室里告诉朋友你的座位。如果只说"3 和 5"，朋友无法确定你是在第 3 列第 5 行，还是第 5 列第 3 行。必须约定好顺序，比如"先说列，再说行"，这样 \\((3, 5)\\) 就是唯一确定的位置。这就是"有序"的含义。</p>

<div class="env-block definition"><div class="env-title">定义 8.1 有序数对</div><div class="env-body">
<p>用含有两个数的词 \\((a, b)\\) 来表示一个确定的位置，其中 \\(a\\) 表示第一个方向上的数值，\\(b\\) 表示第二个方向上的数值。这样有顺序的两个数 \\(a\\) 与 \\(b\\) 组成的数对，叫做<strong>有序数对</strong>，记作 \\((a, b)\\)。</p>
<p>注意：当 \\(a \\neq b\\) 时，\\((a, b)\\) 与 \\((b, a)\\) 表示不同的位置。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 1</div><div class="env-body">
<p>教室里，小明坐在第 3 列第 5 行，记作 \\((3, 5)\\)；小红坐在第 5 列第 3 行，记作 \\((5, 3)\\)。</p>
<p>虽然都是数字 3 和 5，但 \\((3, 5) \\neq (5, 3)\\)，它们对应教室里完全不同的两个座位。这正是"有序"二字的关键所在。</p>
</div></div>

<h3>平面直角坐标系的建立</h3>

<p>有序数对可以描述离散的位置（如座位、棋子），但如何描述平面上<strong>任意一点</strong>的位置呢？17 世纪，法国数学家笛卡尔（Descartes）据说在病床上观察天花板上爬行的蜘蛛时，想到了一个绝妙的办法：用两条互相垂直的数轴来建立坐标系，从而将几何问题转化为代数问题。</p>

<div class="env-block definition"><div class="env-title">定义 8.2 平面直角坐标系</div><div class="env-body">
<p>在平面内画两条互相垂直、原点重合的数轴，组成<strong>平面直角坐标系</strong>（也叫笛卡尔坐标系）。</p>
<ul>
<li>水平的数轴叫做 <strong>\\(x\\) 轴</strong>（或横轴），向右为正方向</li>
<li>竖直的数轴叫做 <strong>\\(y\\) 轴</strong>（或纵轴），向上为正方向</li>
<li>两轴的交点叫做<strong>原点</strong>，记作 \\(O\\)</li>
</ul>
<p>平面上任意一点 \\(P\\) 都可以用一个有序数对 \\((x, y)\\) 来表示，其中 \\(x\\) 叫做点 \\(P\\) 的<strong>横坐标</strong>，\\(y\\) 叫做点 \\(P\\) 的<strong>纵坐标</strong>。</p>
</div></div>

<p>坐标系的精妙之处在于：平面上每一个点都唯一对应一个有序数对，每一个有序数对也唯一对应平面上的一个点。这种一一对应关系，使得我们可以用代数方法研究几何问题，也可以用几何图形直观地理解代数关系。</p>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>坐标系就像城市里的街道网格。横坐标相当于"东西方向走了多远"，纵坐标相当于"南北方向走了多远"。知道了这两个距离，你就能在城市地图上精确定位任何一个路口。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-point-drag-a"></div>

<div class="env-block warning"><div class="env-title">注意</div><div class="env-body">
<p>写坐标时，<strong>横坐标在前，纵坐标在后</strong>：\\((x, y)\\)。顺序千万不能写反！</p>
<p>确定一个点的坐标，需要从该点分别向 \\(x\\) 轴和 \\(y\\) 轴作垂线，垂足在 \\(x\\) 轴上对应的数就是横坐标，垂足在 \\(y\\) 轴上对应的数就是纵坐标。</p>
<p>原点 \\(O\\) 的坐标是 \\((0, 0)\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 2</div><div class="env-body">
<p>在平面直角坐标系中，写出下列各点的坐标：</p>
<p>点 \\(A\\) 在 \\(x\\) 轴正方向上距原点 4 个单位，则 \\(A(4, 0)\\)。</p>
<p>点 \\(B\\) 在 \\(y\\) 轴负方向上距原点 3 个单位，则 \\(B(0, -3)\\)。</p>
<p>点 \\(C\\) 向右 2 个单位、向上 5 个单位，则 \\(C(2, 5)\\)。</p>
<p>点 \\(D\\) 向左 3 个单位、向下 1 个单位，则 \\(D(-3, -1)\\)。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-point-drag-a',
                    title: '拖拽探索坐标',
                    description: '拖动蓝色点，观察坐标如何变化。注意横坐标和纵坐标分别由向两条坐标轴的投影决定。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var pt = viz.addDraggable('pt', 2, 3, viz.colors.blue, 8, function() { draw(); });

                        var snapOn = { value: true };
                        VizEngine.createButton(controls, '整数吸附: 开', function() {
                            snapOn.value = !snapOn.value;
                            this.textContent = '整数吸附: ' + (snapOn.value ? '开' : '关');
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var px = snapOn.value ? Math.round(pt.x) : Math.round(pt.x * 4) / 4;
                            var py = snapOn.value ? Math.round(pt.y) : Math.round(pt.y * 4) / 4;

                            // Dashed projection lines to axes
                            viz.drawSegment(px, 0, px, py, viz.colors.blue, 1, true);
                            viz.drawSegment(0, py, px, py, viz.colors.blue, 1, true);

                            // Highlight projections on axes
                            viz.drawPoint(px, 0, viz.colors.orange, null, 4);
                            viz.drawPoint(0, py, viz.colors.orange, null, 4);

                            // Draw the draggable point
                            viz.drawDraggables();

                            // Coordinate label
                            var label = 'P(' + px.toFixed(snapOn.value ? 0 : 1) + ', ' + py.toFixed(snapOn.value ? 0 : 1) + ')';
                            viz.drawText(label, px + 0.6, py + 0.6, viz.colors.white, 14, 'left');

                            // Axis value labels
                            viz.drawText('x = ' + px.toFixed(snapOn.value ? 0 : 1), px, -0.6, viz.colors.orange, 11, 'center');
                            viz.drawText('y = ' + py.toFixed(snapOn.value ? 0 : 1), -1.4, py, viz.colors.orange, 11, 'center');

                            // Origin
                            viz.drawText('O', -0.3, -0.4, viz.colors.muted, 12);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '写出下列各点的坐标：\\(A\\) 在 \\(x\\) 轴正方向上距原点 5 个单位；\\(B\\) 在 \\(y\\) 轴负方向上距原点 2 个单位；\\(C\\) 是原点。',
                    hint: '\\(x\\) 轴上的点纵坐标为 0；\\(y\\) 轴上的点横坐标为 0。',
                    solution: '\\(A(5, 0)\\)，\\(B(0, -2)\\)，\\(C(0, 0)\\)。'
                },
                {
                    question: '有序数对 \\((2, 5)\\) 和 \\((5, 2)\\) 表示的是同一个点吗？为什么？',
                    hint: '有序数对中两个数的顺序不同，对应的位置也不同。',
                    solution: '不是同一个点。\\((2, 5)\\) 的横坐标为 2、纵坐标为 5；\\((5, 2)\\) 的横坐标为 5、纵坐标为 2。因为 \\(2 \\neq 5\\)，所以它们是不同的点。'
                },
                {
                    question: '若点 \\(P(a, b)\\) 在 \\(x\\) 轴上，则 \\(b\\) 的值是多少？若在 \\(y\\) 轴上呢？',
                    hint: '\\(x\\) 轴上所有点的纵坐标都是 0。',
                    solution: '若 \\(P\\) 在 \\(x\\) 轴上，则 \\(b = 0\\)；若 \\(P\\) 在 \\(y\\) 轴上，则 \\(a = 0\\)。'
                },
                {
                    question: '在坐标平面上，点 \\(A(3, 4)\\) 到原点的距离是多少？',
                    hint: '利用勾股定理：\\(d = \\sqrt{x^2 + y^2}\\)。',
                    solution: '\\(d = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\)。'
                },
                {
                    question: '点 \\(M(m-1, 2m+3)\\) 在 \\(y\\) 轴上，求 \\(m\\) 的值和 \\(M\\) 的坐标。',
                    hint: '\\(y\\) 轴上的点横坐标为 0，即 \\(m - 1 = 0\\)。',
                    solution: '\\(y\\) 轴上横坐标为 0，故 \\(m - 1 = 0\\)，解得 \\(m = 1\\)。此时 \\(M(0, 5)\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 象限与坐标特征
        // ============================================================
        {
            id: 'sec-quadrants',
            title: '象限与坐标特征',
            content: `
<h2>象限与坐标特征</h2>

<p>建立了平面直角坐标系之后，\\(x\\) 轴和 \\(y\\) 轴将整个平面分成了四个区域。每个区域内的点，其坐标具有鲜明的符号特征。掌握这些特征，是判断点的位置、解决坐标问题的基础。</p>

<div class="env-block definition"><div class="env-title">定义 8.3 四个象限</div><div class="env-body">
<p>坐标轴将平面分为四个<strong>象限</strong>，按逆时针方向编号：</p>
<ul>
<li><strong>第一象限</strong>：右上方，\\(x > 0,\\; y > 0\\)</li>
<li><strong>第二象限</strong>：左上方，\\(x < 0,\\; y > 0\\)</li>
<li><strong>第三象限</strong>：左下方，\\(x < 0,\\; y < 0\\)</li>
<li><strong>第四象限</strong>：右下方，\\(x > 0,\\; y < 0\\)</li>
</ul>
<p><strong>坐标轴上的点不属于任何象限。</strong></p>
</div></div>

<p>为什么象限按逆时针编号？这与数学中角度的正方向一致：从 \\(x\\) 轴正方向逆时针旋转，依次经过第一、第二、第三、第四象限。这个约定在后续学习三角函数时会再次用到。</p>

<div class="env-block theorem"><div class="env-title">性质 8.1 各象限内点的坐标特征</div><div class="env-body">
<table style="width:100%;border-collapse:collapse;margin:8px 0;">
<tr style="border-bottom:1px solid #30363d;"><th style="padding:6px;text-align:left;">位置</th><th style="padding:6px;">横坐标 \\(x\\)</th><th style="padding:6px;">纵坐标 \\(y\\)</th><th style="padding:6px;">\\(xy\\) 的符号</th></tr>
<tr><td style="padding:6px;">第一象限</td><td style="padding:6px;text-align:center;">\\(+\\)</td><td style="padding:6px;text-align:center;">\\(+\\)</td><td style="padding:6px;text-align:center;">\\(+\\)</td></tr>
<tr><td style="padding:6px;">第二象限</td><td style="padding:6px;text-align:center;">\\(-\\)</td><td style="padding:6px;text-align:center;">\\(+\\)</td><td style="padding:6px;text-align:center;">\\(-\\)</td></tr>
<tr><td style="padding:6px;">第三象限</td><td style="padding:6px;text-align:center;">\\(-\\)</td><td style="padding:6px;text-align:center;">\\(-\\)</td><td style="padding:6px;text-align:center;">\\(+\\)</td></tr>
<tr><td style="padding:6px;">第四象限</td><td style="padding:6px;text-align:center;">\\(+\\)</td><td style="padding:6px;text-align:center;">\\(-\\)</td><td style="padding:6px;text-align:center;">\\(-\\)</td></tr>
<tr><td style="padding:6px;">\\(x\\) 轴上</td><td style="padding:6px;text-align:center;">任意</td><td style="padding:6px;text-align:center;">\\(0\\)</td><td style="padding:6px;text-align:center;">\\(0\\)</td></tr>
<tr><td style="padding:6px;">\\(y\\) 轴上</td><td style="padding:6px;text-align:center;">\\(0\\)</td><td style="padding:6px;text-align:center;">任意</td><td style="padding:6px;text-align:center;">\\(0\\)</td></tr>
</table>
</div></div>

<div class="env-block intuition"><div class="env-title">记忆技巧</div><div class="env-body">
<p>第一象限"全正"，第三象限"全负"；第二象限"左正"（\\(y\\) 正、\\(x\\) 负），第四象限"下负"（\\(y\\) 负、\\(x\\) 正）。另外一个判断技巧：\\(xy > 0\\) 的点在一、三象限（同号），\\(xy < 0\\) 的点在二、四象限（异号）。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 3</div><div class="env-body">
<p>判断下列各点所在的象限或坐标轴：</p>
<p>\\(A(-3, 2)\\)：横坐标为负，纵坐标为正 \\(\\Rightarrow\\) <strong>第二象限</strong>。</p>
<p>\\(B(4, -1)\\)：横坐标为正，纵坐标为负 \\(\\Rightarrow\\) <strong>第四象限</strong>。</p>
<p>\\(C(0, 5)\\)：横坐标为 0 \\(\\Rightarrow\\) 在 <strong>\\(y\\) 轴</strong>上，不属于任何象限。</p>
<p>\\(D(-2, -7)\\)：横、纵坐标均为负 \\(\\Rightarrow\\) <strong>第三象限</strong>。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-quadrant-game-a"></div>

<h3>坐标轴上的点</h3>

<div class="env-block theorem"><div class="env-title">性质 8.2 坐标轴上的点</div><div class="env-body">
<p>设点 \\(P(a, b)\\)：</p>
<ul>
<li>\\(P\\) 在 \\(x\\) 轴上 \\(\\iff b = 0\\)</li>
<li>\\(P\\) 在 \\(y\\) 轴上 \\(\\iff a = 0\\)</li>
<li>\\(P\\) 在原点 \\(\\iff a = 0\\) 且 \\(b = 0\\)</li>
</ul>
</div></div>

<h3>对称点的坐标</h3>

<p>平面直角坐标系中的对称关系可以直接通过坐标变号来表达，这是坐标法的一大优势。</p>

<div class="env-block theorem"><div class="env-title">性质 8.3 对称点的坐标</div><div class="env-body">
<p>设点 \\(P(a, b)\\)，则：</p>
<ul>
<li>关于 <strong>\\(x\\) 轴</strong>对称的点：\\(P_1(a, -b)\\)（横坐标不变，纵坐标取反）</li>
<li>关于 <strong>\\(y\\) 轴</strong>对称的点：\\(P_2(-a, b)\\)（横坐标取反，纵坐标不变）</li>
<li>关于<strong>原点</strong>对称的点：\\(P_3(-a, -b)\\)（横坐标和纵坐标都取反）</li>
</ul>
</div></div>

<div class="env-block intuition"><div class="env-title">口诀</div><div class="env-body">
<p><strong>关于谁对称，谁不变，另一个变号。</strong>关于 \\(x\\) 轴对称，\\(x\\) 不变，\\(y\\) 变号；关于 \\(y\\) 轴对称，\\(y\\) 不变，\\(x\\) 变号；关于原点对称，\\(x\\) 和 \\(y\\) 都变号。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 4</div><div class="env-body">
<p>点 \\(A(3, -4)\\) 关于 \\(x\\) 轴对称的点 \\(A_1\\) 的坐标：\\(A_1(3, 4)\\)。</p>
<p>关于 \\(y\\) 轴对称的点 \\(A_2\\) 的坐标：\\(A_2(-3, -4)\\)。</p>
<p>关于原点对称的点 \\(A_3\\) 的坐标：\\(A_3(-3, 4)\\)。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-quadrant-game-a',
                    title: '坐标寻宝游戏',
                    description: '屏幕上给出目标坐标，请在坐标平面上点击对应的位置。越准越好！',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });

                        var targetX = 3, targetY = 2;
                        var clickedX = null, clickedY = null;
                        var score = 0, attempts = 0;
                        var message = '';
                        var messageColor = viz.colors.white;
                        var streak = 0;

                        function newTarget() {
                            targetX = Math.floor(Math.random() * 13) - 6;
                            targetY = Math.floor(Math.random() * 9) - 4;
                            if (targetX === 0 && targetY === 0) targetX = 1;
                            clickedX = null;
                            clickedY = null;
                            message = '';
                            draw();
                        }

                        VizEngine.createButton(controls, '新目标', newTarget);

                        var scoreLabel = document.createElement('span');
                        scoreLabel.style.cssText = 'font-size:0.8rem;color:#3fb950;margin-left:8px;';
                        scoreLabel.textContent = '得分: 0/0';
                        controls.appendChild(scoreLabel);

                        var streakLabel = document.createElement('span');
                        streakLabel.style.cssText = 'font-size:0.8rem;color:#f0883e;margin-left:8px;';
                        streakLabel.textContent = '';
                        controls.appendChild(streakLabel);

                        function quadrantName(x, y) {
                            if (x > 0 && y > 0) return '第一象限';
                            if (x < 0 && y > 0) return '第二象限';
                            if (x < 0 && y < 0) return '第三象限';
                            if (x > 0 && y < 0) return '第四象限';
                            if (y === 0 && x !== 0) return 'x 轴上';
                            if (x === 0 && y !== 0) return 'y 轴上';
                            return '原点';
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Quadrant labels
                            viz.drawText('I', 4.5, 3.5, viz.colors.muted, 18);
                            viz.drawText('II', -4.5, 3.5, viz.colors.muted, 18);
                            viz.drawText('III', -4.5, -3.5, viz.colors.muted, 18);
                            viz.drawText('IV', 4.5, -3.5, viz.colors.muted, 18);

                            // Target instruction with quadrant hint
                            var hint = quadrantName(targetX, targetY);
                            viz.screenText('请点击: (' + targetX + ', ' + targetY + ')  [' + hint + ']', viz.width / 2, 20, viz.colors.orange, 15);

                            // Show result after click
                            if (clickedX !== null) {
                                if (clickedX === targetX && clickedY === targetY) {
                                    viz.drawPoint(targetX, targetY, viz.colors.green, '(' + targetX + ', ' + targetY + ')', 7);
                                } else {
                                    viz.drawPoint(clickedX, clickedY, viz.colors.red, '你: (' + clickedX + ', ' + clickedY + ')', 5);
                                    viz.drawPoint(targetX, targetY, viz.colors.green, '目标', 6);
                                    viz.drawSegment(clickedX, clickedY, targetX, targetY, viz.colors.red, 1, true);
                                }
                            }

                            // Message
                            if (message) {
                                viz.screenText(message, viz.width / 2, viz.height - 20, messageColor, 14);
                            }
                        }

                        viz.canvas.addEventListener('click', function(e) {
                            if (clickedX !== null) return; // Already clicked for this round
                            var rect = viz.canvas.getBoundingClientRect();
                            var sx = e.clientX - rect.left;
                            var sy = e.clientY - rect.top;
                            var m = viz.toMath(sx, sy);
                            clickedX = Math.round(m[0]);
                            clickedY = Math.round(m[1]);
                            attempts++;

                            if (clickedX === targetX && clickedY === targetY) {
                                score++;
                                streak++;
                                message = '正确！' + (streak >= 3 ? ' 连续 ' + streak + ' 次！' : '');
                                messageColor = viz.colors.green;
                            } else {
                                streak = 0;
                                message = '你点击了 (' + clickedX + ', ' + clickedY + ')，目标是 (' + targetX + ', ' + targetY + ')';
                                messageColor = viz.colors.red;
                            }
                            scoreLabel.textContent = '得分: ' + score + '/' + attempts;
                            streakLabel.textContent = streak >= 2 ? '连击 x' + streak : '';
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '点 \\((-5, 3)\\) 在第几象限？',
                    hint: '横坐标为负，纵坐标为正。',
                    solution: '第二象限。因为 \\(x = -5 < 0\\)，\\(y = 3 > 0\\)。'
                },
                {
                    question: '若点 \\(P(a, b)\\) 在第三象限，则 \\(a\\) 和 \\(b\\) 满足什么条件？\\(ab\\) 和 \\(a + b\\) 各是什么符号？',
                    hint: '第三象限在左下方，两个坐标都为负。',
                    solution: '\\(a < 0\\) 且 \\(b < 0\\)。因此 \\(ab > 0\\)（负负得正），\\(a + b < 0\\)（两个负数之和为负）。'
                },
                {
                    question: '点 \\(A(3, -4)\\) 关于 \\(x\\) 轴对称的点 \\(A_1\\) 和关于原点对称的点 \\(A_3\\) 的坐标分别是什么？',
                    hint: '关于 \\(x\\) 轴对称，纵坐标变号；关于原点对称，两个坐标都变号。',
                    solution: '\\(A_1(3, 4)\\)，\\(A_3(-3, 4)\\)。'
                },
                {
                    question: '若点 \\(M(m+1, m-2)\\) 在 \\(x\\) 轴上，求 \\(m\\) 的值及 \\(M\\) 的坐标。',
                    hint: '\\(x\\) 轴上的点纵坐标为 0。',
                    solution: '在 \\(x\\) 轴上，纵坐标为 0，所以 \\(m - 2 = 0\\)，解得 \\(m = 2\\)。此时 \\(M(3, 0)\\)。'
                },
                {
                    question: '若点 \\(P(a, b)\\) 满足 \\(ab < 0\\) 且 \\(a + b > 0\\)，则 \\(P\\) 在第几象限？',
                    hint: '\\(ab < 0\\) 说明 \\(a\\) 和 \\(b\\) 异号；\\(a + b > 0\\) 说明正数的绝对值更大。',
                    solution: '\\(ab < 0\\) 意味着 \\(a, b\\) 异号，\\(P\\) 在第二或第四象限。\\(a + b > 0\\) 意味着正的那个绝对值更大。若 \\(a > 0, b < 0\\)，则 \\(a > |b|\\)，\\(a + b > 0\\) 成立，\\(P\\) 在第四象限。若 \\(a < 0, b > 0\\)，则 \\(b > |a|\\)，\\(a + b > 0\\) 也成立，\\(P\\) 在第二象限。因此 \\(P\\) 在<strong>第二或第四象限</strong>。'
                }
            ]
        },

        // ============================================================
        // Section 3: 用坐标表示位置
        // ============================================================
        {
            id: 'sec-position',
            title: '用坐标表示位置',
            content: `
<h2>用坐标表示位置</h2>

<p>坐标系最强大的功能之一，是用数来精确描述图形的位置和变换。在这一节中，我们学习如何在坐标系中描点、读取图形顶点坐标，以及理解平移变换下坐标的变化规律。</p>

<h3>描点法</h3>

<p>在坐标平面上标出一个点 \\(P(a, b)\\) 的过程叫做<strong>描点</strong>。具体步骤是：从原点出发，沿 \\(x\\) 轴方向移动 \\(a\\) 个单位（正数向右，负数向左），再沿 \\(y\\) 轴方向移动 \\(b\\) 个单位（正数向上，负数向下），到达的位置就是点 \\(P\\)。</p>

<div class="env-block example"><div class="env-title">例 5</div><div class="env-body">
<p>在坐标平面上描出以下各点，并依次连接：\\(A(1, 1)\\)、\\(B(5, 1)\\)、\\(C(5, 4)\\)、\\(D(1, 4)\\)。</p>
<p><strong>解</strong>：依次描出四个点并连接，得到一个长方形。</p>
<p>长方形的宽 \\(= 5 - 1 = 4\\)（横坐标之差），高 \\(= 4 - 1 = 3\\)（纵坐标之差）。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 8.4 图形顶点的坐标特征</div><div class="env-body">
<p>通过坐标可以读取图形的基本信息：</p>
<ul>
<li>两点之间的<strong>水平距离</strong>等于横坐标之差的绝对值：\\(|x_2 - x_1|\\)</li>
<li>两点之间的<strong>竖直距离</strong>等于纵坐标之差的绝对值：\\(|y_2 - y_1|\\)</li>
<li>若一个矩形的边平行于坐标轴，则知道对角顶点的坐标就能确定整个矩形</li>
</ul>
</div></div>

<h3>用坐标表示平移</h3>

<p>平移是最基本的图形变换之一。在坐标系中，平移可以非常简洁地用坐标加减来表示。</p>

<div class="env-block theorem"><div class="env-title">定理 8.1 平移的坐标变化</div><div class="env-body">
<p>将点 \\(P(x, y)\\) 向右平移 \\(a\\) 个单位（\\(a > 0\\)），得到点 \\(P'(x + a, y)\\)。</p>
<p>将点 \\(P(x, y)\\) 向左平移 \\(a\\) 个单位（\\(a > 0\\)），得到点 \\(P'(x - a, y)\\)。</p>
<p>将点 \\(P(x, y)\\) 向上平移 \\(b\\) 个单位（\\(b > 0\\)），得到点 \\(P'(x, y + b)\\)。</p>
<p>将点 \\(P(x, y)\\) 向下平移 \\(b\\) 个单位（\\(b > 0\\)），得到点 \\(P'(x, y - b)\\)。</p>
<p>一般地，平移向量为 \\((a, b)\\) 时：\\(P(x, y) \\to P'(x+a, y+b)\\)。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>平移不改变图形的形状和大小，只改变位置。在坐标系中，向右平移就是给每个点的横坐标"加"，向上平移就是给每个点的纵坐标"加"。整个图形的每一个点都做相同的移动，所以图形不会变形。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 6</div><div class="env-body">
<p>三角形的三个顶点为 \\(A(1, 2)\\)、\\(B(4, 2)\\)、\\(C(2, 5)\\)。将三角形向左平移 3 个单位，再向下平移 2 个单位，求新顶点的坐标。</p>
<p><strong>解</strong>：向左 3 个单位即横坐标 \\(-3\\)，向下 2 个单位即纵坐标 \\(-2\\)。</p>
<p>\\(A'(1-3, 2-2) = A'(-2, 0)\\)</p>
<p>\\(B'(4-3, 2-2) = B'(1, 0)\\)</p>
<p>\\(C'(2-3, 5-2) = C'(-1, 3)\\)</p>
<p>新三角形 \\(\\triangle A'B'C'\\) 与原三角形 \\(\\triangle ABC\\) 形状、大小完全相同，只是位置发生了变化。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-translate-triangle-a"></div>

<h3>坐标变化的规律</h3>

<div class="env-block theorem"><div class="env-title">性质 8.5 平移的坐标规律总结</div><div class="env-body">
<p>设图形上任意一点为 \\(P(x, y)\\)，平移后对应点为 \\(P'(x', y')\\)：</p>
<ul>
<li>左右平移：\\(y' = y\\) 不变，\\(x' = x \\pm a\\)（右加左减）</li>
<li>上下平移：\\(x' = x\\) 不变，\\(y' = y \\pm b\\)（上加下减）</li>
<li>同一图形上的所有点，平移的量相同</li>
</ul>
</div></div>

<div class="env-block example"><div class="env-title">例 7</div><div class="env-body">
<p>已知点 \\(A(-2, 3)\\) 经过平移后变为 \\(A'(1, -1)\\)。求平移向量，并求点 \\(B(4, -2)\\) 经过同样平移后的坐标。</p>
<p><strong>解</strong>：平移向量 \\(= (1-(-2),\\; -1-3) = (3, -4)\\)。</p>
<p>即向右平移 3 个单位，向下平移 4 个单位。</p>
<p>\\(B'(4+3, -2+(-4)) = B'(7, -6)\\)。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-coord-treasure-a"></div>

<div class="env-block warning"><div class="env-title">注意</div><div class="env-body">
<p>平移改变的是坐标值，但不改变以下性质：线段长度、角度大小、图形面积。因此平移前后的图形是<strong>全等</strong>的。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-translate-triangle-a',
                    title: '平移三角形',
                    description: '用滑块控制水平和竖直方向的平移量，观察三角形顶点坐标的变化。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });
                        var dx = 0, dy = 0;

                        var origA = [1, 2], origB = [4, 2], origC = [2, 5];

                        VizEngine.createSlider(controls, '水平平移', -5, 5, 0, 0.5, function(v) { dx = v; draw(); });
                        VizEngine.createSlider(controls, '竖直平移', -5, 5, 0, 0.5, function(v) { dy = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Original triangle (ghosted)
                            viz.drawPolygon([origA, origB, origC], 'rgba(88,166,255,0.1)', viz.colors.blue, 1);
                            viz.drawPoint(origA[0], origA[1], viz.colors.blue, 'A(' + origA[0] + ',' + origA[1] + ')', 4);
                            viz.drawPoint(origB[0], origB[1], viz.colors.blue, 'B(' + origB[0] + ',' + origB[1] + ')', 4);
                            viz.drawPoint(origC[0], origC[1], viz.colors.blue, 'C(' + origC[0] + ',' + origC[1] + ')', 4);

                            // Translated triangle
                            var a2 = [origA[0]+dx, origA[1]+dy];
                            var b2 = [origB[0]+dx, origB[1]+dy];
                            var c2 = [origC[0]+dx, origC[1]+dy];

                            viz.drawPolygon([a2, b2, c2], 'rgba(63,185,160,0.15)', viz.colors.teal, 2);
                            viz.drawPoint(a2[0], a2[1], viz.colors.teal, "A'(" + a2[0].toFixed(1) + ',' + a2[1].toFixed(1) + ')', 4);
                            viz.drawPoint(b2[0], b2[1], viz.colors.teal, "B'(" + b2[0].toFixed(1) + ',' + b2[1].toFixed(1) + ')', 4);
                            viz.drawPoint(c2[0], c2[1], viz.colors.teal, "C'(" + c2[0].toFixed(1) + ',' + c2[1].toFixed(1) + ')', 4);

                            // Translation arrows
                            if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
                                viz.drawVector(origA[0], origA[1], a2[0], a2[1], viz.colors.orange, '', 1);
                                viz.drawVector(origB[0], origB[1], b2[0], b2[1], viz.colors.orange, '', 1);
                                viz.drawVector(origC[0], origC[1], c2[0], c2[1], viz.colors.orange, '', 1);
                            }

                            viz.screenText('平移向量: (' + dx.toFixed(1) + ', ' + dy.toFixed(1) + ')', viz.width / 2, viz.height - 15, viz.colors.orange, 13);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-coord-treasure-a',
                    title: '坐标描点练习',
                    description: '拖动点到指定坐标位置。系统会自动检测你的答案是否正确。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });

                        var targets = [
                            { x: 3, y: 2, label: 'A' },
                            { x: -2, y: 4, label: 'B' },
                            { x: -4, y: -1, label: 'C' },
                            { x: 5, y: -3, label: 'D' }
                        ];
                        var currentIdx = 0;
                        var completed = [];

                        var pt = viz.addDraggable('pt', 0, 0, viz.colors.teal, 8, function() { draw(); });

                        var statusLabel = document.createElement('span');
                        statusLabel.style.cssText = 'font-size:0.8rem;color:#c9d1d9;margin-left:8px;';
                        controls.appendChild(statusLabel);

                        VizEngine.createButton(controls, '确认位置', function() {
                            if (currentIdx >= targets.length) return;
                            var t = targets[currentIdx];
                            var px = Math.round(pt.x);
                            var py = Math.round(pt.y);
                            if (px === t.x && py === t.y) {
                                completed.push({ x: t.x, y: t.y, label: t.label });
                                currentIdx++;
                                if (currentIdx < targets.length) {
                                    pt.x = 0; pt.y = 0;
                                }
                            }
                            draw();
                        });

                        VizEngine.createButton(controls, '重置', function() {
                            currentIdx = 0;
                            completed = [];
                            pt.x = 0; pt.y = 0;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw already placed points
                            for (var i = 0; i < completed.length; i++) {
                                var c = completed[i];
                                viz.drawPoint(c.x, c.y, viz.colors.green, c.label + '(' + c.x + ', ' + c.y + ')', 5);
                            }

                            if (currentIdx < targets.length) {
                                var t = targets[currentIdx];
                                viz.screenText('请将点拖到 ' + t.label + '(' + t.x + ', ' + t.y + ') 的位置', viz.width / 2, 20, viz.colors.orange, 14);

                                // Show snap position
                                var snapX = Math.round(pt.x);
                                var snapY = Math.round(pt.y);

                                // Projection lines
                                viz.drawSegment(snapX, 0, snapX, snapY, viz.colors.teal, 1, true);
                                viz.drawSegment(0, snapY, snapX, snapY, viz.colors.teal, 1, true);

                                viz.drawDraggables();
                                viz.drawText('(' + snapX + ', ' + snapY + ')', snapX + 0.5, snapY + 0.5, viz.colors.white, 12, 'left');

                                statusLabel.textContent = '进度: ' + completed.length + '/' + targets.length;
                            } else {
                                viz.screenText('全部完成！', viz.width / 2, 20, viz.colors.green, 16);
                                statusLabel.textContent = '全部完成！';
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '将点 \\(A(2, -3)\\) 先向右平移 4 个单位，再向上平移 5 个单位，求所得到的点的坐标。',
                    hint: '向右平移横坐标加 4，向上平移纵坐标加 5。',
                    solution: '\\(A\'(2+4, -3+5) = A\'(6, 2)\\)。'
                },
                {
                    question: '在坐标平面上描出 \\(A(0, 0)\\)、\\(B(4, 0)\\)、\\(C(4, 3)\\)、\\(D(0, 3)\\) 四个点，依次连接后是什么图形？求其面积。',
                    hint: '观察各点坐标的特征，判断是否为特殊四边形。',
                    solution: '四个点围成一个长方形。长 \\(= 4 - 0 = 4\\)，宽 \\(= 3 - 0 = 3\\)，面积 \\(= 4 \\times 3 = 12\\)。'
                },
                {
                    question: '已知 \\(\\triangle ABC\\) 的顶点 \\(A(-1, 2)\\)、\\(B(3, 2)\\)、\\(C(1, 5)\\)，将其向右平移 2 个单位、向下平移 3 个单位后，求新顶点坐标。',
                    hint: '每个点的横坐标 \\(+2\\)，纵坐标 \\(-3\\)。',
                    solution: '\\(A\'(-1+2, 2-3) = A\'(1, -1)\\)，\\(B\'(3+2, 2-3) = B\'(5, -1)\\)，\\(C\'(1+2, 5-3) = C\'(3, 2)\\)。'
                },
                {
                    question: '点 \\(P(-3, 5)\\) 经过平移后变为 \\(P\'(2, 1)\\)。求平移向量，并求点 \\(Q(1, -4)\\) 经过同样平移后的坐标。',
                    hint: '平移向量 \\(= (x\'-x, y\'-y)\\)。',
                    solution: '平移向量 \\(= (2-(-3), 1-5) = (5, -4)\\)，即向右 5、向下 4。\\(Q\'(1+5, -4+(-4)) = Q\'(6, -8)\\)。'
                },
                {
                    question: '正方形 \\(ABCD\\) 的中心在原点，各边平行于坐标轴，边长为 6。写出四个顶点的坐标。',
                    hint: '中心在原点，边长为 6，则各顶点到原点的水平和竖直距离都是 3。',
                    solution: '\\(A(-3, 3)\\)，\\(B(3, 3)\\)，\\(C(3, -3)\\)，\\(D(-3, -3)\\)。（也可按其他顺序命名。）'
                }
            ]
        }
    ]
});
