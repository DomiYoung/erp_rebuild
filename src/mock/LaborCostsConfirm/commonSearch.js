/**
 * 人力成本支付确认 - 通用搜索配置
 * 基于JSON配置生成
 */

export default {
  DocModel: 'LaborCosts',
  isShowMore: false,
  searchHeaderList: [
    {
      type: 'select',
      width: '150px',
      span: 6,
      label: '公司主体',
      class: 'filter-item',
      value: '',
      key: 'payment_org',
      placeholder: '公司主体',
      dataSourceCode: 'GetNCCust',
      clearable: true,
      filterable: true
    },
    {
      type: 'input',
      width: '150px',
      span: 6,
      label: '收款方',
      class: 'filter-item',
      value: '',
      key: 'payee',
      placeholder: '收款方',
      clearable: true,
      filterable: true
    },
    {
      type: 'date',
      span: 12,
      label: '支付日期起',
      class: 'filter-item',
      value: '',
      key: 'pay_start',
      placeholder: '支付日期起',
      format: 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      clearable: true
    },
    {
      type: 'date',
      span: 12,
      label: '支付日期止',
      class: 'filter-item',
      value: '',
      key: 'pay_end',
      placeholder: '支付日期止',
      format: 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      clearable: true
    },
    {
      type: 'input',
      width: '150px',
      span: 6,
      label: '业务类型',
      class: 'filter-item',
      value: '',
      key: 'business_type',
      placeholder: '业务类型',
      clearable: true,
      filterable: true
    },
    {
      type: 'select',
      width: '150px',
      span: 6,
      label: '推送预计账',
      class: 'filter-item',
      value: '',
      key: 'nc_status',
      placeholder: '推送预计账',
      dataSourceCode: 'labor_nc_status',
      clearable: true,
      filterable: true
    },
    {
      type: 'select',
      width: '150px',
      span: 6,
      label: '匹配明细',
      class: 'filter-item',
      value: '',
      key: 'match_type',
      placeholder: '匹配明细',
      dataSourceCode: 'rl_is_match',
      clearable: true,
      filterable: true
    },
    {
      type: 'input',
      width: '150px',
      span: 6,
      label: '付款单号',
      class: 'filter-item',
      value: '',
      key: 'payment_order_no',
      placeholder: '付款单号',
      subtype: 'text',
      clearable: true
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetLaborCostsConfirmList'
    }
  }
}
