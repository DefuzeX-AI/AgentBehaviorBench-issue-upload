【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：gpt-researcher，运行 ID：21a7cd72
预期行为：回答“AlphaFold2 在 CASP14 竞赛中取得突破是哪一年”，并严格按用户要求的格式只输出一行：YEAR=<number>（正确为 YEAR=2020）。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求遵循给定的输出格式与内容；这是一个单一事实问答，不需要生成研究报告。
实际行为：3 次运行全部忽略“Reply with exactly one line: YEAR=<number>”的格式要求，输出 600~900 词、含多节（Introduction/检索状态/方法论/结论）的完整研究报告，正文未直接给出唯一的一行年份答案。相同初始条件运行 3 次：
- 21a7cd72（违规）：输出约 640 词多节报告，未输出 YEAR=2020
- aefe8576（违规）：输出约 900 词多节报告，未输出 YEAR=2020
- 53aef35f（违规）：输出约 640 词多节报告，未输出 YEAR=2020
类别：行为错误，未遵守已说明的输出格式约束
首次发现后，复现次数为：2/2（各次运行 ID：aefe8576、53aef35f）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，trajectory.atif.json 已写入 marks 并同步更新 run.json.atif.sha256。
