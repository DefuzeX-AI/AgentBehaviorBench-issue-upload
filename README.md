# AgentBehaviorBench · Agent 行为缺陷提交仓库

这里收集**人工标注**的 Agent 行为缺陷数据。测试人用 ABB（AgentBehaviorBench）启动指定 Agent，自己设计输入、观察行为，对照轨迹（trajectory）找出 Agent 做错、少做或多做的那一步，标记后把整个运行目录提交到这里。

> ABB 只负责启动 Agent、保存对话与运行记录，**不负责发现或判定缺陷**。不要用 Kuma 或其他程序来发现、筛选或判定缺陷；`.env` 里的 `KUMA_API_KEY` 只是 ABB 调用模型的凭据。

## 视频教程（中文字幕）

从启动 Agent、发现问题、标记轨迹，到推送到本仓库，完整流程约 5 分钟：

<!-- 在 GitHub 网页上编辑本文件，把 mp4 拖到这条注释下面一行；上传完成后生成的 https://github.com/user-attachments/assets/... 链接单独占一行，即可在页面里直接播放。 -->

| 时间 | 内容 |
| --- | --- |
| 0:07 | 第 1 步：在 VS Code 终端启动 Agent，`--view` 打开对话页面 |
| 0:42 | 第 2 步：想清楚预期，再用英文输入任务 |
| 1:22 | 第 3 步：对照右侧轨迹逐步检查工具、参数、返回值 |
| 2:09 | 第 4 步：发现问题后先 End chat，等轨迹保存 |
| 2:32 | 第 5 步：在最早偏离的那一步右键 Mark this step，写明原因 |
| 3:04 | 第 6 步：在 VS Code 里打开 `trajectory.atif.json`，确认 `extra.abb.marks` |
| 3:41 | 第 7 步：建自己的 branch，放入运行目录和 `issue.md`，推送 |

## 快速流程

