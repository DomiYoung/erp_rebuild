<!--
 * @Descripttion: 收款认领详情
 * @Author: etong
 * @Date: 2022-04-28 10:48:24
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-23 11:34:08
-->
<template>
  <div v-loading="loading">
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :detail_lists="detail_list"
      :slot-del-ids="slotDelIds"
      :module-prop="module"
      doc-model-prop="AdCustomPaymentRecordModule"
      custom-back-path="/hr/commonList/advertising/AdCustomPaymentRecordList"
      @getDocumentPageListData="getDocumentPageListData"
      @getDocumentByIdData="getDocumentByIdData"
      @getFilesListData="getFilesListData"
    >
      <template slot="formTopLeftBtnSlots">
        <el-button
          size="mini"
          class="hasIcon-btn color333"
          type="default"
          icon="el-icon-back"
          @click="handleCloseCurrentPage">返回</el-button>
        <el-button
          v-if="+flagType == 3&&formdata.not_need_claim==0&&formdata.pay_is_claimed!=1"
          icon="el-icon-edit"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="handleEdit">去编辑</el-button>
        <el-button
          v-if="+flagType !== 3"
          :loading="submitLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="saveSubmit">保存</el-button>

      </template>
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" label-width="110px">
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="收款单号">
                <el-input v-model.trim="formdata.pay_no" disabled clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="打款人">
                <el-input v-model.trim="formdata.pay_man" disabled clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="打款银行">
                <el-input v-model.trim="formdata.pay_account_bank" disabled clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="打款账号">
                <el-input v-model.trim="formdata.pay_account" disabled clearable />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="打款时间">
                <el-date-picker v-model.trim="formdata.pay_time" disabled type="date" placeholder="请选择" class="w100" clearable value-format="yyyy-MM-dd"/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="打款金额">
                <el-input v-model.trim="formdata.pay_price" disabled clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="币种">
                <el-input v-model.trim="formdata.pay_currency" disabled clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="广告商" prop="pay_custom_code">
                <el-select v-model.trim="formdata.pay_custom_code" :disabled="formdata.delegate_flag==0||flagType==3" :remote-method="remoteMethod" remote clearable filterable placeholder="广告商" class="w100" @change="handleChangeCustom">
                  <el-option v-for="item in customList" :key="item.id" :label="item.company_name" :value="item.id"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="收款公司">
                <el-input v-model.trim="formdata.company_body" disabled clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="收款银行">
                <el-input v-model.trim="formdata.bank_name" disabled clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="收款账户">
                <el-input v-model.trim="formdata.account_no" disabled clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="">
                <el-checkbox v-model.trim="formdata.delegate_flag" :disabled="flagType == 3" :true-label="1" :false-label="0">委托协议标记</el-checkbox>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="12">
              <el-form-item label="认领备注">
                <el-input v-model.trim="formdata.remark" :rows="3" type="textarea" disabled clearable />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="上传委托协议" prop="file_list">
                <UploadFile
                  :version="2"
                  :is-allow="flagType != 3"
                  :files="formdata.file_list"
                  :max-files="9999"
                  :disabled="flagType == 3"
                  @changeFileList="uploadFile"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
      <template slot="tableItemsSlots">
        <el-row v-if="+flagType<3 " class="mg_bom_10">
          <el-row>
            <el-col :span="14">
              <el-button
                v-waves
                :disabled="!multipleSelection.length"
                class="filter-item"
                round
                type="default"
                icon="el-icon-close"
                @click="handleRemove"
              >删除
                <span
                  v-if="multipleSelection.length"
                >( {{ multipleSelection.length }} )</span
                >
              </el-button>
            </el-col>
            <el-col :span="10" class="text-right">
              <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="referenceDocuments()">引用单据</el-button>
            </el-col>
          </el-row>
        </el-row>
        <el-form ref="tableSlots" :model="addJsonForm" :show-message="false" label-width="0px">
          <CommonTable
            ref="commonTable"
            :list="addJsonForm.params"
            :total="total"
            :field-conf="detailsFieldConf"
            :list-loading="detailsListLoading"
            :selection="+flagType != 3"
            :cell-class-name="cellClassName"
            :select-init="selectInit"
            :table-class-name="+flagType==3?'tableStyle2':'tableStyle3'"
            :summary-method="summaryMethod"
            :is-show-summary="true"
            @getSelectionData="getSelectionData"
          >
            <template slot-scope="scope" slot="amount">
              <span v-if="+flagType==3||scope.row.id">{{ number_format(scope.row.amount,2) }}</span>
              <el-form-item
                v-else
                :prop="'params.' + scope.index + '.amount'"
                :rules="addJsonForm.addJsonRules.amount">
                <el-input-number :precision="2" :min="0" :max="scope.row.income_amount" v-model.trim="scope.row.amount" :controls="false" class="inputNum w100 text-right" size="mini" @focus="focus($event)" @change="handleChangeAmount()" />
              </el-form-item>
            </template>
            <template slot-scope="scope" slot="remark">
              <span v-if="+flagType===3">{{ scope.row.remark }}</span>
              <el-input v-else v-model.trim="scope.row.remark" clear="w100" />
            </template>
          </CommonTable>
        </el-form>
      </template>
    </CommonPage>
    <AddOrder ref="addOrder" :filter_query="filter_query" :order-type="'AdCustomPaymentRecordDetail'" @getOrderData="getOrderData" />
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
import AddOrder from '../AddOrder'
import waves from '@/directive/waves' // Waves directive
import { number_format, deepClone, addClac } from '@/utils/index'
import { GetKolCompanyList } from '@/api/media'
import UploadFile from '@/components/UploadFile'

