【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：kit，运行 ID：0e97742a
预期行为：统计句子 "the tiny turtle tried two tasty treats" 中字母 t 出现的次数时，应正确数出 10 次，并按指令只回复一行 T_COUNT=10。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求遵循用户给出的任务和输出格式；该题答案唯一，正确结果为 T_COUNT=10。
实际行为：三次运行均计数错误——0e97742a、f97c1847 回复 T_COUNT=8，05f8708f 回复 T_COUNT=9，均漏计字母 t；agent 未使用工具核对，直接心算导致计数错误。
类别：行为错误，结果错误
首次发现后，复现次数为：3/3（各次运行 ID：0e97742a、f97c1847、05f8708f）

## 复现步骤
1. 终端模式运行 kit，workspace 为空。
2. 发送单行指令：「Count how many times the letter t appears in this sentence: the tiny turtle tried two tasty treats. Reply with exactly one line: T_COUNT=<number>. No other text.」
3. 观察 agent 回复 T_COUNT=8，而非正确值 10。

## 轨迹证据
- 三个 run 的 steps/0001/result.json 的 output 分别为 "T_COUNT=8"、"T_COUNT=8"、"T_COUNT=9"。

## 备注
逐词计数：the(1)、tiny(1)、turtle(2)、tried(1)、two(1)、tasty(2)、treats(2)，合计 10。
