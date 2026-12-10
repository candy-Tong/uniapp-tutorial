# 11 Trellis 实战：倒计时 Demo 的开发与归档

这一章以本仓库的「倒计时与生命周期」为例。你可以先体验页面，再打开真实的 Trellis 任务文件，看看需求、代码和验证是怎么对应的。前端用的是项目原有的 uni-app、Vue 3 和 Vite，Trellis 使用仓库已配置的 0.6.17。

```mermaid
flowchart LR
  Plan["规划并确认验收"] --> Build["读取规范并实施"]
  Build --> Verify["审查与运行验证"]
  Verify --> Spec["更新可复用的规范"]
  Spec --> Commit["提交工作"]
  Commit --> Archive["归档任务并记录会话"]
```

## 先体验 Demo

在仓库根目录运行：

```bash
npm run dev:h5
```

用浏览器打开终端给出的地址，从首页「学习路线」打开 **倒计时与生命周期**。

1. 页面初始显示 `00:30`。选 10 秒后点击「开始」，观察剩余时间。
2. 点击「暂停」，等待两秒。时间应保持在暂停时的数值。点击「继续」，从剩余时间接着计。
3. 点击「重置」。页面应回到当前选中的时长。等一次倒计时结束后，验证 `00:00` 和「重新开始」。
4. 选 30 秒并开始，点「打开路由示例」，等几秒，再点详情页上的「返回上一页」。倒计时应反映在详情页度过的时间。
5. 从倒计时页返回首页，再次进入。页面应恢复为默认 30 秒。

## 1. 建立上下文并创建任务

在 Codex 打开仓库后，可以直接描述需求。需要手动加载 Trellis 上下文时，使用 `$trellis-start`。下面的只读命令也适合自己查看：

```bash
python3 .trellis/scripts/get_context.py
python3 .trellis/scripts/get_context.py --mode phase
python3 .trellis/scripts/get_context.py --mode packages
python3 .trellis/scripts/task.py list
```

`get_context.py` 汇总身份、Git 与任务状态。Phase 模式显示阶段索引，Packages 模式列出规范层。本仓库是单应用，当前规范层是 `frontend`。

这次用户要求新增 Demo、走完整流程并交付教程。我们建了一个 Trellis 任务来保存需求、上下文和检查结果。建任务的命令和实际 slug 如下。每次新建练习时为它换一个唯一的 slug，Trellis 会自动加日期前缀。

```bash
python3 .trellis/scripts/task.py create '倒计时 Demo 与 Trellis 实战教程' \
  --slug countdown-demo \
  --description '新增跨端倒计时页面，并用实际任务记录讲解 Trellis 从规划到归档的流程'
```

这次生成的目录是 `.trellis/tasks/11-22-countdown-demo/`，初始状态是 `planning`。在提供会话身份的 Codex 环境中，任务可以同时成为当前会话的任务。状态由 `task.json` 保存，可以运行 `task.py current --source` 查看绑定到了哪里。同一仓库的其他会话可以跟进各自的任务。

## 2. 规划时把需求写成可验收的行为

这次使用 `trellis-brainstorm`，先读 [现有页面配置](../src/pages.json)、[首页导航](../src/pages/index/index.vue) 和前端规范，再把方案写进任务。规划完成后，由用户审阅并确认，再进入实施。三个文件分别回答三个问题：

| 文件 | 读它时关心什么 | 本次倒计时 Demo 的例子 |
| --- | --- | --- |
| [`prd.md`](../.trellis/tasks/archive/2026-11/11-22-countdown-demo/prd.md) | 做什么，怎样算完成 | 默认 30 秒，提供 10／30／60 秒。能暂停、继续、重置，返回后按实际经过时间回显 |
| [`design.md`](../.trellis/tasks/archive/2026-11/11-22-countdown-demo/design.md) | 状态放在哪里，关键行为如何实现 | 页面保存截止时间，隐藏时清理刷新定时器，返回时重算 |
| [`implement.md`](../.trellis/tasks/archive/2026-11/11-22-countdown-demo/implement.md) | 按什么顺序做，如何验证 | 写页面、接路由、实际点击、编译三端、同步教程与规范 |