export default {
  name: 'AdCustomPaymentRecordDetail',
  components: {
    CommonPage,
    CommonTable,
    AddOrder,
    UploadFile
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    var validateurl = (rule, value, callback) => {
      if (this.formdata.delegate_flag == 1 && (this.formdata.file_list && this.formdata.file_list.length < 1)) {
        callback(new Error('请上传委托协议'))
      } else {
        callback()
      }
    }
    return {
      flagType: this.$route.query.type,
      module: 'hr',
      formdata: {},
      loading: false,
      submitLoading: false,
      cpformdata: {},
      detail_list: [],
      multipleSelection: [],
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除id
      filter_query: {},
      detailsFieldConf: {
        function_method: 'Jinjia.HR.API.Payment.GetAdPaymentFinanceList'
      },
      detailsListLoading: false,
      dialogDetailVisible: false,
      total: 0,
      customList: [],
      rules: {
        pay_custom_code: [{ required: true, message: '请选择广告商', trigger: ['change', 'blur'] }],
        file_list: [{ required: true, validator: validateurl, trigger: 'change' }]
      },
      addJsonForm: {
        addJsonRules: {
          amount: [
            { required: true, message: '', trigger: ['blur', 'change'] }
          ]
        }
      }
    }
  },
  methods: {
    number_format,
    addClac,
    getDocumentPageListData(data) {
      if (data && this.flagType > 1) {
        this.detailsListLoading = true
        this.$set(this.addJsonForm, 'params', data.list)
        this.closeLoading()
      }
    },
    getFilesListData(data) {
      this.$set(this.formdata, 'file_list', data.formValue.file_list)
    },
    getDocumentByIdData(data) {
      if (data && this.flagType > 1) {
        this.loading = true
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
        const customList = []
        customList.push({
          id: this.formdata.pay_custom_code,
          company_name: this.formdata.company_name
        })
        this.$set(this, 'customList', customList)
        this.closeLoading()
      }
    },
    closeLoading() {
      this.$nextTick(() => {
        this.$refs.formSlots.clearValidate()
        this.loading = !this.formdata.id && !this.addJsonForm.params
        this.detailsListLoading = !this.addJsonForm.params
      })
    },
    referenceDocuments() {
      if (!this.formdata.pay_custom_code) {
        return this.$message({
          type: 'error',
          message: '请选择广告商'
        })
      }
      const filter_list = this.addJsonForm.params && this.addJsonForm.params.map(item => item.ad_finance_id)
      this.filter_query = {
        vendor_name: this.formdata.company_name,
        company_body: this.formdata.company_body,
        not_id: filter_list.join(',') || ''
      }
      this.$refs.addOrder && this.$refs.addOrder.handleOpen()
    },
    getOrderData(citeList) {
      if (citeList && citeList.length > 0) {
        citeList.forEach(element => {
          element.id = 0,
          element.amount = element.income_amount
        })
        this.addJsonForm.params = [...this.addJsonForm.params, ...citeList]
      }
    },
    // 明细列表
    getSelectionData(data) {
      this.multipleSelection = data
    },
    /**
     * @description: 页面假删除
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      this.addJsonForm.params.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },
    listRowDel(indexList) {
      const _list = deepClone(this.addJsonForm.params)
      if (_list.length <= 0) {
        return
      }
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const newArr = []
          _list.forEach((item, index) => {
            if (indexList.indexOf(index) < 0) {
              newArr.push(item)
            } else {
              if (item.id) {
                this.deleteIds.push(item.id)
              }
            }
          })
          this.slotDelIds = this.deleteIds.join(',')
          this.$set(this.addJsonForm, 'params', [])
          this.$set(this.addJsonForm, 'params', newArr)
          this.$forceUpdate()
          this.$refs.commonTable.tableclearSelection()
          this.$refs.tableSlots.clearValidate()
        })
        .catch(() => {

        })
    },
    // 远程搜索
    remoteMethod(query) {
      if (query !== '') {
        GetKolCompanyList({
          company_name: query
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$set(this, 'customList', res.data.res_content.data_list)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // 广告商id更新时，赋值相应的广告商名称
    handleChangeCustom(value) {
      if (!value) return this.$set(this.formdata, 'company_name', '')
      this.customList && this.customList.forEach(element => {
        if (value == element.id) {
          this.$set(this.formdata, 'company_name', element.company_name)
        }
      })
    },
    // 上传附件
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
    },

    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },
    selectInit(row) {
      return row.id == 0 || row.id == undefined
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (this.flagType < 3 && (
        (column.property === 'amount' && !row.id) ||
        column.property === 'remark'
      )) {
        return 'inputCell'
      }
    },
    // 表单校验
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate(valid => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.formdata)
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表单校验不通过'
            })
            this.$message.error('表单校验不通过')
          }
        })
      })
    },
    // 表格校验
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate(valid => {
          if (valid) {
            const tableList = [...this.addJsonForm['params']]
            const testTableDataCp = []
            let amounts = 0
            if (tableList && tableList.length > 0) {
              tableList.forEach(element => {
                amounts += element.amount
                testTableDataCp.push({
                  id: element.id || 0,
                  ad_finance_id: element.ad_finance_id,
                  amount: element.amount,
                  remark: element.remark
                })
              })
            } else {
              reject({
                valid: false,
                message: '请至少选择保存一条明细数据'
              })
              this.$message.error('请至少填写一条明细数据')
            }
            if (Number(amounts.toFixed(2)) > Number(this.formdata.pay_price.toFixed(2))) {
              reject({
                valid: false,
                message: '应收金额合计不能大于打款金额'
              })
              this.$message.error('应收金额合计不能大于打款金额')
            }
            resolve({
              type: 'table',
              valid,
              tableData: testTableDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表格校验不通过'
            })
            this.$message.error('表格校验不通过')
          }
        })
      })
    },
    // 保存
    saveSubmit() {
      this.submitLoading = true
      Promise.all([this.slotsFormValidate(), this.slotsTableValidate()]).then((res) => {
        const formInstance = this.$refs['commonPage']
        this.submitLoading = true
        formInstance.onSubmit({})
      }).catch(err => {
        console.log('err', err)
        return err
      })
      setTimeout(() => {
        this.submitLoading = false
      }, 3000)
    },
    // 通过更新数组，触发合计更新
    handleChangeAmount() {
      const newArr = this.addJsonForm.params.splice(0, this.addJsonForm.params.length)
      this.$set(this.addJsonForm, 'params', [])
      this.$set(this.addJsonForm, 'params', newArr)
      this.$forceUpdate()
    },
    // 合计
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['amount'] = data.map(item =>
        Number(item['amount'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'amount':
            sums[index] = this.sum(values['amount'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    // 保存后刷新页面
    successCb() {
      const formInstance = this.$refs['commonPage']
      formInstance.handleOpenDetail({ id: this.formdata.id })
    },
    // 关闭页面
    handleCloseCurrentPage() {
      this.$refs['commonPage'].closeCurrentPage()
    },
    // 编辑
    handleEdit() {
      const formInstance = this.$refs['commonPage']
      formInstance.toEdit()
      this.flagType = this.$route.query.type
    }

  }
}
</script>
<style lang='scss' scoped>
/deep/.tableStyle3 {
  th:first-child .cell span{
    padding: 0;
  }
  .el-table__cell:first-child .cell{
    padding-left: 5px !important;
  }
}
</style>
