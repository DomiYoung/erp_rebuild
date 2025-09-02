// 全局 polyfills
// 确保 regeneratorRuntime 在全局可用
import 'regenerator-runtime/runtime'

// 将 regeneratorRuntime 挂载到 window 对象上，确保第三方库可以访问
if (typeof window !== 'undefined') {
  window.regeneratorRuntime = regeneratorRuntime
}