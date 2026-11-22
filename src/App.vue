<script>
export default {
  // 应用生命周期：整个应用只执行一次
  onLaunch() {
    console.log('[App] onLaunch：应用启动')
    // 演示：首次启动写入一条本地记录
    if (!uni.getStorageSync('uni-demo:launchCount')) {
      uni.setStorageSync('uni-demo:launchCount', 1)
    } else {
      uni.setStorageSync('uni-demo:launchCount', uni.getStorageSync('uni-demo:launchCount') + 1)
    }
  },
  onShow() {
    console.log('[App] onShow：应用进入前台')
  },
  onHide() {
    console.log('[App] onHide：应用进入后台')
  },
}
</script>

<style>
/* 全局样式：所有页面共享，相当于网页的 global.css */
page {
  background-color: #f4f5fb;
  color: #1f2937;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Helvetica Neue', Helvetica,
    'Microsoft YaHei', sans-serif;
  font-size: 28rpx;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

/* 页面内容容器：H5 宽屏时居中，手机上占满 */
.page-body {
  max-width: 720px;
  margin: 0 auto;
  padding: 24rpx 24rpx 60rpx;
  box-sizing: border-box;
}

/* 底部有 tabBar 的页面多留一点空间 */
.page-body.with-tabbar {
  padding-bottom: 140rpx;
}

.card {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 28rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 8rpx 30rpx rgba(31, 41, 55, 0.06);
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 30rpx;
  font-weight: 600;
  margin: 36rpx 8rpx 16rpx;
}

.muted {
  color: #8a94a6;
  font-size: 24rpx;
}

/* 主按钮：注意小程序里 button 自带边框，需要用 ::after 去掉 */
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 84rpx;
  border-radius: 18rpx;
  font-size: 28rpx;
  font-weight: 500;
  padding: 0 32rpx;
  margin: 0;
  line-height: 1;
}

.btn::after {
  border: none;
}

.btn-primary {
  background: #4f46e5;
  color: #ffffff;
}

.btn-ghost {
  background: #eef0ff;
  color: #4f46e5;
}

.btn-plain {
  background: #ffffff;
  color: #374151;
  border: 1rpx solid #e5e7eb;
}

.tag {
  display: inline-flex;
  align-items: center;
  height: 40rpx;
  padding: 0 16rpx;
  border-radius: 999rpx;
  font-size: 22rpx;
  background: #eef0ff;
  color: #4f46e5;
}

.row {
  display: flex;
  align-items: center;
}

.row-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.arrow {
  color: #c0c6d4;
  font-size: 30rpx;
}

.divider {
  height: 1rpx;
  background: #f0f1f5;
  margin: 20rpx 0;
}
</style>
