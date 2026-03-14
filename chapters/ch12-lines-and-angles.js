// === Chapter 12: 线与角 (Lines and Angles) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch12',
    number: 12,
    title: '线与角',
    subtitle: '认识直线、角与平行',
    sections: [
        // ============================================================
        // Section 1: 直线、射线与线段
        // ============================================================
        {
            id: 'sec-lines',
            title: '直线、射线与线段',
            content: `
<h2>直线、射线与线段</h2>

<p>在几何学中，<strong>点</strong>和<strong>线</strong>是最基本的图形。一个点没有大小，只有位置；而线则是由无穷多个点组成的。根据线是否有端点、是否可以向两端延伸，我们将线分为三种基本类型：直线、射线和线段。</p>

<p>想象一根无限长的、没有弯曲的细线，它向两个方向无限延伸，这就是<strong>直线</strong>的直观形象。如果我们在直线上取一个点，只保留一侧的部分，就得到了<strong>射线</strong>。如果在直线上取两个点，保留它们之间的部分，就得到了<strong>线段</strong>。</p>

<div class="env-block definition"><div class="env-title">定义 12.1 直线、射线与线段</div><div class="env-body">
<ul>
<li><strong>直线</strong>：向两个方向无限延伸，没有端点。经过两点 \\(A\\)、\\(B\\) 的直线记作直线 \\(AB\\)（或直线 \\(l\\)）。</li>
<li><strong>射线</strong>：从一个端点出发，向一个方向无限延伸。从点 \\(O\\) 出发经过点 \\(A\\) 的射线记作射线 \\(OA\\)。</li>
<li><strong>线段</strong>：直线上两点之间的部分，有两个端点。以 \\(A\\)、\\(B\\) 为端点的线段记作线段 \\(AB\\)（或 \\(\\overline{AB}\\)），其长度记作 \\(|AB|\\)。</li>
</ul>
</div></div>

<div class="env-block remark"><div class="env-title">比较</div><div class="env-body">
<table style="width:100%;border-collapse:collapse;margin:8px 0;text-align:center;">
<tr style="border-bottom:1px solid #30363d;"><th style="padding:6px;"></th><th style="padding:6px;">端点数</th><th style="padding:6px;">延伸方向</th><th style="padding:6px;">能否度量长度</th></tr>
<tr style="border-bottom:1px solid #30363d;"><td style="padding:6px;">直线</td><td style="padding:6px;">0</td><td style="padding:6px;">两个方向</td><td style="padding:6px;">不能</td></tr>
<tr style="border-bottom:1px solid #30363d;"><td style="padding:6px;">射线</td><td style="padding:6px;">1</td><td style="padding:6px;">一个方向</td><td style="padding:6px;">不能</td></tr>
<tr><td style="padding:6px;">线段</td><td style="padding:6px;">2</td><td style="padding:6px;">不延伸</td><td style="padding:6px;">能</td></tr>
</table>
</div></div>

<div class="env-block theorem"><div class="env-title">公理 12.1 两点确定一条直线</div><div class="env-body">
<p>经过两个不同的点，有且只有一条直线。</p>
<p>这个公理告诉我们：两点确定一条直线。这是几何中最基本的事实之一，也是用直尺画线的理论依据。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">公理 12.2 线段的性质</div><div class="env-body">
<p>两点之间，线段最短。</p>
<p>两点之间线段的长度，叫做这两点之间的<strong>距离</strong>。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 1</div><div class="env-body">
<p>如图，平面上有三个点 \\(A\\)、\\(B\\)、\\(C\\)（不在同一条直线上），可以画几条直线？</p>
<p><strong>解</strong>：过 \\(A\\)、\\(B\\) 两点画一条直线；过 \\(A\\)、\\(C\\) 两点画一条直线；过 \\(B\\)、\\(C\\) 两点画一条直线。</p>
<p>共可画 \\(3\\) 条直线。一般地，\\(n\\) 个点（无三点共线）可确定 \\(\\dfrac{n(n-1)}{2}\\) 条直线。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-line-types"></div>

<h3>线段的中点</h3>

<p>把一条线段分成两段相等的线段的点，叫做这条线段的<strong>中点</strong>。</p>

<div class="env-block definition"><div class="env-title">定义 12.2 线段的中点</div><div class="env-body">
<p>若点 \\(M\\) 在线段 \\(AB\\) 上，且 \\(AM = MB = \\dfrac{1}{2}AB\\)，则点 \\(M\\) 叫做线段 \\(AB\\) 的<strong>中点</strong>。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 2</div><div class="env-body">
<p>已知线段 \\(AB = 10\\,\\text{cm}\\)，\\(M\\) 是 \\(AB\\) 的中点，\\(N\\) 是 \\(MB\\) 的中点，求 \\(AN\\) 的长度。</p>
<p><strong>解</strong>：因为 \\(M\\) 是 \\(AB\\) 的中点，所以 \\(AM = MB = 5\\,\\text{cm}\\)。</p>
<p>因为 \\(N\\) 是 \\(MB\\) 的中点，所以 \\(MN = NB = 2.5\\,\\text{cm}\\)。</p>
<p>所以 \\(AN = AM + MN = 5 + 2.5 = 7.5\\,\\text{cm}\\)。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>直线、射线、线段的关系可以这样记忆：线段是直线的"一截"，射线是直线的"一半"。线段有两个端点，射线有一个端点，直线没有端点。它们的共同点是都是"直"的，没有弯曲。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-line-types',
                    title: '直线、射线与线段',
                    description: '拖动端点观察三种线的区别。注意直线向两端延伸，射线只从端点向一个方向延伸，线段有两个端点。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ptA = viz.addDraggable('A', -3, 2, viz.colors.blue, 8, function() { draw(); });
                        var ptB = viz.addDraggable('B', 3, 2, viz.colors.blue, 8, function() { draw(); });

                        var mode = 'segment';
                        VizEngine.createButton(controls, '线段', function() { mode = 'segment'; draw(); });
                        VizEngine.createButton(controls, '射线', function() { mode = 'ray'; draw(); });
                        VizEngine.createButton(controls, '直线', function() { mode = 'line'; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ax = ptA.x, ay = ptA.y;
                            var bx = ptB.x, by = ptB.y;
                            var dx = bx - ax, dy = by - ay;
                            var len = Math.sqrt(dx * dx + dy * dy);
                            if (len < 0.01) len = 1;
                            var ux = dx / len, uy = dy / len;
                            var ext = 20;

                            if (mode === 'segment') {
                                viz.drawSegment(ax, ay, bx, by, viz.colors.teal, 2);
                                viz.drawPoint(ax, ay, viz.colors.blue, 'A', 6);
                                viz.drawPoint(bx, by, viz.colors.blue, 'B', 6);
                                viz.screenText('线段 AB: 有两个端点', viz.width / 2, 25, viz.colors.teal, 14);
                            } else if (mode === 'ray') {
                                var ex = ax + ux * ext, ey = ay + uy * ext;
                                viz.drawSegment(ax, ay, ex, ey, viz.colors.orange, 2);
                                viz.drawPoint(ax, ay, viz.colors.blue, 'O(端点)', 6);
                                viz.drawPoint(bx, by, viz.colors.muted, 'A(方向)', 5);
                                viz.screenText('射线 OA: 一个端点，向一个方向延伸', viz.width / 2, 25, viz.colors.orange, 14);
                            } else {
                                var lx1 = ax - ux * ext, ly1 = ay - uy * ext;
                                var lx2 = ax + ux * ext, ly2 = ay + uy * ext;
                                viz.drawSegment(lx1, ly1, lx2, ly2, viz.colors.green, 2);
                                viz.drawPoint(ax, ay, viz.colors.muted, 'A', 5);
                                viz.drawPoint(bx, by, viz.colors.muted, 'B', 5);
                                viz.screenText('直线 AB: 无端点，向两个方向延伸', viz.width / 2, 25, viz.colors.green, 14);
                            }

                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '直线、射线和线段各有几个端点？它们之间有什么联系和区别？',
                    hint: '从端点数量和是否可以延伸两方面考虑。',
                    solution: '直线没有端点，可以向两个方向无限延伸；射线有 1 个端点，可以向一个方向无限延伸；线段有 2 个端点，不能延伸。线段和射线都是直线的一部分。'
                },
                {
                    question: '平面上有 4 个点，其中没有三点共线，能确定几条直线？',
                    hint: '利用公式 \\(\\dfrac{n(n-1)}{2}\\)，其中 \\(n = 4\\)。',
                    solution: '\\(\\dfrac{4 \\times 3}{2} = 6\\) 条直线。'
                },
                {
                    question: '已知线段 \\(AB = 8\\,\\text{cm}\\)，\\(C\\) 是线段 \\(AB\\) 上一点，且 \\(AC = 3\\,\\text{cm}\\)，\\(M\\) 是线段 \\(BC\\) 的中点，求 \\(AM\\) 的长度。',
                    hint: '先求 \\(BC\\)，再求 \\(BM\\)（或 \\(CM\\)），最后求 \\(AM\\)。',
                    solution: '\\(BC = AB - AC = 8 - 3 = 5\\,\\text{cm}\\)。\\(M\\) 是 \\(BC\\) 的中点，所以 \\(CM = \\dfrac{1}{2}BC = 2.5\\,\\text{cm}\\)。因此 \\(AM = AC + CM = 3 + 2.5 = 5.5\\,\\text{cm}\\)。'
                },
                {
                    question: '如图，射线 \\(OA\\) 与射线 \\(OB\\) 是同一条直线吗？射线 \\(OA\\) 与射线 \\(AO\\) 是同一条射线吗？为什么？',
                    hint: '射线的表示中，第一个字母是端点。',
                    solution: '射线 \\(OA\\) 与射线 \\(OB\\) 不一定是同一条直线（只有当 \\(O\\)、\\(A\\)、\\(B\\) 三点共线时才是）。射线 \\(OA\\) 与射线 \\(AO\\) 不是同一条射线，因为它们的端点不同：射线 \\(OA\\) 以 \\(O\\) 为端点，射线 \\(AO\\) 以 \\(A\\) 为端点。'
                },
                {
                    question: '已知 \\(A\\)、\\(B\\)、\\(C\\) 三点在同一条直线上，\\(AB = 12\\,\\text{cm}\\)，\\(BC = 4\\,\\text{cm}\\)，求 \\(AC\\) 的长度（考虑所有情况）。',
                    hint: '\\(C\\) 可能在 \\(A\\)、\\(B\\) 之间，也可能在 \\(AB\\) 的延长线上。',
                    solution: '若 \\(C\\) 在 \\(A\\)、\\(B\\) 之间，则 \\(AC = AB - BC = 12 - 4 = 8\\,\\text{cm}\\)。若 \\(C\\) 在 \\(B\\) 的另一侧（即 \\(B\\) 在 \\(A\\)、\\(C\\) 之间），则 \\(AC = AB + BC = 12 + 4 = 16\\,\\text{cm}\\)。所以 \\(AC = 8\\,\\text{cm}\\) 或 \\(16\\,\\text{cm}\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 相交线
        // ============================================================
        {
            id: 'sec-intersecting',
            title: '相交线',
            content: `
<h2>相交线</h2>

<p>当两条直线在一个点处相交时，会形成四个角。这四个角之间存在着有趣而重要的关系。理解这些关系，是学习几何推理的第一步。</p>

<h3>角的概念</h3>

<p>我们先回顾一下<strong>角</strong>的定义。从一个点出发的两条射线所组成的图形叫做角。这个点叫做角的<strong>顶点</strong>，两条射线叫做角的<strong>两边</strong>。</p>

<div class="env-block definition"><div class="env-title">定义 12.3 角与角的度量</div><div class="env-body">
<p>从一个点出发的两条射线组成的图形叫做<strong>角</strong>。角的大小用<strong>度</strong>来度量。</p>
<ul>
<li>周角 = \\(360°\\)</li>
<li>平角 = \\(180°\\)（角的两边在同一条直线上，方向相反）</li>
<li>直角 = \\(90°\\)</li>
<li>锐角：\\(0° < \\alpha < 90°\\)</li>
<li>钝角：\\(90° < \\alpha < 180°\\)</li>
</ul>
<p>角度的换算：\\(1° = 60'\\)（分），\\(1' = 60''\\)（秒）。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-angle-measure"></div>

<h3>对顶角与邻补角</h3>

<p>两条直线相交时产生的四个角中，有两类特殊的角对关系。</p>

<div class="env-block definition"><div class="env-title">定义 12.4 对顶角与邻补角</div><div class="env-body">
<p>两条直线相交时：</p>
<ul>
<li><strong>对顶角</strong>：有公共顶点，且角的两边互为反向延长线的两个角。即在交点处"对着"的两个角。</li>
<li><strong>邻补角</strong>：有一条公共边，另一条边互为反向延长线的两个角。即"相邻"且互补的两个角。</li>
</ul>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 12.1 对顶角相等</div><div class="env-body">
<p>对顶角相等。</p>
<p><strong>证明</strong>：设两条直线相交，形成角 \\(\\angle 1\\)、\\(\\angle 2\\)、\\(\\angle 3\\)、\\(\\angle 4\\)（按顺序排列）。</p>
<p>因为 \\(\\angle 1\\) 与 \\(\\angle 2\\) 是邻补角，所以 \\(\\angle 1 + \\angle 2 = 180°\\)。</p>
<p>因为 \\(\\angle 2\\) 与 \\(\\angle 3\\) 也是邻补角，所以 \\(\\angle 2 + \\angle 3 = 180°\\)。</p>
<p>因此 \\(\\angle 1 = 180° - \\angle 2 = \\angle 3\\)。</p>
<p>即 \\(\\angle 1\\) 与 \\(\\angle 3\\) 相等（对顶角相等）。同理 \\(\\angle 2 = \\angle 4\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 3</div><div class="env-body">
<p>两条直线相交，其中一个角为 \\(65°\\)，求其余三个角的度数。</p>
<p><strong>解</strong>：设 \\(\\angle 1 = 65°\\)。</p>
<p>\\(\\angle 2\\)（邻补角）\\(= 180° - 65° = 115°\\)。</p>
<p>\\(\\angle 3\\)（对顶角）\\(= \\angle 1 = 65°\\)。</p>
<p>\\(\\angle 4\\)（对顶角于 \\(\\angle 2\\)）\\(= 115°\\)。</p>
</div></div>

<h3>垂线</h3>

<p>在所有相交线中，有一种最特殊的情况：两条直线相交成直角。</p>

<div class="env-block definition"><div class="env-title">定义 12.5 垂直与垂线</div><div class="env-body">
<p>当两条直线相交所成的角为 \\(90°\\)（直角）时，这两条直线<strong>互相垂直</strong>。其中一条直线叫做另一条直线的<strong>垂线</strong>，交点叫做<strong>垂足</strong>。</p>
<p>直线 \\(a\\) 垂直于直线 \\(b\\)，记作 \\(a \\perp b\\)。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 12.1 垂线的性质</div><div class="env-body">
<p>（1）过一点有且只有一条直线与已知直线垂直。</p>
<p>（2）连接直线外一点与直线上各点的所有线段中，<strong>垂线段最短</strong>。</p>
<p>从直线外一点向这条直线作垂线，这个点到垂足之间的距离叫做<strong>点到直线的距离</strong>。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>为什么垂线段最短？想象从你站的位置到一面墙的距离。你可以斜着走，也可以直直地走向墙面。直直走过去（垂直于墙面）的路径最短。这就是"垂线段最短"的生活原型。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-intersecting-angles"></div>

<div class="env-block example"><div class="env-title">例 4</div><div class="env-body">
<p>如图，直线 \\(AB\\) 与 \\(CD\\) 相交于点 \\(O\\)，\\(\\angle AOC = 40°\\)，\\(OE\\) 平分 \\(\\angle BOD\\)，求 \\(\\angle AOE\\)。</p>
<p><strong>解</strong>：因为 \\(\\angle AOC\\) 与 \\(\\angle BOD\\) 是对顶角，所以 \\(\\angle BOD = \\angle AOC = 40°\\)。</p>
<p>因为 \\(OE\\) 平分 \\(\\angle BOD\\)，所以 \\(\\angle BOE = \\dfrac{1}{2} \\times 40° = 20°\\)。</p>
<p>因为 \\(\\angle AOB = 180° - \\angle AOC = 180° - 40° = 140°\\)，</p>
<p>所以 \\(\\angle AOE = \\angle AOB + \\angle BOE = 140° + 20° = 160°\\)。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-angle-measure',
                    title: '交互式量角器',
                    description: '拖动射线的端点来改变角的大小，观察角度的变化。注意区分锐角、直角和钝角。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ptA = viz.addDraggable('A', 4, 0, viz.colors.orange, 8, function() { draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);

                            var ox = 0, oy = 0;
                            var ax = ptA.x, ay = ptA.y;
                            var angle = Math.atan2(ay - oy, ax - ox);
                            var angleDeg = angle * 180 / Math.PI;
                            if (angleDeg < 0) angleDeg += 360;

                            // Draw fixed ray along positive x-axis
                            viz.drawSegment(ox, oy, 7, 0, viz.colors.blue, 2);
                            // Draw movable ray
                            var len = 7;
                            var rx = ox + len * Math.cos(angle);
                            var ry = oy + len * Math.sin(angle);
                            viz.drawSegment(ox, oy, rx, ry, viz.colors.orange, 2);

                            // Draw arc for angle
                            var ctx = viz.ctx;
                            var sp = viz.toScreen(ox, oy);
                            ctx.beginPath();
                            ctx.arc(sp[0], sp[1], 50, -angle, 0);
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.stroke();

                            // Angle label
                            var midAngle = angle / 2;
                            var lx = ox + 2 * Math.cos(midAngle);
                            var ly = oy + 2 * Math.sin(midAngle);
                            viz.drawText(angleDeg.toFixed(1) + '°', lx, ly, viz.colors.teal, 14, 'center');

                            // Vertex
                            viz.drawPoint(ox, oy, viz.colors.white, 'O', 5);

                            // Type label
                            var typeStr = '';
                            if (Math.abs(angleDeg - 90) < 0.5) typeStr = '直角';
                            else if (angleDeg < 90) typeStr = '锐角';
                            else if (angleDeg < 180) typeStr = '钝角';
                            else if (Math.abs(angleDeg - 180) < 0.5) typeStr = '平角';
                            else typeStr = '优角(反角)';
                            viz.screenText(typeStr + ' (' + angleDeg.toFixed(1) + '°)', viz.width / 2, 25, viz.colors.white, 15);

                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-intersecting-angles',
                    title: '相交线与对顶角',
                    description: '拖动射线端点改变两条相交直线的夹角，观察对顶角相等、邻补角互补的关系。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ptA = viz.addDraggable('A', 4, 2, viz.colors.orange, 8, function() { draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);

                            var ox = 0, oy = 0;
                            var ax = ptA.x, ay = ptA.y;
                            var angle1 = Math.atan2(ay, ax);
                            var ext = 12;

                            // Line 1: horizontal
                            viz.drawSegment(-ext, 0, ext, 0, viz.colors.blue, 2);
                            // Line 2: through origin at angle1
                            var dx = Math.cos(angle1), dy = Math.sin(angle1);
                            viz.drawSegment(-dx * ext, -dy * ext, dx * ext, dy * ext, viz.colors.orange, 2);

                            // Compute angles
                            var ang = Math.abs(angle1 * 180 / Math.PI);
                            if (ang > 180) ang = 360 - ang;
                            var supplement = 180 - ang;

                            // Draw angle arcs
                            var ctx = viz.ctx;
                            var sp = viz.toScreen(0, 0);
                            var r = 35;

                            // Angle 1 (between positive x-axis and ray)
                            ctx.beginPath();
                            ctx.arc(sp[0], sp[1], r, -angle1, 0);
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.stroke();

                            // Angle 3 (opposite, between negative x-axis and opposite ray)
                            ctx.beginPath();
                            ctx.arc(sp[0], sp[1], r, Math.PI - angle1, Math.PI);
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.stroke();

                            // Angle 2
                            var r2 = 45;
                            ctx.beginPath();
                            ctx.arc(sp[0], sp[1], r2, -Math.PI, -angle1);
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.stroke();

                            // Angle 4
                            ctx.beginPath();
                            ctx.arc(sp[0], sp[1], r2, 0, Math.PI - angle1);
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.stroke();

                            // Labels
                            viz.drawPoint(0, 0, viz.colors.white, 'O', 4);

                            viz.screenText(
                                '对顶角: ∠1 = ∠3 = ' + ang.toFixed(1) + '°    ∠2 = ∠4 = ' + supplement.toFixed(1) + '°',
                                viz.width / 2, 25, viz.colors.teal, 13
                            );
                            viz.screenText(
                                '邻补角: ∠1 + ∠2 = ' + (ang + supplement).toFixed(1) + '° = 180°',
                                viz.width / 2, 45, viz.colors.red, 13
                            );

                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '两条直线相交，形成的四个角中，一个角为 \\(72°\\)，求其余三个角。',
                    hint: '利用对顶角相等和邻补角互补。',
                    solution: '设 \\(\\angle 1 = 72°\\)。对顶角 \\(\\angle 3 = 72°\\)。邻补角 \\(\\angle 2 = 180° - 72° = 108°\\)，\\(\\angle 4 = 108°\\)。'
                },
                {
                    question: '两条直线相交，若其中一对对顶角的和为 \\(100°\\)，求每个角的度数。',
                    hint: '对顶角相等，设对顶角为 \\(x\\)，则 \\(2x = 100°\\)。',
                    solution: '设对顶角为 \\(x\\)，则 \\(2x = 100°\\)，解得 \\(x = 50°\\)。所以四个角分别为 \\(50°\\)、\\(130°\\)、\\(50°\\)、\\(130°\\)。'
                },
                {
                    question: '已知 \\(\\angle AOB = 35°\\)，\\(\\angle BOC = 90°\\)，且 \\(OA\\)、\\(OB\\)、\\(OC\\) 是从点 \\(O\\) 出发的三条射线，求 \\(\\angle AOC\\) 的度数（考虑所有情况）。',
                    hint: '射线 \\(OC\\) 可能在 \\(\\angle AOB\\) 外侧的两个不同方向。',
                    solution: '若 \\(OB\\) 在 \\(\\angle AOC\\) 的内部，则 \\(\\angle AOC = \\angle AOB + \\angle BOC = 35° + 90° = 125°\\)。若 \\(OA\\) 在 \\(\\angle BOC\\) 的内部，则 \\(\\angle AOC = \\angle BOC - \\angle AOB = 90° - 35° = 55°\\)。所以 \\(\\angle AOC = 125°\\) 或 \\(55°\\)。'
                },
                {
                    question: '已知直线 \\(AB \\perp CD\\)，垂足为 \\(O\\)，射线 \\(OE\\) 平分 \\(\\angle AOC\\)，求 \\(\\angle BOE\\) 的度数。',
                    hint: '先求 \\(\\angle AOC\\)，再利用角平分线求 \\(\\angle AOE\\)。',
                    solution: '因为 \\(AB \\perp CD\\)，所以 \\(\\angle AOC = 90°\\)。因为 \\(OE\\) 平分 \\(\\angle AOC\\)，所以 \\(\\angle AOE = 45°\\)。因此 \\(\\angle BOE = 180° - \\angle AOE = 180° - 45° = 135°\\)。'
                }
            ]
        },

        // ============================================================
        // Section 3: 平行线
        // ============================================================
        {
            id: 'sec-parallel',
            title: '平行线',
            content: `
<h2>平行线</h2>

<p>在同一个平面内，两条直线的位置关系只有两种：<strong>相交</strong>或<strong>平行</strong>。相交线我们已经学过了，现在来研究平行线。</p>

<div class="env-block definition"><div class="env-title">定义 12.6 平行线</div><div class="env-body">
<p>在同一平面内，不相交的两条直线叫做<strong>平行线</strong>。</p>
<p>直线 \\(a\\) 平行于直线 \\(b\\)，记作 \\(a \\parallel b\\)。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">公理 12.3 平行公理</div><div class="env-body">
<p>过直线外一点，有且只有一条直线与已知直线平行。</p>
<p><strong>推论</strong>：如果两条直线都与第三条直线平行，那么这两条直线也互相平行。即：若 \\(a \\parallel b\\) 且 \\(b \\parallel c\\)，则 \\(a \\parallel c\\)。</p>
</div></div>

<h3>平行线的判定</h3>

<p>当一条直线与两条直线都相交时，这条直线叫做<strong>截线</strong>。截线与两条被截直线形成 8 个角，其中有三组重要的角对关系：<strong>同位角</strong>、<strong>内错角</strong>和<strong>同旁内角</strong>。</p>

<div class="env-block definition"><div class="env-title">定义 12.7 三线八角</div><div class="env-body">
<p>一条直线（截线）与两条直线相交时：</p>
<ul>
<li><strong>同位角</strong>：在截线的同侧，分别在两条被截直线的同方向（如都在上方），形成"F"形。</li>
<li><strong>内错角</strong>：在截线的两侧，都在两条被截直线之间（内部），形成"Z"形或"N"形。</li>
<li><strong>同旁内角</strong>：在截线的同侧，都在两条被截直线之间（内部），形成"U"形。</li>
</ul>
</div></div>

<div class="viz-placeholder" data-viz="viz-parallel-transversal"></div>

<div class="env-block theorem"><div class="env-title">定理 12.2 平行线的判定</div><div class="env-body">
<p>以下条件中，任意一个成立，即可判定两条直线平行：</p>
<ul>
<li><strong>同位角相等</strong> \\(\\Rightarrow\\) 两直线平行</li>
<li><strong>内错角相等</strong> \\(\\Rightarrow\\) 两直线平行</li>
<li><strong>同旁内角互补</strong>（和为 \\(180°\\)）\\(\\Rightarrow\\) 两直线平行</li>
</ul>
</div></div>

<h3>平行线的性质</h3>

<p>平行线的判定告诉我们如何证明两条直线平行。反过来，如果已知两条直线平行，我们可以得到角的关系。</p>

<div class="env-block theorem"><div class="env-title">定理 12.3 平行线的性质</div><div class="env-body">
<p>若两条直线平行，则被截线所截时：</p>
<ul>
<li>两直线平行 \\(\\Rightarrow\\) <strong>同位角相等</strong></li>
<li>两直线平行 \\(\\Rightarrow\\) <strong>内错角相等</strong></li>
<li>两直线平行 \\(\\Rightarrow\\) <strong>同旁内角互补</strong></li>
</ul>
<p>注意：判定定理和性质定理是<strong>互逆定理</strong>。判定定理"从角到平行"，性质定理"从平行到角"。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>记忆这三对角的窍门：用字母形状来辨认。"F"形找同位角，"Z"形找内错角，"U"形找同旁内角。在图中找到这些字母形状，就能快速识别出对应的角对关系。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 5</div><div class="env-body">
<p>如图，直线 \\(a \\parallel b\\)，截线 \\(c\\) 与 \\(a\\)、\\(b\\) 分别交于点 \\(A\\)、\\(B\\)，已知 \\(\\angle 1 = 70°\\)，求 \\(\\angle 2\\)（\\(\\angle 1\\) 与 \\(\\angle 2\\) 为内错角）。</p>
<p><strong>解</strong>：因为 \\(a \\parallel b\\)（已知），</p>
<p>所以 \\(\\angle 2 = \\angle 1 = 70°\\)（两直线平行，内错角相等）。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 6</div><div class="env-body">
<p>已知 \\(\\angle 1 = \\angle 2\\)（如图，\\(\\angle 1\\)、\\(\\angle 2\\) 是同位角），求证：\\(a \\parallel b\\)。</p>
<p><strong>证明</strong>：因为 \\(\\angle 1 = \\angle 2\\)（已知），</p>
<p>且 \\(\\angle 1\\)、\\(\\angle 2\\) 是直线 \\(a\\)、\\(b\\) 被截线 \\(c\\) 所截的同位角，</p>
<p>所以 \\(a \\parallel b\\)（同位角相等，两直线平行）。</p>
</div></div>

<div class="env-block warning"><div class="env-title">注意</div><div class="env-body">
<p>使用平行线的性质定理时，必须先确认"两直线平行"这个前提条件。如果还没有证明平行，就直接使用性质定理，推理就是不严谨的。</p>
<p>同样，使用判定定理时，必须先确认角的关系（同位角相等、内错角相等或同旁内角互补），再得出平行的结论。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-parallel-proof"></div>

<div class="env-block example"><div class="env-title">例 7</div><div class="env-body">
<p>如图，\\(AB \\parallel CD\\)，\\(\\angle ABE = 50°\\)，\\(\\angle DCE = 30°\\)，求 \\(\\angle BEC\\)。</p>
<p><strong>解</strong>：过点 \\(E\\) 作 \\(EF \\parallel AB\\)。</p>
<p>因为 \\(AB \\parallel CD\\)，所以 \\(EF \\parallel CD\\)（平行于同一直线的两直线平行）。</p>
<p>因为 \\(AB \\parallel EF\\)，所以 \\(\\angle ABE = \\angle BEF = 50°\\)（两直线平行，内错角相等）。</p>
<p>因为 \\(EF \\parallel CD\\)，所以 \\(\\angle DCE = \\angle CEF = 30°\\)（两直线平行，内错角相等）。</p>
<p>所以 \\(\\angle BEC = \\angle BEF + \\angle CEF = 50° + 30° = 80°\\)。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-parallel-transversal',
                    title: '平行线与截线',
                    description: '拖动截线的角度，观察同位角、内错角和同旁内角的关系。当两条直线平行时，同位角相等，内错角相等，同旁内角互补。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ptT = viz.addDraggable('T', 2, 4, viz.colors.orange, 8, function() { draw(); });

                        var showType = 'corresponding'; // corresponding, alternate, co-interior
                        VizEngine.createButton(controls, '同位角 (F)', function() { showType = 'corresponding'; draw(); });
                        VizEngine.createButton(controls, '内错角 (Z)', function() { showType = 'alternate'; draw(); });
                        VizEngine.createButton(controls, '同旁内角 (U)', function() { showType = 'co-interior'; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);

                            // Two parallel lines
                            var y1 = 2, y2 = -2;
                            viz.drawSegment(-7, y1, 7, y1, viz.colors.blue, 2);
                            viz.drawSegment(-7, y2, 7, y2, viz.colors.blue, 2);

                            // Parallel markers
                            viz.drawText('a', -6.5, y1 + 0.5, viz.colors.blue, 14);
                            viz.drawText('b', -6.5, y2 + 0.5, viz.colors.blue, 14);
                            viz.drawText('a ∥ b', -6, 0, viz.colors.muted, 12);

                            // Transversal through point T
                            var tx = ptT.x, ty = ptT.y;
                            var angle = Math.atan2(ty - 0, tx - 0);
                            var dx = Math.cos(angle), dy = Math.sin(angle);

                            // Find intersection with y = y1 and y = y2
                            if (Math.abs(dy) < 0.01) dy = 0.01;
                            var t1 = (y1) / dy;
                            var t2 = (y2) / dy;
                            var ix1 = dx * t1, iy1 = y1;
                            var ix2 = dx * t2, iy2 = y2;

                            // Draw transversal extended
                            var ext = 15;
                            viz.drawSegment(dx * (-ext), dy * (-ext), dx * ext, dy * ext, viz.colors.orange, 2);

                            // Intersection points
                            viz.drawPoint(ix1, iy1, viz.colors.white, 'A', 4);
                            viz.drawPoint(ix2, iy2, viz.colors.white, 'B', 4);

                            // Compute angle of transversal with horizontal
                            var a = Math.atan2(dy, dx);
                            var angDeg = a * 180 / Math.PI;
                            // Angle at intersection = angle between transversal and line a (horizontal)
                            var alpha = Math.abs(angDeg);
                            if (alpha > 90) alpha = 180 - alpha;

                            var ctx = viz.ctx;
                            var r = 30;

                            if (showType === 'corresponding') {
                                // Same position at both intersections: angle above-left at A and B
                                var spA = viz.toScreen(ix1, iy1);
                                var spB = viz.toScreen(ix2, iy2);
                                // Arc from horizontal to transversal (upper-left)
                                ctx.beginPath();
                                ctx.arc(spA[0], spA[1], r, -Math.PI, -a);
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 3;
                                ctx.stroke();

                                ctx.beginPath();
                                ctx.arc(spB[0], spB[1], r, -Math.PI, -a);
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 3;
                                ctx.stroke();

                                var suppAngle = 180 - alpha;
                                viz.screenText('同位角 (F形): ∠1 = ∠2 = ' + suppAngle.toFixed(1) + '°', viz.width / 2, 25, viz.colors.teal, 14);
                            } else if (showType === 'alternate') {
                                // Interior angles on opposite sides
                                var spA = viz.toScreen(ix1, iy1);
                                var spB = viz.toScreen(ix2, iy2);
                                // At A: below the line (interior), on one side of transversal
                                ctx.beginPath();
                                ctx.arc(spA[0], spA[1], r, 0, Math.PI - a);
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 3;
                                ctx.stroke();

                                // At B: above the line (interior), on other side of transversal
                                ctx.beginPath();
                                ctx.arc(spB[0], spB[1], r, -a, 0);
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 3;
                                ctx.stroke();

                                viz.screenText('内错角 (Z形): ∠1 = ∠2 = ' + alpha.toFixed(1) + '°', viz.width / 2, 25, viz.colors.green, 14);
                            } else {
                                // Interior angles on same side
                                var spA = viz.toScreen(ix1, iy1);
                                var spB = viz.toScreen(ix2, iy2);
                                ctx.beginPath();
                                ctx.arc(spA[0], spA[1], r, 0, Math.PI - a);
                                ctx.strokeStyle = viz.colors.red;
                                ctx.lineWidth = 3;
                                ctx.stroke();

                                ctx.beginPath();
                                ctx.arc(spB[0], spB[1], r, -Math.PI + a, 0);
                                ctx.strokeStyle = viz.colors.red;
                                ctx.lineWidth = 3;
                                ctx.stroke();

                                viz.screenText('同旁内角 (U形): ∠1 + ∠2 = ' + alpha.toFixed(1) + '° + ' + (180 - alpha).toFixed(1) + '° = 180°', viz.width / 2, 25, viz.colors.red, 14);
                            }

                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-parallel-proof',
                    title: '辅助线法求角',
                    description: '经典例题：两平行线之间的折线角。拖动点E观察角度变化，理解"过点作平行线"的辅助线方法。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ptE = viz.addDraggable('E', 0, 0, viz.colors.teal, 8, function() { draw(); });

                        var angABE = 50;
                        var angDCE = 30;
                        VizEngine.createSlider(controls, '∠ABE', 10, 80, 50, 1, function(v) { angABE = v; draw(); });
                        VizEngine.createSlider(controls, '∠DCE', 10, 80, 30, 1, function(v) { angDCE = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);

                            var y1 = 3, y2 = -3;

                            // Line AB (top)
                            viz.drawSegment(-7, y1, 7, y1, viz.colors.blue, 2);
                            viz.drawText('A', -6.5, y1 + 0.5, viz.colors.blue, 13);
                            viz.drawText('B', -2.5, y1 + 0.5, viz.colors.blue, 13);

                            // Line CD (bottom)
                            viz.drawSegment(-7, y2, 7, y2, viz.colors.blue, 2);
                            viz.drawText('C', 2.5, y2 + 0.5, viz.colors.blue, 13);
                            viz.drawText('D', 6.5, y2 + 0.5, viz.colors.blue, 13);

                            // Parallel markers
                            viz.drawText('AB ∥ CD', -6, 0, viz.colors.muted, 11);

                            var bx = -2, ex = ptE.x, ey = ptE.y;
                            var cx = 3;

                            // Clamp E between the lines
                            if (ey > y1 - 0.5) ey = y1 - 0.5;
                            if (ey < y2 + 0.5) ey = y2 + 0.5;

                            // Draw BE and CE
                            viz.drawSegment(bx, y1, ex, ey, viz.colors.orange, 2);
                            viz.drawSegment(cx, y2, ex, ey, viz.colors.orange, 2);

                            // Auxiliary line through E parallel to AB
                            viz.drawSegment(-7, ey, 7, ey, viz.colors.muted, 1, true);
                            viz.drawText('EF (辅助线)', 4, ey + 0.4, viz.colors.muted, 10);

                            // Compute ∠BEC
                            var totalAngle = angABE + angDCE;

                            // Draw angle arcs at B
                            var ctx = viz.ctx;
                            var spB = viz.toScreen(bx, y1);
                            ctx.beginPath();
                            var beAngle = Math.atan2(ey - y1, ex - bx);
                            ctx.arc(spB[0], spB[1], 25, -beAngle, 0);
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.stroke();
                            viz.drawText(angABE + '°', bx + 1.2, y1 - 0.8, viz.colors.teal, 11);

                            // Draw angle arcs at C
                            var spC = viz.toScreen(cx, y2);
                            ctx.beginPath();
                            var ceAngle = Math.atan2(ey - y2, ex - cx);
                            ctx.arc(spC[0], spC[1], 25, -Math.PI, -ceAngle);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.stroke();
                            viz.drawText(angDCE + '°', cx - 1.5, y2 + 0.8, viz.colors.green, 11);

                            // Point labels
                            viz.drawPoint(bx, y1, viz.colors.white, '', 4);
                            viz.drawPoint(cx, y2, viz.colors.white, '', 4);
                            viz.drawPoint(ex, ey, viz.colors.teal, 'E', 5);

                            // Result
                            viz.screenText(
                                '∠BEF = ∠ABE = ' + angABE + '° (内错角)    ∠CEF = ∠DCE = ' + angDCE + '° (内错角)',
                                viz.width / 2, viz.height - 40, viz.colors.muted, 11
                            );
                            viz.screenText(
                                '∠BEC = ∠BEF + ∠CEF = ' + angABE + '° + ' + angDCE + '° = ' + totalAngle + '°',
                                viz.width / 2, viz.height - 18, viz.colors.white, 13
                            );

                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '如图，直线 \\(a \\parallel b\\)，截线 \\(c\\) 与 \\(a\\)、\\(b\\) 分别相交，已知 \\(\\angle 1 = 55°\\)，求 \\(\\angle 1\\) 的同位角、内错角和同旁内角的度数。',
                    hint: '平行线被截线所截：同位角相等，内错角相等，同旁内角互补。',
                    solution: '同位角 \\(= \\angle 1 = 55°\\)；内错角 \\(= \\angle 1 = 55°\\)；同旁内角 \\(= 180° - 55° = 125°\\)。'
                },
                {
                    question: '已知 \\(\\angle 1 = 120°\\)，\\(\\angle 2 = 60°\\)，且 \\(\\angle 1\\) 和 \\(\\angle 2\\) 是两直线被截线所截的同旁内角。这两条直线平行吗？',
                    hint: '判断同旁内角是否互补。',
                    solution: '因为 \\(\\angle 1 + \\angle 2 = 120° + 60° = 180°\\)，同旁内角互补，所以这两条直线平行。'
                },
                {
                    question: '如图，\\(AB \\parallel CD\\)，\\(\\angle ABE = 40°\\)，\\(\\angle DCE = 35°\\)，求 \\(\\angle BEC\\)。',
                    hint: '过点 \\(E\\) 作辅助线 \\(EF \\parallel AB\\)，利用内错角相等。',
                    solution: '过点 \\(E\\) 作 \\(EF \\parallel AB\\)，则 \\(EF \\parallel CD\\)。\\(\\angle BEF = \\angle ABE = 40°\\)（内错角），\\(\\angle CEF = \\angle DCE = 35°\\)（内错角）。所以 \\(\\angle BEC = 40° + 35° = 75°\\)。'
                },
                {
                    question: '若 \\(a \\parallel b\\)，\\(b \\parallel c\\)，\\(a \\perp d\\)，则 \\(c\\) 与 \\(d\\) 的关系是什么？为什么？',
                    hint: '利用平行线的传递性和垂直的传递性。',
                    solution: '因为 \\(a \\parallel b\\)，\\(b \\parallel c\\)，所以 \\(a \\parallel c\\)（平行于同一直线的两直线平行）。又因为 \\(a \\perp d\\)，\\(a \\parallel c\\)，所以 \\(c \\perp d\\)（如果一条直线和两条平行线中的一条垂直，那么它也和另一条垂直）。'
                },
                {
                    question: '在三角形 \\(ABC\\) 中，\\(\\angle A = 80°\\)，\\(\\angle B = 60°\\)。过点 \\(C\\) 作 \\(CD \\parallel AB\\)，求 \\(\\angle ACD\\) 和 \\(\\angle BCD\\)。',
                    hint: '先求 \\(\\angle C\\)。然后利用 \\(CD \\parallel AB\\)，找到内错角关系。',
                    solution: '在三角形 \\(ABC\\) 中，\\(\\angle C = 180° - 80° - 60° = 40°\\)。因为 \\(CD \\parallel AB\\)，所以 \\(\\angle ACD = \\angle A = 80°\\)（错误！需要辨别角的位置）。正确做法：\\(\\angle ACD\\) 与 \\(\\angle A\\) 不一定是内错角。由 \\(CD \\parallel AB\\)，\\(AC\\) 是截线，所以 \\(\\angle ACD = \\angle BAC = 80°\\)（内错角相等）。又 \\(\\angle BCD = \\angle ACD - \\angle ACB = 80° - 40° = 40°\\)。或直接：\\(\\angle BCD\\) 与 \\(\\angle B\\) 是内错角（\\(BC\\) 为截线），所以 \\(\\angle BCD = \\angle B = 60°\\)，而 \\(\\angle ACD = \\angle ACB + \\angle BCD = 40° + 60° = 100°\\)。'
                }
            ]
        }
    ]
});
