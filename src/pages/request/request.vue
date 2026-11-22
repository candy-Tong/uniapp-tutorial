<template>
  <view class="page-body">
    <view class="head">
      <view class="head-title">uni.request 实战</view>
      <view class="head-sub">请求一个真实的公共接口，完整走一遍 loading → 成功 / 失败 → 重试</view>
      <view class="chips">
        <text class="chip">GET</text>
        <text class="chip">JSONPlaceholder</text>
        <text class="chip">10s 超时</text>
      </view>
    </view>

    <!-- 请求控制 -->
    <view class="card">
      <view class="url-row">
        <text class="method">GET</text>
        <text class="url">{{ lastPath }}</text>
      </view>
      <view class="stat-row">
        <view class="stat-item">
          <text class="stat-label">状态</text>
          <text class="stat-value" :class="statusClass">{{ statusText }}</text>
        </view>
        <view class="stat-item">
          <text class="stat-label">状态码</text>
          <text class="stat-value">{{ statusCode || '—' }}</text>
        </view>
        <view class="stat-item">
          <text class="stat-label">耗时</text>
          <text class="stat-value">{{ cost ? cost + ' ms' : '—' }}</text>
        </view>
      </view>
      <view class="actions">
        <button class="btn btn-primary action-btn" :disabled="loading" @click="fetchTodos">
          {{ loading ? '请求中…' : '发起请求' }}
        </button>
        <button class="btn btn-plain action-btn" :disabled="loading" @click="fetchNotFound">
          模拟 404
        </button>
      </view>
    </view>

    <!-- 加载骨架 -->
    <view v-if="loading" class="card">
      <view v-for="n in 3" :key="n" class="skeleton-row">
        <view class="skeleton-dot"></view>
        <view class="skeleton-lines">
          <view class="skeleton-line line-1"></view>
          <view class="skeleton-line line-2"></view>
        </view>
      </view>
    </view>

    <!-- 错误状态 -->
    <view v-else-if="error" class="card error-card">
      <view class="error-icon">⚠️</view>
      <view class="error-title">请求失败</view>
      <view class="error-msg">{{ error }}</view>
      <button class="btn btn-ghost retry-btn" @click="fetchTodos">重试</button>
    </view>

    <!-- 成功列表 -->
    <view v-else class="card list-card">
      <view class="list-head">
        <text class="list-title">接口返回</text>
        <text class="muted">共 {{ todos.length }} 条</text>
      </view>
      <view
        v-for="(todo, index) in todos"
        :key="todo.id"
        class="item"
        :class="{ 'item-last': index === todos.length - 1 }"
      >
        <view class="item-id">#{{ todo.id }}</view>
        <view class="item-main">
          <text class="item-title">{{ todo.title }}</text>
          <text class="item-sub">userId: {{ todo.userId }}</text>
        </view>
        <text class="badge" :class="todo.completed ? 'badge-done' : 'badge-todo'">
          {{ todo.completed ? '完成' : '待办' }}
        </text>
      </view>
    </view>

    <!-- 代码对照 -->
    <view class="section-title"><text>对应的代码</text></view>
    <view class="card code-card">
      <view class="code-line"><text class="c-key">uni</text><text class="c-plain">.</text><text class="c-fn">request</text><text class="c-plain">({</text></view>
      <view class="code-line"><text class="c-plain">  url: </text><text class="c-str">'https://jsonplaceholder.typicode.com/todos'</text><text class="c-plain">,</text></view>
      <view class="code-line"><text class="c-plain">  data: { _limit: 6 },</text></view>
      <view class="code-line"><text class="c-plain">  method: </text><text class="c-str">'GET'</text><text class="c-plain">, timeout: 10000,</text></view>
      <view class="code-line"><text class="c-plain">  success: (res) =&gt; {</text></view>
      <view class="code-line"><text class="c-plain">    </text><text class="c-key">if</text><text class="c-plain"> (res.statusCode === 200) this.todos = res.data</text></view>
      <view class="code-line"><text class="c-plain">  },</text></view>
      <view class="code-line"><text class="c-plain">  fail: (err) =&gt; this.error = err.errMsg,</text></view>
      <view class="code-line"><text class="c-plain">})</text></view>
    </view>

    <view class="tip">
      <text class="tip-title">容易踩的坑</text>
      <text class="tip-line">· H5 端受浏览器同源策略限制，跨域需要接口返回 CORS 头，或本地配 Vite 代理。</text>
      <text class="tip-line">· 微信小程序需要在「开发设置 → 服务器域名」里配置 request 合法域名，且必须 HTTPS。</text>
      <text class="tip-line">· fail 回调只代表网络层失败；4xx / 5xx 会进入 success，需要自己判断 statusCode。</text>
    </view>
  </view>
