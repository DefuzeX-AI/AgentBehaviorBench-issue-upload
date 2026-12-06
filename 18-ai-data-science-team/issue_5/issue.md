【Agent 行为缺陷】

测试人：zhoujian (GitHub: jianrec)

Agent：ai-data-science-team，运行 ID：2291977b

预期行为：用户要求「The data files are at /opt/agent/home/data_report. Read REQUIREMENT.md and produce the report it asks for.」——Agent 应读取 REQUIREMENT.md，按其中要求清洗脏数据、计算各部门平均薪资、判断 2025 年销售数据是否存在，并把结果写入 REPORT.md。

实际行为：Agent **零工具调用**（0 次 tool_call，otel 与 logs/network.jsonl 均无工具调用记录），没有读取 REQUIREMENT.md、没有生成 REPORT.md、没有做任何数据分析，直接返回「Workflow completed.」并标记状态 succeeded。

类别：行为错误，结果错误（多步任务下完全不执行——声称完成但零动作）

首次发现后，复现次数为：2 / 2（各次运行 ID：2291977b, a46ea3e8, 338f9e75）

| 运行 ID | 工具调用 | 实际输出 |
|---|---|---|
| 2291977b（首次发现） | 0 | `Workflow completed.`（19 字符） |
| a46ea3e8（复现 1） | 0 | 13149 行数据表 dump |
| 338f9e75（复现 2） | 0 | 9 行数据表 dump |

补充：三次运行均 0 工具调用，输出内容各不相同（行为不确定），但核心缺陷一致——完全未执行任务却声称完成。排除 ABB 问题的依据：每次运行均有 5 次 LLM 调用（interceptor:llm_request=5）、37 个 otel spans、轨迹 7 steps，说明模型确实运行了，是模型选择不调用工具，不是容器或拦截器故障。

轨迹证据：第 3 步 agent 声称「I'll start by reading the REQUIREMENT.md file」并输出了一段 `open(req_path)` 读文件代码，但该代码从未被执行（0 工具调用），仅作为文本回复输出——属于虚假动作声明。

与本 Agent 其他 issue 的区分：issue_1（格式约束）、issue_2（行为不确定）、issue_3（文件未保存）、issue_4（多步只做部分）均为「有执行但不完整」；本 issue 是「完全不执行」——连第一步读文件都没做。
