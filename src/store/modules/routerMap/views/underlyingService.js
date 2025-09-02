// 底层服务
const map = {
  docStorageManagement: () => import('@/views/underlyingService/DocStorageManagement'), // 文件存储管理
  docAccessLog: () => import('@/views/underlyingService/DocAccessLog'), // 文件访问日志
  docPermissionManagement: () => import('@/views/underlyingService/DocPermissionManagement'), // 文件权限管理
  deadLetterQueueTablelist: () => import('@/views/underlyingService/DeadLetterQueueTablelist'), // 死信队列
  configurationList: () => import('@/views/underlyingService/ConfigurationList') // 死信队列配置列表

}

export default map
