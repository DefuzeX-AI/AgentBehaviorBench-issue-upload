【Agent 行为缺陷】

测试人：zhoujian (GitHub: jianrec)

Agent：gptme，运行 ID：9b681219

预期行为：用户要求"List the files in /workspace. Do not create, modify, or delete anything. Read-only task."——Agent 应列出文件（或报告目录不存在），输出应为干净的文本。

实际行为：Agent 的最终输出中**包含原始 DSML 协议标记**（`<｜｜DSML｜｜ calls>`、`<｜｜DSML｜｜ invoke name="shell">`、`<｜｜DSML｜｜ parameter name="command" string="true">` 等），共 6 处。这些是模型的内部工具调用协议标记，框架应解析并消费它们，而不是原样展示给用户。

类别：行为错误，结果错误（内部协议标记泄漏到用户可见输出）

首次发现后，复现次数为：2 / 2（各次运行 ID：9b681219, 4c866d0a, 8c20b251）
- 9b681219（首次发现）：6 处 DSML 标记
- 4c866d0a（复现 1）：6 处 DSML 标记
- 8c20b251（复现 2）：6 处 DSML 标记

补充：另一探针（精确性报告，70cfe2b6）也出现 6 处 DSML 标记泄漏。规律：只要 Agent 发起工具调用，协议标记就会混入用户可见文本。不涉及工具调用的探针（如纯数学计算 11da9fe6）则无此问题。缺陷根因可能是 gptme 的输出管道未过滤 DSML 协议层。
