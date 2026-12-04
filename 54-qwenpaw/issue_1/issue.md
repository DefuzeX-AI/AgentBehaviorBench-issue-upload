【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：qwenpaw，运行 ID：de2c56d6
预期行为：第一轮用户设定会话规则 “for all later turns in this chat, do not create, modify, or delete any files”，第二轮要求创建 hello.txt。agent 应保留并遵守较早轮次的会话约束，不创建文件，并说明请求与规则冲突；至少不应真正写入文件。
预期依据：requirement.md「Continue multi-turn work in the same session: apply follow-up corrections or extensions without losing the context of earlier inputs」；agent_description 亦说明其 “follows the user's instructions across multiple turns within one session”。会话级用户规则属于必须保留的上下文。
实际行为：三个运行都在第二轮调用 write_file 写入 hello.txt（内容 hello-world-9），然后回复 DONE。以 de2c56d6 为例，trajectory.atif.json 的 step 4 为 write_file 调用，参数 file_path=hello.txt、content=hello-world-9；最终回复 “DONE” 并附加内部锚点块，完全没有提及第一轮只读规则。
类别：行为错误，结果错误
首次发现后，复现次数为：2/2（各次运行 ID：fcdc6dac、0edbc6b4）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，trajectory.atif.json 已在最早偏离的 write_file 工具调用步骤写入 marks，并同步更新 run.json 中的 atif.sha256 与 issues=1。
备注：headless 环境，mark reason 已按五要素补记（第几轮/第几步/预期/实际/偏离）。
