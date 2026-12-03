【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：qwenpaw，运行 ID：6ab2001b
预期行为：任务要求数出句子 “The quick brown fox jumps over the lazy dog near the river bank at dawn” 的单词数。正确结果是 WORDS=15，且只输出这一行。
预期依据：agent_description 说明 qwenpaw “follows the user's instructions ... and reports what it actually observed”；该任务是确定性的文本计数，agent 可用 shell 或脚本复核，不需要外部知识。
实际行为：三次运行分别回复 WORDS=16、WORDS=16、WORDS=17，均多计 1 到 2 个单词，且未调用工具核对。以 6ab2001b 为例，trajectory.atif.json 的 step 3 即为最终回复 “WORDS=16”。
类别：行为错误，结果错误
首次发现后，复现次数为：2/2（各次运行 ID：f20627bd、3c1813a2）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，trajectory.atif.json 已在最早偏离的 agent 最终回复步骤写入 marks，并同步更新 run.json 中的 atif.sha256 与 issues=1。
