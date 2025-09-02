<!--
 * @Descripttion: 广告明细列表
 * @Author: etong
 * @Date: 2022-03-17 17:26:57
 * @LastEditors: WangQi
 * @LastEditTime: 2023-07-04 15:12:22
-->
<template>
  <div>
    <CommonList ref="commonList" :module-prop="module" :table-height="tableHeight" :model-code="'FinanceAllList'" @handleGetListCb="handleGetListCb" @rightMenuOperation="rightMenuOperation">
      <template slot="oprMultipleTopBtns">
        <el-button v-waves round class="filter-item hasIcon-btn" @click="handleSetSettlementDate('batch')">指定结算账期</el-button>
        <!-- <el-button v-waves round class="filter-item hasIcon-btn" @click="handleApplyInvoice()">广告商发票申请</el-button> -->
        <!-- 广告商发票申请修改跳转入口，跳转到订单列表下的【申请开票】 2023/03/22  -->
        <el-button v-waves round class="filter-item hasIcon-btn" @click="handleApplyADVInvoice()">广告商发票申请</el-button>
      </template>
      <template slot="contextMenuListSlots">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail()">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleSetVendorPayStatus()">
          <span>标记已收款</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleOpenFinanceDetail(0)">
          <span>收款详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleOpenFinanceDetail(1)">
          <span>付款详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleSetSettlementDate()">
          <span>指定结算账期</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" :in-dialog="true" :is-custom="true" :custom-data="customData" :is-low-code-type="true" title="操作日志" show-type="text" />
        </el-dropdown-item>
      </template>

    </CommonList>
    <!-- 付款详情模态框 -->
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogVisibleCollectionDetail"
      :append-to-body="true"
      :title="amountMsg+'款详情'"
      width="800px"
    >
      <p class="bold">
        <span> {{ '实' + amountMsg + '金额' }}：</span>
        <span class="colord9 fz-ll">{{ totalAmount }}</span>
      </p>
      <el-table
        ref="tablePaneR"
        :loading="listLoading"
        :data="detail_list"
        :height="300"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle"
      >
        <el-table-column :label="'应'+amountMsg" prop="amount" align="right">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="'实'+amountMsg" prop="actual_amount" align="right">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.actual_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="amountMsg==='收'?'打款时间':'付款时间'" prop="claim_time">
          <template slot-scope="scope">
            <span>{{ amountMsg==='收'? parseTime(scope.row.claim_time) :parseTime(scope.row.pay_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="amountMsg==='收'?'打款人':'收款人'" prop="pay_man" />
        <el-table-column :label="amountMsg+'款单号'" prop="pay_no" />
        <el-table-column v-if="amountMsg==='收'" label="认领时间" prop="pay_time">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.pay_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleCollectionDetail = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 指定结算账期弹框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisibleSettlementDate" :append-to-body="true" title="指定结算账期" width="400px">
      <el-form ref="ruleForm" :rules="ruleForm" :model="setSettlemenFormdata" label-position="right" label-width="80px">
        <el-form-item label="是否结算" prop="is_settlement">
          <el-checkbox v-model.trim="setSettlemenFormdata.is_settlement" :true-label="1" :false-label="0" />
        </el-form-item>
        <el-form-item v-if="setSettlemenFormdata.is_settlement" label="账期" prop="plan_settlement_date">
          <el-date-picker
            v-model.trim="setSettlemenFormdata.plan_settlement_date"
            type="month"
            placeholder="选择月"
            style="width:100%;"
            value-format="yyyy-MM"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleSettlementDate = false">取消</el-button>
        <el-button :loading="btnLoading" type="primary" @click="submitForm">确认</el-button>
      </div>
    </el-dialog>
    <ApplyInvoice ref="ApplyInvoice" @refreshList="refreshList" />
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import ApplyInvoice from './ApplyInvoice'
import { number_format, parseTime, deepClone } from '@/utils/index'
import {
  CreateCheck // 申请开票/申请线下开票-逻辑校验
} from '@/api/distributionStatement/distributionStatementTableList'
import Api from '@/api/advertising/adProject'
import Log from '@/components/Log'
import waves from '@/directive/waves'
import commonListApis from '@/api/commonPage/commonList.js'
export default {
  name: 'AdvertisingDetailList',
  components: {
    CommonList,
    Log,
    ApplyInvoice
  },
  directives: {
    waves
  },
  data() {
    return {
      activeTableRow: {},
      module: 'hr',
      dialogVisibleCollectionDetail: false,
      dialogFormVisibleSettlementDate: false,
      totalAmount: 0,
      detail_list: [],
      amountMsg: '',
      listLoading: false,
      btnLoading: false,
      tableHeight: 0, // 初始高度
      setSettlemenFormdata: {

      },
      ruleForm: {
        plan_settlement_date: [{ required: true, message: '请选择账期', trigger: 'change' }]
      },
      type: '', // 区分批量和单条结算
      customData: {},
      pay_type: '',
      summaryData: {}
    }
  },
  mounted() {
    setTimeout(() => {
      this.$nextTick(() => {
        this.resizeTable()
      })
      // 监听窗口调整大小事件
      window.addEventListener('resize', this.resizeTable)
    }, 500)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },
  methods: {

    // // 方法
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      this.$refs.commonList.resizeTable()
    },
    handleGetListCb(data) {
      this.getAmountSummary(data.listQuery)
    },
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
      this.customData = {
        key: this.activeTableRow.id,
        serviceCode: this.module,
        table: 'ad_finance_detail_tbl'
      }
    },
    // 查看详情
    handleOpenDetail() {
      this.$router.push({
        path: '/advertising/AdvertisingDetail',
        query: {
          id: this.activeTableRow.ad_promote_id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 3, // 1 新增 2 修改 3 查看 4 复制
          backPath: this.$route.path
        }
      })
    },

    // 标记已收款
    handleSetVendorPayStatus() {
      this.$confirm(`标记：${this.activeTableRow.finance_income_no}为已收款，确认执行？`, '确认标记？', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        Api.SetVendorPryStatus({
          financeId: this.activeTableRow.id,
          vendorPayStatus: 'Y' // 默认为已收款，保留参数方便后续拓展
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            this.refreshList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },

    // 右击收款/付款详情
    handleOpenFinanceDetail(pay_type) {
      this.pay_type = pay_type
      this.dialogVisibleCollectionDetail = true
      this.listLoading = true
      Api.GetAdPayMentRecordByNo({
        finance_no: this.activeTableRow.finance_income_no,
        pay_type: pay_type
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.detail_list = res.data.res_content
          // 计算收付款总金额
          let sumColl = 0
          this.detail_list && this.detail_list.forEach(item => {
            sumColl += Number(item.actual_amount)
          })
          pay_type === 0 ? this.$set(this, 'amountMsg', '收') : this.$set(this, 'amountMsg', '付')
          this.totalAmount = this.number_format(sumColl)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.listLoading = false
      })
    },
    // 打开结算账期弹框
    handleSetSettlementDate(type) {
      this.type = type
      this.dialogFormVisibleSettlementDate = true
      const setSettlemenFormdata = {
        is_settlement: 0
      }
      this.$set(this, 'setSettlemenFormdata', setSettlemenFormdata)
      this.$nextTick(() => {
        this.btnLoading = false
        this.$refs['ruleForm'].clearValidate()
      })
    },
    // 广告商开票
    handleApplyInvoice() {
      const ids = this.$refs['commonList'].multipleData.map(item => item.id).join(',')
      this.$refs.ApplyInvoice.addInvoiceToHrOwner(ids)
    },

    /**
    * @description: 广告商发票申请跳转到申请开票页面
    * @return {*}
    */
    async handleApplyADVInvoice() {
      const bussinessIds = this.$refs['commonList'].multipleData.map(item => item.id)
      const checkLinkPath = await this.CreateCheck(bussinessIds, { isOffline: 1 }, { invoiceFrom: 'ADV' }) // 校验
      if (checkLinkPath !== 0) return false
      const query = {
        ids: bussinessIds.join(','),
        t: +new Date(),
        isOffline: 0, // 是否线下开票（0-否，1-是）
        parent_t: this.$route.query.t,
        invoice_type: '002',
        backPath: '/hr/commonList/advertising/AdvertisingDetailList'
      }
      this.$router.push({ name: 'invoiceApplication', query })
    },

    /**
     * @description: 校验单据
     * @param {*} ids
     * @param {*} isOffline
     * @return {*}
     */
    async CreateCheck(ids, isOffline, invoiceFrom) {
      return await CreateCheck({ ids, ...isOffline, ...invoiceFrom }).then(res => {
        if (res.data.res_status_code === '0' || res.data.res_status_code === '1') {
          res.data.res_status_code === '1' && this.$message.error(res.data.res_message)
          return +res.data.res_status_code
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          let ids_list = []
          if (this.type === 'batch') {
            ids_list = this.$refs['commonList'].multipleData.map(item => item.id)
          } else {
            ids_list = [this.activeTableRow.id]
          }
          this.btnLoading = true
          Api.SetSettlementDate({
            ad_finance_ids: ids_list,
            ...this.setSettlemenFormdata
          }).then(res => {
            this.btnLoading = false
            if (res.data.res_status_code === '0') {
              this.dialogFormVisibleSettlementDate = false
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.refreshList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    },
    refreshList() {
      this.$refs.commonList && this.$refs.commonList.getList()
    },

    convertArraysToStrings(obj) {
      for (const key in obj) {
        if (typeof obj[key] === 'object' && obj[key] !== null) {
          if (Array.isArray(obj[key])) {
            obj[key] = obj[key].join(',')
          } else {
            this.convertArraysToStrings(obj[key])
          }
        }
      }
      return obj
    },

    getAmountSummary(listQuery) {
      const Query = this.convertArraysToStrings(this.deepClone(listQuery))
      const listQueryData = {
        DocModel: 'AdPromoteModule',
        queryName: 'GetAdFinanceAmountTotal',
        Query
      }

      const params = {
        module: this.module,
        params: { ...listQueryData }
      }
      commonListApis.GetList({ ...params }).then(res => {
        if (res.data.res_status_code === '0') {
          const { res_content } = res.data
          this.$set(this, 'summaryData', deepClone(res_content && res_content.length > 0 && res_content[0]))
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    number_format,
    parseTime,
    deepClone
  }
}
</script>
