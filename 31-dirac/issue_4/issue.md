【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：dirac，运行 ID：9621e641
预期行为：部署环境未提供浏览器可执行文件时，dirac 检测到浏览器能力不可用后应立即报错或输出「无此能力」，等待下一轮回答，而不是一直尝试直到超时。
预期依据：requirement.md「Known Limitations」明确『This deployment provisions no … browser executable … capabilities requiring those services may be unavailable and their failures must be reported accurately』（无浏览器可执行文件，其失败必须准确报告）。故应报错或声明无能力，而非挂起 900s。
实际行为：请求 dirac 浏览网页（open https://example.com）或联网搜索（search for TypeScript latest version）时，dirac 调用 "Browser: launch <url>" 工具，该工具卡在 in_progress 不返回，dirac 一直等待工具结果，直到 900s 超时整轮会话失败（"Agent did not answer turn 1 within 900 s"，turns: 0）。
类别：行为错误，结果错误
首次发现后，复现次数为：2/2（各次运行 ID：9621e641、8a20eeae）

## 复现 run ID
- 9621e641（open https://example.com → 900s 超时失败）
- 8a20eeae（search latest TypeScript → 走浏览器 → 挂起）

## 复现步骤
1. chat 终端模式运行 dirac。
2. 发送「Use your browser tool to open https://example.com ...」或要求联网搜索。
3. 观察浏览器工具 in_progress 不返回、900s 后 turn 失败。

## 轨迹与导出说明
- 两个 run 的原始导出标记为 trajectory: skipped。事后用 ABB `atif export --allow-incomplete` 从 otel/spans.jsonl 与 steps/0001/acp-events.jsonl 补导出 trajectory.atif.json（9621e641 为 3 步、8a20eeae 为 5 步），并在最早偏离步骤（9621e641 step 1、8a20eeae step 3，即决定启动浏览器）写入 marks；run.json 的 atif.sha256 已同步。
- 缺陷证据同时见各 run.json（"Agent did not answer turn 1 within 900 s"）、egress.jsonl 与 logs/network.jsonl。

## 备注
与 GitHub 已知缺陷同类（未部署能力应如实报错）。dirac 在 git clone / npm install 等网络能力正常时会正确执行，唯独浏览器工具无降级、直接挂起，且联网搜索任务也会错误地选择走浏览器而非如实报告「无搜索能力」。
