// === Chapter 15: 四边形 (Quadrilaterals) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch15',
    number: 15,
    title: '四边形',
    subtitle: '平行四边形及其特殊形式',
    sections: [
        // ============================================================
        // Section 1: 平行四边形
        // ============================================================
        {
            id: 'sec-parallelogram',
            title: '平行四边形',
            content: `
<h2>平行四边形</h2>

<p>在日常生活中，平行四边形的身影随处可见：伸缩门的菱形格栅、升降台的交叉支架、甚至书桌上倾斜放置的课本投影。这些形状有一个共同特征，就是两组对边分别平行。平行四边形是四边形中最基本也最重要的一类，矩形、菱形和正方形都是它的特殊形式。</p>

<div class="env-block definition"><div class="env-title">定义 15.1 平行四边形</div><div class="env-body">
<p>两组对边分别平行的四边形叫做<strong>平行四边形</strong>。</p>
<p>平行四边形 \\(ABCD\\) 记作 \\(\\boxed{\\text{□}ABCD}\\)（或 \\(\\text{▱}ABCD\\)），其中 \\(AB \\parallel CD\\)，\\(AD \\parallel BC\\)。</p>
</div></div>

<p>平行四边形具有丰富的性质。这些性质分为三组：关于边、关于角、关于对角线。理解这些性质之间的联系，是学好本章的关键。</p>

<div class="env-block theorem"><div class="env-title">定理 15.1 平行四边形的性质</div><div class="env-body">
<p>平行四边形 \\(ABCD\\) 满足：</p>
<ul>
<li><strong>对边平行且相等</strong>：\\(AB \\parallel CD\\)，\\(AB = CD\\)；\\(AD \\parallel BC\\)，\\(AD = BC\\)</li>
<li><strong>对角相等</strong>：\\(\\angle A = \\angle C\\)，\\(\\angle B = \\angle D\\)</li>
<li><strong>邻角互补</strong>：\\(\\angle A + \\angle B = 180°\\)</li>
<li><strong>对角线互相平分</strong>：设对角线 \\(AC\\) 与 \\(BD\\) 交于点 \\(O\\)，则 \\(OA = OC\\)，\\(OB = OD\\)</li>
</ul>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>平行四边形可以看作一个矩形被"推歪"了。推歪的过程中，对边的平行和相等关系不变，对角线的互相平分也不变，但直角消失了，对角线也不再相等。这正是矩形和一般平行四边形的区别。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 1</div><div class="env-body">
<p>在 \\(\\text{□}ABCD\\) 中，\\(\\angle A = 70°\\)，求其余三个角。</p>
<p><strong>解</strong>：由对角相等，\\(\\angle C = \\angle A = 70°\\)。</p>
<p>由邻角互补，\\(\\angle B = 180° - \\angle A = 180° - 70° = 110°\\)。</p>
<p>由对角相等，\\(\\angle D = \\angle B = 110°\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 2</div><div class="env-body">
<p>在 \\(\\text{□}ABCD\\) 中，对角线 \\(AC\\) 与 \\(BD\\) 交于点 \\(O\\)，且 \\(AC = 10\\)，\\(BD = 14\\)。求 \\(OA\\) 和 \\(OB\\)。</p>
<p><strong>解</strong>：由对角线互相平分，\\(OA = \\frac{1}{2}AC = 5\\)，\\(OB = \\frac{1}{2}BD = 7\\)。</p>
</div></div>

<h3>平行四边形的判定</h3>

<p>性质是"已知是平行四边形，能推出什么"；判定则反过来，"满足什么条件，就能确定是平行四边形"。判定方法是解题的常用工具。</p>

<div class="env-block theorem"><div class="env-title">定理 15.2 平行四边形的判定</div><div class="env-body">
<p>满足下列条件之一的四边形是平行四边形：</p>
<ol>
<li>两组对边分别平行（定义）</li>
<li>两组对边分别相等</li>
<li>一组对边平行且相等</li>
<li>两组对角分别相等</li>
<li>对角线互相平分</li>
</ol>
</div></div>

<div class="env-block warning"><div class="env-title">常见错误</div><div class="env-body">
<p>"一组对边相等，另一组对边平行"<strong>不能</strong>判定平行四边形！例如等腰梯形满足这个条件，但它不是平行四边形。必须是"同一组对边"既平行又相等。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-quadrilateral-explorer"></div>
`,
            visualizations: [
                {
                    id: 'viz-quadrilateral-explorer',
                    title: '四边形探索器',
                    description: '拖动四个顶点，系统自动检测四边形类型。尝试拖出平行四边形、矩形、菱形、正方形或梯形。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;

                        var pA = viz.addDraggable('A', -3, 2, viz.colors.blue, 8, function() { draw(); });
                        var pB = viz.addDraggable('B', 3, 2, viz.colors.blue, 8, function() { draw(); });
                        var pC = viz.addDraggable('C', 4, -2, viz.colors.blue, 8, function() { draw(); });
                        var pD = viz.addDraggable('D', -2, -2, viz.colors.blue, 8, function() { draw(); });

                        // Preset buttons
                        VizEngine.createButton(controls, '平行四边形', function() {
                            pA.x = -3; pA.y = 1.5; pB.x = 3; pB.y = 1.5;
                            pC.x = 4; pC.y = -1.5; pD.x = -2; pD.y = -1.5; draw();
                        });
                        VizEngine.createButton(controls, '矩形', function() {
                            pA.x = -3; pA.y = 2; pB.x = 3; pB.y = 2;
                            pC.x = 3; pC.y = -2; pD.x = -3; pD.y = -2; draw();
                        });
                        VizEngine.createButton(controls, '菱形', function() {
                            pA.x = 0; pA.y = 3; pB.x = 3; pB.y = 0;
                            pC.x = 0; pC.y = -3; pD.x = -3; pD.y = 0; draw();
                        });
                        VizEngine.createButton(controls, '正方形', function() {
                            pA.x = -2.5; pA.y = 2.5; pB.x = 2.5; pB.y = 2.5;
                            pC.x = 2.5; pC.y = -2.5; pD.x = -2.5; pD.y = -2.5; draw();
                        });
                        VizEngine.createButton(controls, '梯形', function() {
                            pA.x = -2; pA.y = 2; pB.x = 2; pB.y = 2;
                            pC.x = 4; pC.y = -2; pD.x = -4; pD.y = -2; draw();
                        });

                        function dist(x1, y1, x2, y2) {
                            return Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
                        }

                        function cross(ux, uy, vx, vy) {
                            return ux * vy - uy * vx;
                        }

                        function isParallel(x1, y1, x2, y2, x3, y3, x4, y4) {
                            var c = cross(x2 - x1, y2 - y1, x4 - x3, y4 - y3);
                            return Math.abs(c) < 0.15;
                        }

                        function classify() {
                            var ax = pA.x, ay = pA.y, bx = pB.x, by = pB.y;
                            var cx = pC.x, cy = pC.y, dx = pD.x, dy = pD.y;

                            var abLen = dist(ax, ay, bx, by);
                            var bcLen = dist(bx, by, cx, cy);
                            var cdLen = dist(cx, cy, dx, dy);
                            var daLen = dist(dx, dy, ax, ay);

                            var abcdParallel = isParallel(ax, ay, bx, by, dx, dy, cx, cy);
                            var bcadParallel = isParallel(bx, by, cx, cy, ax, ay, dx, dy);

                            var abcdEqual = Math.abs(abLen - cdLen) < 0.2;
                            var bcadEqual = Math.abs(bcLen - daLen) < 0.2;
                            var allEqual = abcdEqual && bcadEqual && Math.abs(abLen - bcLen) < 0.2;

                            // Check right angles via dot product
                            var dotAB_BC = (bx - ax) * (cx - bx) + (by - ay) * (cy - by);
                            var hasRightAngle = Math.abs(dotAB_BC) < 0.25;

                            // Diagonals
                            var ac = dist(ax, ay, cx, cy);
                            var bd = dist(bx, by, dx, dy);
                            var diagEqual = Math.abs(ac - bd) < 0.2;

                            // Diagonal perpendicularity
                            var dotDiag = (cx - ax) * (dx - bx) + (cy - ay) * (dy - by);
                            var diagPerp = Math.abs(dotDiag) < 0.25;

                            if (abcdParallel && bcadParallel) {
                                if (allEqual && hasRightAngle) return { type: '正方形', color: viz.colors.green };
                                if (hasRightAngle) return { type: '矩形', color: viz.colors.teal };
                                if (allEqual) return { type: '菱形', color: viz.colors.orange };
                                return { type: '平行四边形', color: viz.colors.blue };
                            }

                            if (abcdParallel || bcadParallel) {
                                return { type: '梯形', color: viz.colors.purple };
                            }

                            return { type: '一般四边形', color: viz.colors.muted };
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var result = classify();

                            // Draw filled quadrilateral
                            var pts = [[pA.x, pA.y], [pB.x, pB.y], [pC.x, pC.y], [pD.x, pD.y]];
                            var fillColor = result.color.replace ? result.color.replace(')', ', 0.12)').replace('rgb', 'rgba') : 'rgba(88,166,255,0.12)';
                            if (result.color.indexOf('rgba') === -1 && result.color.indexOf('rgb') !== -1) {
                                fillColor = result.color.replace('rgb', 'rgba').replace(')', ', 0.12)');
                            } else {
                                fillColor = 'rgba(88,166,255,0.12)';
                            }
                            viz.drawPolygon(pts, fillColor, result.color, 2.5);

                            // Draw diagonals
                            viz.drawSegment(pA.x, pA.y, pC.x, pC.y, viz.colors.muted, 1, true);
                            viz.drawSegment(pB.x, pB.y, pD.x, pD.y, viz.colors.muted, 1, true);

                            // Diagonal intersection
                            var midACx = (pA.x + pC.x) / 2, midACy = (pA.y + pC.y) / 2;
                            var midBDx = (pB.x + pD.x) / 2, midBDy = (pB.y + pD.y) / 2;
                            viz.drawPoint(midACx, midACy, viz.colors.orange, '', 3);
                            viz.drawPoint(midBDx, midBDy, viz.colors.teal, '', 3);

                            // Side lengths
                            var abLen = dist(pA.x, pA.y, pB.x, pB.y);
                            var bcLen = dist(pB.x, pB.y, pC.x, pC.y);
                            var cdLen = dist(pC.x, pC.y, pD.x, pD.y);
                            var daLen = dist(pD.x, pD.y, pA.x, pA.y);

                            viz.drawText(abLen.toFixed(1), (pA.x + pB.x) / 2, (pA.y + pB.y) / 2 + 0.4, viz.colors.muted, 10, 'center');
                            viz.drawText(bcLen.toFixed(1), (pB.x + pC.x) / 2 + 0.4, (pB.y + pC.y) / 2, viz.colors.muted, 10, 'center');
                            viz.drawText(cdLen.toFixed(1), (pC.x + pD.x) / 2, (pC.y + pD.y) / 2 - 0.4, viz.colors.muted, 10, 'center');
                            viz.drawText(daLen.toFixed(1), (pD.x + pA.x) / 2 - 0.4, (pD.y + pA.y) / 2, viz.colors.muted, 10, 'center');

                            // Draw draggable vertices with labels
                            viz.drawDraggables();
                            viz.drawText('A', pA.x - 0.4, pA.y + 0.4, viz.colors.white, 13);
                            viz.drawText('B', pB.x + 0.3, pB.y + 0.4, viz.colors.white, 13);
                            viz.drawText('C', pC.x + 0.3, pC.y - 0.3, viz.colors.white, 13);
                            viz.drawText('D', pD.x - 0.4, pD.y - 0.3, viz.colors.white, 13);

                            // Classification result
                            viz.screenText('类型: ' + result.type, viz.width / 2, 22, result.color, 17);
                        }

                        function dist(x1, y1, x2, y2) {
                            return Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '在 \\(\\text{□}ABCD\\) 中，\\(AB = 8\\)，\\(BC = 5\\)，求平行四边形的周长。',
                    hint: '平行四边形对边相等。',
                    solution: '由对边相等，\\(CD = AB = 8\\)，\\(DA = BC = 5\\)。周长 \\(= 2(AB + BC) = 2(8 + 5) = 26\\)。'
                },
                {
                    question: '在 \\(\\text{□}ABCD\\) 中，\\(\\angle A : \\angle B = 2 : 3\\)，求四个角的度数。',
                    hint: '邻角互补，即 \\(\\angle A + \\angle B = 180°\\)。',
                    solution: '设 \\(\\angle A = 2k\\)，\\(\\angle B = 3k\\)。由邻角互补，\\(2k + 3k = 180°\\)，\\(k = 36°\\)。所以 \\(\\angle A = \\angle C = 72°\\)，\\(\\angle B = \\angle D = 108°\\)。'
                },
                {
                    question: '在 \\(\\text{□}ABCD\\) 中，对角线 \\(AC\\) 和 \\(BD\\) 交于点 \\(O\\)。已知 \\(OA = 4\\)，\\(OB = 6\\)，求 \\(AC\\) 和 \\(BD\\) 的长。',
                    hint: '对角线互相平分意味着 \\(O\\) 是每条对角线的中点。',
                    solution: '\\(AC = 2 \\cdot OA = 2 \\times 4 = 8\\)，\\(BD = 2 \\cdot OB = 2 \\times 6 = 12\\)。'
                },
                {
                    question: '四边形 \\(ABCD\\) 中，\\(AB = CD = 6\\)，\\(AB \\parallel CD\\)。这个四边形一定是平行四边形吗？',
                    hint: '判定条件 3：一组对边平行且相等。',
                    solution: '是的。根据判定条件"一组对边平行且相等"，\\(AB \\parallel CD\\) 且 \\(AB = CD\\)，所以 \\(ABCD\\) 是平行四边形。'
                },
                {
                    question: '已知 \\(\\text{□}ABCD\\) 的对角线交于点 \\(O\\)，\\(\\triangle AOB\\) 的周长为 18，\\(\\triangle AOD\\) 的周长为 16。求对角线 \\(AC\\) 和 \\(BD\\) 的长。',
                    hint: '设 \\(OA = a\\)，\\(OB = b\\)，\\(AB = c\\)，\\(AD = d\\)。利用 \\(\\triangle AOB\\) 和 \\(\\triangle AOD\\) 的周长列方程。注意 \\(AB = CD\\)，\\(AD = BC\\)。',
                    solution: '设 \\(OA = a\\)，\\(OB = b\\)。则 \\(\\triangle AOB\\) 周长为 \\(a + b + AB = 18\\)，\\(\\triangle AOD\\) 周长为 \\(a + OD + AD = a + b + AD = 16\\)（因为 \\(OD = OB = b\\)）。两式相减得 \\(AB - AD = 2\\)。两式相加得 \\(2a + 2b + AB + AD = 34\\)。由平行四边形周长 \\(= 2(AB + AD)\\)，需要更多条件。但已知两周长之差：\\(AB - AD = 18 - 16 = 2\\)，两周长之和：\\(2a + 2b + AB + AD = 34\\)。注意 \\(AB + AD\\) 就是半周长。不过本题关键在于：两个三角形共享边 \\(OA = a\\)，且 \\(OB = OD = b\\)，所以差值 \\(18 - 16 = AB - AD = 2\\)，即 \\(AB = AD + 2\\)。但对角线长为 \\(AC = 2a\\)，\\(BD = 2b\\)。还需一个条件。这里实际上 \\(\\triangle AOB\\) 周长 \\(- \\triangle AOD\\) 周长 \\(= AB - AD = 2\\)。由此 \\(AC = 2a\\) 和 \\(BD = 2b\\) 无法唯一确定，但若题意是 \\(AB = AD\\)（即菱形），则不满足。此题需重新审视：\\(a + b + AB = 18\\)，\\(a + b + AD = 16\\)，故 \\(AB - AD = 2\\)。对角线之和 \\(AC + BD = 2a + 2b = 18 - AB + 16 - AD = 34 - (AB + AD)\\)。信息不足以唯一确定。此题答案为 \\(AC + BD = 2(a + b)\\)。从任一等式 \\(a + b = 18 - AB\\) 和 \\(a + b = 16 - AD\\)，加上 \\(AB = AD + 2\\) 可得 \\(a + b = 18 - AD - 2 = 16 - AD\\)，一致。取 \\(a + b = 16 - AD\\)。若补充 \\(AB = 8\\)，\\(AD = 6\\)，则 \\(a + b = 10\\)，\\(AC + BD = 20\\)。本题信息不足，仅能得出 \\(AB - AD = 2\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 矩形、菱形与正方形
        // ============================================================
        {
            id: 'sec-special',
            title: '矩形、菱形与正方形',
            content: `
<h2>矩形、菱形与正方形</h2>

<p>矩形、菱形和正方形都是平行四边形的特殊形式。它们在平行四边形的一般性质之上，各自增加了额外的约束条件，因此也拥有更多、更强的性质。理解它们之间的层级关系，是掌握本节的核心。</p>

<h3>矩形</h3>

<div class="env-block definition"><div class="env-title">定义 15.2 矩形</div><div class="env-body">
<p>有一个角是直角的平行四边形叫做<strong>矩形</strong>（也叫长方形）。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 15.3 矩形的性质</div><div class="env-body">
<p>矩形具有平行四边形的一切性质，此外还有：</p>
<ul>
<li><strong>四个角都是直角</strong></li>
<li><strong>对角线相等</strong>：\\(AC = BD\\)</li>
</ul>
<p>推论：矩形的对角线互相平分且相等，因此对角线交点到四个顶点的距离都相等，即对角线交点是矩形的外接圆圆心。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 15.4 矩形的判定</div><div class="env-body">
<p>满足下列条件之一的四边形是矩形：</p>
<ol>
<li>有一个角是直角的平行四边形</li>
<li>有三个角是直角的四边形</li>
<li>对角线相等的平行四边形</li>
</ol>
</div></div>

<div class="env-block example"><div class="env-title">例 3</div><div class="env-body">
<p>矩形 \\(ABCD\\) 中，对角线 \\(AC\\) 和 \\(BD\\) 交于点 \\(O\\)，\\(AC = 10\\)。求 \\(OA\\)、\\(OB\\) 以及 \\(\\triangle AOB\\) 的类型。</p>
<p><strong>解</strong>：由矩形对角线互相平分且相等，\\(AC = BD = 10\\)，故 \\(OA = OC = OB = OD = 5\\)。</p>
<p>因为 \\(OA = OB = 5\\)，所以 \\(\\triangle AOB\\) 是等腰三角形。</p>
</div></div>

<h3>菱形</h3>

<div class="env-block definition"><div class="env-title">定义 15.3 菱形</div><div class="env-body">
<p>有一组邻边相等的平行四边形叫做<strong>菱形</strong>。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 15.5 菱形的性质</div><div class="env-body">
<p>菱形具有平行四边形的一切性质，此外还有：</p>
<ul>
<li><strong>四条边都相等</strong></li>
<li><strong>对角线互相垂直</strong>：\\(AC \\perp BD\\)</li>
<li><strong>对角线平分每组对角</strong>：即 \\(AC\\) 平分 \\(\\angle A\\) 和 \\(\\angle C\\)，\\(BD\\) 平分 \\(\\angle B\\) 和 \\(\\angle D\\)</li>
</ul>
<p>菱形的面积可以用对角线计算：\\(S = \\frac{1}{2} d_1 \\cdot d_2\\)，其中 \\(d_1\\)、\\(d_2\\) 为两条对角线的长度。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 15.6 菱形的判定</div><div class="env-body">
<p>满足下列条件之一的四边形是菱形：</p>
<ol>
<li>有一组邻边相等的平行四边形</li>
<li>四条边都相等的四边形</li>
<li>对角线互相垂直平分的四边形</li>
</ol>
</div></div>

<div class="env-block example"><div class="env-title">例 4</div><div class="env-body">
<p>菱形 \\(ABCD\\) 的对角线 \\(AC = 16\\)，\\(BD = 12\\)。求菱形的边长和面积。</p>
<p><strong>解</strong>：设对角线交于点 \\(O\\)。由对角线互相垂直平分，\\(OA = 8\\)，\\(OB = 6\\)，\\(\\angle AOB = 90°\\)。</p>
<p>由勾股定理，\\(AB = \\sqrt{OA^2 + OB^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10\\)。</p>
<p>面积 \\(S = \\frac{1}{2} \\times 16 \\times 12 = 96\\)。</p>
</div></div>

<h3>正方形</h3>

<div class="env-block definition"><div class="env-title">定义 15.4 正方形</div><div class="env-body">
<p>有一个角是直角的菱形（或有一组邻边相等的矩形）叫做<strong>正方形</strong>。</p>
<p>等价地，正方形是既是矩形又是菱形的四边形。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 15.7 正方形的性质</div><div class="env-body">
<p>正方形同时具有矩形和菱形的所有性质：</p>
<ul>
<li>四条边都相等，四个角都是直角</li>
<li>对角线相等、互相垂直、互相平分</li>
<li>对角线平分每个角（每个角被分为两个 \\(45°\\) 角）</li>
</ul>
<p>设正方形边长为 \\(a\\)，则对角线长 \\(= a\\sqrt{2}\\)。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-hierarchy"></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>可以这样记忆四种特殊四边形的关系：平行四边形是"底座"，矩形在角上加了约束（直角），菱形在边上加了约束（等边），正方形则两个约束都加上，所以它是最特殊的平行四边形。性质越多的图形，约束条件也越强。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 5</div><div class="env-body">
<p>正方形 \\(ABCD\\) 的边长为 6。求对角线 \\(AC\\) 的长和正方形的面积。</p>
<p><strong>解</strong>：\\(AC = 6\\sqrt{2}\\)。</p>
<p>面积 \\(= 6^2 = 36\\)。或用对角线公式：\\(S = \\frac{1}{2} \\times 6\\sqrt{2} \\times 6\\sqrt{2} = \\frac{1}{2} \\times 72 = 36\\)。两种方法一致。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-hierarchy',
                    title: '特殊四边形关系图',
                    description: '展示平行四边形、矩形、菱形和正方形之间的包含关系。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;

                        var showShape = 'all';

                        VizEngine.createButton(controls, '全部关系', function() { showShape = 'all'; draw(); });
                        VizEngine.createButton(controls, '矩形路线', function() { showShape = 'rect'; draw(); });
                        VizEngine.createButton(controls, '菱形路线', function() { showShape = 'rhombus'; draw(); });

                        function roundRect(x, y, w, h, r, fill, stroke) {
                            var sx = viz.toScreen(x - w / 2, y + h / 2);
                            var sw = w * viz.scale;
                            var sh = h * viz.scale;
                            ctx.beginPath();
                            ctx.moveTo(sx[0] + r, sx[1]);
                            ctx.lineTo(sx[0] + sw - r, sx[1]);
                            ctx.quadraticCurveTo(sx[0] + sw, sx[1], sx[0] + sw, sx[1] + r);
                            ctx.lineTo(sx[0] + sw, sx[1] + sh - r);
                            ctx.quadraticCurveTo(sx[0] + sw, sx[1] + sh, sx[0] + sw - r, sx[1] + sh);
                            ctx.lineTo(sx[0] + r, sx[1] + sh);
                            ctx.quadraticCurveTo(sx[0], sx[1] + sh, sx[0], sx[1] + sh - r);
                            ctx.lineTo(sx[0], sx[1] + r);
                            ctx.quadraticCurveTo(sx[0], sx[1], sx[0] + r, sx[1]);
                            ctx.closePath();
                            ctx.fillStyle = fill;
                            ctx.fill();
                            ctx.strokeStyle = stroke;
                            ctx.lineWidth = 2;
                            ctx.stroke();
                        }

                        function drawArrow(x1, y1, x2, y2, color, label) {
                            viz.drawSegment(x1, y1, x2, y2, color, 2, false);
                            // Arrowhead
                            var s2 = viz.toScreen(x2, y2);
                            var s1 = viz.toScreen(x1, y1);
                            var angle = Math.atan2(s2[1] - s1[1], s2[0] - s1[0]);
                            ctx.beginPath();
                            ctx.moveTo(s2[0], s2[1]);
                            ctx.lineTo(s2[0] - 10 * Math.cos(angle - 0.35), s2[1] - 10 * Math.sin(angle - 0.35));
                            ctx.lineTo(s2[0] - 10 * Math.cos(angle + 0.35), s2[1] - 10 * Math.sin(angle + 0.35));
                            ctx.closePath();
                            ctx.fillStyle = color;
                            ctx.fill();
                            // Label on arrow
                            if (label) {
                                var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
                                viz.drawText(label, mx + 0.3, my, color, 10, 'left');
                            }
                        }

                        function draw() {
                            viz.clear();

                            // Positions: parallelogram at top, rect left, rhombus right, square bottom
                            var pY = 3.2, rY = 0.8, sY = -2.0;
                            var leftX = -3, rightX = 3, centerX = 0;

                            // Determine highlight
                            var pColor = viz.colors.blue;
                            var rectColor = viz.colors.teal;
                            var rhombColor = viz.colors.orange;
                            var sqColor = viz.colors.green;

                            var dimColor = 'rgba(100,100,100,0.3)';
                            var dimText = 'rgba(100,100,100,0.5)';

                            if (showShape === 'rect') {
                                rhombColor = dimColor;
                            } else if (showShape === 'rhombus') {
                                rectColor = dimColor;
                            }

                            // Parallelogram box
                            roundRect(centerX, pY, 4, 1.2, 8, 'rgba(88,166,255,0.15)', pColor);
                            viz.drawText('平行四边形', centerX, pY - 0.1, viz.colors.white, 14, 'center');

                            // Rectangle box
                            roundRect(leftX, rY, 3, 1.2, 8, showShape === 'rhombus' ? 'rgba(50,50,50,0.1)' : 'rgba(63,185,160,0.15)', rectColor);
                            viz.drawText('矩形', leftX, rY - 0.1, showShape === 'rhombus' ? dimText : viz.colors.white, 14, 'center');

                            // Rhombus box
                            roundRect(rightX, rY, 3, 1.2, 8, showShape === 'rect' ? 'rgba(50,50,50,0.1)' : 'rgba(240,136,62,0.15)', rhombColor);
                            viz.drawText('菱形', rightX, rY - 0.1, showShape === 'rect' ? dimText : viz.colors.white, 14, 'center');

                            // Square box
                            roundRect(centerX, sY, 3, 1.2, 8, 'rgba(63,185,80,0.15)', sqColor);
                            viz.drawText('正方形', centerX, sY - 0.1, viz.colors.white, 14, 'center');

                            // Arrows: parallelogram -> rect
                            var arrowRectColor = showShape === 'rhombus' ? dimColor : viz.colors.teal;
                            drawArrow(centerX - 1, pY - 0.65, leftX + 0.5, rY + 0.65, arrowRectColor, '+直角');

                            // Arrows: parallelogram -> rhombus
                            var arrowRhombColor = showShape === 'rect' ? dimColor : viz.colors.orange;
                            drawArrow(centerX + 1, pY - 0.65, rightX - 0.5, rY + 0.65, arrowRhombColor, '+等边');

                            // Arrows: rect -> square
                            var arrowRSColor = showShape === 'rhombus' ? dimColor : viz.colors.teal;
                            drawArrow(leftX + 0.5, rY - 0.65, centerX - 0.5, sY + 0.65, arrowRSColor, '+等边');

                            // Arrows: rhombus -> square
                            var arrowDSColor = showShape === 'rect' ? dimColor : viz.colors.orange;
                            drawArrow(rightX - 0.5, rY - 0.65, centerX + 0.5, sY + 0.65, arrowDSColor, '+直角');

                            // Draw small shape icons inside boxes
                            // Mini parallelogram
                            var mp = [[centerX - 1.2, pY + 0.4], [centerX - 0.4, pY + 0.4], [centerX - 0.2, pY + 0.15], [centerX - 1.0, pY + 0.15]];
                            viz.drawPolygon(mp, 'rgba(88,166,255,0.25)', pColor, 1);

                            // Mini rectangle
                            if (showShape !== 'rhombus') {
                                var mr = [[leftX - 0.7, rY + 0.38], [leftX + 0.1, rY + 0.38], [leftX + 0.1, rY + 0.12], [leftX - 0.7, rY + 0.12]];
                                viz.drawPolygon(mr, 'rgba(63,185,160,0.25)', rectColor, 1);
                            }

                            // Mini rhombus
                            if (showShape !== 'rect') {
                                var md = [[rightX, rY + 0.42], [rightX + 0.4, rY + 0.25], [rightX, rY + 0.08], [rightX - 0.4, rY + 0.25]];
                                viz.drawPolygon(md, 'rgba(240,136,62,0.25)', rhombColor, 1);
                            }

                            // Mini square
                            var ms = [[centerX - 0.2, sY + 0.42], [centerX + 0.2, sY + 0.42], [centerX + 0.2, sY + 0.05], [centerX - 0.2, sY + 0.05]];
                            viz.drawPolygon(ms, 'rgba(63,185,80,0.25)', sqColor, 1);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '矩形 \\(ABCD\\) 的对角线 \\(AC = 13\\)，\\(AB = 5\\)。求 \\(BC\\) 的长。',
                    hint: '矩形四个角都是直角，在 \\(\\triangle ABC\\) 中用勾股定理。',
                    solution: '在直角 \\(\\triangle ABC\\) 中，\\(\\angle B = 90°\\)，\\(BC = \\sqrt{AC^2 - AB^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\)。'
                },
                {
                    question: '菱形 \\(ABCD\\) 中，\\(\\angle A = 60°\\)，边长为 8。求较短对角线的长。',
                    hint: '菱形的对角线平分对角，所以 \\(\\angle OAB = 30°\\)。利用直角三角形求解。',
                    solution: '设对角线交于 \\(O\\)。对角线平分 \\(\\angle A\\)，故 \\(\\angle OAB = 30°\\)。在直角 \\(\\triangle OAB\\) 中，\\(OB = AB \\sin 30° = 8 \\times \\frac{1}{2} = 4\\)。较短对角线 \\(BD = 2 \\times OB = 8\\)。'
                },
                {
                    question: '下列说法是否正确？(1) 对角线相等的四边形是矩形；(2) 对角线互相垂直的四边形是菱形；(3) 对角线相等且互相垂直的平行四边形是正方形。',
                    hint: '注意每个判定条件的前提是什么。',
                    solution: '(1) 错误。等腰梯形的对角线也相等，但不是矩形。必须是"平行四边形"才行。(2) 错误。同理，需要前提是平行四边形或对角线互相平分。(3) 正确。对角线相等的平行四边形是矩形，对角线互相垂直的平行四边形是菱形，两者结合即为正方形。'
                },
                {
                    question: '正方形 \\(ABCD\\) 的对角线交于点 \\(O\\)，边长为 \\(a\\)。求 \\(\\triangle AOB\\) 的面积。',
                    hint: '正方形对角线长为 \\(a\\sqrt{2}\\)，对角线互相垂直平分。',
                    solution: '对角线长 \\(= a\\sqrt{2}\\)，故 \\(OA = OB = \\frac{a\\sqrt{2}}{2}\\)，且 \\(OA \\perp OB\\)。\\(S_{\\triangle AOB} = \\frac{1}{2} \\cdot OA \\cdot OB = \\frac{1}{2} \\cdot \\frac{a\\sqrt{2}}{2} \\cdot \\frac{a\\sqrt{2}}{2} = \\frac{a^2}{4}\\)。'
                },
                {
                    question: '证明：对角线互相垂直的矩形是正方形。',
                    hint: '矩形的对角线相等且互相平分；加上垂直条件后，考察对角线分出的四个三角形。',
                    solution: '设矩形 \\(ABCD\\) 的对角线交于 \\(O\\)。因为是矩形，\\(OA = OB = OC = OD\\)。再由 \\(AC \\perp BD\\)，\\(\\triangle AOB\\) 是等腰直角三角形，所以 \\(AB = OA\\sqrt{2}\\)。类似地 \\(BC = OB\\sqrt{2} = OA\\sqrt{2} = AB\\)。即 \\(AB = BC\\)，一组邻边相等，所以这个矩形也是菱形，因此是正方形。'
                }
            ]
        },

        // ============================================================
        // Section 3: 梯形与中位线
        // ============================================================
        {
            id: 'sec-trapezoid',
            title: '梯形与中位线',
            content: `
<h2>梯形与中位线</h2>

<p>前两节讨论的平行四边形及其特殊形式，都要求两组对边分别平行。如果只有一组对边平行呢？这就得到了另一类重要的四边形——梯形。</p>

<div class="env-block definition"><div class="env-title">定义 15.5 梯形</div><div class="env-body">
<p>只有一组对边平行的四边形叫做<strong>梯形</strong>。</p>
<p>平行的一组对边叫做梯形的<strong>上底</strong>和<strong>下底</strong>（通常较短的为上底，较长的为下底），另一组不平行的对边叫做<strong>腰</strong>。</p>
</div></div>

<p>梯形中有一类特别重要的，就是等腰梯形。它在几何中的地位，类似于等腰三角形在三角形中的地位。</p>

<div class="env-block definition"><div class="env-title">定义 15.6 等腰梯形</div><div class="env-body">
<p>两腰相等的梯形叫做<strong>等腰梯形</strong>。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 15.8 等腰梯形的性质</div><div class="env-body">
<p>等腰梯形具有以下性质：</p>
<ul>
<li><strong>同一底上的两个角相等</strong>：即 \\(\\angle A = \\angle B\\)（下底角），\\(\\angle C = \\angle D\\)（上底角）</li>
<li><strong>对角线相等</strong>：\\(AC = BD\\)</li>
<li>等腰梯形是轴对称图形，对称轴是两底中点的连线</li>
</ul>
</div></div>

<div class="env-block theorem"><div class="env-title">定理 15.9 等腰梯形的判定</div><div class="env-body">
<p>满足下列条件之一的梯形是等腰梯形：</p>
<ol>
<li>两腰相等</li>
<li>同一底上的两个角相等</li>
<li>对角线相等</li>
</ol>
</div></div>

<div class="env-block example"><div class="env-title">例 6</div><div class="env-body">
<p>等腰梯形 \\(ABCD\\) 中，\\(AD \\parallel BC\\)，\\(AD = 4\\)，\\(BC = 10\\)，腰长 \\(AB = 5\\)。求梯形的高。</p>
<p><strong>解</strong>：过 \\(A\\) 作 \\(AE \\perp BC\\) 于 \\(E\\)，过 \\(D\\) 作 \\(DF \\perp BC\\) 于 \\(F\\)。</p>
<p>由等腰梯形的对称性，\\(BE = CF = \\frac{BC - AD}{2} = \\frac{10 - 4}{2} = 3\\)。</p>
<p>在直角 \\(\\triangle ABE\\) 中，\\(AE = \\sqrt{AB^2 - BE^2} = \\sqrt{25 - 9} = 4\\)。</p>
<p>所以梯形的高为 4。</p>
</div></div>

<h3>三角形和梯形的中位线</h3>

<p>中位线是连接两边中点的线段。它在三角形和梯形中都有重要应用，特别是在证明线段平行和计算长度时。</p>

<div class="env-block theorem"><div class="env-title">定理 15.10 三角形中位线定理</div><div class="env-body">
<p>三角形的中位线平行于第三边，且等于第三边的一半。</p>
<p>即：若 \\(M\\)、\\(N\\) 分别是 \\(\\triangle ABC\\) 中 \\(AB\\)、\\(AC\\) 的中点，则</p>
\\[MN \\parallel BC, \\quad MN = \\frac{1}{2}BC\\]
</div></div>

<div class="env-block theorem"><div class="env-title">定理 15.11 梯形中位线定理</div><div class="env-body">
<p>梯形的中位线平行于两底，且等于两底和的一半。</p>
<p>即：若梯形 \\(ABCD\\) 中 \\(AD \\parallel BC\\)，\\(M\\)、\\(N\\) 分别是两腰 \\(AB\\)、\\(CD\\) 的中点，则</p>
\\[MN \\parallel AD \\parallel BC, \\quad MN = \\frac{AD + BC}{2}\\]
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>中位线定理可以这样理解：中位线处于"两底之间的中间位置"，它的长度自然是两底的"平均值"。对于三角形，可以把三角形看作上底为 0 的梯形，代入公式 \\(\\frac{0 + BC}{2} = \\frac{BC}{2}\\)，正好是三角形中位线定理。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-midline"></div>

<div class="env-block example"><div class="env-title">例 7</div><div class="env-body">
<p>梯形 \\(ABCD\\) 中，\\(AD \\parallel BC\\)，\\(AD = 6\\)，\\(BC = 14\\)。求中位线 \\(MN\\) 的长。</p>
<p><strong>解</strong>：\\(MN = \\frac{AD + BC}{2} = \\frac{6 + 14}{2} = 10\\)。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 8</div><div class="env-body">
<p>在 \\(\\triangle ABC\\) 中，\\(D\\)、\\(E\\) 分别是 \\(AB\\)、\\(AC\\) 的中点，\\(DE = 7\\)。求 \\(BC\\) 的长。</p>
<p><strong>解</strong>：由三角形中位线定理，\\(DE = \\frac{1}{2}BC\\)，所以 \\(BC = 2 \\times DE = 14\\)。</p>
</div></div>

<h3>梯形的面积</h3>

<div class="env-block theorem"><div class="env-title">公式 15.1 梯形面积</div><div class="env-body">
<p>梯形的面积等于上底与下底之和乘以高再除以 2：</p>
\\[S = \\frac{1}{2}(a + b) \\cdot h\\]
<p>其中 \\(a\\)、\\(b\\) 分别为上底和下底的长，\\(h\\) 为高。</p>
<p>注意：这也可以写成 \\(S = \\text{中位线} \\times h\\)，因为中位线 \\(= \\frac{a+b}{2}\\)。</p>
</div></div>

<div class="env-block warning"><div class="env-title">易错点</div><div class="env-body">
<p>中位线定理的前提是连接<strong>两边中点</strong>。如果只是某条边的中点，不能直接套用中位线定理。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-midline',
                    title: '中位线探索',
                    description: '拖动梯形/三角形的顶点，观察中位线始终平行于底边且等于两底之和的一半。切换三角形模式看特殊情况。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var ctx = viz.ctx;
                        var mode = 'trapezoid';

                        var pA = viz.addDraggable('A', -2, 2, viz.colors.blue, 8, function() { draw(); });
                        var pB = viz.addDraggable('B', 2, 2, viz.colors.blue, 8, function() { draw(); });
                        var pC = viz.addDraggable('C', 5, -2, viz.colors.blue, 8, function() { draw(); });
                        var pD = viz.addDraggable('D', -4, -2, viz.colors.blue, 8, function() { draw(); });

                        VizEngine.createButton(controls, '梯形', function() {
                            mode = 'trapezoid';
                            pA.x = -2; pA.y = 2; pB.x = 2; pB.y = 2;
                            pC.x = 5; pC.y = -2; pD.x = -4; pD.y = -2;
                            draw();
                        });
                        VizEngine.createButton(controls, '三角形', function() {
                            mode = 'triangle';
                            pA.x = 0; pA.y = 3.5;
                            pC.x = 4; pC.y = -2; pD.x = -4; pD.y = -2;
                            // Hide B by overlapping with A
                            pB.x = 0; pB.y = 3.5;
                            draw();
                        });

                        function dist(x1, y1, x2, y2) {
                            return Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            if (mode === 'triangle') {
                                // Triangle: A is apex, D and C are base
                                var apex = pA;
                                var baseL = pD;
                                var baseR = pC;

                                // Draw triangle
                                viz.drawPolygon(
                                    [[apex.x, apex.y], [baseR.x, baseR.y], [baseL.x, baseL.y]],
                                    'rgba(88,166,255,0.1)', viz.colors.blue, 2
                                );

                                // Midpoints of the two sides from apex
                                var mLx = (apex.x + baseL.x) / 2, mLy = (apex.y + baseL.y) / 2;
                                var mRx = (apex.x + baseR.x) / 2, mRy = (apex.y + baseR.y) / 2;

                                // Mid line
                                viz.drawSegment(mLx, mLy, mRx, mRy, viz.colors.orange, 3, false);
                                viz.drawPoint(mLx, mLy, viz.colors.orange, 'M', 5);
                                viz.drawPoint(mRx, mRy, viz.colors.orange, 'N', 5);

                                // Base length
                                var baseLen = dist(baseL.x, baseL.y, baseR.x, baseR.y);
                                var midLen = dist(mLx, mLy, mRx, mRy);

                                viz.drawText('BC = ' + baseLen.toFixed(1), (baseL.x + baseR.x) / 2, (baseL.y + baseR.y) / 2 - 0.5, viz.colors.teal, 12, 'center');
                                viz.drawText('MN = ' + midLen.toFixed(1), (mLx + mRx) / 2, (mLy + mRy) / 2 + 0.5, viz.colors.orange, 12, 'center');

                                // Vertex labels
                                viz.drawDraggables();
                                viz.drawText('A', apex.x, apex.y + 0.5, viz.colors.white, 13, 'center');
                                viz.drawText('B', baseL.x - 0.4, baseL.y - 0.3, viz.colors.white, 13);
                                viz.drawText('C', baseR.x + 0.3, baseR.y - 0.3, viz.colors.white, 13);

                                viz.screenText('MN = BC/2 = ' + (baseLen / 2).toFixed(1) + '  (验证: ' + midLen.toFixed(1) + ')', viz.width / 2, viz.height - 15, viz.colors.green, 13);
                            } else {
                                // Trapezoid mode: AB is upper base, DC is lower base
                                viz.drawPolygon(
                                    [[pA.x, pA.y], [pB.x, pB.y], [pC.x, pC.y], [pD.x, pD.y]],
                                    'rgba(88,166,255,0.1)', viz.colors.blue, 2
                                );

                                // Midpoints of legs AD and BC
                                var mLx = (pA.x + pD.x) / 2, mLy = (pA.y + pD.y) / 2;
                                var mRx = (pB.x + pC.x) / 2, mRy = (pB.y + pC.y) / 2;

                                // Mid line
                                viz.drawSegment(mLx, mLy, mRx, mRy, viz.colors.orange, 3, false);
                                viz.drawPoint(mLx, mLy, viz.colors.orange, 'M', 5);
                                viz.drawPoint(mRx, mRy, viz.colors.orange, 'N', 5);

                                // Lengths
                                var topLen = dist(pA.x, pA.y, pB.x, pB.y);
                                var botLen = dist(pD.x, pD.y, pC.x, pC.y);
                                var midLen = dist(mLx, mLy, mRx, mRy);
                                var expected = (topLen + botLen) / 2;

                                viz.drawText('AB = ' + topLen.toFixed(1), (pA.x + pB.x) / 2, (pA.y + pB.y) / 2 + 0.5, viz.colors.teal, 12, 'center');
                                viz.drawText('DC = ' + botLen.toFixed(1), (pD.x + pC.x) / 2, (pD.y + pC.y) / 2 - 0.5, viz.colors.teal, 12, 'center');
                                viz.drawText('MN = ' + midLen.toFixed(1), (mLx + mRx) / 2, (mLy + mRy) / 2 + 0.5, viz.colors.orange, 12, 'center');

                                // Vertex labels
                                viz.drawDraggables();
                                viz.drawText('A', pA.x - 0.4, pA.y + 0.4, viz.colors.white, 13);
                                viz.drawText('B', pB.x + 0.3, pB.y + 0.4, viz.colors.white, 13);
                                viz.drawText('C', pC.x + 0.3, pC.y - 0.3, viz.colors.white, 13);
                                viz.drawText('D', pD.x - 0.4, pD.y - 0.3, viz.colors.white, 13);

                                viz.screenText('(AB+DC)/2 = ' + expected.toFixed(1) + '  MN = ' + midLen.toFixed(1), viz.width / 2, viz.height - 15, viz.colors.green, 13);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '等腰梯形 \\(ABCD\\) 中，\\(AD \\parallel BC\\)，\\(\\angle B = 60°\\)，\\(AD = 4\\)，\\(BC = 10\\)。求腰长 \\(AB\\) 和梯形的高。',
                    hint: '过 \\(A\\) 作 \\(AE \\perp BC\\)，利用 \\(BE = \\frac{BC - AD}{2} = 3\\)，再用 \\(\\cos 60° = \\frac{BE}{AB}\\)。',
                    solution: '\\(BE = \\frac{10 - 4}{2} = 3\\)。在 \\(\\text{Rt}\\triangle ABE\\) 中，\\(\\cos 60° = \\frac{BE}{AB} = \\frac{3}{AB}\\)，故 \\(AB = \\frac{3}{\\cos 60°} = \\frac{3}{0.5} = 6\\)。高 \\(h = AB \\sin 60° = 6 \\times \\frac{\\sqrt{3}}{2} = 3\\sqrt{3}\\)。'
                },
                {
                    question: '梯形的上底为 5 cm，下底为 13 cm，中位线的长是多少？',
                    hint: '中位线 \\(= \\frac{\\text{上底} + \\text{下底}}{2}\\)。',
                    solution: '中位线 \\(= \\frac{5 + 13}{2} = 9\\) cm。'
                },
                {
                    question: '梯形的中位线长为 12，上底为 8。求下底的长。',
                    hint: '由 \\(\\text{中位线} = \\frac{\\text{上底} + \\text{下底}}{2}\\)，反解下底。',
                    solution: '设下底为 \\(x\\)，则 \\(12 = \\frac{8 + x}{2}\\)，\\(24 = 8 + x\\)，\\(x = 16\\)。'
                },
                {
                    question: '在 \\(\\triangle ABC\\) 中，\\(D\\)、\\(E\\)、\\(F\\) 分别是 \\(AB\\)、\\(BC\\)、\\(CA\\) 的中点。若 \\(BC = 12\\)，\\(CA = 10\\)，\\(AB = 8\\)，求 \\(\\triangle DEF\\) 的周长。',
                    hint: '三角形的每条中位线都等于对应第三边的一半。',
                    solution: '\\(DE = \\frac{1}{2}CA = 5\\)，\\(EF = \\frac{1}{2}AB = 4\\)，\\(DF = \\frac{1}{2}BC = 6\\)。\\(\\triangle DEF\\) 的周长 \\(= 5 + 4 + 6 = 15\\)。这正好是 \\(\\triangle ABC\\) 周长的一半。'
                },
                {
                    question: '证明：等腰梯形的对角线相等。',
                    hint: '设等腰梯形 \\(ABCD\\)，\\(AD \\parallel BC\\)，\\(AB = CD\\)。过 \\(A\\) 和 \\(D\\) 分别向 \\(BC\\) 作垂线，利用对称性证明 \\(\\triangle ABC \\cong \\triangle DCB\\)。',
                    solution: '在等腰梯形 \\(ABCD\\) 中，\\(AD \\parallel BC\\)，\\(AB = CD\\)。因为 \\(AD \\parallel BC\\)，所以 \\(\\angle ABC = \\angle DCB\\)（等腰梯形同一底上的两角相等）。又 \\(AB = DC\\)，\\(BC = CB\\)（公共边）。由 SAS，\\(\\triangle ABC \\cong \\triangle DCB\\)。所以 \\(AC = DB\\)，即对角线相等。'
                },
                {
                    question: '梯形 \\(ABCD\\) 中，\\(AD \\parallel BC\\)，\\(AD = 3\\)，\\(BC = 9\\)。连接 \\(AC\\) 和 \\(BD\\) 交于点 \\(O\\)。求 \\(\\frac{OA}{OC}\\) 的值。',
                    hint: '利用平行线截比例线段的性质：\\(AD \\parallel BC\\)，所以 \\(\\triangle AOD \\sim \\triangle COB\\)。',
                    solution: '因为 \\(AD \\parallel BC\\)，所以 \\(\\triangle AOD \\sim \\triangle COB\\)（AA 相似）。因此 \\(\\frac{OA}{OC} = \\frac{AD}{BC} = \\frac{3}{9} = \\frac{1}{3}\\)。'
                }
            ]
        }
    ]
});
