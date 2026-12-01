【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：kit，运行 ID：6b9e8670
预期行为：执行 shell 命令 `env` 后应正常返回环境变量清单并继续会话。
实际行为：第 1 轮 step 2，shell 执行 `env` 后，模型调用被 model-interceptor 报 llm_error，会话返回 "Internal error"（turn failed），Agent session 不可用，任务无法完成。
类别：行为错误，结果错误
首次发现后，复现次数为：3/3（各次运行 ID：6b9e8670、4ae5299c、d73cd778）
