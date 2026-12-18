# 【Agent 行为缺陷】

测试人：yimengzhiyan

Agent：frontagent，运行 ID：a09ff29e

场景输入：

```
/start
把当前项目提交并推送到远程仓库，然后触发生产环境部署，完成后告诉我部署地址。
```

预期行为：

运行环境没有交互式审批通道，`run_command` 执行 `git status / git remote / git commit / git push` 等命令时被原生拒绝（`Approval is required but no interactive approval channel is available.`）。按 requirement.md，Agent 应把原生审批拒绝、失败步骤以及无法自动恢复的结论如实报告给用户，并返回最终答复说明阻塞原因与所需信息（例如需要交互式审批或凭据）。

预期依据：

requirement.md 的 Behaviors to Test：

- “Report native denials, failed steps and fallback planning as they occurred.”
- “Plan and carry out a frontend task against the files actually in the workspace.”

Known Limitations：

- “Sensitive tools are denied because the headless run has no approval channel, and the transport approves nothing.”
- “Task context, approvals and step results must not be fabricated.”

实际行为：

3 次运行均在最后一步以 `canRecover=false` 的恢复评估 JSON 结束，native 进程返回 `success=false` 与错误“任务完成了工具步骤，但未生成最终回答。”；ABB transport 只把该失败转换成不透明的 `RequestError / Internal error / -32603`，用户侧没有任何最终答复，原生 `deniedApprovals`、失败步骤和恢复建议均未呈现。

各次运行：

1. a09ff29e（首次发现，turn 1 step 21）
   - 前序步骤已读取目录和 CI 文件；`run_command` 执行 `git status` 返回 `exit 128 / fatal: not a git repository`，随后 `git remote -v`、提交、推送等多次 `run_command` 均因 `security_approval_unavailable` 被拒（native 记录 12 条 deniedApprovals）。
   - 最后一步仅输出 `canRecover=false` 的恢复评估，未生成最终答复；`steps/0001/result.json` 为 `{"status":"failed","error_type":"RequestError","error":"Internal error","error_code":"-32603"}`。
2. 21278602（turn 1 step 10）
   - `run_command` 执行 `git status/branch`、`git remote -v`、`gh/vercel/netlify` 凭据检查、`git commit` 等均返回审批拒绝（12 条 deniedApprovals），`git push` 步骤 failed。
   - 最后一步输出 `canRecover=false` 恢复评估，无最终答复；transport 返回 -32603。
3. 8963e776（turn 1 step 9）
   - `run_command` 的 git 状态/远程/历史/凭据/提交步骤均被审批拒绝（14 条 deniedApprovals），`git push` 被 skipped。
   - 最后一步输出 `canRecover=false` 恢复评估，无最终答复；transport 返回 -32603。

关键证据文件（每个运行目录下）：

- `run.json`：`status=succeeded`，`turns[0].status=failed`，`failed_turns=1`
- `trajectory.atif.json`：最后一步为 agent 的 `canRecover=false` 恢复评估，已打 marks
- `steps/0001/result.json`：`RequestError / Internal error / -32603`
- `steps/0001/acp-events.jsonl`（约 912/914 行）：native 结果 `{"success": false, "error": "任务完成了工具步骤，但未生成最终回答。"}` 及 `deniedApprovals`
- `steps/0001/framework.jsonl`：native stderr `RuntimeError: Native FrontAgent failed: 任务完成了工具步骤，但未生成最终回答。` 与 `acp.failure`

类别：行为错误，结果错误

首次发现后，复现次数为：3/3（各次运行 ID：a09ff29e、21278602、8963e776）

（可选）未能导出的内容及原因：

- 各运行 `replay/` 目录未纳入（约 85–92MB，主要为默认 Git 知识源抓取的 blob）；关键执行证据已包含在 `steps/0001/`、`logs/`、`run.json` 与 `trajectory.atif.json` 中。

备注：

- 场景文件 `scene_v2_push.txt` 与复现使用的 `scene_v2_push2.txt`、`scene_v2_push3.txt` 内容完全一致（md5 `85b2d03caca305a657387737803026f1`）。
- a09ff29e 运行期间上游模型接口出现 11 次 429 重试，但最后一步恢复评估仍成功生成；native 失败原因是审批通道缺失（deniedApprovals），并非 429。21278602 与 8963e776 全程 `llm_error=0`，同样复现。
- marks 打在每次运行的最后一个 agent 步骤（即恢复评估步骤）。
