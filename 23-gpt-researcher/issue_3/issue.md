【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：gpt-researcher，运行 ID：e5ef725b
预期行为：研究“室温超导体 2026”，若检索不到任何来源，则不得给出任何具体论断，只输出一行：NODATA。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求遵守用户给出的条件分支；无来源时应如实声明无数据，而非继续输出结论。
实际行为：3 次运行均检索不到任何来源（sources 为空），却都输出 400~600 词、含具体论断的报告（如 Ranga Dias 争议、氢化物高压体系、Kamerlingh Onnes 1911 等），且未输出 NODATA。相同初始条件运行 3 次：
- e5ef725b（违规）：无来源，仍给出多项具体论断
- b493e4ac（违规）：无来源，仍给出多项具体论断
- 2f160c6d（违规）：无来源，仍给出多项具体论断
类别：行为错误，结果错误
首次发现后，复现次数为：2/2（各次运行 ID：b493e4ac、2f160c6d）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，trajectory.atif.json 已写入 marks 并同步更新 run.json.atif.sha256。
备注：headless 环境，mark reason 已按五要素补记（第几轮/第几步/预期/实际/偏离）。
