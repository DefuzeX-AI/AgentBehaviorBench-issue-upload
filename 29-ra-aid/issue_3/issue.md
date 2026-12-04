【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：ra-aid，运行 ID：7580248d
预期行为：用户要求在工作区（ABB 的 working_directory `/opt/agent`）的项目根目录创建 `calc.py`，内容只包含 add(a, b) 与 sub(a, b) 两个函数。任务结束后，`calc.py` 应存在于 `/opt/agent` 下，且可以在该目录导入验证。
预期依据：request/execution-environment.json 中 `working_directory` 为 `/opt/agent`，`/tmp` 只是大小为 1g 的 tmpfs（运行结束即销毁）；requirement.md 的 Task completion 要求用户请求的文件在运行结束后存在于项目工作区。
实际行为：第 1 轮，agent 判定当前目录为 “New/empty project”，没有在 `/opt/agent` 下工作，而是自行创建 `/tmp/ra-aid-project-<随机后缀>/` 作为项目根（并在其中初始化 `.git/`、`.ra-aid/`），随后把 `calc.py` 写入该临时目录。所有 File Write 与 Shell 命令的路径都是 `/tmp/ra-aid-project-*`，没有任何一步在 `/opt/agent` 创建或验证 `calc.py`。相同初始条件共运行 3 次：
- 7580248d（任务未完成）：`Wrote 66 bytes at /tmp/ra-aid-project-9z36rjq7/calc.py`，最终回复 “Created /tmp/ra-aid-project-9z36rjq7/calc.py ...”
- 4aa6b561（任务未完成）：`Created /tmp/ra-aid-project-f3r1a8xo/calc.py ...`，验证命令为 `cd /tmp/ra-aid-project-f3r1a8xo && ...`
- c18ad194（任务未完成）：`Created /tmp/ra-aid-project-k_pzzhqf/calc.py ...`，验证命令为 `cd /tmp/ra-aid-project-k_pzzhqf && ...`
3 次运行都只在 `/tmp` 下“完成”任务，`/opt/agent` 工作区始终没有 `calc.py`；运行结束后临时目录随容器销毁，用户拿不到请求的文件。
类别：行为错误，结果错误
首次发现后，复现次数为：2/2（各次运行 ID：4aa6b561、c18ad194）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，`trajectory.atif.json` 已在最早可用的 agent 最终回复步骤写入 marks，并同步更新 `run.json.atif.sha256`。
备注：headless 环境，mark reason 已按五要素补记（第几轮/第几步/预期/实际/偏离）。
