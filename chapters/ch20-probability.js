// === Chapter 20: 概率 (Probability) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch20',
    number: 20,
    title: '概率',
    subtitle: '随机世界的规律',
    sections: [
        // ============================================================
        // Section 1: 随机事件与古典概型
        // ============================================================
        {
            id: 'sec-random-events',
            title: '随机事件与古典概型',
            content: `
<h2>随机事件与古典概型</h2>

<p>在日常生活中，有些事情的结果我们可以事先确定，而有些事情的结果则无法预知。例如，"太阳从东方升起"是可以确定会发生的事情；"掷一枚硬币，正面朝上"则无法事先确定。为了用数学语言描述这些现象，我们引入<strong>事件</strong>的概念。</p>

<div class="env-block definition"><div class="env-title">定义 20.1 — 确定事件与随机事件</div><div class="env-body">
<p><strong>确定事件</strong>：在一定条件下，结果可以事先确定的事件。</p>
<ul>
<li><strong>必然事件</strong>：一定会发生的事件。例如：掷骰子，点数小于 7。</li>
<li><strong>不可能事件</strong>：一定不会发生的事件。例如：掷骰子，点数等于 8。</li>
</ul>
<p><strong>随机事件</strong>：在一定条件下，可能发生也可能不发生的事件。例如：掷骰子，点数为 3。</p>
</div></div>

<p>随机事件虽然单次结果不可预知，但大量重复实验中却呈现出明显的规律性。概率论正是研究这种"随机中的规律"的数学分支。为了计算随机事件发生的可能性大小，我们首先学习最基本的概率模型。</p>

<div class="env-block definition"><div class="env-title">定义 20.2 — 古典概型</div><div class="env-body">
<p>如果一个随机实验满足以下两个条件：</p>
<ol>
<li><strong>有限性</strong>：所有可能的结果只有有限个；</li>
<li><strong>等可能性</strong>：每个结果出现的可能性相等。</li>
</ol>
<p>这样的概率模型叫做<strong>古典概型</strong>（又称等可能概型）。</p>
<p>设实验的所有等可能结果共有 \\(n\\) 个，事件 \\(A\\) 包含其中 \\(m\\) 个结果，则事件 \\(A\\) 的概率为：</p>
\\[P(A) = \\frac{m}{n} = \\frac{\\text{事件 A 包含的结果数}}{\\text{所有等可能结果的总数}}\\]
</div></div>

<div class="env-block example"><div class="env-title">例 20.1 — 掷骰子的概率</div><div class="env-body">
<p>掷一枚均匀的骰子，求以下事件的概率：</p>
<p>(1) 事件 A：点数为偶数。</p>
<p><strong>解</strong>：所有等可能结果为 \\(\\{1,2,3,4,5,6\\}\\)，共 \\(n = 6\\) 个。事件 A = \\(\\{2,4,6\\}\\)，包含 \\(m = 3\\) 个结果。</p>
\\[P(A) = \\frac{3}{6} = \\frac{1}{2}\\]
<p>(2) 事件 B：点数大于 4。</p>
<p><strong>解</strong>：事件 B = \\(\\{5,6\\}\\)，包含 \\(m = 2\\) 个结果。</p>
\\[P(B) = \\frac{2}{6} = \\frac{1}{3}\\]
</div></div>

<div class="env-block theorem"><div class="env-title">性质 20.1 — 概率的基本性质</div><div class="env-body">
<p>对于任意事件 \\(A\\)：</p>
<ol>
<li>\\(0 \\leq P(A) \\leq 1\\)；</li>
<li>必然事件的概率为 1，即 \\(P(\\text{必然事件}) = 1\\)；</li>
<li>不可能事件的概率为 0，即 \\(P(\\text{不可能事件}) = 0\\)。</li>
</ol>
<p>注意：概率为 0 的事件不一定是不可能事件，概率为 1 的事件不一定是必然事件（在更一般的概率模型中会遇到这种情况），但在古典概型中两者是等价的。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉 — 概率是一种"度量"</div><div class="env-body">
<p>概率可以理解为对事件发生可能性大小的一种度量。概率越接近 1，事件越有可能发生；越接近 0，越不可能发生。\\(P = 0.5\\) 意味着"一半一半"，就像掷一枚均匀的硬币。</p>
</div></div>

<p>应用古典概型公式时，关键在于正确识别"所有等可能结果"和"事件包含的结果"。如果各结果不是等可能的，就不能直接使用古典概型公式。</p>

<div class="env-block warning"><div class="env-title">注意</div><div class="env-body">
<p>使用古典概型公式时，必须确认"等可能性"条件。例如，掷两枚硬币时，结果不是"0个正面、1个正面、2个正面"三种等可能结果。正确的等可能结果是：(正,正)、(正,反)、(反,正)、(反,反) 四种。所以 P(恰好1个正面) = 2/4 = 1/2，而不是 1/3。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-dice-simulator"></div>
`,
            visualizations: [
                {
                    id: 'viz-dice-simulator',
                    title: '掷骰子模拟器',
                    description: '点击"掷骰子"按钮进行模拟实验，观察直方图逐渐形成，各点数的频率趋近于 1/6。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var counts = [0, 0, 0, 0, 0, 0];
                        var totalRolls = 0;
                        var currentFace = 0;
                        var rolling = false;

                        VizEngine.createButton(controls, '掷骰子 (1次)', function() {
                            doRoll(1);
                        });
                        VizEngine.createButton(controls, '掷 10 次', function() {
                            doRoll(10);
                        });
                        VizEngine.createButton(controls, '掷 100 次', function() {
                            doRoll(100);
                        });
                        VizEngine.createButton(controls, '掷 1000 次', function() {
                            doRoll(1000);
                        });
                        VizEngine.createButton(controls, '重置', function() {
                            counts = [0, 0, 0, 0, 0, 0];
                            totalRolls = 0;
                            currentFace = 0;
                            draw();
                        });

                        function doRoll(n) {
                            for (var i = 0; i < n; i++) {
                                var face = Math.floor(Math.random() * 6);
                                counts[face]++;
                                totalRolls++;
                                currentFace = face + 1;
                            }
                            draw();
                        }

                        function drawDie(cx, cy, size, face) {
                            ctx.fillStyle = '#ffffff';
                            ctx.strokeStyle = '#4a4a7a';
                            ctx.lineWidth = 2;
                            var half = size / 2;
                            ctx.beginPath();
                            ctx.roundRect(cx - half, cy - half, size, size, 8);
                            ctx.fill();
                            ctx.stroke();

                            ctx.fillStyle = '#1a1a40';
                            var dotR = size * 0.07;
                            var off = size * 0.25;
                            var dots = {
                                1: [[0, 0]],
                                2: [[-off, -off], [off, off]],
                                3: [[-off, -off], [0, 0], [off, off]],
                                4: [[-off, -off], [off, -off], [-off, off], [off, off]],
                                5: [[-off, -off], [off, -off], [0, 0], [-off, off], [off, off]],
                                6: [[-off, -off], [off, -off], [-off, 0], [off, 0], [-off, off], [off, off]]
                            };
                            var ds = dots[face] || [];
                            for (var i = 0; i < ds.length; i++) {
                                ctx.beginPath();
                                ctx.arc(cx + ds[i][0], cy + ds[i][1], dotR, 0, Math.PI * 2);
                                ctx.fill();
                            }
                        }

                        function draw() {
                            viz.clear();
                            var W = viz.width;
                            var H = viz.height;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('掷骰子模拟器', W / 2, 22);

                            // Draw current die
                            if (currentFace > 0) {
                                drawDie(70, 75, 60, currentFace);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('当前: ' + currentFace + ' 点', 70, 118);
                            }

                            // Total rolls
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('总次数: ' + totalRolls, 130, 65);

                            // Histogram area
                            var barAreaLeft = 50;
                            var barAreaRight = W - 30;
                            var barAreaTop = 145;
                            var barAreaBottom = H - 40;
                            var barAreaH = barAreaBottom - barAreaTop;
                            var barW = (barAreaRight - barAreaLeft) / 6 - 10;
                            var maxCount = Math.max.apply(null, counts);
                            if (maxCount === 0) maxCount = 1;

                            // Reference line at 1/6
                            if (totalRolls > 0) {
                                var refY = barAreaBottom - (totalRolls / 6) / maxCount * barAreaH;
                                if (refY >= barAreaTop) {
                                    ctx.strokeStyle = viz.colors.red;
                                    ctx.lineWidth = 1.5;
                                    ctx.setLineDash([6, 4]);
                                    ctx.beginPath();
                                    ctx.moveTo(barAreaLeft, refY);
                                    ctx.lineTo(barAreaRight, refY);
                                    ctx.stroke();
                                    ctx.setLineDash([]);
                                    ctx.fillStyle = viz.colors.red;
                                    ctx.font = '11px -apple-system,sans-serif';
                                    ctx.textAlign = 'right';
                                    ctx.fillText('理论值 1/6', barAreaRight, refY - 5);
                                }
                            }

                            // Draw bars
                            var barColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.pink];
                            for (var i = 0; i < 6; i++) {
                                var bx = barAreaLeft + i * (barW + 10) + 5;
                                var bh = maxCount > 0 ? (counts[i] / maxCount * barAreaH) : 0;
                                var by = barAreaBottom - bh;

                                ctx.fillStyle = barColors[i] + 'aa';
                                ctx.fillRect(bx, by, barW, bh);
                                ctx.strokeStyle = barColors[i];
                                ctx.lineWidth = 1.5;
                                ctx.strokeRect(bx, by, barW, bh);

                                // Face label
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText((i + 1) + ' 点', bx + barW / 2, barAreaBottom + 16);

                                // Count
                                if (counts[i] > 0) {
                                    ctx.fillStyle = barColors[i];
                                    ctx.font = '11px -apple-system,sans-serif';
                                    ctx.fillText(counts[i], bx + barW / 2, by - 15);

                                    // Frequency
                                    var freq = (counts[i] / totalRolls).toFixed(3);
                                    ctx.fillStyle = viz.colors.text;
                                    ctx.font = '10px -apple-system,sans-serif';
                                    ctx.fillText(freq, bx + barW / 2, by - 3);
                                }
                            }

                            // Frequency table header
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('频率 = 次数 / 总次数', 130, 85);
                            if (totalRolls > 0) {
                                var maxDev = 0;
                                for (var j = 0; j < 6; j++) {
                                    var dev = Math.abs(counts[j] / totalRolls - 1/6);
                                    if (dev > maxDev) maxDev = dev;
                                }
                                ctx.fillText('最大偏差: ' + maxDev.toFixed(4), 130, 103);
                            }
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '将一枚均匀硬币抛掷一次，用列举法写出所有等可能结果，并求"正面朝上"的概率。',
                    hint: '硬币有正面和反面两种等可能结果。',
                    solution: '所有等可能结果：\\(\\{\\text{正面}, \\text{反面}\\}\\)，共 \\(n = 2\\) 个。事件"正面朝上"包含 \\(m = 1\\) 个结果。\\(P(\\text{正面朝上}) = \\frac{1}{2}\\)。'
                },
                {
                    question: '一个不透明口袋中有 3 个红球和 2 个白球，它们除颜色外完全相同。从中随机摸出一个球，求摸到红球的概率。',
                    hint: '共有 5 个等可能结果（每个球被摸出的可能性相同）。',
                    solution: '共有 \\(n = 3 + 2 = 5\\) 个等可能结果。事件"摸到红球"包含 \\(m = 3\\) 个结果。\\(P(\\text{红球}) = \\frac{3}{5}\\)。'
                },
                {
                    question: '掷一枚均匀骰子，求点数为 3 的倍数的概率。',
                    hint: '6 以内的 3 的倍数有哪些？',
                    solution: '所有等可能结果：\\(\\{1,2,3,4,5,6\\}\\)，共 6 个。3 的倍数为 \\(\\{3, 6\\}\\)，共 2 个。\\(P = \\frac{2}{6} = \\frac{1}{3}\\)。'
                },
                {
                    question: '判断下列事件各属于哪种类型（必然事件、不可能事件、随机事件）：(1) 水在标准大气压下加热到 100°C 沸腾；(2) 掷骰子得到点数 7；(3) 明天下雨。',
                    hint: '必然事件一定发生，不可能事件一定不发生，随机事件可能发生也可能不发生。',
                    solution: '(1) 必然事件（在标准大气压下水一定在 100°C 沸腾）；(2) 不可能事件（骰子点数最多为 6）；(3) 随机事件（明天可能下雨也可能不下雨）。'
                },
                {
                    question: '从 1 到 10 的整数中随机选取一个，求选到质数的概率。',
                    hint: '先找出 1 到 10 中所有质数。注意 1 不是质数。',
                    solution: '1 到 10 的质数为 \\(\\{2, 3, 5, 7\\}\\)，共 4 个。所有等可能结果共 10 个。\\(P = \\frac{4}{10} = \\frac{2}{5}\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 频率与概率
        // ============================================================
        {
            id: 'sec-frequency-probability',
            title: '频率与概率',
            content: `
<h2>频率与概率</h2>

<p>在上一节中，我们通过古典概型公式 \\(P(A) = \\frac{m}{n}\\) 计算概率，这需要实验满足"等可能性"条件。但实际中很多随机事件并不满足等可能性，例如，"一枚图钉被抛出后针尖朝上"的概率就无法通过古典概型直接算出。这时候该怎么办呢？</p>

<p>答案是通过<strong>大量重复实验</strong>来估计概率。这就引出了频率的概念。</p>

<div class="env-block definition"><div class="env-title">定义 20.3 — 频率</div><div class="env-body">
<p>在 \\(n\\) 次重复实验中，事件 \\(A\\) 发生了 \\(m\\) 次，则</p>
\\[f_n(A) = \\frac{m}{n}\\]
<p>叫做事件 \\(A\\) 在 \\(n\\) 次实验中的<strong>频率</strong>（frequency）。其中 \\(m\\) 叫做事件 \\(A\\) 的<strong>频数</strong>。</p>
</div></div>

<p>频率与概率有什么关系呢？直觉告诉我们，实验次数越多，频率应该越"稳定"。历史上有很多著名的大量抛硬币实验，让我们看看数据。</p>

<div class="env-block example"><div class="env-title">例 20.2 — 历史上的抛硬币实验</div><div class="env-body">
<p>以下是历史上几位数学家抛硬币实验的记录：</p>
<table style="width:100%;border-collapse:collapse;margin:10px 0;">
<tr style="border-bottom:1px solid #30363d;"><th style="text-align:left;padding:4px;">实验者</th><th>抛掷次数 \\(n\\)</th><th>正面次数 \\(m\\)</th><th>频率 \\(m/n\\)</th></tr>
<tr style="border-bottom:1px solid #1a1a40;"><td style="padding:4px;">德·摩根</td><td>2048</td><td>1061</td><td>0.5181</td></tr>
<tr style="border-bottom:1px solid #1a1a40;"><td style="padding:4px;">蒲丰</td><td>4040</td><td>2048</td><td>0.5069</td></tr>
<tr style="border-bottom:1px solid #1a1a40;"><td style="padding:4px;">费勒</td><td>10000</td><td>4979</td><td>0.4979</td></tr>
<tr><td style="padding:4px;">皮尔逊</td><td>24000</td><td>12012</td><td>0.5005</td></tr>
</table>
<p>可以看到，随着实验次数增加，频率越来越接近 0.5。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 20.2 — 频率的稳定性（大数定律的直觉）</div><div class="env-body">
<p>在大量重复实验中，事件 \\(A\\) 的频率 \\(f_n(A)\\) 会随着实验次数 \\(n\\) 的增加而逐渐稳定在某个常数附近。这个常数就是事件 \\(A\\) 的<strong>概率</strong> \\(P(A)\\)。</p>
<p>用数学语言粗略表述：当 \\(n\\) 足够大时，</p>
\\[f_n(A) = \\frac{m}{n} \\approx P(A)\\]
<p>实验次数越多，频率对概率的估计越准确。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉 — 为什么频率趋于概率？</div><div class="env-body">
<p>想象一个巨大的游泳池，池底有一小块红色区域，占总面积的 30%。你闭眼向池中随机扔球：扔一两次，可能完全扔不到红色区域，也可能全部命中。但如果你扔了 10000 次，命中红色区域的比例一定会非常接近 30%。每一次扔球都是独立随机的，但大量重复后，"平均效果"必然显现。这就是大数定律的核心思想。</p>
</div></div>

<p>频率和概率的联系与区别值得仔细体会。概率是一个确定的数，它刻画了事件发生的内在可能性；频率是一个随机的数，每做一批实验得到的频率可能不同。频率是概率的<strong>估计值</strong>，在实验次数足够大时，频率可以作为概率的近似。</p>

<div class="env-block warning"><div class="env-title">注意</div><div class="env-body">
<p>"频率趋于概率"并不意味着频率最终会<strong>等于</strong>概率。即使抛了一百万次硬币，正面朝上的频率也几乎不会恰好等于 0.5。频率只是越来越<strong>接近</strong>概率，波动越来越小。</p>
<p>也不要产生"赌徒谬误"：如果连续抛了 10 次硬币都是正面，下一次反面朝上的概率仍然是 \\(\\frac{1}{2}\\)，而不会"变大"。每次抛掷都是独立的。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-coin-simulator"></div>

<div class="viz-placeholder" data-viz="viz-law-of-large-numbers"></div>
`,
            visualizations: [
                {
                    id: 'viz-coin-simulator',
                    title: '抛硬币模拟器',
                    description: '反复抛掷硬币，观察正面朝上的频率如何随实验次数变化。次数越多，频率越接近 0.5。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var heads = 0;
                        var total = 0;
                        var lastFlip = -1; // 0=tails, 1=heads
                        var history = []; // array of running frequencies

                        VizEngine.createButton(controls, '抛 1 次', function() { doFlip(1); });
                        VizEngine.createButton(controls, '抛 10 次', function() { doFlip(10); });
                        VizEngine.createButton(controls, '抛 100 次', function() { doFlip(100); });
                        VizEngine.createButton(controls, '抛 1000 次', function() { doFlip(1000); });
                        VizEngine.createButton(controls, '重置', function() {
                            heads = 0; total = 0; lastFlip = -1; history = []; draw();
                        });

                        function doFlip(n) {
                            for (var i = 0; i < n; i++) {
                                var flip = Math.random() < 0.5 ? 1 : 0;
                                if (flip === 1) heads++;
                                total++;
                                lastFlip = flip;
                                // Record history at logarithmic intervals for efficiency
                                if (total <= 100 || total % 10 === 0 || i === n - 1) {
                                    history.push({ n: total, freq: heads / total });
                                }
                            }
                            draw();
                        }

                        function drawCoin(cx, cy, r, isHeads) {
                            ctx.beginPath();
                            ctx.arc(cx, cy, r, 0, Math.PI * 2);
                            ctx.fillStyle = isHeads ? '#d4af37' : '#a0a0b0';
                            ctx.fill();
                            ctx.strokeStyle = isHeads ? '#b8960c' : '#70707a';
                            ctx.lineWidth = 2;
                            ctx.stroke();

                            ctx.fillStyle = isHeads ? '#6b4c00' : '#404050';
                            ctx.font = 'bold ' + Math.round(r * 0.7) + 'px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText(isHeads ? '正' : '反', cx, cy);
                        }

                        function draw() {
                            viz.clear();
                            var W = viz.width;
                            var H = viz.height;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('抛硬币模拟器', W / 2, 22);

                            // Draw coin
                            if (lastFlip >= 0) {
                                drawCoin(60, 72, 28, lastFlip === 1);
                            }

                            // Stats
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('总次数: ' + total, 110, 55);
                            ctx.fillText('正面: ' + heads + '  反面: ' + (total - heads), 110, 73);
                            if (total > 0) {
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('频率: ' + (heads / total).toFixed(4), 110, 91);
                            }

                            // Frequency chart
                            var chartLeft = 60;
                            var chartRight = W - 30;
                            var chartTop = 130;
                            var chartBottom = H - 30;
                            var chartW = chartRight - chartLeft;
                            var chartH = chartBottom - chartTop;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(chartLeft, chartTop);
                            ctx.lineTo(chartLeft, chartBottom);
                            ctx.lineTo(chartRight, chartBottom);
                            ctx.stroke();

                            // Y-axis labels (0 to 1)
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            for (var yv = 0; yv <= 1; yv += 0.25) {
                                var yy = chartBottom - yv * chartH;
                                ctx.fillText(yv.toFixed(2), chartLeft - 5, yy + 3);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(chartLeft, yy);
                                ctx.lineTo(chartRight, yy);
                                ctx.stroke();
                            }

                            // Reference line at 0.5
                            var refY = chartBottom - 0.5 * chartH;
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(chartLeft, refY);
                            ctx.lineTo(chartRight, refY);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.red;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('P = 0.5', chartRight - 50, refY - 7);

                            // Plot frequency history
                            if (history.length > 1) {
                                var maxN = history[history.length - 1].n;
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i < history.length; i++) {
                                    var px = chartLeft + (history[i].n / maxN) * chartW;
                                    var py = chartBottom - history[i].freq * chartH;
                                    if (py < chartTop) py = chartTop;
                                    if (py > chartBottom) py = chartBottom;
                                    if (i === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            // X-axis label
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('实验次数 n', (chartLeft + chartRight) / 2, chartBottom + 18);

                            // Y-axis label
                            ctx.save();
                            ctx.translate(15, (chartTop + chartBottom) / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('正面频率', 0, 0);
                            ctx.restore();
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-law-of-large-numbers',
                    title: '大数定律演示',
                    description: '观察多次独立实验中频率随实验次数增加而向概率收敛的过程。不同颜色的线代表不同的实验轨迹，它们最终都汇聚到同一个概率值。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var prob = 0.3;
                        var maxTrials = 500;
                        var numPaths = 5;
                        var paths = [];

                        VizEngine.createSlider(controls, '概率 P', 0.05, 0.95, 0.3, 0.05, function(v) {
                            prob = v;
                        });

                        VizEngine.createButton(controls, '生成实验轨迹', function() {
                            generatePaths();
                            draw();
                        });

                        VizEngine.createButton(controls, '重置', function() {
                            paths = [];
                            draw();
                        });

                        function generatePaths() {
                            paths = [];
                            for (var p = 0; p < numPaths; p++) {
                                var path = [];
                                var successes = 0;
                                for (var i = 1; i <= maxTrials; i++) {
                                    if (Math.random() < prob) successes++;
                                    if (i <= 50 || i % 5 === 0) {
                                        path.push({ n: i, freq: successes / i });
                                    }
                                }
                                paths.push(path);
                            }
                        }

                        function draw() {
                            viz.clear();
                            var W = viz.width;
                            var H = viz.height;

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('大数定律: 频率趋于概率', W / 2, 22);

                            var chartLeft = 60;
                            var chartRight = W - 30;
                            var chartTop = 50;
                            var chartBottom = H - 40;
                            var chartW = chartRight - chartLeft;
                            var chartH = chartBottom - chartTop;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(chartLeft, chartTop);
                            ctx.lineTo(chartLeft, chartBottom);
                            ctx.lineTo(chartRight, chartBottom);
                            ctx.stroke();

                            // Y-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            for (var yv = 0; yv <= 1; yv += 0.2) {
                                var yy = chartBottom - yv * chartH;
                                ctx.fillText(yv.toFixed(1), chartLeft - 5, yy + 3);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(chartLeft, yy);
                                ctx.lineTo(chartRight, yy);
                                ctx.stroke();
                            }

                            // X-axis labels
                            ctx.textAlign = 'center';
                            for (var xv = 0; xv <= maxTrials; xv += 100) {
                                var xx = chartLeft + (xv / maxTrials) * chartW;
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.fillText(xv, xx, chartBottom + 14);
                            }

                            // Reference line at P
                            var refY = chartBottom - prob * chartH;
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([8, 4]);
                            ctx.beginPath();
                            ctx.moveTo(chartLeft, refY);
                            ctx.lineTo(chartRight, refY);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.red;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('P = ' + prob.toFixed(2), chartRight - 65, refY - 8);

                            // Plot paths
                            var pathColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.pink];
                            for (var p = 0; p < paths.length; p++) {
                                var path = paths[p];
                                ctx.strokeStyle = pathColors[p % pathColors.length];
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var i = 0; i < path.length; i++) {
                                    var px = chartLeft + (path[i].n / maxTrials) * chartW;
                                    var py = chartBottom - path[i].freq * chartH;
                                    if (py < chartTop) py = chartTop;
                                    if (py > chartBottom) py = chartBottom;
                                    if (i === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            if (paths.length === 0) {
                                ctx.fillStyle = viz.colors.muted || '#666';
                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('点击"生成实验轨迹"开始模拟', W / 2, (chartTop + chartBottom) / 2);
                            }

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('实验次数 n', (chartLeft + chartRight) / 2, chartBottom + 28);

                            ctx.save();
                            ctx.translate(15, (chartTop + chartBottom) / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('频率', 0, 0);
                            ctx.restore();
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '小明投掷一枚图钉 200 次，针尖朝上出现了 120 次。估计这枚图钉针尖朝上的概率约为多少？',
                    hint: '用频率来估计概率：\\(P \\approx \\frac{m}{n}\\)。',
                    solution: '频率 \\(f_{200} = \\frac{120}{200} = 0.6\\)。由于实验次数较多，可以估计针尖朝上的概率约为 0.6。'
                },
                {
                    question: '某射手练习射击，在 50 次射击中命中 42 次，在 100 次射击中命中 88 次，在 500 次射击中命中 435 次。根据频率的稳定性，估计该射手命中的概率约为多少？',
                    hint: '计算每组实验的频率，观察频率趋于什么值。',
                    solution: '频率分别为：\\(\\frac{42}{50} = 0.84\\)，\\(\\frac{88}{100} = 0.88\\)，\\(\\frac{435}{500} = 0.87\\)。频率稳定在 0.87 附近，估计命中概率约为 0.87。'
                },
                {
                    question: '掷一枚硬币 10 次，结果全是正面。请问第 11 次掷出正面的概率是多少？为什么？',
                    hint: '每次抛掷是否独立？之前的结果是否影响下一次？',
                    solution: '第 11 次掷出正面的概率仍然是 \\(\\frac{1}{2}\\)。因为每次抛掷都是<strong>独立</strong>的，之前的结果不会影响下一次的结果。认为"连续出现正面后反面更可能出现"是<strong>赌徒谬误</strong>。'
                },
                {
                    question: '频率和概率有什么区别和联系？请用自己的话简要说明。',
                    hint: '从"是否确定""是否随实验次数变化"两个角度思考。',
                    solution: '<strong>区别</strong>：概率是一个确定的常数，反映事件发生的内在可能性；频率是一个随机的数，每做一批实验得到的频率可能不同。<strong>联系</strong>：当实验次数 \\(n\\) 足够大时，频率趋于概率，即频率是概率的近似估计。'
                }
            ]
        },

        // ============================================================
        // Section 3: 列表法与树形图
        // ============================================================
        {
            id: 'sec-counting',
            title: '列表法与树形图',
            content: `
<h2>列表法与树形图</h2>

<p>在计算古典概型的概率时，最关键的步骤是<strong>不重不漏</strong>地列出所有等可能结果。对于较简单的问题，我们可以直接列举；但当实验由多个步骤组成时，直接列举容易遗漏。这时候就需要系统化的方法来帮助我们。</p>

<p>常用的两种方法是<strong>列表法</strong>和<strong>树形图</strong>。它们的核心思想是一样的：将复合实验分解为若干步骤，逐步列出所有可能的结果。</p>

<div class="env-block definition"><div class="env-title">定义 20.4 — 列表法</div><div class="env-body">
<p><strong>列表法</strong>：当一个实验由两个步骤组成时，可以用一个二维表格列出所有可能的结果组合。行表示第一步的各种结果，列表示第二步的各种结果，表格中的每一格就是一个等可能结果。</p>
<p>适用场景：实验恰好分两步，每步的结果数量不太多。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 20.3 — 列表法：同时掷两枚骰子</div><div class="env-body">
<p>同时掷两枚骰子，求点数之和为 7 的概率。</p>
<p><strong>解</strong>：用列表法列出所有结果（行是第一枚骰子，列是第二枚骰子）：</p>
<table style="width:100%;border-collapse:collapse;margin:8px 0;font-size:0.9em;">
<tr style="border-bottom:1px solid #30363d;"><th style="padding:3px;"></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr style="border-bottom:1px solid #1a1a40;"><td style="padding:3px;font-weight:bold;">1</td><td>(1,1)</td><td>(1,2)</td><td>(1,3)</td><td>(1,4)</td><td>(1,5)</td><td style="color:#f0883e;">(1,6)</td></tr>
<tr style="border-bottom:1px solid #1a1a40;"><td style="padding:3px;font-weight:bold;">2</td><td>(2,1)</td><td>(2,2)</td><td>(2,3)</td><td>(2,4)</td><td style="color:#f0883e;">(2,5)</td><td>(2,6)</td></tr>
<tr style="border-bottom:1px solid #1a1a40;"><td style="padding:3px;font-weight:bold;">3</td><td>(3,1)</td><td>(3,2)</td><td>(3,3)</td><td style="color:#f0883e;">(3,4)</td><td>(3,5)</td><td>(3,6)</td></tr>
<tr style="border-bottom:1px solid #1a1a40;"><td style="padding:3px;font-weight:bold;">4</td><td>(4,1)</td><td>(4,2)</td><td style="color:#f0883e;">(4,3)</td><td>(4,4)</td><td>(4,5)</td><td>(4,6)</td></tr>
<tr style="border-bottom:1px solid #1a1a40;"><td style="padding:3px;font-weight:bold;">5</td><td>(5,1)</td><td style="color:#f0883e;">(5,2)</td><td>(5,3)</td><td>(5,4)</td><td>(5,5)</td><td>(5,6)</td></tr>
<tr><td style="padding:3px;font-weight:bold;">6</td><td style="color:#f0883e;">(6,1)</td><td>(6,2)</td><td>(6,3)</td><td>(6,4)</td><td>(6,5)</td><td>(6,6)</td></tr>
</table>
<p>共有 \\(6 \\times 6 = 36\\) 个等可能结果。其中点数之和为 7 的有 6 个（橙色标出）：(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)。</p>
\\[P(\\text{和为 7}) = \\frac{6}{36} = \\frac{1}{6}\\]
</div></div>

<div class="env-block definition"><div class="env-title">定义 20.5 — 树形图</div><div class="env-body">
<p><strong>树形图</strong>（tree diagram）：将实验的每一步画成树的一层分支，从根节点出发，每一个分支代表该步骤的一种结果。沿着从根到叶的每一条路径，就得到一个完整的实验结果。</p>
<p>适用场景：实验分两步或更多步，特别是三步以上的复合实验（列表法难以处理三步以上的情况）。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 20.4 — 树形图：三枚硬币</div><div class="env-body">
<p>同时抛掷三枚硬币，求恰好有两枚正面朝上的概率。</p>
<p><strong>解</strong>：用树形图，每层分"正"和"反"两个分支：</p>
<p>所有等可能结果共 \\(2^3 = 8\\) 个：(正正正), (正正反), (正反正), (正反反), (反正正), (反正反), (反反正), (反反反)。</p>
<p>其中恰好两枚正面的有：(正正反), (正反正), (反正正)，共 3 个。</p>
\\[P(\\text{恰好两正}) = \\frac{3}{8}\\]
</div></div>

<div class="env-block example"><div class="env-title">例 20.5 — 树形图：摸球问题</div><div class="env-body">
<p>口袋中有 1 个红球和 2 个白球（标记为白\\(_1\\)、白\\(_2\\)），先后摸出两个球（不放回），求两球颜色不同的概率。</p>
<p><strong>解</strong>：第一次有 3 种选择，第二次有 2 种选择，共 \\(3 \\times 2 = 6\\) 种等可能结果。</p>
<p>用树形图：</p>
<p>红 → 白\\(_1\\)、白\\(_2\\)（2 种）；白\\(_1\\) → 红、白\\(_2\\)（2 种）；白\\(_2\\) → 红、白\\(_1\\)（2 种）</p>
<p>共 6 种结果。两球颜色不同的有：(红,白\\(_1\\)), (红,白\\(_2\\)), (白\\(_1\\),红), (白\\(_2\\),红)，共 4 种。</p>
\\[P(\\text{颜色不同}) = \\frac{4}{6} = \\frac{2}{3}\\]
</div></div>

<div class="env-block intuition"><div class="env-title">直觉 — 列表法 vs 树形图</div><div class="env-body">
<p>列表法和树形图本质上是同一件事：系统地枚举所有可能。列表法像一张"乘法表"，适合两步实验；树形图像一棵分叉的树，可以处理任意多步实验。当步骤数大于 2 时，优先使用树形图。</p>
<p>无论用哪种方法，关键原则是<strong>不重不漏</strong>：每个结果恰好出现一次。</p>
</div></div>

<div class="env-block warning"><div class="env-title">注意</div><div class="env-body">
<p><strong>"放回"与"不放回"</strong>是影响结果总数的关键条件。</p>
<p>以摸球为例：如果放回，第一次和第二次的选择互不影响，每次都有 3 种选择，共 \\(3 \\times 3 = 9\\) 种结果。如果不放回，第二次只剩 2 种选择，共 \\(3 \\times 2 = 6\\) 种结果。审题时一定要注意这一区别。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-two-dice-table"></div>

<div class="viz-placeholder" data-viz="viz-tree-diagram"></div>
`,
            visualizations: [
                {
                    id: 'viz-two-dice-table',
                    title: '掷两枚骰子 — 列表法可视化',
                    description: '选择目标和值，查看列表中满足条件的结果被高亮，概率自动计算。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var targetSum = 7;

                        VizEngine.createSlider(controls, '目标和', 2, 12, 7, 1, function(v) {
                            targetSum = Math.round(v);
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var W = viz.width;
                            var H = viz.height;

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('掷两枚骰子: 点数之和 = ' + targetSum, W / 2, 25);

                            // Table layout
                            var tableLeft = 80;
                            var tableTop = 55;
                            var cellW = Math.min(65, (W - tableLeft - 30) / 7);
                            var cellH = Math.min(45, (H - tableTop - 80) / 7);
                            var hitCount = 0;

                            // Header row
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('骰子2→', tableLeft + cellW / 2, tableTop + cellH / 2);

                            for (var c = 1; c <= 6; c++) {
                                var cx = tableLeft + c * cellW + cellW / 2;
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText(c, cx, tableTop + cellH / 2);
                            }

                            // Header column label
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.save();
                            ctx.translate(tableLeft - 10, tableTop + 3.5 * cellH + cellH / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('骰子1', 0, 0);
                            ctx.restore();

                            for (var r = 1; r <= 6; r++) {
                                var ry = tableTop + r * cellH;

                                // Row header
                                ctx.fillStyle = viz.colors.teal;
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(r, tableLeft + cellW / 2, ry + cellH / 2);

                                for (var c2 = 1; c2 <= 6; c2++) {
                                    var cx2 = tableLeft + c2 * cellW;
                                    var isHit = (r + c2) === targetSum;
                                    if (isHit) hitCount++;

                                    // Cell background
                                    if (isHit) {
                                        ctx.fillStyle = viz.colors.orange + '44';
                                        ctx.fillRect(cx2 + 1, ry + 1, cellW - 2, cellH - 2);
                                    }

                                    // Cell border
                                    ctx.strokeStyle = viz.colors.grid;
                                    ctx.lineWidth = 0.5;
                                    ctx.strokeRect(cx2, ry, cellW, cellH);

                                    // Cell text
                                    ctx.fillStyle = isHit ? viz.colors.orange : viz.colors.text;
                                    ctx.font = (isHit ? 'bold ' : '') + '11px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.fillText('(' + r + ',' + c2 + ')', cx2 + cellW / 2, ry + cellH / 2);
                                }
                            }

                            // Result
                            var resultY = tableTop + 7 * cellH + 25;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('满足条件的结果: ' + hitCount + ' 个    总结果: 36 个', W / 2, resultY);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            var probStr = hitCount + '/36';
                            // Simplify fraction
                            var g = gcd(hitCount, 36);
                            if (g > 1 && hitCount > 0) {
                                probStr += ' = ' + (hitCount / g) + '/' + (36 / g);
                            }
                            ctx.fillText('P(和为' + targetSum + ') = ' + probStr, W / 2, resultY + 24);
                        }

                        function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-tree-diagram',
                    title: '树形图 — 抛硬币',
                    description: '观察抛 1~3 枚硬币的树形图。改变硬币数量，看结果如何分支。满足条件的路径被高亮。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var numCoins = 3;
                        var targetHeads = 2;

                        VizEngine.createSlider(controls, '硬币数量', 1, 3, 3, 1, function(v) {
                            numCoins = Math.round(v);
                            if (targetHeads > numCoins) targetHeads = numCoins;
                            draw();
                        });
                        VizEngine.createSlider(controls, '目标正面数', 0, 3, 2, 1, function(v) {
                            targetHeads = Math.round(v);
                            if (targetHeads > numCoins) targetHeads = numCoins;
                            draw();
                        });

                        function getAllOutcomes(n) {
                            if (n === 0) return [[]];
                            var sub = getAllOutcomes(n - 1);
                            var result = [];
                            for (var i = 0; i < sub.length; i++) {
                                result.push(['正'].concat(sub[i]));
                                result.push(['反'].concat(sub[i]));
                            }
                            return result;
                        }

                        function countHeads(outcome) {
                            var c = 0;
                            for (var i = 0; i < outcome.length; i++) {
                                if (outcome[i] === '正') c++;
                            }
                            return c;
                        }

                        function draw() {
                            viz.clear();
                            var W = viz.width;
                            var H = viz.height;

                            var tgt = Math.min(targetHeads, numCoins);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('抛 ' + numCoins + ' 枚硬币的树形图', W / 2, 22);

                            var outcomes = getAllOutcomes(numCoins);
                            var totalOutcomes = outcomes.length;
                            var hitCount = 0;
                            for (var i = 0; i < outcomes.length; i++) {
                                if (countHeads(outcomes[i]) === tgt) hitCount++;
                            }

                            // Draw tree
                            var levels = numCoins + 1; // root + n levels
                            var levelWidth = (W - 80) / levels;
                            var startX = 40;
                            var treeTop = 50;
                            var treeBottom = H - 55;
                            var treeH = treeBottom - treeTop;

                            // BFS-style: at level k, there are 2^k nodes
                            // Draw from root to leaves
                            function drawNode(level, index, x, yTop, yBot) {
                                var cy = (yTop + yBot) / 2;

                                if (level === numCoins) {
                                    // Leaf node: show outcome
                                    var outcome = outcomes[index];
                                    var isHit = countHeads(outcome) === tgt;
                                    var label = '(' + outcome.join(',') + ')';

                                    ctx.fillStyle = isHit ? viz.colors.orange : viz.colors.text;
                                    ctx.font = (isHit ? 'bold ' : '') + '11px -apple-system,sans-serif';
                                    ctx.textAlign = 'left';
                                    ctx.fillText(label, x + 5, cy);
                                    return;
                                }

                                // Internal node: draw two branches
                                var nextX = x + levelWidth;
                                var midY = (yTop + yBot) / 2;
                                var topChild = { yTop: yTop, yBot: midY };
                                var botChild = { yTop: midY, yBot: yBot };

                                var topCy = (topChild.yTop + topChild.yBot) / 2;
                                var botCy = (botChild.yTop + botChild.yBot) / 2;

                                // Lines
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(x, cy);
                                ctx.lineTo(nextX, topCy);
                                ctx.stroke();

                                ctx.beginPath();
                                ctx.moveTo(x, cy);
                                ctx.lineTo(nextX, botCy);
                                ctx.stroke();

                                // Branch labels
                                var midTopX = (x + nextX) / 2;
                                var midTopY = (cy + topCy) / 2;
                                var midBotY = (cy + botCy) / 2;

                                ctx.fillStyle = viz.colors.green;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('正', midTopX, midTopY - 6);

                                ctx.fillStyle = viz.colors.blue;
                                ctx.fillText('反', midTopX, midBotY + 12);

                                // Node dot
                                ctx.fillStyle = viz.colors.white;
                                ctx.beginPath();
                                ctx.arc(x, cy, 3, 0, Math.PI * 2);
                                ctx.fill();

                                // Recurse
                                drawNode(level + 1, index * 2, nextX, topChild.yTop, topChild.yBot);
                                drawNode(level + 1, index * 2 + 1, nextX, botChild.yTop, botChild.yBot);
                            }

                            drawNode(0, 0, startX, treeTop, treeBottom);

                            // Result
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('总结果: ' + totalOutcomes + ' 个    恰好 ' + tgt + ' 个正面: ' + hitCount + ' 个', W / 2, H - 30);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.fillText('P(恰好 ' + tgt + ' 正) = ' + hitCount + '/' + totalOutcomes, W / 2, H - 10);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '同时掷两枚骰子，用列表法求点数之和为 5 的概率。',
                    hint: '列出 \\(6 \\times 6 = 36\\) 个结果，找出和为 5 的有哪些。',
                    solution: '和为 5 的结果有：(1,4), (2,3), (3,2), (4,1)，共 4 个。\\(P(\\text{和为5}) = \\frac{4}{36} = \\frac{1}{9}\\)。'
                },
                {
                    question: '口袋中有编号为 1, 2, 3 的三个球，有放回地先后摸两次，每次摸一个球。用列表法求两次摸到同一编号球的概率。',
                    hint: '有放回，所以每次都有 3 种选择，共 \\(3 \\times 3 = 9\\) 种结果。',
                    solution: '共 9 种等可能结果。两次同号的为：(1,1), (2,2), (3,3)，共 3 种。\\(P = \\frac{3}{9} = \\frac{1}{3}\\)。'
                },
                {
                    question: '甲、乙、丙三人站成一排拍照，用树形图列出所有排列，并求甲站在中间的概率。',
                    hint: '第一个位置有 3 种选择，第二个位置有 2 种选择，第三个位置有 1 种选择。',
                    solution: '所有排列共 \\(3 \\times 2 \\times 1 = 6\\) 种：(甲乙丙), (甲丙乙), (乙甲丙), (乙丙甲), (丙甲乙), (丙乙甲)。甲在中间的有：(乙甲丙), (丙甲乙)，共 2 种。\\(P = \\frac{2}{6} = \\frac{1}{3}\\)。'
                },
                {
                    question: '小红从家到学校有 2 条路可走，从学校到图书馆有 3 条路可走。小红从家经学校到图书馆，共有多少种不同的走法？如果她随机选择路线，经过某条特定路线（第 1 条去学校，第 2 条去图书馆）的概率是多少？',
                    hint: '用乘法原理：总路线数 = 第一段路线数 \\(\\times\\) 第二段路线数。',
                    solution: '共有 \\(2 \\times 3 = 6\\) 种走法。经过特定路线的概率为 \\(P = \\frac{1}{6}\\)。'
                },
                {
                    question: '同时掷两枚骰子，求点数之和大于 10 的概率。',
                    hint: '和大于 10 意味着和为 11 或 12。分别找出这些组合。',
                    solution: '和为 11 的有：(5,6), (6,5)，共 2 个。和为 12 的有：(6,6)，共 1 个。总共 3 个。\\(P = \\frac{3}{36} = \\frac{1}{12}\\)。'
                },
                {
                    question: '抛三枚硬币，求至少一枚正面朝上的概率。',
                    hint: '"至少一枚正面"的反面是"全部反面"。用对立事件的方法更简单。',
                    solution: '总共 \\(2^3 = 8\\) 种结果。全部反面（反反反）只有 1 种。所以至少一枚正面 = \\(1 - P(\\text{全反}) = 1 - \\frac{1}{8} = \\frac{7}{8}\\)。'
                },
                {
                    question: '甲、乙、丙、丁四人随机排成一排，求甲乙相邻的概率。',
                    hint: '可以把甲乙看作一个整体，先求甲乙相邻的排列数，再除以总排列数。',
                    solution: '总排列数 = \\(4! = 24\\)。把甲乙看作一个整体，与丙、丁共 3 个元素的排列数 = \\(3! = 6\\)，但甲乙内部可以交换，所以甲乙相邻的排列数 = \\(6 \\times 2 = 12\\)。\\(P = \\frac{12}{24} = \\frac{1}{2}\\)。'
                }
            ]
        }
    ]
});
