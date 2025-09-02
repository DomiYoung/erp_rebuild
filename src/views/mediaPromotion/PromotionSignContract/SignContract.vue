<!-- 签署合同申请 -->
<template>
  <div>
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="发起签署" top="2vh" width="1300px">
      <div v-loading="loading" style="max-height: 750px; overflow:scroll;">
        <el-form ref="ruleForm" :rules="rules" :model="formdata" label-position="right" label-width="100px">
          <el-row>
            <el-col :span="8">
              <el-form-item label="合同模版" prop="pre_template_id">
                <el-select v-trim v-model="formdata.pre_template_id" clearable filterable placeholder="发起类型" style="width: 100%;">
                  <el-option v-for="item in this.formdata.template_list" :key="item.template_id" :label="item.template_name" :value="item.template_id" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col v-if="contract_type === 1" :span="8">
              <el-form-item label="合同名称" prop="contract_name">
                <el-input v-trim v-model="formdata.contract_name" placeholder="合同名称" style="width: 100%;"/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="签署截至日" prop="stop_sign_time">
                <el-date-picker v-trim v-model="formdata.stop_sign_time" value-format="yyyy-MM-dd" type="date" placeholder="签署截至日" style="width:100%;"/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="合同到期日" prop="expire_time">
                <el-date-picker v-trim v-model="formdata.expire_time" value-format="yyyy-MM-dd" type="date" placeholder="合同到期日" style="width:100%;"/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="付款主体" prop="pay_company_id">
                <el-select v-trim v-model="formdata.pay_company_id" clearable disabled filterable placeholder="付款主体" style="width: 100%;">
                  <el-option v-for="item in celebPromoteUsCompany" :key="item.value_int" :label="item.name" :value="item.value_int" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>

          <el-divider/>

          <el-row>
            <el-row>
              <el-col :span="8">
                <el-form-item label="乙方公司" prop="company_name">
                  <el-input v-trim v-model="formdata.company_name" placeholder="乙方公司" style="width: 100%;" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="负责人" prop="charge_person">
                  <el-input v-trim v-model="formdata.charge_person" placeholder="负责人" style="width: 100%;" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="地址" prop="address">
                  <el-input v-trim v-model="formdata.address" placeholder="地址" style="width: 100%;" disabled/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="8">
                <el-form-item label="电话" prop="phone">
                  <el-input v-trim v-model="formdata.phone" placeholder="电话" style="width: 100%;" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="电子邮箱" prop="email">
                  <el-input v-trim v-model="formdata.email" placeholder="电子邮箱" style="width: 100%;" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="合同金额" prop="amount">
                  <el-input v-trim v-model="formdata.amount1" placeholder="合同金额" style="width: 100%;" disabled/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="8">
                <el-form-item label="收款账户名" prop="receiver_name">
                  <el-input v-trim v-model="formdata.receiver_name" placeholder="收款账户名" style="width: 100%;" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="首款比例" prop="first_rate">
                  <el-input v-trim v-model="formdata.first_rate1" placeholder="首款比例" style="width: 100%;" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="开户行" prop="bank_name">
                  <el-input v-trim v-model="formdata.bank_name" placeholder="开户行" style="width: 100%;" disabled/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="8">
                <el-form-item label="收款账户" prop="receiver_account">
                  <el-input v-trim v-model="formdata.receiver_account" placeholder="收款账户" style="width: 100%;" disabled/>
                </el-form-item>
              </el-col>
            </el-row>
          </el-row>

          <el-divider/>

          <el-row>
            <el-col :span="8">
              <el-form-item label="乙方签署人" prop="signer_name">
                <el-input v-trim v-model="formdata.signer_name" placeholder="乙方签署人" style="width: 100%;" disabled/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="身份证号" prop="signer_no">
                <el-input v-trim v-model="formdata.signer_no" placeholder="身份证号" style="width: 100%;" disabled/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="手机号" prop="signer_mobile">
                <el-input v-trim v-model="formdata.signer_mobile" placeholder="手机号" style="width: 100%;" disabled/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="电子邮箱" prop="signer_email">
                <el-input v-trim v-model="formdata.signer_email" placeholder="电子邮箱" style="width: 100%;" disabled/>
              </el-form-item>
            </el-col>
          </el-row>

          <el-divider/>

          <!-- 合作附件 -->
          <div v-if="contract_type === 1" class="contract_list">
            <el-collapse accordion value="active">
              <el-collapse-item name="active">
                <template slot="title">
                  <h4>合作附件</h4>
                </template>
                <el-table
                  v-if="isShow"
                  ref="table"
                  :key="1"
                  :data="list"
                  :span-method="objectSpanMethod"
                  :row-class-name="rowClass"
                  :summary-method="getSummaries"
                  :show-summary="true"
                  class="tableStyle2"
                  border
                  fit
                  height="72vh"
                  highlight-current-row
                  header-cell-class-name="headerstyle2">
                  <el-table-column label=" " prop="_index" width="40"/>
                  <el-table-column label="红人昵称" prop="nick_name" align="left" width="140">
                    <template slot-scope="scope">
                      <span>{{ scope.row.nick_name }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="推广号" prop="work_no" align="left" width="180">
                    <template slot-scope="scope">
                      <span>{{ scope.row.work_no }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="平台" prop="work_name" align="left" width="100">
                    <template slot-scope="scope">
                      <span>{{ scope.row.platform }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="形式" prop="work_type" align="left" width="100">
                    <template slot-scope="scope">
                      <span>{{ scope.row.work_type }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column :show-overflow-tooltip="true" label="产品" prop="product" align="left" min-width="150">
                    <template slot-scope="scope">
                      <span>{{ scope.row.product }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="发布时间" prop="publish_time" align="left" width="90">
                    <template slot-scope="scope">
                      <span>{{ parseTime(scope.row.publish_time, '{y}-{m}-{d}') }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="佣金" prop="commission_rate" align="right" width="60">
                    <template slot-scope="scope">
                      <span v-if="scope.row.commission_rate">{{ scope.row.commission_rate * 100 }}%</span>
                      <span v-else>-</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="合作金额" prop="cost" align="right" width="100">
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row.cost) }}</span>
                    </template>
                  </el-table-column>
                </el-table>
              </el-collapse-item>
            </el-collapse>
          </div>

          <!-- 取消合作 -->
          <div v-if="contract_type === 2" class="cancelCooperation_list">
            <el-collapse accordion value="active1">
              <el-collapse-item name="active1">
                <template slot="title">
                  <h4>取消合作</h4>
                </template>
                <div v-for="(record,index) in cancelContractList">
                  <span>{{ record.contract_no }}</span>
                  <el-table
                    v-if="isShow"
                    ref="table"
                    :key="index"
                    :data="record.contract_apply_list"
                    :span-method="objectSpanMethod1"
                    :row-class-name="rowClass"
                    class="tableStyle2"
                    border
                    fit
                    highlight-current-row
                    header-cell-class-name="headerstyle2">
                    <el-table-column label=" " prop="_index" width="40"/>
                    <el-table-column label="红人昵称" prop="nick_name" align="left" width="140">
                      <template slot-scope="scope">
                        <span>{{ scope.row.nick_name }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="推广号" prop="work_no" align="left" width="180">
                      <template slot-scope="scope">
                        <span>{{ scope.row.work_no }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="平台" prop="work_name" align="left" width="100">
                      <template slot-scope="scope">
                        <span>{{ scope.row.platform }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="形式" prop="work_type" align="left" width="100">
                      <template slot-scope="scope">
                        <span>{{ scope.row.work_type }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column :show-overflow-tooltip="true" label="产品" prop="product" align="left" min-width="150">
                      <template slot-scope="scope">
                        <span>{{ scope.row.product }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="发布时间" prop="publish_time" align="left" width="90">
                      <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.publish_time, '{y}-{m}-{d}') }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="佣金" prop="commission_rate" align="right" width="60">
                      <template slot-scope="scope">
                        <span v-if="scope.row.commission_rate">{{ scope.row.commission_rate * 100 }}%</span>
                        <span v-else>-</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="合同金额" prop="cost" align="right" width="100">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.cost) }}</span>
                      </template>
                    </el-table-column>
                  </el-table>
                </div>
              </el-collapse-item>
            </el-collapse>
          </div>
        </el-form>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="submitBtnLoading" type="primary" @click="handleSubmit">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import Api from '@/api/mediaPromotion/promoteImplementation'
import { CheckContractNo } from '@/api/media'// 校验合同号
import { GetBaseDataByCodetype } from '@/api/common'
import { number_format, parseTime } from '@/utils'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import _ from 'lodash'

export default {
  name: 'MediaPromotionSignContract',
  props: {
    contract_type: {
      type: Number,
      default: 1
    },
    ids: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      loading: false,
      dialogVisible: false,
      submitBtnLoading: false,
      formdata: {},
      rules: {
        pre_template_id: [{ required: true, message: '请选择合同模版', trigger: 'change' }],
        contract_name: [{ required: true, message: '请输入合同名称', trigger: 'blur' }],
        stop_sign_time: [{ required: true, message: '请选择签署截至日', trigger: 'change' }],
        expire_time: [{ required: true, message: '请选择合同到期日', trigger: 'change' }]
      },
      spanArr: [],
      spanArr1: [],
      isShow: true,
      contractTypeList: [],
      companyList: [],
      list: [],
      cancelContractList: [],
      celebPromoteUsCompany: []
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    getInfo() {
      this.handleCommonReauest('celeb_promote_us_company', 'celebPromoteUsCompany') // 付款主体
    },
    // 公用请求
    handleCommonReauest(str, strList) {
      GetBaseDataByCodetype({ codetype: str }).then((response) => {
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
      Api.GetContractApplyDetail({ ids: this.ids }).then(res => {
        this.loading = false
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content
          this.formdata.amount1 = this.number_format(this.formdata.amount)
          this.formdata.first_rate1 = this.formdata.first_rate + '%'
          console.log(this.formdata.amount1)
          // this.formatList();
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })

      // 查询下方table
      if (this.contract_type === 1) {
        Api.GetContractApplyList({ ids: this.ids }).then(response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            this.list = response.data.res_content
            this.formatList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message, duration: '5000'
            })
          }
        })
      } else if (this.contract_type === 2) {
        Api.GetCancelContractWorkList({ ids: this.ids }).then(response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            this.cancelContractList = response.data.res_content
            this.formatList1()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message, duration: '5000'
            })
          }
        })
      }
    },
    async handleOpen() {
      this.dialogVisible = true
      this.validCost = true
      this.validContractNo = true
      await this.$nextTick()
      this.handleGetDetail()
      this.$refs['ruleForm'].clearValidate()
    },
    handleSubmit() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.submitBtnLoading = true
          this.formdata.ids = this.ids
          Api.StartContract(this.formdata).then(res => {
            this.submitBtnLoading = false
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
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
          return false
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
      this.list.forEach((item, index) => {
        if (index === 0) {
          this.spanArr.push(1)
          this.$set(item, '_index', _index) // // 合并的列，修改其index
        } else {
          if (item.package_id === this.list[index - 1].package_id) {
            this.spanArr[contactDot] += 1
            this.spanArr.push(0)
            this.$set(item, '_index', this.list[index - 1]._index) // 合并的列，修改其index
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
    // 取消合作 处理合并列数据,并重新计算index
    formatList1() {
      let _index = 1
      let contactDot = 0
      this.isShow = false
      // 合同维度
      this.cancelContractList.forEach((record, i) => {
        this.spanArr[i] = []
        record.contract_apply_list.forEach((item, index) => {
          item._order = i
          if (index === 0) {
            this.spanArr[i].push(1)
            this.$set(item, '_index', _index) // // 合并的列，修改其index
          } else {
            if (item.package_id === record.contract_apply_list[index - 1].package_id) {
              this.spanArr[i][contactDot] += 1
              this.spanArr[i].push(0)
              this.$set(item, '_index', record.contract_apply_list[index - 1]._index) // 合并的列，修改其index
            } else {
              contactDot = index
              this.spanArr[i].push(1)
              // 合并的列，修改其index
              _index = _index + 1
              this.$set(item, '_index', _index)
            }
          }
        })
      })
      this.isShow = true
    },
    // 取消合作 合并单元格
    objectSpanMethod1({ row, column, rowIndex, columnIndex }) {
      if (columnIndex < 2) {
        const _row = this.spanArr[row._order][rowIndex]
        const _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col
        }
      }
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['cost'] = data.map(item => Number(item['cost']))
      columns.forEach((column, index) => {
        if (index === 7) {
          sums[index] = '总计'
          return
        }
        switch (column.property) {
          case 'cost':
            sums[index] = this.sum(values['cost']) / 1000000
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
    number_format,
    parseTime
  }
}
</script>

<style lang="scss" scoped>
/deep/.tableStyle2 .el-table__body tr.stripe_color td {
  background-color: #fff;
}
/deep/.tableStyle2 .text-right .el-input__inner {
  text-align: right !important;
}
/deep/.tableStyle2 .el-table__header tr th .cell {
  padding: 0 5px !important;
}
/deep/.tableStyle2 .el-table__row td .cell {
  padding: 0 5px !important;
}
.el-divider--horizontal{
  margin: 0 0 18px 0 !important;
}
</style>
