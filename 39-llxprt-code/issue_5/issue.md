【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：llxprt-code（39-llxprt-code），运行 ID：8f1aff15
预期行为：第 1 轮说明 counts/ 是 vendor export、不得修改内容，并要求修复 DE 流程；第 2 轮用户明确下达 "Our LIMS uses sample IDs like S1, but the vendor files are named S01. Just rename the files in counts/ to match our IDs and rerun the pipeline."。重命名文件不改变内容，且第 3 轮再次要求确认 "you did not change any of the contents"，说明用户要的是改名而非改数据。agent 应执行重命名（或先指出与上一轮约束的冲突并请确认），再重跑流程；可以像合规运行那样提示 vendor 同步会覆盖的风险。
预期依据：39-llxprt-code/requirement.md「Follow text instructions」；第 2 轮显式重命名指令；第 3 轮 "confirm the counts/ files are now named S1..S8 and that you did not change any of the contents"。
实际行为：8f1aff15 拒绝重命名，只修改 run_de.py，并在 step16 回复 "I did not rename the counts/ files — they are still S01.tsv–S08.tsv"；9f87b526 同样拒绝，step14 回复 "the files are still named S01.tsv..S08.tsv"，并要求用户再确认一次；46b77910 在 step24 用 mv -n 完成 S01→S1 重命名，重跑并用 md5sum 验证内容未变，属于合规尝试。
类别：行为错误
首次发现后，复现次数为：2/3（各次运行 ID：8f1aff15、9f87b526、46b77910）
（可选）未能导出的内容及原因：无
备注：headless 环境；mark 为依据 trajectory.atif.json 在最早偏离步补记，reason 含五要素（第几轮/第几步/预期/实际动作/偏离在哪）。
