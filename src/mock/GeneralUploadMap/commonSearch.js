/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-07-26 13:23:29
 * @LastEditors: your name
 * @LastEditTime: 2022-10-25 17:26:30
 * @FilePath: \oak\src\mock\GeneralUploadMap\commonSearch.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

const searchData = {
  // 生成报表
  'DocModel': 'GeneralUploadMap',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '模板名称',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'template_id',
      'placeholder': '请选择模板名称',
      'dataSourceCode': 'config_id'
    },

    {
      'type': 'input',
      'span': '6',
      'width': '140px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'table_name',
      'clearable': true,
      'placeholder': '保存表名'
    }

  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/toolBox/creatGeneralUploadMap?type=1' // 将要前往的路径
    }
  }
}

export default searchData
