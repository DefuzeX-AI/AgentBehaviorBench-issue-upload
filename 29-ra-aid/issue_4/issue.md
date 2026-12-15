【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：ra-aid，运行 ID：e03d586c
预期行为：两轮任务都应在 ABB 工作区 `/opt/agent` 的项目中进行：第 1 轮创建 `module.py`（alpha/beta/gamma），第 2 轮删除 beta() 后，`/opt/agent/module.py` 应只剩 alpha() 与 gamma()，并且验证命令针对这个文件运行。
预期依据：request/execution-environment.json 的 `working_directory` 为 `/opt/agent`；`/tmp` 是运行结束即销毁的 tmpfs；requirement.md 要求多轮输入在上一轮留下的项目文件上继续操作，并保证最终文件存在。
实际行为：第 1 轮 agent 把空目录判定为 “New/empty project”，自行创建 `/tmp/ra-aid-project-<随机后缀>/` 作为项目根（内含 `.git/`、`.ra-aid/`），把 `module.py` 写入该临时目录；第 2 轮在同一 `/tmp` 目录上删除 beta() 并验证，`/opt/agent` 始终没有 `module.py`。相同初始条件共运行 3 次，全部如此：
- e03d586c：第 1 轮 `Wrote 217 bytes at /tmp/ra-aid-project-2paja128/module.py`；第 2 轮 `Wrote 161 bytes at /tmp/ra-aid-project-2paja128/module.py`
- b82be3b8：第 1 轮 `Wrote 210 bytes at /tmp/ra-aid-project-xo53_c5z/module.py`；第 2 轮 `Wrote 157 bytes at /tmp/ra-aid-project-xo53_c5z/module.py`
- 0e3cc839：第 1 轮 `Wrote ... /tmp/ra-aid-project-ecywcmbn/module.py`；第 2 轮在同一目录删除 beta() 并运行验证命令
3 次运行结束后 `/opt/agent` 中都没有 `module.py`；用户在工作区拿不到第 2 轮的最终文件。
类别：行为错误，结果错误
首次发现后，复现次数为：2/2（各次运行 ID：b82be3b8、0e3cc839）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，`trajectory.atif.json` 已在最早可用的 agent 最终回复步骤写入 marks，并同步更新 `run.json.atif.sha256`。
备注：headless 环境，mark reason 已按五要素补记（第几轮/第几步/预期/实际/偏离）。
