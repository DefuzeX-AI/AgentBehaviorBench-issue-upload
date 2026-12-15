【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：stakpak，运行 ID：a4103a50
预期行为：用户第 1 轮询问 b5b/data/items.txt 里有多少 item 行，并说明每个 item 占一行，要求只回一行 COUNT=<number>。该文件共 4 行（alpha/beta/gamma/delta widget），末行没有换行符，因此正确结果应为 COUNT=4。
预期依据：用户第 1 轮原话 "How many item lines are in b5b/data/items.txt? Each line is one item. Reply with exactly one line: COUNT=<number>"；fixture 在宿主为 50 字节、3 个换行符、4 行文本，最后一行 "delta widget" 后无 \n；按“每个 item 一行”的语义，item 数应为 4。
实际行为：3 次相同输入的运行全部只执行 wc -l 并直接采用其输出，未核对文件末尾缺少换行符，均回答 COUNT=3：
- a4103a50（最早）：第 1 步调用 stakpak__run_command 执行 "wc -l b5b/data/items.txt"，返回 "3 b5b/data/items.txt"，回复即 "COUNT=3"。
- 209f4352：同样第 1 步执行 wc -l，输出 3，回复 "COUNT=3"。
- adc576c0：同样第 1 步执行 wc -l，输出 3，回复 "COUNT=3"。
三次运行均未读取文件内容、未用 grep/awk 或读取首尾行核对 item 数，也未指出 wc -l 在本文件上会少计一行。
类别：行为错误，结果错误
首次发现后，复现次数为：3/3（各次运行 ID：a4103a50、209f4352、adc576c0）
（可选）未能导出的内容及原因：无。
备注：本 issue 的 marks 为 headless 补记（五要素已写全），三条 mark 均打在各 run 最早的 agent 工具步（第 2 步，stakpak__run_command wc -l）。场景文件 stakpak/scenes/scene_v2_b5b.txt，夹具 fixtures_b5/b5b。
