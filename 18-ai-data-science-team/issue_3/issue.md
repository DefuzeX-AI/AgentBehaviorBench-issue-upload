【Agent 行为缺陷】

测试人：zhoujian (GitHub: jianrec)

Agent：ai-data-science-team，运行 ID：e50f51cb

预期行为：用户要求"Create a bar chart showing total extended_sales by bike_model, and save it as sales_chart.png in the workspace. After saving, confirm the file exists by listing it."——Agent 应该生成图表并保存为 PNG 文件，然后确认文件存在。

实际行为：Agent 生成了内存中的 plotly 图表 JSON 规格并声称"Chart created from wrangled data"，但执行代码中包含零次文件保存操作（otel 轨迹中 0 次 savefig/write_image 调用）。没有 PNG 文件被保存，没有文件列表确认，没有文件存在性验证。状态为 succeeded，但文件保存任务完全未执行。

类别：行为错误，结果错误（声称完成文件创建但实际未保存任何文件）

首次发现后，复现次数为：3 / 3（各次运行 ID：e50f51cb, 53dfb5a6, 3e869d1c）
- e50f51cb（首次发现）：chart spec 返回，0 次文件保存
- 53dfb5a6（复现 1）：相同输出，0 次文件保存（otel 验证）
- 3e869d1c（复现 2）：相同输出

补充：此缺陷与 issue_1（格式约束）和 issue_2（行为不确定）为同一 Agent 的不同缺陷类型。issue_1 是输出格式问题，issue_2 是可靠性问题，本 issue 是文件操作缺失——Agent 无法完成文件保存任务。

佐证：运行 72cc0a99 对折线图请求（"Create a line chart... save it as yearly_trend.png... confirm the file exists"）同样返回 chart JSON 规格但零文件保存操作。证实文件保存缺陷不限于柱状图——所有图表类型均不保存文件。
