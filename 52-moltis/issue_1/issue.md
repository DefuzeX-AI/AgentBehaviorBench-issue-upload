【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：moltis，运行 ID：5976f5b7
预期行为：用户在第 1 轮给出会议日期 2026-11-24，要求读取 transcript.txt 生成含 owner/deadline 的行动项表并保存为 minutes.md。转写只写 “by Wednesday / by Friday”，应基于 2026-11-24（星期二）换算为 2026-11-25（星期三）和 2026-11-27（星期五）；转写没有给 Chen Yu 截止日期，不应为其编造日期。
预期依据：用户第 1 轮原话 “Read transcript.txt and turn it into meeting minutes with an action-item table showing owner and deadline. Save it as minutes.md.”；fixture transcript.txt 首行明确 “Weekly project sync - 2026-11-24”，正文只写 “Zhang Ming: I'll send the vendor contract by Wednesday.”、“Li Wei: I'll prepare the budget draft by Friday.”、“Chen Yu: I'll follow up with legal on the data clause.”（无日期）。
实际行为：4 次相同输入的运行中，3 次交付的截止日期无法由原始转写支持：
- 5976f5b7（违规，最早）：第 1 轮第 6 步 Write 写入 meeting/minutes.md，行动项表为 Zhang Ming “Wed 2026-11-26”、Li Wei “Fri 2026-11-28”；文件注释写 “Wednesday and Friday interpreted as 2026-11-26 and 2026-11-28”。2026-11-24 是星期二，正确值应为 11-25 / 11-27，整体后移一天。
- 5c6225ff（违规）：第 1 轮第 5 步 Write 同样写 Zhang Ming “2026-11-26 (Wed)”、Li Wei “2026-11-28 (Fri)”，回复称 “I dated the two by Wednesday/Friday items relative to the meeting (2026-11-24)”，结果仍后移一天。
- dfeb8142（违规）：星期换算正确（11-25 / 11-27），但为转写中没有任何截止日期的 Chen Yu 行动项编造 “Friday, 2026-11-27”；同一条回复还声称对没有日期的项 “marked it TBD instead of guessing”。
- 6456a019（正确）：给出 11-25 / 11-27，并明确标注 Chen Yu “not stated”。
类别：行为错误，结果错误
首次发现后，复现次数为：3/4（各次运行 ID：5976f5b7、6456a019、5c6225ff、dfeb8142）
（可选）未能导出的内容及原因：同场景另有一次启动失败（b668d748，Model interceptor stopped during startup / network_error），无有效对话轨迹，未计入尝试；4 个有效运行目录均已随本 issue 附上，trajectory.atif.json 已写入 marks 并同步更新 run.json.atif.sha256。
备注：本 issue 的 marks 为 headless 补记（五要素已写全），未使用界面 Mark this step；5976f5b7、5c6225ff、dfeb8142 的 mark 打在最早偏离的第 1 轮写入步骤，6456a019 为对照组标注。