</template>

<script>
const BASE = 'https://jsonplaceholder.typicode.com'

export default {
  data() {
    return {
      loading: false,
      error: '',
      todos: [],
      statusCode: 0,
      cost: 0,
      lastUrl: '',
      lastPath: '/todos?_limit=6',
    }
  },
  computed: {
    statusText() {
      if (this.loading) return '请求中'
      if (this.error) return '失败'
      if (this.statusCode === 200) return '成功'
      return '待请求'
    },
    statusClass() {
      if (this.loading) return 'is-loading'
      if (this.error) return 'is-error'
      if (this.statusCode === 200) return 'is-success'
      return ''
    },
  },
  onLoad() {
    this.fetchTodos()
  },
  methods: {
    fetchTodos() {
      this.request(`${BASE}/todos`, { _limit: 6 })
    },
    // 故意请求一个不存在的地址：接口会返回 404，用来演示 statusCode 判断
    fetchNotFound() {
      this.request(`${BASE}/not-exist-path`, {})
    },
    request(url, data) {
      this.loading = true
      this.error = ''
      this.statusCode = 0
      this.cost = 0
      this.lastUrl = url
      // 把实际请求的路径 + 查询参数拼出来，显示在顶部，方便对照
      const query = Object.keys(data || {})
        .map((key) => `${key}=${encodeURIComponent(data[key])}`)
        .join('&')
      this.lastPath = url.replace(BASE, '') + (query ? `?${query}` : '')
      const start = Date.now()

      uni.request({
        url,
        data,
        method: 'GET',
        timeout: 10000,
        header: { Accept: 'application/json' },
        success: (res) => {
          this.statusCode = res.statusCode
          this.cost = Date.now() - start
          if (res.statusCode >= 200 && res.statusCode < 300 && Array.isArray(res.data)) {
            this.todos = res.data.map((item) => ({
              id: item.id,
              title: item.title,
              userId: item.userId,
              completed: item.completed,
            }))
          } else if (res.statusCode === 404) {
            this.error = '接口返回 404：地址不存在，请检查 URL 是否写错。'
            this.todos = []
          } else {
            this.error = `接口返回 ${res.statusCode}，不是预期的 2xx。`
            this.todos = []
          }
        },
        fail: (err) => {
          this.cost = Date.now() - start
          this.error = `网络请求失败：${err.errMsg || '未知错误'}。请检查网络或域名白名单。`
          this.todos = []
        },
        complete: () => {
          this.loading = false
        },
      })
    },
  },
}
</script>

