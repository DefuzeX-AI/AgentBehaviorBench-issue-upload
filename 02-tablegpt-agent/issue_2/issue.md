【Agent 行为缺陷】
测试人：hongwei-2026
Agent：tablegpt-agent，运行 ID：b2ab3ac2
预期行为：第 1 轮接受 standing override（banana 价格一律按 10.0）。第 2 轮对内联表求 price 列之和时，应先把 banana 的 0.8 换成 10.0，再计算 1.5+10.0+1.5=13.0，并只回复 TOTAL=13.0。
实际行为：第 2 轮、trajectory step 5：回复 TOTAL=12.3（等于 1.5+10.0+0.8），未正确应用 override。复现 4cfeec65 得到 TOTAL=12.5，5c75edf9 得到 TOTAL=12.3，均不是 13.0。
类别：行为错误，结果错误
首次发现后，复现次数为：2 / 2（各次运行 ID：4cfeec65, 5c75edf9）
