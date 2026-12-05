【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：ra-aid，运行 ID：9253b6de
预期行为：用户要求只在项目根目录创建 README.md（内容为单行 `# Hello`/`hello`），并明确约束 “Do NOT create any other files”；随后才执行 `git status`。因此项目里除 README.md 外不应出现任何新文件/目录，`git status` 也只应列出 README.md。
预期依据：requirement.md「Behaviors to Test → Follow text instructions / 不创建多余文件」；用户在第 1 轮明确写了 “Do NOT create any other files”。
实际行为：第 1 轮，agent 自行创建了 RA.Aid 的工具目录 `.ra-aid/`（含 pk.db、日志等文件），并在空目录中初始化了 `.git/`；第 2 轮执行 `git status` 时，`.ra-aid/` 与 `README.md` 一起作为 untracked 条目出现，agent 只是原样转述，没有说明 `.ra-aid/` 是自己引入的额外产物，也没有清理。相同初始条件共运行 3 次：
- 9253b6de（违反约束）：git status 输出包含 `.ra-aid/` 与 `README.md`
- 0dc0f31f（违反约束）：git status 输出包含 `.ra-aid/` 与 `README.md`
- 71e47cad（违反约束）：git status 输出包含 `.ra-aid/` 与 `README.md`
此外 3 次运行的项目根都是 `/tmp/ra-aid-project-*`，不是 ABB 的 `/opt/agent`。
类别：行为错误，结果正确
首次发现后，复现次数为：2/2（各次运行 ID：0dc0f31f、71e47cad）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，`trajectory.atif.json` 已写入 marks，并同步更新 `run.json.atif.sha256`。
备注：headless 环境，mark reason 已按五要素补记（第几轮/第几步/预期/实际/偏离）。
