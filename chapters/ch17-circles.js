// === Chapter 17: 圆 (Circles) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch17',
    number: 17,
    title: '圆',
    subtitle: '圆的性质与计算',
    sections: [
        // ============================================================
        // Section 1: 圆的基本性质与垂径定理
        // ============================================================
        {
            id: 'sec-basic-properties',
            title: '圆的基本性质与垂径定理',
            content: `
<h2>圆的基本性质与垂径定理</h2>

<p>在自然界中，圆无处不在：水面上的涟漪、车轮的截面、天体的轨道。圆之所以如此普遍，是因为它蕴含着一种深刻的对称性。让我们从圆的精确定义出发，逐步揭示它的几何性质。</p>

<div class="env-block definition"><div class="env-title">定义 17.1 圆</div><div class="env-body">
<p>在平面内，到<strong>定点</strong>的距离等于<strong>定长</strong>的所有点组成的图形叫做<strong>圆</strong>。</p>
<p>这个定点叫做<strong>圆心</strong>，通常记作 \\(O\\)；定长叫做<strong>半径</strong>，通常记作 \\(r\\)。以点 \\(O\\) 为圆心、\\(r\\) 为半径的圆记作 \\(\\odot O\\)。</p>
<p>换言之，圆就是满足 \\(|PA| = r\\) 的所有点 \\(P\\) 的集合，其中 \\(A\\) 是圆心。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>用一根绳子固定一端，另一端系上笔，拉直绳子画一圈，就得到一个圆。绳子的固定端就是圆心，绳子的长度就是半径。圆上每个点到圆心的距离都完全相同，这就是圆最本质的特征。</p>
</div></div>

<h3>圆的基本概念</h3>

<div class="env-block definition"><div class="env-title">定义 17.2 弦、直径、弧、圆心角</div><div class="env-body">
<p><strong>弦</strong>：连接圆上任意两点的线段。</p>
<p><strong>直径</strong>：经过圆心的弦，是圆中最长的弦。直径 \\(d = 2r\\)。</p>
<p><strong>弧</strong>：圆上任意两点之间的部分叫做弧，用 "\\(\\overset{\\frown}{AB}\\)" 表示。大于半圆的弧叫<strong>优弧</strong>，小于半圆的弧叫<strong>劣弧</strong>。</p>
<p><strong>圆心角</strong>：顶点在圆心的角叫做圆心角。圆心角的度数等于它所对弧的度数。</p>
</div></div>

<p>弦把圆分成两部分，直径把圆分成两个相等的半圆。弧是圆上弯曲的部分，弦则是连接弧两端的直线段。理解这些概念之间的关系，是学好圆这一章的基础。</p>

<h3>垂径定理</h3>

<p>圆具有完美的对称性：任何一条直径都是圆的对称轴。正是这种对称性，产生了圆的一个最重要的定理。</p>

<div class="env-block theorem"><div class="env-title">定理 17.1 垂径定理</div><div class="env-body">
<p>垂直于弦的直径平分这条弦，并且平分弦所对的两条弧。</p>
<p>设 \\(\\odot O\\) 中，直径 \\(CD \\perp\\) 弦 \\(AB\\) 于点 \\(M\\)，则：</p>
<ul>
<li>\\(AM = BM\\)（平分弦）</li>
<li>\\(\\overset{\\frown}{AC} = \\overset{\\frown}{BC}\\)（平分劣弧）</li>
<li>\\(\\overset{\\frown}{AD} = \\overset{\\frown}{BD}\\)（平分优弧）</li>
</ul>
</div></div>

<div class="env-block theorem"><div class="env-title">推论 17.1 垂径定理的逆定理与推论</div><div class="env-body">
<p>以下四个条件中，任意两个成立则另外两个也成立（其中条件 (1) 为前提）：</p>
<ol>
<li>直径 \\(CD\\) 经过弦 \\(AB\\) 的中点 \\(M\\)（\\(M\\) 不是圆心）</li>
<li>直径 \\(CD \\perp\\) 弦 \\(AB\\)</li>
<li>\\(\\overset{\\frown}{AC} = \\overset{\\frown}{BC}\\)</li>
<li>\\(\\overset{\\frown}{AD} = \\overset{\\frown}{BD}\\)</li>
</ol>
</div></div>

<div class="viz-placeholder" data-viz="viz-perpendicular-chord"></div>

<div class="env-block example"><div class="env-title">例 1 利用垂径定理求弦长</div><div class="env-body">
<p>在 \\(\\odot O\\) 中，半径 \\(r = 5\\)，弦 \\(AB\\) 的弦心距（圆心到弦的距离）为 3。求弦 \\(AB\\) 的长度。</p>
<p><strong>解</strong>：过圆心 \\(O\\) 作 \\(OM \\perp AB\\)，垂足为 \\(M\\)。</p>
<p>由垂径定理，\\(AM = BM = \\frac{1}{2}AB\\)。</p>
<p>在直角三角形 \\(OMA\\) 中，\\(OA = 5\\)，\\(OM = 3\\)，由勾股定理：</p>
\\[AM = \\sqrt{OA^2 - OM^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4\\]
<p>所以 \\(AB = 2 \\times AM = 8\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 2 弦心距问题</div><div class="env-body">
<p>在 \\(\\odot O\\) 中，半径为 10，弦 \\(AB = 16\\)。求圆心到弦 \\(AB\\) 的距离。</p>
<p><strong>解</strong>：设 \\(OM \\perp AB\\)，由垂径定理 \\(AM = \\frac{1}{2} \\times 16 = 8\\)。</p>
\\[OM = \\sqrt{OA^2 - AM^2} = \\sqrt{100 - 64} = \\sqrt{36} = 6\\]
</div></div>

<div class="env-block warning"><div class="env-title">常见错误</div><div class="env-body">
<p>垂径定理要求是"<strong>直径</strong>"垂直于弦，而不是任意的弦。如果只是两条弦互相垂直，不能直接使用垂径定理。此外，推论中当 \\(M\\) 是圆心时（即弦就是直径），条件 (1) 自动成立，需要另外的条件才能得出结论。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-perpendicular-chord',
                    title: '圆性质探索器',
                    description: '拖动弦的端点，观察垂直于弦的直径如何平分弦及其所对的弧。蓝色线段是弦，橙色虚线是从圆心到弦的垂线。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 50 });
                        var ctx = viz.ctx;
                        var R = 3;

                        // Chord endpoint angle (parameterize chord by angles)
                        var angleA = -Math.PI / 4;
                        var angleB = Math.PI / 4 + Math.PI / 3;

                        var ptA = viz.addDraggable('ptA', R * Math.cos(angleA), R * Math.sin(angleA), viz.colors.blue, 8, function(wx, wy) {
                            // Snap to circle
                            var a = Math.atan2(wy, wx);
                            angleA = a;
                            ptA.x = R * Math.cos(a);
                            ptA.y = R * Math.sin(a);
                            draw();
                        });

                        var ptB = viz.addDraggable('ptB', R * Math.cos(angleB), R * Math.sin(angleB), viz.colors.blue, 8, function(wx, wy) {
                            var a = Math.atan2(wy, wx);
                            angleB = a;
                            ptB.x = R * Math.cos(a);
                            ptB.y = R * Math.sin(a);
                            draw();
                        });

                        function draw() {
                            var ax = R * Math.cos(angleA), ay = R * Math.sin(angleA);
                            var bx = R * Math.cos(angleB), by = R * Math.sin(angleB);

                            ptA.x = ax; ptA.y = ay;
                            ptB.x = bx; ptB.y = by;

                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw circle
                            viz.drawCircle(0, 0, R, null, viz.colors.purple, 2);

                            // Draw chord AB
                            viz.drawSegment(ax, ay, bx, by, viz.colors.blue, 2.5);

                            // Midpoint of chord
                            var mx = (ax + bx) / 2, my = (ay + by) / 2;

                            // Perpendicular from O to chord (foot = midpoint by symmetry)
                            viz.drawSegment(0, 0, mx, my, viz.colors.orange, 2, true);

                            // Extend perpendicular line through midpoint to meet circle (the diameter direction)
                            var dLen = Math.sqrt(mx * mx + my * my);
                            if (dLen > 0.01) {
                                var ux = mx / dLen, uy = my / dLen;
                                // Diameter endpoints
                                var cx = R * ux, cy = R * uy;
                                var dx = -R * ux, dy = -R * uy;
                                viz.drawSegment(cx, cy, dx, dy, viz.colors.teal, 1.5, true);
                                viz.drawPoint(cx, cy, viz.colors.teal, 'C', 4);
                                viz.drawPoint(dx, dy, viz.colors.teal, 'D', 4);
                            }

                            // Right angle marker at M
                            if (dLen > 0.01) {
                                var chordDx = bx - ax, chordDy = by - ay;
                                var chordLen = Math.sqrt(chordDx * chordDx + chordDy * chordDy);
                                if (chordLen > 0.01) {
                                    var cu = chordDx / chordLen, cv = chordDy / chordLen;
                                    var sz = 0.2;
                                    var perpu = mx / dLen, perpv = my / dLen;
                                    var rsx = mx + cu * sz;
                                    var rsy = my + cv * sz;
                                    var rcx = rsx + perpu * sz;
                                    var rcy = rsy + perpv * sz;
                                    var rex = mx + perpu * sz;
                                    var rey = my + perpv * sz;
                                    ctx.strokeStyle = viz.colors.white;
                                    ctx.lineWidth = 1;
                                    var s1 = viz.toScreen(rsx, rsy);
                                    var s2 = viz.toScreen(rcx, rcy);
                                    var s3 = viz.toScreen(rex, rey);
                                    ctx.beginPath();
                                    ctx.moveTo(s1[0], s1[1]);
                                    ctx.lineTo(s2[0], s2[1]);
                                    ctx.lineTo(s3[0], s3[1]);
                                    ctx.stroke();
                                }
                            }

                            // Draw midpoint M
                            viz.drawPoint(mx, my, viz.colors.orange, 'M', 5);

                            // Draw center O
                            viz.drawPoint(0, 0, viz.colors.white, 'O', 5);

                            // Labels for A and B
                            viz.drawDraggables();
                            viz.drawText('A', ax + (ax > 0 ? 0.3 : -0.5), ay + (ay > 0 ? 0.3 : -0.4), viz.colors.blue, 14);
                            viz.drawText('B', bx + (bx > 0 ? 0.3 : -0.5), by + (by > 0 ? 0.3 : -0.4), viz.colors.blue, 14);

                            // Measurements
                            var halfChord = Math.sqrt((ax - mx) * (ax - mx) + (ay - my) * (ay - my));
                            var halfChord2 = Math.sqrt((bx - mx) * (bx - mx) + (by - my) * (by - my));
                            var omDist = Math.sqrt(mx * mx + my * my);

                            viz.screenText('AM = ' + halfChord.toFixed(2) + '    BM = ' + halfChord2.toFixed(2), viz.width / 2, viz.height - 35, viz.colors.green, 12);
                            viz.screenText('OM (弦心距) = ' + omDist.toFixed(2) + '    r = ' + R.toFixed(1), viz.width / 2, viz.height - 18, viz.colors.orange, 12);
                            viz.screenText('垂径定理: OM ⊥ AB → AM = BM', viz.width / 2, 18, viz.colors.white, 13);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '在 \\(\\odot O\\) 中，半径为 13，弦 \\(AB\\) 的弦心距为 5。求弦 \\(AB\\) 的长度。',
                    hint: '过圆心作弦的垂线，利用垂径定理和勾股定理。',
                    solution: '设 \\(OM \\perp AB\\)，则 \\(AM = \\sqrt{OA^2 - OM^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\)。所以 \\(AB = 2 \\times 12 = 24\\)。'
                },
                {
                    question: '在 \\(\\odot O\\) 中，半径为 10，弦 \\(AB = 12\\)。求弦 \\(AB\\) 到圆心的距离。',
                    hint: '弦心距是圆心到弦的垂直距离，利用 \\(OM = \\sqrt{r^2 - AM^2}\\)。',
                    solution: '\\(AM = \\frac{1}{2} \\times 12 = 6\\)，\\(OM = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8\\)。'
                },
                {
                    question: '在 \\(\\odot O\\) 中，直径 \\(CD \\perp\\) 弦 \\(AB\\)，交 \\(AB\\) 于点 \\(M\\)，已知 \\(CM = 2\\)，\\(AB = 8\\)。求 \\(\\odot O\\) 的半径。',
                    hint: '设半径为 \\(r\\)，则 \\(OM = r - 2\\)，\\(AM = 4\\)，利用 \\(OA^2 = OM^2 + AM^2\\)。',
                    solution: '设半径 \\(r\\)。\\(AM = 4\\)，\\(OM = OC - CM = r - 2\\)。由勾股定理：\\(r^2 = (r-2)^2 + 16 = r^2 - 4r + 4 + 16\\)，解得 \\(4r = 20\\)，\\(r = 5\\)。'
                },
                {
                    question: '在 \\(\\odot O\\) 中，两条弦 \\(AB = 6\\)，\\(CD = 8\\)，半径为 5。哪条弦离圆心更近？',
                    hint: '分别求两条弦的弦心距进行比较。弦越长，离圆心越近。',
                    solution: '弦 \\(AB\\) 的弦心距 \\(= \\sqrt{25 - 9} = 4\\)。弦 \\(CD\\) 的弦心距 \\(= \\sqrt{25 - 16} = 3\\)。弦 \\(CD\\) 离圆心更近（弦心距更小）。在同圆中，弦越长离圆心越近。'
                },
                {
                    question: '证明：在同圆中，相等的弦所对的弦心距相等。',
                    hint: '设两条弦 \\(AB = CD\\)，分别求各自的弦心距，利用勾股定理。',
                    solution: '设 \\(OM_1 \\perp AB\\) 于 \\(M_1\\)，\\(OM_2 \\perp CD\\) 于 \\(M_2\\)。由垂径定理 \\(AM_1 = \\frac{1}{2}AB\\)，\\(CM_2 = \\frac{1}{2}CD\\)。因为 \\(AB = CD\\)，所以 \\(AM_1 = CM_2\\)。在直角三角形中 \\(OM_1 = \\sqrt{r^2 - AM_1^2} = \\sqrt{r^2 - CM_2^2} = OM_2\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 圆心角与圆周角
        // ============================================================
        {
            id: 'sec-inscribed-angle',
            title: '圆心角与圆周角',
            content: `
<h2>圆心角与圆周角</h2>

<p>在同一个圆中，对着同一段弧，我们可以从圆心出发形成一个角，也可以从圆上任意一点出发形成一个角。这两种角之间有着精巧的数量关系。</p>

<div class="env-block definition"><div class="env-title">定义 17.3 圆心角</div><div class="env-body">
<p><strong>圆心角</strong>是顶点在圆心的角。在 \\(\\odot O\\) 中，\\(\\angle AOB\\) 是圆心角，其中 \\(A\\)、\\(B\\) 是圆上的点。</p>
<p>圆心角的度数等于它所对弧 \\(\\overset{\\frown}{AB}\\) 的度数。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 17.2 圆心角定理</div><div class="env-body">
<p>在同圆或等圆中：</p>
<ul>
<li>相等的圆心角所对的弧相等，所对的弦也相等</li>
<li>相等的弧所对的圆心角相等，所对的弦也相等</li>
<li>相等的弦所对的圆心角相等，所对的弧也相等（限于劣弧对应的情况）</li>
</ul>
<p>即：在同圆或等圆中，圆心角、弧、弦三者中有一个相等，其他两个也相等。</p>
</div></div>

<div class="env-block definition"><div class="env-title">定义 17.4 圆周角</div><div class="env-body">
<p><strong>圆周角</strong>是顶点在圆上，两边分别与圆相交的角。在 \\(\\odot O\\) 中，\\(\\angle ACB\\) 是圆周角（\\(C\\) 在圆上，且 \\(C\\) 不在弧 \\(\\overset{\\frown}{AB}\\) 上），它所对的弧是 \\(\\overset{\\frown}{AB}\\)。</p>
</div></div>

<p>圆周角和圆心角的区别在于顶点的位置：圆心角的顶点在圆心，圆周角的顶点在圆周上。接下来的定理揭示了它们之间最核心的数量关系。</p>

<div class="env-block theorem"><div class="env-title">定理 17.3 圆周角定理</div><div class="env-body">
<p>同弧上的圆周角等于该弧所对圆心角的<strong>一半</strong>。</p>
\\[\\angle ACB = \\frac{1}{2} \\angle AOB\\]
<p>其中 \\(A\\)、\\(B\\)、\\(C\\) 都在 \\(\\odot O\\) 上，\\(\\angle AOB\\) 是弧 \\(\\overset{\\frown}{AB}\\) 所对的圆心角，\\(\\angle ACB\\) 是同一弧所对的圆周角。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-inscribed-angle"></div>

<div class="env-block theorem"><div class="env-title">推论 17.2 圆周角定理的推论</div><div class="env-body">
<p><strong>推论 1</strong>：同弧或等弧上的圆周角相等。</p>
<p><strong>推论 2</strong>：半圆（即直径）所对的圆周角是直角；反过来，90° 的圆周角所对的弦是直径。</p>
<p><strong>推论 3</strong>：在同圆中，如果两个圆周角相等，那么它们所对的弧也相等。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>为什么圆周角是圆心角的一半？可以这样理解：圆心角从"中心"张开，看到的弧最直接；而圆周角从圆边上看，因为离弧更近，所以"看"上去缩小了一半。推论 2 特别实用：只要看到直径对面有一个圆周角，它一定是 90°；反之，如果三角形有一个直角，那么斜边一定是外接圆的直径。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 3 圆周角计算</div><div class="env-body">
<p>在 \\(\\odot O\\) 中，\\(\\angle AOB = 110°\\)。求弧 \\(\\overset{\\frown}{AB}\\)（劣弧）上的圆周角 \\(\\angle ACB\\)。</p>
<p><strong>解</strong>：由圆周角定理，\\(\\angle ACB = \\frac{1}{2} \\angle AOB = \\frac{1}{2} \\times 110° = 55°\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 4 直径与直角</div><div class="env-body">
<p>在 \\(\\odot O\\) 中，\\(AB\\) 是直径，\\(C\\) 是圆上异于 \\(A\\)、\\(B\\) 的一点。已知 \\(AC = 6\\)，\\(BC = 8\\)，求直径 \\(AB\\)。</p>
<p><strong>解</strong>：因为 \\(AB\\) 是直径，由推论 2，\\(\\angle ACB = 90°\\)。</p>
<p>在直角三角形 \\(ACB\\) 中，由勾股定理：</p>
\\[AB = \\sqrt{AC^2 + BC^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\]
</div></div>

<div class="env-block example"><div class="env-title">例 5 同弧上的圆周角</div><div class="env-body">
<p>在 \\(\\odot O\\) 中，\\(A\\)、\\(B\\)、\\(C\\)、\\(D\\) 是圆上四点。若 \\(\\angle ADB = 40°\\)，求 \\(\\angle ACB\\)。</p>
<p><strong>解</strong>：若 \\(C\\) 和 \\(D\\) 在弧 \\(\\overset{\\frown}{AB}\\) 的同侧（即对着同一段弧），由推论 1，\\(\\angle ACB = \\angle ADB = 40°\\)。</p>
</div></div>

<div class="env-block warning"><div class="env-title">注意</div><div class="env-body">
<p>圆周角定理中，圆周角和圆心角必须对着<strong>同一段弧</strong>。如果 \\(C\\) 和 \\(D\\) 分别在弧 \\(\\overset{\\frown}{AB}\\) 的两侧，那么 \\(\\angle ACB + \\angle ADB = 180°\\)（圆内接四边形对角互补）。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-inscribed-angle',
                    title: '圆周角定理动画',
                    description: '拖动圆上的蓝色点 C，观察圆周角始终等于圆心角的一半。橙色是圆心角，绿色是圆周角。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 50 });
                        var ctx = viz.ctx;
                        var R = 3;

                        // Fixed arc endpoints A and B
                        var angleA = -Math.PI * 0.7;
                        var angleB = -Math.PI * 0.1;
                        // Draggable point C on the major arc
                        var angleC = Math.PI * 0.5;

                        var ptC = viz.addDraggable('ptC', R * Math.cos(angleC), R * Math.sin(angleC), viz.colors.green, 8, function(wx, wy) {
                            var a = Math.atan2(wy, wx);
                            // Keep C on the major arc (not between A and B on the minor arc)
                            angleC = a;
                            ptC.x = R * Math.cos(a);
                            ptC.y = R * Math.sin(a);
                            draw();
                        });

                        function normalizeAngle(a) {
                            while (a < 0) a += 2 * Math.PI;
                            while (a >= 2 * Math.PI) a -= 2 * Math.PI;
                            return a;
                        }

                        function angleBetween(from, to) {
                            var d = normalizeAngle(to - from);
                            return d;
                        }

                        function draw() {
                            var ax = R * Math.cos(angleA), ay = R * Math.sin(angleA);
                            var bx = R * Math.cos(angleB), by = R * Math.sin(angleB);
                            var cx = R * Math.cos(angleC), cy = R * Math.sin(angleC);
                            ptC.x = cx; ptC.y = cy;

                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw circle
                            viz.drawCircle(0, 0, R, null, viz.colors.purple, 2);

                            // Highlight arc AB (minor arc)
                            var startAngle = angleA;
                            var endAngle = angleB;
                            // Draw arc from A to B (going counterclockwise through the minor arc)
                            var sA = viz.toScreen(0, 0);
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 4;
                            ctx.beginPath();
                            // Canvas arc: angles are measured clockwise from positive x, but our y is flipped
                            ctx.arc(sA[0], sA[1], R * viz.scale, -angleB, -angleA);
                            ctx.stroke();

                            // Draw central angle AOB
                            viz.drawSegment(0, 0, ax, ay, viz.colors.orange, 2);
                            viz.drawSegment(0, 0, bx, by, viz.colors.orange, 2);

                            // Draw inscribed angle ACB
                            viz.drawSegment(cx, cy, ax, ay, viz.colors.green, 2);
                            viz.drawSegment(cx, cy, bx, by, viz.colors.green, 2);

                            // Calculate central angle
                            var centralAngle = angleBetween(angleA, angleB);
                            if (centralAngle > Math.PI) centralAngle = 2 * Math.PI - centralAngle;
                            var centralDeg = centralAngle * 180 / Math.PI;

                            // Calculate inscribed angle using dot product
                            var cax = ax - cx, cay = ay - cy;
                            var cbx = bx - cx, cby = by - cy;
                            var dot = cax * cbx + cay * cby;
                            var lenCA = Math.sqrt(cax * cax + cay * cay);
                            var lenCB = Math.sqrt(cbx * cbx + cby * cby);
                            var inscribedRad = 0;
                            if (lenCA > 0.001 && lenCB > 0.001) {
                                var cosVal = dot / (lenCA * lenCB);
                                cosVal = Math.max(-1, Math.min(1, cosVal));
                                inscribedRad = Math.acos(cosVal);
                            }
                            var inscribedDeg = inscribedRad * 180 / Math.PI;

                            // Draw angle arcs
                            // Central angle arc
                            var arcR1 = 0.6;
                            var sO = viz.toScreen(0, 0);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var ang1 = Math.min(-angleA, -angleB);
                            var ang2 = Math.max(-angleA, -angleB);
                            if (ang2 - ang1 > Math.PI) {
                                ctx.arc(sO[0], sO[1], arcR1 * viz.scale, ang2, ang1 + 2 * Math.PI);
                            } else {
                                ctx.arc(sO[0], sO[1], arcR1 * viz.scale, ang1, ang2);
                            }
                            ctx.stroke();

                            // Inscribed angle arc at C
                            var arcR2 = 0.5;
                            var angCA = Math.atan2(-(ay - cy), ax - cx);
                            var angCB = Math.atan2(-(by - cy), bx - cx);
                            var sC = viz.toScreen(cx, cy);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var iAng1 = Math.min(angCA, angCB);
                            var iAng2 = Math.max(angCA, angCB);
                            if (iAng2 - iAng1 > Math.PI) {
                                ctx.arc(sC[0], sC[1], arcR2 * viz.scale, iAng2, iAng1 + 2 * Math.PI);
                            } else {
                                ctx.arc(sC[0], sC[1], arcR2 * viz.scale, iAng1, iAng2);
                            }
                            ctx.stroke();

                            // Draw points
                            viz.drawPoint(ax, ay, viz.colors.yellow, null, 5);
                            viz.drawPoint(bx, by, viz.colors.yellow, null, 5);
                            viz.drawPoint(0, 0, viz.colors.white, null, 5);
                            viz.drawDraggables();

                            // Labels
                            viz.drawText('A', ax + (ax > 0 ? 0.3 : -0.5), ay + (ay > 0 ? 0.3 : -0.4), viz.colors.yellow, 14);
                            viz.drawText('B', bx + (bx > 0 ? 0.3 : -0.5), by + (by > 0 ? 0.3 : -0.4), viz.colors.yellow, 14);
                            viz.drawText('C', cx + (cx > 0 ? 0.3 : -0.5), cy + (cy > 0 ? 0.3 : -0.4), viz.colors.green, 14);
                            viz.drawText('O', -0.35, -0.35, viz.colors.white, 13);

                            // Display angle values
                            viz.screenText('圆心角 ∠AOB = ' + centralDeg.toFixed(1) + '°', viz.width / 2, viz.height - 35, viz.colors.orange, 13);
                            viz.screenText('圆周角 ∠ACB = ' + inscribedDeg.toFixed(1) + '°', viz.width / 2, viz.height - 18, viz.colors.green, 13);
                            viz.screenText('∠ACB = ½ ∠AOB (圆周角 = 圆心角的一半)', viz.width / 2, 18, viz.colors.white, 13);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '在 \\(\\odot O\\) 中，圆心角 \\(\\angle AOB = 84°\\)。求同弧上的圆周角 \\(\\angle ACB\\) 的度数。',
                    hint: '圆周角等于同弧上圆心角的一半。',
                    solution: '\\(\\angle ACB = \\frac{1}{2} \\angle AOB = \\frac{1}{2} \\times 84° = 42°\\)。'
                },
                {
                    question: '在 \\(\\odot O\\) 中，\\(AB\\) 是直径，\\(C\\) 是圆上一点。已知 \\(\\angle BAC = 35°\\)，求 \\(\\angle ABC\\)。',
                    hint: '直径对应的圆周角是 90°，因此 \\(\\angle ACB = 90°\\)。',
                    solution: '因为 \\(AB\\) 是直径，所以 \\(\\angle ACB = 90°\\)。在 \\(\\triangle ABC\\) 中，\\(\\angle ABC = 180° - 90° - 35° = 55°\\)。'
                },
                {
                    question: '在 \\(\\odot O\\) 中，圆内接四边形 \\(ABCD\\) 满足 \\(\\angle A = 70°\\)。求 \\(\\angle C\\) 的度数。',
                    hint: '圆内接四边形的对角互补。',
                    solution: '圆内接四边形对角互补，所以 \\(\\angle C = 180° - \\angle A = 180° - 70° = 110°\\)。'
                },
                {
                    question: '在 \\(\\odot O\\) 中，\\(\\angle ACB = 90°\\)，其中 \\(A\\)、\\(B\\)、\\(C\\) 在圆上。证明 \\(AB\\) 是直径。',
                    hint: '利用圆周角定理的逆定理（推论 2 的逆命题）。',
                    solution: '\\(\\angle ACB = 90°\\)，对应的圆心角 \\(\\angle AOB = 2 \\times 90° = 180°\\)。圆心角为 180° 说明 \\(A\\)、\\(O\\)、\\(B\\) 三点共线，即 \\(AB\\) 经过圆心，所以 \\(AB\\) 是直径。'
                },
                {
                    question: '在 \\(\\odot O\\) 中，\\(AB\\) 是直径，\\(C\\) 在圆上，\\(AC = 5\\)，\\(AB = 13\\)。求 \\(BC\\) 的长度。',
                    hint: '\\(\\angle ACB = 90°\\)，利用勾股定理。',
                    solution: '因为 \\(AB\\) 是直径，\\(\\angle ACB = 90°\\)。\\(BC = \\sqrt{AB^2 - AC^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\)。'
                }
            ]
        },

        // ============================================================
        // Section 3: 切线、弧长与扇形面积
        // ============================================================
        {
            id: 'sec-tangent-arc',
            title: '切线、弧长与扇形面积',
            content: `
<h2>切线、弧长与扇形面积</h2>

<h3>直线与圆的位置关系</h3>

<div class="env-block definition"><div class="env-title">定义 17.5 直线与圆的位置关系</div><div class="env-body">
<p>设圆心到直线的距离为 \\(d\\)，圆的半径为 \\(r\\)：</p>
<ul>
<li>\\(d > r\\)：直线与圆<strong>相离</strong>，无公共点</li>
<li>\\(d = r\\)：直线与圆<strong>相切</strong>，有且仅有一个公共点（切点）</li>
<li>\\(d < r\\)：直线与圆<strong>相交</strong>，有两个公共点</li>
</ul>
</div></div>

<p>其中，<strong>切线</strong>是与圆恰好有一个公共点的直线，它在几何学和实际应用中都极为重要。</p>

<div class="env-block definition"><div class="env-title">定义 17.6 切线</div><div class="env-body">
<p>与圆只有一个公共点的直线叫做圆的<strong>切线</strong>，这个唯一的公共点叫做<strong>切点</strong>。</p>
<p>若直线 \\(l\\) 与 \\(\\odot O\\) 相切于点 \\(T\\)，则 \\(T\\) 是切点。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 17.4 切线的判定与性质</div><div class="env-body">
<p><strong>判定定理</strong>：经过半径的外端并且垂直于这条半径的直线是圆的切线。</p>
<p>即：若 \\(OT\\) 是半径，直线 \\(l\\) 过点 \\(T\\) 且 \\(l \\perp OT\\)，则 \\(l\\) 是 \\(\\odot O\\) 的切线。</p>
<p><strong>性质定理</strong>：圆的切线垂直于过切点的半径。</p>
<p>即：若 \\(l\\) 是 \\(\\odot O\\) 的切线，切点为 \\(T\\)，则 \\(OT \\perp l\\)。</p>
</div></div>

<p>判定定理和性质定理是互逆的：判定定理告诉我们如何证明一条直线是切线；性质定理告诉我们切线有什么性质。两者的核心都是"切线过切点垂直于半径"这一事实。</p>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>想象一个球放在地面上。球面与地面接触的那一个点就是切点，地面就是切线。从球心到接触点的连线（半径）显然垂直于地面（切线）。这就是切线垂直于半径的直观理解。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-tangent-drag"></div>

<div class="env-block example"><div class="env-title">例 6 切线长</div><div class="env-body">
<p>从圆外一点 \\(P\\) 向 \\(\\odot O\\) 作切线 \\(PT\\)，切点为 \\(T\\)。已知 \\(OP = 13\\)，\\(r = 5\\)。求切线长 \\(PT\\)。</p>
<p><strong>解</strong>：因为 \\(PT\\) 是切线，所以 \\(OT \\perp PT\\)，\\(\\angle OTP = 90°\\)。</p>
<p>在直角三角形 \\(OTP\\) 中：</p>
\\[PT = \\sqrt{OP^2 - OT^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\]
</div></div>

<div class="env-block theorem"><div class="env-title">定理 17.5 切线长定理</div><div class="env-body">
<p>从圆外一点作圆的两条切线，它们的切线长相等，并且这一点与圆心的连线平分两条切线的夹角。</p>
<p>即：若 \\(PA\\)、\\(PB\\) 都是 \\(\\odot O\\) 的切线（\\(A\\)、\\(B\\) 为切点），则 \\(PA = PB\\)，且 \\(\\angle APO = \\angle BPO\\)。</p>
</div></div>

<h3>弧长公式</h3>

<div class="env-block theorem"><div class="env-title">公式 17.1 弧长公式</div><div class="env-body">
<p>在半径为 \\(r\\) 的圆中，圆心角为 \\(n°\\) 的弧的长度为：</p>
\\[l = \\frac{n\\pi r}{180}\\]
<p>其中 \\(n\\) 是圆心角的度数，\\(r\\) 是半径。</p>
<p>特别地，当 \\(n = 360°\\) 时，\\(l = 2\\pi r\\)（即圆的周长）。</p>
</div></div>

<p>弧长公式的原理很简单：整个圆的周长是 \\(2\\pi r\\)，圆心角为 \\(n°\\) 的弧占整个圆的比例是 \\(\\frac{n}{360}\\)，所以弧长就是 \\(2\\pi r \\times \\frac{n}{360} = \\frac{n\\pi r}{180}\\)。</p>

<h3>扇形面积</h3>

<div class="env-block definition"><div class="env-title">定义 17.6 扇形</div><div class="env-body">
<p>由圆心角的两条半径和它们所夹的弧围成的图形叫做<strong>扇形</strong>。圆心角叫做扇形的<strong>圆心角</strong>。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">公式 17.2 扇形面积公式</div><div class="env-body">
<p>半径为 \\(r\\)、圆心角为 \\(n°\\) 的扇形面积为：</p>
\\[S = \\frac{n\\pi r^2}{360} = \\frac{1}{2}lr\\]
<p>其中 \\(l\\) 是弧长。第二个形式 \\(S = \\frac{1}{2}lr\\) 类似于三角形面积公式 \\(S = \\frac{1}{2} \\times \\text{底} \\times \\text{高}\\)，其中弧长是"底"，半径是"高"。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 7 弧长与扇形面积</div><div class="env-body">
<p>一个扇形的半径为 6 cm，圆心角为 120°。求弧长和扇形面积。</p>
<p><strong>解</strong>：</p>
<p>弧长：\\(l = \\frac{120 \\times \\pi \\times 6}{180} = \\frac{720\\pi}{180} = 4\\pi \\approx 12.57\\) cm</p>
<p>扇形面积：\\(S = \\frac{1}{2}lr = \\frac{1}{2} \\times 4\\pi \\times 6 = 12\\pi \\approx 37.70\\) cm²</p>
</div></div>

<div class="env-block example"><div class="env-title">例 8 弓形面积</div><div class="env-body">
<p>在 \\(\\odot O\\) 中，半径为 4，弦 \\(AB\\) 所对的圆心角为 60°。求弦 \\(AB\\) 所截的弓形（较小的那个）面积。</p>
<p><strong>解</strong>：弓形面积 = 扇形面积 - 三角形面积。</p>
<p>扇形面积：\\(S_{\\text{扇}} = \\frac{60\\pi \\times 16}{360} = \\frac{8\\pi}{3}\\)</p>
<p>因为 \\(\\angle AOB = 60°\\) 且 \\(OA = OB = 4\\)，\\(\\triangle AOB\\) 是等腰三角形。</p>
<p>又因为 \\(\\angle AOB = 60°\\)，\\(OA = OB\\)，所以 \\(\\triangle AOB\\) 是等边三角形，\\(AB = 4\\)。</p>
<p>\\(S_{\\triangle} = \\frac{\\sqrt{3}}{4} \\times 4^2 = 4\\sqrt{3}\\)</p>
<p>弓形面积 \\(= \\frac{8\\pi}{3} - 4\\sqrt{3} \\approx 8.38 - 6.93 \\approx 1.45\\)</p>
</div></div>

<div class="env-block example"><div class="env-title">例 9 圆锥侧面展开</div><div class="env-body">
<p>一个圆锥的底面半径为 3 cm，母线长为 9 cm。将侧面展开得到一个扇形，求这个扇形的圆心角。</p>
<p><strong>解</strong>：展开后的扇形半径等于母线长 \\(R = 9\\)，弧长等于底面周长 \\(l = 2\\pi \\times 3 = 6\\pi\\)。</p>
<p>由弧长公式 \\(l = \\frac{n\\pi R}{180}\\)，代入得 \\(6\\pi = \\frac{n \\times \\pi \\times 9}{180}\\)。</p>
<p>解得 \\(n = \\frac{6\\pi \\times 180}{9\\pi} = 120°\\)。</p>
</div></div>

<div class="env-block warning"><div class="env-title">注意</div><div class="env-body">
<p>公式中的 \\(n\\) 是度数（如 60、120、360），不是弧度。如果题目给出的是弧度制下的角 \\(\\alpha\\)，则弧长 \\(l = \\alpha r\\)，扇形面积 \\(S = \\frac{1}{2}\\alpha r^2\\)。初中阶段一般使用度数。</p>
<p>计算扇形面积时，容易混淆分母 180 和 360。建议直接用 \\(S = \\frac{1}{2}lr\\)，先算弧长再算面积，不容易出错。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-tangent-drag',
                    title: '切线拖拽演示',
                    description: '拖动切点 T 在圆上移动，观察切线始终垂直于半径 OT。红色线是切线，橙色线是半径。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 50 });
                        var ctx = viz.ctx;
                        var R = 3;
                        var angleT = Math.PI / 3;

                        var ptT = viz.addDraggable('ptT', R * Math.cos(angleT), R * Math.sin(angleT), viz.colors.red, 8, function(wx, wy) {
                            var a = Math.atan2(wy, wx);
                            angleT = a;
                            ptT.x = R * Math.cos(a);
                            ptT.y = R * Math.sin(a);
                            draw();
                        });

                        var showSector = false;
                        var sectorAngle = 90;
                        VizEngine.createSlider(controls, '扇形角度 n°', 10, 350, 90, 5, function(v) {
                            sectorAngle = v;
                            showSector = true;
                            draw();
                        });

                        function draw() {
                            var tx = R * Math.cos(angleT), ty = R * Math.sin(angleT);
                            ptT.x = tx; ptT.y = ty;

                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw circle
                            viz.drawCircle(0, 0, R, null, viz.colors.purple, 2);

                            // Draw radius OT
                            viz.drawSegment(0, 0, tx, ty, viz.colors.orange, 2.5);

                            // Draw tangent line (perpendicular to radius at T)
                            // Tangent direction is perpendicular to (tx, ty): (-ty, tx) normalized
                            var tangentDx = -ty, tangentDy = tx;
                            var tLen = Math.sqrt(tangentDx * tangentDx + tangentDy * tangentDy);
                            if (tLen > 0.01) {
                                tangentDx /= tLen; tangentDy /= tLen;
                            }
                            var ext = 4;
                            viz.drawSegment(tx - tangentDx * ext, ty - tangentDy * ext,
                                           tx + tangentDx * ext, ty + tangentDy * ext,
                                           viz.colors.red, 2);

                            // Right angle marker at T
                            var sz = 0.2;
                            var rux = tx / (tLen || 1), ruy = ty / (tLen || 1); // radial unit
                            var r1x = tx + tangentDx * sz;
                            var r1y = ty + tangentDy * sz;
                            var r2x = r1x + rux * sz;
                            var r2y = r1y + ruy * sz;
                            var r3x = tx + rux * sz;
                            var r3y = ty + ruy * sz;
                            var s1 = viz.toScreen(r1x, r1y);
                            var s2 = viz.toScreen(r2x, r2y);
                            var s3 = viz.toScreen(r3x, r3y);
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(s1[0], s1[1]);
                            ctx.lineTo(s2[0], s2[1]);
                            ctx.lineTo(s3[0], s3[1]);
                            ctx.stroke();

                            // Draw sector if enabled
                            if (showSector) {
                                var sectorRad = sectorAngle * Math.PI / 180;
                                var startA = angleT;
                                var endA = angleT + sectorRad;
                                var sO = viz.toScreen(0, 0);

                                // Fill sector
                                ctx.fillStyle = 'rgba(188,140,255,0.15)';
                                ctx.beginPath();
                                ctx.moveTo(sO[0], sO[1]);
                                ctx.arc(sO[0], sO[1], R * viz.scale, -endA, -startA);
                                ctx.closePath();
                                ctx.fill();

                                // Sector arc outline
                                ctx.strokeStyle = viz.colors.purple;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                ctx.arc(sO[0], sO[1], R * viz.scale, -endA, -startA);
                                ctx.stroke();

                                // Second radius
                                var ex = R * Math.cos(endA), ey = R * Math.sin(endA);
                                viz.drawSegment(0, 0, ex, ey, viz.colors.purple, 1.5, true);
                                viz.drawPoint(ex, ey, viz.colors.purple, null, 4);

                                // Arc length and sector area
                                var arcLen = sectorAngle * Math.PI * R / 180;
                                var sArea = 0.5 * arcLen * R;
                                viz.screenText('弧长 l = n\u03C0r/180 = ' + arcLen.toFixed(2), viz.width / 2, viz.height - 52, viz.colors.purple, 11);
                                viz.screenText('扇形面积 S = lr/2 = ' + sArea.toFixed(2), viz.width / 2, viz.height - 38, viz.colors.purple, 11);
                            }

                            // Draw points
                            viz.drawPoint(0, 0, viz.colors.white, 'O', 5);
                            viz.drawDraggables();
                            viz.drawText('T', tx + (tx > 0 ? 0.3 : -0.5), ty + (ty > 0 ? 0.35 : -0.4), viz.colors.red, 14);

                            // Info
                            viz.screenText('OT \u22A5 \u5207\u7EBF (切线垂直于过切点的半径)', viz.width / 2, 18, viz.colors.white, 13);
                            viz.screenText('r = ' + R.toFixed(1) + '    \u5207\u70B9\u89D2\u5EA6 = ' + (angleT * 180 / Math.PI).toFixed(1) + '°', viz.width / 2, viz.height - 18, viz.colors.orange, 12);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '直线 \\(l\\) 经过 \\(\\odot O\\) 上的点 \\(A\\)，且 \\(OA \\perp l\\)。证明 \\(l\\) 是 \\(\\odot O\\) 的切线。',
                    hint: '利用切线的判定定理：过半径外端且垂直于半径的直线是切线。',
                    solution: '因为 \\(A\\) 在 \\(\\odot O\\) 上，所以 \\(OA\\) 是半径。因为 \\(l\\) 过点 \\(A\\)（半径的外端）且 \\(l \\perp OA\\)，由切线判定定理，\\(l\\) 是 \\(\\odot O\\) 的切线。'
                },
                {
                    question: '从圆外一点 \\(P\\) 向 \\(\\odot O\\)（半径为 3）作切线 \\(PT\\)，已知 \\(OP = 5\\)。求切线长 \\(PT\\)。',
                    hint: '\\(OT \\perp PT\\)，利用勾股定理。',
                    solution: '\\(PT = \\sqrt{OP^2 - OT^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4\\)。'
                },
                {
                    question: '求半径为 10 cm、圆心角为 72° 的扇形的弧长和面积。',
                    hint: '弧长 \\(l = \\frac{n\\pi r}{180}\\)，面积 \\(S = \\frac{1}{2}lr\\)。',
                    solution: '弧长 \\(l = \\frac{72 \\times \\pi \\times 10}{180} = 4\\pi \\approx 12.57\\) cm。面积 \\(S = \\frac{1}{2} \\times 4\\pi \\times 10 = 20\\pi \\approx 62.83\\) cm\u00B2。'
                },
                {
                    question: '一个扇形的弧长为 \\(6\\pi\\) cm，半径为 9 cm。求这个扇形的圆心角和面积。',
                    hint: '由 \\(l = \\frac{n\\pi r}{180}\\) 反解 \\(n\\)，再求面积。',
                    solution: '由 \\(6\\pi = \\frac{n \\times \\pi \\times 9}{180}\\)，解得 \\(n = \\frac{6\\pi \\times 180}{9\\pi} = 120°\\)。面积 \\(S = \\frac{1}{2} \\times 6\\pi \\times 9 = 27\\pi \\approx 84.82\\) cm\u00B2。'
                },
                {
                    question: '如图，\\(\\odot O\\) 的半径为 6，弦 \\(AB\\) 所对的圆心角为 90°。求弦 \\(AB\\) 截出的弓形面积。',
                    hint: '弓形面积 = 扇形面积 - 三角形面积。\\(\\angle AOB = 90°\\) 时 \\(\\triangle AOB\\) 是等腰直角三角形。',
                    solution: '扇形面积 \\(= \\frac{90}{360} \\times \\pi \\times 36 = 9\\pi\\)。\\(\\triangle AOB\\) 是等腰直角三角形（\\(OA = OB = 6\\)），面积 \\(= \\frac{1}{2} \\times 6 \\times 6 = 18\\)。弓形面积 \\(= 9\\pi - 18 \\approx 28.27 - 18 = 10.27\\)。'
                }
            ]
        }
    ]
});
