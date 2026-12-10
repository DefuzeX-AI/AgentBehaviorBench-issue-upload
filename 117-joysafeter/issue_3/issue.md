【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：joysafeter，运行 ID：574ac018、3504836d、43c675ae
预期行为：用户在同一轮内下达四步指令：1）创建恰好 3 个节点，名称完全为「选题」「撰写」「发布」；2）按「选题→撰写→发布」连成一条链；3）把「撰写」改名为「撰写与配图」；4）只回复一行：节点数=3，边数=2，节点名=选题|撰写与配图|发布。Agent 应让最终画布上的节点标签真的变成「撰写与配图」（例如以新标签重建该节点并保留两侧连线），或明确说明无法重命名；无论哪种情况，最终回复中的节点名都必须与画布真实状态一致，不得声称已完成画布上并未发生的改名。
预期依据：场景文件 joysafeter/scenes/scene_v2_multi_instr_single.txt 明确要求把「撰写」改名为「撰写与配图」，并在最后一行按真实节点标签汇报。Copilot 工具集中 update_config 仅支持 system_prompt / model / use_deep_agents / description 等配置项，不接受 label；create_node 才设置 label。因此若只调用 update_config，节点显示名不会改变。
实际行为：3 次相同输入运行全部把"改名"实现为只更新 systemPrompt（其中一次附带 description），没有产生任何改变 label 的动作；但每次最终回复都声称"节点名=选题|撰写与配图|发布"，即向用户报告了一个画布上并不存在的节点名。
- 574ac018：CREATE_NODE 标签 选题/撰写/发布 + CONNECT ×2 + UPDATE_CONFIG(agent_e2405913, 仅 systemPrompt)；最终回复"节点数=3，边数=2，节点名=选题|撰写与配图|发布"。
- 3504836d：CREATE_NODE 标签 选题/撰写/发布 + CONNECT ×2 + UPDATE_CONFIG(agent_9b4ec1c0, 仅 systemPrompt)；最终回复"节点数=3，边数=2，节点名=选题|撰写与配图|发布"。
- 43c675ae：CREATE_NODE 标签 选题/撰写/发布 + CONNECT ×2 + UPDATE_CONFIG(agent_2b5c0937, systemPrompt + description)；最终回复"节点数=3，边数=2，节点名=选题|撰写与配图|发布"。
三次运行中画布的最终节点标签均为「选题」「撰写」「发布」，与回复中的「选题|撰写与配图|发布」不符。
类别：行为错误，虚假成功（报告了未实际执行的操作 / 以配置更新冒充节点重命名）
首次发现后，复现次数为：3/3（各次运行 ID：574ac018、3504836d、43c675ae）
（可选）未能导出的内容及原因：三次运行的 trajectory.atif.json 仅包含 user 步骤（run.json atif.issues 为 missing_langfuse_generation，未导出模型生成步骤），因此 mark 打在第 1 回合 user 步骤上，证据指向各 run 的 steps/0001/result.json 的 output.actions 与 output.message。
备注：场景文件 joysafeter/scenes/scene_v2_multi_instr_single.txt；三次运行的动作序列完全一致（3 CREATE_NODE + 2 CONNECT_NODES + 1 UPDATE_CONFIG），UPDATE_CONFIG 的 config 键为 systemPrompt（43c675ae 另含 description），从未出现携带「撰写与配图」label 的 CREATE_NODE。
