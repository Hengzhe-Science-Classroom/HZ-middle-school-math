window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch06',
    number: 6,
    title: '一元一次不等式',
    subtitle: '从不等关系到不等式组',
    sections: [
        // ========== Section 1: 不等式的性质 ==========
        {
            id: 'sec-properties',
            title: '不等式的性质',
            content: `
<h2>不等式的性质</h2>

<p>在生活中，"不等"比"相等"更常见：你的身高和同桌不一样，两袋苹果的重量有多有少，考试成绩及格要求"不低于60分"。数学用<strong>不等号</strong>来精确描述这些大小关系。</p>

<div class="env-block definition">
<div class="env-title">定义 1：不等式</div>
<div class="env-body"><p>用不等号（\\(>\\)、\\(<\\)、\\(\\geq\\)、\\(\\leq\\)、\\(\\neq\\)）连接的式子叫做<strong>不等式</strong>。</p>
<p>例如：\\(3 > 2\\)，\\(x + 1 < 5\\)，\\(2a \\geq 0\\)，\\(-3 \\leq b\\) 都是不等式。</p></div>
</div>

<div class="env-block definition">
<div class="env-title">定义 2：不等式的解与解集</div>
<div class="env-body"><p>使不等式成立的未知数的值叫做不等式的<strong>解</strong>。</p>
<p>一个不等式所有解的集合叫做不等式的<strong>解集</strong>。</p>
<p>例如：不等式 \\(x < 3\\) 的解集是所有小于 3 的数。</p></div>
</div>

<p>与方程不同，方程通常只有一个（或有限个）解，而不等式往往有<strong>无穷多个</strong>解。因此我们用"解集"来统一描述所有的解。</p>

<p>不等式和等式一样，也有可以用来变形的基本性质。但不等式有一个关键的区别：<strong>乘以（或除以）负数时，不等号要变向</strong>。这是不等式运算中最重要、也最容易出错的地方。</p>

<div class="env-block theorem">
<div class="env-title">不等式的三条基本性质</div>
<div class="env-body">
<p><strong>性质 1：</strong>不等式两边同时加上（或减去）同一个数（或式），不等号的方向不变。</p>
<p>\\[a > b \\implies a + c > b + c\\]</p>
<p><strong>性质 2：</strong>不等式两边同时乘以（或除以）同一个<strong>正数</strong>，不等号的方向不变。</p>
<p>\\[a > b,\\; c > 0 \\implies ac > bc\\]</p>
<p><strong>性质 3：</strong>不等式两边同时乘以（或除以）同一个<strong>负数</strong>，不等号的方向<strong>改变</strong>。</p>
<p>\\[a > b,\\; c < 0 \\implies ac < bc\\]</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">直觉：为什么乘负数要变号？</div>
<div class="env-body"><p>在数轴上，\\(3 > 1\\)，即 3 在 1 的右边。乘以 \\(-1\\) 后，\\(-3\\) 在 \\(-1\\) 的<strong>左边</strong>，所以 \\(-3 < -1\\)。乘以负数相当于将数轴"翻转"，左右颠倒，大小关系也跟着颠倒。</p></div>
</div>

<div class="env-block example">
<div class="env-title">例 1</div>
<div class="env-body">
<p>已知 \\(a > b\\)，比较 \\(3a + 1\\) 与 \\(3b + 1\\) 的大小。</p>
<p><strong>解：</strong>因为 \\(a > b\\)，由性质 2（两边同乘正数 3），得 \\(3a > 3b\\)。再由性质 1（两边同加 1），得 \\(3a + 1 > 3b + 1\\)。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 2</div>
<div class="env-body">
<p>已知 \\(a > b\\)，比较 \\(-2a\\) 与 \\(-2b\\) 的大小。</p>
<p><strong>解：</strong>因为 \\(a > b\\)，由性质 3（两边同乘负数 \\(-2\\)），不等号变向，得 \\(-2a < -2b\\)。</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-inequality-properties"></div>
`,
            visualizations: [
                {
                    id: 'viz-inequality-properties',
                    title: '不等式性质：数轴上的变换',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 360, scale: 40, originX: 280, originY: 180 });
                        var ctx = viz.ctx;
                        var a = 3, b = 1, multiplier = 1, addend = 0;

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('不等式的性质演示', W / 2, 22);

                            // Draw original number line
                            var lineY1 = 100;
                            var lineLeft = 40, lineRight = W - 40;
                            var lineLen = lineRight - lineLeft;
                            var lineCenter = (lineLeft + lineRight) / 2;

                            // Determine range
                            var vals = [a, b, a * multiplier + addend, b * multiplier + addend];
                            var lo = Math.min.apply(null, vals) - 2;
                            var hi = Math.max.apply(null, vals) + 2;
                            if (hi - lo < 6) { var mid = (lo + hi) / 2; lo = mid - 3; hi = mid + 3; }

                            function xToPixel(v) {
                                return lineLeft + (v - lo) / (hi - lo) * lineLen;
                            }

                            // Original number line label
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('原始', 5, lineY1);

                            // Draw line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(lineLeft, lineY1);
                            ctx.lineTo(lineRight, lineY1);
                            ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var t = Math.ceil(lo); t <= Math.floor(hi); t++) {
                                var tx = xToPixel(t);
                                ctx.beginPath();
                                ctx.moveTo(tx, lineY1 - 4);
                                ctx.lineTo(tx, lineY1 + 4);
                                ctx.stroke();
                                ctx.fillText(t, tx, lineY1 + 15);
                            }

                            // Draw a on original line
                            var ax = xToPixel(a);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.arc(ax, lineY1, 7, 0, Math.PI * 2); ctx.fill();
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.fillText('a=' + a, ax, lineY1 - 18);

                            // Draw b on original line
                            var bx = xToPixel(b);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(bx, lineY1, 7, 0, Math.PI * 2); ctx.fill();
                            ctx.fillText('b=' + b, bx, lineY1 - 18);

                            // Relation
                            var rel1 = a > b ? '>' : (a < b ? '<' : '=');
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('a ' + rel1 + ' b', W - 10, lineY1);

                            // Transformed number line
                            var lineY2 = 240;
                            var newA = a * multiplier + addend;
                            var newB = b * multiplier + addend;

                            // Label
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            var opStr = '';
                            if (multiplier !== 1) opStr += '×(' + multiplier + ')';
                            if (addend > 0) opStr += '+' + addend;
                            else if (addend < 0) opStr += addend;
                            if (!opStr) opStr = '(无变换)';
                            ctx.fillText('变换: ' + opStr, 5, lineY2);

                            // Draw line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(lineLeft, lineY2);
                            ctx.lineTo(lineRight, lineY2);
                            ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var t2 = Math.ceil(lo); t2 <= Math.floor(hi); t2++) {
                                var tx2 = xToPixel(t2);
                                ctx.beginPath();
                                ctx.moveTo(tx2, lineY2 - 4);
                                ctx.lineTo(tx2, lineY2 + 4);
                                ctx.stroke();
                                ctx.fillText(t2, tx2, lineY2 + 15);
                            }

                            // Draw transformed a
                            var nax = xToPixel(newA);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.arc(nax, lineY2, 7, 0, Math.PI * 2); ctx.fill();
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.fillText(newA, nax, lineY2 - 18);

                            // Draw transformed b
                            var nbx = xToPixel(newB);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(nbx, lineY2, 7, 0, Math.PI * 2); ctx.fill();
                            ctx.fillText(newB, nbx, lineY2 - 18);

                            // Transformed relation
                            var rel2 = newA > newB ? '>' : (newA < newB ? '<' : '=');
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText(newA + ' ' + rel2 + ' ' + newB, W - 10, lineY2);

                            // Arrows connecting
                            ctx.strokeStyle = viz.colors.teal + '66';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(ax, lineY1 + 10); ctx.lineTo(nax, lineY2 - 10); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(bx, lineY1 + 10); ctx.lineTo(nbx, lineY2 - 10); ctx.stroke();
                            ctx.setLineDash([]);

                            // Explanation
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            if (multiplier < 0) {
                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText('乘以负数，不等号方向改变！', W / 2, 320);
                            } else if (multiplier > 0 && multiplier !== 1) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('乘以正数，不等号方向不变', W / 2, 320);
                            } else if (addend !== 0) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('加减同一个数，不等号方向不变', W / 2, 320);
                            }
                        }

                        VizEngine.createSlider(controls, 'a', -5, 5, a, 1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -5, 5, b, 1, function(v) { b = v; draw(); });
                        VizEngine.createSlider(controls, '乘以', -3, 3, multiplier, 1, function(v) { multiplier = v; draw(); });
                        VizEngine.createSlider(controls, '加上', -5, 5, addend, 1, function(v) { addend = v; draw(); });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '已知 \\(a < b\\)，判断 \\(a - 3\\) 与 \\(b - 3\\) 的大小关系，并说明依据。',
                    hint: '不等式两边同时减去同一个数，不等号方向如何？',
                    solution: '由性质 1，不等式两边同时减去 3，不等号方向不变，所以 \\(a - 3 < b - 3\\)。'
                },
                {
                    question: '已知 \\(a > b\\)，判断 \\(-5a\\) 与 \\(-5b\\) 的大小关系。',
                    hint: '两边同乘以 \\(-5\\)，\\(-5\\) 是负数。',
                    solution: '由性质 3，不等式两边同乘以负数 \\(-5\\)，不等号方向改变，所以 \\(-5a < -5b\\)。'
                },
                {
                    question: '下列变形是否正确？如果不正确，请改正。<br>(1) 由 \\(a > b\\) 得 \\(a + 2 > b + 2\\)<br>(2) 由 \\(a > b\\) 得 \\(-a > -b\\)<br>(3) 由 \\(-3a > -3b\\) 得 \\(a > b\\)',
                    hint: '逐一检查每一步变形所用的性质。',
                    solution: '(1) 正确，性质 1。(2) 不正确，两边乘以 \\(-1\\) 应变号，应为 \\(-a < -b\\)。(3) 不正确，两边除以 \\(-3\\)（负数）应变号，应为 \\(a < b\\)。'
                },
                {
                    question: '如果 \\(3x + 2 > 5x + 2\\)，能否得出 \\(x\\) 的范围？',
                    hint: '两边同时减去 \\(5x + 2\\)，化简后看 \\(x\\) 的符号。',
                    solution: '两边减去 \\(5x + 2\\)：\\(3x + 2 - 5x - 2 > 0\\)，即 \\(-2x > 0\\)。两边除以 \\(-2\\)（变号）：\\(x < 0\\)。'
                },
                {
                    question: '已知 \\(a > b > 0\\)，比较 \\(\\dfrac{1}{a}\\) 和 \\(\\dfrac{1}{b}\\) 的大小。',
                    hint: '\\(a > b > 0\\) 意味着 \\(ab > 0\\)，试着将不等式两边同除以 \\(ab\\)。',
                    solution: '因为 \\(a > b > 0\\)，所以 \\(ab > 0\\)。将 \\(a > b\\) 两边同除以 \\(ab\\)（正数，不变号），得 \\(\\dfrac{1}{b} > \\dfrac{1}{a}\\)，即 \\(\\dfrac{1}{a} < \\dfrac{1}{b}\\)。'
                }
            ]
        },

        // ========== Section 2: 解一元一次不等式 ==========
        {
            id: 'sec-solving',
            title: '解一元一次不等式',
            content: `
<h2>解一元一次不等式</h2>

<div class="env-block definition">
<div class="env-title">定义：一元一次不等式</div>
<div class="env-body"><p>只含有<strong>一个</strong>未知数，且未知数的最高次数为 <strong>1</strong> 的不等式，叫做<strong>一元一次不等式</strong>。</p>
<p>标准形式：\\(ax + b > 0\\)（或 \\(<\\)、\\(\\geq\\)、\\(\\leq\\)），其中 \\(a \\neq 0\\)。</p></div>
</div>

<p>解一元一次不等式的步骤和解一元一次方程几乎完全一样：去分母、去括号、移项、合并同类项、系数化为1。唯一的区别是：<strong>当两边同乘（或除以）负数时，不等号要变向</strong>。</p>

<div class="env-block theorem">
<div class="env-title">解一元一次不等式的步骤</div>
<div class="env-body">
<p><strong>第一步：去分母</strong>（两边同乘最小公倍数，注意正负）</p>
<p><strong>第二步：去括号</strong>（分配律展开）</p>
<p><strong>第三步：移项</strong>（含 \\(x\\) 的项移到一边，常数移到另一边，移项变号）</p>
<p><strong>第四步：合并同类项</strong></p>
<p><strong>第五步：系数化为 1</strong>（两边除以 \\(x\\) 的系数，<strong>若系数为负数，不等号变向！</strong>）</p>
</div>
</div>

<div class="env-block warning">
<div class="env-title">最易出错的一步</div>
<div class="env-body"><p>系数化为 1 时，如果未知数的系数是<strong>负数</strong>，两边除以它后不等号<strong>必须变向</strong>。例如 \\(-3x > 6\\) 的解是 \\(x < -2\\)，而不是 \\(x > -2\\)。</p></div>
</div>

<div class="env-block example">
<div class="env-title">例 1：基础不等式</div>
<div class="env-body">
<p>解不等式 \\(2x - 5 > 3\\)。</p>
<p><strong>解：</strong></p>
<p>移项：\\(2x > 3 + 5 = 8\\)</p>
<p>系数化为 1（除以正数 2，不变号）：\\(x > 4\\)</p>
<p>解集为 \\(x > 4\\)，在数轴上表示为 4 右侧的射线（空心圆，不含 4）。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 2：系数为负</div>
<div class="env-body">
<p>解不等式 \\(3 - 2x \\leq 7\\)。</p>
<p><strong>解：</strong></p>
<p>移项：\\(-2x \\leq 7 - 3 = 4\\)</p>
<p>系数化为 1（除以负数 \\(-2\\)，<strong>变号</strong>）：\\(x \\geq -2\\)</p>
<p>解集为 \\(x \\geq -2\\)，在数轴上表示为 \\(-2\\) 及其右侧（实心圆，含 \\(-2\\)）。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 3：含括号和分母</div>
<div class="env-body">
<p>解不等式 \\(\\dfrac{2x+1}{3} - 1 \\geq \\dfrac{x-1}{2}\\)。</p>
<p><strong>解：</strong></p>
<p>去分母（两边乘 6）：\\(2(2x+1) - 6 \\geq 3(x-1)\\)</p>
<p>去括号：\\(4x + 2 - 6 \\geq 3x - 3\\)</p>
<p>合并：\\(4x - 4 \\geq 3x - 3\\)</p>
<p>移项：\\(4x - 3x \\geq -3 + 4\\)</p>
<p>合并：\\(x \\geq 1\\)</p>
</div>
</div>

<div class="env-block definition">
<div class="env-title">不等式的解集与数轴表示</div>
<div class="env-body">
<p>一元一次不等式的解是一个<strong>范围</strong>（而不是一个值），称为<strong>解集</strong>。在数轴上表示时：</p>
<p>\\(x > a\\)：从 \\(a\\) 出发向右的射线，\\(a\\) 处画<strong>空心圆</strong>（不含 \\(a\\)）。</p>
<p>\\(x \\geq a\\)：从 \\(a\\) 出发向右的射线，\\(a\\) 处画<strong>实心圆</strong>（含 \\(a\\)）。</p>
<p>\\(x < a\\)：从 \\(a\\) 出发向左的射线，\\(a\\) 处画<strong>空心圆</strong>。</p>
<p>\\(x \\leq a\\)：从 \\(a\\) 出发向左的射线，\\(a\\) 处画<strong>实心圆</strong>。</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-solve-inequality"></div>
`,
            visualizations: [
                {
                    id: 'viz-solve-inequality',
                    title: '解一元一次不等式与数轴表示',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 380, scale: 40, originX: 280, originY: 190 });
                        var ctx = viz.ctx;

                        // ax + b > 0  (or >=, <, <=)
                        var a = 2, b = -5, c = 3; // solve ax + b > c
                        var signIdx = 0; // 0: >, 1: >=, 2: <, 3: <=
                        var signs = ['>', '≥', '<', '≤'];

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;

                            // Solve: ax + b [sign] c  =>  ax [sign] c - b  =>  x [sign'] (c-b)/a
                            var rhs = c - b;
                            var boundary = rhs / a;
                            var flipped = a < 0;
                            // If a < 0, dividing flips the sign
                            var effectiveSign = signIdx;
                            if (flipped) {
                                // > becomes <, >= becomes <=, etc.
                                if (signIdx === 0) effectiveSign = 2;
                                else if (signIdx === 1) effectiveSign = 3;
                                else if (signIdx === 2) effectiveSign = 0;
                                else if (signIdx === 3) effectiveSign = 1;
                            }

                            // Title: the inequality
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var ineqStr = a + 'x ' + (b >= 0 ? '+ ' + b : '- ' + Math.abs(b)) + ' ' + signs[signIdx] + ' ' + c;
                            ctx.fillText('不等式：' + ineqStr, W / 2, 25);

                            // Steps
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('移项：' + a + 'x ' + signs[signIdx] + ' ' + c + (b >= 0 ? ' - ' + b : ' + ' + Math.abs(b)) + ' = ' + rhs, 30, 58);

                            if (a !== 0) {
                                var divStr = '两边除以 ' + a;
                                if (flipped) divStr += '（负数，变号！）';
                                ctx.fillStyle = flipped ? viz.colors.red : viz.colors.text;
                                ctx.fillText(divStr + '：', 30, 80);
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 15px -apple-system,sans-serif';
                                var solStr = 'x ' + signs[effectiveSign] + ' ' + (Number.isInteger(boundary) ? boundary : boundary.toFixed(2));
                                ctx.fillText('解集：' + solStr, 30, 105);
                            } else {
                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText('a = 0，不是一元一次不等式', 30, 80);
                                return;
                            }

                            // Number line
                            var lineY = 210;
                            var lineLeft = 50, lineRight = W - 50;
                            var lineLen = lineRight - lineLeft;

                            // Range
                            var lo = Math.floor(boundary) - 4;
                            var hi = Math.ceil(boundary) + 4;
                            if (hi - lo < 8) { var mid = (lo + hi) / 2; lo = Math.floor(mid) - 4; hi = Math.ceil(mid) + 4; }

                            function xToPixel(v) {
                                return lineLeft + (v - lo) / (hi - lo) * lineLen;
                            }

                            // Draw number line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(lineLeft, lineY);
                            ctx.lineTo(lineRight, lineY);
                            ctx.stroke();

                            // Arrow heads
                            ctx.fillStyle = viz.colors.axis;
                            ctx.beginPath();
                            ctx.moveTo(lineRight, lineY);
                            ctx.lineTo(lineRight - 8, lineY - 4);
                            ctx.lineTo(lineRight - 8, lineY + 4);
                            ctx.closePath();
                            ctx.fill();

                            // Ticks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var t = lo; t <= hi; t++) {
                                var tx = xToPixel(t);
                                ctx.beginPath();
                                ctx.moveTo(tx, lineY - 5);
                                ctx.lineTo(tx, lineY + 5);
                                ctx.stroke();
                                ctx.fillText(t, tx, lineY + 18);
                            }

                            // Solution shading
                            var bndPx = xToPixel(boundary);
                            var isOpen = (effectiveSign === 0 || effectiveSign === 2); // > or <
                            var goRight = (effectiveSign === 0 || effectiveSign === 1); // > or >=

                            // Shaded region
                            ctx.fillStyle = viz.colors.blue + '44';
                            if (goRight) {
                                ctx.fillRect(bndPx, lineY - 20, lineRight - bndPx, 40);
                            } else {
                                ctx.fillRect(lineLeft, lineY - 20, bndPx - lineLeft, 40);
                            }

                            // Boundary point
                            ctx.lineWidth = 2.5;
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.beginPath();
                            ctx.arc(bndPx, lineY, 6, 0, Math.PI * 2);
                            if (isOpen) {
                                ctx.stroke(); // hollow
                            } else {
                                ctx.fillStyle = viz.colors.blue;
                                ctx.fill(); // solid
                            }

                            // Boundary label
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(Number.isInteger(boundary) ? boundary : boundary.toFixed(2), bndPx, lineY - 30);

                            // Legend
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(isOpen ? '空心圆 = 不含端点' : '实心圆 = 含端点', W / 2, lineY + 50);

                            // Test a value
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('蓝色区域内的所有点都是不等式的解', W / 2, lineY + 70);
                        }

                        VizEngine.createSlider(controls, 'a (系数)', -5, 5, a, 1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -9, 9, b, 1, function(v) { b = v; draw(); });
                        VizEngine.createSlider(controls, 'c (右边)', -9, 9, c, 1, function(v) { c = v; draw(); });
                        VizEngine.createButton(controls, '> (大于)', function() { signIdx = 0; draw(); });
                        VizEngine.createButton(controls, '≥ (大于等于)', function() { signIdx = 1; draw(); });
                        VizEngine.createButton(controls, '< (小于)', function() { signIdx = 2; draw(); });
                        VizEngine.createButton(controls, '≤ (小于等于)', function() { signIdx = 3; draw(); });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '解不等式 \\(3x + 4 > 10\\)，并在数轴上表示解集。',
                    hint: '移项得 \\(3x > 6\\)，再两边除以 3。',
                    solution: '移项：\\(3x > 6\\)。两边除以 3（正数，不变号）：\\(x > 2\\)。数轴上 2 处画空心圆，向右画射线。'
                },
                {
                    question: '解不等式 \\(5 - 4x \\geq 1\\)。',
                    hint: '移项后得到 \\(-4x \\geq -4\\)，注意除以 \\(-4\\) 时要变号。',
                    solution: '移项：\\(-4x \\geq 1 - 5 = -4\\)。两边除以 \\(-4\\)（负数，变号）：\\(x \\leq 1\\)。'
                },
                {
                    question: '解不等式 \\(2(x - 3) < 3(x + 1)\\)。',
                    hint: '先去括号，再移项合并。',
                    solution: '去括号：\\(2x - 6 < 3x + 3\\)。移项：\\(2x - 3x < 3 + 6\\)，即 \\(-x < 9\\)。两边除以 \\(-1\\)（变号）：\\(x > -9\\)。'
                },
                {
                    question: '解不等式 \\(\\dfrac{x+3}{2} \\leq \\dfrac{2x-1}{3}\\)。',
                    hint: '去分母（两边乘 6），再按步骤求解。',
                    solution: '两边乘 6：\\(3(x+3) \\leq 2(2x-1)\\)。去括号：\\(3x + 9 \\leq 4x - 2\\)。移项：\\(3x - 4x \\leq -2 - 9\\)，即 \\(-x \\leq -11\\)。两边除以 \\(-1\\)（变号）：\\(x \\geq 11\\)。'
                },
                {
                    question: '一个数的 3 倍减去 2 不大于这个数的 5 倍加上 6，求这个数的范围。',
                    hint: '设这个数为 \\(x\\)，"不大于"即 \\(\\leq\\)。',
                    solution: '设数为 \\(x\\)，则 \\(3x - 2 \\leq 5x + 6\\)。移项：\\(3x - 5x \\leq 6 + 2\\)，即 \\(-2x \\leq 8\\)。两边除以 \\(-2\\)（变号）：\\(x \\geq -4\\)。'
                }
            ]
        },

        // ========== Section 3: 一元一次不等式组 ==========
        {
            id: 'sec-systems',
            title: '一元一次不等式组',
            content: `
<h2>一元一次不等式组</h2>

<p>有时候，一个未知数需要同时满足多个不等关系。例如"成绩不低于60分且不超过100分"，对应的数学表达就是 \\(60 \\leq x \\leq 100\\)，这实际上是两个不等式的组合。</p>

<div class="env-block definition">
<div class="env-title">定义：一元一次不等式组</div>
<div class="env-body"><p>将两个（或更多个）一元一次不等式联立在一起，组成的不等式组叫做<strong>一元一次不等式组</strong>。</p>
<p>不等式组的解集是各个不等式解集的<strong>公共部分</strong>（交集）。</p></div>
</div>

<p>求不等式组的解集，关键是分别解出每个不等式，然后在数轴上取它们的<strong>重叠区域</strong>。为此有一个朗朗上口的口诀：</p>

<div class="env-block theorem">
<div class="env-title">口诀：不等式组的解集</div>
<div class="env-body">
<p>设两个不等式的解分别为 \\(x > a\\) 和 \\(x > b\\)（假设 \\(a < b\\)），则：</p>
<p><strong>同大取大：</strong>\\(x > a\\) 且 \\(x > b\\) \\(\\Rightarrow\\) \\(x > b\\)（取较大的下界）</p>
<p><strong>同小取小：</strong>\\(x < a\\) 且 \\(x < b\\) \\(\\Rightarrow\\) \\(x < a\\)（取较小的上界）</p>
<p><strong>大小小大取中间：</strong>\\(x > a\\) 且 \\(x < b\\) \\(\\Rightarrow\\) \\(a < x < b\\)</p>
<p><strong>大大小小无解：</strong>\\(x > b\\) 且 \\(x < a\\) \\(\\Rightarrow\\) 无解（\\(b > a\\) 时交集为空）</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 1：同大取大</div>
<div class="env-body">
<p>解不等式组 \\(\\begin{cases} 2x - 1 > 3 \\\\ x + 2 > 1 \\end{cases}\\)</p>
<p><strong>解：</strong></p>
<p>解第一个不等式：\\(2x > 4\\)，即 \\(x > 2\\)。</p>
<p>解第二个不等式：\\(x > -1\\)。</p>
<p>取公共部分：\\(x > 2\\) 且 \\(x > -1\\)，同大取大，解集为 \\(x > 2\\)。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 2：取中间</div>
<div class="env-body">
<p>解不等式组 \\(\\begin{cases} 3x - 6 < 0 \\\\ 2x + 1 > 0 \\end{cases}\\)</p>
<p><strong>解：</strong></p>
<p>解第一个不等式：\\(3x < 6\\)，即 \\(x < 2\\)。</p>
<p>解第二个不等式：\\(2x > -1\\)，即 \\(x > -\\dfrac{1}{2}\\)。</p>
<p>取公共部分：\\(-\\dfrac{1}{2} < x < 2\\)。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 3：无解的情况</div>
<div class="env-body">
<p>解不等式组 \\(\\begin{cases} x + 3 > 5 \\\\ 2x - 1 < 1 \\end{cases}\\)</p>
<p><strong>解：</strong></p>
<p>解第一个不等式：\\(x > 2\\)。</p>
<p>解第二个不等式：\\(2x < 2\\)，即 \\(x < 1\\)。</p>
<p>要求 \\(x > 2\\) 且 \\(x < 1\\)，不可能同时成立，不等式组<strong>无解</strong>。</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">例 4：应用题</div>
<div class="env-body">
<p>某班准备买一些笔记本奖励学生。如果每人发 5 本，还剩 3 本；如果每人发 6 本，还差 4 本。这个班有多少学生？</p>
<p><strong>解：</strong>设有 \\(x\\) 名学生，笔记本总数为 \\(5x + 3\\)。</p>
<p>由"每人 6 本还差 4 本"得：\\(5x + 3 < 6x\\)（总数不够 \\(6x\\) 本），同时 \\(5x + 3 \\geq 6x - 4\\)（差的不超过 4 本，即差的恰好是 4 本，所以至少 \\(6x - 4\\) 本）。</p>
<p>第一个：\\(3 < x\\)，即 \\(x > 3\\)。</p>
<p>第二个：\\(5x + 3 \\geq 6x - 4\\)，即 \\(7 \\geq x\\)，即 \\(x \\leq 7\\)。</p>
<p>所以 \\(3 < x \\leq 7\\)。因为人数是正整数，\\(x\\) 可以是 4、5、6 或 7。</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-inequality-system"></div>
`,
            visualizations: [
                {
                    id: 'viz-inequality-system',
                    title: '不等式组的解集：数轴上取交集',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 40, originX: 280, originY: 200 });
                        var ctx = viz.ctx;

                        // Inequality 1: x [dir1] bound1
                        // Inequality 2: x [dir2] bound2
                        var bound1 = -1, bound2 = 3;
                        var dir1 = 0; // 0: x > bound1, 1: x < bound1
                        var dir2 = 1; // 0: x > bound2, 1: x < bound2

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('不等式组解集', W / 2, 22);

                            // Range for number line
                            var lo = Math.min(bound1, bound2) - 4;
                            var hi = Math.max(bound1, bound2) + 4;
                            if (hi - lo < 8) { var mid = (lo + hi) / 2; lo = Math.floor(mid) - 4; hi = Math.ceil(mid) + 4; }

                            var lineLeft = 50, lineRight = W - 50;
                            var lineLen = lineRight - lineLeft;

                            function xToPixel(v) {
                                return lineLeft + (v - lo) / (hi - lo) * lineLen;
                            }

                            function drawNumberLine(y) {
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(lineLeft, y);
                                ctx.lineTo(lineRight, y);
                                ctx.stroke();
                                // Arrow
                                ctx.fillStyle = viz.colors.axis;
                                ctx.beginPath();
                                ctx.moveTo(lineRight, y);
                                ctx.lineTo(lineRight - 7, y - 3);
                                ctx.lineTo(lineRight - 7, y + 3);
                                ctx.closePath();
                                ctx.fill();
                                // Ticks
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                for (var t = Math.ceil(lo); t <= Math.floor(hi); t++) {
                                    var tx = xToPixel(t);
                                    ctx.beginPath();
                                    ctx.moveTo(tx, y - 4);
                                    ctx.lineTo(tx, y + 4);
                                    ctx.stroke();
                                    ctx.fillText(t, tx, y + 16);
                                }
                            }

                            function drawSolutionRay(y, bound, goRight, color) {
                                var bpx = xToPixel(bound);
                                ctx.fillStyle = color + '44';
                                if (goRight) {
                                    ctx.fillRect(bpx, y - 12, lineRight - bpx, 24);
                                } else {
                                    ctx.fillRect(lineLeft, y - 12, bpx - lineLeft, 24);
                                }
                                // hollow circle at boundary
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                ctx.arc(bpx, y, 5, 0, Math.PI * 2);
                                ctx.stroke();
                            }

                            // Inequality 1 number line
                            var y1 = 80;
                            var str1 = dir1 === 0 ? 'x > ' + bound1 : 'x < ' + bound1;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('不等式①：' + str1, 10, y1 - 25);
                            drawNumberLine(y1);
                            drawSolutionRay(y1, bound1, dir1 === 0, viz.colors.blue);

                            // Inequality 2 number line
                            var y2 = 170;
                            var str2 = dir2 === 0 ? 'x > ' + bound2 : 'x < ' + bound2;
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('不等式②：' + str2, 10, y2 - 25);
                            drawNumberLine(y2);
                            drawSolutionRay(y2, bound2, dir2 === 0, viz.colors.orange);

                            // Combined number line
                            var y3 = 280;
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('解集（交集）：', 10, y3 - 25);
                            drawNumberLine(y3);

                            // Compute intersection
                            // dir 0 = x > bound, dir 1 = x < bound
                            var hasLower = false, hasUpper = false;
                            var lower = -Infinity, upper = Infinity;

                            if (dir1 === 0) { hasLower = true; lower = Math.max(lower, bound1); }
                            else { hasUpper = true; upper = Math.min(upper, bound1); }

                            if (dir2 === 0) {
                                if (hasLower) lower = Math.max(lower, bound2);
                                else { hasLower = true; lower = bound2; }
                            } else {
                                if (hasUpper) upper = Math.min(upper, bound2);
                                else { hasUpper = true; upper = bound2; }
                            }

                            if (hasLower && hasUpper) {
                                if (lower < upper) {
                                    // Interval (lower, upper)
                                    var lpx = xToPixel(lower);
                                    var upx = xToPixel(upper);
                                    ctx.fillStyle = viz.colors.green + '44';
                                    ctx.fillRect(lpx, y3 - 12, upx - lpx, 24);
                                    ctx.strokeStyle = viz.colors.green;
                                    ctx.lineWidth = 2.5;
                                    ctx.beginPath(); ctx.arc(lpx, y3, 5, 0, Math.PI * 2); ctx.stroke();
                                    ctx.beginPath(); ctx.arc(upx, y3, 5, 0, Math.PI * 2); ctx.stroke();

                                    ctx.fillStyle = viz.colors.green;
                                    ctx.font = 'bold 14px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.fillText(lower + ' < x < ' + upper, W / 2, y3 + 40);

                                    // Motto
                                    ctx.fillStyle = viz.colors.teal;
                                    ctx.font = '13px -apple-system,sans-serif';
                                    ctx.fillText('大小小大取中间', W / 2, y3 + 60);
                                } else {
                                    // No solution
                                    ctx.fillStyle = viz.colors.red;
                                    ctx.font = 'bold 14px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.fillText('无解（两个区间不重叠）', W / 2, y3 + 40);
                                    ctx.fillStyle = viz.colors.red;
                                    ctx.font = '13px -apple-system,sans-serif';
                                    ctx.fillText('大大小小无解', W / 2, y3 + 60);
                                }
                            } else if (hasLower && !hasUpper) {
                                // x > max of lowers
                                drawSolutionRay(y3, lower, true, viz.colors.green);
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('x > ' + lower, W / 2, y3 + 40);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText('同大取大', W / 2, y3 + 60);
                            } else if (!hasLower && hasUpper) {
                                // x < min of uppers
                                drawSolutionRay(y3, upper, false, viz.colors.green);
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('x < ' + upper, W / 2, y3 + 40);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText('同小取小', W / 2, y3 + 60);
                            }
                        }

                        VizEngine.createSlider(controls, '边界值①', -5, 5, bound1, 1, function(v) { bound1 = v; draw(); });
                        VizEngine.createButton(controls, '① x > a', function() { dir1 = 0; draw(); });
                        VizEngine.createButton(controls, '① x < a', function() { dir1 = 1; draw(); });
                        VizEngine.createSlider(controls, '边界值②', -5, 5, bound2, 1, function(v) { bound2 = v; draw(); });
                        VizEngine.createButton(controls, '② x > b', function() { dir2 = 0; draw(); });
                        VizEngine.createButton(controls, '② x < b', function() { dir2 = 1; draw(); });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '解不等式组 \\(\\begin{cases} 2x + 3 > 7 \\\\ 3x - 1 < 8 \\end{cases}\\)',
                    hint: '分别解两个不等式，再取交集。',
                    solution: '解①：\\(2x > 4\\)，\\(x > 2\\)。解②：\\(3x < 9\\)，\\(x < 3\\)。取交集：\\(2 < x < 3\\)。'
                },
                {
                    question: '解不等式组 \\(\\begin{cases} x - 1 > 3 \\\\ 2x - 5 > 1 \\end{cases}\\)',
                    hint: '两个解都是 \\(x >\\) 某个值。',
                    solution: '解①：\\(x > 4\\)。解②：\\(2x > 6\\)，\\(x > 3\\)。同大取大：\\(x > 4\\)。'
                },
                {
                    question: '解不等式组 \\(\\begin{cases} 3x + 2 \\leq 5 \\\\ x - 4 \\geq 0 \\end{cases}\\)',
                    hint: '分别解后看能否同时成立。',
                    solution: '解①：\\(3x \\leq 3\\)，\\(x \\leq 1\\)。解②：\\(x \\geq 4\\)。要求 \\(x \\leq 1\\) 且 \\(x \\geq 4\\)，不可能同时成立，无解。'
                },
                {
                    question: '解不等式 \\(-3 < 2x + 1 \\leq 5\\)。',
                    hint: '这等价于不等式组 \\(\\begin{cases} 2x + 1 > -3 \\\\ 2x + 1 \\leq 5 \\end{cases}\\)。',
                    solution: '由 \\(2x + 1 > -3\\) 得 \\(x > -2\\)。由 \\(2x + 1 \\leq 5\\) 得 \\(x \\leq 2\\)。合起来：\\(-2 < x \\leq 2\\)。'
                },
                {
                    question: '求满足不等式组 \\(\\begin{cases} x - 2 > 0 \\\\ 5 - x \\geq 0 \\end{cases}\\) 的所有整数解。',
                    hint: '先求解集，再从中挑出整数。',
                    solution: '解①：\\(x > 2\\)。解②：\\(x \\leq 5\\)。取交集：\\(2 < x \\leq 5\\)。整数解为 \\(x = 3, 4, 5\\)。'
                }
            ]
        }
    ]
});
