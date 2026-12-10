# Journal - candy (Part 1)

> AI development session journal
> Started: 2026-11-22

---



## Session 1: 初始化 Trellis 和 uni-app 前端规范
<!-- trellis-session: v=2 fp=4053a966f393e9e4 -->

**Date**: 2026-11-22
**Task**: 初始化 Trellis 和 uni-app 前端规范
**Branch**: `main`

### Summary

使用 Trellis 0.6.17 为单仓库配置 Codex，并根据 Vue 3 + Vite 教学示例建立前端规范。

### Main Changes

- 规范覆盖导航、组件样式、生命周期、本地数据、请求、wgt 更新和多端验证。

### Git Commits

(No commits - planning session)

### Testing

- [OK] H5、微信小程序与 App 资源构建通过；Codex 提示钩子脚本的任务绑定和清理通过本地测试。

### Status

[OK] **Completed**


## Session 2: 倒计时 Demo 与 Trellis 实战教程
<!-- trellis-session: v=2 fp=88ea728b33b395fa -->

**Date**: 2026-11-22
**Task**: 倒计时 Demo 与 Trellis 实战教程
**Branch**: `codex/countdown-demo`

### Summary

按 Trellis 完成任务规划、实施、检查、规范更新与归档，并交付倒计时页面及中文实战教程。

### Main Changes

- 从首页进入倒计时，演示页面隐藏和再次显示时如何按截止时间校准。
- README 和第 11 章链接到任务产物、规范与会话记录。

### Git Commits

| Hash | Message |
|------|---------|
| `3421cb10d6b7a150dfcb00d0cc44a7ade74f8eb1` | feat: add countdown demo and Trellis walkthrough |

### Testing

- [OK] H5 Chrome 验证时长、暂停、继续、重置、切页回显、到时重开和退出重进。
- [OK] H5、微信小程序和 App 资源构建通过。微信小程序和 App 验证覆盖编译及路由产物。

### Status

[OK] **Completed**
