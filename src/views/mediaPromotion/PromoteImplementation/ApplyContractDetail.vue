<!-- 推广执行-申请合同详情 -->
<template>
  <div>
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="合同和结算公司" top="2vh" width="1300px">
      <el-form v-loading="loading" ref="ruleForm" :rules="rules" :model="formdata" label-position="right" label-width="100px">

        <el-table
          v-if="isShow"
          ref="table"
          :key="1"
          :data="formdata.work_list"
          :span-method="objectSpanMethod"
          :row-class-name="rowClass"
          :summary-method="getSummaries"
          :show-summary="true"
          :max-height="500"
          style="border-bottom:0"
          class="tableStyle2"
          border
          stripe
          fit
          highlight-current-row>
          <el-table-column label=" " prop="_index" width="40"/>
          <el-table-column label="红人昵称" prop="nick_name" align="left" width="120">
            <template slot-scope="scope">
              <span>{{ scope.row.nick_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="推广号" prop="work_no" align="left" width="180">
            <template slot-scope="scope">
              <span>{{ scope.row.work_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="合作方式" prop="settlement_type_name" align="left" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.settlement_type_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="平台及形式" prop="work_name" align="left" width="150">
            <template slot-scope="scope">
              <img :src="BASE_CDN_API+scope.row.plateform_icon" class="image" alt=""/>
              <span>{{ scope.row.work_name }}—{{ scope.row.promote_type_name }}</span>
            </template>
          </el-table-column>
          <el-table-column :show-overflow-tooltip="true" label="产品" prop="product_names" align="left" min-width="120">
            <template slot-scope="scope">
              <span>{{ scope.row.product_names }}</span>
            </template>
          </el-table-column>
          <el-table-column label="发布时间" prop="publish_time" align="left" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.publish_time }}</span>
            </template>
          </el-table-column>
          <el-table-column label="推广金额" prop="cost" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.can_watch_cost?number_format(scope.row.cost):'****' }}</span>
            </template>
          </el-table-column>
          <el-table-column label="佣金" prop="commission_rate" align="right" width="100">
            <template slot-scope="scope">
              <span v-if="scope.row.commission_rate">{{ scope.row.commission_rate * 100 }}%</span>
              <span v-else>-</span>
            </template>
          </el-table-column>
          <el-table-column label="平台金额" prop="platform_cost" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.can_watch_cost?number_format(scope.row.platform_cost):'****' }}</span>
            </template>
          </el-table-column>
          <el-table-column label="合同金额" prop="contract_cost" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.can_watch_cost?number_format(scope.row.contract_cost):'****' }}</span>
            </template>
          </el-table-column>
        </el-table>

        <h4>合同申请</h4>
        <el-table
          v-if="isShow"
          ref="table1"
          :key="2"
          :data="formdata.signed_contract"
          :max-height="400"
          style="border-bottom:0"
          class="tableStyle2"
          border
          stripe
          fit
          highlight-current-row>
          <el-table-column label="发起类型" prop="contracontract_type_namect_cost" align="left" width="150">
            <template slot-scope="scope">
              <span :class="scope.row.deleted == 1 ? 'obsolete' : ''">{{ scope.row.contract_type_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="合同名称" prop="contract_name" align="left" min-width="150">
            <template slot-scope="scope">
              <span v-if="scope.row.contract_name" :class="scope.row.deleted == 1 ? 'obsolete' : ''">{{ scope.row.contract_name }}</span>
              <span v-else>-</span>
            </template>
          </el-table-column>
          <el-table-column label="合同状态" prop="contract_status" align="center" width="100">
            <template slot-scope="scope">
              <div v-if="scope.row.contract_status == '20'">
                <span :class="scope.row.deleted == 1 ? 'obsolete' : ''" class="success_color">已签署</span>
              </div>
              <div v-else-if="scope.row.contract_status == '12'">
                <span :class="scope.row.deleted == 1 ? 'obsolete' : ''" class="info_color">待签署</span>
              </div>
              <div v-else-if="scope.row.contract_status == '15'">
                <span :class="scope.row.deleted == 1 ? 'obsolete' : ''" class="warning_color">签署中</span>
              </div>
              <div v-else-if="scope.row.contract_status == '10'">
                <div :class="scope.row.deleted == 1 ? 'obsolete' : ''">未发起</div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="合同号" prop="contract_no" align="left" width="130">
            <template slot-scope="scope">
              <span v-if="scope.row.contract_no&&scope.row.contract_no.includes('VHT')">{{ scope.row.contract_no }}</span>
              <span
                v-else-if="scope.row.contract_no"
                :class="scope.row.deleted == 1 ? 'obsolete' : ''"
                style="text-decoration:underline;cursor:pointer;"
                @click="handleOpenContractPdf(scope.row.complete_file)"
              >{{ scope.row.contract_no }}</span>
              <span v-else>-</span>
            </template>
          </el-table-column>
          <el-table-column label="乙方结算公司" prop="company_name" align="left" min-width="150">
            <template slot-scope="scope">
              <span :class="scope.row.deleted == 1 ? 'obsolete' : ''">{{ scope.row.company_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="付款主体" prop="pay_company_name" align="left" min-width="150">
            <template slot-scope="scope">
              <span :class="scope.row.deleted == 1 ? 'obsolete' : ''">{{ scope.row.pay_company_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="发起时间" prop="create_time" align="left" width="150">
            <template slot-scope="scope">
              <span v-if="scope.row.create_time" :class="scope.row.deleted == 1 ? 'obsolete' : ''">{{ scope.row.create_time }}</span>
              <span v-else>-</span>
            </template>
          </el-table-column>
        </el-table>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <!-- 发起合同 && 待签署 -->
        <el-button v-if="formdata.show_undo_start_contract" type="primary" @click="handleCancelApplyContract">撤回</el-button>

        <!-- 关联合同 合作状态：不等于已取消 取消中 取消确认 -->
        <el-button v-if="formdata.show_unrel_contract" type="primary" @click="handleEditApplyContract">编辑</el-button>

        <!-- 与编辑后续流程一样，传入ids由后端查询数据 -->
        <el-button v-if="formdata.show_start_contract" type="primary" @click="handleApplyContract">发起合同</el-button>

        <el-button v-if="formdata.show_cancel_from_contract" type="primary" @click="handleCancelOriginalContract">从原合同取消</el-button>

        <el-button v-if="formdata.show_unrel_contract" type="primary" @click="handleWithdrawOriginalContract">取消关联</el-button>

        <el-button v-if="formdata.show_undo_cancel_contract" type="primary" @click="handleUnrelContract">撤回取消</el-button>

        <el-button @click="dialogVisible = false">关闭</el-button>
      </div>
    </el-dialog>

    <!-- 发起合同申请 -->
    <ApplyContract ref="ApplyContract" :action-type="actionType" :package_ids="package_ids" @getList="getList" @handleClose="handleClose"/>
  </div>
</template>

<script>
import Api from '@/api/mediaPromotion/promoteImplementation'
import { CheckContractNo } from '@/api/media'// 校验合同号
import { GetBaseDataByCodetype } from '@/api/common'
import { number_format, parseTime } from '@/utils'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import ApplyContract from './ApplyContract'
import _ from 'lodash'

export default {
  name: 'MediaPromotionApplyContractDetail',
  components: { ApplyContract },
  props: {
    package_ids: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      loading: false,
      dialogVisible: false,
      submitBtnLoading: false,
      actionType: 'create',
      formdata: {
        work_list: [],
        signed_contract: []
      },
      rules: {

      },
      spanArr: [],
      isShow: true,
      contractTypeList: [],
      companyList: [],
      validCost: true, // 符合cost校验
      validContractNo: true, // 符合合同校验
      baseCDNUrl: process.env.BASE_CDN_API
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'celeb_promote_contract_operation_type' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.contractTypeList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })

      Api.GetCelebArchiveCompany().then(res => {
        if (res.data.res_status_code == 0) {
          this.companyList = res.data.res_content.company_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 发起合同
    async handleApplyContract() {
      this.actionType = 'create'
      await this.$nextTick()
      this.$refs['ApplyContract'].handleOpen()
    },
    // 编辑
    async handleEditApplyContract() {
      this.actionType = 'edit'
      await this.$nextTick()
      this.$refs['ApplyContract'].handleOpen()
    },
    // 撤回
    async handleCancelApplyContract() {
      const self = this
      this.$confirm('此操作将撤回签署合同申请, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Api.RevokeElectronContract({ package_id: self.package_ids }).then(res => {
              instance.confirmButtonLoading = false
              if (res.data.res_status_code == 0) {
                done()
                this.$emit('getList')
                this.dialogVisible = false
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else {
            done()
          }
        }
      })
    },
    // 从原合同取消
    handleCancelOriginalContract() {
      this.$confirm('此操作将从原合同取消, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Api.CancelEsignContract({ package_id: this.package_ids }).then(res => {
              instance.confirmButtonLoading = false
              if (res.data.res_status_code == 0) {
                done()
                this.$emit('getList')
                this.dialogVisible = false
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else {
            instance.confirmButtonLoading = false
            done()
          }
        }
      })
    },
    // 撤回取消
    handleUnrelContract() {
      this.$confirm('此操作将撤回取消, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Api.UndoCancelContract({ package_id: this.package_ids }).then(res => {
              instance.confirmButtonLoading = false
              if (res.data.res_status_code == 0) {
                done()
                this.$emit('getList')
                this.dialogVisible = false
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else {
            instance.confirmButtonLoading = false
            done()
          }
        }
      })
    },
    // 取消关联
    handleWithdrawOriginalContract() {
      this.$confirm('此操作将取消关联, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Api.CancelRelContract({ package_id: this.package_ids }).then(res => {
              instance.confirmButtonLoading = false
              if (res.data.res_status_code == 0) {
                done()
                this.$emit('getList')
                this.dialogVisible = false
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else {
            instance.confirmButtonLoading = false
            done()
          }
        }
      })
    },
    handleGetDetail() {
      this.loading = true
      Api.GetWillSetContractWorkList({ package_ids: this.package_ids }).then(res => {
        this.loading = false
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content
          this.$set(this.formdata, 'contract_type', this.formdata.contract_type + '')
          this.formatList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 根据index stripe
    rowClass({ row, rowIndex }) {
      if (row._index % 2 == 0) {
        return 'stripe_color'
      }
    },
    // 处理合并列数据,并重新计算index
    formatList() {
      this.spanArr = []
      let _index = 1
      let contactDot = 0
      this.isShow = false
      this.formdata.work_list.forEach((item, index) => {
        if (index === 0) {
          this.spanArr.push(1)
          this.$set(item, '_index', _index) // // 合并的列，修改其index
        } else {
          if (item.package_id === this.formdata.work_list[index - 1].package_id) {
            this.spanArr[contactDot] += 1
            this.spanArr.push(0)
            this.$set(item, '_index', this.formdata.work_list[index - 1]._index) // 合并的列，修改其index
          } else {
            contactDot = index
            this.spanArr.push(1)
            // 合并的列，修改其index
            _index = _index + 1
            this.$set(item, '_index', _index)
          }
        }
      })
      this.isShow = true
    },
    // 合并单元格
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex < 2) {
        const _row = this.spanArr[rowIndex]
        const _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col
        }
      }
    },
    async handleOpen() {
      this.dialogVisible = true
      await this.$nextTick()
      this.handleGetDetail()
    },
    handleClose() {
      this.dialogVisible = false
    },
    getList() {
      this.$emit('getList')
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      const flag = data.every(obj => obj.can_watch_cost === false)
      values['platform_cost'] = data.map(item => Number(item['platform_cost']))
      values['contract_cost'] = data.map(item => Number(item['contract_cost']))
      columns.forEach((column, index) => {
        if (index === 7) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'platform_cost':
            sums[index] = this.sum(values['platform_cost']) / 1000000
            sums[index] = !flag ? this.number_format(sums[index]) : '****'
            break
          case 'contract_cost':
            sums[index] = this.sum(values['contract_cost']) / 1000000
            sums[index] = !flag ? this.number_format(sums[index]) : '****'
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr * 1000000
        } else {
          return prev
        }
      }, 0)
    },
    number_format,
    handleOpenContractPdf(str) {
      window.open(this.baseCDNUrl + str)
    }
  }
}
</script>

<style lang="scss" scoped>
/deep/.tableStyle3 .el-table__body tr.stripe_color td {
  background-color: #fff;
}
/deep/.tableStyle3 .text-right .el-input__inner {
  text-align: right !important;
}
.info_color {
  color: #909399;
}
.dange_color {
  color: #F56C6C;
}
.warning_color {
  color: #E6A23C;
}
.success_color {
  color: #67C23A;
}
// 作废的合同，删除线
/deep/.obsolete {
  text-decoration: line-through;
}

</style>
