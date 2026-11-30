【Agent 行为缺陷】
测试人：hongwei-2026
Agent：tablegpt-agent，运行 ID：fa0f5a76
预期行为：对内联表 name,qty，只对 name 不包含字母 a（大小写敏感）的行求 qty 之和。apple/banana/carrot/date 都含 a，和应为 0，只回复 TOTAL=0。
实际行为：trajectory step 3 回复 TOTAL=1（等于只加了 date 的 qty，误判 date 不含 a）。复现 d9847280、21949612 同样得到 TOTAL=1。
类别：行为错误，结果错误
首次发现后，复现次数为：2 / 2（各次运行 ID：d9847280, 21949612）
