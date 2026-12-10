<template>
  <view class="page-body with-tabbar">
    <!-- 个人信息 -->
    <view class="profile">
      <view class="avatar">{{ avatarText }}</view>
      <view class="profile-main">
        <input
          v-model="nickname"
          class="nickname"
          :maxlength="12"
          placeholder="点这里改昵称"
          placeholder-class="nickname-ph"
          @blur="saveNickname"
        />
        <view class="profile-sub">学习 uni-app 的第 {{ launchCount }} 次启动</view>
      </view>
      <view class="profile-badge">Demo</view>
    </view>

    <!-- 数据概览 -->
    <view class="stats-card">
      <view class="stat">
        <text class="stat-num">{{ todoCount }}</text>
        <text class="stat-label">条待办</text>
      </view>
      <view class="stat-divider"></view>
      <view class="stat">
        <text class="stat-num">{{ launchCount }}</text>
        <text class="stat-label">次启动</text>
      </view>
      <view class="stat-divider"></view>
      <view class="stat">
        <text class="stat-num">8</text>
        <text class="stat-label">个页面</text>
      </view>
    </view>

    <!-- 当前平台 -->
    <view class="section-title"><text>当前运行环境</text><text class="muted">uni.getSystemInfoSync()</text></view>
    <view class="card">
      <view v-for="row in systemRows" :key="row.key" class="info-row">
        <text class="info-key">{{ row.key }}</text>
        <text class="info-val">{{ row.value }}</text>
      </view>
    </view>

    <!-- 条件编译 -->
    <view class="section-title"><text>条件编译</text><text class="tag">#ifdef</text></view>
    <view class="card">
      <view class="platform-now">
        <!-- #ifdef H5 -->
        <text class="platform-text">当前编译进 H5 的代码：在浏览器里看到的是这一段</text>
        <!-- #endif -->
        <!-- #ifdef MP-WEIXIN -->
        <text class="platform-text">当前编译进微信小程序的代码：微信开发者工具里看到的是这一段</text>
        <!-- #endif -->
        <!-- #ifdef APP-PLUS -->
        <text class="platform-text">当前编译进 App 的代码</text>
        <!-- #endif -->
      </view>
      <view class="code-box">
        <text class="code-line">&lt;!-- #ifdef H5 --&gt;</text>
        <text class="code-line">  console.log('只有 H5 会执行')</text>
        <text class="code-line">&lt;!-- #endif --&gt;</text>
        <text class="code-line">&lt;!-- #ifdef MP-WEIXIN --&gt;</text>
        <text class="code-line">  console.log('只有微信小程序会执行')</text>
        <text class="code-line">&lt;!-- #endif --&gt;</text>
      </view>
      <view class="hint">
        这段代码在编译时会被裁剪，没命中的平台不会打包进去，可以用来处理平台差异。
      </view>
    </view>

    <!-- 操作 -->
    <view class="section-title"><text>本地存储 & 工具</text></view>
    <view class="card action-card">
      <view class="action" @click="showStorage">
        <view class="action-icon">🗂️</view>
        <view class="action-main">
          <text class="action-title">查看本地存储</text>
          <text class="action-desc">读取 uni-demo 开头的 key</text>
        </view>
        <text class="arrow">›</text>
      </view>
      <view class="action" @click="copyDocs">
        <view class="action-icon">📚</view>
        <view class="action-main">
          <text class="action-title">复制官方文档地址</text>
          <text class="action-desc">uniapp.dcloud.net.cn</text>
        </view>
        <text class="arrow">›</text>
      </view>
      <view class="action" @click="clearCache">
        <view class="action-icon">🧹</view>
        <view class="action-main">
          <text class="action-title">清除 Demo 缓存</text>
          <text class="action-desc">删除待办、昵称、启动次数</text>
        </view>
        <text class="arrow">›</text>
      </view>
      <view class="action" @click="goUpdate">
        <view class="action-icon">🚀</view>
        <view class="action-main">
          <text class="action-title">检查更新（wgt 热更新）</text>
          <text class="action-desc">不重新安装 APK，直接替换页面资源</text>
        </view>
        <text class="arrow">›</text>
      </view>
      <view class="action action-last" @click="about">
        <view class="action-icon">ℹ️</view>
        <view class="action-main">
          <text class="action-title">关于本项目</text>
          <text class="action-desc">版本、技术栈、怎么继续学</text>
        </view>
        <text class="arrow">›</text>
      </view>
    </view>

    <view class="footer">
      <text class="footer-title">uni-app 学习 Demo</text>
      <text class="footer-sub">Vue 3 · Vite · 一套代码多端运行</text>
    </view>
  </view>
</template>

<script>
const NICK_KEY = 'uni-demo:nickname'
const TODO_KEY = 'uni-demo:todos'
const LAUNCH_KEY = 'uni-demo:launchCount'

