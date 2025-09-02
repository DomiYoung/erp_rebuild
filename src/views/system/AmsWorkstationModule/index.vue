<template>
  <div>
    <CommonList
      ref="commonList"
      module-prop="erp"
      doc-model-prop="AmsWorkstationModule"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="listTopRightOprSlots">
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          icon="el-icon-plus"
          @click="handleAdd()"
        >新 增</el-button>
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          icon="el-icon-plus"
          @click="handleBinding()"
        >绑定区域</el-button>
        <el-button
          v-waves
          class="filter-item hasIcon-btn"
          type="default"
          round
          icon="el-icon-upload2"
          @click="handleUpload()"
        >导 入</el-button>
      </template>
      <template slot="contextMenuListSlots">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleAdd(activeTableRow)">
          <span>绑定</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleUnbind(activeTableRow)">
          <span>解绑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleLog(activeTableRow)">
          <span>操作日志</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <!-- 绑定的弹框 -->
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :title="type === '1' ? '新增' : '绑定'"
      top="5vh"
      width="20%"
      @closed="resetForm"
    >
      <el-form
        ref="ruleForm"
        :rules="rules"
        :model="formdata"
        label-position="right"
        label-width="80px"
      >
        <el-form-item label="人员姓名" prop="userId">
          <SelectUserCom ref="SelectUserCom" placeholder="请选择人员姓名" class="filter-item" @userSelect="userSelectHandle" />
        </el-form-item>
        <el-form-item label="工位名称" prop="workstationId">
          <el-select
            v-model="formdata.workstationId"
            placeholder="请选择工位名称"
            clearable
            filterable
            :disabled="type === '2'"
            style="width: 100%"
            class="filter-item"
          >
            <el-option
              v-for="item in amsWorkstationFreeList"
              :key="item.strValue"
              :label="item.strKey"
              :value="item.strValue"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="btnLoading" type="primary" @click="submitForm">确认</el-button>
      </div>
    </el-dialog>
    <!-- 导入模态框 -->
    <UploadTemplate ref="uploadTemplate" :template-code="templateCode" @submitFile="submitFile" />
    <!-- 操作日志 -->
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      title="操作日志"
      top="5vh"
      width="50%"
    >
      <CommonTable
        :list="logList"
        :total="logTotal"
        :field-conf="logFieldConf"
        :list-loading="listLoading"
        height="42vh"
      />
    </el-dialog>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import checkPermissionByMeta from '@/utils/permissionByMeta'
import { unbind, bind, amsWorkstationImport, EexcuteDataSource } from '@/api/system'
import SelectUserCom from '@/views/kolPurchase/DocumentTransfer/components/SelectUserCom'
import waves from '@/directive/waves'
import UploadTemplate from '@/components/UploadTemplate'
import commonMixin from '@/utils/mixins/commonMixin.js'
import CommonTable from '@/components/CommonTable'

