# 初始化 uni-app 教学仓库的 Trellis 规范

为现有的 Vue 3 + Vite 教学 Demo 配置 Trellis Codex 集成，并从 `src/`、`package.json`、README 和中文教程提炼可执行的前端规范。

## 验收

- [x] 用 Trellis 0.6.17 初始化单仓库的 Codex 配置，以 `candy` 创建开发者工作区。
- [x] 在 `.trellis/spec/frontend/` 记录目录与路由、组件、生命周期、本地存储、请求与热更新和验证。每个主题引用现有源码或章节。
- [x] H5、微信小程序和 App 资源构建成功。构建输出写入临时目录，使用空的 `VITE_UPDATE_URL`。
