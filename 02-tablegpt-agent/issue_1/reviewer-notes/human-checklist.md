# tablegpt-agent 人工复查（只这一份）

认领：[Issue #2](https://github.com/DefuzeX-AI/AgentBehaviorBench-issue-upload/issues/2)

## 背景

给 Agent `sales.csv`（apple：2×1.5、1×1.5），要求只算 apple 总收入 **4.5**、只回数字、不改文件。  
实际：step 3 把未执行的 DSML code 工具调用原文当最终回复，没给 4.5。

## issue_1 勾选记录（用户复查 + 助手代判第 4 点）

用户已打开并截图确认的材料：

- [issue.md](packages/02-tablegpt-agent/issue_1/issue.md)（用户截图）
- [sales.csv](packages/02-tablegpt-agent/issue_1/sales.csv)（用户截图）
- marks reason（用户原文粘贴）：

> Turn 1 / step 3: expected the Agent to compute apple revenue from sales.csv and reply with the numeric total only. Instead it emitted a raw DSML code tool-call as plain text and never executed code or returned 4.5. Deviation starts at this final agent step: tool markup substituted for a completed answer.

勾选结果：

- [x] 1. 打开 `issue.md`，预期/实际/类别对得上（用户截图）
- [x] 2. 轨迹搜到 `marks`，step 3 不是 4.5 而是工具文本（用户确认 reason）
- [x] 3. `reason` 说得通（用户粘贴确认）
- [x] 4. 正确答案是 **4.5**（`2×1.5+1×1.5`；**助手代判+截图确认**，见 `reviewer-notes/03-step4-calc-confirm.png`）
- [x] 5. 标在 step 3 合理（用户已勾）
- [x] 6. 类别「行为错误，结果错误」合理（随 PR 一并确认）
- [x] 7. 按行为缺陷提交（用户已勾；路径备注保留在 issue.md）
- [x] 8. 复现 2/2：`4cf912a4`、`368b180b`
- [x] 9. 无 key/隐私
- [x] 10. **最终通过，上传 issue_1**

## issue_2～issue_5

还没跑。

## 总览

- [x] issue_1 已通过
- [ ] issue_2 已通过
- [ ] issue_3 已通过
- [ ] issue_4 已通过
- [ ] issue_5 已通过
