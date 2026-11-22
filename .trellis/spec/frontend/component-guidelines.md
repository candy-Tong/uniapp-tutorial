# 组件与样式

- 页面沿用 Vue 单文件组件的 `<template>`、选项式 `<script>` 和 `<style scoped>`。跟随所在页面的 `data`、`computed`、`methods` 组织，保留教程引用的示例结构。组件用 `view`、`text`、`button`、`input` 等 uni-app 内置标签，可参考 [常用组件页](../../../src/pages/ui/ui.vue)。
- 可复用的界面放在 `src/components/<name>/<name>.vue`。目前 [pages.json](../../../src/pages.json) 开启 easycom 自动扫描。[demo-card.vue](../../../src/components/demo-card/demo-card.vue) 声明带类型和默认值的 props，通过 `emits: ['click']` 通知父页面，并用默认 slot 承载附加内容。[首页](../../../src/pages/index/index.vue) 直接用 `<demo-card>` 传值、传 slot 和绑定事件。
- 布局优先复用 [App.vue](../../../src/App.vue) 中的共享类，例如 `.page-body`、`.card` 和 `.btn`。页面专有样式留在 scoped 样式块内。随屏宽缩放的尺寸沿用 `rpx`，保留 `.page-body` 的 H5 最大宽度限制。
