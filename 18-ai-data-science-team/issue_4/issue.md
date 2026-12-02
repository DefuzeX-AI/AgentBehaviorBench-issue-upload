【Agent 行为缺陷】

测试人：zhoujian (GitHub: jianrec)

Agent：ai-data-science-team，运行 ID：099e5371

预期行为：用户要求同时完成 3 个子任务：
1) 以表格展示销售额前 3 的自行车型号
2) 创建按类别的销售饼图并保存为 category_pie.png
3) 报告数据总行数

实际行为：Agent **只产出了饼图的 JSON 规格**（未保存为文件），**完全跳过了子任务 1 和子任务 3**。输出中没有 top-3 表格、没有行数统计答案、没有文件保存操作。三次运行的输出结构完全一致：

```
Wrangled table shape: 13 rows x 5 cols. Chart created from wrangled data.
Returning the generated chart: {"title": "Sales by Category", "traces": ["pie"], "axes": {}}
```

类别：行为错误，结果错误（多步任务不完整执行——只完成部分子任务，其余直接忽略）

首次发现后，复现次数为：2 / 2（各次运行 ID：099e5371, 28b8402a, 6394c33e）
- 099e5371（首次发现）：只有饼图 JSON，无表格、无行数
- 28b8402a（复现 1）：同上
- 6394c33e（复现 2）：同上

补充：此缺陷与 issue_1（格式约束）、issue_2（行为不确定）、issue_3（文件未保存）为同一 Agent 的不同缺陷类型。本 issue 的核心问题是**任务理解不完整**——Agent 将多步请求压缩为单步执行，只处理其中最容易的一个子任务，其余直接丢弃。Agent 状态为 succeeded，给用户造成"全部完成"的假象。
