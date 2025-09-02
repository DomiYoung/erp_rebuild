/*
 * @Author: etong
 * @Date: 2021-09-27 17:40:25
 * @LastEditTime: 2021-11-29 14:07:43
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\mock\BrandLeaderOrder\commonForm.js
 * Think first, Program later
 */
/*
 * @Author: etong
 * @Date: 2021-09-27 17:40:25
 * @LastEditTime: 2021-09-29 15:26:25
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BrandLeaderOrder\commonForm.js
 * Think first, Program later
 */
const formdata = {
  'DocModel': 'BrandLeaderOrder',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  isShowRevokeBtnGroup: false, // 是否显示撤回按钮
  isShowApproveBtnGroup: false, // 是否显示审核按钮
  'formItemList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ],
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '32',
      'dataSourceCode': 'GetBrandInfo'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '负责人',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ],
      'key': 'leader_id',
      'placeholder': '负责人',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '成品采购',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ],
      'key': 'purchase_user_id',
      'placeholder': '成品采购',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌BGM',
      'value': [],
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'multiple': true,
      'key': 'brand_bgm_user_ids',
      'placeholder': '品牌BGM',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌MD',
      'value': [],
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'multiple': true,
      'key': 'brand_md_user_ids',
      'placeholder': '请填写',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌PM',
      'value': [],
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'multiple': true,
      'key': 'brand_pm_user_ids',
      'placeholder': '请填写',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌TMKT',
      'value': [],
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'multiple': true,
      'key': 'brand_tmkt_user_ids',
      'placeholder': '请填写',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '财务BP',
      'value': [],
      'subtype': 'text',
      'multiple': true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_bp_user_ids',
      'placeholder': '请填写',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌DP',
      'value': [],
      'subtype': 'text',
      'multiple': true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_dp_user_ids',
      'placeholder': '请填写',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '产品开发',
      'value': [],
      'subtype': 'text',
      'multiple': true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_product_user_ids',
      'placeholder': '请填写',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    }
  ]
}
export default formdata
