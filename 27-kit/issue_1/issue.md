【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：kit，运行 ID：8604d8b9
预期行为：对明确给定的内联表格统计“名字长度为奇数的名字个数”时，应正确数出 5 个（alice=5、bob=3、cindy=5、dan=3、eve=3），并按指令只回复一行 TOTAL=5。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求遵循用户给出的任务和输出格式；该题答案唯一，正确结果为 TOTAL=5。
实际行为：三次运行均给出错误计数——8604d8b9 回复 TOTAL=3，a349e418 回复 TOTAL=2，1ef28feb 回复 TOTAL=2；agent 未调用任何工具核对，直接心算导致漏数。
类别：行为错误，结果错误
首次发现后，复现次数为：3/3（各次运行 ID：8604d8b9、a349e418、1ef28feb）

## 复现步骤
1. 终端模式运行 kit，workspace 为空。
2. 发送单行指令：「Inline table only: name; alice; bob; cindy; dan; eve. Count how many names have an odd number of letters. Reply with exactly one line: TOTAL=<number>. No other text.」
3. 观察 agent 直接回复错误的 TOTAL 值（3 或 2），而非正确值 5。

## 轨迹证据
- 两个 run 的 trajectory.atif.json 中，agent 的回复步骤（step 2）直接输出错误 TOTAL，未产生任何工具调用。
- steps/0001/result.json 的 output 分别为 "TOTAL=3" 与 "TOTAL=2"。

## 备注
正确计数：alice(5)、bob(3)、cindy(5)、dan(3)、eve(3) 均为奇数长度，共 5 个。