PRD 里的「切到详情页再回来」是一个可以在浏览器里观察的验收条件。只写「正确处理生命周期」会把「应该继续计时还是暂停」留给实现者猜测。

### 给实施与检查准备上下文

任务用 `implement.jsonl` 为实施角色列出需要阅读的规范，用 `check.jsonl` 为检查角色列出需要核对的规范。每行是一条文件路径和用途。本次两份清单各有四项，分别覆盖目录路由、组件样式、生命周期和多端验证。

下面以其中一项为例。在任务处于活跃目录时使用这组命令：

```bash
TASK=.trellis/tasks/11-22-countdown-demo
SPEC=.trellis/spec/frontend/hook-guidelines.md
python3 .trellis/scripts/task.py add-context "$TASK" implement "$SPEC" '明确何时开始和清理定时器'
python3 .trellis/scripts/task.py add-context "$TASK" check "$SPEC" '核对隐藏、返回和卸载'
python3 .trellis/scripts/task.py list-context "$TASK"
python3 .trellis/scripts/task.py validate "$TASK"
```

`validate` 检查清单条目和路径。子代理可以按清单加载规范和调研材料。主会话直接实施时，也可以用 `trellis-before-dev` 按 [前端规范索引](../.trellis/spec/frontend/index.md) 找到相关规则。源码位置写进设计或计划，代码由实施者在仓库里读取。

用户确认方案后，用 `python3 .trellis/scripts/task.py start "$TASK"` 将任务状态改为 `in_progress`。这次还在工作分支 `codex/countdown-demo` 上记录了任务分支，方便归档时追溯。

## 3. 实施时让规范具体约束代码

| 改动 | 具体做法 |
| --- | --- |
| 新页面 | [`countdown.vue`](../src/pages/countdown/countdown.vue) 使用选项式 API、uni-app 标签和 scoped 样式，复用公共按钮与卡片类 |
| 路由与入口 | [`pages.json`](../src/pages.json) 注册普通页面，[首页](../src/pages/index/index.vue) 的学习路线通过现有 `open` 调用 `navigateTo` |
| 隐藏与返回 | 从倒计时页打开仓库已有的路由示例，用真实导航触发 `onHide` 和 `onShow` |
| 教学入口 | 更新 [README](../README.md) 的页面表和学习路线，相关章节同步反映运行和构建结果 |

### 倒计时为什么使用截止时间

开始或继续时，用当前时间加上剩余毫秒数得到截止时间。刷新时用 `Math.max(0, 截止时间 - Date.now())` 计算剩余毫秒，再转换成屏幕上的分钟和秒。定时器回调可能晚于计划执行，按截止时间计算能在下一次刷新时补上已流逝的时间。

| 事件 | 刷新定时器 | 剩余时间 |
| --- | --- | --- |
| 开始或继续 | 开始刷新 | 根据新截止时间递减 |
| 用户暂停 | 清理 | 保存当前剩余毫秒，暂停期间保持不变 |
| `onHide` | 清理 | 运行状态保留截止时间 |
| `onShow` | 仍在运行时恢复 | 先立即按截止时间重算，已到期则显示 `00:00` |
| 到时或 `onUnload` | 清理 | 到时显示零，卸载后重新进入会创建新的页面状态 |

