<template>
  <view class="page-body">
    <view class="hero-card">
      <view class="hero-tag">wgt 资源热更新</view>
      <view class="hero-title">不重新装 APK，也能更新界面</view>
      <view class="hero-desc">
        检查版本接口 → 下载 .wgt → 安装 → 重启，整个过程只替换 JS / CSS / 图片等资源。
      </view>
    </view>

    <view class="section-title"><text>当前版本</text><text class="muted">plus.runtime.getProperty</text></view>
    <view class="card">
      <view class="info-row">
        <text class="info-key">运行环境</text>
        <text class="info-val">{{ info.platform === 'app' ? 'App（真机）' : 'H5 浏览器' }}</text>
      </view>
      <view class="info-row">
        <text class="info-key">wgt 版本</text>
        <text class="info-val">{{ info.version || '—' }}</text>
      </view>
      <view class="info-row">
        <text class="info-key">原生版本</text>
        <text class="info-val">{{ info.nativeVersion || '—' }}</text>
      </view>
      <view class="info-row">
        <text class="info-key">AppID</text>
        <text class="info-val">{{ info.appid || '—' }}</text>
      </view>
    </view>

    <view v-if="info.platform !== 'app'" class="notice">
      H5 环境不能安装 wgt。请用 HBuilderX 运行到手机，或安装 APK 后体验完整流程。
    </view>

    <button class="btn btn-primary check-btn" :disabled="checking || downloading" @click="onCheck">
      {{ checking ? '检查中…' : '检查更新' }}
    </button>

    <view v-if="error" class="card state-card state-error">
      <text class="state-title">检查失败</text>
      <text class="state-desc">{{ error }}</text>
    </view>

    <view v-else-if="result && !result.hasUpdate" class="card state-card state-ok">
      <text class="state-title">已是最新版本</text>
      <text class="state-desc">本地 {{ result.info.version }} · 远端 {{ result.remote.version }}</text>
    </view>

    <view v-else-if="result && result.hasUpdate" class="card update-card">
      <view class="row-between">
        <text class="update-version">发现新版本 {{ result.remote.version }}</text>
        <text v-if="result.remote.force" class="tag tag-red">强制更新</text>
      </view>
      <text class="update-note">{{ result.remote.note || '包含界面与逻辑更新' }}</text>

      <view v-if="downloading" class="progress-wrap">
        <view class="progress-bar">
          <view class="progress-inner" :style="{ width: progress + '%' }"></view>
        </view>
        <text class="progress-text">{{ progress }}%</text>
      </view>

      <button class="btn btn-primary update-btn" :disabled="downloading" @click="onUpdate">
        {{ downloading ? '下载安装中…' : '下载并安装' }}
      </button>
      <text class="update-hint">安装完成后 App 会自动重启，重启后版本号变为 {{ result.remote.version }}。</text>
    </view>

    <view class="section-title"><text>它是怎么工作的</text></view>
    <view class="card">
      <view v-for="(text, i) in steps" :key="text" class="step-line">
        <text class="step-num">{{ i + 1 }}</text>
        <text class="step-text">{{ text }}</text>
      </view>
    </view>

    <view class="section-title"><text>核心代码</text><text class="tag">plus.runtime</text></view>
    <view class="code-card">
      <text v-for="line in codeLines" :key="line" class="code-line">{{ line }}</text>
    </view>

    <view class="footer-tip">
      注意：wgt 只能更新 JS / CSS / 图片 / pages.json 等资源；原生插件、权限、包名、证书、启动图不能通过 wgt 更新。
    </view>
  </view>
</template>

<script>
import {
  getAppInfo,
  checkUpdate,
  downloadAndInstall,
  restartApp,
} from '../../utils/updater'

export default {
  data() {
    return {
      info: { platform: '', appid: '', version: '', nativeVersion: '' },
      checking: false,
      downloading: false,
      progress: 0,
      error: '',
      result: null,
      steps: [
        'App 启动或用户点「检查更新」时，请求 HTTPS 版本接口',
        '对比远端 version 与本地 wgt 版本（plus.runtime.getProperty）',
        '有新版本就用 uni.downloadFile 下载 .wgt 包',
        'plus.runtime.install 安装资源包',
        'plus.runtime.restart 重启，加载新资源',
      ],
      codeLines: [
        'const info = await getAppInfo()',
        'if (compareVersion(remote.version, info.version) > 0) {',
        '  const { tempFilePath } = await uni.downloadFile({ url: remote.url })',
        '  plus.runtime.install(tempFilePath, { force: false }, () => {',
        '    plus.runtime.restart()',
        '  })',
        '}',
      ],
    }
  },
  onLoad() {
    this.loadInfo()
  },
  methods: {
    loadInfo() {
      getAppInfo().then((info) => {
        this.info = info
      })
    },
    onCheck() {
      this.checking = true
      this.error = ''
      this.result = null
      checkUpdate()
        .then((result) => {
          this.result = result
        })
        .catch((e) => {
          this.error = e.message || '检查更新失败'
        })
        .finally(() => {
          this.checking = false
        })
    },
    onUpdate() {
      if (!this.result) return
      this.downloading = true
      this.progress = 0
      this.error = ''
      downloadAndInstall(this.result.remote, (p) => {
        this.progress = p
      })
        .then(() => {
          uni.showToast({ title: '安装完成，正在重启', icon: 'success', duration: 1500 })
          setTimeout(() => restartApp(), 1200)
        })
        .catch((e) => {
          this.error = e.message || '更新失败'
          this.downloading = false
        })
    },
  },
}
</script>

