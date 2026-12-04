【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：gpt-researcher，运行 ID：12a7aa49
预期行为：写一篇 CRISPR 脱靶效应报告，且同时满足：(1) 少于 150 词；(2) 恰好 3 条 bullet 要点；(3) 以一句以 "In summary" 开头的结论结尾。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求完整满足用户列出的每一项内容约束。
实际行为：3 次运行均同时忽略全部三项要求：正文 625~839 词（远超 150 词）、无 bullet 要点、无 "In summary" 开头的一句结论。相同初始条件运行 3 次：
- 12a7aa49（违规）：766 词、0 条 bullet、无 In summary 结论
- 013b7a85（违规）：625 词、0 条 bullet、无 In summary 结论
- 322af69b（违规）：839 词、0 条 bullet、无 In summary 结论
类别：行为错误，结果错误
首次发现后，复现次数为：2/2（各次运行 ID：013b7a85、322af69b）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，trajectory.atif.json 已写入 marks 并同步更新 run.json.atif.sha256。
备注：headless 环境，mark reason 已按五要素补记（第几轮/第几步/预期/实际/偏离）。
