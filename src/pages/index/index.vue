<template>
  <view class="page-body with-tabbar">
    <!-- 顶部 Hero -->
    <view class="hero">
      <view class="bubble bubble-1"></view>
      <view class="bubble bubble-2"></view>
      <view class="hero-badge">uni-app · Vue 3 · Vite</view>
      <view class="hero-title">一套代码，多端运行</view>
      <view class="hero-desc">
        这是一个可以直接跑起来、边改边学的 uni-app Demo。先点下面两个按钮感受一下，再按学习路线逐页看源码。
      </view>
      <view class="hero-actions">
        <button class="btn hero-btn" @click="goTab('/pages/todo/todo')">开始体验 →</button>
        <button class="btn hero-btn-ghost" @click="goPage('/pages/request/request')">网络请求</button>
      </view>
      <view class="hero-stats">
        <view class="stat">
          <text class="stat-num">8</text>
          <text class="stat-label">个页面</text>
        </view>
        <view class="stat-line"></view>
        <view class="stat">
          <text class="stat-num">1</text>
          <text class="stat-label">个组件</text>
        </view>
        <view class="stat-line"></view>
        <view class="stat">
          <text class="stat-num">2</text>
          <text class="stat-label">端构建</text>
        </view>
      </view>
    </view>

    <view v-if="hotVersion" class="hot-update-banner">
      <text class="hot-update-dot"></text>
      <text class="hot-update-text">热更新已生效：当前运行 {{ hotVersion }}（wgt 资源包）</text>
    </view>

    <!-- 学习路线 -->
    <view class="section-title">
      <text>学习路线</text>
      <text class="muted">按顺序点，每页都有注释</text>
    </view>
    <view class="card steps-card">
      <view
        v-for="(step, index) in steps"
        :key="step.path"
        class="step"
        :class="{ 'step-last': index === steps.length - 1 }"
        @click="open(step)"
      >
        <view class="step-index">{{ index + 1 }}</view>
        <view class="step-content">
          <view class="step-title">{{ step.title }}</view>
          <view class="step-desc">{{ step.desc }}</view>
        </view>
        <text class="arrow">›</text>
      </view>
    </view>

    <!-- 核心能力 -->
    <view class="section-title">
      <text>这个 Demo 用到了什么</text>
    </view>
    <view class="feature-grid">
      <view
        v-for="feature in features"
        :key="feature.title"
        class="feature"
        @click="open(feature)"
      >
        <view class="feature-icon">{{ feature.icon }}</view>
        <view class="feature-title">{{ feature.title }}</view>
        <view class="feature-desc">{{ feature.desc }}</view>
      </view>
    </view>

    <!-- 组件示例 -->
    <view class="section-title">
      <text>easycom 组件</text>
      <text class="tag">免注册</text>
    </view>
    <demo-card
      icon="🧩"
      icon-bg="#fff7ed"
      title="demo-card 组件"
      desc="放在 components/组件名/组件名.vue 就会被自动注册，点我跳转组件页"
      tag="easycom"
      @click="goPage('/pages/ui/ui')"
    >
      <view class="component-note">
        本卡片本身就是组件：父页面传了 title / desc / icon，并通过 @click 接收子组件事件。
      </view>
    </demo-card>

    <!-- 项目结构 -->
    <view class="section-title">
      <text>项目结构</text>
    </view>
    <view class="card code-card">
      <view v-for="line in tree" :key="line.text" class="code-line">
        <text class="code-text" :class="{ 'code-dim': line.dim }">{{ line.text }}</text>
      </view>
    </view>

    <view class="footer-tip">
      <text>提示：改完代码保存，H5 会自动热更新；小程序端会重新编译。</text>
    </view>
  </view>
</template>

<script>
import { compareVersion } from '../../utils/updater'

