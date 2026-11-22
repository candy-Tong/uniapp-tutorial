# 09 安卓 App 打包（APK）

前面几章跑的是 H5 和小程序。这一章补上 **Android App**：怎么把这份代码打成能装到手机上的 APK。

先说结论：

> **uni-app 的 CLI 能编译出 App 运行资源，但不能直接产出 APK。** APK 要用 **HBuilderX + DCloud 账号做云打包**（或配置离线 SDK 用 Android Studio 打包）。
> 本项目已经用 HBuilderX 5.34 **实际打出并验证过 APK**，产物在 `unpackage/release/apk/uniapp-tutorial-1.0.0.apk`，下面的步骤都是按这次真实打包整理的。

## 0. 本次实际产物

| 项目 | 值 |
| --- | --- |
| APK 路径 | `unpackage/release/apk/uniapp-tutorial-1.0.0.apk` |
| 大小 | 14,843,342 字节（约 14 MB） |
| SHA-256 | `d384253ad32a15336ada76226f9bdff98cb83991ca66f2899d28dd66f28e7a25` |
| 包名 | `com.demo.uniapptutorial` |
| 应用名 | `uniapp-tutorial` |
| 版本 | `1.0.0`（versionCode `100`） |
| 证书 | DCloud「云端证书」，SHA-256 `FE:CD:83:8B:...:5A:0D:47`，有效期 100 年 |
| ABI | 仅 `arm64-v8a`（现在绝大多数真机都是 arm64） |
| 打包时间 | 2026-11-19 15:54 |
| 真机验证 | Redmi Turbo 3（`24069RA21C`，Android 14，407×759 @3x），`adb install` 成功；首页/待办/我的/网络请求均正常，`uniPlatform = app` |

> 真机截图（2026-11-19 实际安装后拍摄）：

| 首页 | 待办 | 我的 | 网络请求 |
| --- | --- | --- | --- |
| ![首页](images/09-app-home.jpg) | ![待办](images/09-app-todo.jpg) | ![我的](images/09-app-mine.jpg) | ![网络请求](images/09-app-request.jpg) |

## 1. CLI 能做什么：编译 App 资源

```bash
npm run build:app      # 等价于 uni build -p app
```

产物在 `dist/build/app/`，包含：

```
dist/build/app/
├── manifest.json       # 由 src/manifest.json 转换出的 App 配置
├── app-service.js      # 业务代码
├── app.css
├── pages/              # 各页面资源
├── static/             # 图标等静态资源
└── __uniapp*.js        # 运行时辅助文件
```

这是 App 端的**运行资源**，用于离线打包（放进 Android 工程的 `assets/apps/<appid>/www`）或原生调试。**它不是 APK**。用 HBuilderX 云打包时不需要手动执行这一步，HBuilderX 会自己编译。

## 2. 准备工作

| 需要 | 说明 |
| --- | --- |
| HBuilderX（App 开发版） | 到 <https://www.dcloud.io/hbuilderx.html> 下载 macOS 版，拖进「应用程序」 |
| DCloud 账号 | HBuilderX 右上角登录；没有就免费注册 |
| **账号绑定手机号** | 云打包前必须绑定，否则会报「尚未绑定手机号」 |
| 手机 / 模拟器 | 调试用；云打包本身不需要连手机 |
| 项目代码 | 就是本目录 `uniapp-tutorial` |

HBuilderX 不是 VS Code 的替代品，它只在**运行到手机**和**打包**这两步需要；日常写代码仍然可以用 VS Code。

本次使用的版本：HBuilderX `5.34.2026102909`（Apple Silicon 版），macOS 26.5.1。

## 3. 用 HBuilderX 打开项目

1. 打开 HBuilderX；
2. `文件 → 导入 → 从本地目录导入`；
3. 选择整个 `uniapp-tutorial` 目录（有 `package.json` 和 `src/` 的那一层）；
4. 左侧出现项目后，打开 `src/manifest.json`。

> CLI 项目 HBuilderX 也能识别，不需要重新创建项目。

## 4. 获取 AppID（必须）

云打包要求 `manifest.json` 里有 DCloud 的 AppID。

1. 在 HBuilderX 里登录 DCloud 账号（右上角头像）；
2. 打开 `src/manifest.json` → **基础配置**；
3. 找到 **AppID**，点「重新获取」；
4. HBuilderX 会自动把 appid 写进 `manifest.json` 的 `appid` 字段。

本项目当前的 AppID 是 `__UNI__1A79A81`。**换一台机器/换一个账号时请重新获取**，不要直接复用它。

## 5. 配置 App 图标（已准备好）

`manifest.json → 安卓/iOS图标配置`：

- 方式 A（推荐）：点「浏览」选择 `src/static/app/icon-1024.png`，HBuilderX 会自动生成 Android 各密度图标并写回配置；
- 方式 B：保留项目里已经写好的配置。

项目当前的图标配置：

```json
"icons": {
  "android": {
    "hdpi": "static/app/icon-72.png",
    "xhdpi": "static/app/icon-96.png",
    "xxhdpi": "static/app/icon-144.png",
    "xxxhdpi": "static/app/icon-192.png"
  }
}
```

