/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-03-03 15:49:50
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-10 17:40:14
 */
/**
 * @description: 操作按钮权限
 * @param  {[type]} ctx              [详情表单数据]
 * @param  {[type]} operateType        [delete：删除，copy：复制]
 * @return {*}
 */
export default function isShowOrderBtn(formValue, commonModelData, operateType) {
  if (!commonModelData || !commonModelData['detail']) return false
  const {
    detail: {
      operationBtnConfig = []
    }
  } = commonModelData
  const {
    isShow,
    otherConfig
  } = operationBtnConfig.filter(item => item.type === operateType)[0] || {}
  if (!isShow || !otherConfig) {
    return false
  } else {
    const len = Object.keys(otherConfig).length
    for (let i = 0; i < len; i++) {
      const {
        field,
        value,
        op
      } = otherConfig[i]
      switch (op) {
        case '=':
          if (formValue[field] !== value) {
            return false
          }
          break
        default:
          break
      }
    }
    return isShow
  }
}
