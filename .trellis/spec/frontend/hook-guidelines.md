# 生命周期与平台分支

- 应用级启动、前后台行为放在 [App.vue](../../../src/App.vue) 的 `onLaunch`、`onShow` 和 `onHide`。
- 页面首次进入时，用 `onLoad` 读取路由参数或发起初始请求。每次页面重新显示都要更新的数据放在 `onShow`。[详情页](../../../src/pages/detail/detail.vue) 在 `onLoad` 读取 query，[我的页](../../../src/pages/mine/mine.vue) 在 `onShow` 重新读取昵称和待办数量。
- 下拉刷新的页面需要同时在 [pages.json](../../../src/pages.json) 开启 `enablePullDownRefresh`，并在处理结束后执行 `uni.stopPullDownRefresh()`。参考 [待办页](../../../src/pages/todo/todo.vue) 的 `onPullDownRefresh`。
- 公共路径使用 `uni.*`。触及浏览器、微信或原生 App 独有接口时，用 uni-app 条件编译限定平台，并检查其余目标的代码路径。模板使用 HTML 注释形式的 `#ifdef`，[我的页](../../../src/pages/mine/mine.vue) 展示了 `H5`、`MP-WEIXIN`、`APP-PLUS` 三种分支。脚本用 JS 注释形式，可参考 [首页](../../../src/pages/index/index.vue) 的 `readHotVersion` 和 [updater.js](../../../src/utils/updater.js) 的 `getAppInfo`。

## 页面定时器

- 周期刷新由页面持有，隐藏和卸载时清理。再次显示时先同步当前值，再按业务状态恢复刷新。启动逻辑检查已有定时器，避免重复刷新。
- 隐藏期间仍要流逝的倒计时保存截止时间，以 `Math.max(0, deadlineMs - Date.now())` 计算剩余毫秒。手动暂停先同步并冻结剩余时间，继续时据此设置新截止时间。
- 验证暂停后等待、切到下一页再返回、隐藏期间到时，以及退出重进的初始状态。实现见 [倒计时页](../../../src/pages/countdown/countdown.vue) 的 `startRefresh`、`stopRefresh` 和 `syncRemaining`。