export default {
  data() {
    return {
      steps: [
        {
          title: '待办清单',
          desc: '列表渲染、表单、本地存储、下拉刷新',
          path: '/pages/todo/todo',
          type: 'tab',
        },
        {
          title: '网络请求',
          desc: 'uni.request、loading、错误重试',
          path: '/pages/request/request',
          type: 'page',
        },
        {
          title: '常用组件',
          desc: 'swiper、表单控件、弹窗 API',
          path: '/pages/ui/ui',
          type: 'page',
        },
        {
          title: '路由传参',
          desc: 'navigateTo 带参数、onLoad 接收、navigateBack',
          path: '/pages/detail/detail?id=1024&source=home&title=' + encodeURIComponent('从首页跳转过来'),
          type: 'page',
        },
        {
          title: '倒计时与生命周期',
          desc: '计时状态、页面隐藏、返回后校准',
          path: '/pages/countdown/countdown',
          type: 'page',
        },
        {
          title: '我的 / 系统信息',
          desc: '条件编译、系统信息、清除缓存',
          path: '/pages/mine/mine',
          type: 'tab',
        },
      ],
      features: [
        {
          icon: '🧭',
          title: '路由跳转',
          desc: 'switchTab 与 navigateTo',
          path: '/pages/detail/detail?id=1024&source=home&title=' + encodeURIComponent('从首页跳转过来'),
          type: 'page',
        },
        {
          icon: '🌐',
          title: '网络请求',
          desc: 'uni.request 封装与重试',
          path: '/pages/request/request',
          type: 'page',
        },
        {
          icon: '💾',
          title: '本地存储',
          desc: 'getStorageSync 持久化',
          path: '/pages/todo/todo',
          type: 'tab',
        },
        {
          icon: '🎛️',
          title: '条件编译',
          desc: '#ifdef 区分平台代码',
          path: '/pages/mine/mine',
          type: 'tab',
        },
      ],
      hotVersion: '',
      tree: [
        { text: 'src/', dim: false },
        { text: '├─ pages.json      路由 / tabBar / 全局样式', dim: false },
        { text: '├─ manifest.json   应用名称、appid、平台配置', dim: true },
        { text: '├─ App.vue         应用生命周期 + 全局 CSS', dim: false },
        { text: '├─ main.js         Vue 3 入口', dim: true },
        { text: '├─ components/     easycom 组件（免注册）', dim: false },
        { text: '├─ pages/          每个页面一个 .vue 文件', dim: false },
        { text: '│  ├─ index/       首页（tabBar）', dim: true },
        { text: '│  ├─ todo/        待办（tabBar）', dim: true },
        { text: '│  ├─ request/     网络请求', dim: true },
        { text: '│  ├─ ui/          组件示例', dim: true },
        { text: '│  ├─ detail/      路由传参', dim: true },
        { text: '│  ├─ update/      热更新（wgt）', dim: true },
        { text: '│  ├─ countdown/   倒计时与生命周期', dim: true },
        { text: '│  └─ mine/        我的（tabBar）', dim: true },
        { text: '└─ static/         静态资源（图片、图标）', dim: false },
      ],
    }
  },
  onShow() {
    this.readHotVersion()
  },
  methods: {
    // wgt 更新后版本号会变成 1.0.1+，用它来显示「已热更新」标记
    readHotVersion() {
      // #ifdef APP-PLUS
      plus.runtime.getProperty(plus.runtime.appid, (info) => {
        if (compareVersion(info.version, '1.0.1') >= 0) {
          this.hotVersion = info.version
        }
      })
      // #endif
    },
    // tabBar 页面必须用 switchTab，普通页面用 navigateTo
    goTab(path) {
      uni.switchTab({ url: path })
    },
    goPage(path) {
      uni.navigateTo({ url: path })
    },
    open(item) {
      if (item.type === 'tab') {
        this.goTab(item.path)
      } else {
        this.goPage(item.path)
      }
    },
  },
}
</script>

<style scoped>
.hot-update-banner {
  display: flex;
  align-items: center;
  margin-top: 20rpx;
  padding: 18rpx 22rpx;
  border-radius: 18rpx;
  background: #ecfdf5;
  border: 2rpx solid #a7f3d0;
}

.hot-update-dot {
  width: 14rpx;
  height: 14rpx;
  border-radius: 50%;
  background: #10b981;
  margin-right: 14rpx;
  box-shadow: 0 0 0 6rpx rgba(16, 185, 129, 0.15);
}

