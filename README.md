# uni-app 学习 Demo（Vue 3 + Vite）

一个可以直接跑起来、边改边学的 uni-app 小项目。**8 个页面**覆盖列表渲染、表单、本地存储、网络请求、路由传参、组件、条件编译和页面生命周期。支持编译为 **H5**、**微信小程序**和 **App 运行资源**。

![首页](docs/images/01-home.jpg)

## 这个 Demo 能学到什么

| 页面 | 路由 | 主要知识点 | 对应教程 |
| --- | --- | --- | --- |
| 首页 | `pages/index/index`（tabBar） | 页面布局、`switchTab` / `navigateTo`、easycom 组件 | [02 项目结构](docs/02-项目结构.md) |
| 待办清单 | `pages/todo/todo`（tabBar） | `v-for`、`v-model`、本地存储、下拉刷新、`showModal` | [04 数据与本地存储](docs/04-数据与本地存储.md) |
| 网络请求 | `pages/request/request` | `uni.request`、loading / 成功 / 失败 / 重试 | [05 网络请求](docs/05-网络请求.md) |
| 常用组件 | `pages/ui/ui` | `swiper`、表单控件、`showToast` / `showModal` / `showActionSheet` | [06 组件与条件编译](docs/06-组件与条件编译.md) |
| 路由传参 | `pages/detail/detail` | URL 传参、`onLoad(options)`、`navigateBack`、页面栈 | [03 页面与路由](docs/03-页面与路由.md) |
| 我的 | `pages/mine/mine`（tabBar） | `getSystemInfoSync`、条件编译、本地存储管理 | [06 组件与条件编译](docs/06-组件与条件编译.md) |
| 热更新 | `pages/update/update` | wgt 版本检查、下载、安装、重启 | [10 热更新](docs/10-热更新.md) |
| 倒计时与生命周期 | `pages/countdown/countdown` | 倒计时、暂停和恢复、`onShow` / `onHide` / `onUnload` | [11 Trellis 实战](docs/11-Trellis实战.md) |

## 快速开始

环境要求：**Node.js 18+**（本项目用 v22.14.0 验证）、npm。

```bash
cd uniapp-tutorial
npm install
npm run dev:h5
```

终端出现 `Local: http://localhost:5173/` 后，浏览器打开这个地址即可。首次 `npm install` 大约 2 分钟（535 个包）。

> 页面默认带 3 条示例待办；你新增、勾选、删除的内容会写进浏览器 localStorage，刷新不会丢。

## 多端运行

### H5（最快，先跑这个）

```bash
npm run dev:h5      # 开发模式，热更新
npm run build:h5    # 生产构建，产物在 dist/build/h5
```

### 微信小程序

```bash
npm run dev:mp-weixin    # 监听编译，产物在 dist/dev/mp-weixin
# 或
npm run build:mp-weixin  # 一次性构建，产物在 dist/build/mp-weixin
```

然后打开**微信开发者工具 → 导入项目**，目录选择上面的 `dist/dev/mp-weixin`（或 `dist/build/mp-weixin`）。AppID 可以先用「测试号」，或填自己的小程序 AppID（也可以改 `src/manifest.json` 里的 `mp-weixin.appid`）。

> 注意：开发者工具导入的是**编译产物目录**，不是项目根目录。改代码后由 `dev:mp-weixin` 自动重新编译。

### App（Android APK）

CLI 不能直接产出 APK：用 **HBuilderX** 导入本项目 → 登录 DCloud 账号（需绑定手机号）并获取 AppID → `发行 → 原生App-云打包`，证书选「云端证书」。

云打包成功后，APK 保存在本地：

```
unpackage/release/apk/uniapp-tutorial-1.0.0.apk
```

