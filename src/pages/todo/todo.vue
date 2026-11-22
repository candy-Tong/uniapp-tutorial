<template>
  <view class="page-body with-tabbar">
    <view class="head">
      <view>
        <view class="head-title">今天要做什么？</view>
        <view class="head-sub">
          还剩 <text class="strong">{{ remaining }}</text> 项未完成 · 已完成 {{ doneCount }} 项
        </view>
      </view>
      <view class="head-badge">本机存储</view>
    </view>

    <!-- 新增 -->
    <view class="card add-card">
      <view class="add-row">
        <input
          v-model="draft"
          class="add-input"
          type="text"
          placeholder="输入待办，回车或点右侧添加"
          placeholder-class="add-placeholder"
          confirm-type="done"
          :maxlength="40"
          @confirm="addTodo"
        />
        <button class="add-btn" :class="{ 'add-btn-off': !draft.trim() }" @click="addTodo">
          ＋
        </button>
      </view>
      <view class="quick-row">
        <text class="quick-label">试试：</text>
        <view
          v-for="preset in presets"
          :key="preset"
          class="quick-chip"
          @click="draft = preset"
        >
          {{ preset }}
        </view>
      </view>
    </view>

    <!-- 筛选 -->
    <view class="filters">
      <view
        v-for="filter in filters"
        :key="filter.value"
        class="filter"
        :class="{ 'filter-active': activeFilter === filter.value }"
        @click="activeFilter = filter.value"
      >
        {{ filter.label }}
        <text class="filter-count">{{ countOf(filter.value) }}</text>
      </view>
    </view>

    <!-- 列表 -->
    <view v-if="filteredTodos.length" class="card list-card">
      <view
        v-for="(todo, index) in filteredTodos"
        :key="todo.id"
        class="todo"
        :class="{ 'todo-last': index === filteredTodos.length - 1 }"
      >
        <view class="check" :class="{ 'check-done': todo.done }" @click="toggle(todo)">
          <text v-if="todo.done" class="check-mark">✓</text>
        </view>
        <view class="todo-main" @click="toggle(todo)">
          <text class="todo-text" :class="{ 'todo-done': todo.done }">{{ todo.text }}</text>
          <text class="todo-time">{{ todo.time }}</text>
        </view>
        <view class="delete" @click="remove(todo)">删除</view>
      </view>
    </view>

    <view v-else class="card empty">
      <view class="empty-icon">{{ activeFilter === 'done' ? '🎉' : '📝' }}</view>
      <view class="empty-title">
        {{ activeFilter === 'done' ? '还没有完成的事项' : '这里空空如也' }}
      </view>
      <view class="empty-desc">
        {{ activeFilter === 'done' ? '去完成一件小事吧' : '在上面输入一条待办，数据会存到本机' }}
      </view>
    </view>

    <!-- 底部操作 -->
    <view class="list-footer">
      <button class="btn btn-plain footer-btn" @click="clearDone">清除已完成</button>
      <button class="btn btn-ghost footer-btn" @click="resetDemo">恢复示例数据</button>
    </view>

    <view class="tip">
      <text class="tip-title">本页知识点</text>
      <text class="tip-line">· v-for 列表渲染 + :key</text>
      <text class="tip-line">· v-model 双向绑定 + @confirm 回车事件</text>
      <text class="tip-line">· uni.getStorageSync / setStorageSync 持久化</text>
      <text class="tip-line">· onLoad / onShow / onPullDownRefresh 生命周期</text>
      <text class="tip-line">· uni.showModal 二次确认、uni.showToast 轻提示</text>
    </view>
  </view>
</template>

<script>
const STORAGE_KEY = 'uni-demo:todos'

