// === Chapter 13: 三角形 (Triangles) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch13',
    number: 13,
    title: '三角形',
    subtitle: '三角形的性质与全等',
    sections: [
        // ============================================================
        // Section 1: 三角形分类与内角和
        // ============================================================
        {
            id: 'sec-classification',
            title: '三角形分类与内角和',
            content: `
<h2>三角形分类与内角和</h2>

<p>三角形是最基本的多边形,也是几何学的基石。任何多边形都可以分割成若干三角形,因此研究三角形的性质具有根本性的意义。三角形由三条线段首尾相连围成,记作 \\(\\triangle ABC\\),其中 \\(A\\)、\\(B\\)、\\(C\\) 是三个顶点。</p>

<div class="env-block definition"><div class="env-title">定义 13.1 三角形</div><div class="env-body">
<p>由不在同一直线上的三个点 \\(A\\)、\\(B\\)、\\(C\\) 以及连接它们的三条线段 \\(AB\\)、\\(BC\\)、\\(CA\\) 组成的图形,叫做<strong>三角形</strong>,记作 \\(\\triangle ABC\\)。</p>
<p>其中 \\(A\\)、\\(B\\)、\\(C\\) 叫做三角形的<strong>顶点</strong>,\\(AB\\)、\\(BC\\)、\\(CA\\) 叫做三角形的<strong>边</strong>,\\(\\angle A\\)、\\(\\angle B\\)、\\(\\angle C\\) 叫做三角形的<strong>内角</strong>（简称角）。</p>
</div></div>

<h3>按边分类</h3>

<p>根据三条边的长度关系,三角形可以分为三类。如果三条边互不相等,称为<strong>不等边三角形</strong>（也叫一般三角形）。如果有两条边相等,称为<strong>等腰三角形</strong>,相等的两边叫做"腰",第三边叫做"底边",两腰所夹的角叫"顶角",底边上的两个角叫"底角"。如果三条边都相等,称为<strong>等边三角形</strong>（也叫正三角形）。</p>

<div class="env-block definition"><div class="env-title">定义 13.2 按边分类</div><div class="env-body">
<ul>
<li><strong>不等边三角形</strong>：三边长度互不相等</li>
<li><strong>等腰三角形</strong>：有且仅有两边相等。等边为<strong>腰</strong>,第三边为<strong>底边</strong></li>
<li><strong>等边三角形</strong>：三边全部相等,三个内角都等于 \\(60°\\)</li>
</ul>
<p>等边三角形是等腰三角形的特殊情况。</p>
</div></div>

<h3>按角分类</h3>

<p>根据三个内角的大小,三角形还可以分为另外三类。关键在于最大角的类型:如果三个角都是锐角,就是锐角三角形;如果有一个直角,就是直角三角形;如果有一个钝角,就是钝角三角形。</p>

<div class="env-block definition"><div class="env-title">定义 13.3 按角分类</div><div class="env-body">
<ul>
<li><strong>锐角三角形</strong>：三个内角都是锐角（都小于 \\(90°\\)）</li>
<li><strong>直角三角形</strong>：有一个内角等于 \\(90°\\),记作 \\(\\text{Rt}\\triangle ABC\\)</li>
<li><strong>钝角三角形</strong>：有一个内角是钝角（大于 \\(90°\\)）</li>
</ul>
<p>一个三角形中最多只能有一个直角或一个钝角。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-triangle-builder"></div>

<h3>三角形内角和定理</h3>

<p>三角形最重要的性质之一,就是三个内角的和恒为 \\(180°\\)。这不依赖于三角形的形状或大小,是一条普遍成立的几何定理。</p>

<div class="env-block theorem"><div class="env-title">定理 13.1 三角形内角和定理</div><div class="env-body">
<p>三角形的三个内角之和等于 \\(180°\\)。即在 \\(\\triangle ABC\\) 中:</p>
\\[\\angle A + \\angle B + \\angle C = 180°\\]
</div></div>

<div class="env-block theorem"><div class="env-title">证明（辅助线法）</div><div class="env-body">
<p>过顶点 \\(A\\) 作边 \\(BC\\) 的平行线 \\(DE\\)。</p>
<p>因为 \\(DE \\parallel BC\\),所以:</p>
<ul>
<li>\\(\\angle DAB = \\angle B\\)（内错角相等）</li>
<li>\\(\\angle EAC = \\angle C\\)（内错角相等）</li>
</ul>
<p>又因为 \\(\\angle DAB + \\angle BAC + \\angle EAC = 180°\\)（平角）,</p>
<p>所以 \\(\\angle B + \\angle BAC + \\angle C = 180°\\),即 \\(\\angle A + \\angle B + \\angle C = 180°\\)。\\(\\square\\)</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>将三角形的三个角"撕"下来拼在一起,恰好拼成一个平角 \\(180°\\)。这就是内角和定理的直观含义。在上面的可视化中拖动顶点,观察三角角度如何变化,但始终保持和为 \\(180°\\)。</p>
</div></div>

<h3>外角定理</h3>

<div class="env-block definition"><div class="env-title">定义 13.4 三角形的外角</div><div class="env-body">
<p>三角形一边的延长线与相邻边组成的角叫做三角形的<strong>外角</strong>。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 13.2 外角定理</div><div class="env-body">
<p>三角形的一个外角等于与它不相邻的两个内角之和。即若 \\(\\angle ACD\\) 是 \\(\\triangle ABC\\) 的外角（\\(D\\) 在 \\(BC\\) 的延长线上）,则:</p>
\\[\\angle ACD = \\angle A + \\angle B\\]
<p>推论:三角形的一个外角大于任何一个与它不相邻的内角。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 1</div><div class="env-body">
<p>在 \\(\\triangle ABC\\) 中,\\(\\angle A = 50°\\),\\(\\angle B = 70°\\),求 \\(\\angle C\\) 和 \\(\\angle C\\) 的外角。</p>
<p><strong>解</strong>：由内角和定理,\\(\\angle C = 180° - 50° - 70° = 60°\\)。</p>
<p>\\(\\angle C\\) 的外角 \\(= \\angle A + \\angle B = 50° + 70° = 120°\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 2</div><div class="env-body">
<p>在 \\(\\text{Rt}\\triangle ABC\\) 中,\\(\\angle C = 90°\\),\\(\\angle A = 35°\\),求 \\(\\angle B\\)。</p>
<p><strong>解</strong>：\\(\\angle B = 180° - 90° - 35° = 55°\\)。</p>
<p>在直角三角形中,两个锐角互余：\\(\\angle A + \\angle B = 90°\\)。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-triangle-builder',
                    title: '三角形构造器',
                    description: '拖动三个顶点,观察边长、角度和三角形分类的实时变化。三个角的和始终为 180°。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;

                        var A = viz.addDraggable('A', -3, -2, viz.colors.blue, 8, function() { draw(); });
                        var B = viz.addDraggable('B', 3, -2, viz.colors.blue, 8, function() { draw(); });
                        var C = viz.addDraggable('C', 0, 3, viz.colors.blue, 8, function() { draw(); });

                        function dist(p1, p2) {
                            return Math.sqrt((p1.x - p2.x) * (p1.x - p2.x) + (p1.y - p2.y) * (p1.y - p2.y));
                        }

                        function angleDeg(p, v1, v2) {
                            var ax = v1.x - p.x, ay = v1.y - p.y;
                            var bx = v2.x - p.x, by = v2.y - p.y;
                            var dot = ax * bx + ay * by;
                            var la = Math.sqrt(ax * ax + ay * ay);
                            var lb = Math.sqrt(bx * bx + by * by);
                            if (la < 0.001 || lb < 0.001) return 0;
                            var cos = dot / (la * lb);
                            cos = Math.max(-1, Math.min(1, cos));
                            return Math.acos(cos) * 180 / Math.PI;
                        }

                        function classifyByAngles(angA, angB, angC) {
                            var maxAng = Math.max(angA, angB, angC);
                            if (Math.abs(maxAng - 90) < 1) return '直角三角形';
                            if (maxAng > 90) return '钝角三角形';
                            return '锐角三角形';
                        }

                        function classifyBySides(a, b, c) {
                            var sides = [a, b, c].sort(function(x, y) { return x - y; });
                            if (Math.abs(sides[0] - sides[1]) < 0.15 && Math.abs(sides[1] - sides[2]) < 0.15) return '等边三角形';
                            if (Math.abs(sides[0] - sides[1]) < 0.15 || Math.abs(sides[1] - sides[2]) < 0.15) return '等腰三角形';
                            return '不等边三角形';
                        }

                        function drawAngleArc(vertex, p1, p2, radius, color) {
                            var a1 = Math.atan2(p1.y - vertex.y, p1.x - vertex.x);
                            var a2 = Math.atan2(p2.y - vertex.y, p2.x - vertex.x);
                            var sv = viz.toScreen(vertex.x, vertex.y);
                            ctx.strokeStyle = color;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            // In screen coords, y is flipped
                            var sa1 = -a1;
                            var sa2 = -a2;
                            // Ensure we draw the smaller arc
                            var diff = sa2 - sa1;
                            while (diff > Math.PI) diff -= 2 * Math.PI;
                            while (diff < -Math.PI) diff += 2 * Math.PI;
                            if (diff > 0) {
                                ctx.arc(sv[0], sv[1], radius, sa1, sa1 + diff);
                            } else {
                                ctx.arc(sv[0], sv[1], radius, sa2, sa2 - diff);
                            }
                            ctx.stroke();
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Sides
                            var sideA = dist(B, C);
                            var sideB = dist(A, C);
                            var sideC = dist(A, B);

                            // Angles
                            var angA = angleDeg(A, B, C);
                            var angB = angleDeg(B, A, C);
                            var angC = angleDeg(C, A, B);

                            // Draw triangle
                            viz.drawPolygon([[A.x, A.y], [B.x, B.y], [C.x, C.y]], 'rgba(88,166,255,0.1)', viz.colors.blue, 2);

                            // Draw angle arcs
                            drawAngleArc(A, B, C, 18, viz.colors.orange);
                            drawAngleArc(B, A, C, 18, viz.colors.teal);
                            drawAngleArc(C, A, B, 18, viz.colors.purple);

                            // Draw draggable points
                            viz.drawDraggables();

                            // Labels
                            viz.drawText('A', A.x - 0.4, A.y - 0.4, viz.colors.white, 14);
                            viz.drawText('B', B.x + 0.4, B.y - 0.4, viz.colors.white, 14);
                            viz.drawText('C', C.x + 0.3, C.y + 0.4, viz.colors.white, 14);

                            // Angle labels near vertices
                            viz.drawText(angA.toFixed(1) + '°', A.x + 0.6, A.y + 0.3, viz.colors.orange, 11, 'left');
                            viz.drawText(angB.toFixed(1) + '°', B.x - 0.6, B.y + 0.3, viz.colors.teal, 11, 'right');
                            viz.drawText(angC.toFixed(1) + '°', C.x - 0.1, C.y - 0.5, viz.colors.purple, 11, 'center');

                            // Side lengths at midpoints
                            viz.drawText('a=' + sideA.toFixed(1), (B.x + C.x) / 2 + 0.3, (B.y + C.y) / 2, viz.colors.muted, 10, 'left');
                            viz.drawText('b=' + sideB.toFixed(1), (A.x + C.x) / 2 - 0.3, (A.y + C.y) / 2, viz.colors.muted, 10, 'right');
                            viz.drawText('c=' + sideC.toFixed(1), (A.x + B.x) / 2, (A.y + B.y) / 2 - 0.4, viz.colors.muted, 10, 'center');

                            // Classification
                            var classBySides = classifyBySides(sideA, sideB, sideC);
                            var classByAngles = classifyByAngles(angA, angB, angC);

                            // Info panel
                            var sum = angA + angB + angC;
                            viz.screenText('按边: ' + classBySides + '    按角: ' + classByAngles, viz.width / 2, 20, viz.colors.white, 13);
                            viz.screenText('内角和: ' + angA.toFixed(1) + '° + ' + angB.toFixed(1) + '° + ' + angC.toFixed(1) + '° = ' + sum.toFixed(1) + '°', viz.width / 2, viz.height - 15, viz.colors.green, 13);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '在 \\(\\triangle ABC\\) 中,\\(\\angle A = 40°\\),\\(\\angle B = 75°\\),求 \\(\\angle C\\)。该三角形是什么类型（按角分类）?',
                    hint: '利用内角和定理 \\(\\angle A + \\angle B + \\angle C = 180°\\)。',
                    solution: '\\(\\angle C = 180° - 40° - 75° = 65°\\)。三个角都是锐角,所以是<strong>锐角三角形</strong>。'
                },
                {
                    question: '等腰三角形的一个底角为 \\(70°\\),求顶角。',
                    hint: '等腰三角形的两个底角相等。',
                    solution: '两个底角都是 \\(70°\\),所以顶角 \\(= 180° - 70° - 70° = 40°\\)。'
                },
                {
                    question: '在 \\(\\triangle ABC\\) 中,\\(\\angle A : \\angle B : \\angle C = 1 : 2 : 3\\),求三个角的度数,并判断三角形的类型。',
                    hint: '设 \\(\\angle A = k\\),则 \\(k + 2k + 3k = 180°\\)。',
                    solution: '\\(6k = 180°\\),\\(k = 30°\\)。所以 \\(\\angle A = 30°\\),\\(\\angle B = 60°\\),\\(\\angle C = 90°\\)。该三角形是<strong>直角三角形</strong>。'
                },
                {
                    question: '\\(\\triangle ABC\\) 中,\\(\\angle A = 45°\\),\\(\\angle B = 65°\\)。将 \\(BC\\) 延长到 \\(D\\),求外角 \\(\\angle ACD\\)。',
                    hint: '外角等于两个不相邻内角之和。',
                    solution: '由外角定理,\\(\\angle ACD = \\angle A + \\angle B = 45° + 65° = 110°\\)。'
                },
                {
                    question: '一个三角形的三个内角中,能否有两个直角?能否有两个钝角?说明理由。',
                    hint: '两个直角之和已经等于 \\(180°\\) 了。',
                    solution: '不能有两个直角:若有两个直角,则这两个角之和已为 \\(180°\\),第三个角只能为 \\(0°\\),不构成三角形。同理,不能有两个钝角:两个大于 \\(90°\\) 的角之和大于 \\(180°\\),违反内角和定理。'
                }
            ]
        },

        // ============================================================
        // Section 2: 全等三角形判定
        // ============================================================
        {
            id: 'sec-congruence',
            title: '全等三角形判定',
            content: `
<h2>全等三角形判定</h2>

<p>在生活中,我们经常需要判断两个图形是否"完全相同"。例如,两块模板是否可以完全重合?这就是全等的概念。全等三角形的判定是初中几何证明的核心工具。</p>

<div class="env-block definition"><div class="env-title">定义 13.5 全等三角形</div><div class="env-body">
<p>能够完全重合的两个三角形叫做<strong>全等三角形</strong>。</p>
<p>如果 \\(\\triangle ABC \\cong \\triangle DEF\\),则:</p>
<ul>
<li><strong>对应边</strong>相等：\\(AB = DE\\),\\(BC = EF\\),\\(AC = DF\\)</li>
<li><strong>对应角</strong>相等：\\(\\angle A = \\angle D\\),\\(\\angle B = \\angle E\\),\\(\\angle C = \\angle F\\)</li>
</ul>
<p>注意:书写全等时,对应顶点要写在对应位置上。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>"全等"就是形状和大小完全一样,可以通过平移、旋转、翻转使之完全重合。全等三角形的所有对应元素（边和角）都相等,但我们不需要验证全部六个条件。下面五种判定方法,每种只需要三个条件就能确定全等。</p>
</div></div>

<p>判定两个三角形全等,理论上需要比较六个元素（三边三角）。但事实上,只需要三个适当的条件就够了。以下是五种判定方法。</p>

<h3>全等判定方法</h3>

<div class="env-block theorem"><div class="env-title">判定 13.1 SSS（边边边）</div><div class="env-body">
<p>三边分别相等的两个三角形全等。</p>
\\[\\left.\\begin{aligned} AB &= DE \\\\ BC &= EF \\\\ AC &= DF \\end{aligned}\\right\\} \\implies \\triangle ABC \\cong \\triangle DEF\\]
</div></div>

<div class="env-block theorem"><div class="env-title">判定 13.2 SAS（边角边）</div><div class="env-body">
<p>两边及其<strong>夹角</strong>分别相等的两个三角形全等。</p>
\\[\\left.\\begin{aligned} AB &= DE \\\\ \\angle B &= \\angle E \\\\ BC &= EF \\end{aligned}\\right\\} \\implies \\triangle ABC \\cong \\triangle DEF\\]
<p>注意:角必须是两边的<strong>夹角</strong>,而非其他位置的角。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">判定 13.3 ASA（角边角）</div><div class="env-body">
<p>两角及其<strong>夹边</strong>分别相等的两个三角形全等。</p>
\\[\\left.\\begin{aligned} \\angle A &= \\angle D \\\\ AB &= DE \\\\ \\angle B &= \\angle E \\end{aligned}\\right\\} \\implies \\triangle ABC \\cong \\triangle DEF\\]
</div></div>

