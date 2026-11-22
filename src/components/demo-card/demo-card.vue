<template>
  <!--
    easycom 组件：只要放在 components/组件名/组件名.vue，
    页面里直接写 <demo-card> 就能用，无需 import / 注册。
  -->
  <view class="demo-card" @click="onClick">
    <view class="head">
      <view class="icon" :style="{ background: iconBg }">{{ icon }}</view>
      <view class="titles">
        <view class="title-row">
          <text class="title">{{ title }}</text>
          <text v-if="tag" class="card-tag">{{ tag }}</text>
        </view>
        <text class="desc">{{ desc }}</text>
      </view>
      <text class="chevron">›</text>
    </view>
    <view v-if="$slots.default" class="body">
      <slot />
    </view>
  </view>
</template>

<script>
export default {
  name: 'demo-card',
  props: {
    title: { type: String, default: '' },
    desc: { type: String, default: '' },
    icon: { type: String, default: '📘' },
    tag: { type: String, default: '' },
    iconBg: { type: String, default: '#eef0ff' },
  },
  emits: ['click'],
  methods: {
    onClick() {
      // 子组件通过 emit 把事件抛给父页面
      this.$emit('click')
    },
  },
}
</script>

<style scoped>
.demo-card {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 28rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 8rpx 30rpx rgba(31, 41, 55, 0.06);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.demo-card:active {
  transform: scale(0.985);
}

.head {
  display: flex;
  align-items: center;
}

.icon {
  width: 76rpx;
  height: 76rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36rpx;
  margin-right: 22rpx;
  flex-shrink: 0;
}

.titles {
  flex: 1;
  min-width: 0;
}

.title-row {
  display: flex;
  align-items: center;
}

.title {
  font-size: 30rpx;
  font-weight: 600;
  color: #1f2937;
}

.card-tag {
  margin-left: 12rpx;
  font-size: 20rpx;
  color: #4f46e5;
  background: #eef0ff;
  border-radius: 999rpx;
  padding: 2rpx 14rpx;
}

.desc {
  display: block;
  margin-top: 4rpx;
  font-size: 24rpx;
  color: #8a94a6;
  line-height: 1.5;
}

.chevron {
  font-size: 40rpx;
  color: #c0c6d4;
  margin-left: 12rpx;
}

.body {
  margin-top: 20rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #f0f1f5;
}
</style>