export default {
  data() {
    return {
      draft: '',
      activeFilter: 'all', // all | active | done
      filters: [
        { label: '全部', value: 'all' },
        { label: '未完成', value: 'active' },
        { label: '已完成', value: 'done' },
      ],
      presets: ['读 30 分钟书', '写周报', '跑步 3 公里'],
      todos: [],
    }
  },
  computed: {
    filteredTodos() {
      if (this.activeFilter === 'active') return this.todos.filter((t) => !t.done)
      if (this.activeFilter === 'done') return this.todos.filter((t) => t.done)
      return this.todos
    },
    remaining() {
      return this.todos.filter((t) => !t.done).length
    },
    doneCount() {
      return this.todos.filter((t) => t.done).length
    },
  },
  // 页面生命周期：onLoad 只执行一次，适合初始化
  onLoad() {
    this.load()
  },
  // onShow 每次页面显示都会执行（从别的页面返回也会）
  onShow() {
    this.load()
  },
  // 下拉刷新：需要在 pages.json 里开启 enablePullDownRefresh
  onPullDownRefresh() {
    this.load()
    setTimeout(() => {
      uni.stopPullDownRefresh()
      uni.showToast({ title: '已刷新', icon: 'none' })
    }, 400)
  },
  methods: {
    load() {
      try {
        const saved = uni.getStorageSync(STORAGE_KEY)
        if (saved && Array.isArray(saved) && saved.length) {
          this.todos = saved
        } else if (!saved) {
          // 第一次进入：放几条示例数据，方便直接看到效果
          this.todos = [
            { id: 'demo-1', text: '打开 uni-app 官方文档看一遍', done: true, time: '示例' },
            { id: 'demo-2', text: '把首页改成你自己的样子', done: false, time: '示例' },
            { id: 'demo-3', text: '运行一次 build:mp-weixin', done: false, time: '示例' },
          ]
          this.save()
        }
      } catch (e) {
        console.error('读取本地存储失败', e)
        this.todos = []
      }
    },
    save() {
      try {
        uni.setStorageSync(STORAGE_KEY, this.todos)
      } catch (e) {
        console.error('写入本地存储失败', e)
        uni.showToast({ title: '保存失败', icon: 'none' })
      }
    },
    addTodo() {
      const text = this.draft.trim()
      if (!text) {
        uni.showToast({ title: '先写点什么吧', icon: 'none' })
        return
      }
      this.todos.unshift({
        id: String(Date.now()),
        text,
        done: false,
        time: this.formatTime(new Date()),
      })
      this.draft = ''
      this.save()
      uni.showToast({ title: '已添加', icon: 'success' })
    },
    toggle(todo) {
      todo.done = !todo.done
      this.save()
    },
    remove(todo) {
      uni.showModal({
        title: '删除待办',
        content: `确定删除「${todo.text}」吗？`,
        confirmColor: '#ef4444',
        success: (res) => {
          if (!res.confirm) return
          this.todos = this.todos.filter((t) => t.id !== todo.id)
          this.save()
          uni.showToast({ title: '已删除', icon: 'none' })
        },
      })
    },
    clearDone() {
      const done = this.doneCount
      if (!done) {
        uni.showToast({ title: '还没有已完成的事项', icon: 'none' })
        return
      }
      uni.showModal({
        title: '清除已完成',
        content: `将删除 ${done} 条已完成事项，确定吗？`,
        success: (res) => {
          if (!res.confirm) return
          this.todos = this.todos.filter((t) => !t.done)
          this.save()
          uni.showToast({ title: `已清除 ${done} 条`, icon: 'none' })
        },
      })
    },
    resetDemo() {
      uni.showModal({
        title: '恢复示例数据',
        content: '当前待办会被示例数据覆盖，确定吗？',
        success: (res) => {
          if (!res.confirm) return
          uni.removeStorageSync(STORAGE_KEY)
          this.load()
          uni.showToast({ title: '已恢复', icon: 'none' })
        },
      })
    },
    countOf(value) {
      if (value === 'active') return this.remaining
      if (value === 'done') return this.doneCount
      return this.todos.length
    },
    formatTime(date) {
      const pad = (n) => String(n).padStart(2, '0')
      return `${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(
        date.getMinutes(),
      )}`
    },
  },
}
</script>

<style scoped>
.head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 20rpx 8rpx 26rpx;
}

.head-title {
  font-size: 42rpx;
  font-weight: 700;
  letter-spacing: 1rpx;
}

