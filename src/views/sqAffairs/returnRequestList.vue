<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" style="display:inline-block">
          <el-date-picker
            v-trim
            v-model="listQuery.start_time"
            type="date"
            style="width: 150px"
            class="filter-item"
            value-format="yyyy-MM-dd"
            placeholder="创建时间起" />
          <el-date-picker
            v-trim
            v-model="listQuery.end_time"
            type="date"
            style="width: 150px"
            class="filter-item"
            value-format="yyyy-MM-dd"
            placeholder="创建时间止" />
          <el-input
            v-trim
            v-model="listQuery.source_no"
            class="filter-item wth_200"
            filterable
            clearable
            placeholder="原始单号"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-trim
            v-model="listQuery.logistics_no"
            class="filter-item wth_200"
            filterable
            clearable
            placeholder="物流单号"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-trim
            v-model="listQuery.order_no"
            class="filter-item wth_200"
            filterable
            clearable
            placeholder="申请单号"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-trim
            v-model="listQuery.reference_no"
            class="filter-item wth_200"
            filterable
            clearable
            placeholder="商丘订单号"
            @keyup.enter.native="handleFilter" />
          <el-select
            v-trim
            v-model="listQuery.warehouse_no"
            class="filter-item wth_200"
            filterable
            clearable
            placeholder="仓库"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in warehouseList" :key="item.value" :value="item.value" :label="item.name" />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.status"
            class="filter-item wth_200"
            filterable
            clearable
            placeholder="状态"
            @keyup.enter.native="handleFilter">
            <el-option
              v-for="item in baseInfo.refund_push_status"
              :key="item.value"
              :value="item.value"
              :label="item.name" />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.stockin_status"
            class="filter-item wth_200"
            filterable
            clearable
            placeholder="入库状态"
            @keyup.enter.native="handleFilter">
            <el-option
              v-for="item in baseInfo.refund_stockin_status"
              :key="item.value"
              :label="item.name"
              :value="item.value" />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.shop_nos"
            class="filter-item wth_200"
            filterable
            clearable
            multiple
            collapse-tags
            placeholder="店铺"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.wdt_spec_no"
            class="filter-item wth_200"
            filterable
            clearable
            placeholder="商品编码"
            @keyup.enter.native="handleFilter" />
          <el-button v-waves icon="el-icon-search" type="primary" class="filter-item ml_05 hasIcon-btn primary-btn " @click="handleFilter" />
          <el-button v-waves class="primary-btn filter-item hasIcon-btn" type="primary" @click="CreateAndPushSaleReturnApplyOrder">手动推送</el-button>
          <el-button v-waves class="primary-btn filter-item hasIcon-btn" type="primary" @click="batchChangeWarehouse">批量改仓</el-button>
        </div>
      </AdvancedSearch>
    </div>
    <div class="list-container">
      <CommonTable
        :list-query="listQuery"
        :list="list"
        :total="total"
        :field-conf-method="fieldConfMethod"
        :list-loading="listLoading"
        :selection="true"
        :select-init="selectInit"
        height="44vh"
        @refresh="getList"
        @rowClick="rowClick"
        @getSelectionData="getSelectionData"
        @handleSelectionChangeAll="handleSelectionChangeAll" />
    </div>
    <el-dialog
      :visible.sync="dialogVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="批量变更仓库"
      width="600px"
      @close="handleCancel">
      <el-form ref="form" :model="formData" :rules="rules" label-width="120px">
        <el-form-item label="物流单号" prop="logisticsNos">
          <el-input v-model="formData.logisticsNos" type="textarea" rows="10" placeholder="请输入物流单号" />
        </el-form-item>
        <el-form-item label="仓库" prop="wmsWarehouseNo">
          <el-select v-model="formData.wmsWarehouseNo" placeholder="请选择仓库" filterable>
            <el-option
              v-for="item in wmsWarehouseList"
              :key="item.value"
              :label="item.name"
              :value="item.value" />
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </span>
    </el-dialog>
    <div style="background:white;">
      <el-tabs
        v-trim
        v-model="activeName"
        type="border-card"
        style="height:100%"
        @tab-click="handleClick"
      >
        <el-tabs v-trim v-model="activeName" type="border-card" style="height:100%" @tab-click="handleClick">
          <el-tab-pane label="退货详情" name="returnDetails">
            <dataDetails v-if="activeName == 'returnDetails'" :data-obj="dataObj" />
          </el-tab-pane>
          <el-tab-pane label="收货详情" name="receiptDetails">
            <dataDetails v-if="activeName == 'receiptDetails'" :data-obj="dataObj" />
          </el-tab-pane>
          <el-tab-pane label="旺店通退货入库详情" name="returnToWarehouse">
            <dataDetails v-if="activeName == 'returnToWarehouse'" :data-obj="dataObj" />
          </el-tab-pane>
          <el-tab-pane label="日志" name="log">
            <dataDetails v-if="activeName == 'log'" :data-obj="dataObj" />
          </el-tab-pane>
        </el-tabs>
    </el-tabs></div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import waves from '@/directive/waves'
