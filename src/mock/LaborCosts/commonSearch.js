/**
 * 人力成本计提汇总 - 通用搜索配置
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
      key: 'orgcode',
      placeholder: '公司主体',
      dataSourceCode: 'GetNCCust',
      remote: true,
      clearable: true,
      filterable: true
    },
    {
      type: 'select',
      width: '150px',
      span: 6,
      label: '核算类型',
      class: 'filter-item',
      value: '',
      key: 'accounting_type',
      placeholder: '核算类型',
      dataSourceCode: 'rl_accounting_type',
      clearable: true,
      filterable: true
    },
    {
      type: 'select',
      width: '150px',
      span: 6,
      label: '成本中心',
      class: 'filter-item',
      value: '',
      key: 'cost_center',
      placeholder: '成本中心',
      dataSourceCode: 'cost_center_tbl',
      clearable: true,
      filterable: true
    },
    {
      type: 'select',
      width: '150px',
      span: 6,
      label: '成本中心类型',
      class: 'filter-item',
      value: '',
      key: 'cost_type',
      remote: true,
      placeholder: '成本中心类型',
      dataSourceCode: 'rl_cost_type',
      clearable: true,
      filterable: true
    },
    {
      type: 'date',
      subtype: 'month',
      span: 12,
      label: '会计时间起',
      class: 'filter-item',
      value: '',
      key: 'start_period',
      placeholder: '会计时间起',
      format: 'yyyy-MM',
      'value-format': 'yyyy-MM',
      clearable: true
    },
    {
      type: 'date',
      subtype: 'month',
      span: 12,
      label: '会计时间止',
      class: 'filter-item',
      value: '',
      key: 'end_period',
      placeholder: '会计时间止',
      format: 'yyyy-MM',
      'value-format': 'yyyy-MM',
      clearable: true
    },
    {
      type: 'select',
      width: '150px',
      span: 6,
      label: '推送状态',
      class: 'filter-item',
      value: '',
      key: 'nc_status',
      placeholder: '推送状态',
      dataSourceCode: 'rl_nc_status',
      clearable: true,
      filterable: true
    },
    {
      type: 'input',
      width: '150px',
      span: 6,
      label: '计提单据',
      class: 'filter-item',
      value: '',
      key: 'sourcecode',
      placeholder: '计提单据',
      subtype: 'text',
      clearable: true
    },
    {
      type: 'input',
      width: '150px',
      span: 6,
      label: '冲销计提单据号',
      class: 'filter-item',
      value: '',
      key: 'reversal_sourcecode',
      placeholder: '冲销计提单据号',
      subtype: 'text',
      clearable: true
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetLaborCostsList'
    }
  }
}