.head-sub {
  margin-top: 8rpx;
  font-size: 24rpx;
  color: #8a94a6;
}

.strong {
  color: #4f46e5;
  font-weight: 600;
}

.head-badge {
  font-size: 21rpx;
  color: #16a34a;
  background: #e9f9ef;
  border-radius: 999rpx;
  padding: 8rpx 18rpx;
  margin-top: 8rpx;
}

.add-card {
  padding: 24rpx;
}

.add-row {
  display: flex;
  align-items: center;
}

.add-input {
  flex: 1;
  height: 84rpx;
  background: #f4f5fb;
  border-radius: 18rpx;
  padding: 0 24rpx;
  font-size: 27rpx;
  box-sizing: border-box;
}

.add-placeholder {
  color: #aab2c0;
}

.add-btn {
  width: 84rpx;
  height: 84rpx;
  margin-left: 16rpx;
  padding: 0;
  border-radius: 18rpx;
  background: #4f46e5;
  color: #ffffff;
  font-size: 38rpx;
  line-height: 84rpx;
  text-align: center;
}

.add-btn::after {
  border: none;
}

.add-btn-off {
  background: #c7cbe8;
}

.quick-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 18rpx;
}

.quick-label {
  font-size: 22rpx;
  color: #9aa3b2;
  margin-right: 8rpx;
}

.quick-chip {
  font-size: 22rpx;
  color: #4f46e5;
  background: #eef0ff;
  border-radius: 999rpx;
  padding: 6rpx 18rpx;
  margin-right: 12rpx;
  margin-top: 8rpx;
}

.filters {
  display: flex;
  margin: 8rpx 0 20rpx;
}

.filter {
  display: flex;
  align-items: center;
  font-size: 25rpx;
  color: #6b7280;
  background: #ffffff;
  padding: 12rpx 26rpx;
  border-radius: 999rpx;
  margin-right: 14rpx;
  box-shadow: 0 4rpx 16rpx rgba(31, 41, 55, 0.04);
}

.filter-active {
  background: #4f46e5;
  color: #ffffff;
}

.filter-count {
  margin-left: 8rpx;
  font-size: 21rpx;
  opacity: 0.75;
}

.list-card {
  padding: 0 28rpx;
}

.todo {
  display: flex;
  align-items: center;
  padding: 26rpx 0;
  border-bottom: 1rpx solid #f0f1f5;
}

.todo-last {
  border-bottom: none;
}

.check {
  width: 44rpx;
  height: 44rpx;
  border-radius: 50%;
  border: 2rpx solid #d5d9e2;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 22rpx;
  flex-shrink: 0;
  transition: all 0.15s ease;
}

.check-done {
  background: #4f46e5;
  border-color: #4f46e5;
}

.check-mark {
  color: #ffffff;
  font-size: 24rpx;
  line-height: 1;
}

.todo-main {
  flex: 1;
  min-width: 0;
}

.todo-text {
  display: block;
  font-size: 28rpx;
  color: #1f2937;
  line-height: 1.5;
  word-break: break-all;
}

.todo-done {
  color: #b3bac6;
  text-decoration: line-through;
}

.todo-time {
  display: block;
  font-size: 21rpx;
  color: #aab2c0;
  margin-top: 4rpx;
}

.delete {
  font-size: 23rpx;
  color: #b3bac6;
  padding: 8rpx 4rpx 8rpx 20rpx;
  flex-shrink: 0;
}

.delete:active {
  color: #ef4444;
}

.empty {
  text-align: center;
  padding: 60rpx 28rpx;
}

.empty-icon {
  font-size: 60rpx;
}

.empty-title {
  margin-top: 12rpx;
  font-size: 28rpx;
  font-weight: 600;
}

.empty-desc {
  margin-top: 6rpx;
  font-size: 23rpx;
  color: #9aa3b2;
}

.list-footer {
  display: flex;
  margin-top: 8rpx;
}

.footer-btn {
  flex: 1;
  height: 76rpx;
  font-size: 25rpx;
}

.footer-btn:first-child {
  margin-right: 16rpx;
}

.tip {
  margin-top: 32rpx;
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
