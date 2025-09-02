/*
 * @Author: etong
 * @Date: 2021-10-09 15:37:48
 * @LastEditTime: 2021-10-11 17:38:02
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\store\modules\routerMap\views\test.js
 * Think first, Program later
 */
const map = {
  // 测试通用列表插槽
  testListSlots: () => import('@/views/testSlots/index.vue'),
  // 测试通用表单插槽
  testFormSlots: () => import('@/views/testSlots/form.vue')
}

export default map