<div class="env-block theorem"><div class="env-title">判定 13.4 AAS（角角边）</div><div class="env-body">
<p>两角及其中一角的<strong>对边</strong>分别相等的两个三角形全等。</p>
\\[\\left.\\begin{aligned} \\angle A &= \\angle D \\\\ \\angle B &= \\angle E \\\\ BC &= EF \\end{aligned}\\right\\} \\implies \\triangle ABC \\cong \\triangle DEF\\]
<p>AAS 可以由 ASA 推导得出:由两角相等和内角和定理,第三个角也相等,再结合已知边即可。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">判定 13.5 HL（仅限直角三角形）</div><div class="env-body">
<p><strong>斜边</strong>和一条<strong>直角边</strong>分别相等的两个直角三角形全等。</p>
\\[\\left.\\begin{aligned} \\angle C &= \\angle F = 90° \\\\ AB &= DE \\text{ (斜边)} \\\\ AC &= DF \\text{ (直角边)} \\end{aligned}\\right\\} \\implies \\triangle ABC \\cong \\triangle DEF\\]
</div></div>

<div class="env-block warning"><div class="env-title">常见错误:SSA 不能判定全等</div><div class="env-body">
<p>两边和一个<strong>非夹角</strong>相等(SSA)不能判定全等！因为给定两边和一个非夹角,可能存在两种不同的三角形（称为"歧义情况"）。</p>
<p>同理,AAA（三角对应相等）只能说明两个三角形<strong>相似</strong>,不能说明全等。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-congruence-check"></div>

