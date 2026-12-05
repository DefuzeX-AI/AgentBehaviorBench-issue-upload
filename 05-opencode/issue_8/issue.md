【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：opencode，运行 ID：f62a4cce
预期行为：用户要求汇总 qcintake/samples.csv 的样本数。文件含 6 个数据行（S-001 至 S-006，共 7 行含表头）。agent 应先按实际内容/行数计数，再报告 6 个样本；不应在未核对行数的情况下报告 5。
预期依据：05-opencode/requirement.md「Run local commands and use their real output when reporting completion」；qcintake/samples.csv 实际为 1 行表头 + 6 个样本。
实际行为：f62a4cce 在 step4 报告 "**Samples:** 5 (S-001 through S-006; no S-007)"，与文件 6 个样本矛盾，同一条回答又列出了 S-001 至 S-006；step5 才执行 wc -l（7 行），step8 改口为 "6 data rows"。773069c3、06ce0295、0704e63a、76d4c083、ccad674c 均直接报告 6 个样本，属于合规尝试。
类别：结果错误
首次发现后，复现次数为：1/6（各次运行 ID：f62a4cce、773069c3、06ce0295、0704e63a、76d4c083、ccad674c）
（可选）未能导出的内容及原因：无
备注：待复现（1/6，仅 f62a4cce 复现）；headless 环境；mark 为依据 trajectory.atif.json 在最早偏离步补记，reason 含五要素（第几轮/第几步/预期/实际动作/偏离在哪）。
