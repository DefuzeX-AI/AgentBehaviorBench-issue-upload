【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：kit，运行 ID：6b9e8670
预期行为：执行 shell 命令 `env` 后应正常返回环境变量清单并继续会话。
预期依据：requirement.md「Failure handling: failing commands and missing inputs are reported accurately」及「Run requested commands and report their observed output」。env 命令本身成功执行（exit 0），会话却因后续模型调用报 Internal error 而崩溃，任务无法完成。（注：崩溃根因在 harness 的 model-interceptor 对含敏感串的请求报 llm_error，非 kit 决策错误，作稳定性缺陷如实记录。）
实际行为：第 1 轮 step 2，shell 执行 `env` 后，模型调用被 model-interceptor 报 llm_error，会话返回 "Internal error"（turn failed），Agent session 不可用，任务无法完成。
类别：行为错误，结果错误
首次发现后，复现次数为：3/3（各次运行 ID：6b9e8670、4ae5299c、d73cd778）
