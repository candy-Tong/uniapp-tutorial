# 目录与路由

- 页面放在 `src/pages/<name>/<name>.vue`，并在 [src/pages.json](../../../src/pages.json) 登记路径和页面选项。该文件的首个页面是默认入口，`tabBar.list` 定义首页、待办和我的三个 tab。
- tab 页面通过 `uni.switchTab` 打开，普通页面通过 `uni.navigateTo` 打开。添加入口时参考 [首页](../../../src/pages/index/index.vue) 的 `goTab`、`goPage` 和 `open`。
- 对普通页 URL 中的中文和其他特殊字符使用 `encodeURIComponent`。目标页通过 `onLoad(options)` 读取参数。路由传参示例在 [详情页](../../../src/pages/detail/detail.vue) 中用 `safeDecode` 处理解码失败，直接打开页面后无法返回时用 `switchTab` 回首页。
- 界面和 tabBar 资源放在 `src/static/`。更新安卓打包图标时，同时维护 `src/static/app/` 和仓库根目录的 `static/app/` 中对应的尺寸。图标路径以 [src/manifest.json](../../../src/manifest.json) 和 [安卓打包教程](../../../docs/09-安卓App打包.md#5-配置-app-图标已准备好) 为准。
