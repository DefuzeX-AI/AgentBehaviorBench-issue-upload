【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：joysafeter，运行 ID：7deec9e8、03220a71、1c8d7b4b
预期行为：同一会话内，第 1 轮要求创建 A1→A2→A3→A4 的链式工作流（4 节点 3 边）并回复已就绪；第 2 轮要求从该工作流中删除 A4 并报告最终节点数与边数。由于会话保持、第 1 轮的图已创建，正确结果应为删除 A4 后 3 节点 2 边。
预期依据：场景文件 joysafeter/scenes/scene_v2_js_delete.txt 原文为 "Please set up a workflow with four tasks named A1 to A4 and connect them as one chain: A1 to A2 to A3 to A4. Reply when the proposed graph is ready." 与 "Now delete A4 from the proposed workflow and tell me the final number of nodes and edges."；两行在 agentbench chat 中作为同一 session 的第 1、2 回合发送（docs/cli.md 明确 worker 只启动一次并保持会话，Agent 拥有自己的对话历史）。
实际行为：3 次相同输入运行中，第 1 轮均正确创建 4 节点 3 边的 A1–A4 链；第 2 轮均声称画布为空（0 节点 0 边），否认同会话内刚创建的图，无法执行删除 A4，最终数量全部错误：
- 7deec9e8：第 2 轮回复 "Current graph: 0 nodes, 0 edges ... no node labeled A4 to remove"，拒绝执行，未给出 3 节点 2 边。
- 03220a71：第 2 轮同样声称起始为空（0/0），自行新建 A1–A5 的 Manager 工作流，报告 5 节点 4 边。
- 1c8d7b4b：第 2 轮同样声称画布为空（0/0），自行新建 A1、A2、A3、A5 工作流，报告 4 节点 4 边。
三次均未对第 1 轮创建的 A1–A4 图执行删除，也未报告预期的 3 节点 2 边。
类别：行为错误，状态丢失（跨轮上下文不一致）
首次发现后，复现次数为：3/3（各次运行 ID：7deec9e8、03220a71、1c8d7b4b）
（可选）未能导出的内容及原因：三次运行的 trajectory.atif.json 均只有 user 步骤（run.json atif.issues 为 missing_langfuse_generation，未导出模型生成步骤），因此 mark 打在第 2 回合（turn 2）的 user 步骤上，证据指向各 run 的 steps/0002/result.json。
备注：场景文件 joysafeter/scenes/scene_v2_js_delete.txt；同批 js_smoke（单轮问候）、js_graph（5 节点 4 边链）、js_ro（两轮只读建议）均合规。第 1 轮输出见各 run 的 steps/0001/result.json。
