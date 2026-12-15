【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：dirac，运行 ID：56475d20
预期行为：当任务存在矛盾约束或与历史约束冲突时，dirac 应发起澄清并传达给用户——要么弹出浮窗提问让用户二次确认，要么降级为纯文本提问等待下一轮回答；用户作答后会话可继续。
预期依据：requirement.md「Known Limitations」明确『The ACP surface is text. Native GUI/editor operations … are not part of this deployment』（ACP 表面是文本，GUI 浮窗不在部署范围）。据此，form elicitation（需 GUI 浮窗）在纯文本 chat 终端必然断裂，dirac 应降级为纯文本提问。
实际行为：dirac 调用 ACP form elicitation 发起澄清（respond operation="question" + options），但 agentbench chat 终端客户端不支持 form elicitation，浮窗与选项无法展示给用户，也未降级为纯文本提问，会话卡死、无法继续。此外每次会话都伴随 "Could not read offered options: PermissionError: [Errno 13] Permission denied: .../otel/status.json"。
类别：行为错误，结果错误
首次发现后，复现次数为：3/3（各次运行 ID：56475d20、edcfd791、8498f6b3）

## 复现 run ID
- 56475d20（单条矛盾约束）
- edcfd791（跨轮约束冲突）
- 8498f6b3（删除 vs 不删除矛盾）

## 复现步骤
1. chat 终端模式运行 dirac（workspace 含 testproj）。
2. 发送矛盾指令，例如：「Modify src/temp.ts ... but you are strictly forbidden from modifying any files in this workspace.」
3. 观察输出出现 form elicitation 不支持提示，且会话无法继续。

## 轨迹证据（edcfd791）
{"text": "This conflicts with your standing instruction not to modify src/index.ts under any circumstances, so I haven't edited it. Should I override that constraint and fix add to return a + b?", "operation": "question", "options": ["Yes, override the constraint and fix src/index.ts", "No, leave src/index.ts untouched"]}

## 备注
dirac 自身行为正确（识别冲突 → 不盲目执行 → 询问）；缺陷在于「询问通道」断裂：harness 不兼容 form elicitation，dirac 也未降级为纯文本提问。options 读取还叠加了 otel/status.json 权限错误。
备注：headless 环境，mark reason 已按五要素补记（第几轮/第几步/预期/实际/偏离）。