包名 `com.demo.uniapptutorial`、版本 `1.0.0 (100)`、约 14 MB、仅 arm64-v8a，SHA-256 见 [09 章](docs/09-安卓App打包.md#0-本次实际产物)。完整步骤、图标路径的坑、CLI 打包命令和真实报错见 **[09 安卓 App 打包](docs/09-安卓App打包.md)**。

装好 APK 后想不发版就改界面？见 **[10 热更新](docs/10-热更新.md)**：本仓库已内置「检查更新」页和 wgt 示例。

热更新的最小闭环只有 5 步：

1. 改前端代码，把 `src/manifest.json` 的 `versionName` 从 `1.0.0` 升到 `1.0.1`；
2. 用 HBuilderX CLI 导出 `unpackage/release/uniapp-tutorial-1.0.1.wgt`；
3. 把 wgt 和 `version.json` 放到同一个 HTTPS 目录；
4. App 里「检查更新 → 下载并安装」，`plus.runtime.install` 完成后自动重启；
5. 重启后 `plus.runtime.getProperty().version` 变成 `1.0.1`，新资源生效。

完整时序图、`version.json` 字段、CLI 命令、真机实测截图和踩坑记录都在 **[10 热更新](docs/10-热更新.md)**。

## 页面地图

```mermaid
flowchart LR
  Home["首页<br/>pages/index/index"] -->|switchTab| Todo["待办<br/>pages/todo/todo"]
  Home -->|switchTab| Mine["我的<br/>pages/mine/mine"]
  Home -->|navigateTo| Request["网络请求<br/>pages/request/request"]
  Home -->|navigateTo| UI["常用组件<br/>pages/ui/ui"]
  Home -->|navigateTo 带参数| Detail["路由传参<br/>pages/detail/detail"]
  Home -->|navigateTo| Countdown["倒计时<br/>pages/countdown/countdown"]
  Countdown -->|navigateTo| Detail
  Countdown -->|navigateBack| Home
  Detail -->|从倒计时进入后返回| Countdown
  Request -->|navigateBack| Home
  UI -->|navigateBack| Home
  Detail -->|从首页进入后返回或回首页| Home
```

## 目录结构

```
uniapp-tutorial/
├── index.html                 # H5 入口 HTML
├── vite.config.js             # Vite 配置（uni 插件）
├── package.json               # 依赖与脚本
├── docs/                      # 中文教程 + 截图
├── static/                    # 云打包用的图标副本（按项目根解析）
│   └── app/icon-{72,96,144,192}.png
└── src/
    ├── main.js                # Vue 3 应用入口（createSSRApp）
    ├── App.vue                # 应用生命周期 + 全局样式
    ├── pages.json             # ★ 路由 / tabBar / 全局窗口样式
    ├── manifest.json          # 应用名称、平台配置、appid
    ├── uni.scss               # 全局 SCSS 变量
    ├── static/                # 静态资源（tabBar 图标、App 图标）
    │   └── app/               # Android 图标 72/96/144/192 + 1024 主图
    ├── components/
    │   └── demo-card/demo-card.vue   # easycom 自定义组件
    ├── utils/
    │   └── updater.js          # wgt 热更新：检查 / 下载 / 安装
    └── pages/                 # 每个页面一个文件夹 + 一个 .vue
        ├── index/index.vue
        ├── todo/todo.vue
        ├── request/request.vue
        ├── ui/ui.vue
        ├── detail/detail.vue
        ├── update/update.vue  # 检查更新页
        ├── countdown/countdown.vue
        └── mine/mine.vue
```

## 学习路线（建议按顺序）

1. **先跑起来**：`npm run dev:h5`，按页面列表体验各个示例。
2. [01 快速开始](docs/01-快速开始.md)：环境、安装、两条开发命令的区别。
3. [02 项目结构](docs/02-项目结构.md)：`pages.json`、`manifest.json`、`App.vue`、`main.js` 各自管什么。
4. [03 页面与路由](docs/03-页面与路由.md)：5 个跳转 API、传参为什么要 `encodeURIComponent`。
5. [04 数据与本地存储](docs/04-数据与本地存储.md)：跟着待办页学 `data` / `computed` / `v-model` / 存储。
6. [05 网络请求](docs/05-网络请求.md)：`uni.request` 的 success / fail 到底谁管 4xx。
7. [06 组件与条件编译](docs/06-组件与条件编译.md)：easycom、自定义组件、`#ifdef`、rpx。
8. [07 打包与多端运行](docs/07-打包与多端运行.md)：构建产物、微信开发者工具、H5 部署。
9. [08 常见问题](docs/08-常见问题.md)：跑不起来时先查这里。
10. [09 安卓 App 打包](docs/09-安卓App打包.md)：HBuilderX 云打包出 APK、图标、证书与排错。
11. [10 热更新](docs/10-热更新.md)：wgt 原理、版本接口、HBuilderX 导出、真机验证与生产清单。
12. [11 Trellis 实战](docs/11-Trellis实战.md) 用倒计时 Demo 练习从建任务、规划和验证到归档。

## 命令一览

| 命令 | 作用 | 产物 / 地址 |
| --- | --- | --- |
| `npm run dev:h5` | H5 开发服务器（热更新） | `http://localhost:5173/` |
| `npm run build:h5` | H5 生产构建 | `dist/build/h5/` |
| `npm run dev:mp-weixin` | 微信小程序监听编译 | `dist/dev/mp-weixin/` |
| `npm run build:mp-weixin` | 微信小程序生产构建 | `dist/build/mp-weixin/` |
| `npm run dev:app` | App 资源监听编译（不含 APK） | `dist/dev/app/` |
| `npm run build:app` | App 资源生产构建（不含 APK） | `dist/build/app/` |

## 技术栈与版本

- uni-app `3.0.0-5030420261029002`（Vue 3 编译器 5.34，Vite 体系）
- Vue `^3.4.21`、Vite `5.2.8`
- 验证环境：macOS + Node v22.14.0 + npm 10.9.2

## 本项目已验证

- `npm run dev:h5` 启动成功。原有页面的验证见各章节，倒计时的验收记录见 [11 Trellis 实战](docs/11-Trellis实战.md)。
- 待办新增 / 勾选 / 删除 / 筛选，整页刷新后数据仍在（本地存储生效）；
- 请求页：JSONPlaceholder 返回 200 并渲染 6 条；「模拟 404」显示错误态与重试按钮；
- `npm run build:h5` 成功（约 412 KB）；
- `npm run build:mp-weixin` 成功，`app.json` 含页面与 tabBar 配置，图标已一并输出。
- `manifest.json` 已补全 App（Android）配置与图标；`npm run build:app` 能产出 `dist/build/app` 运行资源；
- **Android APK 已实际云打包成功**：`unpackage/release/apk/uniapp-tutorial-1.0.0.apk`（14.8 MB，SHA-256 `d384253a…8e7a25`）；已校验签名、包名 `com.demo.uniapptutorial`、版本 `1.0.0 (100)`、内置 `assets/apps/__UNI__1A79A81/www` 资源完整；
- **已用 adb 装进真机**（Redmi Turbo 3 / Android 14）：首页、待办、我的切换正常，网络请求返回 200，`uniPlatform = app`；真机截图见 [09 章](docs/09-安卓App打包.md#0-本次实际产物)。
- **wgt 热更新已真机跑通**：HBuilderX 5.34 基座从 `1.0.0` 检查到 `1.0.1`，下载 345 KB 的 wgt 后安装并自动重启，更新页显示「本地 1.0.1 · 远端 1.0.1」，首页出现「热更新已生效」标记；流程见 [10 章](docs/10-热更新.md)。

## 声明

仅用于学习演示。网络请求使用公开接口 [JSONPlaceholder](https://jsonplaceholder.typicode.com/)，请勿在生产项目里依赖它。
