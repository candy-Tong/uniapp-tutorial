# 请求与数据契约

应用业务代码使用 JavaScript，借助 Vue props 声明和运行时判断处理输入。遇到网络响应和 App 更新包时，先确认响应形状和状态，再进入视图更新或安装流程。

## 请求示例

[请求页](../../../src/pages/request/request.vue) 区分 HTTP 状态异常与 `uni.request` 的传输失败。保持以下可观察行为：

1. 在 `success` 中同时确认 HTTP 状态是 2xx 且 `res.data` 为数组，再映射 `id`、`title`、`userId` 和 `completed`。
2. 在 `success` 内处理 404 和其他异常响应，在 `fail` 内处理网络失败。两个错误路径均清空结果并显示错误信息。
3. 在 `complete` 收起加载状态。验证正常列表、模拟 404 和重试。各平台的联网限制见 [网络请求教程](../../../docs/05-网络请求.md)。

## wgt 热更新

- [updater.js](../../../src/utils/updater.js) 从本地 `.env.local` 读取 `VITE_UPDATE_URL`。它指向返回 HTTP 200 的 HTTPS 版本清单。清单必须含 `version`（点分数字版本字符串）和 `url`（wgt 的 HTTPS 地址），可附 `force`（布尔值）和 `note`（说明字符串）。字段定义见 [热更新教程](../../../docs/10-热更新.md#5-versionjson-协议)。
- 更新判断使用当前运行的 wgt 版本（`plus.runtime.getProperty`），以 `compareVersion` 按数值比较各段。核对当前版本、较低版本和跨位数版本，例如 `1.0.10` 高于 `1.0.2`。
- [更新页](../../../src/pages/update/update.vue) 管理检查、错误、下载进度和按钮禁用。原生下载、安装和重启由 [updater.js](../../../src/utils/updater.js) 处理。修改清单字段或安装流程时，同步核对 helper、页面和教程。