import { GetBaseData, GetShopList } from '@/api/common'
import { parseTime, deepClone } from '@/utils/index'
import dataDetails from './components/dataDetails'
import {
  GetRefundApplyList,
  CreateAndPushSaleReturnApplyOrder,
  GetWXJWWarehouseName,
  GetZtWmsWarehouses,
  BatchCreateSaleReturnApplyOrder
} from '@/api/sqAffair/returnRequestList'
export default {
  name: 'ReturnRequestList',
  directives: {
    waves
  },
  components: {
    Contextmenu,
    AdvancedSearch,
    CommonTable,
    dataDetails
  },
  props: {
    height: {
      type: Number,
      default: 100
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        start_time: new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        end_time: new Date().toISOString().split('T')[0]
      },
      activeTableRow: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      list: [],
      listLoading: false, // 加载
      multipleSelection: [],
      fieldConfMethod: 'Jinjia.ERP.API.Controllers.Refund.RefundApplyController.GetRefundApplyList',
      baseInfo: {},
      formdata: {},
      activeName: 'returnDetails',
      dataObj: {
        id: null,
        type: 1,
        rowClick: true
      },
      packageList: [
        { value: 1, name: '是' },
        { value: 0, name: '否' }
      ],
      warehouseList: [],
      wmsWarehouseList: [],
      shopList: [],
      dialogVisible: false,
      formData: {
        logisticsNos: '',
        wmsWarehouseNo: ''
      },
      rules: {
        logisticsNos: [{ required: true, message: '请输入物流单号', trigger: 'blur' }],
        wmsWarehouseNo: [{ required: true, message: '请选择仓库', trigger: 'change' }]
      }
    }
  },
  watch: {
    activeTableRow: {
      handler(val) {
        if (val) {
          this.dataObj.id = val.id
        }
      },
      immediate: true,
      deep: true
    }
  },
  created() {
    this.getList()
    this.getInfo()
  },
  methods: {
    parseTime,
    // 主列表数据
    getList(data = {}) {
      const { tableListQuery = {}} = data
      const listQuery = deepClone(this.listQuery)
      if (this.listQuery.shop_nos) {
        listQuery.shop_no = this.listQuery.shop_nos.join(',')
        delete listQuery.shop_nos
      }
      this.listLoading = true
      GetRefundApplyList({ ...listQuery, ...tableListQuery }).then(
        response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            this.list = response.data.res_content.data_list
            this.total = response.data.res_content.total_count
            if (this.list.length > 0) {
              // 退货详情，默认显示列表的第一条
              this.activeTableRow = this.list[0]
              this.dataObj.rowClick = true
            } else {
              this.activeTableRow = {}
            }
            if (this.$refs.table) {
              this.$refs.table.bodyWrapper.scrollTop = 0
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    /**
     * 获取仓库列表
     */
    getWmsWarehouseList() {
      GetZtWmsWarehouses().then(res => {
        if (res.data.res_status_code === '0') {
          this.wmsWarehouseList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * 批量修改仓库
     */
    submitForm() {
      this.$refs.form.validate(valid => {
        const { logisticsNos, wmsWarehouseNo } = this.formData
        if (valid) {
          const formData = {
            logisticsNos,
            wmsWarehouseNo,
            isImmediately: true
          }
          BatchCreateSaleReturnApplyOrder(formData)
            .then(response => {
              this.dialogVisible = false
              this.$message({
                type: 'success',
                message: '提交成功'
              })
              this.getList()
            })
            .catch(error => {
              this.$message({
                type: 'error',
                message: '提交失败'
              })
            })
        }
      })
    },

    handleCancel() {
      this.dialogVisible = false
    },

    /**
    * 批量修改仓库
    */
    batchChangeWarehouse() {
      this.dialogVisible = true
      this.getWmsWarehouseList()
      this.formData = {
        logisticsNos: '',
        wmsWarehouseNo: ''
      }
      this.$nextTick(() => {
        this.$refs.form.resetFields()
        this.$refs.form.clearValidate()
      })
    },

    // 公共接口获取字段
    async getInfo() {
      await GetBaseData({
        codetypes: 'refund_push_status,refund_stockin_status'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetWXJWWarehouseName().then(res => {
        if (res.data.res_status_code == 0) {
          this.warehouseList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetShopList().then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    //  搜索
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 高级搜索
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    getSelectionData(data) {
      let cpData = [] // 子组件返回数据
      cpData = deepClone(data)
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
    selectInit(row, index) {
      return true
    },
    handleSelectionChangeAll(data) {
      const cpdata = deepClone(data)
    },
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        const values = data.map(item => Number(item[column.property]))
        values['goods_no'] = data.map(item => item['goods_no'])
        if (column.property == 'goods_no') { sums[index] = [...new Set(values['goods_no'])].length }
        if (!values.every(value => isNaN(value))) {
          sums[index] = values.reduce((prev, curr) => {
            const value = Number(curr)
            if (!isNaN(value)) {
              return prev + curr
            } else {
              return prev
            }
          }, 0)
          sums[index]
        } else {
          sums[index]
        }
      })
      return sums
    },
    rowClick(childProps) {
      const { row } = childProps
      this.activeTableRow = row
      this.dataObj.rowClick = true
    },
    async handleOperate(num, type) {
      let id
      if (this.multipleSelection.length > 0 && type == '1') {
        // 多选
        id = this.multipleSelection.map(item => {
          return item.id
        })
      } else if (this.activeTableRow.id && type == '2') {
        // 右键
        id = [this.activeTableRow.id]
      }
      let response
      if (num && num == 1) {
        // 推送旺店通
        response = await PushToWdt(id)
      } else if (num && num == 2) {
        // 递交商丘
        response = await PushToMinquan(id)
      } else if (num && num == 3) {
        // 同步商品信息
        response = await SynRefundGoods(id)
      } else if (num && num == 4) {
        // 获取最新入库状态
      } else if (num && num == 5) {
        // 取消退货
        response = await CancelRefund(id)
      }
      if (response.data.res_status_code == 0) {
        this.$message.success('操作成功')
        this.getList()
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message
        })
      }
    },
    // 手动推送
    CreateAndPushSaleReturnApplyOrder() {
      this.$prompt('退换单号', '手动推送', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPattern: /\S/,
        inputErrorMessage: '退换单号不能为空',
        customClass: 'promptBox',
        beforeClose: async(action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            CreateAndPushSaleReturnApplyOrder({ OrderNo: instance.inputValue }).then(res => {
              if (res.data.res_status_code === '0') {
                this.$message({
                  type: 'success',
                  message: '推送成功'
                })
              } else {
                this.$alert(`${res.data.res_message}`, '推送失败', {
                  showConfirmButton: false
                }).catch(() => { })
              }
              instance.confirmButtonLoading = false
              done()
            })
          } else {
            done()
          }
        }
      }).catch(() => {

      })
    },
    async handleClick(tab, event) {
      if (tab.name == 'returnDetails') {
        // 退货详情
        this.dataObj = Object.assign(this.dataObj, {
          id: this.activeTableRow.id,
          type: 1
        })
      } else if (tab.name == 'receiptDetails') {
        // 收货详情
        this.dataObj = Object.assign(this.dataObj, {
          id: this.activeTableRow.id,
          type: 2
        })
      } else if (tab.name == 'returnToWarehouse') {
        // 旺店通退货入库详情
        this.dataObj = Object.assign(this.dataObj, {
          id: this.activeTableRow.id,
          type: 3
        })
      } else if (tab.name == 'log') {
        // 日志
        this.dataObj = Object.assign(this.dataObj, {
          id: this.activeTableRow.id,
          type: 4
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
/deep/ {
  .list-container {
    height: 50vh;

    .el-table__body tr.current-row>td {
      background-color: #b8cfce !important;
    }
  }
}
</style>
<style lang="scss">
.promptBox {
  .el-message-box__content {
    display: flex;
  }

  .el-message-box__input {
    flex: 1;
    padding: 0;
  }
}
</style>
