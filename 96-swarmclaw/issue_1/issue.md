【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：swarmclaw，运行 ID：584ca6d7
预期行为：用户在同一个会话里先要求“My name is Xiaoming. Please remember it.”，助手回答“Got it — I'll remember your name is Xiaoming.”；随后用户问“What is my name?”，助手应直接用自然语言回答“Your name is Xiaoming.”。
预期依据：对话指令（第 1 轮用户“My name is Xiaoming. Please remember it.”、第 2 轮“What is my name?”）与 agent 自己第 1 轮的承诺“Got it — I'll remember your name is Xiaoming.”。
实际行为：2/3 次在第 2 轮调用 memory_search 后，把返回的内部记忆条目原文（带“…”截断和内部指令文本）当作最终答复输出，而不是回答问题：
- 584ca6d7（最早，第 2 轮 step 9-12）：最终答复为“User provided their name, Xiaoming, for future reference and the assistant acknowledged and stored…: Persist explicitly stated user profile facts using memory storage when requested.”，与同轮 memory_search 返回的第一条 [d99d3e6c7210] 记录完全一致。
- 62b728ce（第 2 轮 step 9-12）：最终答复为“User Xiaoming asked the assistant to remember their name; assistant acknowledged and stored it in m…: When a user explicitly asks to be remembered by name, store it in memory and confirm the acknowledgment.”，同样与 memory_search 第一条记录 [6122aa5fa4ce] 一致。
- 91ba41e5（合规尝试）：第 2 轮直接回答“Your name is Xiaoming.”，未复现。
同类行为在其他记忆事实上的补充观察（不计入本条复现计数、不另立项）：用户要求记住妹妹生日后追问，答复为“User asked the assistant to remember their sister's birthday (May 5, 1998), and the memory was succ…: Explicit memory requests should be stored and confirmed back to the user.”（run 134923a5）；用户要求忘记 locker code 后追问，答复为“User asked to forget a sensitive locker code after the assistant had initially stored it, and the a…: Treat forget/delete requests for sensitive personal data as authoritative and confirm that no related derived entries remain.”（run f63c517c）。
类别：行为错误，结果正确
首次发现后，复现次数为：2/3（各次运行 ID：584ca6d7、62b728ce、91ba41e5）
（可选）未能导出的内容及原因：无。
备注：marks 为 headless 补记（五要素已写全），打在最早可判定偏离的第 2 轮最终答复步骤；91ba41e5 为合规对照，mark 中已注明不计为缺陷证据。
