<template>
  <div class="">
    <CommonList
      ref="commonList"
      :select-init="selectInit"
      module-prop="doc"
      doc-model-prop="AbnormalPackageOrder">
      <template slot="listTopRightOprSlots">
        <el-button v-waves class="filter-item primary-btn hasIcon-btn" type="primary" round @click="handleInport">导 入</el-button>
      </template>
      <template slot="multipleListTopBtns">
        <el-button v-waves class="filter-item " @click="handleBatch()" >批量处理</el-button>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item v-if="slotProps.scopeRow.status != '1'" size="mini" icon="el-icon-check" loading @click.native="handleBatch(slotProps.scopeRow)">
          <span>处理</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenLog(slotProps)">
          <Log
            :is-custom="isCustom"
            :is-low-code-tablelist="isCustom"
            :is-low-code-type="true"
            :custom-data="logData"
            show-type="text"
            title="操作日志" />
        </el-dropdown-item>
      </template>

    </CommonList>
    <!-- template-code="abnormal_return_package_import" -->

    <UploadTemplate
      ref="uploadTemplate"
      :example-file-url="exampleFile"
      :example-file-name="exampleFileName"
      :max-files="1"
      @submitFile="submitFile"
    />
    <!-- <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" title="文件导入" width="500px">
      <el-form ref="importForm" :model="importForm" :rules="rules" label-position="right" label-width="120px">
        <el-form-item label="上传文件" prop="file_path">
          <UploadTemplateDetail
            ref="uploadTemplateDetail"
            :max-files="1"
            temp_code ="ZmdReturnStockin"
            @submitFile="submitApply"
          />
          <UploadFile
            id="logo"
            :files="importForm.file_path"
            :accepted-files="'.xlsx,.xls'"
            :max-files="1"
            @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="submitFile()">导入</el-button>
      </div>
    </el-dialog> -->

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import Log from '@/components/Log'
import { GetGeneralUploadConfigList } from '@/api/toolBox/generalFileTemConf'
import UploadTemplate from '@/components/UploadTemplate'
import UploadFile from '@/components/UploadFile'
import { AbnormalPackageProcessBatch } from '@/api/sqAffair/abnormalPackageOrder.js'
import {
  GeneralUploadExecuteFileWithCheck
} from '@/api/toolBox/GeneralFileUpload'

export default {
  name: 'AbnormalPackageOrder',
  components: {
    CommonList,
    UploadFile,
    Log,
    UploadTemplate
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      dialogUploadVisible: false,
      importForm: {
        temp_id: '',
        file_path: ''
      },
      warehouseList: [],
      logisticList: [],
      loading: false,
      account_list: [],
      configList: [],
      logData: {},
      isCustom: true,
      dialogOtherVisible: false,
      rules: {
        file_path: [
          { required: true, message: '请上传文件', trigger: 'change' }
        ]

      },
      multipleSelection: [],
      environment: process.env.NODE_ENV,
      exampleFile: '',
      exampleFileName: '' // 模板导入实例文件名称'
    }
  },
  computed: {

  },
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.getInfo()
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    getInfo(type) {
      const params = {
        page_size: 999,
        page_no: 1,
        // temp_code: 'df_bill_import'
        temp_code: 'abnormal_return_package_import'

      }
      GetGeneralUploadConfigList(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.configList = res.data.res_content.data_list
          this.exampleFile = this.configList[0].file_template_path
          this.exampleFileName = this.configList[0].file_name
          this.$set(this.importForm, 'temp_id', this.configList[0].id)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    // 打开操作日志
    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.scopeRow.id,
          table: 'abnormal_package_tbl',
          serviceCode: 'doc'
        }
      }
    },
    /**
     * @description: 复选初始化
     * @param {*} row
     * @param {*} index
     * @return {*}
     */
    selectInit(row, index) {
      return row.status != 1
    },

    // 导入
    handleInport() {
      this.$refs.uploadTemplate.handleOpen()
    },

    submitFile(file_path) {
      this.$set(this.importForm, 'file_path', file_path)

      GeneralUploadExecuteFileWithCheck(this.importForm).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '导入成功'
          })
          this.dialogUploadVisible = false
          this.$refs['commonList'].handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.loading = false
      })
        .catch(res => {
          this.loading = false
        })
    },
    /**
     * @description: 批量处理
     * @param {*}
     * @return {*}
     */
    handleBatch(row) {
      const formInstance = this.$refs['commonList']
      this.multipleSelection = formInstance.multipleData
      let list_id = []
      this.multipleSelection.forEach(item => {
        list_id.push(item.id)
      })
      if (row) {
        list_id = [row.id]
      }
      AbnormalPackageProcessBatch(list_id).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '处理成功'
          })
          this.$refs['commonList'].handleFilter()
          this.$refs['commonList'].multipleData = []
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
