<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      doc-model-prop="LogisticsFreightBillConfig"
      @rightMenuOperation="rightMenuOperation"
      @getMulitleData="getMulitleData"
    >
      <template slot="listTopRightOprSlots" slot-scope="slotProps">
        <el-button v-waves type="primary" class="filter-item primary-btn hasIcon-btn" @click="handleAdd(slotProps.scopeData)" >发起对账</el-button>
        <el-button v-waves class="filter-item primary-btn hasIcon-btn" type="primary" icon="el-icon-upload2" @click="handleUpload">导入账单</el-button>
      </template>
      <template slot="oprMultipleTopBtns">
        <el-button
          v-waves
          round
          icon="el-icon-tickets"
          @click.native="handleSummary()">生产汇总</el-button>
        <el-button
          v-waves
          round
          icon="el-icon-s-promotion"
          @click.native="handlePushSRM()"
        >推送SRM</el-button>

        <el-button
          v-waves
          round
          icon="el-icon-s-promotion"
          @click.native="handlePushNC()"
        >推送NC凭证</el-button>
      </template>
      <template slot="contextMenuItemSlots">
        <el-dropdown-item
          v-if="activeTableRow.logistics_expense_status === 0"
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="handleRefresh(activeTableRow)"
        >
          <span>确认对账单</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <!-- 导入 -->
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" title="承运商账单导入" width="400px">
      <el-form ref="form" :model="formdata" :rules="formRules" label-position="right" label-width="100px">
        <el-form-item label="下载模板">
          <div class="mt_05">
            <a :href="exampleFile" target="view_window">
            <i class="el-icon-document"></i>下载模板</a>
          </div>
        </el-form-item>
        <el-form-item label="公司主体" prop="company_code">
          <el-select v-trim v-model="formdata.company_code" filterable placeholder="请选择主体公司" style="width: 250px;" @change="companyHandle">
            <el-option v-for="item in providercompanyList" :key="item.value" :label="item.describe" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="物流供应商" prop="provider_no">
          <el-select v-trim v-model="formdata.provider_no" filterable placeholder="请选择物流供应商" style="width: 250px;" @change="providerHandle">
            <el-option v-for="item in provideList" :key="item.value" :label="item.describe" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="账期" prop="process_month" >
          <el-date-picker
            v-trim
            v-model="formdata.process_month"
            type="month"
            placeholder="请选择账期"
            value-format="yyyy-MM"
            class="filter-item"
            style="width: 250px;"/>
        </el-form-item>
        <el-form-item label="导入账单" prop="file_path">
          <UploadFile id="logo" :files="formdata.file_path" :accepted-files="'.xlsx,'" :max-files="1" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button :loading="btnLoading" type="primary" @click="submitFile()">导入</el-button>
      </div>
    </el-dialog>
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import Api from '@/api/repertory/warehouse'
import FormApis from '@/api/commonPage/commonForm.js'
import {
  GetProvideIdList,
  GetProvidercompany // 主体公司
} from '@/api/repertory/NcFreightProviderTableList'
import UploadFile from '@/components/UploadFile'
import Approvedepartment from '@/components/Approvedepartment'
export default {
  name: 'LogisticsFreightBillConfig',
  components: {
    CommonList,
    UploadFile,
    Approvedepartment
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      activeTableRow: {},
      module: 'nc',
      type: null,
      dialogUploadVisible: false,
      listLoading: false,
      btnLoading: false,
      formdata: {
        file_path: '',
        process_month: '',
        provider_no: '',
        company_code: '',
        company_name: '',
        provider_name: ''
      },
      formRules: {
        company_code: [{ required: true, message: '请选择主体公司', trigger: 'change' }],
        provider_no: [{ required: true, message: '请选择物流供应商', trigger: 'change' }],
        process_month: [{ required: true, message: '请选择账期', trigger: 'change' }],
        file_path: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      exampleFile: process.env.BASE_Download_API + 'Templates/账单导入模板.xlsx',
      providercompanyList: [],
      multipleData: [],
      FlowForm: {}, // 审批相关的其他参数
      provideList: [] // 物流供应商
    }
  },
  methods: {
    // 多部门选择
    DepIdFunc(data) {
      this.handleRefresh(data) // 选择的部门id
    },
    /**
     * @description: 页面初始化
     * @param {*} data
     * @return {*}
     */
    getInfo() {
      // 物流供应商
      GetProvideIdList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.provideList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 主体公司
      GetProvidercompany().then((response) => {
        if (response.data.res_status_code === '0') {
          this.providercompanyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取多选的值
     * @param {*} data
     * @return {*}
     */
    getMulitleData(data) {
      this.multipleData = data
    },

    /**
    * @description: 右键
    * @param {type}
    * @return {type}
    */
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    /**
     * @description: 删除
     * @param {*} data
     * @return {*}
     */
    handleDelete(row) {
      const params = {
        id: row.id
      }
      Api.DeleteFreightEstimate(params).then((response) => {
        if (response.data.res_status_code === '0') {
          this.refresh()
          this.$message({
            type: 'success',
            message: '删除成功！'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 主体公司
     * @param {*} data
     * @return {*}
     */
    companyHandle(val) {
      this.changeField(this.providercompanyList, val, 'company_name', 'value')
    },

    /**
     * @description: 供应商
     * @param {*} data
     * @return {*}
     */
    providerHandle(val) {
      this.changeField(this.provideList, val, 'provider_name', 'value')
    },

    /**
   * @description: 远程搜索下拉获取code对应那么name
   * @param {*}
   * @return {*}
   */
    changeField(list, value, fieldKey, fieldValue) {
      const findItem = list.find(item => item[fieldValue] === value)
      if (findItem) {
        this.formdata[fieldKey] = findItem.describe
      }
    },

    /**
     * @description: 导入
     * @param {*} data
     * @return {*}
     */
    handleUpload() {
      this.dialogUploadVisible = true
      this.listLoading = false
      this.getInfo()
      this.$nextTick(() => {
        this.$refs.form.resetFields()
      })
    },

    /**
     * @description: 文件获取
     * @param {*} data
     * @return {*}
     */
    changeFile(i) {
      this.$set(this.formdata, 'file_path', i)
    },

    /**
     * @description: 导入弹框保存
     * @param {*} data
     * @return {*}
     */
    submitFile() {
      this.$refs.form.validate(valid => {
        if (valid) {
          this.btnLoading = true
          Api.ImportLogisticsBill({ ...this.formdata }).then((response) => {
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: response.data.res_message
              })
              this.dialogUploadVisible = false
              this.refresh()
            } else if (response.data.res_status_code === 50001) {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            } else {
              this.formdata.file_path = ''
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          }).finally(() => {
            this.btnLoading = false
          })
        }
      })
    },

    // 公用方法
    handleApiSubmission(apiFunction, paramKey = 'ids') {
      const ids = this.multipleData.length > 0 ? this.multipleData.map(item => item.id).join(',') : ''
      const params = {
        [paramKey]: ids
      }
      apiFunction(params).then((response) => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: response.data.res_message
          })
          this.refresh()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 推送SRM
     * @param {*} data
     * @return {*}
     */
    handlePushSRM() {
      this.handleApiSubmission(Api.SubmitTOSRM)
    },

    /**
     * @description: 推送NC
     * @param {*} data
     * @return {*}
     */
    handlePushNC() {
      this.handleApiSubmission(Api.SubmitTONC)
    },

    /**
     * @description: 生成汇总
     * @param {*} data
     * @return {*}
     */
    handleSummary() {
      this.handleApiSubmission(Api.SummaryReportFreightEstimate, 'master_id')
    },
    // 发起对账
    handleAdd(data) {
      const params = {
        financial_month: data.listQueryDatas.process_month
      }
      Api.AddFreightEstimate(params).then((response) => {
        if (response.data.res_status_code === '0') {
          this.refresh()
        }
      })
    },

    /**
    * @description: 更新明细
    * @param {type}
    * @return {type}
    */
    handleRefresh(row) {
      let params = {}
      params = {
        docModel: 'LogisticsFreightBillConfig',
        id: row.id
      }
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
      const paramsData = {
        module: 'nc',
        params: { ...params }
      }
      FormApis.CreateJJFlow({
        ...paramsData
      }).then(res => {
        this.checkLoading = false
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.refresh()
        } else if (+res.data.res_status_code === 99099) {
        // 找不到上级审批人，调用选择部门组件
          this.$refs.approvedepartment.getDepartmentList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 刷新列表
    refresh() {
      this.$refs.commonList && this.$refs.commonList.getList()
    }
  }
}
</script>
<style lang='scss' scoped>
</style>
