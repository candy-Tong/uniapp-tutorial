# uni-app 前端规范

本仓库是 Vue 3 + Vite 的 uni-app 中文教学 Demo。应用面向 H5、微信小程序和 App。修改示例时沿用当前页面的教学方式，并核对对应教程中的操作步骤和代码片段。

| 何时阅读 | 规范 |
| --- | --- |
| 增加页面、改导航或移动静态资源 | [目录与路由](./directory-structure.md) |
| 改页面模板、复用组件或调整样式 | [组件与样式](./component-guidelines.md) |
| 改初始化、页面回显、下拉刷新或平台条件编译 | [生命周期与平台分支](./hook-guidelines.md) |
| 改待办、昵称或本地缓存 | [页面状态与本地存储](./state-management.md) |
| 改网络请求、远端响应或 wgt 热更新 | [请求与数据契约](./type-safety.md) |
| 选择构建目标、验证交互和更新教程 | [验证与交付](./quality-guidelines.md) |

应用入口是 [src/main.js](../../../src/main.js)，可运行命令以 [package.json](../../../package.json) 为准。教程目录见 [README.md](../../../README.md#学习路线建议按顺序)。
