window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch04',
    number: 4,
    title: '一元一次方程',
    subtitle: '方程的基本思想与解法',
    sections: [
        // ============================================================
        // Section 1: 等式与方程
        // ============================================================
        {
            id: 'sec-equality-equation',
            title: '等式与方程',
            content: `
<h2>等式与方程</h2>

<p>在小学阶段，我们已经熟悉了用算术方法解题：已知条件明确，按步骤计算即可得到答案。然而，许多实际问题中，我们并不直接知道答案，而是知道答案需要满足的<strong>条件</strong>。方程的思想就是：用一个字母代表未知数，根据条件列出等式，再通过变换求解。</p>

<p>这种"设未知数、列方程、解方程"的思路，是从算术到代数的关键转变。算术是"顺着算"，方程是"倒着想"。掌握方程思想，就掌握了代数最核心的工具。</p>

<div class="env-block definition">
    <div class="env-title">定义 4.1 — 等式</div>
    <div class="env-body">
        <p>用等号"\\(=\\)"连接的两个数学表达式叫做<strong>等式</strong>（equality）。</p>
        <p>等号左边的部分叫<strong>左边</strong>，右边的部分叫<strong>右边</strong>。</p>
        <p>例如：\\(3 + 5 = 8\\)，\\(2x + 1 = 7\\)，\\(a + b = b + a\\) 都是等式。</p>
    </div>
</div>

<p>等式是数学中最基本的关系之一。它表达的是"两个量相等"这一事实。在物理世界中，等式对应着<strong>天平的平衡</strong>：左盘和右盘承载的重量相等时，天平保持水平。这个直觉贯穿了整个方程理论。</p>

<div class="env-block theorem">
    <div class="env-title">等式的基本性质</div>
    <div class="env-body">
        <p><strong>性质 1（加减性质）：</strong>等式两边同时加上（或减去）同一个数或式子，等式仍然成立。</p>
        <p>\\[ a = b \\implies a + c = b + c \\]</p>
        <p>\\[ a = b \\implies a - c = b - c \\]</p>
        <p><strong>性质 2（乘除性质）：</strong>等式两边同时乘以（或除以）同一个<strong>不为零</strong>的数，等式仍然成立。</p>
        <p>\\[ a = b \\implies a \\cdot c = b \\cdot c \\]</p>
        <p>\\[ a = b \\implies \\frac{a}{c} = \\frac{b}{c} \\quad (c \\neq 0) \\]</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 天平模型</div>
    <div class="env-body">
        <p>想象一架天平，左盘和右盘一样重时保持平衡。如果你同时在两边各放上一个相同的砝码，天平依然平衡；同时从两边各拿走相同的重量，也依然平衡。如果你把两边的重量同时翻倍（乘以同一个数），天平还是平衡的。</p>
        <p>但是要注意：如果你只在一边操作，天平就会倾斜。等式的变换必须<strong>两边同时进行</strong>。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-balance-scale"></div>

<p>有了等式的概念，我们可以定义方程。</p>

<div class="env-block definition">
    <div class="env-title">定义 4.2 — 方程</div>
    <div class="env-body">
        <p>含有<strong>未知数</strong>的等式叫做<strong>方程</strong>（equation）。</p>
        <p>例如：\\(2x + 1 = 7\\) 是方程（未知数为 \\(x\\)），而 \\(3 + 5 = 8\\) 虽然是等式，但不含未知数，因此不是方程。</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">定义 4.3 — 方程的解</div>
    <div class="env-body">
        <p>使方程左右两边的值<strong>相等</strong>的未知数的值，叫做方程的<strong>解</strong>（solution）。</p>
        <p>求方程的解的过程叫做<strong>解方程</strong>。</p>
        <p>例如：\\(x = 3\\) 是方程 \\(2x + 1 = 7\\) 的解，因为 \\(2 \\times 3 + 1 = 7\\)。</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">定义 4.4 — 一元一次方程</div>
    <div class="env-body">
        <p>只含有<strong>一个</strong>未知数（一元），且未知数的最高次数为 <strong>1</strong>（一次）的方程，叫做<strong>一元一次方程</strong>（linear equation in one variable）。</p>
        <p>标准形式：\\(ax + b = 0\\)，其中 \\(a \\neq 0\\)。</p>
        <p>例如：\\(3x - 6 = 0\\)，\\(5x + 2 = 12\\)，\\(\\dfrac{x}{3} = 4\\) 都是一元一次方程。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 4.1 — 判断方程类型</div>
    <div class="env-body">
        <p>判断以下哪些是一元一次方程：</p>
        <p>（1）\\(3x - 2 = 10\\) &emsp; （2）\\(5 + 3 = 8\\) &emsp; （3）\\(y^2 + 1 = 5\\) &emsp; （4）\\(\\dfrac{x}{2} = 4\\) &emsp; （5）\\(2x + 3y = 7\\)</p>
        <p><strong>解：</strong></p>
        <p>（1）是一元一次方程：含一个未知数 \\(x\\)，最高次数为 1。</p>
        <p>（2）不是方程：没有未知数。</p>
        <p>（3）不是一元一次方程：未知数 \\(y\\) 的最高次数为 2（是一元二次方程）。</p>
        <p>（4）是一元一次方程：\\(\\dfrac{x}{2} = 4\\) 即 \\(\\dfrac{1}{2}x = 4\\)，含一个未知数，次数为 1。</p>
        <p>（5）不是一元一次方程：含两个未知数 \\(x\\) 和 \\(y\\)（是二元一次方程）。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 4.2 — 验证方程的解</div>
    <div class="env-body">
        <p>验证 \\(x = 5\\) 是否为方程 \\(4x - 7 = 13\\) 的解。</p>
        <p><strong>解：</strong>将 \\(x = 5\\) 代入左边：\\(4 \\times 5 - 7 = 20 - 7 = 13\\)。</p>
        <p>左边 \\(= 13 =\\) 右边，所以 \\(x = 5\\) 是方程 \\(4x - 7 = 13\\) 的解。</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意</div>
    <div class="env-body">
        <p>等式的性质 2 中，除数（或乘数）<strong>不能为零</strong>。等式两边同时除以 0 是没有意义的。这个限制在后续学习分式方程时尤为重要。</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-balance-scale',
                    title: '天平模型：等式的基本性质',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 40, originX: 280, originY: 350 });
                        var leftVal = 7;
                        var rightVal = 7;
                        var addAmount = 0;
                        var mulAmount = 1;

                        function drawBalance() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            var leftTotal = (leftVal + addAmount) * mulAmount;
                            var rightTotal = (rightVal + addAmount) * mulAmount;

                            // Compute tilt
                            var diff = leftTotal - rightTotal;
                            var angle = Math.max(-0.18, Math.min(0.18, diff * 0.03));

                            // Fulcrum (triangle)
                            ctx.fillStyle = '#555';
                            ctx.beginPath();
                            ctx.moveTo(W / 2, H - 10);
                            ctx.lineTo(W / 2 - 24, H + 10);
                            ctx.lineTo(W / 2 + 24, H + 10);
                            ctx.closePath();
                            ctx.fill();

                            // Beam
                            var beamLen = 200;
                            var pivotX = W / 2, pivotY = H - 30;
                            var lx = pivotX - beamLen * Math.cos(angle);
                            var ly = pivotY + beamLen * Math.sin(angle);
                            var rx = pivotX + beamLen * Math.cos(angle);
                            var ry = pivotY - beamLen * Math.sin(angle);

                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 5;
                            ctx.beginPath();
                            ctx.moveTo(lx, ly);
                            ctx.lineTo(rx, ry);
                            ctx.stroke();

                            // Pivot circle
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath();
                            ctx.arc(pivotX, pivotY, 6, 0, Math.PI * 2);
                            ctx.fill();

                            // Pans
                            var panR = 55;
                            // Left pan (string + ellipse)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(lx, ly);
                            ctx.lineTo(lx, ly + 35);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.ellipse(lx, ly + 45, panR, 10, 0, 0, Math.PI * 2);
                            ctx.fillStyle = viz.colors.blue + '22';
                            ctx.fill();
                            ctx.stroke();

                            // Right pan
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.moveTo(rx, ry);
                            ctx.lineTo(rx, ry + 35);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.ellipse(rx, ry + 45, panR, 10, 0, 0, Math.PI * 2);
                            ctx.fillStyle = viz.colors.orange + '22';
                            ctx.fill();
                            ctx.stroke();

                            // Draw weight blocks
                            var bw = 36, bh = 14;
                            var maxBlocks = Math.min(Math.abs(leftTotal), 12);
                            for (var i = 0; i < maxBlocks; i++) {
                                var baseColor;
                                if (i < leftVal) baseColor = viz.colors.blue;
                                else if (i < leftVal + addAmount) baseColor = viz.colors.green;
                                else baseColor = viz.colors.purple;
                                ctx.fillStyle = baseColor;
                                ctx.fillRect(lx - bw / 2, ly + 25 - i * bh, bw, bh - 2);
                                ctx.strokeStyle = viz.colors.white + '33';
                                ctx.lineWidth = 1;
                                ctx.strokeRect(lx - bw / 2, ly + 25 - i * bh, bw, bh - 2);
                            }

                            var maxBlocksR = Math.min(Math.abs(rightTotal), 12);
                            for (var j = 0; j < maxBlocksR; j++) {
                                var baseColorR;
                                if (j < rightVal) baseColorR = viz.colors.orange;
                                else if (j < rightVal + addAmount) baseColorR = viz.colors.green;
                                else baseColorR = viz.colors.purple;
                                ctx.fillStyle = baseColorR;
                                ctx.fillRect(rx - bw / 2, ry + 25 - j * bh, bw, bh - 2);
                                ctx.strokeStyle = viz.colors.white + '33';
                                ctx.lineWidth = 1;
                                ctx.strokeRect(rx - bw / 2, ry + 25 - j * bh, bw, bh - 2);
                            }

                            // Labels
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('左边 = ' + leftTotal, lx, 30);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('右边 = ' + rightTotal, rx, 30);

                            // Status
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            if (Math.abs(diff) < 0.01) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('平衡！左边 = 右边', W / 2, 60);
                            } else {
                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText(diff > 0 ? '左边更重，天平向左倾斜' : '右边更重，天平向右倾斜', W / 2, 60);
                            }

                            // Operation description
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            var opDesc = '';
                            if (addAmount !== 0 && mulAmount !== 1) {
                                opDesc = '先两边各加 ' + addAmount + '，再两边各乘 ' + mulAmount;
                            } else if (addAmount !== 0) {
                                opDesc = '两边同时加上 ' + addAmount + '（绿色砝码）';
                            } else if (mulAmount !== 1) {
                                opDesc = '两边同时乘以 ' + mulAmount;
                            }
                            if (opDesc) {
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText(opDesc, W / 2, 82);
                            }
                        }

                        VizEngine.createSlider(controls, '左边初始值', 1, 10, leftVal, 1, function(v) {
                            leftVal = v; drawBalance();
                        });
                        VizEngine.createSlider(controls, '右边初始值', 1, 10, rightVal, 1, function(v) {
                            rightVal = v; drawBalance();
                        });
                        VizEngine.createSlider(controls, '两边同时加', -3, 5, 0, 1, function(v) {
                            addAmount = v; drawBalance();
                        });
                        VizEngine.createSlider(controls, '两边同时乘', 1, 3, 1, 1, function(v) {
                            mulAmount = v; drawBalance();
                        });

                        drawBalance();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '下列哪个是一元一次方程？<br>(A) \\(3 + 5 = 8\\) &emsp; (B) \\(2x - 1\\) &emsp; (C) \\(4y + 3 = 11\\) &emsp; (D) \\(x^2 = 9\\)',
                    hint: '一元一次方程必须同时满足三个条件：含有未知数、是等式、未知数最高次数为 1。',
                    solution: '(C)。\\(4y + 3 = 11\\) 含有一个未知数 \\(y\\)，是等式，且 \\(y\\) 的最高次数为 1。(A) 无未知数；(B) 不是等式；(D) 未知数次数为 2。'
                },
                {
                    question: '验证 \\(x = 2\\) 是否为方程 \\(3x + 1 = 7\\) 的解。',
                    hint: '将 \\(x = 2\\) 代入方程左边，看是否等于右边。',
                    solution: '将 \\(x = 2\\) 代入左边：\\(3 \\times 2 + 1 = 6 + 1 = 7\\)，等于右边 \\(7\\)。所以 \\(x = 2\\) 是方程的解。'
                },
                {
                    question: '如果 \\(a = b\\)，那么 \\(3a + 5\\) 与 \\(3b + 5\\) 的关系是什么？依据什么性质？',
                    hint: '先用性质 2（两边乘 3），再用性质 1（两边加 5）。',
                    solution: '由 \\(a = b\\)，根据等式性质 2，两边乘 3 得 \\(3a = 3b\\)。再根据等式性质 1，两边加 5 得 \\(3a + 5 = 3b + 5\\)。'
                },
                {
                    question: '如果 \\(2a = 2b\\)，能否得出 \\(a = b\\)？为什么？如果 \\(0 \\cdot a = 0 \\cdot b\\)，能否得出 \\(a = b\\)？',
                    hint: '等式性质 2 要求除数不为零。',
                    solution: '\\(2a = 2b\\) 两边除以 2（\\(2 \\neq 0\\)），得 \\(a = b\\)。但 \\(0 \\cdot a = 0 \\cdot b\\) 即 \\(0 = 0\\)，对任何 \\(a, b\\) 都成立，不能推出 \\(a = b\\)。因为不能两边除以 0。'
                },
                {
                    question: '将方程 \\(5x + 3 = 18\\) 化为 \\(ax + b = 0\\) 的标准形式，并指出 \\(a\\) 和 \\(b\\) 的值。',
                    hint: '两边减去 18。',
                    solution: '\\(5x + 3 - 18 = 0\\)，即 \\(5x - 15 = 0\\)。所以 \\(a = 5\\)，\\(b = -15\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 解一元一次方程
        // ============================================================
        {
            id: 'sec-solving',
            title: '解一元一次方程',
            content: `
<h2>解一元一次方程</h2>

<p>解一元一次方程的核心思想可以归纳为两个字：<strong>变换</strong>。我们利用等式的基本性质，将方程逐步变换为"\\(x = \\text{某个数}\\)"的形式。每一步变换都保持等式成立，最终得到的就是方程的解。</p>

<p>具体来说，解方程就是不断<strong>简化</strong>的过程：从复杂的方程出发，通过去分母、去括号、移项、合并同类项、系数化为 1 等步骤，把方程变得越来越简单，直到只剩下"\\(x = \\cdots\\)"。</p>

<div class="env-block theorem">
    <div class="env-title">解一元一次方程的一般步骤</div>
    <div class="env-body">
        <p><strong>第一步：去分母</strong>。如果方程中有分母，两边同乘各分母的最小公倍数，消去分母。</p>
        <p><strong>第二步：去括号</strong>。利用分配律 \\(a(b + c) = ab + ac\\) 展开括号。注意括号前的符号。</p>
        <p><strong>第三步：移项</strong>。将含未知数的项移到等号一边，常数项移到另一边。<strong>移项要变号。</strong></p>
        <p><strong>第四步：合并同类项</strong>。将等号两边分别合并，化为 \\(ax = b\\) 的形式。</p>
        <p><strong>第五步：系数化为 1</strong>。等式两边同除以未知数的系数 \\(a\\)（\\(a \\neq 0\\)），得到 \\(x = \\dfrac{b}{a}\\)。</p>
    </div>
</div>

<p>并非每道题都需要完整地经过全部五步。简单的方程可能只需两三步就能解出。关键是理解每一步的依据和目的。</p>

<div class="env-block intuition">
    <div class="env-title">直觉 — 移项为什么要变号？</div>
    <div class="env-body">
        <p>移项其实是等式性质 1 的简写。例如，从 \\(3x + 5 = 14\\) 到 \\(3x = 14 - 5\\)，看起来是把 \\(+5\\) 从左边"搬"到右边变成了 \\(-5\\)。实际上，这一步的完整操作是：两边同时减去 5，左边 \\(3x + 5 - 5 = 3x\\)，右边 \\(14 - 5 = 9\\)。</p>
        <p>所以"移项变号"不是凭空规定的规则，而是等式性质的自然推论。</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意 — 初学者常见错误</div>
    <div class="env-body">
        <p><strong>错误 1：移项不变号。</strong>例如把 \\(3x + 5 = 14\\) 写成 \\(3x = 14 + 5 = 19\\)。正确：\\(3x = 14 - 5 = 9\\)。</p>
        <p><strong>错误 2：去括号时忘记分配负号。</strong>例如把 \\(-(2x - 3)\\) 写成 \\(-2x - 3\\)。正确：\\(-2x + 3\\)。</p>
        <p><strong>错误 3：去分母时漏乘某一项。</strong>方程两边乘以公倍数时，每一项都要乘，不能遗漏。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 4.3 — 基础方程</div>
    <div class="env-body">
        <p>解方程 \\(3x + 5 = 14\\)。</p>
        <p><strong>解：</strong></p>
        <p>移项：\\(3x = 14 - 5\\)</p>
        <p>合并：\\(3x = 9\\)</p>
        <p>系数化为 1：\\(x = \\dfrac{9}{3} = 3\\)</p>
        <p><strong>验证：</strong>\\(3 \\times 3 + 5 = 9 + 5 = 14\\) ✓</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 4.4 — 含括号的方程</div>
    <div class="env-body">
        <p>解方程 \\(2(x - 3) + 4 = 10\\)。</p>
        <p><strong>解：</strong></p>
        <p>去括号：\\(2x - 6 + 4 = 10\\)</p>
        <p>合并左边常数：\\(2x - 2 = 10\\)</p>
        <p>移项：\\(2x = 10 + 2 = 12\\)</p>
        <p>系数化为 1：\\(x = 6\\)</p>
        <p><strong>验证：</strong>\\(2(6 - 3) + 4 = 2 \\times 3 + 4 = 10\\) ✓</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 4.5 — 两边都有未知数</div>
    <div class="env-body">
        <p>解方程 \\(7 - 2(x + 3) = 5 - 3x\\)。</p>
        <p><strong>解：</strong></p>
        <p>去括号：\\(7 - 2x - 6 = 5 - 3x\\)</p>
        <p>合并左边：\\(1 - 2x = 5 - 3x\\)</p>
        <p>移项（含 \\(x\\) 的移到左边，常数移到右边）：\\(-2x + 3x = 5 - 1\\)</p>
        <p>合并：\\(x = 4\\)</p>
        <p><strong>验证：</strong>左边 \\(= 7 - 2(4+3) = 7 - 14 = -7\\)，右边 \\(= 5 - 3 \\times 4 = 5 - 12 = -7\\) ✓</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 4.6 — 含分母的方程</div>
    <div class="env-body">
        <p>解方程 \\(\\dfrac{x+1}{2} - \\dfrac{x-1}{3} = 1\\)。</p>
        <p><strong>解：</strong></p>
        <p>去分母（两边乘 6，即 2 和 3 的最小公倍数）：</p>
        <p>\\(3(x+1) - 2(x-1) = 6\\)</p>
        <p>去括号：\\(3x + 3 - 2x + 2 = 6\\)</p>
        <p>合并：\\(x + 5 = 6\\)</p>
        <p>移项：\\(x = 6 - 5 = 1\\)</p>
        <p><strong>验证：</strong>\\(\\dfrac{1+1}{2} - \\dfrac{1-1}{3} = \\dfrac{2}{2} - 0 = 1\\) ✓</p>
    </div>
</div>

<p>上面的例题覆盖了解一元一次方程的各种常见情形。下面的可视化工具可以帮助你直观地看到解方程每一步的变换过程。</p>

<div class="viz-placeholder" data-viz="viz-equation-steps"></div>
`,
            visualizations: [
                {
                    id: 'viz-equation-steps',
                    title: '解方程步骤动画',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 420, scale: 40, originX: 280, originY: 210 });
                        var ctx = viz.ctx;
                        var currentStep = 0;

                        // Equation: ax + b = cx + d  =>  (a-c)x = d - b  =>  x = (d-b)/(a-c)
                        var a = 3, b = 5, c = 0, d = 14;

                        function getSteps() {
                            var steps = [];
                            // Original equation
                            var lhs = '', rhs = '';
                            if (c === 0) {
                                lhs = a + 'x + ' + (b >= 0 ? b : '(' + b + ')');
                                rhs = '' + d;
                            } else {
                                lhs = a + 'x + ' + (b >= 0 ? b : '(' + b + ')');
                                rhs = c + 'x + ' + (d >= 0 ? d : '(' + d + ')');
                            }
                            steps.push({
                                label: '原方程',
                                desc: lhs + ' = ' + rhs
                            });

                            // Step: move terms
                            var newA = a - c;
                            var newB = d - b;
                            if (c !== 0) {
                                steps.push({
                                    label: '移项（含x移左，常数移右）',
                                    desc: a + 'x' + (c > 0 ? ' - ' + c + 'x' : ' + ' + (-c) + 'x') + ' = ' + d + (b > 0 ? ' - ' + b : ' + ' + (-b))
                                });
                            } else {
                                steps.push({
                                    label: '移项（常数移到右边）',
                                    desc: a + 'x = ' + d + (b > 0 ? ' - ' + b : ' + ' + (-b))
                                });
                            }

                            // Combine
                            steps.push({
                                label: '合并同类项',
                                desc: newA + 'x = ' + newB
                            });

                            // Solve
                            var sol = newA !== 0 ? newB / newA : NaN;
                            if (newA !== 0) {
                                steps.push({
                                    label: '系数化为 1（两边 ÷ ' + newA + '）',
                                    desc: 'x = ' + (Number.isInteger(sol) ? sol : sol.toFixed(2))
                                });
                            } else {
                                steps.push({
                                    label: '系数为 0',
                                    desc: newB === 0 ? '0 = 0（无穷多解）' : '0 ≠ ' + newB + '（无解）'
                                });
                            }
                            return steps;
                        }

                        function drawStep() {
                            viz.clear();
                            var steps = getSteps();
                            var W = viz.width, H = viz.height;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var titleEq = a + 'x + ' + (b >= 0 ? b : '(' + b + ')') + ' = ';
                            if (c !== 0) titleEq += c + 'x + ';
                            titleEq += (d >= 0 ? d : '(' + d + ')');
                            ctx.fillText('解方程：' + titleEq, W / 2, 28);

                            // Draw steps
                            var startY = 60;
                            var stepH = 80;
                            for (var i = 0; i < steps.length; i++) {
                                var y = startY + i * stepH;
                                var isCurrent = (i === currentStep);

                                // Box
                                ctx.fillStyle = isCurrent ? viz.colors.blue + '33' : viz.colors.grid;
                                ctx.strokeStyle = isCurrent ? viz.colors.blue : '#444';
                                ctx.lineWidth = isCurrent ? 2 : 1;
                                var boxX = 50, boxW = W - 100, boxH = 65;
                                ctx.beginPath();
                                ctx.roundRect(boxX, y, boxW, boxH, 8);
                                ctx.fill();
                                ctx.stroke();

                                // Step number and label
                                ctx.fillStyle = isCurrent ? viz.colors.teal : viz.colors.text;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('第 ' + (i + 1) + ' 步：' + steps[i].label, boxX + 12, y + 20);

                                // Equation
                                ctx.fillStyle = isCurrent ? viz.colors.white : viz.colors.text;
                                ctx.font = 'bold 20px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(steps[i].desc, W / 2, y + 48);

                                // Arrow
                                if (i < steps.length - 1) {
                                    ctx.strokeStyle = viz.colors.teal;
                                    ctx.fillStyle = viz.colors.teal;
                                    ctx.lineWidth = 2;
                                    var arrowY = y + boxH + 2;
                                    ctx.beginPath();
                                    ctx.moveTo(W / 2, arrowY);
                                    ctx.lineTo(W / 2, arrowY + 10);
                                    ctx.stroke();
                                    ctx.beginPath();
                                    ctx.moveTo(W / 2 - 5, arrowY + 6);
                                    ctx.lineTo(W / 2, arrowY + 13);
                                    ctx.lineTo(W / 2 + 5, arrowY + 6);
                                    ctx.fill();
                                }
                            }

                            // Result
                            if (currentStep === steps.length - 1) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                var newA = a - c, newB = d - b;
                                if (newA !== 0) {
                                    var sol = newB / newA;
                                    ctx.fillText('解为 x = ' + (Number.isInteger(sol) ? sol : sol.toFixed(2)), W / 2, startY + steps.length * stepH + 5);
                                }
                            }

                            // Progress dots
                            for (var k = 0; k < steps.length; k++) {
                                ctx.beginPath();
                                ctx.arc(W / 2 + (k - (steps.length - 1) / 2) * 18, H - 12, 4, 0, Math.PI * 2);
                                ctx.fillStyle = k === currentStep ? viz.colors.teal : viz.colors.grid;
                                ctx.fill();
                            }
                        }

                        VizEngine.createSlider(controls, 'a (左边x系数)', 1, 9, a, 1, function(v) { a = v; currentStep = 0; drawStep(); });
                        VizEngine.createSlider(controls, 'b (左边常数)', -9, 9, b, 1, function(v) { b = v; currentStep = 0; drawStep(); });
                        VizEngine.createSlider(controls, 'c (右边x系数)', 0, 5, c, 1, function(v) { c = v; currentStep = 0; drawStep(); });
                        VizEngine.createSlider(controls, 'd (右边常数)', -20, 20, d, 1, function(v) { d = v; currentStep = 0; drawStep(); });

                        VizEngine.createButton(controls, '上一步', function() {
                            if (currentStep > 0) { currentStep--; drawStep(); }
                        });
                        VizEngine.createButton(controls, '下一步', function() {
                            var steps = getSteps();
                            if (currentStep < steps.length - 1) { currentStep++; drawStep(); }
                        });
                        VizEngine.createButton(controls, '重置', function() {
                            currentStep = 0; drawStep();
                        });

                        drawStep();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '解方程 \\(5x - 3 = 12\\)。',
                    hint: '移项：\\(5x = 12 + 3 = 15\\)，然后两边除以 5。',
                    solution: '移项得 \\(5x = 15\\)，两边除以 5 得 \\(x = 3\\)。验证：\\(5 \\times 3 - 3 = 12\\) ✓'
                },
                {
                    question: '解方程 \\(4(x + 2) = 3x + 11\\)。',
                    hint: '先去括号，再移项合并。',
                    solution: '去括号：\\(4x + 8 = 3x + 11\\)。移项：\\(4x - 3x = 11 - 8\\)。合并：\\(x = 3\\)。验证：\\(4(3+2) = 20\\)，\\(3 \\times 3 + 11 = 20\\) ✓'
                },
                {
                    question: '解方程 \\(\\dfrac{2x - 1}{3} = \\dfrac{x + 2}{2}\\)。',
                    hint: '去分母：两边同乘 6。',
                    solution: '两边乘 6：\\(2(2x - 1) = 3(x + 2)\\)。去括号：\\(4x - 2 = 3x + 6\\)。移项合并：\\(x = 8\\)。验证：\\(\\frac{15}{3} = 5\\)，\\(\\frac{10}{2} = 5\\) ✓'
                },
                {
                    question: '解方程 \\(\\dfrac{3(x-1)}{4} - \\dfrac{2-x}{3} = 1\\)。',
                    hint: '分母的最小公倍数是 12。两边乘 12 去分母。',
                    solution: '两边乘 12：\\(9(x-1) - 4(2-x) = 12\\)。去括号：\\(9x - 9 - 8 + 4x = 12\\)。合并：\\(13x - 17 = 12\\)。移项：\\(13x = 29\\)。解得 \\(x = \\dfrac{29}{13}\\)。'
                },
                {
                    question: '解方程 \\(0.3x + 1.2 = 0.5x - 0.8\\)，并验证你的解。',
                    hint: '小数方程可以先两边乘 10 化为整数系数。',
                    solution: '两边乘 10：\\(3x + 12 = 5x - 8\\)。移项：\\(3x - 5x = -8 - 12\\)，即 \\(-2x = -20\\)。解得 \\(x = 10\\)。验证：\\(0.3(10) + 1.2 = 4.2\\)，\\(0.5(10) - 0.8 = 4.2\\) ✓'
                }
            ]
        },

        // ============================================================
        // Section 3: 一元一次方程的应用
        // ============================================================
        {
            id: 'sec-applications',
            title: '一元一次方程的应用',
            content: `
<h2>一元一次方程的应用</h2>

<p>方程是连接"现实世界"与"数学世界"的桥梁。面对一个实际问题，我们先把它"翻译"成方程，用数学方法求解，再把答案"翻译"回实际情境。这个过程叫做<strong>数学建模</strong>，是应用数学最基本的技能。</p>

<p>用方程解决实际问题，比纯粹的算术方法有一个巨大优势：我们不需要一开始就想清楚计算的顺序，只需要找到等量关系，把它写成方程，剩下的就交给解方程的技术。</p>

<div class="env-block theorem">
    <div class="env-title">列方程解应用题的一般步骤</div>
    <div class="env-body">
        <p><strong>1. 审题：</strong>仔细阅读题目，弄清已知量、未知量以及它们之间的关系。</p>
        <p><strong>2. 设未知数：</strong>用字母（通常是 \\(x\\)）表示要求的未知量。有时候需要<strong>间接设元</strong>（设一个量，其他量用它来表示）。</p>
        <p><strong>3. 列方程：</strong>找出题目中的<strong>等量关系</strong>，用含未知数的式子列出方程。</p>
        <p><strong>4. 解方程：</strong>运用前面学过的方法求解。</p>
        <p><strong>5. 检验与作答：</strong>检验解是否符合题目的实际意义（例如人数不能是负数），写出完整的答案。</p>
    </div>
</div>

<p>列方程中最关键的一步是找<strong>等量关系</strong>。不同类型的应用题有不同的等量关系模式，下面我们分类讨论。</p>

<div class="env-block intuition">
    <div class="env-title">直觉 — 常见的等量关系</div>
    <div class="env-body">
        <p><strong>行程问题：</strong>路程 = 速度 \\(\\times\\) 时间。常见等量关系有"甲的路程 + 乙的路程 = 总路程"（相遇问题），"甲的路程 - 乙的路程 = 差距"（追及问题）。</p>
        <p><strong>工程问题：</strong>工作量 = 工作效率 \\(\\times\\) 时间。常设总工作量为 1。</p>
        <p><strong>比例/分配问题：</strong>各部分之和 = 总量。</p>
        <p><strong>价格问题：</strong>总价 = 单价 \\(\\times\\) 数量。折扣后价格 = 原价 \\(\\times\\) 折扣率。</p>
        <p><strong>年龄问题：</strong>每过 \\(n\\) 年，每个人都长 \\(n\\) 岁。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 4.7 — 行程问题（相遇）</div>
    <div class="env-body">
        <p>甲、乙两人从相距 240 km 的两地同时出发，相向而行。甲的速度为 60 km/h，乙的速度为 40 km/h。问几小时后两人相遇？</p>
        <p><strong>解：</strong>设 \\(x\\) 小时后相遇。</p>
        <p>等量关系：甲走的路程 + 乙走的路程 = 总路程</p>
        <p>\\[60x + 40x = 240\\]</p>
        <p>\\[100x = 240\\]</p>
        <p>\\[x = 2.4\\]</p>
        <p><strong>答：</strong>2.4 小时（即 2 小时 24 分钟）后两人相遇。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-travel-problem"></div>

<div class="env-block example">
    <div class="env-title">例 4.8 — 行程问题（追及）</div>
    <div class="env-body">
        <p>小明和小红从同一地点同时出发，同向而行。小明步行速度为 5 km/h，小红骑车速度为 15 km/h。小红到达目的地后立即返回，在途中与小明相遇。若目的地距出发点 30 km，问出发几小时后相遇？</p>
        <p><strong>解：</strong>设 \\(x\\) 小时后相遇。</p>
        <p>小红先到达目的地用时 \\(\\dfrac{30}{15} = 2\\) 小时，然后返回。</p>
        <p>相遇时小明走了 \\(5x\\) km（从出发点向前），小红走了 \\(15x\\) km（先去 30 km 再返回）。</p>
        <p>等量关系：小明的位置 + 小红返回的距离 = 30 + 30 = 60（小红总共走的路程等于去 + 回的部分）</p>
        <p>更简洁地：小明的位置 = 30 - （小红返回走的距离），即 \\(5x = 30 - (15x - 30)\\)</p>
        <p>化简：\\(5x = 60 - 15x\\)，即 \\(20x = 60\\)，\\(x = 3\\)。</p>
        <p><strong>答：</strong>出发 3 小时后相遇。此时小明在距出发点 15 km 处。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 4.9 — 工程问题</div>
    <div class="env-body">
        <p>一项工程，甲单独做 10 天完成，乙单独做 15 天完成。两人合作几天可以完成？</p>
        <p><strong>解：</strong>设总工作量为 1。甲每天完成 \\(\\dfrac{1}{10}\\)，乙每天完成 \\(\\dfrac{1}{15}\\)。</p>
        <p>设合作 \\(x\\) 天完成。</p>
        <p>等量关系：甲做的 + 乙做的 = 1</p>
        <p>\\[\\frac{x}{10} + \\frac{x}{15} = 1\\]</p>
        <p>去分母（两边乘 30）：\\(3x + 2x = 30\\)</p>
        <p>\\(5x = 30\\)，\\(x = 6\\)。</p>
        <p><strong>答：</strong>两人合作 6 天可以完成。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 4.10 — 比例与分配问题</div>
    <div class="env-body">
        <p>把 90 本书分给三个班，要求一班、二班、三班分到的本数之比为 2:3:4。每班各分多少本？</p>
        <p><strong>解：</strong>设一班分 \\(2k\\) 本，二班 \\(3k\\) 本，三班 \\(4k\\) 本。</p>
        <p>等量关系：\\(2k + 3k + 4k = 90\\)</p>
        <p>\\(9k = 90\\)，\\(k = 10\\)。</p>
        <p><strong>答：</strong>一班 20 本，二班 30 本，三班 40 本。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 4.11 — 价格问题</div>
    <div class="env-body">
        <p>某商品原价为 \\(x\\) 元，先涨价 20%，再打八折出售，最终售价为 192 元。求原价。</p>
        <p><strong>解：</strong>涨价 20% 后价格为 \\(1.2x\\)，再打八折（乘 0.8）后为 \\(1.2x \\times 0.8 = 0.96x\\)。</p>
        <p>\\(0.96x = 192\\)</p>
        <p>\\(x = \\dfrac{192}{0.96} = 200\\)</p>
        <p><strong>答：</strong>商品原价为 200 元。（最终售价比原价低 8 元，即降了 4%。先涨后折不等于不变！）</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意 — 检验解的实际意义</div>
    <div class="env-body">
        <p>解方程得到的数学解不一定有实际意义。例如，求"有多少人"时，答案必须是正整数；求"时间"时，答案不能为负数。如果数学解不符合实际，说明题目条件可能有矛盾，或者需要重新审视你的设元和列方程过程。</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-travel-problem',
                    title: '行程问题：相遇动画',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 320, scale: 1, originX: 30, originY: 160 });
                        var ctx = viz.ctx;
                        var speedA = 60, speedB = 40, dist = 240;
                        var t = 0;
                        var playing = false;
                        var meetTime = dist / (speedA + speedB);

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var roadY = H / 2 + 10;
                            var roadLeft = 40, roadRight = W - 40;
                            var roadLen = roadRight - roadLeft;

                            // Road
                            ctx.strokeStyle = '#555';
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(roadLeft, roadY);
                            ctx.lineTo(roadRight, roadY);
                            ctx.stroke();

                            // Distance markers
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var d = 0; d <= dist; d += 60) {
                                var px = roadLeft + (d / dist) * roadLen;
                                ctx.beginPath();
                                ctx.moveTo(px, roadY - 5);
                                ctx.lineTo(px, roadY + 5);
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                                ctx.fillText(d + ' km', px, roadY + 20);
                            }

                            // Positions
                            var posAx = Math.min(speedA * t, dist) / dist * roadLen + roadLeft;
                            var posBx = roadRight - Math.min(speedB * t, dist) / dist * roadLen;

                            // Check if met
                            var met = (speedA * t + speedB * t >= dist);
                            if (met) {
                                var meetPos = roadLeft + (speedA * meetTime / dist) * roadLen;
                                posAx = meetPos;
                                posBx = meetPos;
                            }

                            // Traveled distances (colored bars)
                            // A's path
                            ctx.fillStyle = viz.colors.blue + '44';
                            ctx.fillRect(roadLeft, roadY - 3, posAx - roadLeft, 6);
                            // B's path
                            ctx.fillStyle = viz.colors.orange + '44';
                            ctx.fillRect(posBx, roadY - 3, roadRight - posBx, 6);

                            // Person A (blue circle)
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath();
                            ctx.arc(posAx, roadY - 18, 12, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('甲', posAx, roadY - 15);

                            // Person B (orange circle)
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.arc(posBx, roadY - 18, 12, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('乙', posBx, roadY - 15);

                            // Speed labels
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.textAlign = 'left';
                            ctx.fillText('甲 ' + speedA + ' km/h →', roadLeft, roadY - 40);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.textAlign = 'right';
                            ctx.fillText('← 乙 ' + speedB + ' km/h', roadRight, roadY - 40);

                            // Time display
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('t = ' + t.toFixed(1) + ' h', W / 2, 28);

                            // Info
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('甲走了 ' + Math.min(speedA * t, dist).toFixed(0) + ' km', 40, H - 45);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('乙走了 ' + Math.min(speedB * t, dist).toFixed(0) + ' km', 40, H - 25);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.textAlign = 'right';
                            ctx.fillText('合计 ' + Math.min((speedA + speedB) * t, dist).toFixed(0) + ' / ' + dist + ' km', W - 40, H - 35);

                            if (met) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 15px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('相遇！用时 ' + meetTime.toFixed(1) + ' h', W / 2, 52);
                            }

                            // Equation display
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(speedA + 'x + ' + speedB + 'x = ' + dist + '，解得 x = ' + meetTime.toFixed(2) + ' h', W / 2, H - 8);
                        }

                        function updateMeet() {
                            meetTime = dist / (speedA + speedB);
                        }

                        VizEngine.createSlider(controls, '甲速(km/h)', 20, 100, speedA, 10, function(v) {
                            speedA = v; updateMeet(); t = 0; draw();
                        });
                        VizEngine.createSlider(controls, '乙速(km/h)', 20, 100, speedB, 10, function(v) {
                            speedB = v; updateMeet(); t = 0; draw();
                        });
                        VizEngine.createSlider(controls, '距离(km)', 100, 500, dist, 10, function(v) {
                            dist = v; updateMeet(); t = 0; draw();
                        });

                        VizEngine.createButton(controls, '播放', function() {
                            if (playing) return;
                            playing = true;
                            t = 0;
                            viz.animate(function() {
                                t += 0.015;
                                if (t > meetTime + 0.5) {
                                    t = meetTime;
                                    playing = false;
                                    viz.stopAnimation();
                                }
                                draw();
                            });
                        });

                        VizEngine.createButton(controls, '重置', function() {
                            playing = false;
                            viz.stopAnimation();
                            t = 0;
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '一件商品打八折后售价为 120 元，原价是多少元？',
                    hint: '设原价为 \\(x\\) 元，八折即 \\(0.8x = 120\\)。',
                    solution: '设原价 \\(x\\) 元，\\(0.8x = 120\\)，\\(x = 150\\)。原价为 150 元。'
                },
                {
                    question: '某数的 3 倍减去 7 等于这个数的 2 倍加上 5。求这个数。',
                    hint: '设这个数为 \\(x\\)，列方程 \\(3x - 7 = 2x + 5\\)。',
                    solution: '\\(3x - 7 = 2x + 5\\)，移项：\\(3x - 2x = 5 + 7\\)，\\(x = 12\\)。验证：\\(3(12) - 7 = 29\\)，\\(2(12) + 5 = 29\\) ✓'
                },
                {
                    question: '甲乙两人同时从 A 地出发同向而行，甲速 5 km/h，乙速 3 km/h。几小时后甲比乙多走 10 km？',
                    hint: '等量关系：甲的路程 - 乙的路程 = 10。',
                    solution: '设 \\(x\\) 小时后，\\(5x - 3x = 10\\)，\\(2x = 10\\)，\\(x = 5\\)。5 小时后甲比乙多走 10 km。'
                },
                {
                    question: '一项工程，甲单独做 12 天完成，乙单独做 18 天完成。甲先做了 3 天，剩下的由甲乙合作完成。还需合作几天？',
                    hint: '甲 3 天完成 \\(\\dfrac{3}{12} = \\dfrac{1}{4}\\)，剩余 \\(\\dfrac{3}{4}\\)。合作每天完成 \\(\\dfrac{1}{12} + \\dfrac{1}{18}\\)。',
                    solution: '甲 3 天完成 \\(\\frac{1}{4}\\)，剩余 \\(\\frac{3}{4}\\)。合作每天完成 \\(\\frac{1}{12} + \\frac{1}{18} = \\frac{5}{36}\\)。设合作 \\(x\\) 天：\\(\\frac{5x}{36} = \\frac{3}{4}\\)，\\(5x = 27\\)，\\(x = 5.4\\) 天。'
                },
                {
                    question: '小明从家到学校，去时步行速度为 4 km/h，回来时骑车速度为 12 km/h，往返共用 40 分钟。家到学校的距离是多少 km？',
                    hint: '设距离为 \\(x\\) km，则去时 \\(\\frac{x}{4}\\) 小时，回来 \\(\\frac{x}{12}\\) 小时，和为 \\(\\frac{40}{60} = \\frac{2}{3}\\) 小时。',
                    solution: '设距离 \\(x\\) km。\\(\\dfrac{x}{4} + \\dfrac{x}{12} = \\dfrac{2}{3}\\)。两边乘 12：\\(3x + x = 8\\)，\\(4x = 8\\)，\\(x = 2\\)。家到学校 2 km。'
                }
            ]
        }
    ]
});
