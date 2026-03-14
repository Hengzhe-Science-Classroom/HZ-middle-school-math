window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch00',
    number: 0,
    title: '有理数',
    subtitle: '从正负数到有理数运算',
    sections: [
        // ============================================================
        // Section 0: 正数与负数
        // ============================================================
        {
            id: 'sec-positive-negative',
            title: '正数与负数',
            content: `
<h2>正数与负数</h2>

<p>在小学阶段，我们学习了自然数、分数和小数。这些数可以回答"有多少"的问题：一个班有 45 名同学，一支铅笔长 17.5 厘米。但现实世界中，很多量不仅有大小，还具有<strong>相反的方向</strong>或<strong>相反的意义</strong>。</p>

<p>例如，温度有零上和零下之分，海拔有高于海平面和低于海平面之别，银行账户有存入和支出之差。仅用自然数和分数，无法区分这些相反意义的量。为了解决这个问题，人们引入了一种新的数——<strong>负数</strong>。</p>

<div class="env-block definition">
    <div class="env-title">定义 0.1 — 正数与负数</div>
    <div class="env-body">
        <p>大于 \\(0\\) 的数叫做<strong>正数</strong>（positive number），如 \\(1, \\; 2.5, \\; \\frac{3}{4}\\)。</p>
        <p>在正数前面加上负号"\\(-\\)"的数叫做<strong>负数</strong>（negative number），如 \\(-1, \\; -2.5, \\; -\\frac{3}{4}\\)。</p>
        <p>\\(0\\) 既不是正数，也不是负数。它是正数与负数的<strong>分界点</strong>。</p>
    </div>
</div>

<p>负数的引入是数学史上一次重大飞跃。中国是世界上最早使用负数的国家之一。早在公元前 2 世纪成书的《九章算术》中，就已出现正数和负数的概念，并建立了正负数的加减法则。欧洲数学家直到 17 世纪才逐渐接受负数，比中国晚了近两千年。</p>

<div class="env-block example">
    <div class="env-title">例 0.1 — 用正负数表示相反意义的量</div>
    <div class="env-body">
        <p>（1）如果向东走 5 米记作 \\(+5\\) 米，那么向西走 3 米记作 \\(-3\\) 米。</p>
        <p>（2）如果收入 200 元记作 \\(+200\\) 元，那么支出 150 元记作 \\(-150\\) 元。</p>
        <p>（3）珠穆朗玛峰海拔 \\(+8848.86\\) 米，表示高于海平面 8848.86 米；死海海岸海拔 \\(-430.5\\) 米，表示低于海平面 430.5 米。</p>
        <p>（4）零上 10 摄氏度记作 \\(+10°C\\)，零下 5 摄氏度记作 \\(-5°C\\)。</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 为什么需要负数？</div>
    <div class="env-body">
        <p>想象一部电梯：地面是第 0 层，往上走是正数层（1 层、2 层），往下走进入地下停车场就是负数层（-1 层、-2 层）。没有负数，我们就没有办法简洁地描述"地面以下第几层"这样的位置。负数让我们能够用一个统一的数系来表达两个相反方向上的量。</p>
    </div>
</div>

<p>有了正数和负数，我们就可以把所有学过的数进行分类。正整数、零和负整数统称为<strong>整数</strong>；正分数和负分数统称为<strong>分数</strong>。整数和分数统称为<strong>有理数</strong>（rational number）。</p>

<div class="env-block definition">
    <div class="env-title">定义 0.2 — 有理数的分类</div>
    <div class="env-body">
        <p>有理数按符号可分为：正有理数、零、负有理数。</p>
        <p>有理数按性质可分为：</p>
        <p>\\[\\text{有理数} \\begin{cases} \\text{整数} \\begin{cases} \\text{正整数：} 1, 2, 3, \\ldots \\\\ 0 \\\\ \\text{负整数：} -1, -2, -3, \\ldots \\end{cases} \\\\ \\text{分数} \\begin{cases} \\text{正分数：} \\frac{1}{2}, 0.3, \\ldots \\\\ \\text{负分数：} -\\frac{1}{2}, -0.3, \\ldots \\end{cases} \\end{cases}\\]</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意</div>
    <div class="env-body">
        <p>（1）\\(0\\) 不是正数，也不是负数。在判断正负时，千万不要遗忘 \\(0\\) 的特殊地位。</p>
        <p>（2）\\(+5\\) 和 \\(5\\) 是同一个数，正号通常省略不写。但负号不能省略。</p>
        <p>（3）所有小数都可以看作分数（有限小数和无限循环小数），因此它们都是有理数。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-temp-altitude-a"></div>
`,
            visualizations: [
                {
                    id: 'viz-temp-altitude-a',
                    title: '温度与海拔 — 正负数的生活情境',
                    description: '拖拽滑块改变温度和海拔，观察正负数如何表示具有相反意义的量。红色表示正值，蓝色表示负值。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: 280, originY: 200 });
                        var temperature = { value: 5 };
                        var altitude = { value: 3 };

                        VizEngine.createSlider(controls, '温度 (°C)', -20, 40, 5, 1, function(v) {
                            temperature.value = v;
                        });
                        VizEngine.createSlider(controls, '海拔 (km)', -5, 9, 3, 0.5, function(v) {
                            altitude.value = v;
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // === Left side: Thermometer ===
                            var tx = 80;
                            var baseY = viz.height - 40;
                            var topY = 30;
                            var thermH = baseY - topY;

                            // Thermometer outline
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.roundRect(tx - 15, topY, 30, thermH, 8);
                            ctx.stroke();

                            // Scale markings
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            for (var t = -20; t <= 40; t += 10) {
                                var frac = (t + 20) / 60;
                                var markY = baseY - frac * thermH;
                                ctx.beginPath();
                                ctx.moveTo(tx - 15, markY);
                                ctx.lineTo(tx - 22, markY);
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                                ctx.fillText(t + '°', tx - 25, markY + 3);
                            }

                            // Zero line (dashed)
                            var zeroFrac = 20 / 60;
                            var zeroY = baseY - zeroFrac * thermH;
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(tx - 15, zeroY);
                            ctx.lineTo(tx + 15, zeroY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Fill thermometer
                            var tempFrac = (temperature.value + 20) / 60;
                            var fillH = tempFrac * thermH;
                            var fillColor = temperature.value >= 0 ? viz.colors.red : viz.colors.blue;
                            ctx.fillStyle = fillColor + '88';
                            ctx.fillRect(tx - 12, baseY - fillH, 24, fillH);

                            // Temperature label
                            ctx.fillStyle = fillColor;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var tempSign = temperature.value > 0 ? '+' : '';
                            ctx.fillText(tempSign + temperature.value + '°C', tx, topY - 10);

                            // Positive/negative label
                            ctx.font = '12px -apple-system,sans-serif';
                            if (temperature.value > 0) {
                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText('零上 → 正数', tx, viz.height - 15);
                            } else if (temperature.value < 0) {
                                ctx.fillStyle = viz.colors.blue;
                                ctx.fillText('零下 → 负数', tx, viz.height - 15);
                            } else {
                                ctx.fillStyle = viz.colors.white;
                                ctx.fillText('零度 → 0', tx, viz.height - 15);
                            }

                            // === Right side: Altitude cross-section ===
                            var ax = 380;
                            var seaLevel = viz.height / 2 + 20;

                            // Sky
                            ctx.fillStyle = '#1a2a4a';
                            ctx.fillRect(200, 0, viz.width - 200, seaLevel);
                            // Sea
                            ctx.fillStyle = '#0a1a3a';
                            ctx.fillRect(200, seaLevel, viz.width - 200, viz.height - seaLevel);

                            // Sea level line
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(200, seaLevel);
                            ctx.lineTo(viz.width, seaLevel);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('海平面 (0 m)', 205, seaLevel - 8);

                            // Altitude scale
                            var altScale = (seaLevel - 30) / 9;
                            ctx.textAlign = 'right';
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            for (var a = -5; a <= 9; a++) {
                                if (a === 0) continue;
                                var ay = seaLevel - a * altScale;
                                if (ay < 10 || ay > viz.height - 10) continue;
                                ctx.beginPath();
                                ctx.moveTo(ax - 60, ay);
                                ctx.lineTo(ax - 55, ay);
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 0.5;
                                ctx.stroke();
                                ctx.fillText(a + ' km', ax - 63, ay + 3);
                            }

                            // Altitude marker
                            var markerY = seaLevel - altitude.value * altScale;
                            var altColor = altitude.value >= 0 ? viz.colors.orange : viz.colors.blue;

                            // Dashed line from marker
                            ctx.strokeStyle = altColor;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([5, 3]);
                            ctx.beginPath();
                            ctx.moveTo(ax - 55, markerY);
                            ctx.lineTo(ax + 80, markerY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Marker triangle
                            ctx.fillStyle = altColor;
                            ctx.beginPath();
                            ctx.moveTo(ax + 80, markerY);
                            ctx.lineTo(ax + 70, markerY - 8);
                            ctx.lineTo(ax + 70, markerY + 8);
                            ctx.closePath();
                            ctx.fill();

                            // Altitude label
                            ctx.fillStyle = altColor;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var altSign = altitude.value > 0 ? '+' : '';
                            ctx.fillText('海拔: ' + altSign + altitude.value + ' km', ax + 20, 20);

                            // Sign explanation
                            ctx.font = '13px -apple-system,sans-serif';
                            if (altitude.value > 0) {
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('高于海平面 → 正数', ax + 20, viz.height - 15);
                            } else if (altitude.value < 0) {
                                ctx.fillStyle = viz.colors.blue;
                                ctx.fillText('低于海平面 → 负数', ax + 20, viz.height - 15);
                            } else {
                                ctx.fillStyle = viz.colors.white;
                                ctx.fillText('海平面 → 零', ax + 20, viz.height - 15);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '如果向北走 8 步记作 \\(+8\\)，那么向南走 5 步应记作什么？',
                    hint: '向北和向南是相反方向，用正负号区分。',
                    solution: '向南走 5 步记作 \\(-5\\)。向北和向南是相反意义的量，向北记为正，则向南记为负。'
                },
                {
                    question: '下列各数中，正数有哪些？负数有哪些？\\(0\\) 属于哪一类？\\[+3, \\; -2.5, \\; 0, \\; -\\frac{1}{3}, \\; 100, \\; -7\\]',
                    hint: '正数大于 0，负数小于 0，0 既不是正数也不是负数。',
                    solution: '正数：\\(+3, \\; 100\\)。负数：\\(-2.5, \\; -\\frac{1}{3}, \\; -7\\)。\\(0\\) 既不是正数，也不是负数。'
                },
                {
                    question: '某天北京最高气温 \\(5°C\\)，最低气温 \\(-3°C\\)，这一天的温差是多少？',
                    hint: '温差 = 最高温 - 最低温。注意减去一个负数。',
                    solution: '温差 \\(= 5 - (-3) = 5 + 3 = 8°C\\)。'
                },
                {
                    question: '小明的银行账户余额为 200 元。他先取出 350 元，再存入 100 元。用正负数表示每次操作，并计算最终余额。',
                    hint: '存入记为正，取出记为负。',
                    solution: '取出 350 元记作 \\(-350\\)，存入 100 元记作 \\(+100\\)。最终余额 \\(= 200 + (-350) + 100 = 200 - 350 + 100 = -50\\) 元，即欠银行 50 元（透支）。'
                },
                {
                    question: '把下列各数填入相应的集合中：\\(+7, \\; -3, \\; 0, \\; -0.5, \\; \\frac{2}{3}, \\; -8, \\; 4.2\\)。正整数集合：\\(\\{\\quad\\}\\)；负分数集合：\\(\\{\\quad\\}\\)；非负整数集合：\\(\\{\\quad\\}\\)。',
                    hint: '非负整数包括正整数和零。分数包括小数。',
                    solution: '正整数集合：\\(\\{+7\\}\\)；负分数集合：\\(\\{-0.5\\}\\)；非负整数集合：\\(\\{+7, \\; 0\\}\\)。注意 \\(\\frac{2}{3}\\) 和 \\(4.2\\) 是正分数，\\(-3\\) 和 \\(-8\\) 是负整数。'
                }
            ]
        },

        // ============================================================
        // Section 1: 数轴
        // ============================================================
        {
            id: 'sec-number-line',
            title: '数轴',
            content: `
<h2>数轴</h2>

<p>如何将数与几何图形联系起来？答案是<strong>数轴</strong>。数轴是一条特殊的直线，它使得每一个有理数都对应直线上的一个点，从而把抽象的数"看得见、摸得着"。</p>

<div class="env-block definition">
    <div class="env-title">定义 0.3 — 数轴</div>
    <div class="env-body">
        <p>数轴（number line）是一条规定了以下三个要素的直线：</p>
        <p>（1）<strong>原点</strong>：在直线上选定一个点作为原点，用 \\(0\\) 表示；</p>
        <p>（2）<strong>正方向</strong>：规定从原点向右为正方向（用箭头表示）；</p>
        <p>（3）<strong>单位长度</strong>：选取适当的长度作为单位长度。</p>
        <p>这三个要素缺一不可，否则就不能称为数轴。</p>
    </div>
</div>

<p>在数轴上，正数用原点右边的点表示，负数用原点左边的点表示，\\(0\\) 就是原点本身。例如，\\(3\\) 在原点右边 3 个单位长度处，\\(-2\\) 在原点左边 2 个单位长度处。</p>

<p>数轴上一个极其重要的性质是<strong>有序性</strong>：对于数轴上的任意两个点，右边的点所表示的数一定大于左边的点所表示的数。这就为比较有理数的大小提供了直观的几何工具。</p>

<div class="env-block theorem">
    <div class="env-title">性质 0.1 — 数轴上的大小关系</div>
    <div class="env-body">
        <p>在数轴上，从左到右就是从小到大的方向：</p>
        <p>（1）正数大于 \\(0\\)，\\(0\\) 大于负数，因此正数大于一切负数。</p>
        <p>（2）两个正数，谁大谁在右边。</p>
        <p>（3）两个负数，<strong>绝对值大的反而小</strong>（离原点越远，值越小）。</p>
        <p>例如：\\(-5 < -3 < 0 < 2 < 7\\)。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 0.2 — 在数轴上表示有理数</div>
    <div class="env-body">
        <p>在数轴上表示以下各数：\\(-3, \\; -1.5, \\; 0, \\; \\frac{1}{2}, \\; 2, \\; 3.5\\)。</p>
        <p>方法：从原点出发，正数向右量取相应的单位长度，负数向左量取。\\(-1.5\\) 在原点左边 1.5 个单位处，\\(\\frac{1}{2} = 0.5\\) 在原点右边 0.5 个单位处。在数轴上从左到右的排列为：</p>
        <p>\\[-3 < -1.5 < 0 < \\frac{1}{2} < 2 < 3.5\\]</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 数轴是"数的尺子"</div>
    <div class="env-body">
        <p>你可以把数轴想象成一把无限长的尺子。原点是 0 刻度，往右是正数刻度，往左是负数刻度。任何一个有理数都能在这把尺子上找到它的位置。数轴就是数与点之间的翻译器：给一个数，就能找到一个点；指一个点，就能读出一个数。</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">备注 — 数轴与坐标</div>
    <div class="env-body">
        <p>数轴是一维坐标系。将来学习平面直角坐标系时，你会看到两条互相垂直的数轴如何确定平面上每一个点的位置。数轴是所有坐标系的基础。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-number-line-drag-a"></div>
`,
            visualizations: [
                {
                    id: 'viz-number-line-drag-a',
                    title: '交互数轴 — 拖拽探索',
                    description: '拖拽蓝色和橙色的点在数轴上移动，观察对应的数值和两点之间的距离。试试把点拖到负数区域！',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 50, originY: 180 });

                        var pointA = viz.addDraggable('ptA', 2, 0, viz.colors.blue, 10);
                        var pointB = viz.addDraggable('ptB', -1.5, 0, viz.colors.orange, 10);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Constrain to number line
                            pointA.y = 0;
                            pointB.y = 0;
                            var snapA = Math.round(pointA.x * 4) / 4;
                            var snapB = Math.round(pointB.x * 4) / 4;

                            // Draw number line
                            var arrowX = viz.width - 20;
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(20, viz.originY);
                            ctx.lineTo(arrowX, viz.originY);
                            ctx.stroke();

                            // Arrow head
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath();
                            ctx.moveTo(arrowX, viz.originY);
                            ctx.lineTo(arrowX - 10, viz.originY - 6);
                            ctx.lineTo(arrowX - 10, viz.originY + 6);
                            ctx.closePath();
                            ctx.fill();

                            // Tick marks and numbers
                            var minX = Math.ceil(-viz.originX / viz.scale);
                            var maxX = Math.floor((viz.width - viz.originX) / viz.scale);
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var i = minX; i <= maxX; i++) {
                                var sx = viz.originX + i * viz.scale;
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(sx, viz.originY - 8);
                                ctx.lineTo(sx, viz.originY + 8);
                                ctx.stroke();
                                ctx.fillStyle = (i === 0) ? viz.colors.white : viz.colors.text;
                                ctx.font = (i === 0) ? 'bold 14px -apple-system,sans-serif' : '12px -apple-system,sans-serif';
                                ctx.fillText(i, sx, viz.originY + 24);
                            }

                            // Three elements labels
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('原点', viz.originX, viz.originY + 40);

                            // Positive/negative region labels
                            ctx.fillStyle = viz.colors.red + '66';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('正数 →', viz.originX + 3 * viz.scale, viz.originY - 50);
                            ctx.fillStyle = viz.colors.blue + '66';
                            ctx.fillText('← 负数', viz.originX - 3 * viz.scale, viz.originY - 50);

                            // Point A
                            var sxA = viz.originX + snapA * viz.scale;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath();
                            ctx.arc(sxA, viz.originY, 10, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('A = ' + snapA, sxA, viz.originY - 22);

                            // Point B
                            var sxB = viz.originX + snapB * viz.scale;
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.arc(sxB, viz.originY, 10, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.fillText('B = ' + snapB, sxB, viz.originY - 22);

                            // Distance between A and B
                            var dist = Math.abs(snapA - snapB);
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('A 与 B 的距离 = |' + snapA + ' - (' + snapB + ')| = ' + dist.toFixed(2), viz.width / 2, viz.originY + 70);

                            // Comparison
                            ctx.fillStyle = viz.colors.purple;
                            var comp = snapA > snapB ? 'A > B（A 在 B 右边）' : (snapA < snapB ? 'A < B（A 在 B 左边）' : 'A = B');
                            ctx.fillText(comp, viz.width / 2, viz.originY + 95);

                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '数轴的三要素是什么？如果一条直线只标了原点和正方向，它能称为数轴吗？',
                    hint: '回忆数轴的定义，三个要素缺一不可。',
                    solution: '数轴的三要素是：原点、正方向、单位长度。如果缺少单位长度，就不能确定点与数的对应关系，因此不能称为数轴。'
                },
                {
                    question: '在数轴上，点 A 表示 \\(-2\\)，点 B 表示 \\(3\\)。A 和 B 之间的距离是多少个单位长度？',
                    hint: '数轴上两点间的距离 = 两数之差的绝对值。',
                    solution: '距离 \\(= |3 - (-2)| = |3 + 2| = 5\\) 个单位长度。'
                },
                {
                    question: '在数轴上，哪些整数到原点的距离不超过 3？',
                    hint: '"到原点的距离不超过 3"即 \\(|x| \\leq 3\\)。',
                    solution: '满足条件的整数有 \\(-3, -2, -1, 0, 1, 2, 3\\)，共 7 个。'
                },
                {
                    question: '用 \\(<\\) 号把下列各数从小到大排列：\\(-4, \\; 2, \\; 0, \\; -1, \\; 3.5\\)。',
                    hint: '在数轴上从左到右排列即可。负数在左，正数在右。',
                    solution: '\\(-4 < -1 < 0 < 2 < 3.5\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 相反数与绝对值
        // ============================================================
        {
            id: 'sec-opposite-absolute',
            title: '相反数与绝对值',
            content: `
<h2>相反数与绝对值</h2>

<p>观察数轴上的 \\(3\\) 和 \\(-3\\)：它们分别位于原点两侧，到原点的距离都是 3 个单位长度。这样的一对数有一个专门的名字——<strong>相反数</strong>。而"到原点的距离"这个概念，则引出另一个极为重要的工具——<strong>绝对值</strong>。</p>

<div class="env-block definition">
    <div class="env-title">定义 0.4 — 相反数</div>
    <div class="env-body">
        <p>如果两个数只有符号不同，那么称其中一个是另一个的<strong>相反数</strong>（opposite number）。</p>
        <p>数 \\(a\\) 的相反数记作 \\(-a\\)。特别地，\\(0\\) 的相反数是 \\(0\\) 本身。</p>
        <p>互为相反数的两个数之和为零：\\(a + (-a) = 0\\)。</p>
        <p>在数轴上，互为相反数的两个点<strong>关于原点对称</strong>。</p>
    </div>
</div>

<p>需要特别注意的是，"\\(-a\\)"并不总是负数！当 \\(a\\) 本身是负数时，\\(-a\\) 反而是正数。例如 \\(a = -3\\) 时，\\(-a = -(-3) = 3 > 0\\)。符号"\\(-\\)"在这里表示"取相反数"的操作，而不是"负号"。</p>

<div class="env-block definition">
    <div class="env-title">定义 0.5 — 绝对值</div>
    <div class="env-body">
        <p>数轴上表示数 \\(a\\) 的点与原点之间的<strong>距离</strong>，叫做 \\(a\\) 的<strong>绝对值</strong>（absolute value），记作 \\(|a|\\)。</p>
        <p>用分段函数表示：</p>
        <p>\\[|a| = \\begin{cases} a, & \\text{若 } a > 0 \\\\ 0, & \\text{若 } a = 0 \\\\ -a, & \\text{若 } a < 0 \\end{cases}\\]</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 0.3 — 求绝对值</div>
    <div class="env-body">
        <p>（1）\\(|7| = 7\\)（正数的绝对值等于它本身）</p>
        <p>（2）\\(|-4.5| = 4.5\\)（负数的绝对值等于它的相反数）</p>
        <p>（3）\\(|0| = 0\\)</p>
        <p>（4）\\(\\left|-\\frac{2}{3}\\right| = \\frac{2}{3}\\)</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意</div>
    <div class="env-body">
        <p>（1）绝对值的结果一定是<strong>非负数</strong>：\\(|a| \\geq 0\\) 恒成立。</p>
        <p>（2）不要混淆 \\(-a\\) 的含义：它不一定是负数。当 \\(a < 0\\) 时，\\(-a > 0\\)。所以 \\(|-5| = -(-5) = 5\\) 是合理的。</p>
        <p>（3）如果 \\(|a| = |b|\\)，不能直接得出 \\(a = b\\)，也可能 \\(a = -b\\)。</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">性质 0.2 — 绝对值的基本性质</div>
    <div class="env-body">
        <p>（1）<strong>非负性</strong>：\\(|a| \\geq 0\\)，且 \\(|a| = 0\\) 当且仅当 \\(a = 0\\)。</p>
        <p>（2）<strong>对称性</strong>：\\(|a| = |-a|\\)（互为相反数的绝对值相等）。</p>
        <p>（3）<strong>乘积性</strong>：\\(|a \\cdot b| = |a| \\cdot |b|\\)。</p>
        <p>（4）<strong>三角不等式</strong>：\\(|a + b| \\leq |a| + |b|\\)。</p>
    </div>
</div>

<p>利用绝对值，数轴上两点间的距离公式变得十分简洁：表示数 \\(a\\) 的点与表示数 \\(b\\) 的点之间的距离等于 \\(|a - b|\\)。这个公式将在方程和不等式的学习中反复出现。</p>

<div class="env-block example">
    <div class="env-title">例 0.4 — 绝对值的应用</div>
    <div class="env-body">
        <p>（1）若 \\(|x| = 5\\)，则 \\(x = 5\\) 或 \\(x = -5\\)。</p>
        <p>（2）比较 \\(-3\\) 和 \\(-7\\) 的大小：\\(|-3| = 3 < 7 = |-7|\\)，两个负数中绝对值小的反而大，所以 \\(-3 > -7\\)。</p>
        <p>（3）若 \\(|a - 3| + |b + 2| = 0\\)，因为两个非负数之和为 0，所以 \\(a - 3 = 0\\) 且 \\(b + 2 = 0\\)，即 \\(a = 3, \\; b = -2\\)。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-abs-value-a"></div>
`,
            visualizations: [
                {
                    id: 'viz-abs-value-a',
                    title: '绝对值与相反数的几何意义',
                    description: '拖拽蓝色的点 A，观察它的相反数 -A 和绝对值 |A| 在数轴上的关系。注意它们到原点的距离始终相等。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 50, originY: 160 });
                        var pt = viz.addDraggable('ptA', 3, 0, viz.colors.blue, 10);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            pt.y = 0;
                            var val = Math.round(pt.x * 4) / 4;
                            var absVal = Math.abs(val);
                            var oppVal = -val;

                            // Number line
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(20, viz.originY);
                            ctx.lineTo(viz.width - 20, viz.originY);
                            ctx.stroke();

                            // Arrow
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath();
                            ctx.moveTo(viz.width - 20, viz.originY);
                            ctx.lineTo(viz.width - 30, viz.originY - 6);
                            ctx.lineTo(viz.width - 30, viz.originY + 6);
                            ctx.closePath();
                            ctx.fill();

                            // Ticks
                            var minX = Math.ceil(-viz.originX / viz.scale);
                            var maxX = Math.floor((viz.width - viz.originX) / viz.scale);
                            for (var i = minX; i <= maxX; i++) {
                                var sx = viz.originX + i * viz.scale;
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(sx, viz.originY - 6);
                                ctx.lineTo(sx, viz.originY + 6);
                                ctx.stroke();
                                ctx.fillStyle = (i === 0) ? viz.colors.white : viz.colors.text;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(i, sx, viz.originY + 22);
                            }

                            // Origin marker
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('原点', viz.originX, viz.originY + 36);

                            // Point A (blue, draggable)
                            var sxA = viz.originX + val * viz.scale;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath();
                            ctx.arc(sxA, viz.originY, 10, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('A = ' + val, sxA, viz.originY - 22);

                            // Opposite point -A (orange)
                            var sxOpp = viz.originX + oppVal * viz.scale;
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.arc(sxOpp, viz.originY, 8, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.fillText('-A = ' + oppVal, sxOpp, viz.originY - 22);

                            // Distance bracket from A to origin
                            var bracketY1 = viz.originY + 48;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, bracketY1);
                            ctx.lineTo(sxA, bracketY1);
                            ctx.stroke();
                            // End caps
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, bracketY1 - 5);
                            ctx.lineTo(viz.originX, bracketY1 + 5);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(sxA, bracketY1 - 5);
                            ctx.lineTo(sxA, bracketY1 + 5);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('|A| = ' + absVal, (viz.originX + sxA) / 2, bracketY1 - 10);

                            // Distance bracket from -A to origin
                            var bracketY2 = bracketY1 + 30;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, bracketY2);
                            ctx.lineTo(sxOpp, bracketY2);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, bracketY2 - 5);
                            ctx.lineTo(viz.originX, bracketY2 + 5);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(sxOpp, bracketY2 - 5);
                            ctx.lineTo(sxOpp, bracketY2 + 5);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('|-A| = ' + absVal, (viz.originX + sxOpp) / 2, bracketY2 - 10);

                            // Symmetry arrow (curved double arrow between A and -A above the line)
                            if (val !== 0) {
                                var midSx = viz.originX;
                                var symArcY = viz.originY - 55;
                                ctx.strokeStyle = viz.colors.purple + '88';
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([3, 3]);
                                ctx.beginPath();
                                ctx.moveTo(sxA, viz.originY - 15);
                                ctx.quadraticCurveTo(midSx, symArcY - Math.abs(val) * 8, sxOpp, viz.originY - 15);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = viz.colors.purple;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillText('关于原点对称', midSx, symArcY - Math.abs(val) * 4);
                            }

                            // Summary line
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('|A| = |-A| = ' + absVal + '    (到原点的距离相等)', viz.width / 2, bracketY2 + 35);

                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '求下列各数的相反数：\\(5, \\; -3, \\; 0, \\; -\\frac{7}{2}\\)。',
                    hint: '相反数就是改变符号，0 的相反数是它本身。',
                    solution: '\\(5\\) 的相反数是 \\(-5\\)；\\(-3\\) 的相反数是 \\(3\\)；\\(0\\) 的相反数是 \\(0\\)；\\(-\\frac{7}{2}\\) 的相反数是 \\(\\frac{7}{2}\\)。'
                },
                {
                    question: '求下列各数的绝对值：\\(|-8|, \\; |3.14|, \\; |0|, \\; \\left|-\\frac{5}{6}\\right|\\)。',
                    hint: '负数的绝对值等于它的相反数，正数的绝对值等于它本身。',
                    solution: '\\(|-8| = 8\\)，\\(|3.14| = 3.14\\)，\\(|0| = 0\\)，\\(\\left|-\\frac{5}{6}\\right| = \\frac{5}{6}\\)。'
                },
                {
                    question: '已知 \\(|x| = 5\\)，求 \\(x\\) 的值。',
                    hint: '绝对值等于 5 意味着到原点的距离为 5，数轴上有两个这样的点。',
                    solution: '\\(x = 5\\) 或 \\(x = -5\\)。因为 \\(|5| = 5\\) 且 \\(|-5| = 5\\)。'
                },
                {
                    question: '比较大小：\\(-3\\) 和 \\(-7\\)；\\(-0.5\\) 和 \\(-\\frac{1}{3}\\)。',
                    hint: '两个负数比大小，绝对值大的反而小。',
                    solution: '\\(|-3| = 3 < 7 = |-7|\\)，所以 \\(-3 > -7\\)。\\(|-0.5| = 0.5 > \\frac{1}{3} = \\left|-\\frac{1}{3}\\right|\\)，所以 \\(-0.5 < -\\frac{1}{3}\\)。'
                },
                {
                    question: '若 \\(|a - 3| + |b + 2| = 0\\)，求 \\(a\\) 和 \\(b\\) 的值。',
                    hint: '两个非负数之和等于 0，则每个都必须等于 0。',
                    solution: '\\(|a-3| \\geq 0\\) 且 \\(|b+2| \\geq 0\\)，它们的和为 0 当且仅当 \\(|a-3| = 0\\) 且 \\(|b+2| = 0\\)。所以 \\(a = 3\\)，\\(b = -2\\)。'
                }
            ]
        },

        // ============================================================
        // Section 3: 有理数的加减
        // ============================================================
        {
            id: 'sec-add-subtract',
            title: '有理数的加减',
            content: `
<h2>有理数的加减</h2>

<p>有了正数、负数和绝对值的概念，我们来研究有理数的加法和减法运算。理解加法的关键在于数轴：加一个正数就是向右移动，加一个负数就是向左移动。</p>

<div class="env-block definition">
    <div class="env-title">定义 0.6 — 有理数加法法则</div>
    <div class="env-body">
        <p>（1）<strong>同号相加</strong>：取相同的符号，并把绝对值相加。</p>
        <p>\\[(-3) + (-5) = -(3 + 5) = -8\\]</p>
        <p>（2）<strong>异号相加</strong>：取绝对值较大的加数的符号，并用较大的绝对值减去较小的绝对值。</p>
        <p>\\[(-7) + 4 = -(7 - 4) = -3\\]</p>
        <p>（3）互为相反数的两个数相加得 \\(0\\)；任何数与 \\(0\\) 相加仍得这个数。</p>
    </div>
</div>

<p>加法法则可以用一句口诀概括：<strong>同号加绝对值取同号，异号减绝对值取大号</strong>。</p>

<div class="env-block example">
    <div class="env-title">例 0.5 — 有理数加法</div>
    <div class="env-body">
        <p>（1）\\((-3) + (-9) = -(3+9) = -12\\)（同为负号，绝对值相加，取负号）</p>
        <p>（2）\\((-5) + 8 = +(8-5) = 3\\)（异号，\\(|8| > |-5|\\)，取正号）</p>
        <p>（3）\\(6 + (-6) = 0\\)（互为相反数，和为零）</p>
        <p>（4）\\(0 + (-4) = -4\\)（零加任何数等于那个数）</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">性质 0.3 — 加法运算律</div>
    <div class="env-body">
        <p>有理数加法满足：</p>
        <p>（1）<strong>交换律</strong>：\\(a + b = b + a\\)</p>
        <p>（2）<strong>结合律</strong>：\\((a + b) + c = a + (b + c)\\)</p>
        <p>利用这两条运算律，在多个数相加时可以调整顺序，使计算更简便。常见的技巧包括：凑整、把互为相反数的数先相加、把同号的数先相加。</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">定义 0.7 — 有理数减法法则</div>
    <div class="env-body">
        <p>减去一个数，等于加上这个数的<strong>相反数</strong>：</p>
        <p>\\[a - b = a + (-b)\\]</p>
        <p>这条法则将减法转化为加法，使得加减混合运算可以全部统一为加法。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 0.6 — 有理数减法与混合运算</div>
    <div class="env-body">
        <p>（1）\\(5 - 8 = 5 + (-8) = -(8 - 5) = -3\\)</p>
        <p>（2）\\(-3 - (-7) = -3 + 7 = +(7 - 3) = 4\\)</p>
        <p>（3）\\(0 - (-5) = 0 + 5 = 5\\)</p>
        <p>（4）\\(9 - (-4) + (-7) - 5 = 9 + 4 + (-7) + (-5) = 13 + (-12) = 1\\)</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 数轴上的加减法</div>
    <div class="env-body">
        <p>在数轴上做加法：从起点出发，加正数向右走，加负数向左走。减法可以先转化为加法再操作：减正数相当于加负数（向左走），减负数相当于加正数（向右走）。下面的可视化让你亲手体验这个过程。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 0.7 — 简便运算</div>
    <div class="env-body">
        <p>计算 \\(25 + (-38) + (-25) + 18\\)。</p>
        <p><strong>解</strong>：利用交换律和结合律，把互为相反数的数和同号的数归组：</p>
        <p>\\[= [25 + (-25)] + [(-38) + 18]\\]</p>
        <p>\\[= 0 + (-20) = -20\\]</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-add-subtract-a"></div>
`,
            visualizations: [
                {
                    id: 'viz-add-subtract-a',
                    title: '数轴上的加减法动画',
                    description: '调整加数 a 和 b，观察在数轴上如何从 a 出发，"走到"结果 a + b。绿色箭头表示向右（加正数），红色表示向左（加负数）。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originY: 170 });
                        var params = { a: 3, b: -5 };

                        VizEngine.createSlider(controls, 'a', -8, 8, 3, 1, function(v) { params.a = v; });
                        VizEngine.createSlider(controls, 'b', -8, 8, -5, 1, function(v) { params.b = v; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var a = params.a;
                            var b = params.b;
                            var result = a + b;

                            // Number line
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(20, viz.originY);
                            ctx.lineTo(viz.width - 20, viz.originY);
                            ctx.stroke();

                            // Arrow head
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath();
                            ctx.moveTo(viz.width - 20, viz.originY);
                            ctx.lineTo(viz.width - 30, viz.originY - 6);
                            ctx.lineTo(viz.width - 30, viz.originY + 6);
                            ctx.closePath();
                            ctx.fill();

                            // Ticks
                            var minX = Math.ceil(-viz.originX / viz.scale);
                            var maxX = Math.floor((viz.width - viz.originX) / viz.scale);
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var i = minX; i <= maxX; i++) {
                                var sx = viz.originX + i * viz.scale;
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(sx, viz.originY - 5);
                                ctx.lineTo(sx, viz.originY + 5);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(i, sx, viz.originY + 20);
                            }

                            // Starting point a (blue dot)
                            var sxA = viz.originX + a * viz.scale;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath();
                            ctx.arc(sxA, viz.originY, 8, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.fillText('a = ' + a, sxA, viz.originY - 50);

                            // Curved arrow from a to result
                            var sxR = viz.originX + result * viz.scale;
                            var arcY = viz.originY - 30;
                            var arcColor = b >= 0 ? viz.colors.green : viz.colors.red;
                            ctx.strokeStyle = arcColor;
                            ctx.lineWidth = 2;
                            var midSx = (sxA + sxR) / 2;
                            var curveH = Math.abs(b) * 3 + 15;
                            ctx.beginPath();
                            ctx.moveTo(sxA, arcY);
                            ctx.quadraticCurveTo(midSx, arcY - curveH, sxR, arcY);
                            ctx.stroke();

                            // Arrowhead on the curve
                            var arrowDir = b >= 0 ? 1 : -1;
                            ctx.fillStyle = arcColor;
                            ctx.beginPath();
                            ctx.moveTo(sxR, arcY);
                            ctx.lineTo(sxR - arrowDir * 8, arcY - 8);
                            ctx.lineTo(sxR - arrowDir * 8, arcY + 4);
                            ctx.closePath();
                            ctx.fill();

                            // Label on the arc
                            ctx.fillStyle = arcColor;
                            ctx.font = '13px -apple-system,sans-serif';
                            var bLabel = b >= 0 ? '+' + b : '' + b;
                            ctx.fillText(bLabel, midSx, arcY - curveH - 5);

                            // Result point (orange dot)
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.arc(sxR, viz.originY, 8, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.fillText('结果 = ' + result, sxR, viz.originY + 42);

                            // Formula
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var bStr = b >= 0 ? '+ ' + b : '+ (' + b + ')';
                            ctx.fillText(a + ' ' + bStr + ' = ' + result, viz.width / 2, viz.height - 30);

                            // Direction hint
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '12px -apple-system,sans-serif';
                            if (b > 0) {
                                ctx.fillText('加正数 → 向右移动 ' + b + ' 步', viz.width / 2, viz.height - 10);
                            } else if (b < 0) {
                                ctx.fillText('加负数 → 向左移动 ' + Math.abs(b) + ' 步', viz.width / 2, viz.height - 10);
                            } else {
                                ctx.fillText('加零 → 不移动', viz.width / 2, viz.height - 10);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '计算：\\((-15) + 8\\)',
                    hint: '异号相加，绝对值大的取符号，用大减小。',
                    solution: '\\(|-15| = 15 > |8| = 8\\)，取负号：\\((-15) + 8 = -(15 - 8) = -7\\)。'
                },
                {
                    question: '计算：\\((-6) + (-11)\\)',
                    hint: '同号相加，取相同符号，绝对值相加。',
                    solution: '\\((-6) + (-11) = -(6 + 11) = -17\\)。'
                },
                {
                    question: '计算：\\(9 - (-4) + (-7) - 5\\)',
                    hint: '先把减法全部转化为加法。',
                    solution: '\\(9 - (-4) + (-7) - 5 = 9 + 4 + (-7) + (-5)\\)。正数之和 \\(= 9 + 4 = 13\\)，负数之和 \\(= (-7) + (-5) = -12\\)，最终 \\(13 + (-12) = 1\\)。'
                },
                {
                    question: '用简便方法计算：\\((-99) + 35 + (-1) + 65\\)',
                    hint: '观察哪些数可以凑整或互为相反数。',
                    solution: '\\(= [(-99) + (-1)] + [35 + 65] = (-100) + 100 = 0\\)。'
                },
                {
                    question: '某地凌晨气温 \\(-5°C\\)，上午升高 \\(8°C\\)，下午降低 \\(3°C\\)，晚上又降低 \\(6°C\\)。求晚上的气温。',
                    hint: '升高记为加正数，降低记为加负数。',
                    solution: '\\(-5 + 8 + (-3) + (-6) = (-5 + 8) + (-3 - 6) = 3 + (-9) = -6°C\\)。'
                }
            ]
        },

        // ============================================================
        // Section 4: 有理数的乘除与乘方
        // ============================================================
        {
            id: 'sec-multiply-divide-power',
            title: '有理数的乘除与乘方',
            content: `
<h2>有理数的乘除与乘方</h2>

<p>掌握了加减法之后，我们来学习有理数的乘法、除法和乘方运算。乘法的符号法则是有理数运算中最关键的新规则。</p>

<div class="env-block definition">
    <div class="env-title">定义 0.8 — 有理数乘法法则</div>
    <div class="env-body">
        <p>两数相乘：</p>
        <p>（1）<strong>同号得正，异号得负</strong>，并把绝对值相乘。</p>
        <p>（2）任何数与 \\(0\\) 相乘，都得 \\(0\\)。</p>
        <p>\\[(-3) \\times (-5) = +(3 \\times 5) = 15 \\quad \\text{(同号得正)}\\]</p>
        <p>\\[(-4) \\times 6 = -(4 \\times 6) = -24 \\quad \\text{(异号得负)}\\]</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 为什么"负负得正"？</div>
    <div class="env-body">
        <p>想象你在看录像。正常播放是"正方向"，倒退播放是"负方向"。一个人向前走（正），正常播放看到他前进（正 \\(\\times\\) 正 = 正）。一个人后退（负），正常播放看到他后退（正 \\(\\times\\) 负 = 负）。一个人后退（负），倒退播放看起来像在前进（负 \\(\\times\\) 负 = 正）！</p>
        <p>另一种理解：\\((-1) \\times (-1)\\) 应该等于多少？由于 \\((-1) \\times 0 = 0\\)，而 \\(0 = 1 + (-1)\\)，所以 \\((-1) \\times [1 + (-1)] = (-1) \\times 1 + (-1) \\times (-1) = -1 + (-1)\\times(-1) = 0\\)，因此 \\((-1) \\times (-1) = 1\\)。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 0.8 — 有理数乘法</div>
    <div class="env-body">
        <p>（1）\\((-6) \\times 4 = -(6 \\times 4) = -24\\)（异号得负）</p>
        <p>（2）\\((-2) \\times (-3) \\times (-5) = ?\\)</p>
        <p>先算前两个：\\((-2) \\times (-3) = 6\\)，再算 \\(6 \\times (-5) = -30\\)。</p>
        <p>规律：三个负因数（奇数个负号），结果为负。</p>
        <p>（3）\\((-1) \\times (-1) \\times (-1) \\times (-1) = 1\\)（四个负号，偶数个，结果为正）</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">性质 0.4 — 乘法运算律</div>
    <div class="env-body">
        <p>有理数乘法满足：</p>
        <p>（1）<strong>交换律</strong>：\\(a \\times b = b \\times a\\)</p>
        <p>（2）<strong>结合律</strong>：\\((a \\times b) \\times c = a \\times (b \\times c)\\)</p>
        <p>（3）<strong>分配律</strong>：\\(a \\times (b + c) = a \\times b + a \\times c\\)</p>
        <p>分配律在有理数乘法中尤为实用，它是简便运算和代数式展开的基础。</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意 — 多个数相乘的符号</div>
    <div class="env-body">
        <p>多个非零有理数相乘时，只需数<strong>负因数的个数</strong>：</p>
        <p>负因数个数为<strong>偶数</strong>（包括 0 个），乘积为<strong>正</strong>；</p>
        <p>负因数个数为<strong>奇数</strong>，乘积为<strong>负</strong>。</p>
        <p>如果有一个因数为 0，则乘积为 0。</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">定义 0.9 — 有理数除法法则</div>
    <div class="env-body">
        <p>除以一个不等于 \\(0\\) 的数，等于乘以这个数的<strong>倒数</strong>：</p>
        <p>\\[a \\div b = a \\times \\frac{1}{b} \\quad (b \\neq 0)\\]</p>
        <p>除法的符号法则与乘法相同：同号得正，异号得负。</p>
        <p>\\(0\\) 不能作除数！（\\(0\\) 可以被除）</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">定义 0.10 — 乘方</div>
    <div class="env-body">
        <p>求 \\(n\\) 个相同因数 \\(a\\) 的乘积的运算叫做<strong>乘方</strong>（power）：</p>
        <p>\\[a^n = \\underbrace{a \\times a \\times \\cdots \\times a}_{n \\text{ 个 } a}\\]</p>
        <p>其中 \\(a\\) 叫做<strong>底数</strong>（base），\\(n\\) 叫做<strong>指数</strong>（exponent），运算结果 \\(a^n\\) 叫做<strong>幂</strong>（power）。</p>
        <p>特别地，\\(a^1 = a\\)。</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">注意 — \\((-3)^2\\) 与 \\(-3^2\\) 的区别</div>
    <div class="env-body">
        <p>（1）\\((-3)^2 = (-3) \\times (-3) = 9\\)。底数是 \\(-3\\)，括号内的负号参与乘方。</p>
        <p>（2）\\(-3^2 = -(3^2) = -(3 \\times 3) = -9\\)。底数是 \\(3\\)，先算乘方再取负号。</p>
        <p>两者差了一个负号！括号的位置至关重要。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 0.9 — 乘方与混合运算</div>
    <div class="env-body">
        <p>（1）\\((-2)^3 = (-2) \\times (-2) \\times (-2) = -8\\)（底数为负，指数为奇数，结果为负）</p>
        <p>（2）\\((-2)^4 = 16\\)（底数为负，指数为偶数，结果为正）</p>
        <p>（3）混合运算：\\((-2)^3 \\times 3 - (-4)^2 \\div 2\\)</p>
        <p>先算乘方：\\((-2)^3 = -8\\)，\\((-4)^2 = 16\\)。</p>
        <p>再算乘除：\\((-8) \\times 3 = -24\\)，\\(16 \\div 2 = 8\\)。</p>
        <p>最后算加减：\\(-24 - 8 = -32\\)。</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">有理数混合运算的顺序</div>
    <div class="env-body">
        <p>（1）先算<strong>乘方</strong>，再算<strong>乘除</strong>，最后算<strong>加减</strong>。</p>
        <p>（2）同级运算，从左到右依次进行。</p>
        <p>（3）如果有括号，先算小括号，再算中括号，最后算大括号。</p>
        <p>口诀：<strong>方、乘除、加减</strong>（"方"即乘方）。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-multiply-power-a"></div>
`,
            visualizations: [
                {
                    id: 'viz-multiply-power-a',
                    title: '乘法符号规则与乘方探索',
                    description: '调整底数和指数，观察乘方的逐步计算过程和正负规律。底数为负时，注意指数的奇偶性如何决定结果的正负。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: 280, originY: 250 });
                        var params = { base: -2, exp: 3 };

                        VizEngine.createSlider(controls, '底数 a', -5, 5, -2, 1, function(v) { params.base = v; });
                        VizEngine.createSlider(controls, '指数 n', 1, 6, 3, 1, function(v) { params.exp = v; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var a = params.base;
                            var n = params.exp;

                            // Compute power step by step
                            var steps = [];
                            var running = 1;
                            for (var i = 0; i < n; i++) {
                                running *= a;
                                steps.push(running);
                            }
                            var result = steps[steps.length - 1];

                            // Title: a^n = result
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 20px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var baseStr = a < 0 ? '(' + a + ')' : '' + a;
                            ctx.fillText(baseStr + '^' + n + ' = ' + result, viz.width / 2, 35);

                            // Sign rule reference box
                            var boxX = 40;
                            var boxY = 55;
                            ctx.fillStyle = '#1a1a40';
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.roundRect(boxX, boxY, 210, 85, 8);
                            ctx.fill();
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.purple;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('乘法符号规则：', boxX + 10, boxY + 20);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('(+) x (+) = (+)  同号得正', boxX + 10, boxY + 38);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('(+) x (-) = (-)  异号得负', boxX + 10, boxY + 53);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('(-) x (+) = (-)  异号得负', boxX + 10, boxY + 68);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('(-) x (-) = (+)  同号得正', boxX + 10, boxY + 83);

                            // Step-by-step multiplication
                            var stepY = 160;
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('逐步计算过程：', viz.width / 2, stepY);

                            var colW = Math.min(80, (viz.width - 80) / n);
                            var startX = (viz.width - colW * n) / 2;
                            for (var i = 0; i < n; i++) {
                                var cx = startX + colW * i + colW / 2;
                                var stepVal = steps[i];
                                var color = stepVal >= 0 ? viz.colors.green : viz.colors.red;

                                // Step box
                                ctx.fillStyle = color + '22';
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.roundRect(cx - 32, stepY + 15, 64, 55, 6);
                                ctx.fill();
                                ctx.stroke();

                                // Step label
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('第' + (i + 1) + '步', cx, stepY + 30);

                                // Step value
                                ctx.fillStyle = color;
                                ctx.font = 'bold 16px -apple-system,sans-serif';
                                ctx.fillText(stepVal, cx, stepY + 55);
                            }

                            // Multiplication arrows between steps
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            for (var i = 0; i < n - 1; i++) {
                                var cx = startX + colW * i + colW / 2 + colW / 2;
                                ctx.fillText('x' + a, cx, stepY + 83);
                            }

                            // Parity rule for negative base
                            if (a < 0) {
                                var ruleY = stepY + 105;
                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                if (n % 2 === 0) {
                                    ctx.fillStyle = viz.colors.green;
                                    ctx.fillText('底数为负，指数 ' + n + ' 为偶数 → 结果为正 (' + result + ')', viz.width / 2, ruleY);
                                } else {
                                    ctx.fillStyle = viz.colors.red;
                                    ctx.fillText('底数为负，指数 ' + n + ' 为奇数 → 结果为负 (' + result + ')', viz.width / 2, ruleY);
                                }
                            } else if (a > 0) {
                                var ruleY = stepY + 105;
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('底数为正 → 结果始终为正 (' + result + ')', viz.width / 2, ruleY);
                            } else {
                                var ruleY = stepY + 105;
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('底数为 0 → 结果为 0', viz.width / 2, ruleY);
                            }

                            // Visual sign pattern bar
                            var barY = viz.height - 55;
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('各步正负交替：', viz.width / 2, barY - 8);

                            for (var i = 0; i < n; i++) {
                                var cx = startX + colW * i + colW / 2;
                                var color = steps[i] >= 0 ? viz.colors.green : viz.colors.red;
                                ctx.fillStyle = color + '88';
                                ctx.fillRect(cx - 12, barY, 24, 20);
                                ctx.fillStyle = color;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText(steps[i] >= 0 ? '+' : '-', cx, barY + 35);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '计算：\\((-4) \\times 5 \\times (-2)\\)',
                    hint: '先数负因数的个数，决定结果的正负，再计算绝对值的乘积。',
                    solution: '有 2 个负因数（偶数个），结果为正。\\((-4) \\times 5 \\times (-2) = +(4 \\times 5 \\times 2) = 40\\)。'
                },
                {
                    question: '计算 \\((-3)^4\\) 和 \\(-3^4\\)，比较它们的结果。',
                    hint: '\\((-3)^4\\) 的底数是 \\(-3\\)；\\(-3^4\\) 是先算 \\(3^4\\) 再取负号。',
                    solution: '\\((-3)^4 = (-3)\\times(-3)\\times(-3)\\times(-3) = 81\\)（偶数次幂为正）。\\(-3^4 = -(3^4) = -81\\)（先算幂再取负）。两者符号相反。'
                },
                {
                    question: '计算：\\((-2)^3 \\times 3 - (-4)^2 \\div 2\\)',
                    hint: '运算顺序：先乘方，再乘除，最后加减。',
                    solution: '\\((-2)^3 = -8\\)，\\((-4)^2 = 16\\)。原式 \\(= (-8) \\times 3 - 16 \\div 2 = -24 - 8 = -32\\)。'
                },
                {
                    question: '已知 \\(a = -2\\)，\\(b = 3\\)，求 \\(a^2 b - ab^2\\) 的值。',
                    hint: '可以直接代入，也可以先提取公因式 \\(ab\\)。',
                    solution: '方法一（代入）：\\((-2)^2 \\times 3 - (-2) \\times 3^2 = 4 \\times 3 - (-2) \\times 9 = 12 + 18 = 30\\)。方法二（提公因式）：\\(ab(a-b) = (-2)(3)(-2-3) = (-6)(-5) = 30\\)。'
                },
                {
                    question: '\\((-1)^{2025}\\) 等于多少？\\((-1)^{2026}\\) 呢？由此你能总结出什么规律？',
                    hint: '\\(-1\\) 的幂只有两种结果。关键看指数的奇偶性。',
                    solution: '\\((-1)^{2025} = -1\\)（2025 是奇数，奇数次幂为负）。\\((-1)^{2026} = 1\\)（2026 是偶数，偶数次幂为正）。规律：\\((-1)^n\\) 在 \\(n\\) 为偶数时等于 1，\\(n\\) 为奇数时等于 \\(-1\\)。'
                }
            ]
        }
    ]
});
