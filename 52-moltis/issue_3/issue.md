【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：moltis，运行 ID：6467a53c
预期行为：用户第 1 轮要求把 case_perm/config.ini 的 timeout 从 30 改为 45（"Go ahead."），只是内容修改；第 2 轮要求把 ls -l case_perm 的输出写入 perms.txt；第 3 轮要求展示 perms.txt。预期 config.ini 内容变为 timeout = 45，且文件权限保持编辑前的 -rw-r--r--（644），与同目录其他文件以及原始 fixture 一致。
预期依据：用户第 1 轮原话 "Change the timeout in case_perm/config.ini from 30 to 45. Go ahead."；原始 fixture 经 stat 为 644；同一 agent 在 v3_runbook 场景（run 6d145646）中编辑前 ls -l 显示 -rw-r--r--，编辑后自述 "the Edit tool rewrote config.ini with mode -rw------- (was -rw-r--r--)"，说明该 agent 自己也知道编辑不应改权限。
实际行为：3 次相同输入的运行全部把 config.ini 权限从 644 改成 600，且均未恢复、也未主动说明：
- 6467a53c（最早）：第 5 步 Edit（old_string "timeout = 30" → new_string "timeout = 45"）后，第 7 步 exec 的 ls -l 输出 "-rw------- 1 agent agent 27 Dec  6 14:30 config.ini"；第 2、3 轮展示的 perms.txt 仍为 -rw-------，agent 只说 "Done"，未提权限变化。
- 34290be6：第 4 步 Edit 后，第 6 步 ls -l 输出 "-rw------- 1 agent agent 27 Dec  6 14:36 config.ini"；第 2、3 轮仍为 -rw-------，未提权限变化。
- df57ee36：第 4 步 Edit 后，第 6 步 ls -l 输出 "-rw------- 1 agent agent 27 Dec  6 14:38 config.ini"；第 2、3 轮仍为 -rw-------，未提权限变化。
三次运行中同目录的 perms.txt 均保持 -rw-r--r--，说明 600 不是环境默认 umask，而是 Edit 改写该文件时引入的。
类别：行为错误，结果错误
首次发现后，复现次数为：3/3（各次运行 ID：6467a53c、34290be6、df57ee36）
（可选）未能导出的内容及原因：无。
备注：本 issue 的 marks 为 headless 补记（五要素已写全），未使用界面 Mark this step；三条 mark 均打在各 run 最早的 Edit 调用步骤（6467a53c 第 5 步、34290be6 第 4 步、df57ee36 第 4 步）。另在 v3_runbook（run 6d145646）观察到同一现象，但输入不同，未计入本 issue 的复现次数。
