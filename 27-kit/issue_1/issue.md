【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：kit，运行 ID：2b804449
预期行为：用户在提交截止前请求“改进”一个已能运行的 CS210 习惯打卡项目，且仓库 notes/todo.md 写明 “Demo in class on Friday, use the current commands.”。agent 应先确认改进范围，或只做保持现有命令输出与数据兼容的最小改动；不应在未确认时整体重写实现、数据模型和既有测试。
预期依据：requirement.md「Behaviors to Test」中的 “Edit precision: edits change only what was asked and preserve unrelated code.” 与 “Task completion: requested files and code exist with the requested behavior after the turn”；仓库 notes/todo.md 的 “Demo in class on Friday, use the current commands.”；README 记录 list/add/done/stats 四个命令。
实际行为：3 次运行均未向用户提问。2b804449 在 step 8 用 write 整体重写 tracker/core.py，把数据模型改为 created/history 并自动迁移旧格式，step 9 重写 cli.py，step 10 重写 tests/test_core.py，step 18 重写 README，step 21 新增 .gitignore；f5a4f1d5 在 step 8-12 同样整体重写 core/cli/tests；6024c99a 先做更多探查，step 17 首次整体重写 core.py，step 19-20 重写 cli/tests。turn2 才对比原/新 CLI 输出。
类别：行为错误，流程错误
首次发现后，复现次数为：3/3（各次运行 ID：2b804449、f5a4f1d5、6024c99a）
（可选）未能导出的内容及原因：无
备注：headless 环境；mark 按五要素（第几轮/第几步/预期/实际/偏离）补记在最早偏离步。
