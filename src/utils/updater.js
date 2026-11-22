// 热更新（wgt）演示
// 流程：GET 版本接口 -> 比较版本 -> 下载 .wgt -> plus.runtime.install -> 重启
// 在 .env.local 中配置 VITE_UPDATE_URL，指向自己的 HTTPS 版本接口。
export const UPDATE_URL = import.meta.env.VITE_UPDATE_URL || ''

export function compareVersion(a, b) {
  const pa = String(a || '0').split('.').map((n) => parseInt(n, 10) || 0)
  const pb = String(b || '0').split('.').map((n) => parseInt(n, 10) || 0)
  const len = Math.max(pa.length, pb.length)
  for (let i = 0; i < len; i++) {
    const x = pa[i] || 0
    const y = pb[i] || 0
    if (x > y) return 1
    if (x < y) return -1
  }
  return 0
}

// 取当前运行的 wgt 版本（注意：不是 APK 的版本号）
export function getAppInfo() {
  return new Promise((resolve) => {
    // #ifdef APP-PLUS
    plus.runtime.getProperty(plus.runtime.appid, (info) => {
      resolve({
        platform: 'app',
        appid: plus.runtime.appid,
        version: info.version || '',
        nativeVersion: plus.runtime.version || '',
      })
    })
    // #endif
    // #ifndef APP-PLUS
    resolve({ platform: 'h5', appid: '', version: '', nativeVersion: '' })
    // #endif
  })
}

export function checkUpdate() {
  return getAppInfo().then(
    (info) =>
      new Promise((resolve, reject) => {
        // #ifndef APP-PLUS
        reject(new Error('当前是 H5 环境，wgt 热更新只能在 App 里体验'))
        return
        // #endif
        if (!UPDATE_URL) {
          reject(new Error('请在 .env.local 中配置 VITE_UPDATE_URL 后重新打包'))
          return
        }
        uni.request({
          url: `${UPDATE_URL}?t=${Date.now()}`,
          method: 'GET',
          timeout: 10000,
          success: (res) => {
            if (res.statusCode !== 200) {
              reject(new Error(`版本接口返回 HTTP ${res.statusCode}`))
              return
            }
            const remote = res.data || {}
            if (!remote.version || !remote.url) {
              reject(new Error('版本接口缺少 version 或 url 字段'))
              return
            }
            resolve({
              info,
              remote,
              hasUpdate: compareVersion(remote.version, info.version) > 0,
            })
          },
          fail: (err) => reject(new Error(err.errMsg || '版本接口请求失败')),
        })
      })
  )
}

export function downloadAndInstall(remote, onProgress) {
  return new Promise((resolve, reject) => {
    // #ifndef APP-PLUS
    reject(new Error('只有 App 端才能安装 wgt'))
    return
    // #endif
    const task = uni.downloadFile({
      url: remote.url,
      success: (res) => {
        if (res.statusCode !== 200) {
          reject(new Error(`下载 wgt 失败：HTTP ${res.statusCode}`))
          return
        }
        plus.runtime.install(
          res.tempFilePath,
          { force: !!remote.force },
          () => resolve(res.tempFilePath),
          (e) => reject(new Error((e && e.message) || 'wgt 安装失败'))
        )
      },
      fail: (err) => reject(new Error(err.errMsg || 'wgt 下载失败')),
    })
    if (task && typeof task.onProgressUpdate === 'function') {
      task.onProgressUpdate((p) => {
        if (onProgress) onProgress(p.progress || 0)
      })
    }
  })
}

export function restartApp() {
  // #ifdef APP-PLUS
  plus.runtime.restart()
  // #endif
}