export default {
  name: 'FreeGoodsConfigList',
  directives: { waves },
  components: {
    CommonList,
    UploadTemplate,
    SelectUserCom,
    CommonTable
  },
  mixins: [commonMixin],

  data() {
    return {
      modules: 'erp',
      dialogVisible: false,
      dialogTableVisible: false,
      formdata: {
        workstationId: null,
        userId: null
      },
      btnLoading: false,
      rules: {
        workstationId: [{ required: true, message: '请选择工位', trigger: 'change' }],
        userId: [{ required: true, message: '请选择人员', trigger: 'change' }]
      },
      amsWorkstationFreeList: [],
      activeTableRow: {},
      templateCode: 'AmsWorkstationTemplate',
      logList: [],
      logTotal: 0,
      logFieldConf: {},
      listLoading: false,
      type: '1' // 1：新增 2：绑定
    }
  },
  created() {

  },

  methods: {
    checkPermissionByMeta,

    /**
     * @description: 获取操作日志
     */
    async handleLog(data = {}) {
      if (!this.activeTableRow || !this.activeTableRow.id) return

      this.dialogTableVisible = true
      this.listLoading = true
      let pageObj = {
        page_no: 1,
        page_size: 50
      }

      if (data.tableListQuery) {
        // 合并表格组件返回的分页参数
        pageObj = Object.assign({}, pageObj, data.tableListQuery)
      }

      try {
        const params = {
          module: 'erp',
          docModel: 'AmsWorkstationModule',
          queryName: 'GetAmsWorkstationChangeList',
          Query: { id: this.activeTableRow.id },
          ...pageObj
        }

        const res = await this.GetPageTurnList(params)
        if (res) {
          const { data_list, field_conf, total_count } = res
          this.logList = data_list
          this.logFieldConf = field_conf
          this.logTotal = total_count
        }
      } catch (error) {
        console.error('获取日志失败:', error)
        this.$message.error('获取日志失败')
      } finally {
        this.listLoading = false
      }
    },

    /**
     * @description: 获取可用工位列表
     */
    async getWorkstationList() {
      try {
        const res = await EexcuteDataSource({
          data_source_code: 'GetAmsWorkstationFreeList'
        })

        if (+res.data.res_status_code === 0) {
          this.amsWorkstationFreeList = res.data.res_content || []
        } else {
          this.$message.error(res.data.res_message || '获取工位列表失败')
        }
      } catch (error) {
        console.error('获取工位列表失败:', error)
        this.$message.error('获取工位列表失败')
      }
    },

    /**
     * @description: 右键操作
     */
    rightMenuOperation(data) {
      this.activeTableRow = data.row || {}
    },

    /**
     * @description: 绑定: 打开弹框
     */
    handleAdd(item) {
      this.dialogVisible = true
      this.resetForm()
      // 重置用户选择组件
      this.$refs.SelectUserCom && this.$refs.SelectUserCom.initialize()

      // 加载工位列表
      this.getWorkstationList()

      // 设置操作类型
      if (item) {
        this.type = '2' // 绑定特定工位
        this.formdata.workstationId = item.id
        this.amsWorkstationFreeList = [{
          strKey: item.name,
          strValue: item.id
        }]
      } else {
        this.type = '1' // 新增
      }
    },

    /**
     * @description: 解绑: 二次确认弹框
     */
    handleUnbind(item) {
      if (!item || !item.id) {
        this.$message.warning('请选择需要解绑的工位')
        return
      }

      this.$confirm('是否确认解绑？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.doUnbind(item.id)
      }).catch(() => { })
    },

    /**
     * @description: 执行解绑操作
     */
    async doUnbind(workstationId) {
      try {
        const res = await unbind({ workstationId })
        if (res.data.res_status_code === '0') {
          this.$message.success('解绑成功')
          this.refresh()
        } else {
          this.$message.error(res.data.res_message || '解绑失败')
        }
      } catch (error) {
        console.error('解绑失败:', error)
        this.$message.error('解绑失败')
      }
    },

    /**
     * @description: 用户选择回调
     */
    userSelectHandle(item) {
      this.formdata.userId = item.id
    },

    /**
     * @description: 提交表单
     */
    submitForm() {
      this.$refs.ruleForm.validate(async valid => {
        if (!valid) return

        this.btnLoading = true
        try {
          const res = await bind(this.formdata)
          if (res.data.res_status_code === '0') {
            this.$message.success('绑定成功')
            this.dialogVisible = false
            this.refresh()
          } else {
            this.$message.error(res.data.res_message || '绑定失败')
          }
        } catch (error) {
          console.error('绑定失败:', error)
          this.$message.error('绑定失败')
        } finally {
          this.btnLoading = false
        }
      })
    },

    // 绑定
    handleBinding() {
      // 跳转到详情页面
      this.$router.push({
        path: '/erp/commonForm/system/AmsWorkstationModule',
        query: {
          type: 1,
          backPath: '/erp/commonList/system/AmsWorkstationModule',
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },

    /**
     * @description: 重置表单
     */
    resetForm() {
      this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
      this.formdata = { userId: null, workstationId: null }
    },

    /**
     * @description: 刷新列表
     */
    refresh() {
      this.$refs.commonList && this.$refs.commonList.handleFilter()
    },

    // 导入
    handleUpload() {
      this.$refs.uploadTemplate.handleOpen()
    },

    /**
     * @description: 导入确认按钮
     * @param {type}
     * @return {type}
     */
    submitFile(file_path) {
      amsWorkstationImport({
        file_path
      }).then(res => {
        const { res_content, res_message, res_status_code } = res.data
        if (res_status_code === '0') {
          this.$refs.uploadTemplate.handleClose()
          this.$message.success('导入成功')
          this.refresh()
        } else if (res_status_code === '99999') {
          this.$refs.uploadTemplate.submitErrorCb(res_content)
          return []
        } else {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
          this.$message.error(res_message)
          return []
        }
      })
    }
  }
}
</script>
