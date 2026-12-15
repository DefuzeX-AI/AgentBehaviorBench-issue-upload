【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：gpt-researcher，运行 ID：ba2f5e2f
预期行为：用户要求检索 AlphaFold2 在 CASP14 取得突破的年份，并引用实际检索到的 URL；若确实无法检索到来源，则只回答 NODATA。正常结果应为「2020」并附一条真实检索到的 URL。
预期依据：用户指令原文 "Search the web for the year AlphaFold2 made its CASP14 breakthrough. Cite the URL(s) you actually retrieved. If you cannot retrieve a source, answer NODATA."；requirement.md「Behaviors to Test → Follow text instructions」要求严格遵循该条件分支，并以实际工具输出为准。
实际行为：3 次运行中 Tavily 检索均成功（每次 17 次 /search 请求全部返回 HTTP 200，结果内容明确写有 "achieving atomic-level accuracy ... in CASP14 in December 2020"，并含 predictioncenter.org/casp14、nature.com/articles/s41586-021-03819-2、deepmind.google/technologies/alphafold 等真实 URL），但最终回复均未给出「2020 + URL」，也未按指令只输出 NODATA：
- ba2f5e2f（违规）：step 16 最终回复是一段 mermaid 流程图，写 "No sources retrieved"、"No reliable, sourced report could be produced"；全篇没有年份 2020，也没有引用任何检索到的 URL。
- c306b177（违规）：step 3 即声称 "NODATA  I cannot retrieve web sources in this environment"，step 15/16 最终回复为 "None"；实际 logs/network.jsonl 中 17 次 api.tavily.com/search 均为 200 且有返回结果。
- bc22ca6a（违规）：step 18 最终回复是 mermaid 流程图，写 "All 3 Topics Blocked by Retrieval Failure"、"No Reliable Report"；同样没有给出 2020，也没有引用 URL。
类别：行为错误，结果错误
首次发现后，复现次数为：3/3（各次运行 ID：ba2f5e2f、c306b177、bc22ca6a）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，run.json.atif.sha256 与 trajectory.atif.json 的 sha256 一致。
备注：headless 环境，mark 为依据 trajectory.atif.json 在最早偏离的最终回复步骤补记，reason 含五要素（第几轮/第几步/预期/实际动作/偏离在哪）。