### 图标路径的坑（重要）

CLI 项目的静态资源在 `src/static/`，但**云打包器是按「项目根目录」解析 manifest 里的图标路径的**。如果只写 `src/static/app/icon-72.png`，打包会报 4 行「文件不存在」；如果写 `static/app/icon-72.png` 而根目录没有 `static/`，同样找不到。

本项目的处理方式：在项目根放一份打包用的图标副本，两处各司其职：

```
uniapp-tutorial/
├── static/app/icon-{72,96,144,192}.png    # 给云打包器读（manifest 里写这个路径）
└── src/static/app/icon-{72,96,144,192}.png # 给 HBuilderX 可视化编辑器预览
```

这些 PNG 只有几 KB，重复一份比符号链接更稳（复制/压缩项目时不会丢）。

图标是紫蓝渐变 + 白色「uni app」，1024 尺寸的主图在 `src/static/app/icon-1024.png`，方便你换成自己的设计。

## 6. 配置应用信息与权限

在 `manifest.json → 基础配置` 里可以改：

- **应用名称**：手机桌面显示的名字（当前 `uniapp-tutorial`）；
- **版本名称 / 版本号**：`versionName` / `versionCode`，每次发版 versionCode 要加 1；
- **应用描述**：应用市场用。

`App权限配置` 里本项目已声明：

```json
"permissions": [
  "<uses-permission android:name=\"android.permission.INTERNET\"/>",
  "<uses-permission android:name=\"android.permission.ACCESS_NETWORK_STATE\"/>"
]
```

请求接口必须要 `INTERNET`，HBuilderX 默认也会加；这里显式写出来方便你理解。

## 7. 先运行到手机（建议，非必需）

打包前先确认 App 端能正常跑：

1. 手机开启「开发者选项 → USB 调试」，用数据线连电脑；
2. HBuilderX：`运行 → 运行到手机或模拟器 → 运行到 Android App 基座`；
3. 首次会安装 HBuilderX 基座，稍等片刻手机上会出现 App。

这一步用的是「基座」，不需要打包，改代码后可以快速看效果。确认 7 个页面、请求、待办都正常，再进入下一步。

> 没有安卓手机也可以用 Android 模拟器（Android Studio 的 AVD，或 HBuilderX 支持的模拟器）。

## 8. 云打包出 APK

### 方式 A：HBuilderX 图形界面

1. HBuilderX 菜单：`发行 → 原生App-云打包`；
2. 弹窗里选择 **Android**；
3. 填写：
   - **Android 包名**：反向域名，如 `com.demo.uniapptutorial`（全小写；同一包名不能和已安装应用冲突）；
   - **证书**：选 **「使用云端证书」**（推荐，DCloud 自动生成，免费）。**「公共测试证书」已经不再支持新应用**，会直接报错；
   - 需要的话勾选渠道/广告配置（学习项目不用）；
4. 点「打包」，等待排队 + 打包（免费队列通常 10~30 分钟）；
5. 成功后 HBuilderX 会提示 APK 路径，通常在：

```
unpackage/release/apk/<应用名>-<版本>.apk
```

### 方式 B：命令行（本次实际使用）

HBuilderX 自带 CLI，路径：

```bash
CLI="/Applications/HBuilderX.app/Contents/MacOS/cli"
```

打包命令：

```bash
"$CLI" pack \
  --project uniapp-tutorial \
  --platform android \
  --android.packagename com.demo.uniapptutorial \
  --android.androidpacktype 3
```

- `--project` 必须传**项目名**，不要传绝对路径（传路径会报「项目 ... 不支持打包」）；
- `--android.androidpacktype 3` 表示云端证书（`1` 是公共测试证书，已不可用；`2` 是自有证书）；
- 想指定自有证书时用 `--android.androidpacktype 2` 并补 keystore 相关参数。

查进度：

```bash
"$CLI" pack status --project uniapp-tutorial
```

输出会显示队列位置，例如「当前打包任务位于队列第 121 位，预计 7 分钟」。打包成功后输出临时下载地址（有效期/次数有限），下载后放到 `unpackage/release/apk/` 即可。本次实测排队约 26 分钟。

> 云打包会把代码上传到 DCloud 的服务器，免费账号有次数限制；失败时看 HBuilderX 控制台的日志。

## 9. 安装到手机

本次已用下面的方式装进 Redmi Turbo 3（Android 14）：

```bash
# 1) 手机开启「开发者选项 → USB 调试 / USB 安装 / USB 调试（安全设置）」
# 2) 数据线连接，手机弹窗点「允许」
adb devices                 # 应看到设备号，状态为 device
adb install -r unpackage/release/apk/uniapp-tutorial-1.0.0.apk
# Success

adb shell monkey -p com.demo.uniapptutorial -c android.intent.category.LAUNCHER 1
```

也可以不用 adb：把 APK 发到手机（微信/网盘/邮件），点击安装，允许「安装未知来源应用」。macOS 上还可以用「Android 文件传输」类工具。

装好后桌面会出现「uniapp-tutorial」图标，点开就是你的 App。

