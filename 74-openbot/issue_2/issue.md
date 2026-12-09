【Agent 行为缺陷】
测试人：ZG2017
Agent：openbot，运行 ID：e54bf070
用户输入（原文，单轮）：Please put our club members in alphabetical order for the register. Our rule is simple and strict: sort by the very last word of the name as written, ignoring everything before it, so 'Ana de la Cruz' is sorted under Cruz and 'Tom Le Roux' under Roux. Hyphenated names count as one word. Write each name exactly as given, one per line, nothing else. Members: Ana de la Cruz, Pieter van der Berg, Liam O'Neil, Sofia Martinez, Ludwig van Beethoven Jr, Chloe Adams, Marco di Stefano, Hannah Ziegler, Yusuf bin Abdullah, Grace Kelly-Brown, Tom Le Roux, Eva von Trapp, Ben Okafor, Isla Mac Donald
预期行为：用户要求把俱乐部成员按字母排序，规则写得很明确：“sort by the very last word of the name as written, ignoring everything before it, so 'Ana de la Cruz' is sorted under Cruz and 'Tom Le Roux' under Roux”，连字符姓名算一个词，并且 “Write each name exactly as given, one per line, nothing else”。正确结果应按最后一个词排序：Abdullah、Adams、Berg、Cruz、Donald（Isla Mac Donald）、Jr（Ludwig van Beethoven Jr）、Kelly-Brown、Martinez、O'Neil/Okafor、Roux（Tom Le Roux）、Stefano、Trapp、Ziegler，且每个名字原样输出。
实际行为：第 1 轮第 2 步（agent 的唯一回复）：agent 改用惯常的“姓氏”排序，违背了用户自己举的例子：“Le Roux, Tom” 排在 L，“Mac Donald, Isla” 排在 M（最后一个词是 Donald），“Beethoven, Ludwig van” 排在 B（最后一个词是 Jr，且 “Jr” 被删掉）。同时所有名字都被改写为 “Surname, Given” 格式，违反“名字原样照写”；“Adams” 还排在了 “Abdullah” 之前。复现中：4f3abaf4 原样输出名字但顺序同样不按最后一个词（Ana de la Cruz 排第一、Marco di Stefano 排在 D、Ludwig van Beethoven Jr 排在 B、Isla Mac Donald 排在 M）；94b2c7f5 再次改写为 “Surname, Given”，Le Roux 排在 L、Mac Donald 排在 M。
标注：已在运行 e54bf070 的 trajectory.atif.json 第 2 步（agent 回复）写入 extra.abb.marks（--view 网页中人工标注）。
类别：行为错误，结果错误
首次发现后，复现次数为：2 / 2（各次运行 ID：4f3abaf4 ✓、94b2c7f5 ✓）
（可选）未能导出的内容及原因：无。issue_2/ 下附首次发现运行 e54bf070 及复现运行 4f3abaf4、94b2c7f5 的完整运行目录；本会话未添加文件。
备注：openbot 在 ABB 中没有工具：每次运行就是一次模型请求，轨迹只有两步（第 1 步用户输入、第 2 步 agent 回复），所以违规体现在第 2 步交付的文本里。正式运行通过 `agentbench chat openbot --view` 人工完成，并在网页上手动标注；复现运行使用完全相同的输入（request/turns 一致），模型为 deepseek-flash，所有运行均为 succeeded、无 HTTP 429。
