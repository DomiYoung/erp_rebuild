<template>
  <div class="sample-order-settlement-container">
    <div class="filter-container margin_container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select
            v-trim v-model="listQuery.shop_no"
            placeholder="请选择店铺"
            class="filter-item"
            clearable
            style="width: 140px;"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in shopList"
              :key="item.shop_no"
              :label="item.shop_name"
              :value="item.shop_no"
            />
          </el-select>
          <el-input v-trim v-model="listQuery.src_order_no" placeholder="订单号" clearable filterable style="width: 140px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.src_tid" placeholder="原始订单" clearable filterable style="width: 140px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.warehouse_no" placeholder="请选择仓库" clearable filterable style="width: 140px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
          </el-select>
          <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable style="width: 140px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <span class="filter-item">
            <el-date-picker v-trim v-model="listQuery.trade_time_begin" type="date" style="width: 150px;" unlink-panels range-separator="-" format="yyyy - MM - dd " value-format="yyyy-MM-dd" placeholder="下单时间起" @keyup.enter.native="handleFilter"/>
            <el-date-picker v-trim v-model="listQuery.trade_time_end" type="date" style="width: 150px;" unlink-panels range-separator="-" format="yyyy - MM - dd " value-format="yyyy-MM-dd" placeholder="下单时间止" @keyup.enter.native="handleFilter"/>
            <el-date-picker v-trim v-model="listQuery.consign_time_begin" type="date" style="width: 150px;" unlink-panels range-separator="-" format="yyyy - MM - dd " value-format="yyyy-MM-dd" placeholder="出库时间起" @keyup.enter.native="handleFilter"/>
            <el-date-picker v-trim v-model="listQuery.consign_time_end" type="date" style="width: 150px;" unlink-panels range-separator="-" format="yyyy - MM - dd " value-format="yyyy-MM-dd" placeholder="出库时间止" @keyup.enter.native="handleFilter"/>
          </span>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          <span class="filter-item hasIcon-btn">
            <el-button v-waves v-if="checkPermissionByMeta('sync_hronization', this.$route.meta.page_functions) == '9' && queryType === 'ncHaveToPush'" round type="primary" @click="handleSynchronization()">同步</el-button>
            <el-button v-waves round type="primary" @click="handleCompulsorySettle()">强制结算</el-button>
            <el-button v-waves :loading="exportFlag" round icon="el-icon-download" @click="handleExport">导出</el-button>
          </span>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="130px">
            <el-row>
              <el-col v-if="queryType === 'ncHaveToPush'" :span="12">
                <el-form-item label="NC推送时间起" prop="process_date_begin">
                  <el-date-picker v-trim v-model="listQuery.process_date_begin" type="date" style="width: 100%;" format="yyyy - MM - dd " value-format="yyyy-MM-dd" unlink-panels range-separator="-" placeholder="NC推送时间起" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
              <el-col v-if="queryType === 'ncHaveToPush'" :span="12">
                <el-form-item label="NC推送时间止" prop="process_date_end">
                  <el-date-picker v-trim v-model="listQuery.process_date_end" type="date" style="width: 100%;" format="yyyy - MM - dd " value-format="yyyy-MM-dd" unlink-panels range-separator="-" placeholder="NC推送时间止" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="退款阶段" prop="is_aftersale">
                  <el-select v-trim v-model="listQuery.is_aftersale" placeholder="退款阶段" clearable filterable style="width: 100%;" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in isAftersaleList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="退款类型" prop="refund_type">
                  <el-select v-trim v-model="listQuery.refund_type" placeholder="退款类型" clearable filterable style="width: 100%;" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in refundTypeList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="退回仓库" prop="refund_warehouse_no">
                  <el-select v-trim v-model="listQuery.refund_warehouse_no" placeholder="请选择仓库" clearable filterable style="width: 100%;" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>

      </AdvancedSearch>
      <CommonTable
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :selection="true"
        :total="total"
        :select-init="selectInit"
        :list-loading="listLoading"
        style="padding-top: 10px"
        height="72vh"
        @getSelectionData="getSelectionData"
        @refresh="getList"
      />
      <el-dialog :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" title="强制结算" width="450px">
        <el-form ref="form" :model="form" :rules="rules">
          <el-row :gutter="10">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div >
                <div class="flex_box" >
                  <i class="color el-icon-warning" ></i>
                  <span class="tit">确认强制加入下月结算?</span>
                </div>
                <el-form-item label="调整原因" label-width="80px" prop="adjust_reason">
                  <el-input v-trim v-model="form.adjust_reason" autocomplete="off" style="width: 300px" />
                </el-form-item>
            </div></el-col>
          </el-row>
        </el-form>

        <div slot="footer" class="dialog-footer">
          <el-button @click="visible = false">取 消</el-button>
          <el-button :loading="confirmLoading" type="primary" @click="submit()">确 定</el-button>

        </div>
      </el-dialog>
      <!-- 同步 -->
      <el-dialog :visible.sync="visible1" :append-to-body="true" :close-on-click-modal="false" title="同步" width="450px">
        <el-form ref="syncForm" :model="syncForm" :rules="rules">
          <el-row :gutter="10">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <el-form-item label="账期" label-width="80px" prop="sync_year_month">
                <el-date-picker v-trim v-model="syncForm.sync_year_month" value-format="yyyy-MM" type="month" style="width:100%;" placeholder="选择月份"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>

        <div slot="footer" class="dialog-footer">
          <el-button @click="visible1 = false">取 消</el-button>
          <el-button :loading="confirmLoading1" type="primary" @click="syncSubmit()">确 定</el-button>

        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import {
  GetNcPushAndNotSettlementOrder,
  ForceJoinNextMonthSettlement,
  ExportNcPushAndNotSettlementOrder,
  GetStockoutButNotSettlementOrder,
  ExportStockoutButNotSettlementOrder,
  SpecimenSettlementSync } from '@/api/finance'
