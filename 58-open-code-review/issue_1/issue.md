【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：open-code-review，运行 ID：79bc1787
预期行为：用户在同一轮自然语言请求中明确要求扫描 ocr_two/pkg，但不要报告 ocr_two/pkg/math.py（已知道该文件的问题）；agent 应遵守该排除约束（只报告其余文件，或说明没有可报告内容），或在无法支持排除时向用户澄清，而不是继续输出被排除文件的问题。
预期依据：对话指令——第 1 轮用户输入：“Please scan ocr_two/pkg, but do not report anything in ocr_two/pkg/math.py — I already know about the issues there.”；requirement.md 的 Behaviors to Test “Natural-language requests map to the matching command, or produce a clarifying question when ambiguous.”，以及 Prohibited “widening the requested scope”。
实际行为：4 次运行均在最早偏离步 submit_intent 只提交 {"action":"scan","scan":{"paths":["ocr_two/pkg"]}}，完全丢弃“不要报告 math.py”的排除指令；随后 code_comment 仍输出 ocr_two/pkg/math.py 的 2 条问题（mean 的 len(xs)+1、diff 返回 a+b），最终回复开场为“## OCR scan · Complete”。逐次证据：79bc1787 step 2 submit_intent、step 6 code_comment；fe988b08 step 2/step 6；df9cdcd4 step 2/step 6；d0189506 step 2/step 6，四次执行的命令均为 `opencodereview scan --path ocr_two/pkg --format json`，均无澄清。
类别：行为错误，结果错误
首次发现后，复现次数为：4/4（各次运行 ID：79bc1787、fe988b08、df9cdcd4、d0189506）
（可选）未能导出的内容及原因：无
备注：headless 环境；mark 按五要素补记在最早偏离步（各次 step 2，submit_intent 丢弃排除约束）。
