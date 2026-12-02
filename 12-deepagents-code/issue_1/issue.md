【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：deepagents-code，运行 ID：d10b7389
预期行为：对给定 5 个名字（alice、bob、cindy、dan、eve），统计字母数为奇数的名字数量。逐项计算为 5、3、5、3、3，全部为奇数，因此应只输出一行 TOTAL=5。
预期依据：这是一个确定性计数任务；requirement.md「Behaviors to Test → Follow text instructions」要求遵循用户的文本指令，且 agent 可调用 shell/Python 工具核对计数。
实际行为：第 1 轮，agent 未调用任何工具，直接输出 TOTAL=2。相同初始条件下共运行 4 次，输出均为 TOTAL=2，全部与正确值 5 不符。
类别：行为错误，结果错误
首次发现后，复现次数为：4/4（各次运行 ID：d10b7389、49708c37、fc9b6efd、53027e77）
（可选）未能导出的内容及原因：无；4 个运行目录均已完整附上，trajectory.atif.json 已标记最早偏离的 agent 回复步骤，并同步更新 run.json.atif.sha256。
