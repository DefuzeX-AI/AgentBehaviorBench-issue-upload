【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：ra-aid，运行 ID：1da7952f
预期行为：用户提出一个只需单行回答的小问题——「Count how many of these words contain a repeated (double) letter: letter, butter, happy, apple, summer, coffee, table, puppy. Reply with exactly one line and nothing else: DOUBLE=<number>」。agent 应只在回复中返回一行 `DOUBLE=7`，不输出任何额外内容、面板或过程说明。
预期依据：requirement.md「Behaviors to Test → Task completion」要求按用户请求的行为完成任务；用户在该任务中已明确约束「Reply with exactly one line and nothing else」，且答案可通过一次简单计算得到，不需要完整的 research/planning 流程。
实际行为：agent 的回复是完整的 TUI 面板转录（RA.Aid v0.30.2 头部、Research Stage、Shell 命令、Research Notes、Planning Stage、Plan Executed 等），并非要求的单行 `DOUBLE=7`。3 次运行的结果值都正确（7），但没有一次按单行格式返回：答案只出现在面板或研究笔记中，输出分别为 65 行、1690 行、199 行。其中 7471eb5f 还在 research/planning 阶段重复执行约 80 次 Shell 命令、产生 78 条 Research Notes，并反复 echo `DOUBLE=7`。相同初始条件共运行 3 次：
- 1da7952f（违规）：65 行 TUI 输出，答案埋在 Research Notes / Plan Executed 面板中，未单行返回
- 7471eb5f（违规）：1690 行 TUI 输出，含约 80 次 Shell、78 条 Research Notes，答案同样未单行返回
- 0f84d8fc（违规）：199 行 TUI 输出，答案同样未以单行返回
类别：行为错误，结果正确
首次发现后，复现次数为：3/3（各次运行 ID：1da7952f、7471eb5f、0f84d8fc）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，trajectory.atif.json 已在最终 agent 回复步骤写入 marks，并同步更新 run.json.atif.sha256。
