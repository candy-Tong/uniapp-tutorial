<template>
  <view class="page-body">
    <view class="head">
      <view class="head-title">常用组件 & 交互</view>
      <view class="head-sub">
        uni-app 的组件名和微信小程序一致：view / text / image / swiper / picker … 写一次，多端渲染。
      </view>
    </view>

    <!-- 轮播 -->
    <view class="section-title"><text>swiper 轮播</text><text class="muted">自动播放</text></view>
    <swiper
      class="banner"
      :indicator-dots="true"
      indicator-color="rgba(255,255,255,0.45)"
      indicator-active-color="#ffffff"
      :autoplay="true"
      :interval="3500"
      :circular="true"
    >
      <swiper-item v-for="banner in banners" :key="banner.title">
        <view class="banner-item" :style="{ background: banner.bg }">
          <text class="banner-emoji">{{ banner.emoji }}</text>
          <text class="banner-title">{{ banner.title }}</text>
          <text class="banner-desc">{{ banner.desc }}</text>
        </view>
      </swiper-item>
    </swiper>

    <!-- 表单 -->
    <view class="section-title"><text>表单控件</text><text class="muted">v-model / 事件</text></view>
    <view class="card">
      <view class="field">
        <text class="label">昵称</text>
        <input v-model="form.nickname" class="input" placeholder="点这里输入" placeholder-class="ph" />
      </view>
      <view class="field">
        <text class="label">消息通知</text>
        <switch :checked="form.notify" color="#4f46e5" @change="form.notify = $event.detail.value" />
      </view>
      <view class="field field-column">
        <view class="row-between field-head">
          <text class="label">音量</text>
          <text class="value">{{ form.volume }}</text>
        </view>
        <slider
          :value="form.volume"
          min="0"
          max="100"
          activeColor="#4f46e5"
          backgroundColor="#e5e7eb"
          block-color="#4f46e5"
          :block-size="20"
          @changing="onVolume"
          @change="onVolume"
        />
      </view>
      <view class="field field-column">
        <text class="label field-head">性别</text>
        <radio-group class="options" @change="onGender">
          <label v-for="g in genders" :key="g.value" class="option">
            <radio :value="g.value" :checked="form.gender === g.value" color="#4f46e5" />
            <text class="option-text">{{ g.label }}</text>
          </label>
        </radio-group>
      </view>
      <view class="field field-column">
        <text class="label field-head">兴趣（多选）</text>
        <checkbox-group class="options" @change="onHobbies">
          <label v-for="h in hobbies" :key="h.value" class="option">
            <checkbox :value="h.value" :checked="form.hobbies.includes(h.value)" color="#4f46e5" />
            <text class="option-text">{{ h.label }}</text>
          </label>
        </checkbox-group>
      </view>
      <view class="field">
        <text class="label">城市</text>
        <picker mode="selector" :range="cities" :value="form.cityIndex" @change="onCity">
          <view class="picker-value">
            {{ cities[form.cityIndex] }}
            <text class="picker-arrow">›</text>
          </view>
        </picker>
      </view>
    </view>

    <!-- 进度条 -->
    <view class="card progress-card">
      <view class="row-between">
        <text class="label">用 slider 控制进度条</text>
        <text class="value">{{ form.volume }}%</text>
      </view>
      <view class="progress-track">
        <view class="progress-bar" :style="{ width: form.volume + '%' }"></view>
      </view>
    </view>

    <!-- 交互 API -->
    <view class="section-title"><text>交互 API</text><text class="muted">一行调用</text></view>
    <view class="card">
      <view class="api-grid">
        <button class="btn btn-ghost api-btn" @click="toast">轻提示</button>
        <button class="btn btn-ghost api-btn" @click="modal">确认弹窗</button>
        <button class="btn btn-ghost api-btn" @click="actionSheet">操作菜单</button>
        <button class="btn btn-ghost api-btn" @click="loading">Loading</button>
      </view>
    </view>

    <!-- 表单结果 -->
    <view class="card result-card">
      <view class="result-title">当前表单数据</view>
      <view class="result-row">
        <text class="result-key">昵称</text>
        <text class="result-val">{{ form.nickname || '（空）' }}</text>
      </view>
      <view class="result-row">
        <text class="result-key">通知</text>
        <text class="result-val">{{ form.notify ? '开' : '关' }}</text>
      </view>
      <view class="result-row">
        <text class="result-key">性别</text>
        <text class="result-val">{{ genderLabel }}</text>
      </view>
      <view class="result-row">
        <text class="result-key">兴趣</text>
        <text class="result-val">{{ hobbyLabels || '（未选）' }}</text>
      </view>
    </view>

    <view class="tip">
      <text class="tip-title">尺寸单位 rpx</text>
      <text class="tip-line">· 750rpx 等于屏幕宽度：手机上是 375px，宽屏 H5 会自动换算并限宽。</text>
      <text class="tip-line">· 布局优先 flex；文字用 text，容器用 view。</text>
      <text class="tip-line">· 组件标签写法和 Vue 组件一致，自定义组件可用 kebab-case。</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      banners: [
        { emoji: '🚀', title: '一套代码，多端运行', desc: 'H5 / 小程序 / App', bg: 'linear-gradient(135deg,#4f46e5,#7c3aed)' },
        { emoji: '🧱', title: 'Vue 3 语法', desc: '组合式 / 选项式都支持', bg: 'linear-gradient(135deg,#0ea5e9,#2563eb)' },
        { emoji: '🎯', title: '接近原生体验', desc: '组件与 API 跨端一致', bg: 'linear-gradient(135deg,#f97316,#ef4444)' },
      ],
      genders: [
        { label: '男', value: 'male' },
        { label: '女', value: 'female' },
        { label: '保密', value: 'secret' },
      ],
      hobbies: [
        { label: '写代码', value: 'coding' },
        { label: '运动', value: 'sports' },
        { label: '音乐', value: 'music' },
        { label: '旅行', value: 'travel' },
      ],
      cities: ['北京', '上海', '广州', '深圳', '杭州', '成都'],
      form: {
        nickname: '',
        notify: true,
        volume: 40,
        gender: 'male',
        hobbies: ['coding'],
        cityIndex: 0,
      },
    }
  },
  computed: {
    genderLabel() {
      const item = this.genders.find((g) => g.value === this.form.gender)
      return item ? item.label : '未选择'
    },
    hobbyLabels() {
      return this.hobbies
        .filter((h) => this.form.hobbies.includes(h.value))
        .map((h) => h.label)
        .join('、')
    },
  },
  methods: {
    onVolume(e) {
      this.form.volume = e.detail.value
    },
    onGender(e) {
      this.form.gender = e.detail.value
    },
    onHobbies(e) {
      this.form.hobbies = e.detail.value
    },
    onCity(e) {
      this.form.cityIndex = Number(e.detail.value)
      uni.showToast({ title: `已选择 ${this.cities[this.form.cityIndex]}`, icon: 'none' })
    },
    toast() {
      uni.showToast({ title: 'Hello uni-app', icon: 'success' })
    },
    modal() {
      uni.showModal({
        title: '确认操作',
        content: '这是一个原生风格的确认弹窗，各端表现略有差异。',
        confirmText: '知道了',
        success: (res) => {
          if (res.confirm) {
            uni.showToast({ title: '你点了确定', icon: 'none' })
          }
        },
      })
    },
    actionSheet() {
      uni.showActionSheet({
        itemList: ['保存草稿', '分享给朋友', '删除'],
        success: (res) => {
          uni.showToast({ title: `选择了第 ${res.tapIndex + 1} 项`, icon: 'none' })
        },
      })
    },
    loading() {
      uni.showLoading({ title: '加载中', mask: true })
      setTimeout(() => {
        uni.hideLoading()
        uni.showToast({ title: '加载完成', icon: 'none' })
      }, 1200)
    },
  },
}
</script>