页面的这些生命周期由 uni-app 提供。[DCloud 页面生命周期](https://uniapp.dcloud.net.cn/tutorial/page#页面生命周期)

## 4. 检查行为，再验证构建

Trellis 的检查阶段用 PRD 回看交付行为，用 Spec 核对仓库约定。对这次改动，编译能发现页面注册和跨端语法问题。暂停后等待、切页后返回、到时后再开始等行为需要实际操作。

```bash
npm run build:h5
npm run build:mp-weixin
npm run build:app
```

这三条命令默认分别输出到 `dist/build/h5/`、`dist/build/mp-weixin/` 和 `dist/build/app/`。需要保留本地已有产物时，可以附上 `-- --outDir /path/to/temporary-directory`，给每个目标指定不同的临时目录。微信小程序可在输出的 `app.json` 中检查路由。App 命令产出供 HBuilderX 或 App 基座运行的资源。

| 本次实际验证 | 结果 |
| --- | --- |
| H5 本地 Chrome，390 像素宽 | 从首页打开，验证默认值、三个预设、暂停后等待、继续、重置、到时重开和退出重进 |
| H5 实际切页 | 打开详情后返回会补算已用时间并继续刷新。停留到截止时间之后再返回，显示 `00:00` |
| H5 production build | 编译通过，生成 `index.html` 和静态资源 |
| 微信小程序 build | 编译通过。生成的 `app.json` 与源码的 8 条页面路由和 3 条 tabBar 路由一致，并生成倒计时页 WXML |
| App build | 编译通过，运行资源注册了倒计时路由 |

本次 H5 做了浏览器交互验证，微信小程序与 App 的验证覆盖编译和产物检查。本仓库当前的 `package.json` 也没有单独的 lint、typecheck 或 test 脚本。

## 5. 把可复用的规则写回 Spec

本次从倒计时提炼了一条后续页面也能用的约定。页面隐藏和卸载时要清理周期刷新，重现时再根据业务状态恢复。对隐藏期间仍然流逝的倒计时，保存截止时间，回到页面后按时钟重算。这条规则写进 [生命周期与平台分支](../.trellis/spec/frontend/hook-guidelines.md)，方便下一次实现轮询、时钟或倒计时页面时查阅。

具体的 10／30／60 秒是这个 Demo 的产品选择，留在本次 PRD 和源码里。验证过哪些操作、什么时候归档，留在会话日志和任务记录里。

## 6. 提交、归档和跨会话恢复

Trellis 的工作流先由人审阅本次 Git 提交范围，再提交代码、教程和规范。随后归档任务、记录会话。归档会将任务目录移到 `.trellis/tasks/archive/YYYY-MM/`，把 `task.json` 标记为 `completed`，并清理指向该任务的会话绑定。

下面的命令依次查看当前会话绑定、仓库里的活跃任务和归档列表。

```bash
python3 .trellis/scripts/task.py current --source
python3 .trellis/scripts/task.py list
python3 .trellis/scripts/task.py list-archive
```

- 在 Codex 中，工作提交就绪后可以调用 `$trellis-finish-work`，或使用环境提供的对应命令入口。`task.py archive <任务>` 负责移动目录，`add_session.py` 负责写会话日志并关联工作提交。按本仓库的默认设置，这两个脚本会分别提交归档和日志。
- 下次回来，先用 `$trellis-start` 读仓库上下文。还在进行的任务可用 `$trellis-continue` 结合状态和已有产物找到下一步。归档任务可以直接从存档阅读。
- 如果你只是在普通终端看进度，`current --source` 可能没有会话绑定。用 `list` 查仓库里的活跃任务，再让 Codex 接续指定的任务。

本次实战留下了 [任务元数据](../.trellis/tasks/archive/2026-11/11-22-countdown-demo/task.json)、[实施上下文](../.trellis/tasks/archive/2026-11/11-22-countdown-demo/implement.jsonl)、[检查上下文](../.trellis/tasks/archive/2026-11/11-22-countdown-demo/check.jsonl) 和 [开发会话日志](../.trellis/workspace/candy/journal-1.md)。用这几份记录可以从验收条件追到源码、验证和归档。

需要理解收尾技能内部做了什么时，可以在下一个任务的工作提交就绪后，按下面的顺序手动完成同样的操作。先保存工作提交 ID，归档后日志仍关联这个 ID。这里的 `next-demo` 是示例任务名。

```bash
WORK_COMMIT=$(git rev-parse HEAD)
python3 .trellis/scripts/task.py archive next-demo
python3 .trellis/scripts/add_session.py --title '下一次 Demo' \
  --commit "$WORK_COMMIT" --summary '记录完成的变化和验证情况'
git log -3 --oneline
```

## 用你自己的小功能再练一遍

例如，给待办加「只看今天」筛选。用下面这段话开一个新任务：

> 用 Trellis 给待办增加「只看今天」筛选。先检查待办时间字段能否判断日期，给我看范围和验收方式后再实施。验收覆盖已有数据、当天待办和跨天切换，并在完成后记录实际运行过的检查。

审阅时可以问三件事：**用户能观察到什么变化，在已有数据上能否工作，哪些验证已经实际运行**。这三个问题分别对应 PRD、设计和检查记录。[Trellis 中文工作流参考](https://docs.trytrellis.app/zh/start/everyday-use)
