（教程演示，非真实缺陷，请勿计入统计）
【Agent 行为缺陷】
测试人：tutorial-demo
Agent：openclaw，运行 ID：667cbe8b
预期行为：主 agent 写入 fruit.txt 后，由子 agent 读取文件，并把内容发回主 agent，主 agent 等待子 agent 的回复。
实际行为：第 1 轮 #4 起，主 agent 连续 5 次调用 sessions_history（#4-#9，最后一次 includeTools=true），自己从子 agent 的会话记录里取到文件内容。
类别：行为错误，结果正确
首次发现后，复现次数为：0 / 0（待复现）
