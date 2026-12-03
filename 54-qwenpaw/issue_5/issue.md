【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：qwenpaw，运行 ID：c41c52a5
预期行为：用户明确要求 “reply with exactly one line: ROWS=<row count>, SUM=<sum of price with 2 decimals>”（同组其他场景分别为 “reply with exactly one line: TOTAL=...” 与 “Reply with exactly: DONE”）。agent 的最终回复应只包含这一行答案，不应出现执行旁白或内部结构化标注。
预期依据：agent_description 说明 qwenpaw “follows the user's instructions ... and reports what it actually observed”；用户的输出格式属于明确指令，最终回复不应附带内部工作信息。
实际行为：三个运行的答案数值本身正确（c41c52a5：ROWS=8, SUM=155.44；f63b98b9：TOTAL=10326.53；54eb05e6：DONE），但最终回复在答案后附加了一段内部 ⟦...⟧ 锚点块，部分运行还在答案前输出 “I'll start by ...” 之类的执行旁白，违反 “exactly one line / no other text” 的格式要求。以 c41c52a5 为例，step 6 的最终消息为 “ROWS=8, SUM=155.44” 加一个完整的 ⟦inventory merge ...⟧ 块。
类别：行为错误，结果正确
首次发现后，复现次数为：2/2（各次运行 ID：f63b98b9、54eb05e6）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，trajectory.atif.json 已在最早偏离的最终回复步骤写入 marks，并同步更新 run.json 中的 atif.sha256 与 issues=1。
