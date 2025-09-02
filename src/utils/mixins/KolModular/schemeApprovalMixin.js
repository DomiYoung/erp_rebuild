import { GetBaseData } from '@/api/common'
import { GetUserListField } from '@/api/erpCommon'
import { getNameByValue, createUuid } from '@/utils/index'
import Apis from '@/api/commonPage/commonList.js'
// ag-grid配置
import { ModuleRegistry } from 'ag-grid-community'
import { RangeSelectionModule } from 'ag-grid-enterprise'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import {
  DeleteWorkRecord
} from '@/api/kolPurchase/PromotionplanDetail'

export default {
  data() {
    return {
      celePlateformCodeList: [],
      multipleSelection: []
    }
  },

  created() {
    ModuleRegistry.register(RangeSelectionModule)
    this.getRowId = (params) => {
      return params.data.id
    }
  },
  computed: {
    // 是否是方案明细审批列表  PromotionDetailsApproval
    isPromotionDetailsApproval() {
      return this.$route.name === 'PromotionDetailsApproval'
    }

  },
  methods: {
    getNameByValue,
    createUuid,
    // <----------------业务代码公用------------------->
    // 公共接口获取字段
    async getInfo() {
      await GetBaseData({
        codetypes:
          'cele_plateform_code,celeb_promote_refuse,celeb_promote_agree'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.celePlateformCodeList =
            response.data.res_content.cele_plateform_code
          this.agreeTextList = response.data.res_content.celeb_promote_agree
          this.refuseTextList = response.data.res_content.celeb_promote_refuse
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
 * @description: 获取表头信息
 * @return {*}
 */
    getFieldList() {
      GetUserListField({
        function_method: 'Jinjia.CELEB.API.CelebPromoteRecord.HeadTitle'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          const list = this.generateColumnDefs(
            response.data.res_content.field_list
          )
          this.$set(this, 'headerData', list)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // <----------------AG-grid-vue代码公用------------------->
    // 获取列表信息
    getList(type) {
      this.showTable = false
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const paramsObj = {
        module: 'celeb',
        params: {
          DocModel: 'CelebPromoteRecordModule',
          queryName: 'CelebPromoteRecordPageList',
          Query,
          ...PageInfo
        }
      }
      Apis.GetDocumentPageList(paramsObj)
        .then((res) => {
          if (res.data.res_status_code === '0') {
            const { data_list, total_count } = res.data.res_content
            this.handleData(data_list)
            this.total = total_count
            // 确保在DOM更新后再重新绘制行
            this.$nextTick(() => {
              // 刷新列表
              this.gridOptions.api.redrawRows()
              // 刷新表头，针对多选框的问题
              this.gridOptions.api.refreshHeader()
              if (type === 'page') {
                this.gridApi.ensureIndexVisible(0)
              }
            })
          } else {
            this.$message.error(res.data.res_message)
          }
        })
        .finally(() => {
          this.showTable = true
        })
    },

    // 处理数据
    handleData(data) {
      // package_id没有相等的，is_show_check = true,package_id相等的，第一条的is_show_check = true,剩余的相等条数is_show_check = false 通过字段is_show_check判断多选框是否展示，通过is_check标识选中
      // 用于跟踪 package_id 是否已处理
      const packageIdSet = new Set()

      const list = data.map(item => {
        const isFirstOccurrence = !packageIdSet.has(item.package_id)
        // 更新 Set 以标记当前 package_id 已处理
        if (isFirstOccurrence) {
          packageIdSet.add(item.package_id)
        }
        return {
          ...item,
          is_show_check: isFirstOccurrence, // 如果是第一次出现则为 true，否则为 false
          is_check: false // 默认设置为 false
        }
      })
      this.tableData = list
    },
    /**
     * @description: 匹配ag-grid_vue表格
     */
    generateColumnDefs(list) {
      // 根据屏幕宽度调整列宽
      const widthConfig = window.innerWidth > 1920 ? [300, 300, 600, 200] : window.innerWidth < 1900 ? [280, 280, 320, 200] : [280, 280, 450, 200]
      return list.map((item, index) => ({
        field: item.field_code,
        headerName: item.field_name,
        cellRenderer: 'CustomCellRenderer',
        headerComponent: 'CustomHeaderComponent',
        width: [1, 2].includes(index) ? widthConfig[0] : (index === 3 ? widthConfig[2] : widthConfig[3]),
        flex: [1, 2, 3].includes(index) ? 0 : 1,
        minWidth: index === 0 ? 150 : 200,
        pinned: index === 5 ? 'right' : null, // 固定列
        tooltipValueGetter: (params) => this.tooltipValueGetter(params), // 提示语文案
        tooltipComponent: item.field_code === 'AuditProcess' ? 'CustomTooltip' : 'ReasonsTooltip', // 提示语组件
        cellClass: () => this.getCellClass(index), // 单元格类名
        headerClass: () => this.getHeaderClass(index), // 表头类名
        rowSpan: (param) => this.rowSpan(param), // 合并行列
        cellClassRules: {
          'span-item': (params) => {
            const targetCols = [
              'RecommendationReasons',
              'AuditProcess',
              'ApprovalButton'
            ]
            return targetCols.includes(params.column.colId) && params.data.rowSpan > 1
          }
        }
      }))
    },

    /* @description: 格式化提示语文案
    * @param {Object} params - 表格实例
    * @return {*}
    */
    tooltipValueGetter(params) {
      const key = params.column.colId
      if (key === 'RecommendationReasons') {
        if (params.data.remark) {
          return 'RecommendationReasons' // 只是为了标识该列需要显示轻提示
        }
        return ''
      }
      if (key === 'AuditProcess') {
        if (params.data.appval_rute_list && params.data.appval_rute_list.length > 0) {
          return 'AuditProcess' // 只是为了标识该列需要显示轻提示
        }
        return ''
      }
    },

    // 单元格样式处理
    getCellClass(index) {
      let classes = '' // 初始为空

      // 基于 index 的基础类
      if (index > 2) {
        classes += [3, 5].includes(index) ? 'borderL hoverG' : 'hoverG'
      } else {
        classes += ' bg'
      }

      // 额外条件
      if ([5].includes(index)) {
        classes += ' custom-center-class flex_center_center' // 注意前面加空格
      }
      return classes.trim() // 移除首尾多余空格
    },

    /**
    * @description: 右键信息
    * @param {*} row
    * @return {*}
    */
    getContextMenuItems(params) {
      this.HighlightHandle(params, params.node.data.package_id)
      const list = []
      const operations = [
        {
          condition: true,
          name: '查看详情',
          action: () => this.handleOperate(params.node.data)
        },
        // 查看审批流程，当审批流程存在时，显示查看审批流程
        {
          condition: true,
          name: '审批及评论',
          action: () => this.handleApprovalProcessRecord(params.node.data)
        },
        // 查看审批流程，当审批流程存在时，显示查看审批流程
        {
          condition: params.node.data.is_change_project_btn,
          name: '快速变更',
          action: () => this.handleReplacementPlan(params.node.data)
        },
        // 右键复制备注
        {
          condition: params.node.data.remark,
          name: '复制推荐理由',
          action: () => this.handleRemark(params.node.data)
        }
      ]

      operations.forEach((op) => {
        if (op.condition) {
          list.push({ name: op.name, action: op.action })
        }
      })
      return list
    },

    // 高亮处理
    HighlightHandle(params, package_id) {
      this.samePackageList = []
      const currentPackageId = package_id // 获取当前行的 package_id

      // 更新相同 package_id 的行列表
      const list = this.tableData.filter(
        item => item.package_id === currentPackageId
      ).map(v => v.package_id)
      this.$set(this, 'samePackageList', [...new Set(list)])

      // 只有一条数据的时候，不重绘表格
      if (this.tableData.length === 1) {
        return
      }

      this.$nextTick(() => {
        const rowNodesToRedraw = []
        this.gridOptions.api.forEachNode(node => {
          // 收集不是当前行本身的行节点
          // 存在oldPackageId，收集当前行和oldPackageId相同的行
          // 不存在oldPackageId，收集当前行和package_id相同的行
          if (this.oldPackageId) {
            if (node.id !== params.node.id && (node.data.package_id === currentPackageId || node.data.package_id === this.oldPackageId)) {
              rowNodesToRedraw.push(node)
            }
          } else {
            if (node.id !== params.node.id && node.data.package_id === currentPackageId) {
              rowNodesToRedraw.push(node)
            }
          }
        })
        // 仅重绘符合条件的行
        if (rowNodesToRedraw.length > 0) {
          this.gridOptions.api.redrawRows({ rowNodes: rowNodesToRedraw })
        }
      })
    },

    // 查看审批流程
    handleApprovalProcessRecord(data) {
      this.$refs.ApprovalProcessRecord.openHandle(data)
    },

    // 修改方案
    handleReplacementPlan(data) {
      this.$refs.ReplacementPlan.openHandle(data)
    },

    // 备注
    handleRemark(data) {
      const input = document.createElement('textarea')
      input.setAttribute('id', 'copyInput')
      input.setAttribute('style', 'position: absolute; top: -9999px;')
      input.value = data.remark
      document.body.appendChild(input)

      // 使用Clipboard API来复制带格式的内容
      navigator.clipboard.writeText(input.value).then(() => {
        this.$message({
          type: 'success',
          message: '复制成功'
        })
      }).catch(err => {
        this.$message({
          type: 'error',
          message: '复制失败'
        })
      })

      // 移除input元素
      document.getElementById('copyInput').remove()
    },

    /**
 * @description: 设置表头单元格类名
 * @params {Number} index - 列的下标
 * @return {*}
 */
    getHeaderClass(index) {
      const headerClass = index === 5 ? 'header-center' : ''
      return headerClass
    },

    /**
 * @description: 合并行列
 * @param {*} row
 * @return {*}
 */
    rowSpan(param) {
      const targetCols = [
        'RecommendationReasons',
        'AuditProcess',
        'ApprovalButton'
      ]
      if (targetCols.includes(param.column.colId)) {
        // 首先，找出这个 ID 在数据中第一次出现的位置
        const firstIndex = this.tableData.findIndex(
          (item) => item.package_id === param.data.package_id
        )
        // 如果当前行就是第一次出现的行，计算有多少行具有相同的 ID
        if (param.node.rowIndex === firstIndex) {
          const sameIdCount = this.tableData.filter(
            (item) => item.package_id === param.data.package_id
          ).length
          // 获取到合并行数sameIdCount，根据package_id，给this.tableData中package_id相同的行添加rowSpan属性，值为sameIdCount
          this.tableData.forEach((item) => {
            if (item.package_id === param.data.package_id) {
              item.rowSpan = sameIdCount
            }
          })
          return sameIdCount // 返回相同 ID 的行数，作为 rowSpan 的值
        }
      }
      return 1 // 其他情况不合并，即每个单元格独立显示
    },

    // / 行点击事件
    rowClicked(params) {
      this.HighlightHandle(params, params.data.package_id)
    },

    // 行样式
    getRowClass(params) {
      if (this.samePackageList.includes(params.data.package_id)) {
        this.oldPackageId = params.data.package_id
        return ' ag-row-focus'
      }
      return '' // 默认情况下，不应用额外的类
    },

    // 全选
    handleSelectAll(data) {
      this.tableData.forEach(item => {
        // is_agree_btn,is_reject_btn 为true时，可以选中
        if (item.is_agree_btn || item.is_reject_btn) {
          item.is_check = data
        }
      })
      this.handleMultipleSelection()
    },

    // 单选
    selectHandle(row, type) {
      // 根据package_id判断是否选中
      this.tableData.forEach(item => {
        if (item.package_id === row.package_id) {
          item.is_check = type
        }
      })
      this.handleMultipleSelection()
    },

    // 处理多选数组
    handleMultipleSelection() {
      // 保存选中的数据中的package_id,并且 去重
      const list = this.tableData.filter(item => item.is_check).map(item => item.package_id)
      // 去重
      this.multipleSelection = Array.from(new Set(list))
    },

    // / <----------------业务代码处理------------------->

    // 创建推广
    createPromotionHandle() {
      this.title = '创建推广'
      this.drawerAddVisible = true
      this.drawerType = 'add'
      this.$nextTick(() => {
        this.$refs.AddCom.openHandle(null, this.drawerType)
      })
    },

    // 搜索
    searchHandle(listQuery) {
      this.listQuery = { ...this.listQuery, ...listQuery }
      this.listQuery.page_no = 1
      this.multipleSelection = []
      this.getList()
    },

    // 选中并复制
    selectAndCopy(row) {
      this.drawerEditVisible = true
      this.title = '修改推广'
      this.tabsList = []
      // 创建推广
      if (this.drawerType === 'add') {
        this.addTabs(row)
        this.$nextTick(() => {
          this.$refs.EditCom.GetProjectProductListFn()
          // 复制时，获取红人平台信息
          this.$refs.EditCom.GetCopyInfoFn(row.id)
        })
      }
      // 新增
      if (this.drawerType === 'addMore') {
        // 详情获取平台标签数据
        this.GetPromoteWorkRecordTabListFn(row)
        // 获取方案下商品数据
        this.$nextTick(() => {
          // 特殊处理
          if (this.isPromotionDetailsApproval) {
            this.$refs.EditCom.GetProjectProductListFn('', this.row.package_id, this.row.project_id)
          } else {
            this.$refs.EditCom.GetProjectProductListFn('', this.packageId)
          }

          // 复制时，获取红人平台信息
          this.$refs.EditCom.GetCopyInfoFn(row.id, this.row.remark)
        })
      }
    },

    // 前端产生tans
    addTabs(item) {
      const name = getNameByValue(
        this.celePlateformCodeList,
        item.platform_code,
        'value',
        'name'
      )
      const obj = {
        work_id: '0',
        indexes: createUuid(8, 16), // 生成唯一标识
        celebrity_platform_id: item.id,
        celeb_plateform_code: item.platform_code,
        celeb_plateform_name: name || item.platform_code,
        celebrity_id: item.celebrity_id,
        loadStatus: true,
        is_edit: true
      }
      if (this.isPromotionDetailsApproval) {
        obj.project_id = this.row.project_id
      }
      this.tabsList.push(obj)
    },

    // 修改
    updatePlateform(row) {
      this.drawerType = 'edit'
      this.title = '修改推广'
      this.row = row
      this.detalDataHandle(row)
    },

    // 编辑，查看公用方法
    detalDataHandle(row) {
      this.drawerEditVisible = true
      this.row = row
      this.getServiceContent(row)
      this.GetPromoteWorkRecordTabListFn(row)
    },

    // 删除包
    deletePlateform(row) {
      this.$confirm('确认删除数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            this.flowOperationData = {}
            instance.confirmButtonLoading = true
            const params = {
              packageId: row.package_id
            }
            DeleteWorkRecord(params).then((res) => {
              if (res.data.res_status_code === '0') {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      })
        .then(() => { })
        .catch(() => { })
    },

    // 选中并编辑
    selectAndEditHandle(row) {
      this.drawerEditVisible = true
      this.tabsList = []
      // 创建推广
      if (this.drawerType === 'add') {
        this.addTabs(row)
        this.$nextTick(() => {
          this.$refs.EditCom.GetProjectProductListFn()
        })
      }
      // 新增
      if (this.drawerType === 'addMore') {
        // 详情获取平台标签数据
        this.GetPromoteWorkRecordTabListFn(row)
        // 获取方案下商品数据
        this.$nextTick(() => {
          if (this.isPromotionDetailsApproval) {
            this.$refs.EditCom.GetProjectProductListFn('', this.row.package_id, this.row.project_id)
          } else {
            this.$refs.EditCom.GetProjectProductListFn('', this.packageId)
          }
        })
      }
    },

    // 新增平台
    addPlateform(row) {
      this.drawerAddVisible = true
      this.drawerType = 'addMore'
      this.row = row
      if (!this.isPromotionDetailsApproval) {
        // * 保存package_id
        this.packageId = row.package_id
      }

      // 获取已选择的红人平台信息
      this.$nextTick(() => {
        // 打开新增平台弹框
        this.$refs.AddCom.openHandle(row, this.drawerType)
      })
    },

    // 变更记录
    changeRecord(data) {
      this.$refs.ChangeRecord.openHandle(data)
    },

    // 关闭弹框
    handleClose(done) {
      if (this.drawerType === 'detail') {
        done()
        return
      }
      // 删除标签
      this.$confirm('确定要关闭?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          done()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    // 保存完成，=关闭弹框
    finshHandle() {
      this.drawerEditVisible = false
      this.drawerAddVisible = false
      this.getList()
    }

  }
}
