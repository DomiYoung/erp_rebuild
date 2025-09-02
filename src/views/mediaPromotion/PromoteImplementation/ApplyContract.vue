<!-- 推广执行-申请合同 -->
<template>
  <el-dialog :title="actionType=='create'?'发起合同申请':'合同和结算公司'" :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" top="2vh" width="1300px">
    <el-form v-loading="loading" ref="ruleForm" :rules="rules" :model="formdata" :disabled="actionType=='detail'" label-position="right" label-width="120px">

      <el-table
        v-if="isShow"
        ref="table"
        :key="2"
        :data="formdata.work_list"
        :span-method="objectSpanMethod"
        :row-class-name="rowClass"
        :summary-method="getSummaries"
        :show-summary="true"
        :max-height="500"
        style="border-bottom:0"
        class="tableStyle3"
        border
        fit
        highlight-current-row
        header-cell-class-name="headerstyle2">
        <el-table-column label=" " prop="_index" width="30"/>
        <el-table-column label="红人昵称" prop="nick_name" align="left" width="120">
          <template slot-scope="scope">
            <span>{{ scope.row.nick_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="推广号" prop="work_no" align="left" width="100">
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
            <el-input-number v-trim v-if="actionType!=='detail'" :disabled="!scope.row.can_edit||scope.row.settlement_type==5" :class="{'text-right': true, 'y_is_error': (scope.row.platform_cost + scope.row.contract_cost).toFixed(4) != scope.row.cost.toFixed(4)}" v-model="scope.row.platform_cost" :controls="false" :min="0" style="width: 100%;"/>
            <span v-else>{{ scope.row.can_watch_cost?number_format(scope.row.platform_cost):'****' }}</span>
          </template>
        </el-table-column>
        <el-table-column label="合同金额" prop="contract_cost" align="right" width="100">
          <template slot-scope="scope">
            <el-input-number v-trim v-if="actionType!=='detail'" :disabled="!scope.row.can_edit||formdata.contract_type == 2||scope.row.settlement_type==5" :class="{'text-right': true, 'y_is_error': (scope.row.platform_cost + scope.row.contract_cost).toFixed(4) != scope.row.cost.toFixed(4)}" v-model="scope.row.contract_cost" :controls="false" :min="0" style="width: 100%;"/>
            <span v-else>{{ scope.row.can_watch_cost?number_format(scope.row.contract_cost):'****' }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="actionType!=='detail'" label="操作" prop="" align="center" width="50">
          <template slot-scope="scope">
            <el-button :disabled="deleteDisabled" type="text" size="mini" icon="el-icon-delete" style="color:red;" @click="handleDeleteContract(scope.$index, scope.row)"/>
          </template>
        </el-table-column>
      </el-table>

      <el-divider/>
      <el-row>
        <el-col v-if="(formdata.work_list.length>0 && formdata.work_list[0].pay_type === 1) || (formdata.work_list.length>0 && formdata.work_list[0].work_type=== 0 && (formdata.work_list[0].settlement_type === 3 || formdata.work_list[0].settlement_type === 2 ) )" :span="8">
          <el-form-item label="机构合同预签署" prop="contract_apply_type">
            <el-select v-trim v-model="formdata.contract_apply_type" clearable filterable placeholder="机构合同预签署" class="w100" @change="onContractApplyTypeChange">
              <el-option v-for="item in contractApplyTypeList" :key="item.value" :label="item.name" :value="+item.value" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="发起类型" prop="contract_type">
            <el-select v-trim v-model="formdata.contract_type" disabled clearable filterable placeholder="发起类型" style="width: 100%;" @change="onContractTypeChange">
              <el-option v-for="item in contractTypeList" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.contract_type == 0" :span="8">
          <el-form-item label="合同号" prop="contract_no">
            <el-input v-trim v-model="formdata.contract_no" :disabled="disable_contract_no" placeholder="合同号" style="width: 100%;"/>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.contract_type != 2" :span="8">
          <el-form-item label="结算公司" prop="company_id">
            <el-select v-trim v-model="formdata.company_id" :disabled="disable_contract_type" filterable placeholder="结算公司" style="width: 100%;" @change="initCompanyInfo">
              <el-option v-for="item in companyList" :key="item.id" :label="item.name" :value="item.id" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.contract_type == 0 || formdata.contract_type == 2" :span="8">
          <el-form-item label="首款比例" prop="first_pay_rate">
            <el-input v-trim v-model="formdata.first_pay_rate" :min="0" :disabled="formdata.contract_type == 2" placeholder="首款比例" style="width: 200px;">
              <template slot="append">%</template>
            </el-input>
            <!-- <span class='rateSpan fz-s'><i style="font-size:14px;margin-right:5px;" class="el-icon-warning"></i>投放前支付全部填100%,投放后支付全部填0%</span>  -->
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.contract_type != 2" :span="8">
          <el-form-item label="收款账户名" prop="company_body">
            <el-input v-trim v-model="formdata.company_body" placeholder="收款账户名" style="width: 100%;" disabled/>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.contract_type != 2" :span="8">
          <el-form-item label="开户行" prop="bank_name">
            <el-input v-trim v-model="formdata.bank_name" placeholder="开户行" style="width: 100%;" disabled/>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.contract_type != 2" :span="8">
          <el-form-item label="收款账户" prop="account_no">
            <el-input v-trim v-model="formdata.account_no" placeholder="收款账户" clearable style="width: 100%;" disabled/>
          </el-form-item>
        </el-col>
        <!-- 付款主体 -->
        <el-col :span="8">
          <el-form-item label="付款主体" prop="biz_customer_id">
            <el-select v-trim v-model="formdata.biz_customer_id" disabled filterable placeholder="付款主体" style="width: 100%;">
              <el-option v-for="item in celebPromoteUsCompany" :key="item.value_int" :label="item.name" :value="item.value_int" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

    </el-form>

    <div slot="footer" class="dialog-footer">
      <div class="flex_between_center">
        <div>
          <span v-if="formdata.contract_type == 0" class="dange_color">只能关联审核通过的合同和结算公司</span>
        </div>
        <div>
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button :loading="submitBtnLoading" type="primary" @click="handleSubmit">确认</el-button>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script>
import Api from '@/api/mediaPromotion/promoteImplementation'
import { CheckContractNo } from '@/api/media'// 校验合同号
import { GetBaseDataByCodetype } from '@/api/common'
import { number_format } from '@/utils'
import _ from 'lodash'

export default {
  name: 'MediaPromotionApplyContract',
  props: {
    actionType: {
      type: String,
      default: 'create'
    },
    package_ids: {
      type: String,
      default: ''
    }
  },
  data() {
    var validatecontract = (rule, value, callback) => {
      if (!value) {
        callback(new Error('请输入合同号'))
      } else if (!this.disable_contract_no) {
        CheckContractNo({ contract_no: value }).then(response => {
          if (response.data.res_status_code === '0') {
            callback()
          } else {
            callback(new Error(response.data.res_message))
          }
        })
      } else {
        callback()
      }
    }
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      loading: false,
      dialogVisible: false,
      submitBtnLoading: false,
      formdata: {
        work_list: [],
        signed_contract: []
      },
      rules: {
        contract_type: [{ required: true, message: '请选择发起类型', trigger: 'change' }],
        company_id: [{ required: true, message: '请选择结算公司', trigger: 'change' }],
        contract_no: [
          { required: true, validator: validatecontract, trigger: ['blur', 'change'] }
        ],
        contract_apply_type: [{ required: true, message: '请选择合同申请方式', trigger: 'change' }]
      },
      spanArr: [],
      isShow: true,
      contractTypeList: [],
      companyList: [],
      deleteDisabled: false,
      celebPromoteUsCompany: [], // 付款主体
      contractApplyTypeList: []
    }
  },
  computed: {
    disable_contract_no() {
      const { work_list, contract_apply_type } = this.formdata
      return work_list.length > 0 && (
        work_list[0].settlement_type === 8 || // 云账户合作
       work_list[0].pay_type === 1 ||
      work_list[0].settlement_type === 3 && contract_apply_type === 1 || // 平台+机构合作方式且合同申请类型为平台合作
       (work_list[0].settlement_type === 2 && contract_apply_type === 1) // 机构合作 合同号禁用
      )
    },
    disable_contract_type() {
      const { contract_type, work_list } = this.formdata
      return contract_type === '1' || work_list.length > 0 && work_list[0].settlement_type === 8
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    getInfo() {
      this.handleCommonReauest('celeb_promote_us_company', 'celebPromoteUsCompany') // 付款主体
      this.handleCommonReauest('celeb_promote_contract_operation_type', 'contractTypeList') // 合同类型
      this.handleCommonReauest('celeb_contract_apply_type', 'contractApplyTypeList') // 合同申请方式
    },
    // 公用请求
    handleCommonReauest(str, strList) {
      GetBaseDataByCodetype({ codetype: str }).then(response => {
        if (response.data.res_status_code == 0) {
          this[strList] = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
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
          this.$set(this.formdata, 'first_pay_rate', this.formdata.first_pay_rate * 100)
          // 初始化结算公司下拉
          this.getCompany(this.formdata.contract_type, this.formdata.package_ids)
          this.formatList()
          // 新增时候去掉结算公司默认选中
          // if (this.actionType === 'create') {
          //   this.formdata.company_id = null
          // } else {
          // this.initCompanyInfo(this.formdata.company_id)
          // }
          if (!this.formdata.company_id) {
            this.$set(this.formdata, 'company_id', null)
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 根据合同类型查结算公司
    getCompany(id, package_ids) {
      const contractType = this.contractTypeList.filter(record => record.value === id)
      const for_esign = contractType && contractType[0].memo // 取第一个结算公司信息
      const params = {
        for_esign,
        package_ids
      }
      Api.GetCelebArchiveCompany(params).then(res => {
        if (res.data.res_status_code == 0) {
          this.companyList = res.data.res_content.company_list
          this.formdata.company_id && this.initCompanyInfo(this.formdata.company_id)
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
    // 判断是否可以操作 删除
    onCheckCostDeleteDisabled() {
      const package_id = this.formdata.work_list[0].package_id
      this.deleteDisabled = this.formdata.work_list.every(record => record.package_id === package_id)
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
      this.onCheckCostDeleteDisabled() // 判断能否删除
      this.isShow = true
    },
    // 合并单元格
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex < 2 || columnIndex === 11 || columnIndex === 3) {
        const _row = this.spanArr[rowIndex]
        const _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col
        }
      }
    },
    // 删除推广
    handleDeleteContract(index, row) {
      const delArr = []
      // 记录要删除的index
      this.formdata.work_list = this.formdata.work_list.filter(record => record.package_id !== row.package_id)
      this.formatList()
    },
    // 校验金额
    onCheckCost() {
      const checkedList = this.formdata.work_list.filter(row => (row.platform_cost + row.contract_cost).toFixed(4) != row.cost.toFixed(4))
      return checkedList
    },
    // 根据结算公司 回填收款信息
    initCompanyInfo(id) {
      const record = this.companyList.filter(record => record.id === id)
      const account = record.length ? record[0].account_list[0] : {}// 取第一个结算公司信息
      this.$set(this.formdata, 'company_body', account.company_body) // 收款账户名
      this.$set(this.formdata, 'bank_name', account.bank_name) // 开户行
      this.$set(this.formdata, 'account_no', account.account_no) // 收款账户
    },
    // 合同申请方式变化
    onContractApplyTypeChange(val) {
      if (val === 1) {
        this.$set(this.formdata, 'contract_no', 'VHT202212010809') // 合同申请方式为平台合作时，生成虚拟合同号
      } else {
        this.$set(this.formdata, 'contract_no', '')
      }
    },
    // 发起类型change
    onContractTypeChange(val) {
      this.getCompany(val)
      // 如果是关联框架合同
      if (val == 2) {
        this.$set(this.formdata, 'first_pay_rate', 100)

        this.formdata.work_list.forEach(record => {
          this.$set(record, 'platform_cost', record.cost)
          this.$set(record, 'contract_cost', 0)
        })
      }
      this.$refs['ruleForm'].clearValidate()
    },
    async handleOpen() {
      this.dialogVisible = true
      await this.$nextTick()
      this.handleGetDetail()
      this.$refs['ruleForm'].clearValidate()
    },
    handleSubmit() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          // 校验[平台金额] + [合同金额] 必须等于 [推广金额]
          const checkedList = this.onCheckCost()
          if (checkedList.length > 0) {
            return this.$message({
              type: 'warning',
              message: '填入正确的合同金额和平台金额'
            })
          }
          // 处理ids 去重相同的id
          let package_idArr = [], package_ids = ''
          this.formdata.work_list.forEach(item => {
            package_idArr.push(item.package_id)
          })
          package_ids = Array.from(new Set(package_idArr))
          this.formdata.package_ids = package_ids.join(',')

          const formdata = _.cloneDeep(this.formdata)
          formdata.first_pay_rate = Number(formdata.first_pay_rate) / 100
          this.submitBtnLoading = true
          Api.SetPackageContractNo(formdata).then(res => {
            this.submitBtnLoading = false
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.$emit('getList')
              this.$emit('handleClose')
              this.dialogVisible = false
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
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
            sums[index] = this.number_format(sums[index])
            break
          case 'contract_cost':
            sums[index] = this.sum(values['contract_cost']) / 1000000
            sums[index] = this.number_format(sums[index])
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
    number_format
  }
}
</script>

<style lang="scss" scoped>
/deep/.tableStyle3 .el-table__body tr.stripe_color td {
  background-color: #fff;
}
/deep/.tableStyle3 .text-right .el-input__inner {
  text-align: right !important;
  border: 1px solid #ccc;
  background-color: #fff;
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
/deep/.y_is_error .el-input__inner {
  border-color: #F56C6C !important;
}
</style>
