/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-04-22 15:58:39
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-16 16:59:43
 */
const formdata = {
  'DocModel': 'AdDingtalkContractRelationModule',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false,
  'formItemList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '钉钉/飞书号',
      'value': '',
      'key': 'dingtalk_no',
      'placeholder': '请输入钉钉/飞书号',
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请输入钉钉/飞书号'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '合同号',
      'value': '',
      'key': 'contract_no',
      'placeholder': '请输入合同号',
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请输入合同号'
        }
      ]
    }
  ]
}

export default formdata
