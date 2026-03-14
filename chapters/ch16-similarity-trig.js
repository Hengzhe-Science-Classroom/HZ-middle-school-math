// === Chapter 16: 相似与三角函数 (Similarity & Trigonometry) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch16',
    number: 16,
    title: '相似与三角函数',
    subtitle: '比例、相似与锐角三角函数',
    sections: [
        // ============================================================
        // Section 1: 相似三角形条件与比例
        // ============================================================
        {
            id: 'sec-similarity',
            title: '相似三角形条件与比例',
            content: `
<h2>相似三角形条件与比例</h2>

<h3>比例线段</h3>

<p>在学习全等三角形时，我们关注的是"完全相同"的图形。但在现实中，放大照片、缩小地图、制作模型，都是保持形状不变而改变大小。这种"形状相同、大小不同"的关系，就是<strong>相似</strong>。相似的核心工具是<strong>比例</strong>。</p>

<div class="env-block definition"><div class="env-title">定义 16.1 比例线段</div><div class="env-body">
<p>如果四条线段 \\(a, b, c, d\\) 满足</p>
\\[\\frac{a}{b} = \\frac{c}{d}\\]
<p>则称这四条线段是<strong>成比例线段</strong>（简称比例线段）。其中 \\(a\\) 与 \\(d\\) 叫做<strong>外项</strong>，\\(b\\) 与 \\(c\\) 叫做<strong>内项</strong>。</p>
<p>等价形式：\\(ad = bc\\)（交叉相乘）。</p>
</div></div>

<p>比例有几个重要的变换性质。设 \\(\\frac{a}{b} = \\frac{c}{d}\\)，则：</p>
<ul>
<li><strong>合比性质</strong>：\\(\\frac{a+b}{b} = \\frac{c+d}{d}\\)</li>
<li><strong>等比性质</strong>：\\(\\frac{a}{b} = \\frac{c}{d} = \\frac{a+c}{b+d}\\)（当 \\(b+d \\neq 0\\)）</li>
</ul>

<h3>相似三角形的定义</h3>

<div class="env-block definition"><div class="env-title">定义 16.2 相似三角形</div><div class="env-body">
<p>如果两个三角形的<strong>对应角相等</strong>，<strong>对应边成比例</strong>，则这两个三角形<strong>相似</strong>，记作 \\(\\triangle ABC \\sim \\triangle A'B'C'\\)。</p>
<p>即：\\(\\angle A = \\angle A'\\)，\\(\\angle B = \\angle B'\\)，\\(\\angle C = \\angle C'\\)，且</p>
\\[\\frac{AB}{A'B'} = \\frac{BC}{B'C'} = \\frac{AC}{A'C'} = k\\]
<p>其中 \\(k\\) 叫做<strong>相似比</strong>（也称缩放因子）。当 \\(k = 1\\) 时，两三角形全等。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>全等是相似的特殊情况。相似就像"等比缩放"：用复印机将一个三角形放大或缩小，得到的新三角形与原来的三角形相似。角度不变，边长按同一比例伸缩。</p>
</div></div>

<h3>相似三角形的判定</h3>

<div class="env-block theorem"><div class="env-title">定理 16.1 AA 判定</div><div class="env-body">
<p>如果两个三角形有<strong>两组角分别相等</strong>，则这两个三角形相似。</p>
<p>即：\\(\\angle A = \\angle A'\\)，\\(\\angle B = \\angle B'\\) \\(\\Rightarrow\\) \\(\\triangle ABC \\sim \\triangle A'B'C'\\)。</p>
<p>（因为三角形内角和为 \\(180°\\)，两角确定则第三角也确定。）</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 16.2 SAS 判定</div><div class="env-body">
<p>如果两个三角形有<strong>两组对应边成比例</strong>，且<strong>夹角相等</strong>，则这两个三角形相似。</p>
<p>即：\\(\\frac{AB}{A'B'} = \\frac{AC}{A'C'}\\) 且 \\(\\angle A = \\angle A'\\) \\(\\Rightarrow\\) \\(\\triangle ABC \\sim \\triangle A'B'C'\\)。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 16.3 SSS 判定</div><div class="env-body">
<p>如果两个三角形<strong>三组对应边成比例</strong>，则这两个三角形相似。</p>
<p>即：\\(\\frac{AB}{A'B'} = \\frac{BC}{B'C'} = \\frac{AC}{A'C'}\\) \\(\\Rightarrow\\) \\(\\triangle ABC \\sim \\triangle A'B'C'\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 1 用 AA 判定相似</div><div class="env-body">
<p>在 \\(\\triangle ABC\\) 中，\\(DE \\parallel BC\\)，\\(D\\) 在 \\(AB\\) 上，\\(E\\) 在 \\(AC\\) 上。证明 \\(\\triangle ADE \\sim \\triangle ABC\\)。</p>
<p><strong>证明</strong>：因为 \\(DE \\parallel BC\\)，所以 \\(\\angle ADE = \\angle B\\)（同位角相等），\\(\\angle AED = \\angle C\\)（同位角相等）。</p>
<p>又 \\(\\angle A = \\angle A\\)（公共角）。由 AA 判定，\\(\\triangle ADE \\sim \\triangle ABC\\)。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 16.4 平行线截比例线段</div><div class="env-body">
<p>若 \\(DE \\parallel BC\\)（\\(D\\) 在 \\(AB\\) 上，\\(E\\) 在 \\(AC\\) 上），则</p>
\\[\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC}\\]
<p>即平行于三角形一边的直线截另外两边，所得的三角形与原三角形相似。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 2 利用相似求长度</div><div class="env-body">
<p>在 \\(\\triangle ABC\\) 中，\\(DE \\parallel BC\\)，\\(AD = 3\\)，\\(DB = 5\\)，\\(DE = 6\\)。求 \\(BC\\) 的长。</p>
<p><strong>解</strong>：由 \\(\\triangle ADE \\sim \\triangle ABC\\)，相似比为</p>
\\[k = \\frac{AD}{AB} = \\frac{3}{3+5} = \\frac{3}{8}\\]
<p>所以 \\(\\frac{DE}{BC} = \\frac{3}{8}\\)，即 \\(\\frac{6}{BC} = \\frac{3}{8}\\)，解得 \\(BC = 16\\)。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-similarity-scale"></div>

<h3>相似三角形的性质</h3>

<div class="env-block theorem"><div class="env-title">性质 16.1 相似三角形的度量关系</div><div class="env-body">
<p>若 \\(\\triangle ABC \\sim \\triangle A'B'C'\\)，相似比为 \\(k\\)，则：</p>
<ul>
<li>对应高的比 = 对应中线的比 = 对应角平分线的比 = \\(k\\)</li>
<li>对应周长的比 = \\(k\\)</li>
<li>对应面积的比 = \\(k^2\\)</li>
</ul>
</div></div>

<div class="env-block warning"><div class="env-title">注意</div><div class="env-body">
<p>书写相似时，<strong>对应顶点必须写在对应位置</strong>。\\(\\triangle ABC \\sim \\triangle DEF\\) 意味着 \\(A\\) 对应 \\(D\\)，\\(B\\) 对应 \\(E\\)，\\(C\\) 对应 \\(F\\)。顺序不能随意调换。</p>
<p>面积比是相似比的<strong>平方</strong>，不是相似比本身！若相似比为 \\(1:2\\)，面积比为 \\(1:4\\)，不是 \\(1:2\\)。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-similarity-scale',
                    title: '缩放变换与相似三角形',
                    description: '拖动滑块控制缩放因子 k，观察相似三角形如何等比放大或缩小。对应角始终相等，对应边之比始终为 k。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });
                        var ctx = viz.ctx;
                        var k = 1.5;

                        VizEngine.createSlider(controls, '相似比 k', 0.3, 3.0, 1.5, 0.1, function(v) { k = v; draw(); });

                        // Original triangle vertices
                        var Ax = -4, Ay = -2;
                        var Bx = -1, By = -2;
                        var Cx = -2, Cy = 1;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Original triangle (blue)
                            viz.drawPolygon([[Ax, Ay], [Bx, By], [Cx, Cy]], 'rgba(88,166,255,0.15)', viz.colors.blue, 2);
                            viz.drawPoint(Ax, Ay, viz.colors.blue, 'A', 4);
                            viz.drawPoint(Bx, By, viz.colors.blue, 'B', 4);
                            viz.drawPoint(Cx, Cy, viz.colors.blue, 'C', 4);

                            // Scaled triangle (teal), centered at origin then shifted right
                            var offsetX = 2;
                            var offsetY = -2;
                            var Ax2 = offsetX + (Ax - Ax) * k;
                            var Ay2 = offsetY + (Ay - Ay) * k;
                            var Bx2 = offsetX + (Bx - Ax) * k;
                            var By2 = offsetY + (By - Ay) * k;
                            var Cx2 = offsetX + (Cx - Ax) * k;
                            var Cy2 = offsetY + (Cy - Ay) * k;

                            viz.drawPolygon([[Ax2, Ay2], [Bx2, By2], [Cx2, Cy2]], 'rgba(63,185,160,0.15)', viz.colors.teal, 2);
                            viz.drawPoint(Ax2, Ay2, viz.colors.teal, "A'", 4);
                            viz.drawPoint(Bx2, By2, viz.colors.teal, "B'", 4);
                            viz.drawPoint(Cx2, Cy2, viz.colors.teal, "C'", 4);

                            // Compute side lengths
                            var AB = Math.sqrt((Bx - Ax) * (Bx - Ax) + (By - Ay) * (By - Ay));
                            var BC = Math.sqrt((Cx - Bx) * (Cx - Bx) + (Cy - By) * (Cy - By));
                            var AC = Math.sqrt((Cx - Ax) * (Cx - Ax) + (Cy - Ay) * (Cy - Ay));
                            var AB2 = AB * k;
                            var BC2 = BC * k;
                            var AC2 = AC * k;

                            // Labels
                            viz.screenText('原三角形 (蓝)', 90, 20, viz.colors.blue, 13);
                            viz.screenText('AB = ' + AB.toFixed(1) + '  BC = ' + BC.toFixed(1) + '  AC = ' + AC.toFixed(1), viz.width / 2, viz.height - 40, viz.colors.blue, 11);

                            viz.screenText('相似三角形 (绿)  k = ' + k.toFixed(1), viz.width - 110, 20, viz.colors.teal, 13);
                            viz.screenText("A'B' = " + AB2.toFixed(1) + "  B'C' = " + BC2.toFixed(1) + "  A'C' = " + AC2.toFixed(1), viz.width / 2, viz.height - 22, viz.colors.teal, 11);

                            viz.screenText('面积比 = k² = ' + (k * k).toFixed(2), viz.width / 2, viz.height - 4, viz.colors.orange, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '已知 \\(\\triangle ABC \\sim \\triangle DEF\\)，\\(AB = 6\\)，\\(DE = 9\\)，\\(BC = 8\\)。求 \\(EF\\)。',
                    hint: '先求相似比 \\(k = \\frac{AB}{DE}\\)，然后用 \\(\\frac{BC}{EF} = k\\)。',
                    solution: '相似比 \\(k = \\frac{AB}{DE} = \\frac{6}{9} = \\frac{2}{3}\\)，所以 \\(\\frac{BC}{EF} = \\frac{2}{3}\\)，即 \\(EF = \\frac{3}{2} \\times 8 = 12\\)。'
                },
                {
                    question: '在 \\(\\triangle ABC\\) 中，\\(DE \\parallel BC\\)，\\(AD = 3\\)，\\(DB = 6\\)，\\(DE = 4\\)。求 \\(BC\\)。',
                    hint: '由 \\(DE \\parallel BC\\) 可知 \\(\\triangle ADE \\sim \\triangle ABC\\)，相似比为 \\(\\frac{AD}{AB}\\)。',
                    solution: '\\(AB = AD + DB = 3 + 6 = 9\\)。由 \\(\\triangle ADE \\sim \\triangle ABC\\)，得 \\(\\frac{DE}{BC} = \\frac{AD}{AB} = \\frac{3}{9} = \\frac{1}{3}\\)。所以 \\(BC = 3 \\times 4 = 12\\)。'
                },
                {
                    question: '两个相似三角形的面积比为 \\(4:9\\)，则它们的相似比是多少？对应高之比是多少？',
                    hint: '面积比等于相似比的平方。',
                    solution: '设相似比为 \\(k\\)，则 \\(k^2 = \\frac{4}{9}\\)，所以 \\(k = \\frac{2}{3}\\)。对应高之比也等于相似比 \\(\\frac{2}{3}\\)。'
                },
                {
                    question: '如图，在 \\(\\triangle ABC\\) 中，点 \\(D\\) 在 \\(BC\\) 上，\\(\\angle ADB = \\angle BAC = 90°\\)，\\(AB = 6\\)，\\(BD = 3\\)。求 \\(AD\\) 和 \\(BC\\) 的长。',
                    hint: '找两组对应角相等的三角形对。注意 \\(\\triangle ABD\\) 和 \\(\\triangle ABC\\) 共用 \\(\\angle B\\)，且都有一个直角。',
                    solution: '\\(\\angle ADB = \\angle BAC = 90°\\)，\\(\\angle B = \\angle B\\)（公共角），所以 \\(\\triangle ABD \\sim \\triangle CBA\\)（AA）。对应比例：\\(\\frac{BD}{AB} = \\frac{AB}{BC}\\)，即 \\(\\frac{3}{6} = \\frac{6}{BC}\\)，\\(BC = 12\\)。又 \\(AD^2 = BD \\cdot DC = 3 \\times 9 = 27\\)，\\(AD = 3\\sqrt{3}\\)。'
                },
                {
                    question: '已知 \\(\\triangle ABC\\) 与 \\(\\triangle DEF\\) 中，\\(\\frac{AB}{DE} = \\frac{BC}{EF} = \\frac{1}{2}\\)，\\(\\angle B = 50°\\)，\\(\\angle E = 50°\\)。判断它们是否相似，并说明理由。',
                    hint: '两组对应边成比例，夹角相等，属于哪个判定？',
                    solution: '两组对应边 \\(\\frac{AB}{DE} = \\frac{BC}{EF} = \\frac{1}{2}\\)，且夹角 \\(\\angle B = \\angle E = 50°\\)。由 SAS 判定，\\(\\triangle ABC \\sim \\triangle DEF\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 锐角三角函数
        // ============================================================
        {
            id: 'sec-trig-functions',
            title: '锐角三角函数',
            content: `
<h2>锐角三角函数</h2>

<p>在直角三角形中，如果一个锐角确定了，那么各边之间的比值就完全确定了。这是因为所有具有相同锐角的直角三角形都是<strong>相似</strong>的（AA 判定：直角相等 + 锐角相等）。这个发现，将"角"和"比"联系在一起，开辟了三角函数的世界。</p>

<div class="env-block definition"><div class="env-title">定义 16.3 锐角三角函数</div><div class="env-body">
<p>在直角三角形 \\(\\triangle ABC\\) 中，\\(\\angle C = 90°\\)，对于锐角 \\(A\\)，定义：</p>
\\[\\sin A = \\frac{\\text{对边}}{\\text{斜边}} = \\frac{a}{c}, \\quad \\cos A = \\frac{\\text{邻边}}{\\text{斜边}} = \\frac{b}{c}, \\quad \\tan A = \\frac{\\text{对边}}{\\text{邻边}} = \\frac{a}{b}\\]
<p>其中 \\(a = BC\\)（\\(\\angle A\\) 的对边），\\(b = AC\\)（\\(\\angle A\\) 的邻边），\\(c = AB\\)（斜边）。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>三角函数的本质是：<strong>角度决定形状，形状决定比例</strong>。不管直角三角形有多大，只要锐角 \\(A\\) 不变，对边与斜边的比（\\(\\sin A\\)）就不变。这就像不管照片放大多少倍，里面人物的"身材比例"都不会改变。</p>
<p>助记口诀：<strong>"正对斜，余邻斜，正切对邻"</strong>。sin = 对/斜，cos = 邻/斜，tan = 对/邻。</p>
</div></div>

<div class="env-block warning"><div class="env-title">辨别对边与邻边</div><div class="env-body">
<p>"对边"和"邻边"是<strong>相对于某个锐角</strong>而言的：</p>
<ul>
<li>\\(\\angle A\\) 的对边是 \\(BC\\)（不与 \\(A\\) 相邻的那条直角边）</li>
<li>\\(\\angle A\\) 的邻边是 \\(AC\\)（与 \\(A\\) 相邻的那条直角边）</li>
</ul>
<p>换一个角看，\\(\\angle B\\) 的对边是 \\(AC\\)，邻边是 \\(BC\\)。所以 \\(\\sin B = \\frac{b}{c}\\)，\\(\\cos B = \\frac{a}{c}\\)。</p>
<p>注意到 \\(\\sin A = \\cos B\\)，\\(\\cos A = \\sin B\\)。因为 \\(A + B = 90°\\)，互余的两角，正弦与余弦互换。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 16.1 互余关系</div><div class="env-body">
<p>若 \\(A + B = 90°\\)，则：</p>
\\[\\sin A = \\cos B = \\cos(90° - A), \\quad \\cos A = \\sin B = \\sin(90° - A)\\]
<p>这也是"余弦"名称的由来："余角的正弦"。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 16.2 三角函数的基本关系</div><div class="env-body">
<p>对于锐角 \\(A\\)：</p>
<ul>
<li>\\(\\tan A = \\frac{\\sin A}{\\cos A}\\)</li>
<li>\\(\\sin^2 A + \\cos^2 A = 1\\)（由勾股定理 \\(a^2 + b^2 = c^2\\) 两边除以 \\(c^2\\) 得到）</li>
</ul>
</div></div>

<div class="viz-placeholder" data-viz="viz-trig-triangle"></div>

<div class="env-block example"><div class="env-title">例 3 求三角函数值</div><div class="env-body">
<p>在 Rt\\(\\triangle ABC\\) 中，\\(\\angle C = 90°\\)，\\(AC = 3\\)，\\(BC = 4\\)。求 \\(\\sin A\\)，\\(\\cos A\\)，\\(\\tan A\\)。</p>
<p><strong>解</strong>：由勾股定理，\\(AB = \\sqrt{3^2 + 4^2} = 5\\)。</p>
<p>\\(\\sin A = \\frac{BC}{AB} = \\frac{4}{5}\\)，\\(\\cos A = \\frac{AC}{AB} = \\frac{3}{5}\\)，\\(\\tan A = \\frac{BC}{AC} = \\frac{4}{3}\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 4 已知三角函数求边</div><div class="env-body">
<p>在 Rt\\(\\triangle ABC\\) 中，\\(\\angle C = 90°\\)，\\(\\angle A = 37°\\)，\\(AB = 10\\)。已知 \\(\\sin 37° \\approx 0.60\\)，\\(\\cos 37° \\approx 0.80\\)。求 \\(BC\\) 和 \\(AC\\)。</p>
<p><strong>解</strong>：\\(BC = AB \\cdot \\sin A = 10 \\times 0.60 = 6\\)。</p>
<p>\\(AC = AB \\cdot \\cos A = 10 \\times 0.80 = 8\\)。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 16.3 锐角三角函数的单调性</div><div class="env-body">
<p>当锐角 \\(A\\) 增大时（从 \\(0°\\) 趋近 \\(90°\\)）：</p>
<ul>
<li>\\(\\sin A\\) 随 \\(A\\) 增大而<strong>增大</strong>（从 0 趋近 1）</li>
<li>\\(\\cos A\\) 随 \\(A\\) 增大而<strong>减小</strong>（从 1 趋近 0）</li>
<li>\\(\\tan A\\) 随 \\(A\\) 增大而<strong>增大</strong>（从 0 趋近 \\(+\\infty\\)）</li>
</ul>
<p>因此 \\(0 < \\sin A < 1\\)，\\(0 < \\cos A < 1\\)，\\(\\tan A > 0\\)。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-trig-triangle',
                    title: '锐角三角函数可视化',
                    description: '拖动角度滑块，观察直角三角形中 sin、cos、tan 值随角度的变化。右侧同步显示单位圆上的对应位置。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 50, originX: 180, originY: 260 });
                        var ctx = viz.ctx;
                        var angle = 45;

                        VizEngine.createSlider(controls, '角 A (°)', 5, 85, 45, 1, function(v) { angle = v; draw(); });

                        function draw() {
                            viz.clear();

                            var rad = angle * Math.PI / 180;
                            var hyp = 4; // hypotenuse length in math units
                            var adj = hyp * Math.cos(rad);
                            var opp = hyp * Math.sin(rad);

                            // === Left side: Right triangle ===
                            // Draw grid and axes for left region
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Triangle vertices: A at origin, C at (adj, 0), B at (adj, opp)
                            var Ax = 0, Ay = 0;
                            var Cx = adj, Cy = 0;
                            var Bx = adj, By = opp;

                            // Fill triangle
                            viz.drawPolygon([[Ax, Ay], [Cx, Cy], [Bx, By]], 'rgba(88,166,255,0.12)', viz.colors.blue, 2);

                            // Right angle mark at C
                            var markSize = 0.3;
                            var ms = viz.toScreen(Cx - markSize, 0);
                            var ms2 = viz.toScreen(Cx - markSize, markSize);
                            var ms3 = viz.toScreen(Cx, markSize);
                            ctx.strokeStyle = viz.colors.muted;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(ms[0], ms[1]);
                            ctx.lineTo(ms2[0], ms2[1]);
                            ctx.lineTo(ms3[0], ms3[1]);
                            ctx.stroke();

                            // Angle arc at A
                            var arcRadius = 25;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var screenA = viz.toScreen(Ax, Ay);
                            ctx.arc(screenA[0], screenA[1], arcRadius, -rad, 0);
                            ctx.stroke();
                            // Angle label
                            var labelRad = rad / 2;
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';
                            ctx.fillText(angle + '°', screenA[0] + arcRadius + 6, screenA[1] - Math.sin(labelRad) * (arcRadius + 6));

                            // Labels for sides
                            // Hypotenuse (AB)
                            var midHx = (Ax + Bx) / 2 - 0.4;
                            var midHy = (Ay + By) / 2 + 0.3;
                            viz.drawText('c=' + hyp.toFixed(1), midHx, midHy, viz.colors.purple, 12, 'center');

                            // Opposite side (BC) - right side
                            viz.drawText('a=' + opp.toFixed(1), Bx + 0.5, By / 2, viz.colors.red, 12, 'left');

                            // Adjacent side (AC) - bottom
                            viz.drawText('b=' + adj.toFixed(1), adj / 2, -0.5, viz.colors.green, 12, 'center');

                            // Vertex labels
                            viz.drawPoint(Ax, Ay, viz.colors.blue, null, 4);
                            viz.drawPoint(Bx, By, viz.colors.blue, null, 4);
                            viz.drawPoint(Cx, Cy, viz.colors.blue, null, 4);
                            viz.drawText('A', Ax - 0.3, Ay - 0.3, viz.colors.white, 14);
                            viz.drawText('B', Bx + 0.3, By + 0.3, viz.colors.white, 14);
                            viz.drawText('C', Cx + 0.3, Cy - 0.3, viz.colors.white, 14);

                            // === Right side: Unit circle ===
                            var ucCenterX = viz.width - 140;
                            var ucCenterY = 160;
                            var ucR = 90;

                            // Circle
                            ctx.strokeStyle = viz.colors.muted;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.arc(ucCenterX, ucCenterY, ucR, 0, Math.PI * 2);
                            ctx.stroke();

                            // Axes for unit circle
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(ucCenterX - ucR - 10, ucCenterY);
                            ctx.lineTo(ucCenterX + ucR + 10, ucCenterY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(ucCenterX, ucCenterY - ucR - 10);
                            ctx.lineTo(ucCenterX, ucCenterY + ucR + 10);
                            ctx.stroke();

                            // Point on circle
                            var px = ucCenterX + ucR * Math.cos(rad);
                            var py = ucCenterY - ucR * Math.sin(rad);

                            // cos projection (horizontal, green)
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(ucCenterX, ucCenterY);
                            ctx.lineTo(px, ucCenterY);
                            ctx.stroke();

                            // sin projection (vertical, red)
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(px, ucCenterY);
                            ctx.lineTo(px, py);
                            ctx.stroke();

                            // Hypotenuse line (radius)
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(ucCenterX, ucCenterY);
                            ctx.lineTo(px, py);
                            ctx.stroke();

                            // Point
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath();
                            ctx.arc(px, py, 5, 0, Math.PI * 2);
                            ctx.fill();

                            // Unit circle label
                            ctx.fillStyle = viz.colors.muted;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('单位圆', ucCenterX, ucCenterY + ucR + 22);

                            // === Trig values display ===
                            var sinVal = Math.sin(rad);
                            var cosVal = Math.cos(rad);
                            var tanVal = Math.tan(rad);

                            var infoX = viz.width / 2;
                            var infoY = 18;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';

                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('sin ' + angle + '° = ' + sinVal.toFixed(4), infoX - 150, infoY);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('cos ' + angle + '° = ' + cosVal.toFixed(4), infoX, infoY);
                            ctx.fillStyle = viz.colors.orange;
                            var tanStr = Math.abs(tanVal) < 100 ? tanVal.toFixed(4) : '→∞';
                            ctx.fillText('tan ' + angle + '° = ' + tanStr, infoX + 150, infoY);

                            // sin²+cos²=1 verification
                            ctx.fillStyle = viz.colors.muted;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('sin²A + cos²A = ' + (sinVal * sinVal + cosVal * cosVal).toFixed(4) + ' = 1', infoX, infoY + 20);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '在 Rt\\(\\triangle ABC\\) 中，\\(\\angle C = 90°\\)，\\(AB = 13\\)，\\(BC = 5\\)。求 \\(\\sin A\\)，\\(\\cos A\\)，\\(\\tan A\\)。',
                    hint: '先用勾股定理求 \\(AC\\)：\\(AC = \\sqrt{AB^2 - BC^2}\\)。',
                    solution: '\\(AC = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12\\)。\\(\\sin A = \\frac{BC}{AB} = \\frac{5}{13}\\)，\\(\\cos A = \\frac{AC}{AB} = \\frac{12}{13}\\)，\\(\\tan A = \\frac{BC}{AC} = \\frac{5}{12}\\)。'
                },
                {
                    question: '已知 \\(\\sin A = \\frac{3}{5}\\)，且 \\(A\\) 为锐角。求 \\(\\cos A\\) 和 \\(\\tan A\\)。',
                    hint: '利用 \\(\\sin^2 A + \\cos^2 A = 1\\) 先求 \\(\\cos A\\)。',
                    solution: '\\(\\cos^2 A = 1 - \\sin^2 A = 1 - \\frac{9}{25} = \\frac{16}{25}\\)。因为 \\(A\\) 为锐角，\\(\\cos A > 0\\)，所以 \\(\\cos A = \\frac{4}{5}\\)。\\(\\tan A = \\frac{\\sin A}{\\cos A} = \\frac{3/5}{4/5} = \\frac{3}{4}\\)。'
                },
                {
                    question: '如果 \\(\\angle A + \\angle B = 90°\\) 且 \\(\\cos A = 0.6\\)，求 \\(\\sin B\\)。',
                    hint: '互余关系：\\(\\sin B = \\cos(90° - B) = \\cos A\\)。',
                    solution: '因为 \\(A + B = 90°\\)，所以 \\(B = 90° - A\\)，于是 \\(\\sin B = \\sin(90° - A) = \\cos A = 0.6\\)。'
                },
                {
                    question: '一棵树的影子长 8 m，测得太阳光线与地面的夹角为 \\(55°\\)。已知 \\(\\tan 55° \\approx 1.43\\)，求树的高度。',
                    hint: '树高是对边，影长是邻边，\\(\\tan 55° = \\frac{\\text{树高}}{\\text{影长}}\\)。',
                    solution: '设树高为 \\(h\\)，则 \\(\\tan 55° = \\frac{h}{8}\\)，所以 \\(h = 8 \\times \\tan 55° \\approx 8 \\times 1.43 = 11.44\\) m。'
                },
                {
                    question: '在 Rt\\(\\triangle ABC\\) 中，\\(\\angle C = 90°\\)，\\(\\tan A = 2\\)，\\(BC = 6\\)。求 \\(AC\\) 和 \\(AB\\)。',
                    hint: '\\(\\tan A = \\frac{BC}{AC}\\)，代入已知值求 \\(AC\\)，再用勾股定理求 \\(AB\\)。',
                    solution: '\\(\\tan A = \\frac{BC}{AC} = \\frac{6}{AC} = 2\\)，所以 \\(AC = 3\\)。\\(AB = \\sqrt{BC^2 + AC^2} = \\sqrt{36 + 9} = \\sqrt{45} = 3\\sqrt{5}\\)。'
                }
            ]
        },

        // ============================================================
        // Section 3: 特殊角三角函数值
        // ============================================================
        {
            id: 'sec-special-angles',
            title: '特殊角三角函数值',
            content: `
<h2>特殊角三角函数值</h2>

<p>虽然大多数角的三角函数值需要计算器或查表，但有三个特殊角 \\(30°\\)、\\(45°\\)、\\(60°\\) 的值可以精确推导，必须熟练掌握。</p>

<h3>45° 的三角函数值</h3>

<div class="env-block example"><div class="env-title">推导：等腰直角三角形</div><div class="env-body">
<p>在等腰直角三角形中，\\(\\angle C = 90°\\)，\\(\\angle A = \\angle B = 45°\\)。设两条直角边 \\(AC = BC = 1\\)，由勾股定理：</p>
\\[AB = \\sqrt{1^2 + 1^2} = \\sqrt{2}\\]
<p>因此：</p>
\\[\\sin 45° = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\cos 45° = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\tan 45° = \\frac{1}{1} = 1\\]
</div></div>

<h3>30° 和 60° 的三角函数值</h3>

<div class="env-block example"><div class="env-title">推导：等边三角形对半切</div><div class="env-body">
<p>取边长为 2 的等边三角形 \\(\\triangle ABD\\)，作底边 \\(BD\\) 上的高 \\(AC\\)。由等边三角形的对称性，\\(C\\) 是 \\(BD\\) 的中点，所以 \\(BC = 1\\)。</p>
<p>在直角三角形 \\(\\triangle ABC\\) 中：\\(\\angle B = 60°\\)，\\(\\angle BAC = 30°\\)，\\(AB = 2\\)，\\(BC = 1\\)。由勾股定理：</p>
\\[AC = \\sqrt{2^2 - 1^2} = \\sqrt{3}\\]
<p>所以：</p>
\\[\\sin 30° = \\frac{BC}{AB} = \\frac{1}{2}, \\quad \\cos 30° = \\frac{AC}{AB} = \\frac{\\sqrt{3}}{2}, \\quad \\tan 30° = \\frac{BC}{AC} = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}\\]
\\[\\sin 60° = \\frac{AC}{AB} = \\frac{\\sqrt{3}}{2}, \\quad \\cos 60° = \\frac{BC}{AB} = \\frac{1}{2}, \\quad \\tan 60° = \\frac{AC}{BC} = \\sqrt{3}\\]
</div></div>

<div class="env-block theorem"><div class="env-title">特殊角三角函数值表</div><div class="env-body">
<table style="width:100%;border-collapse:collapse;margin:8px 0;">
<tr style="border-bottom:1px solid #30363d;"><th style="padding:6px;text-align:left;">角度</th><th style="padding:6px;text-align:center;">\\(\\sin\\)</th><th style="padding:6px;text-align:center;">\\(\\cos\\)</th><th style="padding:6px;text-align:center;">\\(\\tan\\)</th></tr>
<tr><td style="padding:6px;">\\(30°\\)</td><td style="padding:6px;text-align:center;">\\(\\frac{1}{2}\\)</td><td style="padding:6px;text-align:center;">\\(\\frac{\\sqrt{3}}{2}\\)</td><td style="padding:6px;text-align:center;">\\(\\frac{\\sqrt{3}}{3}\\)</td></tr>
<tr><td style="padding:6px;">\\(45°\\)</td><td style="padding:6px;text-align:center;">\\(\\frac{\\sqrt{2}}{2}\\)</td><td style="padding:6px;text-align:center;">\\(\\frac{\\sqrt{2}}{2}\\)</td><td style="padding:6px;text-align:center;">\\(1\\)</td></tr>
<tr><td style="padding:6px;">\\(60°\\)</td><td style="padding:6px;text-align:center;">\\(\\frac{\\sqrt{3}}{2}\\)</td><td style="padding:6px;text-align:center;">\\(\\frac{1}{2}\\)</td><td style="padding:6px;text-align:center;">\\(\\sqrt{3}\\)</td></tr>
</table>
<p>记忆技巧：\\(\\sin\\) 值从小到大是 \\(\\frac{1}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}\\)，即 \\(\\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}\\)。\\(\\cos\\) 值恰好反过来。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>观察规律：随着角度从 \\(30°\\) 增大到 \\(60°\\)，正弦值（对边/斜边）在增大，余弦值（邻边/斜边）在减小。这很自然：角度越大，对边越长，邻边越短。到 \\(45°\\) 时，对边 = 邻边，所以 \\(\\sin 45° = \\cos 45°\\)，\\(\\tan 45° = 1\\)。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-special-angles"></div>

<h3>解直角三角形</h3>

<p>利用三角函数，我们可以从已知的边和角出发，求出直角三角形的所有未知元素。这个过程叫做<strong>解直角三角形</strong>。</p>

<div class="env-block definition"><div class="env-title">定义 16.4 解直角三角形</div><div class="env-body">
<p>在 Rt\\(\\triangle ABC\\)（\\(\\angle C = 90°\\)）中，已知两个元素（至少有一个是边），求其余三个元素，叫做<strong>解直角三角形</strong>。</p>
<p>常用关系：</p>
<ul>
<li>\\(\\angle A + \\angle B = 90°\\)</li>
<li>\\(a^2 + b^2 = c^2\\)（勾股定理）</li>
<li>\\(\\sin A = \\frac{a}{c}\\)，\\(\\cos A = \\frac{b}{c}\\)，\\(\\tan A = \\frac{a}{b}\\)</li>
</ul>
</div></div>

<div class="env-block example"><div class="env-title">例 5 解直角三角形</div><div class="env-body">
<p>在 Rt\\(\\triangle ABC\\) 中，\\(\\angle C = 90°\\)，\\(\\angle A = 30°\\)，\\(c = AB = 10\\)。求 \\(a\\)，\\(b\\)，\\(\\angle B\\)。</p>
<p><strong>解</strong>：\\(\\angle B = 90° - 30° = 60°\\)。</p>
<p>\\(a = c \\sin A = 10 \\times \\sin 30° = 10 \\times \\frac{1}{2} = 5\\)。</p>
<p>\\(b = c \\cos A = 10 \\times \\cos 30° = 10 \\times \\frac{\\sqrt{3}}{2} = 5\\sqrt{3}\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 6 实际应用：坡度问题</div><div class="env-body">
<p>一段斜坡的坡角为 \\(30°\\)，坡面长 \\(20\\) m。求这段斜坡的水平距离和高度。</p>
<p><strong>解</strong>：水平距离 \\(= 20 \\cos 30° = 20 \\times \\frac{\\sqrt{3}}{2} = 10\\sqrt{3} \\approx 17.3\\) m。</p>
<p>高度 \\(= 20 \\sin 30° = 20 \\times \\frac{1}{2} = 10\\) m。</p>
</div></div>

<div class="env-block remark"><div class="env-title">备注</div><div class="env-body">
<p>解直角三角形的策略：先看已知什么（哪些边、哪些角），再选择合适的三角函数建立方程。已知斜边和一个锐角，用 \\(\\sin\\) 和 \\(\\cos\\)；已知两条直角边，用 \\(\\tan\\) 或勾股定理。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-special-angles',
                    title: '特殊角三角函数值推导',
                    description: '点击 30°、45°、60° 按钮切换特殊角，查看对应的直角三角形和精确三角函数值的几何推导。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 55, originX: 160, originY: 280 });
                        var ctx = viz.ctx;
                        var currentAngle = 45;

                        VizEngine.createButton(controls, '30°', function() { currentAngle = 30; draw(); });
                        VizEngine.createButton(controls, '45°', function() { currentAngle = 45; draw(); });
                        VizEngine.createButton(controls, '60°', function() { currentAngle = 60; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var rad = currentAngle * Math.PI / 180;
                            var sideA, sideB, hyp;
                            var explanation = '';
                            var sinVal, cosVal, tanVal;

                            if (currentAngle === 30) {
                                // 30-60-90: opposite=1, adjacent=sqrt(3), hyp=2
                                sideA = 1;       // opposite to 30° (BC)
                                sideB = Math.sqrt(3); // adjacent to 30° (AC)
                                hyp = 2;
                                sinVal = '1/2';
                                cosVal = '√3/2';
                                tanVal = '√3/3';
                                explanation = '等边三角形(边长2)沿高对半切';
                            } else if (currentAngle === 45) {
                                // 45-45-90: opposite=1, adjacent=1, hyp=sqrt(2)
                                sideA = 1;
                                sideB = 1;
                                hyp = Math.sqrt(2);
                                sinVal = '√2/2';
                                cosVal = '√2/2';
                                tanVal = '1';
                                explanation = '等腰直角三角形(直角边=1)';
                            } else {
                                // 60-30-90: opposite=sqrt(3), adjacent=1, hyp=2
                                sideA = Math.sqrt(3); // opposite to 60° (BC)
                                sideB = 1;            // adjacent to 60° (AC)
                                hyp = 2;
                                sinVal = '√3/2';
                                cosVal = '1/2';
                                tanVal = '√3';
                                explanation = '等边三角形(边长2)沿高对半切';
                            }

                            // Draw triangle: A at origin, C at (sideB, 0), B at (sideB, sideA)
                            var Ax = 0, Ay = 0;
                            var Cx = sideB, Cy = 0;
                            var Bx = sideB, By = sideA;

                            // Fill triangle
                            viz.drawPolygon([[Ax, Ay], [Cx, Cy], [Bx, By]], 'rgba(88,166,255,0.15)', viz.colors.blue, 2.5);

                            // Right angle mark at C
                            var ms = 0.2;
                            var p1 = viz.toScreen(Cx - ms, 0);
                            var p2 = viz.toScreen(Cx - ms, ms);
                            var p3 = viz.toScreen(Cx, ms);
                            ctx.strokeStyle = viz.colors.muted;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(p1[0], p1[1]);
                            ctx.lineTo(p2[0], p2[1]);
                            ctx.lineTo(p3[0], p3[1]);
                            ctx.stroke();

                            // Angle arc at A
                            var screenA = viz.toScreen(Ax, Ay);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(screenA[0], screenA[1], 30, -rad, 0);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';
                            ctx.fillText(currentAngle + '°', screenA[0] + 34, screenA[1] - Math.sin(rad / 2) * 34);

                            // Side labels with exact values
                            // Opposite (BC, vertical)
                            var oppLabel = currentAngle === 30 ? '1' : (currentAngle === 45 ? '1' : '√3');
                            viz.drawText(oppLabel, Bx + 0.35, By / 2, viz.colors.red, 14, 'left');

                            // Adjacent (AC, horizontal)
                            var adjLabel = currentAngle === 30 ? '√3' : (currentAngle === 45 ? '1' : '1');
                            viz.drawText(adjLabel, sideB / 2, -0.35, viz.colors.green, 14, 'center');

                            // Hypotenuse (AB)
                            var hypLabel = currentAngle === 45 ? '√2' : '2';
                            viz.drawText(hypLabel, (Ax + Bx) / 2 - 0.4, (Ay + By) / 2 + 0.2, viz.colors.purple, 14, 'center');

                            // Vertex labels
                            viz.drawPoint(Ax, Ay, viz.colors.blue, null, 4);
                            viz.drawPoint(Bx, By, viz.colors.blue, null, 4);
                            viz.drawPoint(Cx, Cy, viz.colors.blue, null, 4);
                            viz.drawText('A', -0.3, -0.3, viz.colors.white, 14);
                            viz.drawText('B', Bx + 0.3, By + 0.2, viz.colors.white, 14);
                            viz.drawText('C', Cx + 0.3, -0.3, viz.colors.white, 14);

                            // For 30° and 60°, show the equilateral triangle ghost
                            if (currentAngle === 30 || currentAngle === 60) {
                                // Mirror B across AC to get D at (sideB, -sideA)
                                var Dx = sideB, Dy = -sideA;
                                ctx.setLineDash([4, 4]);
                                var sB = viz.toScreen(Bx, By);
                                var sD = viz.toScreen(Dx, Dy);
                                var sA2 = viz.toScreen(Ax, Ay);
                                ctx.strokeStyle = viz.colors.muted;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(sA2[0], sA2[1]);
                                ctx.lineTo(sD[0], sD[1]);
                                ctx.lineTo(sB[0], sB[1]);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                viz.drawText("D", Dx + 0.3, Dy - 0.2, viz.colors.muted, 12);
                            }

                            // Info panel on right side
                            var panelX = viz.width - 130;
                            var panelY = 40;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(currentAngle + '° 三角函数值', panelX, panelY);

                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('sin ' + currentAngle + '° = ' + sinVal, panelX, panelY + 30);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('cos ' + currentAngle + '° = ' + cosVal, panelX, panelY + 55);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('tan ' + currentAngle + '° = ' + tanVal, panelX, panelY + 80);

                            ctx.fillStyle = viz.colors.muted;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText(explanation, panelX, panelY + 110);

                            // Decimal approximations
                            ctx.fillStyle = viz.colors.muted;
                            ctx.font = '11px -apple-system,sans-serif';
                            var sinNum = Math.sin(rad).toFixed(4);
                            var cosNum = Math.cos(rad).toFixed(4);
                            var tanNum = Math.tan(rad).toFixed(4);
                            ctx.fillText('≈ ' + sinNum + ' / ' + cosNum + ' / ' + tanNum, panelX, panelY + 135);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '计算 \\(\\sin 30° \\cos 60° + \\cos 30° \\sin 60°\\) 的值。',
                    hint: '代入特殊角的值：\\(\\sin 30° = \\frac{1}{2}\\)，\\(\\cos 60° = \\frac{1}{2}\\)，\\(\\cos 30° = \\frac{\\sqrt{3}}{2}\\)，\\(\\sin 60° = \\frac{\\sqrt{3}}{2}\\)。',
                    solution: '\\(\\frac{1}{2} \\times \\frac{1}{2} + \\frac{\\sqrt{3}}{2} \\times \\frac{\\sqrt{3}}{2} = \\frac{1}{4} + \\frac{3}{4} = 1\\)。（这其实就是 \\(\\sin(30°+60°) = \\sin 90° = 1\\)。）'
                },
                {
                    question: '在 Rt\\(\\triangle ABC\\) 中，\\(\\angle C = 90°\\)，\\(\\angle B = 60°\\)，\\(BC = 4\\)。求 \\(AB\\) 和 \\(AC\\)。',
                    hint: '\\(\\angle A = 30°\\)。\\(BC\\) 是 \\(\\angle B\\) 的邻边，用 \\(\\cos B\\) 或 \\(\\tan B\\) 建立方程。',
                    solution: '\\(\\angle A = 30°\\)。\\(\\cos 60° = \\frac{BC}{AB} = \\frac{4}{AB}\\)，\\(\\frac{1}{2} = \\frac{4}{AB}\\)，所以 \\(AB = 8\\)。\\(AC = AB \\sin 60° = 8 \\times \\frac{\\sqrt{3}}{2} = 4\\sqrt{3}\\)。'
                },
                {
                    question: '求 \\(\\tan 45° + \\sin 60° - 2\\cos 30°\\) 的值。',
                    hint: '直接代入：\\(\\tan 45° = 1\\)，\\(\\sin 60° = \\frac{\\sqrt{3}}{2}\\)，\\(\\cos 30° = \\frac{\\sqrt{3}}{2}\\)。',
                    solution: '\\(1 + \\frac{\\sqrt{3}}{2} - 2 \\times \\frac{\\sqrt{3}}{2} = 1 + \\frac{\\sqrt{3}}{2} - \\sqrt{3} = 1 - \\frac{\\sqrt{3}}{2} \\approx 0.134\\)。'
                },
                {
                    question: '一架梯子长 6 m，斜靠在墙上，梯子与地面的夹角为 \\(60°\\)。梯子的顶端离地面多高？梯子底端离墙多远？',
                    hint: '梯子是斜边，高度用 \\(\\sin 60°\\)，水平距离用 \\(\\cos 60°\\)。',
                    solution: '高度 \\(= 6 \\sin 60° = 6 \\times \\frac{\\sqrt{3}}{2} = 3\\sqrt{3} \\approx 5.20\\) m。底端到墙距离 \\(= 6 \\cos 60° = 6 \\times \\frac{1}{2} = 3\\) m。'
                },
                {
                    question: '在等腰三角形 \\(\\triangle ABC\\) 中，\\(AB = AC = 10\\)，\\(\\angle A = 120°\\)。作底边 \\(BC\\) 上的高 \\(AH\\)，求 \\(BC\\) 的长。',
                    hint: '高 \\(AH\\) 将顶角平分为两个 \\(60°\\)，且 \\(BH = CH = \\frac{BC}{2}\\)。',
                    solution: '\\(AH\\) 平分 \\(\\angle A\\)，所以 \\(\\angle BAH = 60°\\)。在 Rt\\(\\triangle ABH\\) 中，\\(\\angle ABH = 30°\\)。\\(BH = AB \\cos 30°\\)？不对，重新分析：\\(\\angle BAH = 60°\\)，\\(\\angle AHB = 90°\\)，所以 \\(\\angle ABH = 30°\\)。\\(BH = AB \\sin 60° = 10 \\times \\frac{\\sqrt{3}}{2} = 5\\sqrt{3}\\)。不对，用 \\(\\cos\\)：\\(\\sin(\\angle BAH) = \\frac{BH}{AB}\\)，即 \\(\\sin 60° = \\frac{BH}{10}\\)，\\(BH = 5\\sqrt{3}\\)。所以 \\(BC = 2BH = 10\\sqrt{3} \\approx 17.3\\)。等等，再检查：在Rt\\(\\triangle ABH\\)中，\\(\\angle BAH = 60°\\)，\\(AB = 10\\) 是斜边。\\(BH = AB \\sin 60° = 10 \\times \\frac{\\sqrt{3}}{2} = 5\\sqrt{3}\\)。故 \\(BC = 2BH = 10\\sqrt{3}\\)。'
                }
            ]
        }
    ]
});