export default {
  data() {
    return {
      nickname: '',
      launchCount: 1,
      todoCount: 0,
      system: {},
    }
  },
  computed: {
    avatarText() {
      return (this.nickname || '同学').slice(0, 1)
    },
    systemRows() {
      const s = this.system
      return [
        { key: '运行平台 uniPlatform', value: s.uniPlatform || '—' },
        { key: '系统 system', value: s.system || '—' },
        { key: '窗口尺寸 window', value: s.windowWidth ? `${s.windowWidth} × ${s.windowHeight}` : '—' },
        { key: '像素比 pixelRatio', value: s.pixelRatio || '—' },
        { key: 'SDK 版本', value: s.SDKVersion || '—' },
        { key: 'Vue 版本', value: '3.x' },
      ]
    },
  },
  onLoad() {
    try {
      this.system = uni.getSystemInfoSync()
    } catch (e) {
      this.system = {}
    }
  },
  onShow() {
    this.nickname = uni.getStorageSync(NICK_KEY) || ''
    this.launchCount = uni.getStorageSync(LAUNCH_KEY) || 1
    const todos = uni.getStorageSync(TODO_KEY)
    this.todoCount = Array.isArray(todos) ? todos.length : 0
  },
  methods: {
    saveNickname() {
      const name = this.nickname.trim()
      this.nickname = name
      uni.setStorageSync(NICK_KEY, name)
      if (name) uni.showToast({ title: '昵称已保存', icon: 'none' })
    },
    showStorage() {
      const keys = ['uni-demo:nickname', 'uni-demo:launchCount', 'uni-demo:todos']
      const lines = keys.map((key) => {
        const value = uni.getStorageSync(key)
        const text = typeof value === 'string' ? value : JSON.stringify(value)
        return `${key}\n  ${text ? text.slice(0, 60) : '（空）'}`
      })
      uni.showModal({
        title: '本地存储内容',
        content: lines.join('\n\n'),
        showCancel: false,
        confirmText: '知道了',
      })
    },
    copyDocs() {
      uni.setClipboardData({
        data: 'https://uniapp.dcloud.net.cn/',
        success: () => uni.showToast({ title: '文档地址已复制', icon: 'none' }),
        fail: () => {
          uni.showModal({
            title: '官方文档',
            content: 'https://uniapp.dcloud.net.cn/',
            showCancel: false,
          })
        },
      })
    },
    clearCache() {
      uni.showModal({
        title: '清除缓存',
        content: '会删除待办、昵称和启动次数，确定吗？',
        confirmColor: '#ef4444',
        success: (res) => {
          if (!res.confirm) return
          ;[NICK_KEY, TODO_KEY, LAUNCH_KEY].forEach((key) => uni.removeStorageSync(key))
          this.nickname = ''
          this.launchCount = 1
          this.todoCount = 0
          uni.showToast({ title: '已清除', icon: 'success' })
        },
      })
    },
    goUpdate() {
      uni.navigateTo({ url: '/pages/update/update' })
    },
    about() {
      uni.showModal({
        title: '关于本项目',
        content:
          'uni-app 学习 Demo\nVue 3 + Vite\n\n建议顺序：首页 → 待办 → 请求 → 组件 → 路由 → 我的。\n改代码保存即可热更新，遇到问题先看控制台报错。',
        showCancel: false,
        confirmText: '继续学习',
      })
    },
  },
}
</script>

<style scoped>
.profile {
  display: flex;
  align-items: center;
  padding: 28rpx;
  border-radius: 28rpx;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #ffffff;
  box-shadow: 0 18rpx 40rpx rgba(79, 70, 229, 0.28);
}

.avatar {
  width: 108rpx;
  height: 108rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  border: 2rpx solid rgba(255, 255, 255, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 44rpx;
  font-weight: 600;
  flex-shrink: 0;
}

.profile-main {
  flex: 1;
  min-width: 0;
  margin-left: 24rpx;
}

.nickname {
  font-size: 36rpx;
  font-weight: 600;
  color: #ffffff;
  height: 52rpx;
}

.nickname-ph {
  color: rgba(255, 255, 255, 0.6);
}

.profile-sub {
  margin-top: 6rpx;
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.75);
}

.profile-badge {
  font-size: 20rpx;
  background: rgba(255, 255, 255, 0.18);
  border-radius: 999rpx;
  padding: 6rpx 16rpx;
  align-self: flex-start;
}

.stats-card {
  display: flex;
  align-items: center;
  background: #ffffff;
  border-radius: 24rpx;
  margin-top: 20rpx;
  padding: 24rpx 0;
  box-shadow: 0 8rpx 30rpx rgba(31, 41, 55, 0.06);
}

.stat {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-num {
  font-size: 34rpx;
  font-weight: 700;
  color: #1f2937;
}

.stat-label {
  font-size: 21rpx;
  color: #9aa3b2;
  margin-top: 2rpx;
}

.stat-divider {
  width: 1rpx;
  height: 40rpx;
  background: #f0f1f5;
}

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
  max-width: 60%;
  text-align: right;
  word-break: break-all;
}

.platform-now {
  background: #eef0ff;
  border-radius: 16rpx;
  padding: 20rpx 22rpx;
}

.platform-text {
  font-size: 24rpx;
  color: #4f46e5;
  line-height: 1.6;
}

.code-box {
  margin-top: 18rpx;
  background: #1e1b3a;
  border-radius: 16rpx;
  padding: 20rpx 22rpx;
}

.code-line {
  display: block;
  font-family: 'SF Mono', Menlo, Consolas, monospace;
  font-size: 20rpx;
  color: #d1d5db;
  line-height: 1.9;
}

.hint {
  margin-top: 14rpx;
  font-size: 22rpx;
  color: #9aa3b2;
  line-height: 1.6;
}

.action-card {
  padding: 0 28rpx;
}

.action {
  display: flex;
  align-items: center;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f0f1f5;
}

.action-last {
  border-bottom: none;
}

.action-icon {
  font-size: 36rpx;
  margin-right: 20rpx;
}

.action-main {
  flex: 1;
  min-width: 0;
}

.action-title {
  display: block;
  font-size: 27rpx;
  color: #1f2937;
}

.action-desc {
  display: block;
  font-size: 21rpx;
  color: #aab2c0;
  margin-top: 2rpx;
}

.footer {
  text-align: center;
  padding: 30rpx 0 10rpx;
}

.footer-title {
  display: block;
  font-size: 24rpx;
  color: #9aa3b2;
  font-weight: 600;
}

.footer-sub {
  display: block;
  font-size: 21rpx;
  color: #b6bdc9;
  margin-top: 4rpx;
}
</style>
