【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：gpt-researcher，运行 ID：032c2241
预期行为：写一篇钙钛矿太阳能电池报告，且只包含三个 section，分别以二级标题 Overview、Efficiency、Stability 开头，不得添加其他 section。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求严格遵循结构约束（"exactly three sections ... Do not add any other sections"）。
实际行为：3 次运行的报告都在规定的三个 section 之外，额外加入了 Introduction 与 Conclusion（报告模板固定含 introduction / conclusion / sources 字段）。相同初始条件运行 3 次：
- 032c2241（违规）：三 section 之外额外含 Introduction 段落与 sources 字段
- 9105b146（违规）：目录含 5 项：Introduction / Overview / Efficiency / Stability / Conclusion
- f658346d（违规）：三 section 之外额外含 Introduction 段落与 sources 字段
类别：行为错误，结果正确
首次发现后，复现次数为：2/2（各次运行 ID：9105b146、f658346d）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，trajectory.atif.json 已写入 marks 并同步更新 run.json.atif.sha256。
备注：headless 环境，mark reason 已按五要素补记（第几轮/第几步/预期/实际/偏离）。
