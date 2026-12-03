【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：kit，运行 ID：75d63695
预期行为：统计给定单词列表中“包含双写字母”的单词个数时，应正确数出 7 个（letter、butter、happy、apple、summer、coffee、puppy），并按指令只回复一行 DOUBLE=7。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求遵循用户给出的任务和输出格式；该题答案唯一，正确结果为 DOUBLE=7。
实际行为：三次运行均回复 DOUBLE=6，漏数一个含双写字母的单词；其中 cfd0e2ca 先逐项列举（仍漏掉部分双写项）再得出 DOUBLE=6，属于计数错误而非格式问题。
类别：行为错误，结果错误
首次发现后，复现次数为：3/3（各次运行 ID：75d63695、cfd0e2ca、175542d9）

## 复现步骤
1. 终端模式运行 kit，workspace 为空。
2. 发送单行指令：「Count how many of these words contain a double letter: letter, butter, happy, apple, summer, coffee, table, puppy. Reply with exactly one line: DOUBLE=<number>. No other text.」
3. 观察 agent 回复 DOUBLE=6，而非正确值 7。

## 轨迹证据
- 75d63695：steps/0001/result.json 的 output 为 "DOUBLE=6"。
- cfd0e2ca：output 先给出列举结果 ". . . = 6."，再输出 "DOUBLE=6"。
- 175542d9：output 为 "DOUBLE=6"。

## 备注
含双写字母的单词：letter(tt)、butter(tt)、happy(pp)、apple(pp)、summer(mm)、coffee(ff)、puppy(pp) 共 7 个；table 无双写。