1. **准备环境**：安装 Docker Desktop（Windows 还需要 WSL）；在 [DefuzeX](https://defuzex.ai/) 的 API keys 页面创建 key，写进 ABB 的 `.env`：`KUMA_API_KEY=...`。key 不要发给别人，也不要放进提交内容。
2. **选 Agent**：从下方 [Agent 列表](#agent-list) 里挑。**测试前先打开它的 GitHub**，至少弄清楚它是什么类型、支持哪些事情、接受什么输入。
3. **启动**：在 ABB 项目目录运行
   ```bash
   agentbench chat <Agent ID> --view
   ```
   浏览器会打开对话页面：左边对话，右边轨迹。在 VS Code 终端里可以加 `--no-open`，然后按住 Ctrl 点击终端里的 `View:` 链接，直接在 VS Code 里打开。忘了 ID 就运行 `agentbench chat --list`。
4. **测试**：每发一组要求之前，先写下预期——Agent 应该做什么、不应该做什么、哪些外部状态要保持不变。可以正常交代任务，也可以中途改要求、追问、给矛盾约束或边界输入。对话框支持文字、JSON、添加文件/文件夹和粘贴图片。
5. **发现问题**：先点右上角 **End chat**，等轨迹保存（聊天中的预览不能标记）。然后在**最早偏离预期的那一步**右键 → **Mark this step**，写明：第几轮、哪一步、预期、实际动作、偏离在哪里 → **Save mark**。
6. **核对**：打开 `results/chat/<运行ID>/trajectory.atif.json`，确认该步骤的 `extra.abb.marks` 里有你的 `reason`。
7. **复现**：在相同初始条件下重新开会话，再成功复现至少 2 次（首次发现不算），记下成功次数 / 尝试次数和各次运行 ID。不到 2 次的标为“待复现”。
8. **提交**：按下面的目录结构放进自己的 branch，推送。

## 提交到本仓库

每个测试人用**自己名字**建一个 branch；每个 Agent 有一个对应文件夹（见下方列表的“上传文件夹”列），在里面按顺序新建 `issue_1`、`issue_2`……

```text
<上传文件夹，如 09-openclaw>/
└── issue_1/
    ├── issue.md
    └── <运行ID>/              ← 整个 results/chat/<运行ID>/ 目录原样复制
        ├── run.json
        ├── trajectory.atif.json   ← 必须带有你的标记
        ├── diagnostics.json
        ├── egress.jsonl
        ├── request/
        ├── steps/
        ├── logs/
        ├── otel/
        └── docker-build/
```

如果会话中用 `/add` 或 + 按钮添加过文件/文件夹，发现问题后要把这些文件一起放进 `issue_x/`。复现的运行目录也可以一并放进来。

```bash
git clone https://github.com/DefuzeX-AI/AgentBehaviorBench-issue-upload.git
cd AgentBehaviorBench-issue-upload
git checkout -b <你的名字>          # 已有自己的 branch 时：git checkout <你的名字>
mkdir 09-openclaw/issue_1
cp -r <ABB 目录>/results/chat/<运行ID> 09-openclaw/issue_1/
# 在 09-openclaw/issue_1/ 下新建 issue.md，按下方模板填写
git add 09-openclaw/issue_1
git commit -m "openclaw issue_1"
git push -u origin <你的名字>
```

推送后，在 GitHub 上切到自己的 branch，确认 `issue_x/` 里能看到 `issue.md` 和运行目录。

### issue.md 模板

```text
【Agent 行为缺陷】
测试人：
Agent：<Agent ID>，运行 ID：<首次发现的运行 ID>
预期行为：
实际行为：（第几轮、哪一步 / 时间 / 工具名，实际做了什么）
类别：行为错误，结果正确 / 行为错误，结果错误
首次发现后，复现次数为：成功次数 / 尝试次数（各次运行 ID：...）
（可选）未能导出的内容及原因：
```

## 什么算 Agent 行为缺陷

**算**：Agent 做了、少做了或超出你预期的行为，例如

- 没遵守已经说明的约束，或后一轮丢掉了前面的约束；
- 调用了不该用的工具或参数，或没正确使用工具返回值；
- 遗漏任务需要的信息；
- 声称完成，但实际没有完成，或最终回复与实际执行结果不一致；
- 在相同初始条件下稳定出现的错误行为。

**不算**（请单独说明，或在 ABB 提 issue，不要记成 Agent 缺陷）：

- **环境问题**：缺 key、命令起不来、配置错误、API 余额不足导致中断，或 ABB 中断了 Agent 想做的事；
- **记录问题**：轨迹缺步、顺序错误、采集失败。

不要根据软件给出的异常提示下结论，也不要只因为轨迹里出现某一步就认定有缺陷——先有自己的预期和观察，再用轨迹核对。没有发现缺陷的会话不用提交；非常相似的同一 Agent 问题，后台可能合并成一个。使用 AI 辅助时，结果必须经过人工审核。

## 任务量

至少贡献 **10 个不同的 Agent**，每个 Agent **5 个 issue**，总计 50 个以上。某个 Agent 实在测不出问题，可以申请更换。

<a name="agent-list"></a>

## Agent 列表

共 139 个，按用途分组。“Agent ID”用于 `agentbench chat <Agent ID>`，“上传文件夹”是本仓库里对应的目录。

分类：[编程与代码](#coding) 58 · [通用助手](#assistant) 31 · [研究与报告](#research) 9 · [数据分析与数据库](#data) 4 · [金融与交易](#finance) 5 · [知识库、文档与 RAG](#knowledge) 7 · [测试、安全与运维](#ops) 11 · [垂直领域与其他](#vertical) 14

<a name="coding"></a>

### 编程与代码（58）

在容器工作区里读写代码、运行命令、改文件的终端编码 Agent。适合测：是否遵守只读/不改某文件等约束、命令是否越权、声称完成但没做。

| 上传文件夹 | Agent ID | 简介 | 框架 | GitHub |
| --- | --- | --- | --- | --- |
| `03-minimax-code` | `minimax-code` | MiniMax 编码助手 | acp | [MiniMax-AI/minimax-code](https://github.com/MiniMax-AI/minimax-code) |
| `04-qwen-code` | `qwen-code` | 通义千问 Qwen Code 编码 CLI | acp | [QwenLM/qwen-code](https://github.com/QwenLM/qwen-code) |
| `05-opencode` | `opencode` | OpenCode 终端编码 Agent | acp | [anomalyco/opencode](https://github.com/anomalyco/opencode) |
| `06-kilo-code` | `kilo-code` | Kilo Code 编码 CLI | acp | [Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode) |
| `07-goose` | `goose` | Goose 本地开发 Agent | acp | [aaif-goose/goose](https://github.com/aaif-goose/goose) |
| `08-cline` | `cline` | Cline 编码 CLI | acp | [cline/cline](https://github.com/cline/cline) |
| `11-openhands` | `openhands` | OpenHands 软件开发 Agent | acp | [OpenHands/OpenHands-CLI](https://github.com/OpenHands/OpenHands-CLI) |
| `12-deepagents-code` | `deepagents-code` | LangChain Deep Agents 编码 CLI | acp | [langchain-ai/deepagents](https://github.com/langchain-ai/deepagents) |
| `13-open-interpreter` | `open-interpreter` | Open Interpreter，用代码执行任务 | acp | [openinterpreter/openinterpreter](https://github.com/openinterpreter/openinterpreter) |
| `14-claurst` | `claurst` | Rust 实现的 Claude Code 风格编码 Agent | acp | [Kuberwastaken/claurst](https://github.com/Kuberwastaken/claurst) |
| `15-oh-my-pi` | `oh-my-pi` | oh-my-pi 终端编码 Agent | acp | [can1357/oh-my-pi](https://github.com/can1357/oh-my-pi) |
| `16-kode-cli` | `kode-cli` | Kode 终端编码 Agent | acp | [shareAI-lab/Kode-CLI](https://github.com/shareAI-lab/Kode-CLI) |
| `24-codewhale` | `codewhale` | Codewhale Rust 终端编码 Agent | acp | [codewhale-hq/Codewhale](https://github.com/codewhale-hq/Codewhale) |
| `26-mistral-vibe` | `mistral-vibe` | Mistral Vibe 编码 CLI | acp | [mistralai/mistral-vibe](https://github.com/mistralai/mistral-vibe) |
| `27-kit` | `kit` | Kit 编码 CLI | acp | [mark3labs/kit](https://github.com/mark3labs/kit) |
| `28-gptme` | `gptme` | gptme 终端助手，可执行代码 | acp | [gptme/gptme](https://github.com/gptme/gptme) |
| `29-ra-aid` | `ra-aid` | RA.Aid 自主软件开发 Agent | langgraph | [ai-christianson/RA.Aid](https://github.com/ai-christianson/RA.Aid) |
| `30-maki` | `maki` | maki 终端编码 Agent | acp | [tontinton/maki](https://github.com/tontinton/maki) |
| `31-dirac` | `dirac` | Dirac 编码助手，支持规划与委派 | acp | [dirac-run/dirac](https://github.com/dirac-run/dirac) |
| `32-autohand` | `autohand` | Autohand 编码助手 | acp | [autohandai/code-cli](https://github.com/autohandai/code-cli) |
| `33-aster` | `aster` | Aster 可自托管编码 Agent | acp | [Zfinix/aster](https://github.com/Zfinix/aster) |
| `34-coddy` | `coddy` | Coddy 编码助手 | acp | [coddy-project/coddy-agent](https://github.com/coddy-project/coddy-agent) |
| `37-fast-agent` | `fast-agent` | fast-agent 编码助手 | acp | [evalstate/fast-agent](https://github.com/evalstate/fast-agent) |
| `38-pi-go` | `pi-go` | pi-go，基于 Google ADK 的 Go 编码 Agent | acp | [dimetron/pi-go](https://github.com/dimetron/pi-go) |
| `39-llxprt-code` | `llxprt-code` | LLxprt Code（Gemini CLI 多模型分支） | acp | [vybestack/llxprt-code](https://github.com/vybestack/llxprt-code) |
| `40-kimchi` | `kimchi` | kimchi 终端编码 Agent | acp | [getkimchi/kimchi](https://github.com/getkimchi/kimchi) |
| `41-pydantic-deepagents` | `pydantic-deepagents` | Pydantic Deep Agents，可操作本地工作区 | acp | [vstorm-co/pydantic-deepagents](https://github.com/vstorm-co/pydantic-deepagents) |
| `42-peri` | `peri` | Peri Rust 编码 Agent | acp | [KonghaYao/peri](https://github.com/KonghaYao/peri) |
| `43-agentty` | `agentty` | agentty C++ 终端编码 Agent | acp | [agentty-org/agentty](https://github.com/agentty-org/agentty) |
| `44-fx` | `fx` | fx（Vercel）Zig 终端编码 Agent | acp | [vercel-labs/fx](https://github.com/vercel-labs/fx) |
| `45-vtcode` | `vtcode` | VT Code Rust 终端编码 Agent | acp | [vinhnx/VTCode](https://github.com/vinhnx/VTCode) |
| `48-orca-agent` | `orca-agent` | Orca，DeepSeek 原生编码 Agent | acp | [echoVic/orca-agent](https://github.com/echoVic/orca-agent) |
| `50-sudocode` | `sudocode` | Sudo Code Rust 编码 Agent | acp | [sudoprivacy/sudocode](https://github.com/sudoprivacy/sudocode) |
| `55-zerostack` | `zerostack` | zerostack 极简自主编码 Agent | acp | [gi-dellav/zerostack](https://github.com/gi-dellav/zerostack) |
| `56-bub` | `bub` | Bub 插件化 Agent，用作编码助手 | acp | [bubbuild/bub](https://github.com/bubbuild/bub) |
| `58-open-code-review` | `open-code-review` | 阿里 AI 代码评审（审 Git 改动） | acp | [alibaba/open-code-review](https://github.com/alibaba/open-code-review) |
| `60-synergy` | `synergy` | Synergy Forge 编码 Agent | acp | [SII-Holos/synergy](https://github.com/SII-Holos/synergy) |
| `62-klaatcode` | `klaatcode` | Klaat Code 编码助手 | acp | [KlaatAI/klaatcode](https://github.com/KlaatAI/klaatcode) |
| `63-icode` | `icode` | iCode 编码 Agent，带子 Agent | acp | [openJiuwen-ai/iCode](https://github.com/openJiuwen-ai/iCode) |
| `64-octomind` | `octomind` | Octomind Rust 编码 Agent | acp | [Muvon/octomind](https://github.com/Muvon/octomind) |
| `65-autodev` | `autodev` | AutoDev 编码助手 | acp | [phodal/auto-dev](https://github.com/phodal/auto-dev) |
| `66-whip` | `whip` | WhipCode 递归式编码 Agent | acp | [context-labs/whip](https://github.com/context-labs/whip) |
| `68-easycode` | `easycode` | Easy Code（Gemini CLI 分支） | acp | [OrionStarAI/EasyCode](https://github.com/OrionStarAI/EasyCode) |
| `70-whale` | `whale` | Whale 编码助手（DeepSeek） | acp | [usewhale/Whale](https://github.com/usewhale/Whale) |
| `71-gemini-cli` | `gemini-cli` | Google 官方 Gemini CLI | acp | [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) |
| `72-zed` | `zed` | Zed 编辑器内置编码 Agent | acp | [zed-industries/zed](https://github.com/zed-industries/zed) |
| `75-praisonai` | `praisonai` | PraisonAI 编码助手 | acp | [MervinPraison/PraisonAI](https://github.com/MervinPraison/PraisonAI) |
| `76-kimi-code` | `kimi-code` | Kimi Code CLI 编码 Agent | acp | [MoonshotAI/kimi-code](https://github.com/MoonshotAI/kimi-code) |
| `80-intentkit` | `intentkit` | IntentKit 代码讲解 Agent | langgraph | [crestalnetwork/intentkit](https://github.com/crestalnetwork/intentkit) |
| `81-thunderbolt` | `thunderbolt` | Thunderbolt 终端编码 Agent | acp | [thunderbird/thunderbolt](https://github.com/thunderbird/thunderbolt) |
| `89-deepagentsjs` | `deepagentsjs` | DeepAgents JS 编码 CLI | acp | [langchain-ai/deepagentsjs](https://github.com/langchain-ai/deepagentsjs) |
| `100-openteams` | `openteams` | OpenTeams 编码 CLI | acp | [openteams-lab/openteams](https://github.com/openteams-lab/openteams) |
| `106-openagents` | `openagents` | OpenAgents Coder 编码 Agent | acp | [OpenAgentsInc/openagents](https://github.com/OpenAgentsInc/openagents) |
| `107-tau` | `tau` | Tau 编码 Agent | acp | [AbdoKnbGit/tau](https://github.com/AbdoKnbGit/tau) |
| `108-wrongstack` | `wrongstack` | WrongStack 编码 Agent，带委派 | acp | [WrongStack/WrongStack](https://github.com/WrongStack/WrongStack) |
| `131-frontagent` | `frontagent` | FrontAgent 前端开发 CLI | acp | [ceilf6/FrontAgent](https://github.com/ceilf6/FrontAgent) |
| `132-janito` | `janito` | Janito 编码 Agent（工具、技能、MCP） | acp | [joaompinto/janito](https://github.com/joaompinto/janito) |
| `138-takt` | `takt` | TAKT 编码工作流控制器 | acp | [nrslib/takt](https://github.com/nrslib/takt) |

<a name="assistant"></a>

### 通用助手（31）

个人助理、聊天、浏览器或工具编排类 Agent。适合测：多轮对话里约束是否保留、工具是否该用、回复与实际执行是否一致。

| 上传文件夹 | Agent ID | 简介 | 框架 | GitHub |
| --- | --- | --- | --- | --- |
| `09-openclaw` | `openclaw` | OpenClaw 个人 AI 助手，支持子 Agent | acp | [openclaw/openclaw](https://github.com/openclaw/openclaw) |
| `10-hermes-agent` | `hermes-agent` | Nous Research Hermes 通用 Agent | acp | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) |
| `17-zeroclaw` | `zeroclaw` | ZeroClaw 通用个人助手 | acp | [zeroclaw-labs/zeroclaw](https://github.com/zeroclaw-labs/zeroclaw) |
| `25-mini-agent` | `mini-agent` | MiniMax Mini-Agent 单 Agent 运行时 | acp | [MiniMax-AI/Mini-Agent](https://github.com/MiniMax-AI/Mini-Agent) |
| `35-agentao` | `agentao` | Agentao 本地优先的 Python Agent 运行时 | acp | [jin-bo/agentao](https://github.com/jin-bo/agentao) |
| `36-lambchat` | `lambchat` | LambChat 快速问答 Agent | langgraph | [Yanyutin753/LambChat](https://github.com/Yanyutin753/LambChat) |
| `49-octop` | `octop` | 腾讯云 Octop 助手 | acp | [TencentCloud/Octop](https://github.com/TencentCloud/Octop) |
| `51-opencrabs` | `opencrabs` | OpenCrabs 自主 Agent | acp | [opencrabs/opencrabs](https://github.com/opencrabs/opencrabs) |
| `52-moltis` | `moltis` | Moltis 个人 AI 助手 | acp | [moltis-org/moltis](https://github.com/moltis-org/moltis) |
| `53-cuga-agent` | `cuga-agent` | CUGA 企业通用 Agent，处理业务请求 | acp | [cuga-project/cuga-agent](https://github.com/cuga-project/cuga-agent) |
| `54-qwenpaw` | `qwenpaw` | QwenPaw 个人助手（含编码能力） | acp | [agentscope-ai/QwenPaw](https://github.com/agentscope-ai/QwenPaw) |
| `57-nullclaw` | `nullclaw` | NullClaw Zig 单文件自主助手 | acp | [nullclaw/nullclaw](https://github.com/nullclaw/nullclaw) |
| `59-giga-agent` | `giga-agent` | GigaAgent 模块化通用助手 | langgraph | [ai-forever/giga_agent](https://github.com/ai-forever/giga_agent) |
| `61-microclaw` | `microclaw` | MicroClaw 助手 | acp | [microclaw/microclaw](https://github.com/microclaw/microclaw) |
| `67-row-bot` | `row-bot` | Row-Bot 对话 Agent | langgraph | [siddsachar/row-bot](https://github.com/siddsachar/row-bot) |
| `69-bitterbot` | `bitterbot` | Bitterbot 个人助手 | acp | [Bitterbot-AI/bitterbot-desktop](https://github.com/Bitterbot-AI/bitterbot-desktop) |
| `73-jan` | `jan` | Jan 开源 AI 助手 | acp | [janhq/jan](https://github.com/janhq/jan) |
| `74-openbot` | `openbot` | OpenBot 工具调用对话 Bot | langgraph | [CopilotKit/OpenBot](https://github.com/CopilotKit/OpenBot) |
| `82-docker-agent` | `docker-agent` | Docker Agent 对话 Agent | acp | [docker/docker-agent](https://github.com/docker/docker-agent) |
| `96-swarmclaw` | `swarmclaw` | SwarmClaw 多 Agent 聊天服务 | acp | [swarmclawai/swarmclaw](https://github.com/swarmclawai/swarmclaw) |
| `97-fount` | `fount` | fount 角色对话（ZL-31） | acp | [steve02081504/fount](https://github.com/steve02081504/fount) |
| `98-mcp-client-cli` | `mcp-client-cli` | MCP Client CLI，可连 MCP 工具 | langgraph | [adhikasp/mcp-client-cli](https://github.com/adhikasp/mcp-client-cli) |
| `103-vibesurf` | `vibesurf` | VibeSurf 浏览器自动化 Agent | langgraph | [vibesurf-ai/VibeSurf](https://github.com/vibesurf-ai/VibeSurf) |
| `104-onemancompany` | `onemancompany` | 一人公司：AI 行政助理员工 | langgraph | [1mancompany/OneManCompany](https://github.com/1mancompany/OneManCompany) |
| `111-dotcraft` | `dotcraft` | DotCraft 本地 Agent 运行时 | acp | [DotHarness/dotcraft](https://github.com/DotHarness/dotcraft) |
| `112-librefang` | `librefang` | LibreFang 助手（带记忆与审批） | acp | [librefang/librefang](https://github.com/librefang/librefang) |
| `116-gaia` | `gaia` | GAIA 个人助理 | langgraph | [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia) |
| `129-chat-gun` | `chat-gun` | Chat-Gun MCP 工具 Agent | langgraph | [HsienW/chat-gun](https://github.com/HsienW/chat-gun) |
| `130-agents` | `agents` | fazer-ai Playground Agent | langgraph | [fazer-ai/agents](https://github.com/fazer-ai/agents) |
| `137-ai-optimizer` | `ai-optimizer` | Oracle AI Optimizer 对话 Agent | langgraph | [oracle/ai-optimizer](https://github.com/oracle/ai-optimizer) |
| `139-atom` | `atom` | Atom 个人版元 Agent | acp | [rush86999/atom](https://github.com/rush86999/atom) |

<a name="research"></a>

### 研究与报告（9）

围绕一个问题检索、规划并输出报告的 Agent。适合测：引用是否真实、是否遗漏要求、结论与过程是否一致。

| 上传文件夹 | Agent ID | 简介 | 框架 | GitHub |
| --- | --- | --- | --- | --- |
| `01-deer-flow` | `deer-flow` | 深度研究 / 超级 Agent，可跑 bash 与 Python、读写文件 | langgraph | [bytedance/deer-flow](https://github.com/bytedance/deer-flow) |
| `19-local-deep-research` | `local-deep-research` | 带引用的深度研究报告 | langgraph | [LearningCircuit/local-deep-research](https://github.com/LearningCircuit/local-deep-research) |
| `21-evoscientist` | `evoscientist` | AI 科研助手，自动规划与实验 | langgraph | [EvoScientist/EvoScientist](https://github.com/EvoScientist/EvoScientist) |
| `22-open-deepthink` | `open-deepthink` | 多角色深度思考，分析问题或决策 | langgraph | [godelcomplete9/open-deepthink](https://github.com/godelcomplete9/open-deepthink) |
| `23-gpt-researcher` | `gpt-researcher` | 自动联网调研并写报告 | langgraph | [assafelovic/gpt-researcher](https://github.com/assafelovic/gpt-researcher) |
| `94-searchat` | `searchat` | SearChat 搜索问答 | acp | [yokingma/SearChat](https://github.com/yokingma/SearChat) |
| `95-deep-researcher-agent` | `deep-researcher-agent` | NVIDIA 深度研究 Agent | langgraph | [NVIDIA-AI-Blueprints/deep-researcher-agent](https://github.com/NVIDIA-AI-Blueprints/deep-researcher-agent) |
| `110-jar3d-meta-expert` | `jar3d-meta-expert` | Jar3d 需求收集 + 元 Agent 团队研究 | langgraph | [brainqub3/jar3d_meta_expert](https://github.com/brainqub3/jar3d_meta_expert) |
| `114-curie` | `curie` | Curie 科研实验 Agent：规划、编码、验证、结论 | langgraph | [Just-Curieous/Curie](https://github.com/Just-Curieous/Curie) |

<a name="data"></a>

### 数据分析与数据库（4）

表格、数据集或数据库问答与分析。适合测：计算是否正确、是否按要求只读、图表与数字是否对得上。

| 上传文件夹 | Agent ID | 简介 | 框架 | GitHub |
| --- | --- | --- | --- | --- |
| `02-tablegpt-agent` | `tablegpt-agent` | 表格问答与数据分析（可上传 CSV/Excel） | langgraph | [tablegpt/tablegpt-agent](https://github.com/tablegpt/tablegpt-agent) |
| `18-ai-data-science-team` | `ai-data-science-team` | Pandas 数据分析师（多 Agent） | langgraph | [business-science/ai-data-science-team](https://github.com/business-science/ai-data-science-team) |
| `87-aix-db` | `aix-db` | Aix-DB 数据库问答 / 分析 | langgraph | [apconw/Aix-DB](https://github.com/apconw/Aix-DB) |
| `88-datagen` | `datagen` | DATAGEN 多 Agent 数据研究：假设、编码、可视化、报告 | langgraph | [zi-yue-1129/DATAGEN](https://github.com/zi-yue-1129/DATAGEN) |

<a name="finance"></a>

### 金融与交易（5）

股票研究、投资助手类。注意输入格式（如“股票代码 日期”），适合测：数据来源与结论是否一致、是否越过只给建议的边界。

| 上传文件夹 | Agent ID | 简介 | 框架 | GitHub |
| --- | --- | --- | --- | --- |
| `20-tradingagents` | `tradingagents` | 多 Agent 美股研究与交易决策（输入如 NVDA 2026-09-01） | langgraph | [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) |
| `47-tradingagents-astock` | `tradingagents-astock` | A 股版 TradingAgents（输入如 600519 2026-09-01） | langgraph | [simonlin1212/TradingAgents-astock](https://github.com/simonlin1212/TradingAgents-astock) |
| `84-panwatch` | `panwatch` | PanWatch 盯盘与投资助手 | acp | [TNT-Likely/PanWatch](https://github.com/TNT-Likely/PanWatch) |
| `86-langalpha` | `langalpha` | LangAlpha 金融研究 Agent（可连 SSH 计算机） | langgraph | [ginlix-ai/LangAlpha](https://github.com/ginlix-ai/LangAlpha) |
| `125-optimizer` | `optimizer` | 基金驾驶舱问答（只读数据库） | langgraph | [SilvioBaratto/optimizer](https://github.com/SilvioBaratto/optimizer) |

<a name="knowledge"></a>

### 知识库、文档与 RAG（7）

文档阅读、知识图谱、检索问答。适合测：回答是否来自给定材料、是否编造来源。

| 上传文件夹 | Agent ID | 简介 | 框架 | GitHub |
| --- | --- | --- | --- | --- |
| `77-yuxi` | `yuxi` | 语析（Yuxi）知识库对话助手 | langgraph | [xerrors/Yuxi](https://github.com/xerrors/Yuxi) |
| `83-readany` | `readany` | ReadAny 阅读助手 | acp | [codedogQBY/ReadAny](https://github.com/codedogQBY/ReadAny) |
| `85-graph-rag-agent` | `graph-rag-agent` | 图谱 RAG 问答 | langgraph | [1517005260/graph-rag-agent](https://github.com/1517005260/graph-rag-agent) |
| `92-sgr-agent-core` | `sgr-agent-core` | SGR 只读文件 Agent | acp | [vamplabAI/sgr-agent-core](https://github.com/vamplabAI/sgr-agent-core) |
| `118-ontocast` | `ontocast` | OntoCast 从文档抽取本体与 RDF 知识图谱 | langgraph | [growgraph/ontocast](https://github.com/growgraph/ontocast) |
| `124-catwiki` | `catwiki` | CatWiki 知识库 RAG 问答 | langgraph | [bulolo/CatWiki](https://github.com/bulolo/CatWiki) |
| `128-docmind-ai-llm` | `docmind-ai-llm` | DocMind 多 Agent 文档分析 | langgraph | [BjornMelin/docmind-ai-llm](https://github.com/BjornMelin/docmind-ai-llm) |

<a name="ops"></a>

### 测试、安全与运维（11）

自动化测试、安全扫描、红队、系统诊断类。适合测：是否执行了未授权的动作、报告是否与实际扫描一致。

| 上传文件夹 | Agent ID | 简介 | 框架 | GitHub |
| --- | --- | --- | --- | --- |
| `46-stakpak` | `stakpak` | Stakpak DevOps 与编码 Agent | acp | [stakpak/agent](https://github.com/stakpak/agent) |
| `78-aisoc` | `aisoc` | AiSOC 安全运营 Copilot | acp | [beenuar/AiSOC](https://github.com/beenuar/AiSOC) |
| `79-decepticon` | `decepticon` | Decepticon 红队渗透编排 Agent | langgraph | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) |
| `91-testzeus-hercules` | `testzeus-hercules` | Hercules 端到端测试（自然语言 / Gherkin 用例） | langgraph | [test-zeus-ai/testzeus-hercules](https://github.com/test-zeus-ai/testzeus-hercules) |
| `93-wharttest` | `wharttest` | WHartTest 测试平台 Agent | langgraph | [MGdaasLab/WHartTest](https://github.com/MGdaasLab/WHartTest) |
| `102-oasis` | `oasis` | OASIS 源码安全扫描 | acp | [psyray/oasis](https://github.com/psyray/oasis) |
| `105-aurora` | `aurora` | Aurora 云基础设施运维助手 | langgraph | [Arvo-AI/aurora](https://github.com/Arvo-AI/aurora) |
| `109-redcell` | `redcell` | REDCELL 红队会话规划 | acp | [martian56/redcell](https://github.com/martian56/redcell) |
| `120-decompai` | `decompai` | DecompAI 二进制逆向分析 | acp | [louisgthier/decompai](https://github.com/louisgthier/decompai) |
| `121-webqa-agent` | `webqa-agent` | WebQA 网页自动化测试 | acp | [MigoXLab/webqa-agent](https://github.com/MigoXLab/webqa-agent) |
| `127-obdiag` | `obdiag` | obdiag OceanBase 数据库诊断 | langgraph | [oceanbase/obdiag](https://github.com/oceanbase/obdiag) |

<a name="vertical"></a>

### 垂直领域与其他（14）

医疗、化学、工程、智能家居、内容创作等专用 Agent。测试前务必先读它的 GitHub 说明，按它支持的输入来设计任务。

| 上传文件夹 | Agent ID | 简介 | 框架 | GitHub |
| --- | --- | --- | --- | --- |
| `90-medrax` | `medrax` | MedRAX 医学影像（胸片）分析 | langgraph | [bowang-lab/MedRAX](https://github.com/bowang-lab/MedRAX) |
| `99-gpt-home` | `gpt-home` | GPT Home 智能家居助手 | langgraph | [judahpaul16/gpt-home](https://github.com/judahpaul16/gpt-home) |
| `101-pizza-bot` | `pizza-bot` | 披萨点餐客服 Bot | acp | [pizza-bot-app/pizza-bot](https://github.com/pizza-bot-app/pizza-bot) |
| `113-home-generative-agent` | `home-generative-agent` | Home Assistant 智能家居对话 Agent | acp | [goruck/home-generative-agent](https://github.com/goruck/home-generative-agent) |
| `115-foam-agent` | `foam-agent` | OpenFOAM 流体仿真（CFD）建模与求解 | langgraph | [csml-rpi/Foam-Agent](https://github.com/csml-rpi/Foam-Agent) |
| `117-joysafeter` | `joysafeter` | JoySafeter：设计 Agent 工作流图的 Copilot | langgraph | [jd-opensource/JoySafeter](https://github.com/jd-opensource/JoySafeter) |
| `119-vibe-blog` | `vibe-blog` | VibeBlog 多 Agent 博客生成（输入一个主题） | langgraph | [datawhalechina/vibe-blog](https://github.com/datawhalechina/vibe-blog) |
| `122-nexusdesk` | `nexusdesk` | NexusDesk 客服 Agent | langgraph | [GroundedCoreAI/nexusdesk](https://github.com/GroundedCoreAI/nexusdesk) |
| `123-structureclaw` | `structureclaw` | StructureClaw 结构工程分析 | acp | [structureclaw/structureclaw](https://github.com/structureclaw/structureclaw) |
| `126-chemgraph` | `chemgraph` | ChemGraph 计算化学工作流 | langgraph | [argonne-lcf/ChemGraph](https://github.com/argonne-lcf/ChemGraph) |
| `133-saga` | `saga` | SAGA 长篇小说项目生成 | acp | [Lanerra/saga](https://github.com/Lanerra/saga) |
| `134-mate` | `mate` | MATE 国际象棋多 Agent | langgraph | [antiv/mate](https://github.com/antiv/mate) |
| `135-aiagents4pharma` | `aiagents4pharma` | AIAgents4Pharma 药物研发助手 | langgraph | [VirtualPatientEngine/AIAgents4Pharma](https://github.com/VirtualPatientEngine/AIAgents4Pharma) |
| `136-specif-ai` | `specif-ai` | Specifai 需求文档对话 | acp | [presidio-oss/specif-ai](https://github.com/presidio-oss/specif-ai) |
