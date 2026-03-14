// === Chapter 18: 图形变换 (Geometric Transformations) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch18',
    number: 18,
    title: '图形变换',
    subtitle: '几何变换的世界',
    sections: [
        // ============================================================
        // Section 1: 平移
        // ============================================================
        {
            id: 'sec-translation',
            title: '平移',
            content: `
<h2>平移</h2>

<p>在日常生活中，电梯的升降、传送带上物品的移动、推拉窗户的滑动，都有一个共同特点：物体沿着某个方向移动了一定的距离，但形状和大小没有改变。这种运动方式在数学中叫做<strong>平移</strong>。</p>

<p>平移是最基本的图形变换之一。它的核心思想非常简单：图形上的每一个点都沿着相同的方向移动相同的距离。平移不改变图形的形状、大小和方向，只改变图形的位置。</p>

<div class="env-block definition"><div class="env-title">定义 18.1 平移</div><div class="env-body">
<p>在平面内，将一个图形沿某个方向移动一定的距离，这样的图形运动叫做<strong>平移</strong>。</p>
<p>平移由<strong>方向</strong>和<strong>距离</strong>两个要素确定，可以用一个向量 \\((a, b)\\) 来表示：</p>
<ul>
<li>\\(a\\) 表示水平方向的移动量（正为右，负为左）</li>
<li>\\(b\\) 表示竖直方向的移动量（正为上，负为下）</li>
</ul>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 18.1 平移的坐标公式</div><div class="env-body">
<p>将点 \\(P(x, y)\\) 沿向量 \\((a, b)\\) 平移，得到的像点 \\(P'\\) 的坐标为：</p>
\\[P'(x + a, \\; y + b)\\]
<p>也就是说，横坐标加上水平移动量，纵坐标加上竖直移动量。</p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>平移就像在棋盘上"整体搬家"。每一颗棋子都走同样的步数、同样的方向。搬完以后，棋子之间的相对位置和距离完全不变。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 1</div><div class="env-body">
<p>三角形 \\(ABC\\) 的三个顶点为 \\(A(1, 2)\\)、\\(B(4, 1)\\)、\\(C(3, 4)\\)。将三角形沿向量 \\((-3, 2)\\) 平移，求新顶点的坐标。</p>
<p><strong>解</strong>：每个顶点的横坐标加 \\(-3\\)，纵坐标加 \\(2\\)：</p>
<p>\\(A'(1-3, \\; 2+2) = A'(-2, 4)\\)</p>
<p>\\(B'(4-3, \\; 1+2) = B'(1, 3)\\)</p>
<p>\\(C'(3-3, \\; 4+2) = C'(0, 6)\\)</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-translation-explorer"></div>

<h3>平移的性质</h3>

<div class="env-block theorem"><div class="env-title">性质 18.2 平移的基本性质</div><div class="env-body">
<p>平移具有以下重要性质：</p>
<ul>
<li>平移前后的图形<strong>全等</strong>（形状和大小不变）</li>
<li>对应点的连线<strong>平行且相等</strong>（方向和距离相同）</li>
<li>对应线段<strong>平行且相等</strong></li>
<li>对应角<strong>相等</strong></li>
</ul>
</div></div>

<div class="env-block example"><div class="env-title">例 2</div><div class="env-body">
<p>已知点 \\(A(2, 3)\\) 经过平移后变为 \\(A'(5, 1)\\)，求平移向量，并求点 \\(B(-1, 4)\\) 在同一平移下的像。</p>
<p><strong>解</strong>：平移向量为 \\((5-2, \\; 1-3) = (3, -2)\\)。</p>
<p>所以 \\(B'(-1+3, \\; 4-2) = B'(2, 2)\\)。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-translation-explorer',
                    title: '平移探索器',
                    description: '用滑块控制平移向量，观察三角形平移后对应点的变化。拖动顶点可以改变原始三角形。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });
                        var dx = 0, dy = 0;

                        var ptA = viz.addDraggable('A', 1, 2, viz.colors.blue, 7, function() { draw(); });
                        var ptB = viz.addDraggable('B', 4, 1, viz.colors.blue, 7, function() { draw(); });
                        var ptC = viz.addDraggable('C', 3, 4, viz.colors.blue, 7, function() { draw(); });

                        VizEngine.createSlider(controls, '水平 a', -6, 6, 0, 0.5, function(v) { dx = v; draw(); });
                        VizEngine.createSlider(controls, '竖直 b', -4, 4, 0, 0.5, function(v) { dy = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ax = ptA.x, ay = ptA.y;
                            var bx = ptB.x, by = ptB.y;
                            var cx = ptC.x, cy = ptC.y;

                            // Original triangle
                            viz.drawPolygon([[ax,ay],[bx,by],[cx,cy]], 'rgba(88,166,255,0.12)', viz.colors.blue, 1.5);
                            viz.drawText('A(' + ax.toFixed(1) + ',' + ay.toFixed(1) + ')', ax - 0.3, ay - 0.5, viz.colors.blue, 11);
                            viz.drawText('B(' + bx.toFixed(1) + ',' + by.toFixed(1) + ')', bx + 0.3, by - 0.5, viz.colors.blue, 11);
                            viz.drawText('C(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ')', cx + 0.3, cy + 0.5, viz.colors.blue, 11);

                            // Translated triangle
                            var a2 = [ax+dx, ay+dy];
                            var b2 = [bx+dx, by+dy];
                            var c2 = [cx+dx, cy+dy];
                            viz.drawPolygon([a2, b2, c2], 'rgba(63,185,160,0.15)', viz.colors.teal, 2);
                            viz.drawText("A'(" + a2[0].toFixed(1) + ',' + a2[1].toFixed(1) + ')', a2[0] - 0.3, a2[1] - 0.5, viz.colors.teal, 11);
                            viz.drawText("B'(" + b2[0].toFixed(1) + ',' + b2[1].toFixed(1) + ')', b2[0] + 0.3, b2[1] - 0.5, viz.colors.teal, 11);
                            viz.drawText("C'(" + c2[0].toFixed(1) + ',' + c2[1].toFixed(1) + ')', c2[0] + 0.3, c2[1] + 0.5, viz.colors.teal, 11);

                            // Translation arrows
                            if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
                                viz.drawVector(ax, ay, a2[0], a2[1], viz.colors.orange, '', 1);
                                viz.drawVector(bx, by, b2[0], b2[1], viz.colors.orange, '', 1);
                                viz.drawVector(cx, cy, c2[0], c2[1], viz.colors.orange, '', 1);
                            }

                            viz.drawDraggables();
                            viz.screenText('平移向量: (' + dx.toFixed(1) + ', ' + dy.toFixed(1) + ')', viz.width / 2, viz.height - 15, viz.colors.orange, 13);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '将点 \\(P(-2, 5)\\) 沿向量 \\((4, -3)\\) 平移，求像点 \\(P\'\\) 的坐标。',
                    hint: '横坐标加上水平移动量，纵坐标加上竖直移动量。',
                    solution: '\\(P\'(-2+4, \\; 5+(-3)) = P\'(2, 2)\\)。'
                },
                {
                    question: '已知点 \\(A(1, -2)\\) 平移后变为 \\(A\'(-3, 4)\\)，求平移向量。',
                    hint: '平移向量 = 像点坐标 - 原点坐标。',
                    solution: '平移向量为 \\((-3-1, \\; 4-(-2)) = (-4, 6)\\)。即向左平移 4 个单位，向上平移 6 个单位。'
                },
                {
                    question: '线段 \\(AB\\) 的端点为 \\(A(0, 3)\\)、\\(B(4, 0)\\)，将其向右平移 2 个单位，再向下平移 3 个单位。求 \\(A\'B\'\\) 的长度，并与 \\(AB\\) 比较。',
                    hint: '先求平移后的坐标，再用距离公式求长度。平移不改变长度。',
                    solution: '\\(A\'(2, 0)\\)，\\(B\'(6, -3)\\)。\\(|A\'B\'| = \\sqrt{(6-2)^2+(-3-0)^2} = \\sqrt{16+9} = 5\\)。原长 \\(|AB| = \\sqrt{16+9} = 5\\)。两者相等，验证了平移不改变线段长度。'
                },
                {
                    question: '一个正方形的四个顶点为 \\(A(0,0)\\)、\\(B(2,0)\\)、\\(C(2,2)\\)、\\(D(0,2)\\)。经过平移后 \\(A\\) 变为 \\(A\'(3,1)\\)，写出其余三个顶点的像的坐标。',
                    hint: '先求出平移向量，再对每个顶点施加相同的平移。',
                    solution: '平移向量为 \\((3-0, 1-0) = (3, 1)\\)。\\(B\'(5, 1)\\)，\\(C\'(5, 3)\\)，\\(D\'(3, 3)\\)。'
                },
                {
                    question: '点 \\(M(a, b)\\) 先向右平移 3 个单位，再向左平移 5 个单位，最终变为 \\(M\'(-4, b)\\)。求 \\(a\\) 的值。',
                    hint: '两次水平平移可以合并计算。',
                    solution: '总的水平平移量为 \\(3 + (-5) = -2\\)。所以 \\(a + (-2) = -4\\)，解得 \\(a = -2\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 旋转
        // ============================================================
        {
            id: 'sec-rotation',
            title: '旋转',
            content: `
<h2>旋转</h2>

<p>钟表指针的转动、风车叶片的旋转、打开一扇门时门绕着铰链转动，这些都是旋转的例子。与平移不同，旋转有一个固定的<strong>中心点</strong>，图形绕这个点转过一定的角度。</p>

<p>旋转变换保持图形的形状和大小不变，但改变了图形的方向和位置。描述一个旋转需要三个要素：旋转中心、旋转角度和旋转方向。</p>

<div class="env-block definition"><div class="env-title">定义 18.2 旋转</div><div class="env-body">
<p>在平面内，将一个图形绕着一个定点沿某个方向转动一个角度，这样的图形运动叫做<strong>旋转</strong>。</p>
<ul>
<li>这个定点叫做<strong>旋转中心</strong></li>
<li>转动的角度叫做<strong>旋转角</strong></li>
<li><strong>逆时针</strong>旋转为正方向，<strong>顺时针</strong>旋转为负方向</li>
</ul>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 18.3 旋转的坐标公式（绕原点）</div><div class="env-body">
<p>将点 \\(P(x, y)\\) 绕原点逆时针旋转角度 \\(\\theta\\)，得到的像点 \\(P'\\) 的坐标为：</p>
\\[P'(x\\cos\\theta - y\\sin\\theta, \\; x\\sin\\theta + y\\cos\\theta)\\]
<p>特别地：</p>
<ul>
<li>旋转 \\(90°\\)：\\(P(x,y) \\to P'(-y, x)\\)</li>
<li>旋转 \\(180°\\)：\\(P(x,y) \\to P'(-x, -y)\\)（等价于关于原点的中心对称）</li>
<li>旋转 \\(270°\\)（或 \\(-90°\\)）：\\(P(x,y) \\to P'(y, -x)\\)</li>
</ul>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>想象把一张画钉在墙上，钉子就是旋转中心。转动这张画时，画上的每一个点都绕钉子画出一段圆弧。每个点到钉子的距离始终不变，但方向改变了相同的角度。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 3</div><div class="env-body">
<p>将点 \\(A(3, 1)\\) 绕原点逆时针旋转 \\(90°\\)，求像点 \\(A'\\) 的坐标。</p>
<p><strong>解</strong>：利用 \\(90°\\) 旋转公式 \\((x, y) \\to (-y, x)\\)：</p>
<p>\\(A'(-1, 3)\\)</p>
<p><strong>验证</strong>：\\(|OA| = \\sqrt{9+1} = \\sqrt{10}\\)，\\(|OA'| = \\sqrt{1+9} = \\sqrt{10}\\)。距离不变，符合旋转性质。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-rotation-explorer"></div>

<h3>旋转的性质</h3>

<div class="env-block theorem"><div class="env-title">性质 18.4 旋转的基本性质</div><div class="env-body">
<p>旋转具有以下重要性质：</p>
<ul>
<li>旋转前后的图形<strong>全等</strong></li>
<li>对应点到旋转中心的距离<strong>相等</strong></li>
<li>每一对对应点与旋转中心连线所成的角都等于<strong>旋转角</strong></li>
<li>对应线段<strong>相等</strong>，对应角<strong>相等</strong></li>
</ul>
</div></div>

<h3>旋转对称图形</h3>

<p>有些图形绕某个点旋转一定角度后能与自身重合，这样的图形叫做旋转对称图形。</p>

<div class="env-block definition"><div class="env-title">定义 18.3 旋转对称图形</div><div class="env-body">
<p>如果一个图形绕某一点旋转一个小于 \\(360°\\) 的角度后能与自身重合，则这个图形叫做<strong>旋转对称图形</strong>，这个点叫做<strong>旋转对称中心</strong>。</p>
<p>常见的旋转对称图形：</p>
<ul>
<li>正三角形：旋转 \\(120°\\) 或 \\(240°\\) 与自身重合</li>
<li>正方形：旋转 \\(90°\\)、\\(180°\\) 或 \\(270°\\) 与自身重合</li>
<li>正六边形：旋转 \\(60°\\)、\\(120°\\)、\\(180°\\)、\\(240°\\) 或 \\(300°\\) 与自身重合</li>
<li>圆：绕圆心旋转任意角度都与自身重合</li>
</ul>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 18.5 正 \\(n\\) 边形的旋转对称性</div><div class="env-body">
<p>正 \\(n\\) 边形是旋转对称图形，绕其中心旋转 \\(\\frac{360°}{n}\\) 的整数倍后与自身重合。</p>
<p>即旋转角度为 \\(\\frac{360°}{n}\\)、\\(\\frac{2 \\times 360°}{n}\\)、\\(\\ldots\\)、\\(\\frac{(n-1) \\times 360°}{n}\\) 时都能与自身重合。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 4 旋转对称的判断</div><div class="env-body">
<p>判断下列图形是否为旋转对称图形：</p>
<p>(1) 等腰三角形（非等边）— <strong>不是</strong>，没有旋转（小于 \\(360°\\)）能使它与自身重合</p>
<p>(2) 平行四边形 — <strong>是</strong>，绕中心旋转 \\(180°\\) 与自身重合</p>
<p>(3) 字母 "S" — <strong>是</strong>，绕中心旋转 \\(180°\\) 与自身重合</p>
<p>(4) 字母 "A" — <strong>不是</strong></p>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>判断一个图形是否旋转对称，可以想象在图形中心插一根钉子，慢慢旋转图形。如果在转满一圈之前的某个位置，图形看起来和原来一模一样，它就是旋转对称图形。旋转的"最小角度"越小，说明对称性越高。</p>
</div></div>

<div class="env-block warning"><div class="env-title">注意</div><div class="env-body">
<p>旋转公式中的角度要注意方向：逆时针为正，顺时针为负。"顺时针旋转 \\(90°\\)" 等价于 "逆时针旋转 \\(-90°\\)"，即 \\((x,y) \\to (y, -x)\\)。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-rotation-explorer',
                    title: '旋转探索器',
                    description: '拖动滑块改变旋转角度，观察三角形绕原点旋转的效果。对应点的连线弧直观展示旋转角。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });
                        var angle = 0;

                        // Original triangle vertices
                        var origA = [3, 1], origB = [5, 1], origC = [4, 3];

                        VizEngine.createSlider(controls, '旋转角 θ°', -180, 180, 0, 5, function(v) { angle = v; draw(); });

                        var infoLabel = document.createElement('span');
                        infoLabel.style.cssText = 'font-size:0.78rem;color:#8b949e;margin-left:8px;';
                        controls.appendChild(infoLabel);

                        function rotatePoint(x, y, theta) {
                            var rad = theta * Math.PI / 180;
                            var cs = Math.cos(rad), sn = Math.sin(rad);
                            return [x * cs - y * sn, x * sn + y * cs];
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var rad = angle * Math.PI / 180;

                            // Original triangle (faded)
                            viz.drawPolygon([origA, origB, origC], 'rgba(88,166,255,0.1)', viz.colors.blue, 1);
                            viz.drawPoint(origA[0], origA[1], viz.colors.blue, 'A', 4);
                            viz.drawPoint(origB[0], origB[1], viz.colors.blue, 'B', 4);
                            viz.drawPoint(origC[0], origC[1], viz.colors.blue, 'C', 4);

                            // Rotated triangle
                            var a2 = rotatePoint(origA[0], origA[1], angle);
                            var b2 = rotatePoint(origB[0], origB[1], angle);
                            var c2 = rotatePoint(origC[0], origC[1], angle);

                            viz.drawPolygon([a2, b2, c2], 'rgba(63,185,160,0.15)', viz.colors.teal, 2);
                            viz.drawPoint(a2[0], a2[1], viz.colors.teal, "A'", 4);
                            viz.drawPoint(b2[0], b2[1], viz.colors.teal, "B'", 4);
                            viz.drawPoint(c2[0], c2[1], viz.colors.teal, "C'", 4);

                            // Rotation center
                            viz.drawPoint(0, 0, viz.colors.orange, 'O', 5);

                            // Draw arc for point A showing rotation angle
                            if (Math.abs(angle) > 2) {
                                var ctx = viz.ctx;
                                var rA = Math.sqrt(origA[0] * origA[0] + origA[1] * origA[1]);
                                var startAngle = Math.atan2(origA[1], origA[0]);
                                var endAngle = startAngle + rad;
                                var sA = viz.toScreen(0, 0);
                                ctx.strokeStyle = viz.colors.yellow;
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath();
                                if (angle > 0) {
                                    ctx.arc(sA[0], sA[1], rA * viz.scale, -startAngle, -endAngle, true);
                                } else {
                                    ctx.arc(sA[0], sA[1], rA * viz.scale, -startAngle, -endAngle, false);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Dashed lines from O to A and A'
                                viz.drawSegment(0, 0, origA[0], origA[1], viz.colors.yellow, 1, true);
                                viz.drawSegment(0, 0, a2[0], a2[1], viz.colors.yellow, 1, true);
                            }

                            infoLabel.textContent = "A'(" + a2[0].toFixed(1) + ', ' + a2[1].toFixed(1) + ')';
                            viz.screenText('θ = ' + angle.toFixed(0) + '°', viz.width / 2, viz.height - 15, viz.colors.orange, 13);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '将点 \\(P(4, 0)\\) 绕原点逆时针旋转 \\(90°\\)，求像点的坐标。',
                    hint: '\\(90°\\) 旋转公式：\\((x, y) \\to (-y, x)\\)。',
                    solution: '\\(P\'(-0, 4) = P\'(0, 4)\\)。点从 x 轴正半轴移到了 y 轴正半轴。'
                },
                {
                    question: '将点 \\(A(2, 3)\\) 绕原点旋转 \\(180°\\)，求像点的坐标。',
                    hint: '\\(180°\\) 旋转等价于关于原点的中心对称：\\((x, y) \\to (-x, -y)\\)。',
                    solution: '\\(A\'(-2, -3)\\)。'
                },
                {
                    question: '将点 \\(B(0, 5)\\) 绕原点顺时针旋转 \\(90°\\)，求像点的坐标。',
                    hint: '顺时针 \\(90°\\) 等于逆时针 \\(-90°\\)：\\((x, y) \\to (y, -x)\\)。',
                    solution: '\\(B\'(5, 0)\\)。点从 y 轴正半轴移到了 x 轴正半轴。'
                },
                {
                    question: '正六边形绕其中心旋转多少度后与自身重合？写出所有满足条件的最小正角。',
                    hint: '正 \\(n\\) 边形的旋转对称角为 \\(\\frac{360°}{n}\\)。',
                    solution: '正六边形 \\(n = 6\\)，旋转对称角为 \\(\\frac{360°}{6} = 60°\\)。所有满足条件的角为 \\(60°, 120°, 180°, 240°, 300°, 360°\\)。'
                },
                {
                    question: '点 \\(C(1, \\sqrt{3})\\) 到原点的距离为多少？将它绕原点逆时针旋转 \\(60°\\) 后，像点在什么位置？',
                    hint: '先求 \\(|OC|\\)，注意 \\(C\\) 对应的角度是 \\(60°\\)（因为 \\(\\tan 60° = \\sqrt{3}\\)），旋转后角度变为 \\(120°\\)。',
                    solution: '\\(|OC| = \\sqrt{1+3} = 2\\)。点 \\(C\\) 对应角度 \\(\\arctan(\\sqrt{3}/1) = 60°\\)，旋转 \\(60°\\) 后角度为 \\(120°\\)。所以 \\(C\'(2\\cos 120°, 2\\sin 120°) = C\'(-1, \\sqrt{3})\\)。'
                }
            ]
        },

        // ============================================================
        // Section 3: 轴对称与中心对称
        // ============================================================
        {
            id: 'sec-symmetry',
            title: '轴对称与中心对称',
            content: `
<h2>轴对称与中心对称</h2>

<p>蝴蝶的双翅、人的面孔、建筑物的外观，自然界和生活中随处可见"左右对称"的美。这种对称性在数学中被称为<strong>轴对称</strong>。与之对应的还有<strong>中心对称</strong>，即图形绕一个点旋转 \\(180°\\) 后能与自身重合。</p>

<p>对称变换也是一种保持图形全等的变换。它既是一种独立的图形运动，也可以通过其他变换来理解：轴对称可以看作"镜面反射"，中心对称可以看作"旋转 \\(180°\\)"。</p>

<h3>轴对称</h3>

<div class="env-block definition"><div class="env-title">定义 18.3 轴对称</div><div class="env-body">
<p>如果一个图形沿某条直线折叠后，直线两旁的部分能够完全重合，则称这个图形是<strong>轴对称图形</strong>，这条直线叫做<strong>对称轴</strong>。</p>
<p>如果两个图形关于某条直线对称，那么对称轴是<strong>任何一对对应点连线的垂直平分线</strong>。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 18.5 轴对称的坐标公式</div><div class="env-body">
<p>设点 \\(P(x, y)\\)：</p>
<ul>
<li>关于 <strong>x 轴</strong>对称：\\(P'(x, -y)\\)（纵坐标取反）</li>
<li>关于 <strong>y 轴</strong>对称：\\(P'(-x, y)\\)（横坐标取反）</li>
<li>关于直线 \\(y = x\\) 对称：\\(P'(y, x)\\)（横纵坐标互换）</li>
<li>关于直线 \\(y = -x\\) 对称：\\(P'(-y, -x)\\)（互换后都取反）</li>
</ul>
</div></div>

<div class="env-block intuition"><div class="env-title">直觉</div><div class="env-body">
<p>轴对称就是"照镜子"。对称轴就是镜子的位置。镜子里的像和你到镜子的距离相等，而且连线垂直于镜面。所以对称轴是每对对应点连线的垂直平分线。</p>
</div></div>

<div class="env-block example"><div class="env-title">例 5</div><div class="env-body">
<p>求点 \\(A(3, -2)\\) 分别关于 x 轴、y 轴和直线 \\(y = x\\) 的对称点。</p>
<p><strong>解</strong>：</p>
<p>关于 x 轴：\\(A_1(3, 2)\\)（纵坐标取反）</p>
<p>关于 y 轴：\\(A_2(-3, -2)\\)（横坐标取反）</p>
<p>关于 \\(y = x\\)：\\(A_3(-2, 3)\\)（横纵坐标互换）</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-reflection-explorer"></div>

<h3>中心对称</h3>

<div class="env-block definition"><div class="env-title">定义 18.4 中心对称</div><div class="env-body">
<p>将一个图形绕某一点旋转 \\(180°\\)，如果旋转后的图形能与原图形重合，那么这个图形叫做<strong>中心对称图形</strong>，这个点叫做<strong>对称中心</strong>。</p>
<p>如果两个图形关于某点对称，那么对称中心是<strong>任何一对对应点连线的中点</strong>。</p>
</div></div>

<div class="env-block theorem"><div class="env-title">性质 18.6 中心对称的坐标公式</div><div class="env-body">
<p>设点 \\(P(x, y)\\)：</p>
<ul>
<li>关于<strong>原点</strong>对称：\\(P'(-x, -y)\\)</li>
<li>关于点 \\(C(a, b)\\) 对称：\\(P'(2a - x, \\; 2b - y)\\)</li>
</ul>
<p>后者可以这样理解：\\(C\\) 是 \\(P\\) 与 \\(P'\\) 的中点，所以 \\(\\frac{x + x'}{2} = a\\)，解得 \\(x' = 2a - x\\)。</p>
</div></div>

<div class="viz-placeholder" data-viz="viz-center-symmetry"></div>

<div class="env-block example"><div class="env-title">例 6</div><div class="env-body">
<p>求点 \\(A(4, 1)\\) 关于点 \\(C(1, 3)\\) 的对称点。</p>
<p><strong>解</strong>：\\(A'(2 \\times 1 - 4, \\; 2 \\times 3 - 1) = A'(-2, 5)\\)。</p>
<p><strong>验证</strong>：\\(C\\) 是 \\(AA'\\) 的中点：\\(\\left(\\frac{4+(-2)}{2}, \\frac{1+5}{2}\\right) = (1, 3) = C\\)。正确。</p>
</div></div>

<h3>轴对称与中心对称的比较</h3>

<div class="env-block theorem"><div class="env-title">比较 18.1</div><div class="env-body">
<table style="width:100%;border-collapse:collapse;margin:8px 0;">
<tr style="border-bottom:1px solid #30363d;"><th style="padding:6px;text-align:left;"></th><th style="padding:6px;">轴对称</th><th style="padding:6px;">中心对称</th></tr>
<tr><td style="padding:6px;">基本元素</td><td style="padding:6px;text-align:center;">对称轴（一条直线）</td><td style="padding:6px;text-align:center;">对称中心（一个点）</td></tr>
<tr><td style="padding:6px;">对应点关系</td><td style="padding:6px;text-align:center;">连线被对称轴垂直平分</td><td style="padding:6px;text-align:center;">连线被对称中心平分</td></tr>
<tr><td style="padding:6px;">等价变换</td><td style="padding:6px;text-align:center;">沿对称轴折叠重合</td><td style="padding:6px;text-align:center;">绕对称中心旋转 \\(180°\\)</td></tr>
<tr><td style="padding:6px;">图形全等</td><td style="padding:6px;text-align:center;">是</td><td style="padding:6px;text-align:center;">是</td></tr>
</table>
</div></div>

<div class="env-block warning"><div class="env-title">常见错误</div><div class="env-body">
<p>轴对称不等于中心对称。例如，等腰三角形是轴对称图形但不是中心对称图形；平行四边形是中心对称图形但（一般情况下）不是轴对称图形。</p>
<p>正方形、圆等图形则同时是轴对称图形和中心对称图形。</p>
</div></div>
`,
            visualizations: [
                {
                    id: 'viz-reflection-explorer',
                    title: '轴对称探索器',
                    description: '选择对称轴，观察三角形的对称变换。拖动顶点改变原始三角形。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });
                        var axisType = 0; // 0=x-axis, 1=y-axis, 2=y=x

                        var ptA = viz.addDraggable('A', 2, 3, viz.colors.blue, 7, function() { draw(); });
                        var ptB = viz.addDraggable('B', 5, 1, viz.colors.blue, 7, function() { draw(); });
                        var ptC = viz.addDraggable('C', 4, 4, viz.colors.blue, 7, function() { draw(); });

                        VizEngine.createButton(controls, 'x 轴对称', function() { axisType = 0; draw(); });
                        VizEngine.createButton(controls, 'y 轴对称', function() { axisType = 1; draw(); });
                        VizEngine.createButton(controls, 'y = x 对称', function() { axisType = 2; draw(); });

                        function reflect(x, y) {
                            if (axisType === 0) return [x, -y];
                            if (axisType === 1) return [-x, y];
                            return [y, x]; // y = x
                        }

                        function axisName() {
                            if (axisType === 0) return 'x 轴';
                            if (axisType === 1) return 'y 轴';
                            return 'y = x';
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw axis of symmetry
                            if (axisType === 2) {
                                viz.drawLine(0, 0, 1, 1, viz.colors.yellow, 1.5, true);
                                viz.drawText('y = x', 5, 5.5, viz.colors.yellow, 11);
                            } else if (axisType === 0) {
                                // x-axis already drawn, highlight it
                                var ctx = viz.ctx;
                                ctx.strokeStyle = viz.colors.yellow;
                                ctx.lineWidth = 2.5;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath();
                                ctx.moveTo(0, viz.originY);
                                ctx.lineTo(viz.width, viz.originY);
                                ctx.stroke();
                                ctx.setLineDash([]);
                            } else {
                                var ctx = viz.ctx;
                                ctx.strokeStyle = viz.colors.yellow;
                                ctx.lineWidth = 2.5;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath();
                                ctx.moveTo(viz.originX, 0);
                                ctx.lineTo(viz.originX, viz.height);
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Original triangle
                            var ax = ptA.x, ay = ptA.y;
                            var bx = ptB.x, by = ptB.y;
                            var cx = ptC.x, cy = ptC.y;
                            viz.drawPolygon([[ax,ay],[bx,by],[cx,cy]], 'rgba(88,166,255,0.12)', viz.colors.blue, 1.5);
                            viz.drawText('A', ax - 0.4, ay + 0.4, viz.colors.blue, 12);
                            viz.drawText('B', bx + 0.4, by - 0.4, viz.colors.blue, 12);
                            viz.drawText('C', cx + 0.4, cy + 0.4, viz.colors.blue, 12);

                            // Reflected triangle
                            var a2 = reflect(ax, ay);
                            var b2 = reflect(bx, by);
                            var c2 = reflect(cx, cy);
                            viz.drawPolygon([a2, b2, c2], 'rgba(63,185,160,0.15)', viz.colors.teal, 2);
                            viz.drawText("A'", a2[0] - 0.4, a2[1] - 0.4, viz.colors.teal, 12);
                            viz.drawText("B'", b2[0] + 0.4, b2[1] + 0.4, viz.colors.teal, 12);
                            viz.drawText("C'", c2[0] + 0.4, c2[1] - 0.4, viz.colors.teal, 12);

                            // Connect corresponding points with dashed lines
                            viz.drawSegment(ax, ay, a2[0], a2[1], viz.colors.purple, 1, true);
                            viz.drawSegment(bx, by, b2[0], b2[1], viz.colors.purple, 1, true);
                            viz.drawSegment(cx, cy, c2[0], c2[1], viz.colors.purple, 1, true);

                            viz.drawDraggables();
                            viz.screenText('对称轴: ' + axisName(), viz.width / 2, viz.height - 15, viz.colors.yellow, 13);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-center-symmetry',
                    title: '中心对称探索器',
                    description: '拖动对称中心和三角形顶点，观察中心对称变换的效果。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });

                        var ptCenter = viz.addDraggable('O', 0, 0, viz.colors.orange, 8, function() { draw(); });
                        var ptA = viz.addDraggable('A', 2, 1, viz.colors.blue, 7, function() { draw(); });
                        var ptB = viz.addDraggable('B', 4, 0, viz.colors.blue, 7, function() { draw(); });
                        var ptC = viz.addDraggable('C', 3, 3, viz.colors.blue, 7, function() { draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ocx = ptCenter.x, ocy = ptCenter.y;
                            var ax = ptA.x, ay = ptA.y;
                            var bx = ptB.x, by = ptB.y;
                            var cx = ptC.x, cy = ptC.y;

                            // Original triangle
                            viz.drawPolygon([[ax,ay],[bx,by],[cx,cy]], 'rgba(88,166,255,0.12)', viz.colors.blue, 1.5);
                            viz.drawText('A', ax - 0.4, ay + 0.4, viz.colors.blue, 12);
                            viz.drawText('B', bx + 0.4, by - 0.4, viz.colors.blue, 12);
                            viz.drawText('C', cx + 0.4, cy + 0.4, viz.colors.blue, 12);

                            // Center-symmetric triangle
                            var a2 = [2 * ocx - ax, 2 * ocy - ay];
                            var b2 = [2 * ocx - bx, 2 * ocy - by];
                            var c2 = [2 * ocx - cx, 2 * ocy - cy];
                            viz.drawPolygon([a2, b2, c2], 'rgba(63,185,160,0.15)', viz.colors.teal, 2);
                            viz.drawText("A'", a2[0] + 0.4, a2[1] - 0.4, viz.colors.teal, 12);
                            viz.drawText("B'", b2[0] - 0.4, b2[1] + 0.4, viz.colors.teal, 12);
                            viz.drawText("C'", c2[0] - 0.4, c2[1] - 0.4, viz.colors.teal, 12);

                            // Connect corresponding points through center
                            viz.drawSegment(ax, ay, a2[0], a2[1], viz.colors.purple, 1, true);
                            viz.drawSegment(bx, by, b2[0], b2[1], viz.colors.purple, 1, true);
                            viz.drawSegment(cx, cy, c2[0], c2[1], viz.colors.purple, 1, true);

                            // Mark midpoints (should be center)
                            viz.drawPoint(ocx, ocy, viz.colors.orange, null, 6);

                            viz.drawDraggables();
                            viz.screenText('对称中心: (' + ocx.toFixed(1) + ', ' + ocy.toFixed(1) + ')', viz.width / 2, viz.height - 15, viz.colors.orange, 13);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '求点 \\(P(5, -3)\\) 关于 x 轴、y 轴和原点的对称点。',
                    hint: '关于 x 轴：y 变号；关于 y 轴：x 变号；关于原点：x 和 y 都变号。',
                    solution: '关于 x 轴：\\(P_1(5, 3)\\)；关于 y 轴：\\(P_2(-5, -3)\\)；关于原点：\\(P_3(-5, 3)\\)。'
                },
                {
                    question: '求点 \\(A(1, 4)\\) 关于直线 \\(y = x\\) 的对称点。',
                    hint: '关于 \\(y = x\\) 对称，横纵坐标互换。',
                    solution: '\\(A\'(4, 1)\\)。'
                },
                {
                    question: '点 \\(B(3, -1)\\) 关于点 \\(C(2, 1)\\) 的对称点 \\(B\'\\) 的坐标是什么？',
                    hint: '利用公式 \\(B\'(2a-x, 2b-y)\\)，其中 \\(C(a,b)\\)。',
                    solution: '\\(B\'(2 \\times 2 - 3, \\; 2 \\times 1 - (-1)) = B\'(1, 3)\\)。'
                },
                {
                    question: '下列图形中，哪些是轴对称图形？哪些是中心对称图形？(1) 正三角形 (2) 平行四边形 (3) 正方形 (4) 圆',
                    hint: '轴对称：能沿某直线折叠重合。中心对称：绕某点旋转 \\(180°\\) 后与自身重合。',
                    solution: '(1) 正三角形：轴对称（3条对称轴），不是中心对称。(2) 平行四边形：不是轴对称（一般情况），是中心对称（对角线交点为对称中心）。(3) 正方形：轴对称（4条对称轴），也是中心对称。(4) 圆：轴对称（任意直径所在直线为对称轴），也是中心对称（圆心为对称中心）。'
                },
                {
                    question: '三角形 \\(ABC\\) 的顶点为 \\(A(-1, 2)\\)、\\(B(3, 2)\\)、\\(C(1, 5)\\)。(1) 求 \\(\\triangle ABC\\) 关于 y 轴对称的 \\(\\triangle A\'B\'C\'\\)；(2) \\(\\triangle ABC\\) 是否是轴对称图形？如果是，对称轴是什么？',
                    hint: '(1) 关于 y 轴对称，横坐标取反。(2) 检查是否为等腰三角形。',
                    solution: '(1) \\(A\'(1, 2)\\)，\\(B\'(-3, 2)\\)，\\(C\'(-1, 5)\\)。(2) \\(|AC| = \\sqrt{4+9} = \\sqrt{13}\\)，\\(|BC| = \\sqrt{4+9} = \\sqrt{13}\\)，所以 \\(|AC| = |BC|\\)，\\(\\triangle ABC\\) 是等腰三角形，是轴对称图形。对称轴是过 \\(C\\) 且垂直于 \\(AB\\) 的直线，即直线 \\(x = 1\\)。'
                }
            ]
        }
    ]
});
