// === Chapter 19: 统计 (Statistics) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch19',
    number: 19,
    title: '统计',
    subtitle: '数据的收集与分析',
    sections: [
        // ============================================================
        // Section 1: 平均数、中位数与众数
        // ============================================================
        {
            id: 'sec-central-tendency',
            title: '平均数、中位数与众数',
            content: `
<h2>平均数、中位数与众数</h2>

<p>在日常生活中，我们经常需要用一个"代表值"来概括一组数据的总体水平。例如，考试的"平均分"反映全班的成绩水平，运动员选拔中的"中位数"代表中等水平。这类代表值统称为<strong>集中趋势</strong>的度量。</p>

<p>三种最常用的集中趋势指标分别是<strong>平均数</strong>、<strong>中位数</strong>和<strong>众数</strong>。它们从不同角度刻画数据的"中心位置"，各有优缺点，适用于不同场景。</p>

<div class="env-block definition"><div class="env-title">定义 19.1 算术平均数</div><div class="env-body">
<p>设有 \\(n\\) 个数据 \\(x_1, x_2, \\ldots, x_n\\)，它们的<strong>算术平均数</strong>（简称平均数）为：</p>
\\[\\bar{x} = \\frac{x_1 + x_2 + \\cdots + x_n}{n} = \\frac{1}{n}\\sum_{i=1}^{n} x_i\\]
<p>平均数利用了所有数据的信息，是最常用的集中趋势指标。</p>
</div></div>

<div class="env-block definition"><div class="env-title">定义 19.2 加权平均数</div><div class="env-body">
<p>若数据 \\(x_1, x_2, \\ldots, x_k\\) 分别出现 \\(f_1, f_2, \\ldots, f_k\\) 次（即权重），则<strong>加权平均数</strong>为：</p>
\\[\\bar{x} = \\frac{x_1 f_1 + x_2 f_2 + \\cdots + x_k f_k}{f_1 + f_2 + \\cdots + f_k}\\]
<p>权重越大的数据对平均数的影响越大。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 1 计算平均数</div><div class="env-body">
<p>某班 5 名同学的数学成绩分别为 78, 85, 92, 88, 77 分。求平均分。</p>
<p><strong>解</strong>：\\(\\bar{x} = \\frac{78 + 85 + 92 + 88 + 77}{5} = \\frac{420}{5} = 84\\) 分。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 2 加权平均数的应用</div><div class="env-body">
<p>某公司招聘考核分为笔试、面试和实操三项，权重比为 3:2:5。小李的三项成绩分别为 80、75、90 分，求加权平均分。</p>
<p><strong>解</strong>：\\(\\bar{x} = \\frac{80 \\times 3 + 75 \\times 2 + 90 \\times 5}{3 + 2 + 5} = \\frac{240 + 150 + 450}{10} = \\frac{840}{10} = 84\\) 分。</p>
</div></div>

<h3>中位数</h3>

<div class="env-block definition"><div class="env-title">定义 19.3 中位数</div><div class="env-body">
<p>将一组数据<strong>从小到大</strong>排列后：</p>
<ul>
<li>若数据个数 \\(n\\) 为<strong>奇数</strong>，中位数是第 \\(\\frac{n+1}{2}\\) 个数据</li>
<li>若数据个数 \\(n\\) 为<strong>偶数</strong>，中位数是第 \\(\\frac{n}{2}\\) 和第 \\(\\frac{n}{2}+1\\) 个数据的平均值</li>
</ul>
<p>中位数不受极端值的影响，能更好地反映数据的"中间水平"。</p>
</div></div>

<h3>众数</h3>

<div class="env-block definition"><div class="env-title">定义 19.4 众数</div><div class="env-body">
<p>一组数据中<strong>出现次数最多</strong>的数据叫做<strong>众数</strong>。</p>
<ul>
<li>一组数据可能有一个众数，也可能有多个众数</li>
<li>若每个数据出现的次数都相同，则认为没有众数</li>
</ul>
</div></div>

<div class="env-block example"><div class="env-title">例 3 三种集中趋势的比较</div><div class="env-body">
<p>某鞋店一天售出运动鞋的尺码如下（单位：码）：</p>
<p>38, 39, 40, 40, 40, 41, 41, 42, 42, 45</p>
<p><strong>平均数</strong>：\\(\\bar{x} = \\frac{38+39+40 \\times 3+41 \\times 2+42 \\times 2+45}{10} = \\frac{408}{10} = 40.8\\)</p>
<p><strong>中位数</strong>：10 个数据，中位数为第 5 和第 6 个的平均值 \\(= \\frac{40+41}{2} = 40.5\\)</p>
<p><strong>众数</strong>：40 出现 3 次，最多，所以众数是 40。</p>
<p>鞋店进货时，<strong>众数</strong>最有参考价值，因为它表示最畅销的尺码。</p>
</div></div>

<div class="env-block warning"><div class="env-title">注意：平均数对极端值敏感</div><div class="env-body">
<p>若上例中尺码 45 改为 55，平均数变为 \\(\\frac{418}{10} = 41.8\\)，偏高了整整 1 码；但中位数和众数不变。这说明平均数容易受极端值（异常值）的拉动，而中位数和众数更"稳健"。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-central-tendency"></div>

<div class="env-block intuition"><div class="env-title">直觉：三种指标各有所长</div><div class="env-body">
<p><strong>平均数</strong>：利用全部数据，最"公平"，但容易被极端值拉偏。适合数据分布均匀、无异常值的场景。</p>
<p><strong>中位数</strong>：只关心中间位置，不受极端值影响。适合收入、房价等"偏态"数据。</p>
<p><strong>众数</strong>：只关心出现最多的值。适合选择"最受欢迎"的尺寸、型号等。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-central-tendency',
                    title: '平均数、中位数、众数 — 交互实验',
                    description: '点击画布添加数据点，或拖动已有的点改变其值。观察三种集中趋势指标如何随数据变化。点击"重置"清空所有数据。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 40, originY: 0 });
                        var ctx = viz.ctx;
                        var data = [3, 5, 5, 6, 7, 7, 7, 8, 9, 12];

                        VizEngine.createButton(controls, '重置', function() {
                            data = [3, 5, 5, 6, 7, 7, 7, 8, 9, 12];
                            draw();
                        });
                        VizEngine.createButton(controls, '添加极端值', function() {
                            data.push(30);
                            draw();
                        });
                        VizEngine.createButton(controls, '移除最后一个', function() {
                            if (data.length > 1) data.pop();
                            draw();
                        });

                        function computeStats(arr) {
                            if (arr.length === 0) return { mean: 0, median: 0, mode: 0 };
                            var sorted = arr.slice().sort(function(a, b) { return a - b; });
                            var sum = 0;
                            for (var i = 0; i < sorted.length; i++) sum += sorted[i];
                            var mean = sum / sorted.length;
                            var median;
                            var n = sorted.length;
                            if (n % 2 === 1) median = sorted[Math.floor(n / 2)];
                            else median = (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
                            var freq = {};
                            var maxFreq = 0;
                            var mode = sorted[0];
                            for (var j = 0; j < sorted.length; j++) {
                                var v = sorted[j];
                                freq[v] = (freq[v] || 0) + 1;
                                if (freq[v] > maxFreq) { maxFreq = freq[v]; mode = v; }
                            }
                            return { mean: mean, median: median, mode: mode, sorted: sorted, freq: freq, maxFreq: maxFreq };
                        }

                        function draw() {
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, 0, viz.width, viz.height);

                            if (data.length === 0) {
                                viz.screenText('点击"重置"添加数据', viz.width / 2, viz.height / 2, viz.colors.muted, 14);
                                return;
                            }

                            var stats = computeStats(data);
                            var sorted = stats.sorted;
                            var minVal = sorted[0] - 2;
                            var maxVal = sorted[sorted.length - 1] + 2;
                            var range = maxVal - minVal;
                            if (range < 5) { range = 5; minVal = sorted[0] - 2.5; maxVal = sorted[sorted.length - 1] + 2.5; }

                            var padL = 50, padR = 30, padT = 30, padB = 80;
                            var plotW = viz.width - padL - padR;
                            var plotH = viz.height - padT - padB;

                            function valToX(v) { return padL + (v - minVal) / range * plotW; }
                            var dotY = padT + plotH * 0.35;

                            // Number line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(padL, dotY + 30);
                            ctx.lineTo(padL + plotW, dotY + 30);
                            ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            var step = Math.max(1, Math.ceil(range / 15));
                            for (var t = Math.ceil(minVal); t <= Math.floor(maxVal); t += step) {
                                var tx = valToX(t);
                                ctx.beginPath();
                                ctx.moveTo(tx, dotY + 27);
                                ctx.lineTo(tx, dotY + 33);
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.stroke();
                                ctx.fillText(t, tx, dotY + 35);
                            }

                            // Count frequency at each position for stacking
                            var posCount = {};
                            for (var i = 0; i < sorted.length; i++) {
                                var v = sorted[i];
                                posCount[v] = (posCount[v] || 0) + 1;
                                var px = valToX(v);
                                var py = dotY + 20 - posCount[v] * 18;
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath();
                                ctx.arc(px, py, 7, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Draw indicators
                            var indicatorY = dotY + 55;
                            var indicators = [
                                { val: stats.mean, label: '平均数', color: viz.colors.orange },
                                { val: stats.median, label: '中位数', color: viz.colors.teal },
                                { val: stats.mode, label: '众数', color: viz.colors.green }
                            ];

                            for (var k = 0; k < indicators.length; k++) {
                                var ind = indicators[k];
                                var ix = valToX(ind.val);
                                // Vertical line
                                ctx.strokeStyle = ind.color;
                                ctx.lineWidth = 2;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath();
                                ctx.moveTo(ix, dotY + 30);
                                ctx.lineTo(ix, indicatorY + k * 20 - 5);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                // Triangle marker
                                ctx.fillStyle = ind.color;
                                ctx.beginPath();
                                ctx.moveTo(ix, dotY + 30);
                                ctx.lineTo(ix - 5, dotY + 38);
                                ctx.lineTo(ix + 5, dotY + 38);
                                ctx.closePath();
                                ctx.fill();
                                // Label
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(ind.label + ' = ' + ind.val.toFixed(1), ix + 8, indicatorY + k * 20);
                            }

                            // Data summary at top
                            viz.screenText('数据: [' + sorted.join(', ') + ']   n = ' + sorted.length, viz.width / 2, 15, viz.colors.white, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '数据 12, 15, 18, 18, 20, 22, 25 的平均数、中位数和众数分别是多少？',
                    hint: '平均数：所有数据之和除以个数；中位数：排序后中间位置的值；众数：出现次数最多的值。',
                    solution: '平均数 \\(= \\frac{12+15+18+18+20+22+25}{7} = \\frac{130}{7} \\approx 18.6\\)。中位数：7 个数据，第 4 个为 18。众数：18 出现 2 次最多，众数为 18。'
                },
                {
                    question: '某公司 5 名员工月薪分别为（万元）：0.3, 0.4, 0.4, 0.5, 8.0。用平均数、中位数哪个更能反映多数员工的收入水平？',
                    hint: '注意极端值 8.0 对平均数的影响。',
                    solution: '平均数 \\(= \\frac{0.3+0.4+0.4+0.5+8.0}{5} = \\frac{9.6}{5} = 1.92\\) 万元，远高于大多数员工的实际收入。中位数 \\(= 0.4\\) 万元，更能反映多数人的水平。因此<strong>中位数</strong>更合适。'
                },
                {
                    question: '在一次数学竞赛中，某组 8 名同学的成绩（分）为 65, 70, 72, 72, 78, 80, 85, 90。求平均数、中位数和众数。',
                    hint: '8 个数据，中位数取第 4 和第 5 个数据的平均值。',
                    solution: '平均数 \\(= \\frac{65+70+72+72+78+80+85+90}{8} = \\frac{612}{8} = 76.5\\)。中位数 \\(= \\frac{72+78}{2} = 75\\)。众数 \\(= 72\\)（出现 2 次）。'
                },
                {
                    question: '小明语文、数学、英语成绩分别为 85、92、78 分，三科权重比为 3:4:3。求小明的加权平均分。',
                    hint: '加权平均数公式：\\(\\bar{x} = \\frac{\\sum x_i w_i}{\\sum w_i}\\)。',
                    solution: '\\(\\bar{x} = \\frac{85 \\times 3 + 92 \\times 4 + 78 \\times 3}{3+4+3} = \\frac{255+368+234}{10} = \\frac{857}{10} = 85.7\\) 分。'
                },
                {
                    question: '一组数据的平均数为 10，若每个数据都加 5，新数据的平均数是多少？若每个数据都乘以 2 呢？',
                    hint: '设原数据为 \\(x_1, \\ldots, x_n\\)，新数据为 \\(x_i + 5\\) 或 \\(2x_i\\)。',
                    solution: '每个数据加 5：\\(\\overline{x+5} = \\bar{x} + 5 = 15\\)。每个数据乘以 2：\\(\\overline{2x} = 2\\bar{x} = 20\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 频率分布直方图
        // ============================================================
        {
            id: 'sec-frequency',
            title: '频率分布直方图',
            content: `
<h2>频率分布直方图</h2>

<p>当数据量较大时，逐个查看数据很难发现规律。我们需要一种方法来"看清数据的全貌"，了解数据在各个范围内的分布情况。<strong>频率分布直方图</strong>就是这样一种强有力的工具。</p>

<p>绘制频率分布直方图的基本步骤如下：</p>

<div class="env-block definition"><div class="env-title">方法 19.1 频率分布直方图的绘制步骤</div><div class="env-body">
<ol>
<li><strong>收集数据</strong>，确定数据的最大值和最小值，计算极差 \\(R = x_{\\max} - x_{\\min}\\)</li>
<li><strong>确定组距和组数</strong>：组距 \\(d\\) 的选取使得组数 \\(= \\frac{R}{d}\\) 在 5 到 12 之间为宜</li>
<li><strong>分组</strong>：按"左闭右开"的原则将数据分成若干组，如 \\([a, a+d)\\)</li>
<li><strong>统计频数</strong>：数出落在每个组内的数据个数（频数）</li>
<li><strong>计算频率</strong>：频率 \\(= \\frac{\\text{频数}}{\\text{总数据个数}}\\)</li>
<li><strong>画直方图</strong>：横轴表示数据分组，纵轴表示 \\(\\frac{\\text{频率}}{\\text{组距}}\\)，每个矩形的面积等于对应的频率</li>
</ol>
</div></div>

<div class="env-block definition"><div class="env-title">定义 19.5 频数与频率</div><div class="env-body">
<p>设共有 \\(n\\) 个数据：</p>
<ul>
<li><strong>频数</strong>：落在某一区间内的数据个数 \\(m\\)</li>
<li><strong>频率</strong>：\\(\\frac{m}{n}\\)，即该区间内的数据个数占总数据个数的比值</li>
</ul>
<p>所有区间的频率之和等于 1，即 \\(\\sum \\frac{m_i}{n} = 1\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 4 绘制频率分布直方图</div><div class="env-body">
<p>某班 30 名同学的身高数据（cm）如下：</p>
<p>155, 158, 159, 160, 160, 162, 163, 163, 164, 165, 165, 165, 166, 167, 167, 168, 168, 169, 170, 170, 171, 172, 172, 173, 174, 175, 176, 178, 180, 182</p>
<p><strong>解</strong>：最小值 155，最大值 182，极差 \\(R = 182 - 155 = 27\\)。取组距 \\(d = 5\\)，分为 6 组：</p>
<table style="width:100%;border-collapse:collapse;margin:8px 0;">
<tr style="border-bottom:1px solid #30363d;"><th style="padding:4px;">区间</th><th style="padding:4px;">频数</th><th style="padding:4px;">频率</th></tr>
<tr><td style="padding:4px;">[155, 160)</td><td style="padding:4px;text-align:center;">3</td><td style="padding:4px;text-align:center;">0.10</td></tr>
<tr><td style="padding:4px;">[160, 165)</td><td style="padding:4px;text-align:center;">7</td><td style="padding:4px;text-align:center;">0.233</td></tr>
<tr><td style="padding:4px;">[165, 170)</td><td style="padding:4px;text-align:center;">9</td><td style="padding:4px;text-align:center;">0.30</td></tr>
<tr><td style="padding:4px;">[170, 175)</td><td style="padding:4px;text-align:center;">6</td><td style="padding:4px;text-align:center;">0.20</td></tr>
<tr><td style="padding:4px;">[175, 180)</td><td style="padding:4px;text-align:center;">3</td><td style="padding:4px;text-align:center;">0.10</td></tr>
<tr><td style="padding:4px;">[180, 185)</td><td style="padding:4px;text-align:center;">2</td><td style="padding:4px;text-align:center;">0.067</td></tr>
</table>
<p>频率之和：\\(0.10 + 0.233 + 0.30 + 0.20 + 0.10 + 0.067 = 1.00\\)（验证正确）。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 19.1 频率分布直方图的关键特征</div><div class="env-body">
<p>在频率分布直方图中：</p>
<ul>
<li>每个小矩形的<strong>面积</strong> \\(= \\frac{\\text{频率}}{\\text{组距}} \\times \\text{组距} = \\text{频率}\\)</li>
<li>所有小矩形的面积之和 \\(= 1\\)</li>
<li>直方图的形状可以直观地展示数据是<strong>对称的</strong>还是<strong>偏斜的</strong></li>
</ul>
</div></div>

<div class="viz-placeholder" data-viz="viz-histogram"></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>频率分布直方图就像给数据拍一张"全家福"：你一眼就能看出数据集中在哪里、分散程度如何、是否存在异常值。组距就像相机的"分辨率"，组距越小看得越细，但太小会导致每组数据太少而不稳定。</p>
</div></div>

<div class="env-block warning"><div class="env-title">常见错误</div><div class="env-body">
<p>直方图的纵轴是<strong>频率/组距</strong>，不是频数！如果纵轴直接用频数，当各组组距不等时，矩形面积就不再等于频率，图形会产生误导。只有当所有组距相等时，频数直方图和频率分布直方图的形状才一致。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-histogram',
                    title: '频率分布直方图 — 交互实验',
                    description: '调整组距观察直方图的变化。组距越小，直方图越"精细"；组距越大，直方图越"粗糙"。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;

                        // Sample data: heights of 30 students
                        var rawData = [155,158,159,160,160,162,163,163,164,165,165,165,166,167,167,168,168,169,170,170,171,172,172,173,174,175,176,178,180,182];
                        var binWidth = 5;

                        VizEngine.createSlider(controls, '组距', 2, 10, 5, 1, function(v) {
                            binWidth = v;
                            draw();
                        });

                        function draw() {
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, 0, viz.width, viz.height);

                            var sorted = rawData.slice().sort(function(a, b) { return a - b; });
                            var dMin = sorted[0];
                            var dMax = sorted[sorted.length - 1];
                            var binStart = Math.floor(dMin / binWidth) * binWidth;
                            var binEnd = Math.ceil((dMax + 1) / binWidth) * binWidth;
                            var n = rawData.length;

                            // Build bins
                            var bins = [];
                            for (var b = binStart; b < binEnd; b += binWidth) {
                                var count = 0;
                                for (var j = 0; j < rawData.length; j++) {
                                    if (rawData[j] >= b && rawData[j] < b + binWidth) count++;
                                }
                                bins.push({ lo: b, hi: b + binWidth, count: count, freq: count / n });
                            }

                            var padL = 60, padR = 30, padT = 35, padB = 55;
                            var plotW = viz.width - padL - padR;
                            var plotH = viz.height - padT - padB;

                            var maxFreqDensity = 0;
                            for (var i = 0; i < bins.length; i++) {
                                var fd = bins[i].freq / binWidth;
                                if (fd > maxFreqDensity) maxFreqDensity = fd;
                            }
                            maxFreqDensity *= 1.2;

                            function valToX(v) { return padL + (v - binStart) / (binEnd - binStart) * plotW; }
                            function densToY(d) { return padT + plotH - (d / maxFreqDensity) * plotH; }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(padL, padT);
                            ctx.lineTo(padL, padT + plotH);
                            ctx.lineTo(padL + plotW, padT + plotH);
                            ctx.stroke();

                            // X-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var b2 = binStart; b2 <= binEnd; b2 += binWidth) {
                                var bx = valToX(b2);
                                ctx.beginPath();
                                ctx.moveTo(bx, padT + plotH);
                                ctx.lineTo(bx, padT + plotH + 4);
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.stroke();
                                ctx.fillText(b2, bx, padT + plotH + 6);
                            }

                            // Y-axis labels
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            var ySteps = 5;
                            for (var ys = 0; ys <= ySteps; ys++) {
                                var yVal = maxFreqDensity * ys / ySteps;
                                var yy = densToY(yVal);
                                ctx.fillText(yVal.toFixed(3), padL - 5, yy);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(padL, yy);
                                ctx.lineTo(padL + plotW, yy);
                                ctx.stroke();
                            }

                            // Bars
                            for (var k = 0; k < bins.length; k++) {
                                var bin = bins[k];
                                var fd2 = bin.freq / binWidth;
                                var x1 = valToX(bin.lo);
                                var x2 = valToX(bin.hi);
                                var yTop = densToY(fd2);
                                var yBot = densToY(0);

                                ctx.fillStyle = 'rgba(88,166,255,0.35)';
                                ctx.fillRect(x1, yTop, x2 - x1, yBot - yTop);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 1.5;
                                ctx.strokeRect(x1, yTop, x2 - x1, yBot - yTop);

                                // Frequency label on bar
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'bottom';
                                if (bin.count > 0) {
                                    ctx.fillText(bin.count + ' (' + (bin.freq * 100).toFixed(0) + '%)', (x1 + x2) / 2, yTop - 3);
                                }
                            }

                            // Axis titles
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('身高 (cm)', padL + plotW / 2, viz.height - 5);
                            ctx.save();
                            ctx.translate(14, padT + plotH / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('频率/组距', 0, 0);
                            ctx.restore();

                            viz.screenText('组距 = ' + binWidth + ',  共 ' + bins.length + ' 组,  n = ' + n, viz.width / 2, 15, viz.colors.orange, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '某班 20 名同学的体重数据如下（kg）：45, 48, 49, 50, 50, 52, 53, 54, 55, 55, 56, 57, 58, 59, 60, 62, 63, 65, 68, 70。以组距为 5，从 45 开始分组，列出频率分布表。',
                    hint: '分组为 [45,50), [50,55), [55,60), [60,65), [65,70]。统计每组的频数再除以 20。',
                    solution: '[45,50): 频数 3, 频率 0.15; [50,55): 频数 5, 频率 0.25; [55,60): 频数 6, 频率 0.30; [60,65): 频数 3, 频率 0.15; [65,70]: 频数 3, 频率 0.15。频率之和 = 1。'
                },
                {
                    question: '在频率分布直方图中，某组的频率为 0.2，组距为 5，则该矩形的高是多少？',
                    hint: '直方图纵轴为频率/组距。',
                    solution: '矩形的高 \\(= \\frac{\\text{频率}}{\\text{组距}} = \\frac{0.2}{5} = 0.04\\)。'
                },
                {
                    question: '一个频率分布直方图共有 5 个矩形，已知前 4 个矩形的面积依次为 0.10, 0.25, 0.30, 0.15。求第 5 个矩形的面积和频率。',
                    hint: '所有矩形面积之和等于 1。',
                    solution: '第 5 个矩形面积 \\(= 1 - (0.10 + 0.25 + 0.30 + 0.15) = 0.20\\)。因为面积等于频率，所以第 5 组的频率为 0.20。'
                },
                {
                    question: '如果增大组距，直方图的形状会如何变化？如果减小组距呢？',
                    hint: '想想组距对"分辨率"的影响。',
                    solution: '增大组距：组数减少，直方图变得更"粗糙"，细节丢失，但整体趋势更明显。减小组距：组数增多，直方图更"精细"，能看到更多细节，但如果数据量不够大，每组数据太少会导致直方图不稳定。'
                }
            ]
        },

        // ============================================================
        // Section 3: 方差与标准差
        // ============================================================
        {
            id: 'sec-dispersion',
            title: '方差与标准差',
            content: `
<h2>方差与标准差</h2>

<p>两组数据可能有相同的平均数，但波动程度完全不同。例如，甲同学 5 次成绩为 80, 80, 80, 80, 80；乙同学 5 次成绩为 60, 70, 80, 90, 100。两人平均分都是 80，但甲稳定如山、乙大起大落。要描述这种"波动程度"的差异，我们需要<strong>方差</strong>和<strong>标准差</strong>。</p>

<p>最简单的波动度量是<strong>极差</strong>，但它只用了两个极端值，忽略了中间数据的信息。</p>

<div class="env-block definition"><div class="env-title">定义 19.6 极差</div><div class="env-body">
<p>一组数据中<strong>最大值</strong>与<strong>最小值</strong>的差称为<strong>极差</strong>（range）：</p>
\\[R = x_{\\max} - x_{\\min}\\]
<p>极差反映了数据的"跨度"，计算简单，但只利用了两个极端值，不够精细。</p>
</div></div>

<div class="env-block definition"><div class="env-title">定义 19.7 方差</div><div class="env-body">
<p>设有 \\(n\\) 个数据 \\(x_1, x_2, \\ldots, x_n\\)，其平均数为 \\(\\bar{x}\\)，则<strong>方差</strong>为：</p>
\\[S^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2 = \\frac{1}{n}\\left[(x_1 - \\bar{x})^2 + (x_2 - \\bar{x})^2 + \\cdots + (x_n - \\bar{x})^2\\right]\\]
<p>方差衡量数据偏离平均数的程度。方差越大，数据越分散；方差越小，数据越集中。</p>
</div></div>

<div class="env-block definition"><div class="env-title">定义 19.8 标准差</div><div class="env-body">
<p>方差的算术平方根叫做<strong>标准差</strong>：</p>
\\[S = \\sqrt{S^2} = \\sqrt{\\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2}\\]
<p>标准差的单位与原始数据相同（方差的单位是原始数据单位的平方），因此标准差在实际解释中更直观。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 5 计算方差和标准差</div><div class="env-body">
<p>甲、乙两名射击运动员各射击 5 次，成绩（环）如下：</p>
<p>甲：8, 9, 10, 9, 9 &emsp; 乙：6, 10, 10, 7, 12</p>
<p><strong>解</strong>：甲的平均数 \\(\\bar{x}_甲 = \\frac{8+9+10+9+9}{5} = 9\\)。</p>
<p>乙的平均数 \\(\\bar{x}_乙 = \\frac{6+10+10+7+12}{5} = 9\\)。</p>
<p>两人平均数相同，均为 9 环。</p>
<p>甲的方差：\\(S^2_甲 = \\frac{(8-9)^2+(9-9)^2+(10-9)^2+(9-9)^2+(9-9)^2}{5} = \\frac{1+0+1+0+0}{5} = 0.4\\)</p>
<p>乙的方差：\\(S^2_乙 = \\frac{(6-9)^2+(10-9)^2+(10-9)^2+(7-9)^2+(12-9)^2}{5} = \\frac{9+1+1+4+9}{5} = 4.8\\)</p>
<p>因为 \\(S^2_甲 = 0.4 < S^2_乙 = 4.8\\)，甲的成绩更稳定，应选甲参赛。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 19.2 方差的简化公式</div><div class="env-body">
<p>方差还有一个等价的计算公式：</p>
\\[S^2 = \\overline{x^2} - \\bar{x}^2 = \\frac{1}{n}\\sum_{i=1}^{n}x_i^2 - \\left(\\frac{1}{n}\\sum_{i=1}^{n}x_i\\right)^2\\]
<p>即"平方的平均数 减去 平均数的平方"。当数据较大时，这个公式计算更方便。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 6 用简化公式</div><div class="env-body">
<p>数据 2, 4, 6, 8, 10 的方差。</p>
<p>\\(\\bar{x} = \\frac{2+4+6+8+10}{5} = 6\\)</p>
<p>\\(\\overline{x^2} = \\frac{4+16+36+64+100}{5} = \\frac{220}{5} = 44\\)</p>
<p>\\(S^2 = 44 - 6^2 = 44 - 36 = 8\\)</p>
<p>标准差 \\(S = \\sqrt{8} = 2\\sqrt{2} \\approx 2.83\\)。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 19.3 方差的变换性质</div><div class="env-body">
<p>设数据 \\(x_1, x_2, \\ldots, x_n\\) 的方差为 \\(S^2\\)，则：</p>
<ul>
<li>每个数据加常数 \\(c\\)（即 \\(x_i + c\\)）后，方差<strong>不变</strong>，仍为 \\(S^2\\)</li>
<li>每个数据乘以常数 \\(k\\)（即 \\(kx_i\\)）后，方差变为 \\(k^2 S^2\\)，标准差变为 \\(|k| \\cdot S\\)</li>
</ul>
</div></div>

<div class="viz-placeholder" data-viz="viz-variance"></div>

<div class="env-block intuition"><div class="env-title">直觉：方差的几何意义</div><div class="env-body">
<p>把每个数据想象成数轴上的一个点，平均数是它们的"重心"。方差就是所有点到重心距离的平方的平均值。方差越大，说明点越分散地远离重心；方差越小，说明点越紧密地聚集在重心附近。</p>
</div></div>

<div class="env-block warning"><div class="env-title">比较方差的前提</div><div class="env-body">
<p>只有当两组数据的平均数<strong>相同（或接近）</strong>时，直接比较方差才有意义。如果平均数差异很大，应使用<strong>变异系数</strong> \\(CV = \\frac{S}{\\bar{x}}\\) 来比较波动程度。</p>
</div></div>

<div class="env-block remark"><div class="env-title">备注</div><div class="env-body">
<p>方差公式中除以的是 \\(n\\)（数据总个数），而不是 \\(n-1\\)。在高中和大学阶段，用<strong>样本</strong>估计总体时会用 \\(n-1\\)（称为"样本方差"），但初中阶段统一用 \\(n\\)。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-variance',
                    title: '方差与标准差 — 直观理解',
                    description: '拖动滑块改变数据的分散程度，观察方差和标准差的变化。蓝色点为数据，橙色虚线为平均数，绿色线段为每个数据到平均数的偏差。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;

                        var spread = 3;
                        var baseData = [-4, -2, -1, 0, 0, 1, 1, 2, 3, 5];

                        VizEngine.createSlider(controls, '分散度', 0.2, 5, 3, 0.2, function(v) {
                            spread = v;
                            draw();
                        });

                        VizEngine.createButton(controls, '随机数据', function() {
                            baseData = [];
                            for (var i = 0; i < 10; i++) {
                                baseData.push(Math.round((Math.random() - 0.5) * 10));
                            }
                            draw();
                        });

                        function draw() {
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, 0, viz.width, viz.height);

                            var data = baseData.map(function(v) { return v * spread / 3; });
                            var n = data.length;
                            var sum = 0;
                            for (var i = 0; i < n; i++) sum += data[i];
                            var mean = sum / n;

                            var varSum = 0;
                            for (var j = 0; j < n; j++) varSum += (data[j] - mean) * (data[j] - mean);
                            var variance = varSum / n;
                            var stdDev = Math.sqrt(variance);

                            var sorted = data.slice().sort(function(a, b) { return a - b; });
                            var dMin = sorted[0] - 2;
                            var dMax = sorted[sorted.length - 1] + 2;
                            var range = dMax - dMin;
                            if (range < 4) { var mid = (dMin + dMax) / 2; dMin = mid - 2; dMax = mid + 2; range = 4; }

                            var padL = 50, padR = 30, padT = 40, padB = 100;
                            var plotW = viz.width - padL - padR;
                            var dotY = padT + 60;

                            function valToX(v) { return padL + (v - dMin) / range * plotW; }

                            // Number line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(padL, dotY + 25);
                            ctx.lineTo(padL + plotW, dotY + 25);
                            ctx.stroke();

                            // Ticks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            var step = Math.max(1, Math.ceil(range / 12));
                            for (var t = Math.ceil(dMin); t <= Math.floor(dMax); t += step) {
                                var tx = valToX(t);
                                ctx.beginPath();
                                ctx.moveTo(tx, dotY + 22);
                                ctx.lineTo(tx, dotY + 28);
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.stroke();
                                ctx.fillText(t.toFixed(0), tx, dotY + 30);
                            }

                            // Mean line
                            var meanX = valToX(mean);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(meanX, dotY - 30);
                            ctx.lineTo(meanX, dotY + 25);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'bottom';
                            ctx.fillText('x\u0304 = ' + mean.toFixed(1), meanX, dotY - 33);

                            // Data points and deviation lines
                            var posCount = {};
                            for (var k = 0; k < n; k++) {
                                var v = data[k];
                                var vRound = Math.round(v * 10) / 10;
                                posCount[vRound] = (posCount[vRound] || 0) + 1;
                                var px = valToX(v);
                                var py = dotY + 15 - posCount[vRound] * 20;

                                // Deviation line from point to mean
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(px, py);
                                ctx.lineTo(meanX, py);
                                ctx.stroke();

                                // Data point
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath();
                                ctx.arc(px, py, 6, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Standard deviation band
                            var sdLeft = valToX(mean - stdDev);
                            var sdRight = valToX(mean + stdDev);
                            ctx.fillStyle = 'rgba(63,185,80,0.1)';
                            ctx.fillRect(sdLeft, dotY - 35, sdRight - sdLeft, 65);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            ctx.moveTo(sdLeft, dotY - 35);
                            ctx.lineTo(sdLeft, dotY + 25);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(sdRight, dotY - 35);
                            ctx.lineTo(sdRight, dotY + 25);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Stats display
                            var infoY = dotY + 60;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            viz.screenText('方差 S\u00B2 = ' + variance.toFixed(2), viz.width / 2, infoY, viz.colors.teal, 14);
                            viz.screenText('标准差 S = ' + stdDev.toFixed(2), viz.width / 2, infoY + 22, viz.colors.green, 14);
                            viz.screenText('绿色区域: [\u0078\u0304 - S, \u0078\u0304 + S] = [' + (mean - stdDev).toFixed(1) + ', ' + (mean + stdDev).toFixed(1) + ']', viz.width / 2, infoY + 44, viz.colors.muted, 11);

                            // Title
                            viz.screenText('数据: [' + data.map(function(d) { return d.toFixed(1); }).join(', ') + ']', viz.width / 2, 15, viz.colors.white, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '数据 3, 5, 7, 9, 11 的方差和标准差分别是多少？',
                    hint: '先求平均数 \\(\\bar{x}\\)，再用方差公式。',
                    solution: '\\(\\bar{x} = \\frac{3+5+7+9+11}{5} = 7\\)。\\(S^2 = \\frac{(3-7)^2+(5-7)^2+(7-7)^2+(9-7)^2+(11-7)^2}{5} = \\frac{16+4+0+4+16}{5} = \\frac{40}{5} = 8\\)。\\(S = \\sqrt{8} = 2\\sqrt{2} \\approx 2.83\\)。'
                },
                {
                    question: '甲组数据 4, 4, 5, 5, 6, 6；乙组数据 2, 3, 5, 5, 7, 8。两组平均数相同，哪组更稳定？',
                    hint: '分别计算方差，方差小的更稳定。',
                    solution: '两组平均数均为 5。甲：\\(S^2 = \\frac{1+1+0+0+1+1}{6} = \\frac{4}{6} \\approx 0.67\\)。乙：\\(S^2 = \\frac{9+4+0+0+4+9}{6} = \\frac{26}{6} \\approx 4.33\\)。甲组方差小，更稳定。'
                },
                {
                    question: '数据 \\(x_1, x_2, \\ldots, x_n\\) 的方差为 4。将每个数据扩大 3 倍后，新数据的方差和标准差各是多少？',
                    hint: '利用性质：数据乘以 \\(k\\)，方差变为 \\(k^2\\) 倍。',
                    solution: '每个数据乘以 3，方差变为 \\(3^2 \\times 4 = 36\\)，标准差变为 \\(3 \\times \\sqrt{4} = 6\\)。'
                },
                {
                    question: '用简化公式求数据 10, 20, 30, 40, 50 的方差。',
                    hint: '\\(S^2 = \\overline{x^2} - \\bar{x}^2\\)。',
                    solution: '\\(\\bar{x} = 30\\)。\\(\\overline{x^2} = \\frac{100+400+900+1600+2500}{5} = \\frac{5500}{5} = 1100\\)。\\(S^2 = 1100 - 30^2 = 1100 - 900 = 200\\)。\\(S = \\sqrt{200} = 10\\sqrt{2} \\approx 14.14\\)。'
                },
                {
                    question: '数据 5, 5, 5, 5, 5 的方差是多少？你能从中得出什么结论？',
                    hint: '所有数据都相等时，每个数据与平均数的偏差都是 0。',
                    solution: '\\(\\bar{x} = 5\\)，\\(S^2 = \\frac{0+0+0+0+0}{5} = 0\\)。结论：<strong>当且仅当所有数据都相等时，方差为 0</strong>。方差为 0 表示数据没有任何波动。'
                }
            ]
        }
    ]
});
