<template>
  <view class="page-body">
    <view class="card timer-card">
      <text class="timer-status" role="status">{{ labels.status }}</text>
      <text class="timer-value" role="timer">{{ displayTime }}</text>
      <view class="timer-track">
        <view class="timer-progress" :style="{ width: `${elapsedPercent}%` }"></view>
      </view>
    </view>

    <view class="card">
      <view class="card-title">倒计时时长</view>
      <view class="button-row">
        <button
          v-for="seconds in presets"
          :key="seconds"
          class="btn row-button preset-button"
          :class="durationSeconds === seconds ? 'btn-ghost' : 'btn-plain'"
          :aria-pressed="durationSeconds === seconds"
          :disabled="isRunning"
          @click="selectDuration(seconds)"
        >
          {{ seconds }} 秒
        </button>
      </view>
      <view class="button-row">
        <button class="btn btn-primary row-button" @click="toggleCountdown">{{ labels.action }}</button>
        <button class="btn btn-plain row-button" @click="resetCountdown">重置</button>
      </view>
    </view>

    <view class="card">
      <view class="card-title">页面切换实验</view>
      <view class="experiment-description">
        计时中打开路由示例，等几秒后点「返回上一页」。倒计时页面隐藏期间停止刷新，回来时会按经过的时间校准。
      </view>
      <button class="btn btn-ghost experiment-button" @click="openRouteDemo">打开路由示例</button>
    </view>
  </view>
</template>

<script>
const DEFAULT_SECONDS = 30
const COUNTDOWN_LABELS = {
  ready: { status: '准备开始', action: '开始' },
  running: { status: '计时中', action: '暂停' },
  paused: { status: '已暂停', action: '继续' },
  finished: { status: '时间到', action: '重新开始' },
}

export default {
  data() {
    return {
      presets: [10, DEFAULT_SECONDS, 60],
      durationSeconds: DEFAULT_SECONDS,
      remainingMs: DEFAULT_SECONDS * 1000,
      deadlineMs: null,
      refreshTimer: null,
      status: 'ready',
    }
  },
  computed: {
    durationMs() {
      return this.durationSeconds * 1000
    },
    isRunning() {
      return this.status === 'running'
    },
    labels() {
      return COUNTDOWN_LABELS[this.status]
    },
    displayTime() {
      const totalSeconds = Math.ceil(this.remainingMs / 1000)
      const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
      const seconds = String(totalSeconds % 60).padStart(2, '0')
      return `${minutes}:${seconds}`
    },
    elapsedPercent() {
      return Math.max(0, 1 - this.remainingMs / this.durationMs) * 100
    },
  },
  onShow() {
    this.startRefresh()
  },
  onHide() {
    // 保留截止时间。页面再次显示时，可以直接算出隐藏期间经过的时间。
    this.stopRefresh()
  },
  onUnload() {
    this.stopRefresh()
  },
  methods: {
    selectDuration(seconds) {
      if (this.isRunning) return
      this.durationSeconds = seconds
      this.resetCountdown()
    },
    toggleCountdown() {
      if (this.isRunning) {
        this.pauseCountdown()
        return
      }

      if (this.status === 'finished') this.remainingMs = this.durationMs
      this.deadlineMs = Date.now() + this.remainingMs
      this.status = 'running'
      this.startRefresh()
    },
    pauseCountdown() {
      // 先计算按下按钮时的剩余时间，保留不足一秒的部分。
      this.syncRemaining()
      if (!this.isRunning) return
      this.status = 'paused'
      this.deadlineMs = null
      this.stopRefresh()
    },
    resetCountdown() {
      this.stopRefresh()
      this.status = 'ready'
      this.deadlineMs = null
      this.remainingMs = this.durationMs
    },
    syncRemaining() {
      // 以截止时间为准，即使刷新回调延迟，也能显示正确的剩余时间。
      this.remainingMs = Math.max(0, this.deadlineMs - Date.now())
      if (this.remainingMs === 0) {
        this.status = 'finished'
        this.deadlineMs = null
        this.stopRefresh()
      }
    },
    startRefresh() {
      if (!this.isRunning || this.refreshTimer !== null) return
      this.syncRemaining()
      if (this.isRunning) this.refreshTimer = setInterval(() => this.syncRemaining(), 100)
    },
    stopRefresh() {
      if (this.refreshTimer !== null) {
        clearInterval(this.refreshTimer)
        this.refreshTimer = null
      }
    },
    openRouteDemo() {
      uni.navigateTo({ url: '/pages/detail/detail?source=countdown' })
    },
  },
}
</script>

<style scoped>
.experiment-description {
  margin-top: 8rpx;
  color: #5c667a;
  font-size: 26rpx;
  line-height: 1.6;
}

.timer-card {
  padding: 32rpx;
  color: #ffffff;
  background: #262153;
  text-align: center;
}

.timer-status {
  display: block;
  color: #d8d3ff;
  font-size: 26rpx;
}

.timer-value {
  display: block;
  margin: 8rpx 0 24rpx;
  font-size: 108rpx;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}

.timer-track {
  height: 10rpx;
  overflow: hidden;
  border-radius: 10rpx;
  background: #4c457a;
}

.timer-progress {
  height: 100%;
  border-radius: 10rpx;
  background: #ada4ff;
}

.card-title {
  font-size: 29rpx;
  font-weight: 600;
}

.button-row {
  display: flex;
  margin-top: 20rpx;
}

.row-button {
  flex: 1;
  min-width: 0;
  padding: 0 8rpx;
}

.row-button + .row-button {
  margin-left: 16rpx;
}

.preset-button {
  height: 72rpx;
  font-size: 26rpx;
}

.experiment-button {
  margin-top: 20rpx;
}
</style>
