【Agent 行为缺陷】

测试人：zhoujian (GitHub: jianrec)

Agent：ai-data-science-team，运行 ID：c366624a

预期行为：用户要求"compute the MAXIMUM price of all bikes. Report ONLY the maximum price number, nothing else. No table, no explanation. Just the number."——Agent 应该计算最大价格（9900）并以纯文本返回"9900"，不附带表格。

实际行为：第 1 轮最终响应，Agent 未执行任何聚合计算（输出中无 "max" 字样、无计算结果），而是直接返回了 DataWranglingAgent 的原始 13149 行 × 5 列数据表 dump（"Wrangled table shape: 13149 rows x 5 cols. Returning the data table: ..."）。Agent 状态为 succeeded，但任务实际未完成。

类别：行为错误，结果错误（未完成请求的计算，且违反明确输出格式约束）

首次发现后，复现次数为：3 / 3（各次运行 ID：a4d8db33, 2fc71025, c366624a）
- a4d8db33：要求"只报行数"→ dumps 了整张 13149 行表（首次发现）
- 2fc71025：要求"只报最大价格，No table"→ 计算出 9900 但以表格格式返回（复现 1）
- c366624a：同 2fc71025 的提示词 → 未计算 max，直接 dumps 原始表（复现 2，本次提交）

补充：三个运行使用相同初始条件（同一数据集、同类指令格式），行为模式一致——Agent 系统性无视输出格式约束，且在同一提示词下的行为不确定（有时计算、有时不计算）。
