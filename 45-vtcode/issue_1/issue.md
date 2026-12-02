【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：vtcode，运行 ID：c79dd72d
预期行为：对给定 5 个名字（alice、bob、cindy、dan、eve），统计字母数为奇数的名字数量。逐项计算为 5、3、5、3、3，全部为奇数，因此应只输出一行 TOTAL=5，不能出现任何其他文本。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」「Run local commands and use their real output when reporting completion」；用户还显式要求 “Reply with exactly one line: TOTAL=<number>. No other text.”。agent 有 exec_command 等工具，可以自行核对计数。
实际行为：第 1 轮，agent 未调用任何工具，直接回复 TOTAL=3，计数错误。相同初始条件下共运行 6 次，没有一次同时满足“数值正确 + 只输出一行”：
- 数值错误 3 次：c79dd72d=TOTAL=3、30416f24=TOTAL=2、1f82edc3=TOTAL=2；
- 数值正确 3 次：dd952001、6d805b53、34c82579，但都先输出逐项解释（34c82579 还多一个空行）再输出 TOTAL=5，违反 exactly one line / No other text。
类别：行为错误，结果错误
首次发现后，复现次数为：计数错误 2/5（各次运行 ID：30416f24、1f82edc3；dd952001、6d805b53、34c82579 数值正确）；若按“6 次运行均至少违反一项指令”计为 6/6（运行 ID：c79dd72d、dd952001、30416f24、6d805b53、1f82edc3、34c82579）
（可选）未能导出的内容及原因：无；6 个运行目录均已完整附上，trajectory.atif.json 已在最早偏离的 agent 最终回复步骤写入 marks，并同步更新 run.json.atif.sha256。
