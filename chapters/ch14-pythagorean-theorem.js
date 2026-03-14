// === Chapter 14: 勾股定理 (Pythagorean Theorem) ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch14',
    number: 14,
    title: '勾股定理',
    subtitle: '直角三角形的核心定理',
    sections: [
        // ============================================================
        // Section 1: 勾股定理及证明
        // ============================================================
        {
            id: 'sec-theorem',
            title: '勾股定理及证明',
            content: `
<h2>勾股定理及证明</h2>

<p>直角三角形是几何中最重要的图形之一。早在三千多年前，中国古代数学家就发现了直角三角形三边之间的一个美妙关系："勾三股四弦五"。这里"勾"指直角三角形的短直角边，"股"指长直角边，"弦"指斜边。这个规律用现代语言表述，就是著名的<strong>勾股定理</strong>。</p>

<p>勾股定理是欧几里得几何中最基本的定理之一，也是人类最早发现的数学定理之一。它在西方被称为"毕达哥拉斯定理"（Pythagorean Theorem），但中国对它的认识比毕达哥拉斯早了至少五百年。《周髀算经》中记载了"勾三股四弦五"，而三国时期的数学家赵爽给出了一个极其精妙的几何证明。</p>

<div class="env-block theorem">
    <div class="env-title">定理 14.1 — 勾股定理</div>
    <div class="env-body">
        <p>在直角三角形 \\(\\text{Rt}\\triangle ABC\\) 中，设 \\(\\angle C = 90°\\)，两条直角边长分别为 \\(a, b\\)，斜边长为 \\(c\\)，则：</p>
        \\[a^2 + b^2 = c^2\\]
        <p>即<strong>直角三角形两条直角边的平方和等于斜边的平方</strong>。</p>
    </div>
</div>

<p>勾股定理有数百种证明方法，这里介绍两种最经典的证明。</p>

<h3>证明一：赵爽弦图法（面积法）</h3>

<p>三国时期的数学家赵爽在注释《周髀算经》时，用一幅精美的"弦图"给出了勾股定理的证明。他的方法简洁而优美，仅用面积的拼合就完成了论证。</p>

<div class="env-block proof">
    <div class="env-title">证明（赵爽弦图法）</div>
    <div class="env-body">
        <p>取四个全等的直角三角形（直角边为 \\(a, b\\)，斜边为 \\(c\\)），将它们拼成一个大正方形，如下图所示：</p>
        <p>大正方形的边长为 \\(c\\)，面积为 \\(c^2\\)。</p>
        <p>四个直角三角形的面积之和为 \\(4 \\times \\frac{1}{2}ab = 2ab\\)。</p>
        <p>中间空出的部分是一个边长为 \\(|a - b|\\) 的小正方形，面积为 \\((a - b)^2\\)。</p>
        <p>由面积关系：</p>
        \\[c^2 = 4 \\times \\frac{1}{2}ab + (a - b)^2 = 2ab + a^2 - 2ab + b^2 = a^2 + b^2\\]
        <p>因此 \\(a^2 + b^2 = c^2\\)。\\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-zhao-shuang"></div>

<h3>证明二：欧几里得证明（面积法）</h3>

<div class="env-block proof">
    <div class="env-title">证明（欧几里得法，简化版）</div>
    <div class="env-body">
        <p>取同样的四个全等直角三角形，但这次将它们拼成一个边长为 \\(a + b\\) 的大正方形。</p>
        <p>大正方形的面积为 \\((a + b)^2\\)。</p>
        <p>它由四个直角三角形和中间一个边长为 \\(c\\) 的正方形组成：</p>
        \\[(a + b)^2 = 4 \\times \\frac{1}{2}ab + c^2\\]
        \\[a^2 + 2ab + b^2 = 2ab + c^2\\]
        \\[a^2 + b^2 = c^2 \\quad \\square\\]
    </div>
</div>

<div class="env-block remark"><div class="env-title">补充 — 总统证法</div><div class="env-body">
<p>美国第 20 任总统加菲尔德（Garfield）在 1876 年发表了一个利用梯形面积的巧妙证明：用两个相同的直角三角形和一个等腰直角三角形拼成一个梯形，比较梯形面积的两种算法即可得到 \\(a^2 + b^2 = c^2\\)。勾股定理已知有 400 多种不同的证明方法！</p>
</div></div>

<div class="env-block definition">
    <div class="env-title">定义 14.1 — 勾股数（毕达哥拉斯三元组）</div>
    <div class="env-body">
        <p>满足 \\(a^2 + b^2 = c^2\\) 的三个<strong>正整数</strong> \\((a, b, c)\\) 称为一组<strong>勾股数</strong>。</p>
        <p>常见的勾股数：</p>
        <ul>
            <li>\\((3, 4, 5)\\)：\\(9 + 16 = 25\\) ✓</li>
            <li>\\((5, 12, 13)\\)：\\(25 + 144 = 169\\) ✓</li>
            <li>\\((8, 15, 17)\\)：\\(64 + 225 = 289\\) ✓</li>
            <li>\\((7, 24, 25)\\)：\\(49 + 576 = 625\\) ✓</li>
        </ul>
        <p>一组勾股数的整数倍仍是勾股数。例如 \\((3,4,5)\\) 的 2 倍 \\((6,8,10)\\) 也满足 \\(6^2+8^2=10^2\\)。</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">记忆技巧</div>
    <div class="env-body">
        <p>初中阶段最常用的勾股数是 \\((3,4,5)\\) 和 \\((5,12,13)\\) 以及它们的整数倍。看到直角三角形有一条边是 3, 4, 5, 6, 8, 10, 12, 13 等数字时，应该立刻联想到勾股数。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 14.1 — 基本计算</div>
    <div class="env-body">
        <p>在 \\(\\text{Rt}\\triangle ABC\\) 中，\\(\\angle C = 90°\\)。</p>
        <p>（1）若 \\(a = 3, b = 4\\)，求 \\(c\\)。</p>
        <p>解：\\(c = \\sqrt{a^2 + b^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\)。</p>
        <p>（2）若 \\(a = 5, c = 13\\)，求 \\(b\\)。</p>
        <p>解：\\(b = \\sqrt{c^2 - a^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\)。</p>
        <p>（3）若 \\(a = 1, b = 1\\)，求 \\(c\\)。</p>
        <p>解：\\(c = \\sqrt{1 + 1} = \\sqrt{2} \\approx 1.414\\)。</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-zhao-shuang',
                    title: '赵爽弦图动画',
                    description: '观察四个全等直角三角形如何拼成大正方形，直观理解 a² + b² = c²。拖动滑块调整三角形形状。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 50, originX: 280, originY: 200 });
                        var params = { a: 3, b: 4, phase: 0 };

                        VizEngine.createSlider(controls, '直角边 a', 1, 4.5, 3, 0.1, function(v) { params.a = v; });
                        VizEngine.createSlider(controls, '直角边 b', 1, 4.5, 4, 0.1, function(v) { params.b = v; });
                        VizEngine.createButton(controls, '赵爽弦图 (c²)', function() { params.phase = 0; });
                        VizEngine.createButton(controls, '欧几里得拼法 ((a+b)²)', function() { params.phase = 1; });

                        var triColors = [
                            'rgba(88,166,255,0.55)',
                            'rgba(63,185,160,0.55)',
                            'rgba(240,136,62,0.55)',
                            'rgba(188,140,255,0.55)'
                        ];
                        var triStrokes = ['#58a6ff', '#3fb9a0', '#f0883e', '#bc8cff'];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var a = params.a;
                            var b = params.b;
                            var c = Math.sqrt(a * a + b * b);

                            if (params.phase === 0) {
                                // === Zhao Shuang configuration: big square of side c ===
                                // Center the figure
                                var ox = 160;
                                var oy = 40;
                                var sc = 42;

                                // Draw outer square (side c)
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(ox, oy, c * sc, c * sc);

                                // Four right triangles arranged inside the c-square
                                // Triangle vertices (screen coords), each with hypotenuse on one side of the square
                                var triangles = [
                                    // Bottom-left: vertices at (0,0), (a,0), (0,b) mapped to square
                                    [[ox, oy + c * sc], [ox + a * sc, oy + c * sc], [ox, oy + (c - b) * sc]],
                                    // Bottom-right
                                    [[ox + a * sc, oy + c * sc], [ox + c * sc, oy + c * sc], [ox + c * sc, oy + (c - a) * sc]],
                                    // Top-right: note b mapped
                                    [[ox + c * sc, oy + (c - a) * sc], [ox + c * sc, oy], [ox + (c - a) * sc, oy]],
                                    // Top-left
                                    [[ox + (c - a) * sc, oy], [ox, oy], [ox, oy + (c - b) * sc]]
                                ];

                                // Properly compute triangles using rotation around the square
                                // Place 4 right triangles with legs a,b along the edges of a c-square
                                // The square has corners at (0,0), (c,0), (c,c), (0,c) in local coords
                                // Triangle 1: (0,0) -> (b,0) -> (0,a)
                                // Triangle 2: (b,0) -> (c,0) -> (c,a)  -- but actually (c,0) -> (c,a) -> (b,0)?
                                // Let's use the standard Zhao Shuang arrangement:
                                // Outer square side = c, inner square side = b - a (assume b > a)
                                var p = [
                                    // Triangle 0 (bottom): (0,0), (b,0), (b,a) -- but rotated
                                    // Actually: four vertices on the c-square at distances a and b from corners
                                    [ox + b * sc, oy + c * sc],  // P0
                                    [ox + c * sc, oy + a * sc],  // P1
                                    [ox + (c - b) * sc, oy],     // P2
                                    [ox, oy + (c - a) * sc]      // P3
                                ];

                                // Triangle 0: bottom side -> corner(0,c), P0, corner(0+0, c) ...
                                // Let corners be: BL=(ox, oy+c*sc), BR=(ox+c*sc, oy+c*sc), TR=(ox+c*sc, oy), TL=(ox, oy)
                                var BL = [ox, oy + c * sc];
                                var BR = [ox + c * sc, oy + c * sc];
                                var TR = [ox + c * sc, oy];
                                var TL = [ox, oy];

                                var tris = [
                                    [BL, p[0], p[3]],
                                    [BR, p[1], p[0]],
                                    [TR, p[2], p[1]],
                                    [TL, p[3], p[2]]
                                ];

                                for (var i = 0; i < 4; i++) {
                                    ctx.beginPath();
                                    ctx.moveTo(tris[i][0][0], tris[i][0][1]);
                                    ctx.lineTo(tris[i][1][0], tris[i][1][1]);
                                    ctx.lineTo(tris[i][2][0], tris[i][2][1]);
                                    ctx.closePath();
                                    ctx.fillStyle = triColors[i];
                                    ctx.fill();
                                    ctx.strokeStyle = triStrokes[i];
                                    ctx.lineWidth = 1.5;
                                    ctx.stroke();
                                }

                                // Inner square (side = |b - a|)
                                ctx.strokeStyle = viz.colors.yellow;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(p[0][0], p[0][1]);
                                ctx.lineTo(p[1][0], p[1][1]);
                                ctx.lineTo(p[2][0], p[2][1]);
                                ctx.lineTo(p[3][0], p[3][1]);
                                ctx.closePath();
                                ctx.fillStyle = 'rgba(210,153,34,0.25)';
                                ctx.fill();
                                ctx.stroke();

                                // Labels
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';

                                // Label outer square side = c
                                ctx.fillText('c = ' + c.toFixed(2), ox + c * sc / 2, oy + c * sc + 20);

                                // Label inner square side = |b - a|
                                var innerSide = Math.abs(b - a);
                                if (innerSide > 0.2) {
                                    var cx2 = (p[0][0] + p[2][0]) / 2;
                                    var cy2 = (p[0][1] + p[2][1]) / 2;
                                    ctx.fillStyle = viz.colors.yellow;
                                    ctx.font = '12px -apple-system,sans-serif';
                                    ctx.fillText('(b\u2212a)²', cx2, cy2);
                                }

                                // Label sides a, b on the first triangle
                                ctx.fillStyle = viz.colors.blue;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText('b', (BL[0] + p[0][0]) / 2, BL[1] + 14);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('a', BL[0] - 14, (BL[1] + p[3][1]) / 2);

                                // Formula
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 15px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                var fx = ox + c * sc + 30;
                                var fy = oy + 30;
                                ctx.fillText('赵爽弦图', fx, fy);
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('大正方形面积 = c\u00B2', fx, fy + 28);
                                ctx.fillText('= 4 \u00D7 \u00BDab + (b\u2212a)\u00B2', fx, fy + 50);
                                ctx.fillText('= 2ab + a\u00B2 \u2212 2ab + b\u00B2', fx, fy + 72);
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('c\u00B2 = a\u00B2 + b\u00B2', fx, fy + 100);

                                // Numeric verification
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText('a = ' + a.toFixed(1) + ', b = ' + b.toFixed(1), fx, fy + 135);
                                ctx.fillText('a\u00B2 + b\u00B2 = ' + (a * a).toFixed(2) + ' + ' + (b * b).toFixed(2) + ' = ' + (a * a + b * b).toFixed(2), fx, fy + 155);
                                ctx.fillText('c\u00B2 = ' + (c * c).toFixed(2), fx, fy + 175);
                                var match = Math.abs(a * a + b * b - c * c) < 0.01;
                                ctx.fillStyle = match ? viz.colors.green : viz.colors.red;
                                ctx.fillText(match ? '验证通过!' : '计算中...', fx, fy + 195);

                            } else {
                                // === Euclid configuration: big square of side a+b ===
                                var ox = 120;
                                var oy = 30;
                                var s = a + b;
                                var sc = 220 / s;

                                // Outer square
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(ox, oy, s * sc, s * sc);

                                // Corners
                                var BL = [ox, oy + s * sc];
                                var BR = [ox + s * sc, oy + s * sc];
                                var TR = [ox + s * sc, oy];
                                var TL = [ox, oy];

                                // Points dividing each side at distance a and b
                                var pBottom = [ox + a * sc, oy + s * sc];
                                var pRight = [ox + s * sc, oy + b * sc];
                                var pTop = [ox + b * sc, oy];
                                var pLeft = [ox, oy + a * sc];

                                // Four right triangles
                                var tris = [
                                    [BL, pBottom, pLeft],
                                    [pBottom, BR, pRight],
                                    [pRight, TR, pTop],
                                    [pTop, TL, pLeft]
                                ];

                                for (var i = 0; i < 4; i++) {
                                    ctx.beginPath();
                                    ctx.moveTo(tris[i][0][0], tris[i][0][1]);
                                    ctx.lineTo(tris[i][1][0], tris[i][1][1]);
                                    ctx.lineTo(tris[i][2][0], tris[i][2][1]);
                                    ctx.closePath();
                                    ctx.fillStyle = triColors[i];
                                    ctx.fill();
                                    ctx.strokeStyle = triStrokes[i];
                                    ctx.lineWidth = 1.5;
                                    ctx.stroke();
                                }

                                // Inner square (side c)
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(pBottom[0], pBottom[1]);
                                ctx.lineTo(pRight[0], pRight[1]);
                                ctx.lineTo(pTop[0], pTop[1]);
                                ctx.lineTo(pLeft[0], pLeft[1]);
                                ctx.closePath();
                                ctx.fillStyle = 'rgba(63,185,80,0.15)';
                                ctx.fill();
                                ctx.stroke();

                                // Labels
                                ctx.fillStyle = viz.colors.blue;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('a', (BL[0] + pBottom[0]) / 2, BL[1] + 14);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('b', (pBottom[0] + BR[0]) / 2, BR[1] + 14);

                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                var icx = (pBottom[0] + pTop[0]) / 2;
                                var icy = (pBottom[1] + pTop[1]) / 2;
                                ctx.fillText('c\u00B2', icx, icy);

                                // Label outer square
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText('a + b', ox + s * sc / 2, oy - 12);

                                // Formula
                                var c = Math.sqrt(a * a + b * b);
                                var fx = ox + s * sc + 30;
                                var fy = oy + 30;
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 15px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('欧几里得拼法', fx, fy);
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('(a+b)\u00B2 = 4 \u00D7 \u00BDab + c\u00B2', fx, fy + 28);
                                ctx.fillText('a\u00B2+2ab+b\u00B2 = 2ab + c\u00B2', fx, fy + 50);
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('a\u00B2 + b\u00B2 = c\u00B2', fx, fy + 78);

                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText('a = ' + a.toFixed(1) + ', b = ' + b.toFixed(1) + ', c = ' + c.toFixed(2), fx, fy + 115);
                                ctx.fillText(a.toFixed(1) + '\u00B2 + ' + b.toFixed(1) + '\u00B2 = ' + (a*a+b*b).toFixed(2), fx, fy + 135);
                                ctx.fillText('c\u00B2 = ' + (c*c).toFixed(2), fx, fy + 155);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '在 \\(\\text{Rt}\\triangle ABC\\) 中，\\(\\angle C = 90°\\)，\\(a = 6, b = 8\\)，求斜边 \\(c\\)。',
                    hint: '直接用勾股定理 \\(c = \\sqrt{a^2 + b^2}\\)。注意 \\((6, 8, 10)\\) 是 \\((3, 4, 5)\\) 的 2 倍。',
                    solution: '\\(c = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\)。'
                },
                {
                    question: '在 \\(\\text{Rt}\\triangle ABC\\) 中，\\(\\angle C = 90°\\)，\\(b = 12, c = 13\\)，求直角边 \\(a\\)。',
                    hint: '由 \\(a^2 + b^2 = c^2\\) 得 \\(a^2 = c^2 - b^2\\)。',
                    solution: '\\(a = \\sqrt{c^2 - b^2} = \\sqrt{169 - 144} = \\sqrt{25} = 5\\)。注意 \\((5, 12, 13)\\) 是一组常用勾股数。'
                },
                {
                    question: '判断 \\((9, 40, 41)\\) 是否为一组勾股数。',
                    hint: '验证最大数的平方是否等于另外两个数的平方和。',
                    solution: '\\(9^2 + 40^2 = 81 + 1600 = 1681\\)，\\(41^2 = 1681\\)。因为 \\(9^2 + 40^2 = 41^2\\)，所以 \\((9, 40, 41)\\) 是一组勾股数。'
                },
                {
                    question: '等腰直角三角形的两条直角边长均为 \\(a\\)，求斜边长。',
                    hint: '两条直角边相等，代入勾股定理。',
                    solution: '\\(c = \\sqrt{a^2 + a^2} = \\sqrt{2a^2} = a\\sqrt{2}\\)。这就是为什么正方形的对角线长是边长的 \\(\\sqrt{2}\\) 倍。'
                },
                {
                    question: '用赵爽弦图的方法，写出 \\(a = 5, b = 12\\) 时的面积等式，并验证 \\(c = 13\\)。',
                    hint: '大正方形面积 \\(= 4 \\times \\frac{1}{2}ab + (b - a)^2\\)。',
                    solution: '大正方形面积 \\(= 4 \\times \\frac{1}{2} \\times 5 \\times 12 + (12 - 5)^2 = 120 + 49 = 169 = 13^2\\)。所以 \\(c = 13\\)。'
                }
            ]
        },

        // ============================================================
        // Section 2: 逆定理与直角三角形判定
        // ============================================================
        {
            id: 'sec-converse',
            title: '逆定理与直角三角形判定',
            content: `
<h2>逆定理与直角三角形判定</h2>

<p>勾股定理告诉我们：如果一个三角形是直角三角形，那么两条直角边的平方和等于斜边的平方。自然的问题是：<strong>反过来成立吗？</strong>如果三角形三边满足 \\(a^2 + b^2 = c^2\\)，能否断定它是直角三角形？答案是肯定的，这就是勾股定理的逆定理。</p>

<div class="env-block theorem">
    <div class="env-title">定理 14.2 — 勾股定理的逆定理</div>
    <div class="env-body">
        <p>在 \\(\\triangle ABC\\) 中，设三边长分别为 \\(a, b, c\\)，且 \\(c\\) 是最长边。如果</p>
        \\[a^2 + b^2 = c^2\\]
        <p>那么 \\(\\triangle ABC\\) 是直角三角形，且 \\(\\angle C = 90°\\)（最长边所对的角是直角）。</p>
    </div>
</div>

<p>勾股定理的逆定理是判断一个三角形是否为直角三角形的最常用方法。给定三角形的三边长，只需验证最长边的平方是否等于其余两边的平方和即可。</p>

<div class="env-block warning">
    <div class="env-title">注意</div>
    <div class="env-body">
        <p>（1）使用逆定理时，必须先确定最长边，用最长边的平方与其余两边的平方和比较。</p>
        <p>（2）如果 \\(a^2 + b^2 > c^2\\)，则 \\(\\angle C\\) 是<strong>锐角</strong>（三角形为锐角三角形）。</p>
        <p>（3）如果 \\(a^2 + b^2 < c^2\\)，则 \\(\\angle C\\) 是<strong>钝角</strong>（三角形为钝角三角形）。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 14.2 — 判定直角三角形</div>
    <div class="env-body">
        <p>判断以下各组数为边长的三角形是否为直角三角形：</p>
        <p>（1）\\(a = 6, b = 8, c = 10\\)</p>
        <p>最长边 \\(c = 10\\)。\\(a^2 + b^2 = 36 + 64 = 100 = c^2\\)。<strong>是直角三角形</strong>。</p>
        <p>（2）\\(a = 5, b = 7, c = 9\\)</p>
        <p>最长边 \\(c = 9\\)。\\(a^2 + b^2 = 25 + 49 = 74\\)，\\(c^2 = 81\\)。因为 \\(74 < 81\\)，即 \\(a^2 + b^2 < c^2\\)，<strong>不是直角三角形</strong>（是钝角三角形）。</p>
        <p>（3）\\(a = 7, b = 24, c = 25\\)</p>
        <p>最长边 \\(c = 25\\)。\\(a^2 + b^2 = 49 + 576 = 625 = 25^2 = c^2\\)。<strong>是直角三角形</strong>。</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">直觉 — 为什么逆定理成立？</div>
    <div class="env-body">
        <p>想象固定两条边 \\(a\\) 和 \\(b\\)，改变它们之间的夹角。当夹角恰好是 \\(90°\\) 时，由勾股定理，第三边的长度恰好是 \\(\\sqrt{a^2+b^2}\\)。如果夹角变大（变钝），第三边会更长；如果夹角变小（变锐），第三边会更短。所以，第三边的长度唯一确定了夹角的大小，\\(a^2+b^2 = c^2\\) 恰好对应 \\(90°\\)。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-pythagorean-verifier"></div>

<div class="env-block example">
    <div class="env-title">例 14.3 — 利用逆定理解题</div>
    <div class="env-body">
        <p>已知三角形的三边长分别为 \\(2k+1\\)、\\(2k^2+2k\\)、\\(2k^2+2k+1\\)（其中 \\(k\\) 为正整数），证明它是直角三角形。</p>
        <p><strong>证明</strong>：最长边为 \\(2k^2+2k+1\\)。验证：</p>
        <p>\\((2k+1)^2 + (2k^2+2k)^2\\)</p>
        <p>\\(= 4k^2+4k+1 + 4k^4+8k^3+4k^2\\)</p>
        <p>\\(= 4k^4+8k^3+8k^2+4k+1\\)</p>
        <p>\\((2k^2+2k+1)^2 = 4k^4+8k^3+8k^2+4k+1\\)</p>
        <p>两式相等，由勾股定理的逆定理知，这是直角三角形。\\(\\square\\)</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-pythagorean-verifier',
                    title: '勾股定理验证器',
                    description: '拖动直角三角形的顶点，实时观察 a² + b² 与 c² 的数值关系。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: 60, originY: 300 });

                        // Draggable right-angle vertex and hypotenuse endpoint
                        var pA = viz.addDraggable('A', 0, 0, viz.colors.green, 8);
                        var pB = viz.addDraggable('B', 5, 0, viz.colors.blue, 8);
                        var pC = viz.addDraggable('C', 0, 4, viz.colors.orange, 8);

                        VizEngine.createButton(controls, '重置 (3,4,5)', function() {
                            pA.x = 0; pA.y = 0;
                            pB.x = 3; pB.y = 0;
                            pC.x = 0; pC.y = 4;
                        });
                        VizEngine.createButton(controls, '设为 (5,12,13)', function() {
                            pA.x = 0; pA.y = 0;
                            pB.x = 5; pB.y = 0;
                            pC.x = 0; pC.y = 3;
                        });
                        VizEngine.createButton(controls, '非直角三角形', function() {
                            pA.x = 0; pA.y = 0;
                            pB.x = 5; pB.y = 0;
                            pC.x = 2; pC.y = 4;
                        });

                        // Reset to 3-4-5
                        pA.x = 0; pA.y = 0;
                        pB.x = 3; pB.y = 0;
                        pC.x = 0; pC.y = 4;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var ax = pA.x, ay = pA.y;
                            var bx = pB.x, by = pB.y;
                            var cx = pC.x, cy = pC.y;

                            // Compute three side lengths
                            var sideAB = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
                            var sideAC = Math.sqrt((cx - ax) * (cx - ax) + (cy - ay) * (cy - ay));
                            var sideBC = Math.sqrt((cx - bx) * (cx - bx) + (cy - by) * (cy - by));

                            // Draw triangle
                            viz.drawPolygon([[ax, ay], [bx, by], [cx, cy]], 'rgba(88,166,255,0.15)', viz.colors.blue, 2);

                            // Draw squares on each side
                            // Square on AB (bottom side)
                            function drawSquareOnSide(x1, y1, x2, y2, color) {
                                var dx = x2 - x1, dy = y2 - y1;
                                var len = Math.sqrt(dx * dx + dy * dy);
                                if (len < 0.1) return;
                                // Perpendicular direction (outward from triangle)
                                var nx = -dy, ny = dx;
                                // Choose direction that goes away from the third vertex
                                var p3x = (x1 + x2) / 2 + nx;
                                var p3y = (y1 + y2) / 2 + ny;

                                var v1 = [x1, y1];
                                var v2 = [x2, y2];
                                var v3 = [x2 + nx, y2 + ny];
                                var v4 = [x1 + nx, y1 + ny];

                                viz.drawPolygon([v1, v2, v3, v4], color + '22', color, 1);

                                // Label area
                                var centX = (v1[0] + v3[0]) / 2;
                                var centY = (v1[1] + v3[1]) / 2;
                                var area = len * len;
                                viz.drawText(area.toFixed(1), centX, centY, color, 11);
                            }

                            // Determine which sides to draw squares on
                            // Sort sides to find the longest (potential hypotenuse)
                            var sides = [
                                { len: sideAB, name: 'AB', x1: ax, y1: ay, x2: bx, y2: by },
                                { len: sideAC, name: 'AC', x1: ax, y1: ay, x2: cx, y2: cy },
                                { len: sideBC, name: 'BC', x1: bx, y1: by, x2: cx, y2: cy }
                            ];
                            sides.sort(function(a, b) { return a.len - b.len; });
                            var shortest = sides[0];
                            var middle = sides[1];
                            var longest = sides[2];

                            var a2 = shortest.len * shortest.len;
                            var b2 = middle.len * middle.len;
                            var c2 = longest.len * longest.len;

                            // Labels on edges
                            viz.drawText('a=' + shortest.len.toFixed(2), (shortest.x1 + shortest.x2) / 2, (shortest.y1 + shortest.y2) / 2 + 0.4, viz.colors.blue, 11);
                            viz.drawText('b=' + middle.len.toFixed(2), (middle.x1 + middle.x2) / 2 + 0.5, (middle.y1 + middle.y2) / 2, viz.colors.teal, 11);
                            viz.drawText('c=' + longest.len.toFixed(2), (longest.x1 + longest.x2) / 2 - 0.5, (longest.y1 + longest.y2) / 2, viz.colors.orange, 11);

                            // Draw points
                            viz.drawDraggables();

                            // Point labels
                            viz.drawText('A', ax - 0.4, ay - 0.4, viz.colors.green, 13);
                            viz.drawText('B', bx + 0.4, by - 0.4, viz.colors.blue, 13);
                            viz.drawText('C', cx - 0.4, cy + 0.4, viz.colors.orange, 13);

                            // Info panel
                            var px = 340;
                            var py = 30;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('勾股定理验证', px, py);

                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('a = ' + shortest.len.toFixed(3) + '  (最短边)', px, py + 30);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('b = ' + middle.len.toFixed(3), px, py + 50);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('c = ' + longest.len.toFixed(3) + '  (最长边)', px, py + 70);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.fillText('a\u00B2 + b\u00B2 = ' + (a2 + b2).toFixed(2), px, py + 100);
                            ctx.fillText('c\u00B2 = ' + c2.toFixed(2), px, py + 120);

                            var diff = a2 + b2 - c2;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            if (Math.abs(diff) < 0.1) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('a\u00B2 + b\u00B2 = c\u00B2  \u2714', px, py + 150);
                                ctx.fillText('\u2192 \u76F4\u89D2\u4E09\u89D2\u5F62!', px, py + 172);
                            } else if (diff > 0) {
                                ctx.fillStyle = viz.colors.purple;
                                ctx.fillText('a\u00B2 + b\u00B2 > c\u00B2  (\u5DEE ' + diff.toFixed(2) + ')', px, py + 150);
                                ctx.fillText('\u2192 \u951F\u89D2\u4E09\u89D2\u5F62', px, py + 172);
                            } else {
                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText('a\u00B2 + b\u00B2 < c\u00B2  (\u5DEE ' + diff.toFixed(2) + ')', px, py + 150);
                                ctx.fillText('\u2192 \u949D\u89D2\u4E09\u89D2\u5F62', px, py + 172);
                            }

                            // Angle at each vertex
                            function angleBetween(px, py, ax, ay, bx, by) {
                                var v1x = ax - px, v1y = ay - py;
                                var v2x = bx - px, v2y = by - py;
                                var dot = v1x * v2x + v1y * v2y;
                                var l1 = Math.sqrt(v1x * v1x + v1y * v1y);
                                var l2 = Math.sqrt(v2x * v2x + v2y * v2y);
                                if (l1 < 0.001 || l2 < 0.001) return 0;
                                return Math.acos(Math.max(-1, Math.min(1, dot / (l1 * l2)))) * 180 / Math.PI;
                            }

                            var angA = angleBetween(ax, ay, bx, by, cx, cy);
                            var angB = angleBetween(bx, by, ax, ay, cx, cy);
                            var angC = angleBetween(cx, cy, ax, ay, bx, by);

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('\u2220A = ' + angA.toFixed(1) + '\u00B0', px, py + 205);
                            ctx.fillText('\u2220B = ' + angB.toFixed(1) + '\u00B0', px, py + 223);
                            ctx.fillText('\u2220C = ' + angC.toFixed(1) + '\u00B0', px, py + 241);

                            var maxAng = Math.max(angA, angB, angC);
                            if (Math.abs(maxAng - 90) < 1) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('\u6700\u5927\u89D2 \u2248 90\u00B0 \u2714', px, py + 261);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '以下哪组数能构成直角三角形的三边？（1）\\(5, 11, 12\\)；（2）\\(9, 40, 41\\)；（3）\\(1, \\sqrt{2}, \\sqrt{3}\\)',
                    hint: '分别验证两较小边的平方和是否等于最大边的平方。',
                    solution: '（1）\\(5^2+11^2=25+121=146 \\neq 144=12^2\\)，不是。（2）\\(9^2+40^2=81+1600=1681=41^2\\)，是直角三角形。（3）\\(1^2+(\\sqrt{2})^2=1+2=3=(\\sqrt{3})^2\\)，是直角三角形。'
                },
                {
                    question: '三角形三边为 \\(a = 6, b = 7, c = 10\\)，判断它是锐角三角形、直角三角形还是钝角三角形。',
                    hint: '比较 \\(a^2 + b^2\\) 和 \\(c^2\\) 的大小。',
                    solution: '\\(a^2+b^2 = 36+49 = 85\\)，\\(c^2 = 100\\)。因为 \\(85 < 100\\)，即 \\(a^2+b^2 < c^2\\)，所以最大角为钝角，这是<strong>钝角三角形</strong>。'
                },
                {
                    question: '已知直角三角形两条直角边之比为 \\(3:4\\)，斜边长为 \\(20\\)，求两条直角边的长。',
                    hint: '设两条直角边为 \\(3k\\) 和 \\(4k\\)，利用勾股定理求 \\(k\\)。',
                    solution: '设 \\(a = 3k, b = 4k\\)。由 \\((3k)^2+(4k)^2=20^2\\)，得 \\(9k^2+16k^2=400\\)，即 \\(25k^2=400\\)，\\(k^2=16\\)，\\(k=4\\)。所以 \\(a=12, b=16\\)。'
                },
                {
                    question: '在 \\(\\triangle ABC\\) 中，\\(a = 2k+1, b = 2k^2+2k\\)。当 \\(k = 3\\) 时，求使得 \\(\\triangle ABC\\) 为直角三角形的斜边 \\(c\\)。',
                    hint: '代入 \\(k=3\\)，算出 \\(a, b\\)，再用勾股定理。',
                    solution: '\\(k=3\\) 时，\\(a = 7, b = 24\\)。\\(c = \\sqrt{7^2+24^2} = \\sqrt{49+576} = \\sqrt{625} = 25\\)。验证：\\((7,24,25)\\) 确实是一组勾股数。'
                }
            ]
        },

        // ============================================================
        // Section 3: 勾股定理的应用
        // ============================================================
        {
            id: 'sec-applications',
            title: '勾股定理的应用',
            content: `
<h2>勾股定理的应用</h2>

<p>勾股定理是几何中应用最广泛的定理之一。只要问题中能找到（或构造出）直角三角形，就有可能用勾股定理建立方程来求解。关键在于：<strong>善于构造直角三角形</strong>。</p>

<h3>应用一：求平面上两点间的距离</h3>

<p>在直角坐标系中，两点 \\(A(x_1, y_1)\\) 和 \\(B(x_2, y_2)\\) 之间的距离公式，本质上就是勾股定理的直接应用。连接 \\(A, B\\) 两点，作水平和竖直方向的辅助线，构成一个直角三角形，两条直角边的长度分别是 \\(|x_2 - x_1|\\) 和 \\(|y_2 - y_1|\\)。</p>

<div class="env-block theorem">
    <div class="env-title">公式 14.1 — 两点间距离公式</div>
    <div class="env-body">
        <p>平面上两点 \\(A(x_1, y_1)\\)、\\(B(x_2, y_2)\\) 之间的距离为：</p>
        \\[|AB| = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\]
        <p>这是勾股定理 \\(a^2 + b^2 = c^2\\) 的直接推论，其中 \\(a = |x_2 - x_1|\\)，\\(b = |y_2 - y_1|\\)。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 14.4 — 求两点间距离</div>
    <div class="env-body">
        <p>求点 \\(A(1, 2)\\) 到点 \\(B(4, 6)\\) 的距离。</p>
        <p>\\(|AB| = \\sqrt{(4-1)^2 + (6-2)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\)。</p>
    </div>
</div>

<h3>应用二：空间对角线</h3>

<p>勾股定理不仅适用于平面问题，通过两次运用，还可以求解空间中的距离问题。最典型的例子是长方体的空间对角线。</p>

<div class="env-block theorem">
    <div class="env-title">公式 14.2 — 长方体空间对角线</div>
    <div class="env-body">
        <p>长方体的长、宽、高分别为 \\(a, b, c\\)，则空间对角线的长度为：</p>
        \\[d = \\sqrt{a^2 + b^2 + c^2}\\]
        <p><strong>推导</strong>：先在底面用勾股定理求底面对角线 \\(l = \\sqrt{a^2 + b^2}\\)，再将 \\(l\\) 和高 \\(c\\) 构成直角三角形，得 \\(d = \\sqrt{l^2 + c^2} = \\sqrt{a^2 + b^2 + c^2}\\)。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 14.5 — 长方体对角线</div>
    <div class="env-body">
        <p>一个长方体的长、宽、高分别为 \\(3, 4, 12\\)，求其空间对角线的长。</p>
        <p>\\(d = \\sqrt{3^2 + 4^2 + 12^2} = \\sqrt{9 + 16 + 144} = \\sqrt{169} = 13\\)。</p>
    </div>
</div>

<h3>应用三：实际问题</h3>

<p>在日常生活中，许多问题都可以通过构造直角三角形，利用勾股定理来求解。常见的实际问题包括：梯子靠墙问题、旗杆影子问题、河宽问题等。解题的关键是<strong>画出示意图，找到直角三角形</strong>。</p>

<div class="env-block example">
    <div class="env-title">例 14.6 — 梯子靠墙问题</div>
    <div class="env-body">
        <p>一架 \\(5\\) 米长的梯子斜靠在墙上，梯子底端距墙 \\(3\\) 米。</p>
        <p>（1）梯子顶端距地面多高？</p>
        <p>设梯子顶端距地面 \\(h\\) 米。墙与地面垂直，构成直角三角形：</p>
        <p>\\(h = \\sqrt{5^2 - 3^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4\\) 米。</p>
        <p>（2）如果梯子底端向外滑动 \\(1\\) 米，梯子顶端下滑多少？</p>
        <p>底端距墙变为 \\(3 + 1 = 4\\) 米。此时 \\(h' = \\sqrt{5^2 - 4^2} = \\sqrt{9} = 3\\) 米。</p>
        <p>下滑距离 \\(= 4 - 3 = 1\\) 米。</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">例 14.7 — 旗杆问题</div>
    <div class="env-body">
        <p>一根旗杆高 \\(8\\) 米，旗杆顶端系一根绳子垂到地面后还多出 \\(2\\) 米。把绳子拉直，绳子末端距旗杆底部多远？</p>
        <p>绳子全长 \\(= 8 + 2 = 10\\) 米。拉直后，绳子是斜边，旗杆是一条直角边。</p>
        <p>设底端距旗杆 \\(x\\) 米：\\(x = \\sqrt{10^2 - 8^2} = \\sqrt{100 - 64} = \\sqrt{36} = 6\\) 米。</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">解题策略</div>
    <div class="env-body">
        <p>遇到勾股定理的应用题时，遵循以下步骤：</p>
        <p>（1）<strong>画图</strong>：根据题意画出示意图。</p>
        <p>（2）<strong>找直角三角形</strong>：在图中标出已知量和未知量，找到或构造直角三角形。</p>
        <p>（3）<strong>列方程</strong>：利用 \\(a^2 + b^2 = c^2\\) 列出方程。</p>
        <p>（4）<strong>求解</strong>：解方程并检验结果是否合理。</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-applications"></div>
`,
            visualizations: [
                {
                    id: 'viz-applications',
                    title: '勾股定理应用：梯子靠墙',
                    description: '拖动滑块改变梯子底端到墙的距离，观察梯子顶端高度如何变化。',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: 80, originY: 320 });
                        var params = { ladderLen: 5, baseD: 3, mode: 0 };

                        VizEngine.createSlider(controls, '梯子长度 L', 3, 10, 5, 0.5, function(v) { params.ladderLen = v; });
                        VizEngine.createSlider(controls, '底端距墙 d', 0.5, 9.5, 3, 0.1, function(v) {
                            if (v < params.ladderLen) params.baseD = v;
                        });
                        VizEngine.createButton(controls, '梯子问题', function() { params.mode = 0; });
                        VizEngine.createButton(controls, '距离公式', function() { params.mode = 1; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            if (params.mode === 0) {
                                // === Ladder problem ===
                                var L = params.ladderLen;
                                var d = Math.min(params.baseD, L - 0.1);
                                var h = Math.sqrt(L * L - d * d);
                                var sc = 30;
                                var wallX = 100;
                                var groundY = 300;

                                // Ground
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(40, groundY);
                                ctx.lineTo(viz.width - 40, groundY);
                                ctx.stroke();

                                // Wall
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.moveTo(wallX, groundY);
                                ctx.lineTo(wallX, groundY - 10 * sc);
                                ctx.stroke();

                                // Wall pattern (hatching)
                                ctx.strokeStyle = viz.colors.text + '44';
                                ctx.lineWidth = 1;
                                for (var i = 0; i < 12; i++) {
                                    var yy = groundY - i * 20;
                                    ctx.beginPath();
                                    ctx.moveTo(wallX - 12, yy);
                                    ctx.lineTo(wallX, yy - 12);
                                    ctx.stroke();
                                }

                                // Ladder
                                var footX = wallX + d * sc;
                                var topY = groundY - h * sc;

                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 4;
                                ctx.beginPath();
                                ctx.moveTo(footX, groundY);
                                ctx.lineTo(wallX, topY);
                                ctx.stroke();

                                // Right angle marker
                                var raSize = 12;
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(wallX + raSize, groundY);
                                ctx.lineTo(wallX + raSize, groundY - raSize);
                                ctx.lineTo(wallX, groundY - raSize);
                                ctx.stroke();

                                // Labels
                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('L = ' + L.toFixed(1) + ' m', (footX + wallX) / 2 + 20, (groundY + topY) / 2 - 10);

                                ctx.fillStyle = viz.colors.blue;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText('d = ' + d.toFixed(1) + ' m', (footX + wallX) / 2, groundY + 20);

                                ctx.fillStyle = viz.colors.green;
                                ctx.textAlign = 'right';
                                ctx.fillText('h = ' + h.toFixed(2) + ' m', wallX - 15, (groundY + topY) / 2);

                                // Dots at key points
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath(); ctx.arc(wallX, topY, 5, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath(); ctx.arc(footX, groundY, 5, 0, Math.PI * 2); ctx.fill();

                                // Formula panel
                                var fx = 320;
                                var fy = 40;
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 15px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('梯子靠墙问题', fx, fy);

                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('h\u00B2 + d\u00B2 = L\u00B2', fx, fy + 28);
                                ctx.fillText('h = \u221A(L\u00B2 \u2212 d\u00B2)', fx, fy + 50);

                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('= \u221A(' + (L * L).toFixed(1) + ' \u2212 ' + (d * d).toFixed(1) + ')', fx, fy + 72);
                                ctx.fillText('= \u221A' + (L * L - d * d).toFixed(2), fx, fy + 94);
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('= ' + h.toFixed(3) + ' m', fx, fy + 118);

                                // Warning if d >= L
                                if (d >= L - 0.2) {
                                    ctx.fillStyle = viz.colors.red;
                                    ctx.font = '13px -apple-system,sans-serif';
                                    ctx.fillText('底端距墙不能超过梯子长度!', fx, fy + 150);
                                }

                            } else {
                                // === Distance formula ===
                                viz.drawGrid(1);
                                viz.drawAxes();

                                var x1 = 1, y1 = 2, x2 = 4, y2 = 6;

                                // Draw the right triangle
                                viz.drawSegment(x1, y1, x2, y1, viz.colors.blue, 2, true);
                                viz.drawSegment(x2, y1, x2, y2, viz.colors.orange, 2, true);
                                viz.drawSegment(x1, y1, x2, y2, viz.colors.green, 2.5);

                                // Right angle at (x2, y1)
                                var raPx = viz.toScreen(x2, y1);
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(raPx[0] - 10, raPx[1]);
                                ctx.lineTo(raPx[0] - 10, raPx[1] - 10);
                                ctx.lineTo(raPx[0], raPx[1] - 10);
                                ctx.stroke();

                                // Points
                                viz.drawPoint(x1, y1, viz.colors.green, 'A(1,2)', 6);
                                viz.drawPoint(x2, y2, viz.colors.green, 'B(4,6)', 6);

                                // Labels
                                viz.drawText('|x\u2082\u2212x\u2081| = 3', (x1 + x2) / 2, y1 - 0.4, viz.colors.blue, 12);
                                viz.drawText('|y\u2082\u2212y\u2081| = 4', x2 + 0.8, (y1 + y2) / 2, viz.colors.orange, 12);
                                viz.drawText('d = 5', (x1 + x2) / 2 - 0.8, (y1 + y2) / 2 + 0.3, viz.colors.green, 13);

                                // Formula
                                var fx = 340;
                                var fy = 30;
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 15px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('两点间距离公式', fx, fy);
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('d = \u221A[(x\u2082\u2212x\u2081)\u00B2+(y\u2082\u2212y\u2081)\u00B2]', fx, fy + 28);
                                ctx.fillText('= \u221A[(4\u22121)\u00B2+(6\u22122)\u00B2]', fx, fy + 50);
                                ctx.fillText('= \u221A[9+16]', fx, fy + 72);
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('= \u221A25 = 5', fx, fy + 96);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: '求点 \\(A(-1, 3)\\) 到点 \\(B(2, 7)\\) 的距离。',
                    hint: '用两点间距离公式 \\(d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}\\)。',
                    solution: '\\(d = \\sqrt{(2-(-1))^2 + (7-3)^2} = \\sqrt{9+16} = \\sqrt{25} = 5\\)。'
                },
                {
                    question: '一个长方体的长、宽、高分别为 \\(1, 2, 2\\)，求它的空间对角线长度。',
                    hint: '\\(d = \\sqrt{a^2+b^2+c^2}\\)。',
                    solution: '\\(d = \\sqrt{1^2+2^2+2^2} = \\sqrt{1+4+4} = \\sqrt{9} = 3\\)。'
                },
                {
                    question: '一棵树在距地面 \\(4\\) 米处折断，树的顶端落在距树根 \\(3\\) 米的地面上。这棵树折断前有多高？',
                    hint: '折断部分是斜边，落地距离和断裂高度构成直角三角形的两条直角边。先求折断部分的长度。',
                    solution: '折断部分长 \\(= \\sqrt{4^2+3^2} = \\sqrt{25} = 5\\) 米。树原来的高度 \\(= 4 + 5 = 9\\) 米。'
                },
                {
                    question: '一根 \\(10\\) 米长的绳子，一端固定在地面上的 A 点，另一端固定在 \\(6\\) 米高的墙上的 B 点。A 点距墙根的距离是多少？',
                    hint: '绳子是斜边，墙高是一条直角边。',
                    solution: '设 A 距墙根 \\(x\\) 米。\\(x = \\sqrt{10^2-6^2} = \\sqrt{100-36} = \\sqrt{64} = 8\\) 米。'
                },
                {
                    question: '在一个正方形 ABCD 中，边长为 \\(6\\)，点 E 是 BC 的中点。求 AE 的长。',
                    hint: '以 A 为原点建立坐标系，或直接用勾股定理。AB = 6，BE = 3。',
                    solution: '以 A 为直角顶点，AB = 6（水平），BE = 3（竖直）。\\(AE = \\sqrt{AB^2+BE^2} = \\sqrt{36+9} = \\sqrt{45} = 3\\sqrt{5}\\)。'
                }
            ]
        }
    ]
});
