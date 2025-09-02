<template>
  <div class="">
    <CommonList ref="commonList" :select-init="selectInit" module-prop="recon" doc-model-prop="DFAdJustMent">
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button v-waves :loading="packageLoading" class="filter-item " type="primary" @click="handlePackage(multipleData.scopeData)">打包</el-button>
        <el-button v-waves :loading="loading" class="filter-item " type="primary" @click="handlePush(multipleData.scopeData)">推送NC</el-button>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">

        <el-dropdown-item icon="el-icon-document" @click.native="toDetail(slotProps)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="+slotProps.scopeRow.status===0" size="mini" icon="el-icon-upload2" @click.native="openImortDialog(slotProps)">
          <span>导入明细</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-download" @click.native="handleExportDetail(slotProps)">
          <span>导出明细</span>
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

    <!-- 导入明细 -->
    <el-dialog :visible.sync="dialogOtherVisible" :append-to-body="true" :close-on-click-modal="false" title="导入明细" width="500px">
      <el-form ref="importOtherForm" :model="importOtherForm" :rules="rules" label-position="right" label-width="120px">
        <el-form-item label="上传明细" prop="file_path">
          <UploadFile id="logo" :files="importOtherForm.file_path" :accepted-files="'.xlsx,.xls'" :max-files="1" @changeFile="changeOtherFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogOtherVisible = false">取消</el-button>
        <el-button :loading="importLoading" type="primary" @click="handleInportDetail()">导入</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import Log from '@/components/Log'
import UploadFile from '@/components/UploadFile'
import { ImportAdjustmentDetail, ExportAdjustmentDetail, PushDFAdjustmentData, PackageDFAdjustmentData } from '@/api/warehouse'
import { exportBlob } from '@/utils/index'
export default {
  name: 'DFBillReconApplyOrder',
  components: {
    CommonList,
    UploadFile,
    Log

  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      importRow: {},
      logData: {},
      isCustom: true,
      loading: false,
      importLoading: false,
      importOtherForm: {},
      dialogOtherVisible: false,
      packageLoading: false,
      rules: {
        file_path: [
          { required: true, message: '请上传文件', trigger: 'change' }
        ]

      }
    }
  },
  methods: {
    exportBlob,
    selectInit(row) {
      if (row.nc_push_status === '已推送' && row.nc_pack_status === '已打包') {
        return false
      } else {
        return true
      }
    },
    // 导入明细
    changeOtherFile(i) {
      this.$set(this.importOtherForm, 'file_path', i)
    },
    openImortDialog({ scopeRow: row }) {
      this.importRow = row
      this.dialogOtherVisible = true
    },
    handleInportDetail() {
      this.$refs['importOtherForm'].validate(valid => {
        if (valid) {
          this.importLoading = true
          const params = {
            id: this.importRow.id,
            file_path: this.importOtherForm.file_path
          }
          ImportAdjustmentDetail(params).then(res => {
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
              this.dialogOtherVisible = false
              this.$refs['commonList'].handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
            this.importLoading = false
          })
            .catch(res => {
              this.importLoading = false
            })
        }
      })
    },
    handleExportDetail({ scopeRow: row }) {
      this.loading = true
      const params = { id: row.id }
      ExportAdjustmentDetail(params).then(res => {
        this.loading = false
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
    },
    toDetail({ scopeRow: row }) {
      this.$router.push({
        path: '/recon/commonForm/warehouse/DFAdJustMentForm',
        query: {
          id: row.id,
          t: +new Date(),
          type: 3, // 1 新增 2 修改 3 查看 4 复制
          backPath: '/recon/commonList/DFAdJustList/DFAdJustMent'
        }
      })
    },

    /**
       * @description:推送
       * @param {type}
       * @return {type}
       */

    handlePush(multipleData) {
      const arr = multipleData.filter(item => item.nc_push_status === '已推送')
      if (arr.length > 0) {
        this.$message.error('只有待推送、部分推送的数据才能推送NC')
        return
      }
      const params = multipleData.map(item => item.id)
      this.loading = true
      PushDFAdjustmentData(params).then(response => {
        this.loading = false
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '推送成功'
          })
          this.$refs['commonList'].handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
       * @description:打包
       * @param {type}
       * @return {type}
       */

    handlePackage(multipleData) {
      const arr = multipleData.filter(item => item.nc_pack_status === '已打包')
      if (arr.length > 0) {
        this.$message.error('只有待打包的数据才能进行打包')
        return
      }
      const params = multipleData.map(item => item.id)
      this.packageLoading = true
      PackageDFAdjustmentData(params).then(response => {
        this.packageLoading = false
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '打包成功'
          })
          this.$refs['commonList'].handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 打开操作日志
    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.scopeRow.id,
          table: 'df_adjustment_tbl',
          serviceCode: 'doc'
        }
      }
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
