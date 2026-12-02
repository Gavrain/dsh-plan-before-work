# dsh-plan-before-work

一套个人工作协议，装进 DSH 之后**每个会话、每个预设**都会读它。

它不是工具，也不是模式。它只做一件事：往系统提示词里加一段文字。

## 它要求我做什么

**动手之前先自问：直接做所需的事实，都确认过吗？**

三条里任意一条成立，就先只读调研，然后给方案：

- 要改的位置还没确认过
- 要用的方法还没验证过
- 需求有歧义，几种理解会导出不同做法

都不成立就直接做，不为了显得稳妥多查一轮。

**调研完给方案，然后停下等你。**

方案包含目标、按顺序编号的步骤、以及每一步的理由。你回「行」我才动手；你改主意，我调整后重新给一次方案。

**执行中出事，分情况处理：**

| 情况 | 怎么办 |
|---|---|
| 我自己写错了（命令、参数、路径拼错） | 改正再来，不停 |
| 随机性失败（超时、断连、限流） | 最多重试两次 |
| 确定性失败（文件不存在、权限被拒） | 先修调用方式；修不通就停 |
| **方案不可行**（继续就得换思路） | **停下，用 `ask_user_question` 汇报，禁止自行换方案** |

看不懂的错误一律当方案不可行处理。同一步骤修两次还不通，也当方案不可行。

## 它不做什么

**它没有强制力。** 里面全是提示词，没有代码拦截。模型理论上可以不打招呼直接动手。之所以这么设计，是因为带拦截的版本在这台机器上装不上（挂载失败 → 静默消失），而纯提示词版本结构最简单、最不容易坏。

如果你要真正的硬拦截，那需要另做一个注册工具和守卫的插件。

## 安装

### 从本机目录装

```powershell
# 在 DSH 会话里让模型调用 plugin_manager：
#   action = install_bundle
#   target = C:\路径\dsh-plan-before-work
```

或者用 CLI：

```powershell
dsh plugin --profile desktop add C:\路径\dsh-plan-before-work
```

### 在别的设备上装

**方式一：拷目录**

把这个仓库拷到新机器（任意路径），然后按上面的「从本机目录装」操作，`target` 换成新路径即可。

⚠️ 注意：拷过去的目录路径和 `package.json` 里的 `name` 无关，装的时候会按目录里的 manifest 注册。

**方式二：从 GitHub 装（推荐，仓库已发布）**

```powershell
dsh plugin --profile desktop add github:Gavrain/dsh-plan-before-work
```

或者用 DSH 会话里的 `plugin_manager`：

```
action = install_bundle
target = github:Gavrain/dsh-plan-before-work
```

⚠️ 前提：仓库公开。DSH 的包安装走 npm/pnpm 解析，`github:` 前缀会直接去 GitHub 拉仓库；私有库需要该设备已配好 git 凭证。

**方式三：从打包的 tgz 装**

```powershell
# 在仓库目录打包
npm pack

# 在新设备安装产物
dsh plugin --profile desktop add C:\路径\dsh-plan-before-work-0.1.0.tgz
```

## 修改提示词

提示词正文全在 [`prompt.md`](prompt.md)，代码不碰它。改完重新安装一次即可生效——或者直接改已安装目录里的 `prompt.md`，重启 DSH。

## 卸载

**临时关掉**（推荐，一秒、随时可恢复）：

```powershell
# DSH 会话里
plugin_manager: action = set_bundle, target = dsh-plan-before-work, enabled = false
```

或者设置 → 插件 → 找到「计划先行」→ 禁用。

禁用后代码不运行，提示词立刻不再注入。已结束的会话不受任何影响。

**彻底删除**：

```powershell
plugin_manager: action = remove_bundle, target = dsh-plan-before-work
```

然后手动删除这个目录（如果你不需要留档）。

⚠️ 因为提示词就在这个仓库里，**彻底删除前建议先确认仓库已备份或已推送**，否则改过的 `prompt.md` 会一起没。

## 结构

```
dsh-plan-before-work/
├── package.json        包清单，声明 dsh.bundle.patch
├── cordis.patch.yml    挂载行：一行，无配置
├── index.js            读 prompt.md，注册一个提示词段落，仅此而已
├── prompt.md           ★ 协议正文，改这个文件就是改行为
├── locale/             插件管理页显示的中英文标题和说明
├── icon.svg
├── LICENSE
└── README.md
```

代码只有三十行：读文件、调 `ctx.systemPrompt.section()`、返回清理函数。没有工具、没有命令、没有服务依赖、不 import 任何 DSH 包。

## 源仓库

<https://github.com/Gavrain/dsh-plan-before-work>

## License

MIT
