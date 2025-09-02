/*
 * @Author: shirongrong@shjinjia.com.cn
 * @Date: 2022-09-21 10:05:09
 * @LastEditors: shirongrong@shjinjia.com.cn
 * @LastEditTime: 2022-09-30 17:44:33
 * @FilePath: \oak\src\mock\NcShopScopeConfig\commonSearch.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

const searchData = {
  // 业财一体化配置
  'DocModel': 'NcShopScopeConfig',
  'isShowMore': false,
  'searchHeaderList': [

    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '店铺性质',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'shop_nature',
      'placeholder': '店铺性质',
      'dataSourreId': '165',
      'dataSourceCode': 'nc_shop_scope_brand_nature'
    },

    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'shop_brand',
      'placeholder': '品牌',
      'dataSourreId': '165',
      'dataSourceCode': 'nc_shop_brand_base'
    },

    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '平台',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'platform',
      'placeholder': '平台',
      'dataSourreId': '165',
      'dataSourceCode': 'nc_shop_platfrom_base_astnc'
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '是否参与分摊',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'is_share',
      'placeholder': '是否参与分摊',
      'dataSourreId': '165',
      'dataSourceCode': 'nc_shop_scope_config'
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '店铺',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'nc_shop_no',
      'placeholder': '店铺',
      'dataSourreId': '165',
      'dataSourceCode': 'nc-shop-name'
    }

  ]

}

export default searchData