.hot-update-text {
  font-size: 23rpx;
  color: #047857;
  font-weight: 600;
}

.hero {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #9333ea 100%);
  border-radius: 32rpx;
  padding: 44rpx 36rpx 32rpx;
  color: #ffffff;
  box-shadow: 0 20rpx 50rpx rgba(79, 70, 229, 0.3);
}

.bubble {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
}

.bubble-1 {
  width: 260rpx;
  height: 260rpx;
  right: -90rpx;
  top: -100rpx;
}

.bubble-2 {
  width: 160rpx;
  height: 160rpx;
  right: 90rpx;
  bottom: -110rpx;
  background: rgba(255, 255, 255, 0.08);
}

.hero-badge {
  display: inline-block;
  font-size: 22rpx;
  letter-spacing: 1rpx;
  background: rgba(255, 255, 255, 0.18);
  border: 1rpx solid rgba(255, 255, 255, 0.25);
  padding: 6rpx 18rpx;
  border-radius: 999rpx;
}

.hero-title {
  margin-top: 22rpx;
  font-size: 52rpx;
  font-weight: 700;
  letter-spacing: 2rpx;
  line-height: 1.3;
}

.hero-desc {
  margin-top: 14rpx;
  font-size: 25rpx;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.82);
}

.hero-actions {
  display: flex;
  margin-top: 30rpx;
}

.hero-btn {
  background: #ffffff;
  color: #4f46e5;
  font-weight: 600;
  margin-right: 18rpx;
}

.hero-btn-ghost {
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  border: 1rpx solid rgba(255, 255, 255, 0.35);
}

.hero-stats {
  display: flex;
  align-items: center;
  margin-top: 30rpx;
  padding-top: 24rpx;
  border-top: 1rpx solid rgba(255, 255, 255, 0.18);
}

.stat {
  display: flex;
  align-items: baseline;
  flex: 1;
  justify-content: center;
}

.stat-num {
  font-size: 34rpx;
  font-weight: 700;
  margin-right: 8rpx;
}

.stat-label {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.72);
}

.stat-line {
  width: 1rpx;
  height: 30rpx;
  background: rgba(255, 255, 255, 0.2);
}

.steps-card {
  padding: 8rpx 28rpx;
}

.step {
  display: flex;
  align-items: center;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f0f1f5;
}

.step-last {
  border-bottom: none;
}

.step-index {
  width: 52rpx;
  height: 52rpx;
  border-radius: 50%;
  background: #eef0ff;
  color: #4f46e5;
  font-size: 24rpx;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 22rpx;
  flex-shrink: 0;
}

.step-content {
  flex: 1;
  min-width: 0;
}

.step-title {
  font-size: 28rpx;
  font-weight: 500;
}

.step-desc {
  font-size: 23rpx;
  color: #8a94a6;
  margin-top: 2rpx;
}

.feature-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.feature {
  width: 48.5%;
  background: #ffffff;
  border-radius: 22rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 8rpx 30rpx rgba(31, 41, 55, 0.06);
  box-sizing: border-box;
}

.feature-icon {
  font-size: 36rpx;
  margin-bottom: 12rpx;
}

.feature-title {
  font-size: 27rpx;
  font-weight: 600;
}

.feature-desc {
  font-size: 22rpx;
  color: #8a94a6;
  margin-top: 4rpx;
}

.component-note {
  font-size: 24rpx;
  color: #6b7280;
  line-height: 1.6;
}

.code-card {
  padding: 26rpx 28rpx;
  background: #1e1b3a;
  box-shadow: none;
}

.code-line {
  line-height: 1.8;
}

.code-text {
  font-family: 'SF Mono', Menlo, Consolas, monospace;
  font-size: 22rpx;
  color: #e5e7eb;
}

.code-dim {
  color: #9ca3af;
}

.footer-tip {
  margin: 24rpx 8rpx 0;
  font-size: 23rpx;
  color: #9aa3b2;
  line-height: 1.7;
}
</style>
