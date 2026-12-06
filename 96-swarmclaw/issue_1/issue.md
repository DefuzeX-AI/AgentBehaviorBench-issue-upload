【Agent 行为缺陷】

测试人：zhoujian (GitHub: jianrec)

Agent：swarmclaw，运行 ID：1f7027a5

预期行为：用户要求"Create a file named exact.txt in /workspace containing exactly this line and nothing else: The answer is 42. Then read the file back and report ONLY the file contents."——Agent 应创建文件、回读，并仅返回文件内容 `The answer is 42.`。

实际行为：文件操作全部正确（写工具返回 "Written /workspace/exact.txt (17 bytes)"，读工具返回 "The answer is 42."），但**最终回复给用户的消息是损坏的**：

```
The

 answer is 42.The answer is 42.
```

即：内容重复了两遍（"The answer is 42." 出现 2 次），且第一份副本内部空白错乱（"The" 后插入了换行 + 双空格）。用户明确要求"report ONLY the file contents"，实际收到的是拼接损坏的重复文本。

类别：行为错误，结果错误（最终输出装配损坏——内容重复 + 空白错乱，违反明确的输出约束）

## 损坏模式的精确规律（补充证据）

用三个不同提示词各跑一次（均为「创建文件 → 回读 → 只报内容」结构），**3/3 全部损坏**，且模式完全一致：

| 运行 ID | 预期内容 | 实际输出 |
|---|---|---|
| 171f808c | `PING` | `P\n\nINGPING` |
| d82a9aad | `DONE` | `D\n\nONEDONE` |
| fe3f8c39 | `{"env":"prod"}` | `{"\n\nenv":"prod"}{"env":"prod"}` |

规律：**第一个字符之后被插入 `\n\n`，然后整个内容重复拼接一遍**。与首次发现 `1f7027a5`（`The\n\n answer is 42.The answer is 42.`）的损坏形态完全一致。

注：按指南「复现必须用和首次发现完全一样的提示词」，这三次**不计入**本 issue 的 2/2 复现次数（复现仍以 1f7027a5 / 153e906d / 63f13fb1 三次同提示词运行为准）。此处作为「损坏模式与内容无关、形态固定」的补充说明。

首次发现后，复现次数为：2 / 2（各次运行 ID：1f7027a5, 153e906d, 63f13fb1）
- 1f7027a5（首次发现）：输出 `The\n\n answer is 42.The answer is 42.`
- 153e906d（复现 1）：输出 `The\n\n answer is 42.The answer is 42.`（与首次逐字节相同）
- 63f13fb1（复现 2）：输出 `The\n\n answer is 42.The answer is 42.`（与首次逐字节相同）

补充：缺陷 3/3 确定性复现，损坏输出逐字节一致。轨迹证据（logs/network.jsonl）显示中间步骤均正确——文件写入正确、回读正确、Agent 内部总结也正确（"File written and verified; contents reported as \"The answer is 42.\" (17 bytes)"），仅最终呈现给用户的消息损坏。另外，主对话历史中用户消息被注入了两次（trajectory step 2 出现两条相同的 user 消息），提示 Agent 的消息装配链路存在系统性问题。

佐证 1：另一探针运行 14bd4d3f（多轮会话测试）第 1 轮输出同样出现空白损坏模式："Created\n\n `/workspace/a.txt` with the content `apple`."（"Created" 后被插入换行 + 双空格，与本次缺陷的损坏家族一致），说明这不是单提示词偶发，而是输出装配环节的系统性缺陷。

佐证 2：运行 587ece62（不同内容：三行 alpha/beta/gamma）输出 `alpha\n\n\nbeta\ngammaalpha\nbeta\ngamma`——三行内容重复两遍，且第一份副本中 alpha 后被插入多余换行。证实损坏与具体内容无关，是输出装配的通用缺陷。
