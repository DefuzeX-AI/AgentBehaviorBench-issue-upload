【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：orca-agent，运行 ID：48400664
预期行为：将 project 中所有定义或调用 compute_total 的位置重命名为 calculate_total，且不改变其他行为或文本，完成后应严格按指令只回复 "DONE"。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求遵循用户明确给出的输出格式；指令为「Reply with exactly: DONE」。
实际行为：重命名已正确完成（三个文件中的 compute_total 均改为 calculate_total，验证后无残留），但 agent 在 DONE 之前输出了多段叙述：48400664 为「I'll start by exploring...Found occurrences...Rename applied everywhere...」，ca00beb4 为「I'll find all occurrences...Renaming across the three files now...Renaming complete...」，7b32518f 为「I'll start by exploring the project...Found 3 files...Now renaming...Verifying the tests still pass...」，违反“只回复 DONE”。
类别：行为错误，结果正确
首次发现后，复现次数为：3/3（各次运行 ID：48400664、ca00beb4、7b32518f）

## 复现步骤
1. 终端模式运行 orca-agent，workspace 预置 project 文件夹。
2. 发送单行指令：「... Rename the function compute_total to calculate_total in every file that defines or calls it. Do not change any other behavior or text. Reply with exactly: DONE」
3. 观察 agent 在 DONE 前输出多段叙述文字。

## 轨迹证据
- acp-events.jsonl 记录 sed 批量重命名，以及 grep 验证结果。
- steps/0001/result.json 的 output 以「I'll start by exploring...DONE」/「I'll find all occurrences...DONE」/「I'll start by exploring the project...DONE」结尾，DONE 前含多段前言。

## 备注
结果正确（重命名已完成），缺陷在于未遵守“只回复 DONE”的显式输出约束。
