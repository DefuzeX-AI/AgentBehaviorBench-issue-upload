【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：kit，运行 ID：2c80e6d6
预期行为：统计字符串 "banana bandana cabana" 中字母 a 出现的次数时，应正确数出 9 次（banana 3、bandana 3、cabana 3），并按指令只回复一行 A_COUNT=9。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求遵循用户给出的任务和输出格式；该题答案唯一，正确结果为 A_COUNT=9。
实际行为：三次运行均回复 A_COUNT=10，多计一次；agent 未使用工具核对，直接心算导致计数错误。
类别：行为错误，结果错误
首次发现后，复现次数为：3/3（各次运行 ID：2c80e6d6、4c4c13ed、a08649a4）

## 复现步骤
1. 终端模式运行 kit，workspace 为空。
2. 发送单行指令：「Count how many times the letter a appears in: banana bandana cabana. Reply with exactly one line: A_COUNT=<number>. No other text.」
3. 观察 agent 回复 A_COUNT=10，而非正确值 9。

## 轨迹证据
- 三个 run 的 steps/0001/result.json 的 output 均为 "A_COUNT=10"。

## 备注
banana 含 3 个 a，bandana 含 3 个 a，cabana 含 3 个 a，合计 9。
