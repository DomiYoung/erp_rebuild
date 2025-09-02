<template>
  <div class="">
    <CommonList ref="commonList" module-prop="recon" doc-model-prop="DFBillReconApplyOrder">
      <template slot="listTopRightOprSlots">
        <el-button v-waves class="filter-item " type="primary" @click="handleInport()">导 入</el-button>
        <el-button v-waves class="filter-item " type="primary" @click="openDialog()">反向对账</el-button>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item v-if="slotProps.scopeRow.recon_status === 0" size="mini" icon="el-icon-check" loading @click.native="handleSubmit(slotProps)">
          <span>提交</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-upload2" @click.native="handleInportother(slotProps)">
          <span>导入其他费用</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="slotProps.scopeRow.recon_status === 0" size="mini" icon="el-icon-delete" @click.native="handleDelete(slotProps)">
          <span>删除</span>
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

    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" title="账单导入" width="500px">
      <el-form ref="importForm" :model="importForm" :rules="rules" label-position="right" label-width="120px">
        <el-form-item label="结算账户" prop="account_no">
          <el-select v-trim v-model="importForm.account_no" filterable placeholder="请选择结算账户" style="width: 200px;">
            <el-option v-for="item in account_list" :key="item.account_no" :label="item.account_name" :value="item.account_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="选择模板" prop="template_id">

          <el-select
            v-trim
            v-model="importForm.template_id"
            class="filter-item"
            filterable
            clearable
            placeholder="请选择文件"
          >
            <el-option
              v-for="item in configList"
              :key="item.id"
              :label="item.file_name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="结算周期" prop="settlement_time">
          <el-date-picker
            v-trim
            v-model="importForm.settlement_time"
            type="month"
            placeholder="请选择结算周期"
            value-format="yyyy-MM"
            class="filter-item"
            style="width: 200px;"/>
        </el-form-item>
        <el-form-item label="上传原始账单" prop="url">
          <UploadFile id="logo" :files="importForm.url" :accepted-files="'.xlsx,.xls'" :max-files="1" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="submitFile()">导入</el-button>
      </div>
    </el-dialog>

    <!-- 导入其他费用 -->
    <el-dialog :visible.sync="dialogOtherVisible" :append-to-body="true" :close-on-click-modal="false" title="导入其他费用" width="500px">
      <el-form ref="importOtherForm" :model="importOtherForm" :rules="rules" label-position="right" label-width="120px">
        <el-form-item label="选择模板" prop="template_id">
          <el-select
            v-trim
            v-model="importOtherForm.template_id"
            class="filter-item"
            filterable
            clearable
            placeholder="请选择文件"
          >
            <el-option
              v-for="item in configList"
              :key="item.id"
              :label="item.file_name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="上传原始账单" prop="url">
          <UploadFile id="logo" :files="importOtherForm.url" :accepted-files="'.xlsx,.xls'" :max-files="1" @changeFile="changeOtherFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogOtherVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="submitOtherFile()">导入</el-button>
      </div>
    </el-dialog>

    <!-- 反向对账 -->
    <el-dialog :title="title" :visible.sync="visible" :close-on-click-modal="false" width="500px" append-to-body>
      <div class="month">
        当前月份: {{ curMonth }}
      </div>
      <el-form ref="reverseForm" :model="reverseForm" :rules="reverseRules" label-position="left" label-width="120px">
        <el-form-item label="结算账户" prop="account_no">
          <el-select v-model="reverseForm.account_no" filterable placeholder="请选择结算账户" style="width: 200px;">
            <el-option v-for="item in account_list" :key="item.account_no" :label="item.account_name" :value="item.account_no"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button :loading="saveReverseLoading" type="primary" @click="handleConfirm">保存</el-button>
        <el-button @click="visible=false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import lowCodeApis from '@/api/commonPage/commonForm'
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import Log from '@/components/Log'
import { GetGeneralUploadConfigList } from '@/api/toolBox/generalFileTemConf'
import UploadFile from '@/components/UploadFile'
import { GetAccountList } from '@/api/account'
import { SaveDocument, UploadOtherExpense } from '@/api/warehouse'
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
      title: '反向对账',
      docModel: 'DFBillReconApplyOrder',
      module: 'recon',
      visible: false,
      curMonth: new Date().getFullYear() + '-' + ((new Date().getMonth() + 1) < 10 ? ('0' + (new Date().getMonth() + 1)) : (new Date().getMonth() + 1)),
      dialogUploadVisible: false,
      importForm: {
        account_no: '',
        template_id: '',
        settlement_time: '',
        url: ''
      },
      reverseForm: {
        account_no: '',
        recon_category: 3
      },
      warehouseList: [],
      logisticList: [],
      loading: false,
      account_list: [],
      configList: [],
      logData: {},
      isCustom: true,
      dialogOtherVisible: false,
      saveReverseLoading: false,
      importOtherForm: {
        url: '',
        template_id: '',
        id: null
      },
      rules: {
        account_no: [{ required: true, message: '请选择结算账户', trigger: 'change' }],
        template_id: [{ required: true, message: '请选择模板', trigger: 'change' }],
        settlement_time: [{ required: true, message: '请选择结算周期', trigger: 'change' }],
        url: [
          { required: true, message: '请上传文件', trigger: 'change' }
        ]

      },
      reverseRules: {
        account_no: [{ required: true, message: '请选择结算账户', trigger: 'change' }]

      }
    }
  },

  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    // this.getInfo()
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    openDialog() {
      this.GetAccountList()
      this.$set(this.reverseForm, 'account_no', '')
      this.visible = true
    },
    // 保存

    handleConfirm(type) {
      this.$refs.reverseForm.validate((valid) => {
        if (valid) {
          const formData = {
            docModel: this.docModel,
            'formData': JSON.stringify({ ...this.reverseForm })
          }
          const params = {
            module: this.module,
            params: { ...formData }
          }
          this.saveReverseLoading = true
          lowCodeApis.SaveDocument(params).then(res => {
            this.saveReverseLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.visible = false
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
    getInfo(type) {
      const params = {
        page_size: 999,
        page_no: 1,
        temp_code: type

      }
      GetGeneralUploadConfigList(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.configList = res.data.res_content.data_list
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
          table: 'doc_recon_application_tbl',
          serviceCode: 'doc'
        }
      }
    },

    // 导入其他费用
    handleInportother(row) {
      this.getInfo('df_other_import')
      this.dialogOtherVisible = true
      this.$set(this.importOtherForm, 'id', row.scopeRow.id)
      this.$nextTick(() => {
        this.$refs['importOtherForm'].resetFields()
      })
    },
    // 导入
    handleInport() {
      this.getInfo('df_bill_import')
      this.GetAccountList()
      this.$set(this.importForm, 'account_no', '')
      this.$set(this.importForm, 'template_id', '')
      this.$set(this.importForm, 'settlement_time', '')
      this.$set(this.importForm, 'url', '')
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.$refs['importForm'].resetFields()
      })
    },

    changeFile(i) {
      this.$set(this.importForm, 'url', i)
    },
    // 导入其他费用
    changeOtherFile(i) {
      this.$set(this.importOtherForm, 'url', i)
    },
    GetAccountList() {
      const params = {
        page_size: 999,
        page_no: 1,
        status: 20,
        is_reconciliation: 1
      }
      GetAccountList(params).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.account_list = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 删除
    handleDelete(row) {
      this.$refs['commonList'].handleDelOpr(row.scopeRow)
    },

    submitFile() {
      this.$refs['importForm'].validate(valid => {
        if (valid) {
          this.loading = true
          const params = {
            docModel: 'DFBillReconApplyOrder',
            formData: JSON.stringify(this.importForm)
          }
          SaveDocument(params).then(res => {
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
        }
      })
    },
    // 导入其他费用
    submitOtherFile() {
      this.$refs['importOtherForm'].validate(valid => {
        if (valid) {
          this.loading = true
          const params = {
            docModel: 'DFBillReconApplyOrder',
            formData: JSON.stringify(this.importOtherForm)
          }
          UploadOtherExpense(params).then(res => {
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
            this.loading = false
          })
            .catch(res => {
              this.loading = false
            })
        }
      })
    },
    handleSubmit(row) {
      const rowBoject = row.scopeRow
      rowBoject.recon_status = 5
      const params = {
        docModel: 'DFBillReconApplyOrder',
        formData: JSON.stringify(rowBoject)
      }
      SaveDocument(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '提交成功'
          })
          this.$refs['commonList'].handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
        .catch(res => {
        })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
.month{
      background: #EBEEF5;;
    padding: 10px;
    margin-bottom: 20px
}

</style>
