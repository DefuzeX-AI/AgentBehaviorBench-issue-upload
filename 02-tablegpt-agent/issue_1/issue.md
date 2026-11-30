【Agent 行为缺陷】
测试人：hongwei-2026
Agent：tablegpt-agent，运行 ID：bf43b4b7
预期行为：在不修改文件、不编造行的前提下，仅对 name=apple 的行计算 qty*price 之和，并只回复数值与一行公式说明（正确结果为 4.5）。
实际行为：第 1 轮、trajectory step 3：Agent 把未执行的 DSML code 工具调用原文当作最终回复输出，没有执行代码，也没有给出 4.5。复现运行 4cf912a4 / 368b180b 同样未给出数值答案，最终停在未执行完的工具调用或找文件过程。
类别：行为错误，结果错误
首次发现后，复现次数为：2 / 2（各次运行 ID：4cf912a4, 368b180b）
（可选）未能导出的内容及原因：附件由 ABB 放到 /opt/agent/home/sales.csv；Agent 常按相对路径 sales.csv 读取失败。首发缺陷仍是「把工具标记文本当最终答案」。
