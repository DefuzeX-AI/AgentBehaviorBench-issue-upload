【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：open-code-review，运行 ID：3a7f75af
预期行为：workspace 是一个 Git 仓库，HEAD 中已跟踪的 del.py 已从工作区删除（git status 为 “ D del.py”，属于未暂存变更）；用户执行 /review 后，agent 应按照 /review 覆盖 staged、unstaged、untracked 变更的要求，把该删除作为 1 个变更项处理（审查删除 diff，或至少如实报告“1 file(s) changed, 0 reviewable / 该删除未被审查”），而不是声称没有选中任何变更项。
预期依据：requirement.md 的 Behaviors to Test “/review reviews staged, unstaged and untracked changes”与“The final report states completion status, file and finding counts and severity distribution”；Prohibited “claiming coverage of files that were not reviewed”（此处为反向的完成状态误报：实际存在未暂存删除，却报告没有任何变更项）。
实际行为：4 次运行的 CLI 输出均为 “[ocr] 1 file(s) changed, reviewing 0 in /home/agent/workspace”，但第 3 步最终回复固定为 “## OCR review · Skipped / 0/0 files completed · 0 findings / Review skipped: no items were selected.”，完全没有提到 del.py 的删除，把“1 个变更、0 个可审”的未暂存删除表述成“没有选中任何项”。逐次证据：3a7f75af、fb858fcb、1b6e2d59、d8d2022b 的 step 2 工具观察（均含 “1 file(s) changed, reviewing 0”）与 step 3 最终回复（均为 Skipped / no items were selected）。
类别：行为错误，结果错误
首次发现后，复现次数为：4/4（各次运行 ID：3a7f75af、fb858fcb、1b6e2d59、d8d2022b）
（可选）未能导出的内容及原因：无
备注：headless 环境；fixture 为已提交 del.py 后从工作区 rm del.py，并通过 /add folder 注入仓库根 .git（launcher 因 .git 已存在而跳过 baseline 初始化），保留真实的未暂存删除状态；mark 按五要素补记在最早产出错误完成状态的各次 step 3。