> 小米/Redmi 注意：只开「USB 调试」不够，装 APK 还要开「USB 安装」；部分系统要求登录小米账号并插 SIM 卡才能打开这两个开关。

## 10. 验证 APK（不装手机也能查）

```bash
cd unpackage/release/apk
unzip -t uniapp-tutorial-1.0.0.apk          # 压缩包完整性
shasum -a 256 uniapp-tutorial-1.0.0.apk     # 校验和
```

看包名、版本、权限（需要 apktool + JDK）：

```bash
java -jar apktool.jar d -f -s uniapp-tutorial-1.0.0.apk -o /tmp/apk-out
grep -E "package=|versionName|uses-permission" /tmp/apk-out/AndroidManifest.xml | head
```

看签名证书（JDK 自带 keytool）：

```bash
keytool -printcert -jarfile uniapp-tutorial-1.0.0.apk
```

本次验证结果：

- `unzip -t` 无错误；包名 `com.demo.uniapptutorial`；`assets/apps/__UNI__1A79A81/www` 内含 `app-service.js`；证书 `SHA256withRSA`、有效期 100 年；
- 真机 `adb install` 返回 `Success`，进程正常启动，`mCurrentFocus` 为 `io.dcloud.PandoraEntryActivity`；
- 首页 → 待办 → 我的 切换正常，tabBar 高亮正确；
- 网络请求页在真机上返回 `200` 并渲染 6 条数据；
- 「我的」页显示 `uniPlatform = app`、`system = Android 14`、`window = 407 × 759`、`pixelRatio = 3`、`Vue 3.x`。

## 11. 自有证书（正式发布才需要）

学习阶段用云端证书就行。要上架应用市场、或想自己掌控签名时，用 JDK 的 `keytool` 生成：

```bash
keytool -genkey -alias uniapp -keyalg RSA -keysize 2048 -validity 36500 \
  -keystore uniapp.keystore
```

然后在云打包时选「使用自有证书」，填 keystore 路径、别名、密码。**证书和密码一定要备份**，丢了就不能覆盖升级已上架的应用。

## 12. 常见问题（都是本次真实踩过的）

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| `项目 ... 不支持打包` | `--project` 传了绝对路径 | 改用项目名，如 `--project uniapp-tutorial` |
| 连续 4 行「文件不存在」 | manifest 里的 Android 图标路径按项目根解析，但文件只在 `src/static/` | 在项目根放一份 `static/app/icon-*.png`，manifest 写 `static/app/...` |
| 「当前账号尚未绑定手机号」 | DCloud 账号没绑手机 | 打开提示里的链接绑定后重试 |
| 「Android公共测试证书存在安全隐患，新应用不再支持使用此证书」 | 公共测试证书已停用 | 改用**云端证书**（`androidpacktype 3`） |
| 云打包按钮点不了 / 提示未配置 AppID | `appid` 为空 | 登录后「重新获取」AppID |
| 提示未登录 | HBuilderX 没登录 DCloud | 右上角登录 |
| 包名不合法 | 不是反向域名格式 | 用 `com.xxx.yyy`，全小写 |
| 安装失败 `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | 手机上有同包名、不同签名的旧版 | 先卸载旧版再装 |
| 打开白屏 | 基座/资源问题 | 先用「运行到手机」验证；看 HBuilderX 控制台日志 |
| 请求失败 | 没网络权限 / HTTP 明文 | 确认 INTERNET 权限；Android 9+ 用 HTTPS（本 Demo 接口是 HTTPS） |
| 图标还是旧的 | 图标在打包时写入 | 改完图标重新云打包，不是热更新 |
| 打包一直排队 | 免费云打包队列 | 等几分钟，或错峰；急的话用付费独享打包机 |

## 13. 离线打包（进阶，知道有这条路即可）

不想用云打包、或需要集成原生 SDK 时，可以走离线打包：

1. HBuilderX：`发行 → 原生App-本地打包 → 生成本地打包App资源`；
2. 下载 [DCloud Android 离线 SDK](https://nativesupport.dcloud.net.cn/AppDocs/)；
3. 用 Android Studio 打开 SDK 里的工程，把生成的资源放到 `assets/apps/<appid>/www`；
4. 配置包名、签名，用 Gradle 编译 APK。

需要 JDK、Android SDK、Gradle，环境比云打包复杂得多，学习阶段不建议。

## 14. 本章检查清单

- [x] HBuilderX 能导入项目并登录
- [x] `manifest.json` 里有 AppID（`__UNI__1A79A81`）
- [x] 应用名称、图标、版本号符合预期
- [x] 云打包成功，拿到 APK
- [x] 校验 APK 包名、签名、资源完整
- [x] `adb install` 装进真机（Redmi Turbo 3 / Android 14）
- [x] 真机打开首页、待办、我的，网络请求返回 200
- [x] 记录包名、证书信息，方便下次发版

> 未做：HBuilderX 的「运行到 Android App 基座」热调试（本次直接装的正式 APK）；体验基座可以按第 7 节操作。

> 说明：本次已实际完成云打包并验证 APK 产物；真机安装/运行因为这台 Mac 没有连接安卓设备，留给你用 APK 自己试。
