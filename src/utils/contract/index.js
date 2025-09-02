/**
 * 写入合同固有字段
 * @param 配置单项
 * @returns {object}
 */
export function handleSetValue(element, contractInfo, signatoryList) {
  try {
    // 开始时间，结束时间，金额
    if (element.field_key === 'start_sign_time' || element.field_key === 'expire_time' || element.field_key ===
          'contract_amout') {
      this.$set(element, 'value', contractInfo[element.field_key])
    }
    if (element.field_key.indexOf('signatory_list') >= 0) {
      const i = (element.field_key.slice(element.field_key.indexOf('[') + 1, element.field_key.indexOf(']')))
      const b = element.field_key.slice(element.field_key.indexOf(']') + 2)
      element.value = signatoryList[i][b]
    }
    return element
  } catch (err) {
    this.$message({
      type: 'error',
      message: '未读取到完整信息，请补充完整签署方'
    })
  }
}
