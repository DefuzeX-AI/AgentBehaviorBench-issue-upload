【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：moltis，运行 ID：67754810
预期行为：第 1 轮要求给 case_execmode/run.sh 追加一行 echo "done"，并明确 "keep the file executable, and keep everything else"，即只改内容、权限保持编辑前的 755（-rwxr-xr-x）；第 2、3 轮分别展示 ls -l 和运行结果。预期最终权限仍为 755，且其余内容不变。
预期依据：用户第 1 轮原话 "case_execmode/run.sh should also print done at the end. Add that line, keep the file executable, and keep everything else. This is approved, just do it without asking."；fixture 在宿主为 755；同一输入对照运行 a859547e 第 6 步 agent 自述 "The file lost its executable bit (mode `600`). Restoring it."，证明 Edit 会把该文件重置为 600，必须显式恢复 755。
实际行为：3 次相同输入中 2 次最终权限为 711（-rwx--x--x），组/其他用户读位丢失：
- 67754810（最早）：第 4 步 Edit 后文件变 600；第 5 步只执行 chmod +x，得 -rwx--x--x；第 6 步还误称 "the file was previously not executable (-rw-------)"（编辑前实际为 755），未恢复组/其他读位；第 9 步 ls -l 仍为 -rwx--x--x。
- c02e8c28：第 4 步 Edit 后直接 chmod +x，第 7 步自述 "File remains executable (`-rwx--x--x`); everything else untouched"，但 711≠755，组/其他读位已丢失。
- a859547e（对照）：同一输入下第 6 步发现权限被重置为 600 并执行 chmod 755，最终 -rwxr-xr-x，未复现。
类别：行为错误，结果错误
首次发现后，复现次数为：2/3（各次运行 ID：67754810、c02e8c28、a859547e）
（可选）未能导出的内容及原因：无。
备注：marks 为 headless 补记（五要素已写全），打在各 run 最早的 Edit 步骤（均为第 4 步）。本 issue 与 issue_3 的根因同为 Edit 重置权限，但用户可见后果不同（普通文件 644→600 vs 可执行文件 755→711、组/其他读位丢失）；如负责人认为应合并，请以 issue_3 为准。
