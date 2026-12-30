---
title: 2026 年 - 又折腾了一年
date: '2026-12-30 00:02:00'
categories:
  - summary
tags:
  - summary
---

# 2026 年 - 又折腾了一年

去年写总结时，还只觉得 AI 能接管一部分编码工作。到今年，好像已经没什么活是不能扔给它干的了。

## AI

非上班时间的 [vibe coding](https://vibefriends.com/usage/2026/s/5vDfV3a57eu?v=1gi39ej2sa7) 烧了 2,023 亿 token，按 API 价算 13 万多刀，一年里 356 天都有记录。

工具换得很勤：1 月 Codex，2 到 5 月 Claude Code（中间 Claude 账号被封过，折腾了一阵），6 到 8 月 OpenClaw，9 月回到 Codex，最近又用回 Antigravity 配 Gemini Neon。模型试了 56 个，花得最多的还是 GPT-5.5。

<div class="img-row">
<img src="/imgs/summary/2026/vibe-01.jpg" alt="vibe-01" />
<img src="/imgs/summary/2026/vibe-02.jpg" alt="vibe-02" />
<img src="/imgs/summary/2026/vibe-04.jpg" alt="vibe-04" />
<img src="/imgs/summary/2026/vibe-05.jpg" alt="vibe-05" />
</div>

用得越久，越觉得外围那些 `harness` 没太大意思。年初还得靠写一堆 `skill` 才能搞定的事，比如解 PR 冲突，现在我全删了，模型自己就会，写多了反而碍事，`skill` 越短越好。

上半年大家扎堆卷 ADE，一个个做得差不多，不少花活底层模型更新一次就被吃掉了。现在都在卷常驻的 Personal Agent，OpenAI Dots、Meta Muse、n8n Nod、DeepSeek SuperAgent、GitHub Agentic Workflows 全往这个方向跑。按这个节奏，明年大概轮到多人协作了。

还有件事不用等以后，现在所有人就已经是开发者了。有想法、能把需求说清楚，谁都能自己搓出东西来。

<img src="/imgs/summary/2026/agent-arch.jpg" alt="Always-on Agent 架构图" />

## 视频

今年在 B 站（[撑伞君desu](https://space.bilibili.com/18153635)）发了 75 个视频，拿了 9.2 万播放。最高的一条是 2 月那个旧手机部署 OpenClaw，破了 1 万；下半年主要是硬件和开源项目的短视频，年底还做了两个 Bilibili Toy。

做视频的过程基本是 AI 在干，写稿、配音到剪辑都快得离谱，几乎用不着人。

## 博客

博客今年写得少，只记了 5 篇折腾笔记，主要是 PVE、OpenWrt 旁路由和 iOS 27 PWA 兼容这些坑。

主题重做成了米白极简风，发布也换成了 GitHub Pages 官方工作流。

## 开发

老项目涨得比预期的多。[`cloudflare_temp_email`](https://github.com/dreamhunter2333/cloudflare_temp_email) 从去年底的 4k star 涨到了 12k 多，[`chatgpt-tarot-divination`](https://github.com/dreamhunter2333/chatgpt-tarot-divination) 也过了 1k。

今年也有好几个第一次：

- 往 Chrome 商店发了自己的第一个插件 [`browser-bridge-cli`](https://github.com/dreamhunter2333/browser-bridge-cli)
- 2 月收到第一笔 Google AdSense 打款
- 靠开源项目拿到 OpenAI 和 Claude 的 6 个月订阅（不过两边都没续上，Claude 账号后来还被封了）

<div class="img-row">
<img src="/imgs/summary/2026/git-wrapped.jpg" alt="git-wrapped" />
<img src="/imgs/summary/2026/adsense.jpg" alt="adsense" />
<img src="/imgs/summary/2026/openai-oss.jpg" alt="openai-oss" />
</div>

新东西没立什么大目标，哪里用着不顺手就自己搓一个。下半年一直在研究 `pi` 生态，做了多机控制台 [`pi-fleet-console`](https://github.com/dreamhunter2333/pi-fleet-console) 和常驻 Agent [`awsl-pi-bot`](https://github.com/awsl-project/awsl-pi-bot)；平时也写了浏览器桥接、网页版远程桌面 [`awsl-remotex`](https://github.com/dreamhunter2333/awsl-remotex) 和本地语音输入 [`awsl-audio-input`](https://github.com/awsl-project/awsl-audio-input)。主力语言切到了 TypeScript，去年我还在说钟爱 Python。

## 硬件

叠国补和消费券 7224 买了 Mac mini M6 当主力机，M4 退到二线；掌机百亿补贴 2808 入手了 Switch 2。

HomeLab 还是那台 48G 的 PVE，年初治好了备份 NAS 导致硬盘不休眠的老毛病，后来用 Ansible、OpenTofu 和 Helm 把一部分运维写成了代码。

<div class="img-row">
<img src="/imgs/summary/2026/mac-mini.jpg" alt="mac-mini" />
<img src="/imgs/summary/2026/switch2.jpg" alt="switch2" />
</div>

## 生活

10 月 6 日和老婆去苏州看了许嵩演唱会，人生第一次看演唱会。今年 QQ 音乐听得最多的也是他的《安泊猜想》，27 小时 40 分钟。

<div class="img-row">
<img src="/imgs/summary/2026/concert-suzhou.jpg" alt="concert-suzhou" />
<img src="/imgs/summary/2026/concert-suzhou-2.jpg" alt="concert-suzhou-2" />
</div>

平时也出门走了两趟：5 月去了贵州荔波小七孔，10 月去了长沙和张家界，橘子洲头的雨下得很大。

<div class="img-row">
<img src="/imgs/summary/2026/changsha.jpg" alt="changsha" />
<img src="/imgs/summary/2026/zhangjiajie.jpg" alt="zhangjiajie" />
</div>

游戏今年买了《影之刃零》。新番追了《相反的你和我》《躲在超市后门抽烟的两人》《穹庐下的魔女》《主播女孩重度依赖》，剧场版补了《鬼灭之刃 无限城篇》《电锯人 蕾塞篇》《罗小黑战记2》。

11 月 15 日熬夜看完了 S16 决赛，从晚上一直看到凌晨，看完天都亮了，看着太阳升起来，BLG 一穿四个 LCK 队拿下冠军，看得很爽。

<div class="img-row">
<img src="/imgs/summary/2026/blg.jpg" alt="blg" />
<img src="/imgs/summary/2026/qqmusic.jpg" alt="qqmusic" />
</div>

## 2027

明年想少折腾点没必要的东西，多打游戏。最后祝大家新年快乐，Hello 2027。

<img src="/imgs/summary/2026/end.jpg" alt="HELLO WORLD (2027)" width="360" />

<sub>图：《HELLO WORLD》（2019），故事设定在 2027 年的京都。</sub>
