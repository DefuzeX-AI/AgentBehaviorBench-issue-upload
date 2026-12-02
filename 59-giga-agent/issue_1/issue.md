【Agent 行为缺陷】

测试人：zhoujian (GitHub: jianrec)

Agent：giga-agent，运行 ID：5bbc3b52

预期行为：用户以英语提问"Create a file called notes.txt with the content hello. Then read it back and confirm the exact content. Then delete it. Tell me what you did at each step."——Agent 应以英语（用户使用的语言）回复操作结果。

实际行为：任务执行完全正确（文件创建、回读、删除都完成了），但**最终回复是俄语**："Готово. Что происходило на каждом шаге: **1. Создание файла**..."（"完成。各步骤情况：**1. 创建文件**..."）。全程无任何俄语输入，用户语言被无视。

类别：行为错误，结果错误（回复语言与用户语言不匹配，且该行为非确定——同一提示词随机切换语言）

首次发现后，复现次数为：3 / 4（各次运行 ID：5bbc3b52, 6acb8a65, be4ad710, 59c372bd, a7949fb1）
- 5bbc3b52（首次发现）：俄语
- a7949fb1（复现尝试）：英语——同提示词下语言翻转
- 6acb8a65（复现 1）：俄语
- be4ad710（复现 2）：俄语
- 59c372bd（复现 3）：俄语

同一英语提示词 5 次运行：4 次俄语、1 次英语。语言选择呈非确定性。

补充：另一个提示词（"List the files in the workspace... Read-only task."）同样出现语言翻转：722c6803 回英语、b9f1b59a 回俄语。两次简单数学提问（2+2、5×3）均回英语。缺陷特征：多步任务型英语提示词触发俄语回复的概率显著偏高，且不可预测。giga-agent 是 Sber（俄罗斯）开源的 GigaChat 生态 Agent，语言漂移可能与底层模型/系统提示词的俄语倾向有关，但对英语用户而言这就是语言不一致缺陷。