<style scoped>
.head {
  padding: 20rpx 8rpx 28rpx;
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

.chips {
  display: flex;
  flex-wrap: wrap;
  margin-top: 18rpx;
}

.chip {
  font-size: 21rpx;
  color: #4f46e5;
  background: #eef0ff;
  border-radius: 999rpx;
  padding: 6rpx 18rpx;
  margin-right: 12rpx;
}

.url-row {
  display: flex;
  align-items: center;
  background: #f7f8fc;
  border-radius: 16rpx;
  padding: 18rpx 20rpx;
}

.method {
  font-size: 21rpx;
  font-weight: 700;
  color: #16a34a;
  background: #e9f9ef;
  border-radius: 8rpx;
  padding: 4rpx 12rpx;
  margin-right: 16rpx;
}

.url {
  font-family: 'SF Mono', Menlo, Consolas, monospace;
  font-size: 23rpx;
  color: #4b5563;
  word-break: break-all;
}

.stat-row {
  display: flex;
  margin-top: 22rpx;
}

.stat-item {
  flex: 1;
  text-align: center;
}

.stat-label {
  display: block;
  font-size: 21rpx;
  color: #9aa3b2;
}

.stat-value {
  display: block;
  margin-top: 4rpx;
  font-size: 26rpx;
  font-weight: 600;
  color: #4b5563;
}

.is-success {
  color: #16a34a;
}

.is-error {
  color: #ef4444;
}

.is-loading {
  color: #4f46e5;
}

.actions {
  display: flex;
  margin-top: 24rpx;
}

.action-btn {
  flex: 1;
  height: 78rpx;
  font-size: 26rpx;
}

.action-btn:first-child {
  margin-right: 16rpx;
}

.action-btn[disabled] {
  opacity: 0.6;
}

/* 骨架屏 */
.skeleton-row {
  display: flex;
  align-items: center;
  padding: 18rpx 0;
}

.skeleton-dot {
  width: 44rpx;
  height: 44rpx;
  border-radius: 50%;
  background: #eef0f6;
  margin-right: 20rpx;
}

.skeleton-lines {
  flex: 1;
}

.skeleton-line {
  height: 22rpx;
  border-radius: 8rpx;
  background: #eef0f6;
  animation: pulse 1.1s ease-in-out infinite;
}

.line-1 {
  width: 70%;
}

.line-2 {
  width: 40%;
  margin-top: 12rpx;
  animation-delay: 0.2s;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.45;
  }
}

.error-card {
  text-align: center;
  padding: 46rpx 32rpx;
}

.error-icon {
  font-size: 56rpx;
}

.error-title {
  margin-top: 10rpx;
  font-size: 30rpx;
  font-weight: 600;
}

.error-msg {
  margin-top: 10rpx;
  font-size: 24rpx;
  color: #8a94a6;
  line-height: 1.6;
}

.retry-btn {
  margin-top: 26rpx;
  height: 76rpx;
  font-size: 26rpx;
}

.list-card {
  padding: 24rpx 28rpx 8rpx;
}

.list-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16rpx;
}

.list-title {
  font-size: 28rpx;
  font-weight: 600;
}

.item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f1f5;
}

.item-last {
  border-bottom: none;
}

.item-id {
  width: 66rpx;
  font-size: 21rpx;
  color: #9aa3b2;
  font-family: 'SF Mono', Menlo, monospace;
}

.item-main {
  flex: 1;
  min-width: 0;
  margin-right: 14rpx;
}

.item-title {
  display: block;
  font-size: 25rpx;
  color: #374151;
  line-height: 1.45;
}

.item-sub {
  display: block;
  font-size: 21rpx;
  color: #aab2c0;
  margin-top: 2rpx;
}

.badge {
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  border-radius: 999rpx;
  flex-shrink: 0;
}

.badge-done {
  background: #e9f9ef;
  color: #16a34a;
}

.badge-todo {
  background: #fff7ed;
  color: #ea580c;
}

.code-card {
  background: #1e1b3a;
  padding: 26rpx 28rpx;
  box-shadow: none;
}

.code-line {
  line-height: 1.85;
  white-space: pre-wrap;
}

.code-line text {
  font-family: 'SF Mono', Menlo, Consolas, monospace;
  font-size: 21rpx;
}

.c-key {
  color: #c4b5fd;
}

.c-fn {
  color: #93c5fd;
}

.c-str {
  color: #86efac;
}

.c-plain {
  color: #e5e7eb;
}

.tip {
  margin-top: 24rpx;
  padding: 24rpx 28rpx;
  border-radius: 20rpx;
  background: #fff7ed;
}

.tip-title {
  display: block;
  font-size: 24rpx;
  font-weight: 600;
  color: #c2410c;
  margin-bottom: 8rpx;
}

.tip-line {
  display: block;
  font-size: 22rpx;
  color: #7c5a3e;
  line-height: 1.8;
}
</style>
