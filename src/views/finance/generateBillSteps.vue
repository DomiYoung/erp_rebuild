<!--
 * @Author: etong
 * @Date: 2021-05-31 10:09:27
 * @LastEditTime: 2021-08-02 17:46:56
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\finance\generateBillSteps.vue
 * Think first, Program later
-->

<script>
import Pagination from '@/components/Pagination'
import { GetShopByClearingShop, GetBaseDataByCodetype } from '@/api/common'
import { parseTime } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import { GetBillCreateStepInfo, UpdateCreateStep } from '@/api/finance'
import checkPermission from '@/utils/permission' // 权限判断函数

export default {
  name: 'GenerateBillSteps',
  components: {
    Pagination
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      total: 0,
      activeTableRow: {},
      list: [], // 列表数据
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        shop_nos: '',
        settlement_period: parseTime(
          new Date(new Date().getFullYear(), new Date().getMonth() - 1),
          '{y}-{m}'
        )
      },
      shopList: [],
      fieldConf: {},
      batchLoading: false,
      permission: [],
      BASE_CDN_API: process.env.BASE_CDN_API
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  destroyed() {},
  methods: {
    parseTime,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getInfo() {
      // 结算店铺
      GetShopByClearingShop({
        is_kol_clearing: 1,
        realizable_method: -1
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'kol_settlement_create_step' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.permission = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    getList(data = {}) {
      const { tableListQuery = {}} = data
      const listQuery = Object.assign({}, this.listQuery)
      this.listQuery['shop_nos'] &&
        (listQuery['shop_nos'] = this.listQuery['shop_nos'].join(','))
      this.listLoading = true
      GetBillCreateStepInfo({ ...listQuery, ...tableListQuery }).then(
        response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            this.list = response.data.res_content.data_list
            this.total = response.data.res_content.total_count
            this.fieldConf = response.data.res_content.field_conf
            if (this.$refs.table) {
              this.$refs.table.bodyWrapper.scrollTop = 0
            }
            this.permissionAssignment()
          } else {
            return this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    /**
     * @description: 更新生成步骤状态
     * @param {*} row
     * @param {*} fieldCode
     * @param {*} bol
     * @return {*}
     */

    multipleOpr(row, fieldCode, bol) {
      let params = {}
      params = {
        is_batch: bol,
        shop_nos: row.shop_no,
        settlement_period: row.settlement_period,
        create_step: fieldCode
      }

      UpdateCreateStep(params).then(response => {
        if (response.data.res_status_code == 0) {
          params = null
          this.$message({
            type: 'success',
            message: '更新成功'
          })
          this.batchLoading = false
          document.body.click()
          this.handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    permissionAssignment() {
      this.fieldConf.field_list.forEach(a => {
        this.permission.forEach(b => {
          if (a.field_code == b.value) {
            this.$set(a, 'permission', b.memo.split(','))
          }
        })
      })
    },
    checkPermission
  },
  render: function(h) {
    const self = this
    const fieldListLen =
      self.fieldConf &&
      self.fieldConf['field_list'] &&
      self.fieldConf['field_list'].length
    return h(
      'div',
      {
        staticClass: 'app-container'
      },
      [
        h(
          'div',
          {
            staticClass: 'filter-container'
          },
          [
            h('ElDatePicker', {
              props: {
                value: self.listQuery.settlement_period,
                type: 'month',
                format: 'yyyy-MM',
                'value-format': 'yyyy-MM'
              },
              attrs: {
                placeholder: '结算账期'
              },
              staticClass: 'filter-item',
              style: {
                width: '200px'
              },
              on: {
                input: value => {
                  this.$set(this.listQuery, 'settlement_period', value)
                }
              }
            }),
            h(
              'ElSelect',
              {
                props: {
                  value: self.listQuery.shop_nos,
                  clearable: true,
                  multiple: true,
                  'collapse-tags': true,
                  filterable: true
                },
                attrs: {
                  placeholder: '结算店铺'
                },
                staticClass: 'filter-item',
                style: {
                  width: '200px'
                },
                on: {
                  change: value => {
                    this.$set(this.listQuery, 'shop_nos', value)
                  }
                }
              },
              self.shopList.map(item =>
                h('el-option', {
                  props: {
                    key: item.shop_no,
                    label: item.shop_name,
                    value: item.shop_no
                  }
                })
              )
            ),
            h('ElButton', {
              props: {
                type: 'primary',
                icon: 'el-icon-search'
              },
              directives: [
                {
                  name: 'waves'
                }
              ],
              staticClass: 'filter-item',
              on: {
                click: this.handleFilter
              }
            })
          ]
        ),
        h(
          'ElTable',
          {
            props: {
              height: '72vh',
              stripe: true,
              data: this.list,
              border: true,
              fit: true,
              'highlight-current-row': true,
              'header-cell-class-name': 'headerstyle2'
            },
            directives: [
              {
                name: 'loading',
                rawName: 'v-loading',
                value: self.listLoading,
                expression: 'listLoading'
              }
            ],
            staticClass: 'tableStyle2',
            staticStyle: {
              width: '100%'
            },
            key: 'table1',
            ref: 'table'
          },
          self.fieldConf &&
            self.fieldConf['field_list'] &&
            self.fieldConf['field_list'].map((item, columnIndex) => {
              return h('ElTableColumn', {
                attrs: {},
                props: {
                  width: (() => {
                    return item.field_width
                  })(),
                  renderHeader: function(row, column) {
                    return h(
                      'ElPopover',
                      {
                        props: {
                          title: '批量修改',
                          trigger: 'click',
                          placement: 'top',
                          width: '200px'
                        }
                      },
                      [
                        h('p', `${item.field_name}是否全部完成`),
                        h(
                          'div',
                          {
                            class: 'text-right'
                          },
                          [
                            h(
                              'ElButton',
                              {
                                attrs: {
                                  type: 'primary',
                                  loading: self.batchLoading,
                                  disabled: !checkPermission(item['permission'])
                                },
                                on: {
                                  click: function() {
                                    self.batchLoading = true
                                    self.multipleOpr(
                                      {},
                                      item['field_code'],
                                      true
                                    )
                                  }
                                }
                              },
                              ['确定']
                            )
                          ]
                        ),
                        h(
                          'span',
                          {
                            attrs: {
                              slot: 'reference'
                            },
                            slot: 'reference'
                          },
                          [
                            h('span', item['field_name']),
                            columnIndex >= 2 &&
                              columnIndex <= fieldListLen - 3 &&
                              h('span', [
                                h('i', {
                                  class: 'el-icon-edit cp'
                                })
                              ])
                          ]
                        )
                      ]
                    )
                  }
                },
                scopedSlots: {
                  default: scope => {
                    const { $index, column, row } = scope
                    if (columnIndex <= 2) {
                      return h(
                        'span',
                        columnIndex > 1
                          ? scope.row.settlement_period
                          : columnIndex > 0 ? scope.row.shop_name : scope.row.shop_no
                      )
                    } else if (columnIndex > fieldListLen - 3) {
                      return columnIndex > fieldListLen - 2
                        ? h('ElProgress', {
                          props: {
                            'text-inside': true,
                            'stroke-width': 22,
                            percentage: Number(scope.row.create_progress * 100),
                            status:
                                +scope.row.create_progress >= 100
                                  ? 'success'
                                  : null
                          }
                        })
                        : h('span', {}, [
                          h('span', scope.row.create_status),
                          scope.row.create_status === '生成完成' && h('ElLink', {
                            attrs: {
                              type: 'primary',
                              target: '_blank',
                              href: self.BASE_CDN_API + scope.row.file_path
                            }
                          }, '点击下载')
                        ])
                    } else {
                      return h('ElCheckbox', {
                        attrs: {
                          'true-label': '1',
                          'false-label': '0',
                          value: row[item['field_code']],
                          disabled: !checkPermission(item['permission'])
                        },

                        on: {
                          change: function() {
                            self.multipleOpr(scope.row, item.field_code, false)
                          }
                        }
                      })
                    }
                  }
                }
              })
            })
        ),
        h('pagination', {
          directives: [
            {
              name: 'show',
              value: self.total > 0
            }
          ],
          attrs: {
            total: self.total,
            page: self.listQuery.page_no,
            limit: self.listQuery.page_size
          },
          on: {
            'update:page': function($event) {
              self && self.$set(self.listQuery, 'page_no', $event)
            },
            'update:limit': function($event) {
              self && self.$set(self.listQuery, 'page_size', $event)
            },
            pagination: self.getList
          }
        })
      ]
    )
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
/deep/ .filter-container .filter-item {
  margin-right: 6px;
}
</style>