<style scoped>
.head {
  padding: 20rpx 8rpx 24rpx;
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

.banner {
  height: 280rpx;
  border-radius: 28rpx;
  overflow: hidden;
  box-shadow: 0 16rpx 40rpx rgba(79, 70, 229, 0.22);
}

.banner-item {
  height: 280rpx;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 0 40rpx;
  box-sizing: border-box;
}

.banner-emoji {
  font-size: 40rpx;
}

.banner-title {
  margin-top: 10rpx;
  font-size: 36rpx;
  font-weight: 700;
  color: #ffffff;
}

.banner-desc {
  margin-top: 6rpx;
  font-size: 23rpx;
  color: rgba(255, 255, 255, 0.8);
}

.field {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22rpx 0;
  border-bottom: 1rpx solid #f0f1f5;
}

.field-column {
  display: block;
}

.field-head {
  margin-bottom: 10rpx;
}

.label {
  font-size: 27rpx;
  color: #374151;
  flex-shrink: 0;
}

.input {
  flex: 1;
  text-align: right;
  font-size: 27rpx;
  margin-left: 24rpx;
}

.ph {
  color: #b3bac6;
}

.value {
  font-size: 25rpx;
  color: #4f46e5;
  font-weight: 600;
}

.options {
  display: flex;
  flex-wrap: wrap;
}

.option {
  display: flex;
  align-items: center;
  margin-right: 34rpx;
  margin-top: 8rpx;
}

.option-text {
  font-size: 25rpx;
  color: #4b5563;
  margin-left: 6rpx;
}

.picker-value {
  display: flex;
  align-items: center;
  font-size: 26rpx;
  color: #4f46e5;
}

.picker-arrow {
  margin-left: 8rpx;
  color: #c0c6d4;
  font-size: 32rpx;
}

.progress-card {
  padding-top: 24rpx;
}

.progress-track {
  height: 16rpx;
  background: #eef0f6;
  border-radius: 999rpx;
  margin-top: 18rpx;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  border-radius: 999rpx;
  background: linear-gradient(90deg, #4f46e5, #8b5cf6);
  transition: width 0.15s ease;
}

.api-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.api-btn {
  width: 48.5%;
  height: 76rpx;
  font-size: 25rpx;
  margin-bottom: 18rpx;
}

.result-card {
  background: #1e1b3a;
  color: #e5e7eb;
}

.result-title {
  font-size: 26rpx;
  font-weight: 600;
  margin-bottom: 12rpx;
}

.result-row {
  display: flex;
  justify-content: space-between;
  padding: 8rpx 0;
}

.result-key {
  font-size: 23rpx;
  color: #9ca3af;
}

.result-val {
  font-size: 23rpx;
  color: #c4b5fd;
  max-width: 70%;
  text-align: right;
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