<style scoped>
.info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16rpx 0;
  border-bottom: 1rpx solid #f7f8fc;
}

.info-row:last-child {
  border-bottom: none;
}

.info-key {
  font-size: 24rpx;
  color: #8a94a6;
}

.info-val {
  font-size: 24rpx;
  color: #374151;
  font-family: 'SF Mono', Menlo, Consolas, monospace;
  max-width: 62%;
  text-align: right;
  word-break: break-all;
}

.hero-card {
  background: linear-gradient(135deg, #0f172a, #4f46e5);
  border-radius: 28rpx;
  padding: 34rpx 30rpx;
  color: #ffffff;
  box-shadow: 0 18rpx 40rpx rgba(79, 70, 229, 0.22);
}

.hero-tag {
  display: inline-block;
  font-size: 20rpx;
  letter-spacing: 2rpx;
  padding: 6rpx 16rpx;
  border-radius: 999rpx;
  background: rgba(255, 255, 255, 0.16);
}

.hero-title {
  margin-top: 18rpx;
  font-size: 40rpx;
  font-weight: 700;
}

.hero-desc {
  margin-top: 12rpx;
  font-size: 23rpx;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.78);
}

.check-btn {
  margin: 26rpx 0 6rpx;
}

.state-card {
  border-left: 8rpx solid #cbd5e1;
}

.state-error {
  border-left-color: #ef4444;
  background: #fff5f5;
}

.state-ok {
  border-left-color: #10b981;
  background: #f0fdf9;
}

.state-title {
  display: block;
  font-size: 27rpx;
  font-weight: 600;
  color: #1f2937;
}

.state-desc {
  display: block;
  margin-top: 8rpx;
  font-size: 22rpx;
  color: #6b7280;
  word-break: break-all;
}

.update-card {
  border: 2rpx solid #c7d2fe;
  background: #f7f8ff;
}

.update-version {
  font-size: 30rpx;
  font-weight: 700;
  color: #4338ca;
}

.tag-red {
  background: #fee2e2;
  color: #dc2626;
}

.update-note {
  display: block;
  margin-top: 10rpx;
  font-size: 23rpx;
  color: #6b7280;
  line-height: 1.6;
}

.progress-wrap {
  margin-top: 20rpx;
}

.progress-bar {
  height: 14rpx;
  border-radius: 999rpx;
  background: #e0e7ff;
  overflow: hidden;
}

.progress-inner {
  height: 100%;
  border-radius: 999rpx;
  background: linear-gradient(90deg, #6366f1, #4f46e5);
  transition: width 0.2s;
}

.progress-text {
  display: block;
  margin-top: 8rpx;
  font-size: 21rpx;
  color: #6366f1;
  text-align: right;
}

.update-btn {
  margin-top: 22rpx;
}

.update-hint {
  display: block;
  margin-top: 12rpx;
  font-size: 20rpx;
  color: #9aa3b2;
}

.step-line {
  display: flex;
  align-items: flex-start;
  padding: 12rpx 0;
}

.step-num {
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background: #eef0ff;
  color: #4f46e5;
  font-size: 20rpx;
  text-align: center;
  line-height: 36rpx;
  margin-right: 14rpx;
  flex-shrink: 0;
}

.step-text {
  flex: 1;
  font-size: 23rpx;
  color: #4b5563;
  line-height: 1.6;
}

.notice {
  margin-top: 18rpx;
  padding: 20rpx 22rpx;
  border-radius: 16rpx;
  background: #fff7ed;
  color: #c2410c;
  font-size: 22rpx;
  line-height: 1.6;
}

.code-card {
  background: #0f172a;
  border-radius: 20rpx;
  padding: 24rpx 26rpx;
}

.code-line {
  display: block;
  font-family: 'SF Mono', Menlo, Consolas, monospace;
  font-size: 19rpx;
  color: #dbeafe;
  line-height: 1.9;
}

.footer-tip {
  margin-top: 26rpx;
  font-size: 20rpx;
  color: #9aa3b2;
  line-height: 1.7;
  text-align: center;
}
</style>