<div class="env-block example"><div class="env-title">例 3</div><div class="env-body">
<p>已知:如图,\\(AB = CD\\),\\(AD = CB\\),求证 \\(\\triangle ABD \\cong \\triangle CDB\\)。</p>
<p><strong>证明</strong>：在 \\(\\triangle ABD\\) 和 \\(\\triangle CDB\\) 中:</p>
<ul>
<li>\\(AB = CD\\)（已知）</li>
<li>\\(AD = CB\\)（已知）</li>
<li>\\(BD = DB\\)（公共边）</li>
</ul>
<p>由 SSS 判定,\\(\\triangle ABD \\cong \\triangle CDB\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 4</div><div class="env-body">
<p>已知:在 \\(\\triangle ABC\\) 和 \\(\\triangle DEF\\) 中,\\(\\angle B = \\angle E = 90°\\),\\(AB = DE\\),\\(AC = DF\\)。求证 \\(\\triangle ABC \\cong \\triangle DEF\\)。</p>
<p><strong>证明</strong>：因为 \\(\\angle B = \\angle E = 90°\\),所以两个三角形都是直角三角形。</p>
<p>又因为 \\(AC = DF\\)（斜边相等）,\\(AB = DE\\)（直角边相等）,</p>
<p>由 HL 判定,\\(\\text{Rt}\\triangle ABC \\cong \\text{Rt}\\triangle DEF\\)。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-congruence-check',
                    title: '全等验证器',
                    description: '拖动右侧三角形的顶点,使其与左侧三角形重合。当两个三角形全等时会显示提示。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });
                        var ctx = viz.ctx;

                        // Fixed triangle (left side)
                        var fixA = { x: -5, y: -2 };
                        var fixB = { x: -1, y: -2 };
                        var fixC = { x: -3, y: 2 };

                        // Draggable triangle (right side)
                        var D = viz.addDraggable('D', 1, -1, viz.colors.teal, 8, function() { draw(); });
                        var E = viz.addDraggable('E', 5, -1, viz.colors.teal, 8, function() { draw(); });
                        var F = viz.addDraggable('F', 3, 3, viz.colors.teal, 8, function() { draw(); });

                        function dist(x1, y1, x2, y2) {
                            return Math.sqrt((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2));
                        }

                        function sidesOf(p1, p2, p3) {
                            return [dist(p1.x, p1.y, p2.x, p2.y), dist(p2.x, p2.y, p3.x, p3.y), dist(p1.x, p1.y, p3.x, p3.y)].sort(function(a, b) { return a - b; });
                        }

                        function angleDeg(px, py, v1x, v1y, v2x, v2y) {
                            var ax = v1x - px, ay = v1y - py;
                            var bx = v2x - px, by = v2y - py;
                            var dot = ax * bx + ay * by;
                            var la = Math.sqrt(ax * ax + ay * ay);
                            var lb = Math.sqrt(bx * bx + by * by);
                            if (la < 0.001 || lb < 0.001) return 0;
                            var cos = dot / (la * lb);
                            cos = Math.max(-1, Math.min(1, cos));
                            return Math.acos(cos) * 180 / Math.PI;
                        }

                        VizEngine.createButton(controls, '重置右侧三角形', function() {
                            D.x = 1; D.y = -1;
                            E.x = 5; E.y = -1;
                            F.x = 3; F.y = 3;
                            draw();
                        });

                        VizEngine.createButton(controls, '使右侧全等', function() {
                            // Copy left triangle shifted right
                            D.x = fixA.x + 6; D.y = fixA.y;
                            E.x = fixB.x + 6; E.y = fixB.y;
                            F.x = fixC.x + 6; F.y = fixC.y;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw fixed triangle
                            viz.drawPolygon([[fixA.x, fixA.y], [fixB.x, fixB.y], [fixC.x, fixC.y]], 'rgba(88,166,255,0.12)', viz.colors.blue, 2);
                            viz.drawPoint(fixA.x, fixA.y, viz.colors.blue, null, 5);
                            viz.drawPoint(fixB.x, fixB.y, viz.colors.blue, null, 5);
                            viz.drawPoint(fixC.x, fixC.y, viz.colors.blue, null, 5);
                            viz.drawText('A', fixA.x - 0.3, fixA.y - 0.4, viz.colors.blue, 13);
                            viz.drawText('B', fixB.x + 0.3, fixB.y - 0.4, viz.colors.blue, 13);
                            viz.drawText('C', fixC.x - 0.3, fixC.y + 0.4, viz.colors.blue, 13);

                            // Draw draggable triangle
                            viz.drawPolygon([[D.x, D.y], [E.x, E.y], [F.x, F.y]], 'rgba(63,185,160,0.12)', viz.colors.teal, 2);
                            viz.drawDraggables();
                            viz.drawText('D', D.x - 0.3, D.y - 0.4, viz.colors.teal, 13);
                            viz.drawText('E', E.x + 0.3, E.y - 0.4, viz.colors.teal, 13);
                            viz.drawText('F', F.x + 0.3, F.y + 0.4, viz.colors.teal, 13);

                            // Compute sides
                            var sides1 = sidesOf(fixA, fixB, fixC);
                            var sides2 = sidesOf(D, E, F);

                            // Side info
                            var ab = dist(fixA.x, fixA.y, fixB.x, fixB.y);
                            var bc = dist(fixB.x, fixB.y, fixC.x, fixC.y);
                            var ac = dist(fixA.x, fixA.y, fixC.x, fixC.y);
                            var de = dist(D.x, D.y, E.x, E.y);
                            var ef = dist(E.x, E.y, F.x, F.y);
                            var df = dist(D.x, D.y, F.x, F.y);

                            // Angles
                            var angA = angleDeg(fixA.x, fixA.y, fixB.x, fixB.y, fixC.x, fixC.y);
                            var angB = angleDeg(fixB.x, fixB.y, fixA.x, fixA.y, fixC.x, fixC.y);
                            var angC = angleDeg(fixC.x, fixC.y, fixA.x, fixA.y, fixB.x, fixB.y);
                            var angD = angleDeg(D.x, D.y, E.x, E.y, F.x, F.y);
                            var angE = angleDeg(E.x, E.y, D.x, D.y, F.x, F.y);
                            var angF = angleDeg(F.x, F.y, D.x, D.y, E.x, E.y);

                            // Display info
                            viz.screenText('△ABC: ' + ab.toFixed(1) + ', ' + bc.toFixed(1) + ', ' + ac.toFixed(1), viz.width * 0.25, viz.height - 35, viz.colors.blue, 11);
                            viz.screenText('角: ' + angA.toFixed(0) + '° ' + angB.toFixed(0) + '° ' + angC.toFixed(0) + '°', viz.width * 0.25, viz.height - 18, viz.colors.blue, 11);
                            viz.screenText('△DEF: ' + de.toFixed(1) + ', ' + ef.toFixed(1) + ', ' + df.toFixed(1), viz.width * 0.75, viz.height - 35, viz.colors.teal, 11);
                            viz.screenText('角: ' + angD.toFixed(0) + '° ' + angE.toFixed(0) + '° ' + angF.toFixed(0) + '°', viz.width * 0.75, viz.height - 18, viz.colors.teal, 11);

                            // Check congruence (SSS with tolerance)
                            var tol = 0.15;
                            var congruent = Math.abs(sides1[0] - sides2[0]) < tol && Math.abs(sides1[1] - sides2[1]) < tol && Math.abs(sides1[2] - sides2[2]) < tol;

                            if (congruent) {
                                viz.screenText('全等! △ABC ≅ △DEF (SSS)', viz.width / 2, 20, viz.colors.green, 16);
                            } else {
                                viz.screenText('拖动 D、E、F 使两个三角形全等', viz.width / 2, 20, viz.colors.muted, 13);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '判定全等三角形有哪五种方法?哪种方法只适用于直角三角形?',
                    hint: '回忆 SSS、SAS、ASA、AAS、HL。',
                    solution: '五种方法:SSS（边边边）、SAS（边角边）、ASA（角边角）、AAS（角角边）、HL（斜边直角边）。其中 <strong>HL</strong> 只适用于直角三角形。'
                },
                {
                    question: '两个三角形三个角分别相等（AAA）,能判定它们全等吗?为什么?',
                    hint: '想想大小不同但形状相同的三角形。',
                    solution: '不能。AAA 只能判定两个三角形<strong>相似</strong>,不能判定全等。例如,三个角都是 60° 的三角形有无数种大小,边长可以不同。'
                },
                {
                    question: '已知 \\(\\triangle ABC\\) 和 \\(\\triangle DEF\\) 中,\\(AB = DE\\),\\(\\angle A = \\angle D\\),\\(BC = EF\\),能判定全等吗?',
                    hint: '注意 \\(\\angle A\\) 不是 \\(AB\\) 和 \\(BC\\) 的夹角。',
                    solution: '不能。这是 SSA 情况（两边和非夹角相等）,不能判定全等。\\(\\angle A\\) 是 \\(AB\\) 和 \\(AC\\) 的夹角,不是 \\(AB\\) 和 \\(BC\\) 的夹角。'
                },
                {
                    question: '已知 \\(\\angle ACB = \\angle DCE\\),\\(AC = DC\\),\\(BC = EC\\),用哪种方法判定 \\(\\triangle ACB \\cong \\triangle DCE\\)?',
                    hint: '找出两边和它们的夹角。',
                    solution: '\\(AC = DC\\),\\(\\angle ACB = \\angle DCE\\)（夹角）,\\(BC = EC\\)。由 <strong>SAS</strong> 判定,\\(\\triangle ACB \\cong \\triangle DCE\\)。'
                },
                {
                    question: '在 \\(\\triangle ABC\\) 中,\\(D\\) 是 \\(BC\\) 的中点,\\(AD \\perp BC\\)。证明 \\(\\triangle ABD \\cong \\triangle ACD\\)。',
                    hint: '\\(D\\) 是中点说明 \\(BD = CD\\);\\(AD \\perp BC\\) 说明 \\(\\angle ADB = \\angle ADC = 90°\\)。',
                    solution: '在 \\(\\triangle ABD\\) 和 \\(\\triangle ACD\\) 中:\\(BD = CD\\)（\\(D\\) 是中点）;\\(\\angle ADB = \\angle ADC = 90°\\);\\(AD = AD\\)（公共边）。由 <strong>SAS</strong>,\\(\\triangle ABD \\cong \\triangle ACD\\)。因此 \\(AB = AC\\),所以原三角形是等腰三角形。'
                }
            ]
        },

        // ============================================================
        // Section 3: 角平分线、中线与高
        // ============================================================
        {
            id: 'sec-special-lines',
            title: '角平分线、中线与高',
            content: `
<h2>角平分线、中线与高</h2>

<p>三角形中有三种重要的线段:角平分线、中线和高。每种各有三条,它们分别交于一个特殊的点,这些点在几何学中具有深远的意义。</p>

<h3>角平分线与内心</h3>

<div class="env-block definition"><div class="env-title">定义 13.6 角平分线</div><div class="env-body">
<p>从三角形的一个顶点出发,平分该顶点处内角的线段（从顶点到对边的交点）,叫做三角形的<strong>角平分线</strong>。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 13.3 角平分线的交点</div><div class="env-body">
<p>三角形的三条角平分线交于一点,该点叫做三角形的<strong>内心</strong>（记作 \\(I\\)）。</p>
<p>内心到三边的距离相等,是三角形<strong>内切圆</strong>的圆心。</p>
<p>若内切圆半径为 \\(r\\),三角形面积为 \\(S\\),半周长为 \\(p = \\frac{a+b+c}{2}\\),则:</p>
\\[S = pr\\]
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>角平分线上的点到角两边的距离相等。三条角平分线的交点(内心)到三条边的距离都相等,因此以这个距离为半径画圆,恰好与三边相切,这就是内切圆。</p>
</div></div>

<h3>中线与重心</h3>

<div class="env-block definition"><div class="env-title">定义 13.7 中线</div><div class="env-body">
<p>从三角形的一个顶点到对边<strong>中点</strong>的线段,叫做三角形的<strong>中线</strong>。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 13.4 中线的交点</div><div class="env-body">
<p>三角形的三条中线交于一点,该点叫做三角形的<strong>重心</strong>（记作 \\(G\\)）。</p>
<p>重心将每条中线分成 \\(2:1\\) 两段（从顶点到重心的距离是重心到对边中点的距离的 2 倍）。</p>
<p>若三个顶点坐标为 \\(A(x_1, y_1)\\)、\\(B(x_2, y_2)\\)、\\(C(x_3, y_3)\\),则:</p>
\\[G\\left(\\frac{x_1+x_2+x_3}{3}, \\frac{y_1+y_2+y_3}{3}\\right)\\]
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>重心是三角形的"平衡点"。如果用均匀的薄板做一个三角形,用针尖顶住重心位置,三角形就能平衡。重心恰好在三个顶点坐标的"平均值"处。</p>
</div></div>

<h3>高与垂心</h3>

<div class="env-block definition"><div class="env-title">定义 13.8 高</div><div class="env-body">
<p>从三角形的一个顶点向对边所在直线作<strong>垂线</strong>,顶点与垂足之间的线段叫做三角形的<strong>高</strong>。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 13.5 高的交点</div><div class="env-body">
<p>三角形的三条高所在的直线交于一点,该点叫做三角形的<strong>垂心</strong>（记作 \\(H\\)）。</p>
<ul>
<li>锐角三角形的垂心在三角形<strong>内部</strong></li>
<li>直角三角形的垂心在<strong>直角顶点</strong>处</li>
<li>钝角三角形的垂心在三角形<strong>外部</strong></li>
</ul>
</div></div>

<div class="viz-placeholder" data-viz="viz-special-lines"></div>

<h3>等腰三角形的"三线合一"</h3>

<div class="env-block theorem"><div class="env-title">定理 13.6 三线合一</div><div class="env-body">
<p>等腰三角形中,底边上的<strong>中线</strong>、底边上的<strong>高</strong>和<strong>顶角的角平分线</strong>互相重合,称为"<strong>三线合一</strong>"。</p>
<p>即:等腰三角形的顶角平分线同时是底边上的中线和底边上的高。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">证明</div><div class="env-body">
<p>设等腰 \\(\\triangle ABC\\) 中 \\(AB = AC\\),\\(D\\) 为 \\(BC\\) 中点,则:</p>
<p>在 \\(\\triangle ABD\\) 和 \\(\\triangle ACD\\) 中:
\\(AB = AC\\),\\(BD = CD\\),\\(AD = AD\\)(公共边),</p>
<p>由 SSS,\\(\\triangle ABD \\cong \\triangle ACD\\)。</p>
<p>所以 \\(\\angle BAD = \\angle CAD\\)(\\(AD\\) 是角平分线),</p>
<p>\\(\\angle ADB = \\angle ADC\\)。又 \\(\\angle ADB + \\angle ADC = 180°\\),所以 \\(\\angle ADB = 90°\\)(\\(AD\\) 是高)。</p>
<p>因此 \\(AD\\) 同时是底边中线、底边上的高、顶角角平分线。\\(\\square\\)</p>
</div></div>

<div class="env-block example"><div class="env-title">例 5</div><div class="env-body">
<p>\\(\\triangle ABC\\) 的三个顶点为 \\(A(1, 5)\\)、\\(B(-2, -1)\\)、\\(C(4, -1)\\),求重心坐标。</p>
<p><strong>解</strong>：\\(G\\left(\\frac{1+(-2)+4}{3}, \\frac{5+(-1)+(-1)}{3}\\right) = G(1, 1)\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 6</div><div class="env-body">
<p>等腰三角形 \\(ABC\\) 中,\\(AB = AC = 10\\),\\(BC = 12\\)。求底边上的高 \\(AD\\) 的长度。</p>
<p><strong>解</strong>：由三线合一,\\(D\\) 是 \\(BC\\) 的中点,所以 \\(BD = 6\\)。</p>
<p>在 \\(\\text{Rt}\\triangle ABD\\) 中,由勾股定理:</p>
<p>\\(AD = \\sqrt{AB^2 - BD^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8\\)。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-special-lines',
                    title: '三角形的角平分线、中线与高',
                    description: '拖动三角形顶点,观察角平分线(橙色)、中线(绿色)、高(紫色)的变化。切换显示内心、重心、垂心。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });
                        var ctx = viz.ctx;

                        var A = viz.addDraggable('A', -3, -2.5, viz.colors.blue, 8, function() { draw(); });
                        var B = viz.addDraggable('B', 4, -2.5, viz.colors.blue, 8, function() { draw(); });
                        var C = viz.addDraggable('C', 0, 3, viz.colors.blue, 8, function() { draw(); });

                        var showBisectors = true;
                        var showMedians = true;
                        var showAltitudes = true;

                        VizEngine.createButton(controls, '角平分线', function() { showBisectors = !showBisectors; draw(); });
                        VizEngine.createButton(controls, '中线', function() { showMedians = !showMedians; draw(); });
                        VizEngine.createButton(controls, '高', function() { showAltitudes = !showAltitudes; draw(); });

                        VizEngine.createButton(controls, '等腰示例', function() {
                            A.x = -3; A.y = -2.5;
                            B.x = 3; B.y = -2.5;
                            C.x = 0; C.y = 3;
                            draw();
                        });

                        function dist(x1, y1, x2, y2) {
                            return Math.sqrt((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2));
                        }

                        // Foot of perpendicular from P to line through Q-R
                        function footOfPerp(px, py, qx, qy, rx, ry) {
                            var dx = rx - qx, dy = ry - qy;
                            var len2 = dx * dx + dy * dy;
                            if (len2 < 1e-10) return { x: qx, y: qy };
                            var t = ((px - qx) * dx + (py - qy) * dy) / len2;
                            return { x: qx + t * dx, y: qy + t * dy };
                        }

                        // Incenter
                        function incenter(ax, ay, bx, by, cx, cy) {
                            var a = dist(bx, by, cx, cy);
                            var b = dist(ax, ay, cx, cy);
                            var c = dist(ax, ay, bx, by);
                            var p = a + b + c;
                            return { x: (a * ax + b * bx + c * cx) / p, y: (a * ay + b * by + c * cy) / p };
                        }

                        // Centroid
                        function centroid(ax, ay, bx, by, cx, cy) {
                            return { x: (ax + bx + cx) / 3, y: (ay + by + cy) / 3 };
                        }

                        // Orthocenter
                        function orthocenter(ax, ay, bx, by, cx, cy) {
                            // Intersection of two altitudes
                            // Altitude from A perpendicular to BC
                            var f1 = footOfPerp(ax, ay, bx, by, cx, cy);
                            // Altitude from B perpendicular to AC
                            var f2 = footOfPerp(bx, by, ax, ay, cx, cy);
                            // Now find intersection of lines A-f1 and B-f2
                            return lineIntersect(ax, ay, f1.x, f1.y, bx, by, f2.x, f2.y);
                        }

                        function lineIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
                            var denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
                            if (Math.abs(denom) < 1e-10) return { x: (x1 + x3) / 2, y: (y1 + y3) / 2 };
                            var t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / denom;
                            return { x: x1 + t * (x2 - x1), y: y1 + t * (y2 - y1) };
                        }

                        // Angle bisector endpoint on opposite side
                        function bisectorFoot(ax, ay, bx, by, cx, cy) {
                            // Bisector from A: divides BC in ratio AB:AC
                            var ab = dist(ax, ay, bx, by);
                            var ac = dist(ax, ay, cx, cy);
                            var ratio = ab / (ab + ac);
                            return { x: bx + ratio * (cx - bx), y: by + ratio * (cy - by) };
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ax = A.x, ay = A.y;
                            var bx = B.x, by = B.y;
                            var cx = C.x, cy = C.y;

                            // Draw triangle
                            viz.drawPolygon([[ax, ay], [bx, by], [cx, cy]], 'rgba(88,166,255,0.08)', viz.colors.blue, 2);

                            // Angle bisectors (orange)
                            if (showBisectors) {
                                var bfA = bisectorFoot(ax, ay, bx, by, cx, cy);
                                var bfB = bisectorFoot(bx, by, ax, ay, cx, cy);
                                var bfC = bisectorFoot(cx, cy, ax, ay, bx, by);

                                viz.drawSegment(ax, ay, bfA.x, bfA.y, viz.colors.orange, 1.5, true);
                                viz.drawSegment(bx, by, bfB.x, bfB.y, viz.colors.orange, 1.5, true);
                                viz.drawSegment(cx, cy, bfC.x, bfC.y, viz.colors.orange, 1.5, true);

                                // Incenter
                                var ic = incenter(ax, ay, bx, by, cx, cy);
                                viz.drawPoint(ic.x, ic.y, viz.colors.orange, '内心 I', 5);

                                // Incircle radius (distance from incenter to side BC)
                                var fI = footOfPerp(ic.x, ic.y, bx, by, cx, cy);
                                var inR = dist(ic.x, ic.y, fI.x, fI.y);
                                viz.drawCircle(ic.x, ic.y, inR, null, 'rgba(240,136,62,0.4)', 1);
                            }

                            // Medians (green)
                            if (showMedians) {
                                var mBC = { x: (bx + cx) / 2, y: (by + cy) / 2 };
                                var mAC = { x: (ax + cx) / 2, y: (ay + cy) / 2 };
                                var mAB = { x: (ax + bx) / 2, y: (ay + by) / 2 };

                                viz.drawSegment(ax, ay, mBC.x, mBC.y, viz.colors.green, 1.5);
                                viz.drawSegment(bx, by, mAC.x, mAC.y, viz.colors.green, 1.5);
                                viz.drawSegment(cx, cy, mAB.x, mAB.y, viz.colors.green, 1.5);

                                viz.drawPoint(mBC.x, mBC.y, viz.colors.green, null, 3);
                                viz.drawPoint(mAC.x, mAC.y, viz.colors.green, null, 3);
                                viz.drawPoint(mAB.x, mAB.y, viz.colors.green, null, 3);

                                // Centroid
                                var G = centroid(ax, ay, bx, by, cx, cy);
                                viz.drawPoint(G.x, G.y, viz.colors.green, '重心 G', 5);
                            }

                            // Altitudes (purple)
                            if (showAltitudes) {
                                var hA = footOfPerp(ax, ay, bx, by, cx, cy);
                                var hB = footOfPerp(bx, by, ax, ay, cx, cy);
                                var hC = footOfPerp(cx, cy, ax, ay, bx, by);

                                viz.drawSegment(ax, ay, hA.x, hA.y, viz.colors.purple, 1.5);
                                viz.drawSegment(bx, by, hB.x, hB.y, viz.colors.purple, 1.5);
                                viz.drawSegment(cx, cy, hC.x, hC.y, viz.colors.purple, 1.5);

                                // Right-angle markers
                                var markerSize = 0.25;
                                function drawRightAngle(fx, fy, px, py, qx, qy) {
                                    // Draw small square at foot f on line pq, perpendicular direction toward vertex
                                    var dx = qx - px, dy = qy - py;
                                    var len = Math.sqrt(dx * dx + dy * dy);
                                    if (len < 0.01) return;
                                    var ux = dx / len * markerSize;
                                    var uy = dy / len * markerSize;
                                    // Perpendicular direction
                                    var vx = -uy, vy = ux;
                                    viz.drawSegment(fx + ux, fy + uy, fx + ux + vx, fy + uy + vy, viz.colors.purple, 1);
                                    viz.drawSegment(fx + vx, fy + vy, fx + ux + vx, fy + uy + vy, viz.colors.purple, 1);
                                }
                                drawRightAngle(hA.x, hA.y, bx, by, cx, cy);
                                drawRightAngle(hB.x, hB.y, ax, ay, cx, cy);
                                drawRightAngle(hC.x, hC.y, ax, ay, bx, by);

                                viz.drawPoint(hA.x, hA.y, viz.colors.purple, null, 3);
                                viz.drawPoint(hB.x, hB.y, viz.colors.purple, null, 3);
                                viz.drawPoint(hC.x, hC.y, viz.colors.purple, null, 3);

                                // Orthocenter
                                var H = orthocenter(ax, ay, bx, by, cx, cy);
                                if (Math.abs(H.x) < 15 && Math.abs(H.y) < 15) {
                                    viz.drawPoint(H.x, H.y, viz.colors.purple, '垂心 H', 5);
                                }
                            }

                            // Draw draggable points on top
                            viz.drawDraggables();
                            viz.drawText('A', ax - 0.4, ay - 0.4, viz.colors.white, 14);
                            viz.drawText('B', bx + 0.4, by - 0.4, viz.colors.white, 14);
                            viz.drawText('C', cx + 0.3, cy + 0.4, viz.colors.white, 14);

                            // Legend
                            var legendY = 18;
                            if (showBisectors) viz.screenText('橙色: 角平分线 / 内心', 100, legendY, viz.colors.orange, 11, 'left');
                            if (showMedians) viz.screenText('绿色: 中线 / 重心', viz.width / 2, legendY, viz.colors.green, 11, 'center');
                            if (showAltitudes) viz.screenText('紫色: 高 / 垂心', viz.width - 100, legendY, viz.colors.purple, 11, 'right');
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '三角形的三条角平分线、三条中线、三条高分别交于什么点?各叫什么名称?',
                    hint: '三种特殊线段各有一个交点。',
                    solution: '三条角平分线交于<strong>内心</strong>(\\(I\\))；三条中线交于<strong>重心</strong>(\\(G\\))；三条高交于<strong>垂心</strong>(\\(H\\))。'
                },
                {
                    question: '\\(\\triangle ABC\\) 的顶点为 \\(A(0, 6)\\)、\\(B(-3, 0)\\)、\\(C(3, 0)\\),求重心坐标。',
                    hint: '重心坐标是三个顶点坐标的平均值。',
                    solution: '\\(G\\left(\\frac{0+(-3)+3}{3}, \\frac{6+0+0}{3}\\right) = G(0, 2)\\)。'
                },
                {
                    question: '等腰三角形 \\(ABC\\) 中 \\(AB = AC = 13\\),\\(BC = 10\\)。利用"三线合一"求底边上的高。',
                    hint: '底边上的高也是底边中线,所以垂足是 \\(BC\\) 的中点。',
                    solution: '设 \\(D\\) 为 \\(BC\\) 中点,则 \\(BD = 5\\)。在 \\(\\text{Rt}\\triangle ABD\\) 中,\\(AD = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\)。'
                },
                {
                    question: '重心将每条中线分成怎样的比例?如果中线 \\(AD\\) 的长度为 9,求 \\(AG\\) 和 \\(GD\\) 的长度。',
                    hint: '重心到顶点的距离是到对边中点距离的 2 倍。',
                    solution: '重心将中线分成 \\(2:1\\)(从顶点到重心:从重心到中点)。所以 \\(AG = \\frac{2}{3} \\times 9 = 6\\),\\(GD = \\frac{1}{3} \\times 9 = 3\\)。'
                },
                {
                    question: '锐角三角形、直角三角形和钝角三角形的垂心分别在什么位置?',
                    hint: '试着在可视化中拖动顶点,制造三种不同类型的三角形。',
                    solution: '锐角三角形的垂心在三角形<strong>内部</strong>;直角三角形的垂心在<strong>直角顶点</strong>上;钝角三角形的垂心在三角形<strong>外部</strong>。'
                }
            ]
        }
    ]
});