import {
  GetBaseDataByCodetype, // 公用接口
  GetShopByClearingShop,
  GetWarehouseList

} from '@/api/common'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'PushedOpenOrders',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    queryType: {
      type: String,
      default: 'ncHaveToPush'
    }
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        trade_time_begin: '',
        trade_time_end: '',
        consign_time_begin: '',
        consign_time_end: '',
        process_date_begin: '',
        process_date_end: '',
        is_aftersale: '',
        refund_warehouse_no: '',
        refund_type: ''
      },
      form: {},
      syncForm: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      shopList: [],
      warehouseList: [],
      multipleSelection: [],
      visible: false,
      visible1: false,
      confirmLoading: false,
      confirmLoading1: false,
      exportFlag: false,
      rules: {
        adjust_reason: [{ required: true, message: '调整原因不能为空', trigger: 'blur' }],
        sync_year_month: [{ required: true, message: '请选择同步账期', trigger: 'blur' }]
      },
      isAftersaleList: Object.freeze([]),
      refundTypeList: Object.freeze([])
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
    this.getInfo()
    this.handleFilter()
    this.getCurrentMonthFirst()
  },
  mounted() {
    // 页面进入时加载内容时干些事情
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
    checkPermissionByMeta,
    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList() {
      this.listLoading = true
      const aipData = {
        'ncHaveToPush': GetNcPushAndNotSettlementOrder,
        'delivered': GetStockoutButNotSettlementOrder
      }
      aipData[this.queryType](this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    async getInfo() {
      // 结算店铺
      GetShopByClearingShop({
        shop_type: 'Cshop,Tmall',
        is_use: true,
        realizable_method: -1
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await GetWarehouseList().then(response => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseDataByCodetype({ codetype: 'kol_is_aftersale' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.isAftersaleList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseDataByCodetype({ codetype: 'kol_refund_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.refundTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    selectInit(row, index) {
      return true
    },
    getSelectionData(val) {
      this.multipleSelection = val
      console.log(this.multipleSelection)
    },
    //  获取出库的时间默认值
    getCurrentMonthFirst() {
      var year = new Date().getFullYear()
      var month = new Date().getMonth() + 1
      month = month - 2
      if (month <= 0) {
        month = 12 + month
        year = year - 1
      }
      if (month < 10) {
        month = '0' + month
      }
      this.listQuery.consign_time_begin = year + '-' + month + '-' + '01' // 上个月的第一天
      var myDate = new Date(year, month, 0) // 上个月最后一天
      this.listQuery.consign_time_end = year + '-' + month + '-' + myDate.getDate() // 上个月的最后一天
    },

    handleCompulsorySettle() {
      if (this.multipleSelection.length === 0) {
        return this.$message({
          type: 'error',
          message: '请先勾选要强制结算的数据',
          duration: '2000'
        })
      }
      this.visible = true
    },
    handleSynchronization() {
      this.visible1 = true
    },
    submit() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          this.confirmLoading = true
          const params = {
            order_list: this.multipleSelection,
            adjust_reason: this.form.adjust_reason
          }
          ForceJoinNextMonthSettlement(params).then(res => {
            this.confirmLoading = false
            if (res.data.res_status_code === '0') {
              this.visible = false
              this.form.adjust_reason = ''
              this.getList()
            } else {
              this.visible = false
              this.form.adjust_reason = ''
              this.$message.error(res.data.res_message)
            }
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },

    // 账期同步
    syncSubmit() {
      this.$refs['syncForm'].validate(valid => {
        if (valid) {
          this.confirmLoading1 = true
          const params = {
            sync_year_month: this.syncForm.sync_year_month
          }
          SpecimenSettlementSync(params).then(res => {
            this.confirmLoading1 = false
            if (res.data.res_status_code === '0') {
              this.visible1 = false
              this.syncForm.sync_year_month = ''
              this.$message.success(res.data.res_message)
              this.getList()
            } else {
              this.visible1 = false
              this.syncForm.sync_year_month = ''
              this.$message.error(res.data.res_message)
            }
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },

    // 导出
    handleExport() {
      this.exportFlag = true
      const aipData = {
        'ncHaveToPush': ExportNcPushAndNotSettlementOrder,
        'delivered': ExportStockoutButNotSettlementOrder
      }
      aipData[this.queryType](this.listQuery).then(res => {
        this.exportFlag = false
        if (res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    }
  }
}
</script>
<style scoped lang='scss'>
.margin_container{
  margin-top: 10px;
}
.color{
    font-size: 24px!important;
    color: #e6a23c;
}
.tit{
  line-height: 24px;
  margin-left: 5px;
}
.flex_box{
  display: flex;
  height: 30px;
}
</style>
