<template>
  <view class="page-body">
    <view class="head">
      <view class="head-title">路由与传参</view>
      <view class="head-sub">
        这个页面是通过 uni.navigateTo 打开的，地址后面的参数在 onLoad(options) 里接收。
      </view>
    </view>

    <!-- 接收到的参数 -->
    <view class="card">
      <view class="row-between">
        <text class="card-title">onLoad 接收到的参数</text>
        <text class="tag">options</text>
      </view>
      <view class="param-list">
        <view class="param-row">
          <text class="param-key">id</text>
          <text class="param-val">{{ params.id || '（未传）' }}</text>
        </view>
        <view class="param-row">
          <text class="param-key">source</text>
          <text class="param-val">{{ params.source || '（未传）' }}</text>
        </view>
        <view class="param-row">
          <text class="param-key">title</text>
          <text class="param-val">{{ decodedTitle || '（未传）' }}</text>
        </view>
      </view>
      <view class="raw-box">
        <text class="raw-text">{{ rawParams }}</text>
      </view>
      <view class="hint">直接在浏览器地址栏改 ?id=999 再回车，也能看到参数变化。</view>
    </view>

    <!-- 操作 -->
    <view class="card">
      <view class="card-title">页面操作</view>
      <button class="btn btn-primary op-btn" @click="back">← 返回上一页</button>
      <button class="btn btn-ghost op-btn" @click="goHome">回到首页（switchTab）</button>
      <button class="btn btn-plain op-btn" @click="changeTitle">修改导航栏标题</button>
      <view class="stack-info">当前页面栈深度：{{ stackDepth }} 层（最多 10 层）</view>
    </view>

    <!-- API 对比 -->
    <view class="section-title"><text>5 个跳转 API 怎么选</text></view>
    <view class="card table-card">
      <view class="tr th">
        <text class="td td-api">API</text>
        <text class="td td-desc">用途</text>
        <text class="td td-keep">保留当前页</text>
      </view>
      <view v-for="row in apis" :key="row.api" class="tr">
        <text class="td td-api">{{ row.api }}</text>
        <text class="td td-desc">{{ row.desc }}</text>
        <text class="td td-keep" :class="row.keep === '是' ? 'yes' : 'no'">{{ row.keep }}</text>
      </view>
    </view>

    <view class="tip">
      <text class="tip-title">传参注意</text>
      <text class="tip-line">· 参数只能拼在 URL 上，值要做 encodeURIComponent，中文和特殊字符才安全。</text>
      <text class="tip-line">· 参数较多或对象类型时，建议用全局状态 / 本地存储传递，URL 只放 id。</text>
      <text class="tip-line">· 从 tabBar 页面进入只能带 query，返回时用 navigateBack 或 switchTab。</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      params: {},
      decodedTitle: '',
      stackDepth: 1,
      apis: [
        { api: 'navigateTo', desc: '打开新页面', keep: '是' },
        { api: 'redirectTo', desc: '关闭当前页再打开', keep: '否' },
        { api: 'switchTab', desc: '切换到 tabBar 页', keep: '否' },
        { api: 'reLaunch', desc: '关闭所有页面再打开', keep: '否' },
        { api: 'navigateBack', desc: '返回上一页', keep: '—' },
      ],
    }
  },
  computed: {
    rawParams() {
      return JSON.stringify(this.params, null, 2)
    },
  },
  // options 就是 URL 上的 query 参数对象
  onLoad(options) {
    console.log('[detail] onLoad options =', options)
    this.params = options || {}
    this.decodedTitle = this.safeDecode(options && options.title)
    if (this.decodedTitle) {
      uni.setNavigationBarTitle({ title: this.decodedTitle })
    }
    this.stackDepth = getCurrentPages().length
  },
  methods: {
    safeDecode(value) {
      if (!value) return ''
      try {
        return decodeURIComponent(value)
      } catch (e) {
        return value
      }
    },
    back() {
      uni.navigateBack({
        delta: 1,
        fail: () => {
          // 如果是直接打开本页，没有上一页，就回首页
          uni.switchTab({ url: '/pages/index/index' })
        },
      })
    },
    goHome() {
      uni.switchTab({ url: '/pages/index/index' })
    },
    changeTitle() {
      const titles = ['路由传参 ✅', '标题改成功啦', 'uni-app 学习 Demo']
      const title = titles[Math.floor(Math.random() * titles.length)]
      uni.setNavigationBarTitle({ title })
      uni.showToast({ title: '看顶部标题', icon: 'none' })
    },
  },
}
</script>

<style scoped>
.head {
  padding: 20rpx 8rpx 26rpx;
}

.head-title {
  font-size: 42rpx;
  font-weight: 700;
}

.head-sub {
  margin-top: 8rpx;
  font-size: 24rpx;
  color: #8a94a6;
  line-height: 1.6;
}

.card-title {
  font-size: 28rpx;
  font-weight: 600;
}

.param-list {
  margin-top: 18rpx;
}

.param-row {
  display: flex;
  align-items: center;
  padding: 14rpx 0;
  border-bottom: 1rpx solid #f0f1f5;
}

.param-key {
  width: 150rpx;
  font-size: 25rpx;
  color: #8a94a6;
  font-family: 'SF Mono', Menlo, monospace;
}

.param-val {
  flex: 1;
  font-size: 26rpx;
  color: #1f2937;
  word-break: break-all;
}

.raw-box {
  margin-top: 18rpx;
  background: #1e1b3a;
  border-radius: 16rpx;
  padding: 20rpx 22rpx;
}

.raw-text {
  font-family: 'SF Mono', Menlo, Consolas, monospace;
  font-size: 21rpx;
  color: #c4b5fd;
  line-height: 1.7;
  white-space: pre-wrap;
}

.hint {
  margin-top: 16rpx;
  font-size: 22rpx;
  color: #9aa3b2;
  line-height: 1.6;
}

.op-btn {
  margin-top: 18rpx;
  height: 80rpx;
  font-size: 26rpx;
}

.stack-info {
  margin-top: 20rpx;
  font-size: 22rpx;
  color: #9aa3b2;
  text-align: center;
}

.table-card {
  padding: 16rpx 24rpx;
}

.tr {
  display: flex;
  align-items: center;
  padding: 18rpx 0;
  border-bottom: 1rpx solid #f0f1f5;
}

.tr:last-child {
  border-bottom: none;
}

.th {
  padding-top: 8rpx;
}

.th .td {
  font-size: 22rpx;
  color: #9aa3b2;
  font-weight: 500;
}

.td {
  font-size: 23rpx;
}

.td-api {
  width: 180rpx;
  font-family: 'SF Mono', Menlo, monospace;
  color: #4f46e5;
}

.td-desc {
  flex: 1;
  color: #4b5563;
}

.td-keep {
  width: 110rpx;
  text-align: right;
  font-size: 22rpx;
}

.yes {
  color: #16a34a;
}

.no {
  color: #ef4444;
}

.tip {
  margin-top: 24rpx;
  padding: 24rpx 28rpx;
  border-radius: 20rpx;
  background: #eef0ff;
}

.tip-title {
  display: block;
  font-size: 24rpx;
  font-weight: 600;
  color: #4f46e5;
  margin-bottom: 8rpx;
}

.tip-line {
  display: block;
  font-size: 22rpx;
  color: #5b6478;
  line-height: 1.8;
}
</style>
