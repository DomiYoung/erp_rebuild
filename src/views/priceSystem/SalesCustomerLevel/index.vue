<!--
 * @Descripttion: 视频授权申请
 * @Author: sr
 * @Date: 2023-06-12 15:38:25
 * @LastEditors: sr
 * @LastEditTime: 2023-06-12 15:38:25
-->
<template>
  <div>
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="SalesCustomerLevel" @rightMenuOperation="rightMenuOperation">
      <template slot="listTopRightOprSlots">
        <el-button v-if="checkPermissionByMeta('createPower',$route.meta.page_functions)=='9'" class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleCreate">新建</el-button>
      </template>
      <template slot="contextMenuListSlots">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <!-- 新建/编辑弹框 -->
    <el-dialog
      :title="dialogStatus === 'create' ? '新建客户等级' : '编辑客户等级'"
      :visible.sync="dialogVisible"
      width="500px"
      :append-to-body="true"
      :close-on-click-modal="false"
      @close="handleDialogClose"
    >
      <el-form
        ref="ruleForm"
        :model="formData"
        :rules="rules"
        label-width="120px"
        class="form"
      >
        <el-form-item label="客户等级编码" prop="customer_level_no">
          <el-input
            v-model.trim="formData.customer_level_no"
            disabled
            placeholder="请输入"
            clearable
          />
        </el-form-item>
        <el-form-item label="客户分类" prop="customer_category_no">
          <el-select
            v-model="formData.customer_category_no"
            placeholder="请选择"
            clearable
            class="w100"
          >
            <el-option
              v-for="item in categoryList"
              :key="item.customer_category_no"
              :label="item.customer_category_name"
              :value="item.customer_category_no"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="客户等级名称" prop="customer_level_name">
          <el-input
            v-model.trim="formData.customer_level_name"
            placeholder="请输入"
            clearable
          />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select
            v-model="formData.status"
            placeholder="请选择"
            clearable
            class="w100"
          >
            <el-option
              v-for="item in baseInfo.status"
              :key="+item.value"
              :label="item.name"
              :value="+item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input v-model.trim="formData.sort" placeholder="请输入" clearable />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input
            v-model.trim="formData.remark"
            type="textarea"
            :rows="2"
            placeholder="请输入"
            maxlength="200"
            show-word-limit
          />
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitForm">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import FormApis from '@/api/commonPage/commonForm.js'
import commonMixin from '@/utils/mixins/commonMixin.js'
export default {
  name: 'SalesCustomerLevel',
  components: {
    CommonList
  },
  mixins: [commonMixin],
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'sales',
      dialogVisible: false,
      dialogStatus: 'create', // create or edit
      formData: {
        customer_level_no: '',
        customer_category_no: '',
        customer_level_name: '',
        sort: null,
        remark: '',
        status: 1
      },
      baseInfo: {},
      rules: {
        customer_category_no: [
          { required: true, message: '请选择销售渠道', trigger: ['blur', 'change'] }
        ],
        customer_level_name: [
          { required: true, message: '请输入客户等级名称', trigger: 'blur' }
        ],
        status: [
          { required: true, message: '请选择状态', trigger: 'change' }
        ]
      },
      categoryList: []
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    checkPermissionByMeta,
    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('status,discount_type') || {} // 使用混入方法并处理返回结果

      const PageInfo = {
        page_size: 200,
        page_no: 1
      }
      // 销售渠道下拉列表
      const params = {
        module: 'sales',
        docModel: 'SalesCustomerCategory',
        queryName: 'SalesCustomerCategoryList',
        Query: {
          status: 1
        },
        ...PageInfo
      }
      const res = await this.GetPageTurnList(params)
      if (res.data_list && res.data_list.length) {
        this.categoryList = res.data_list || []
      } else {
        this.$message({
          type: 'error',
          message: res.data.res_message
        })
      }
    },
    /**
    * @description: 右键
    * @param {type}
    * @return {type}
    */
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    // 打开新建弹框
    handleCreate() {
      this.dialogStatus = 'create'
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs.ruleForm.resetFields()
      })
    },
    // 打开编辑弹框
    handleEdit(row) {
      this.dialogStatus = 'edit'
      this.dialogVisible = true
      this.$nextTick(() => {
        this.formData = { ...row }
      })
    },
    // 关闭弹框
    handleDialogClose() {
      this.$refs.ruleForm.resetFields()
      this.formData = {
        customer_level_no: '',
        customer_category_no: '',
        customer_level_name: '',
        sort: 0,
        remark: '',
        status: '1'
      }
    },
    // 提交表单
    submitForm() {
      this.$refs.ruleForm.validate(valid => {
        if (valid) {
          this.handleSave()
        }
      })
    },

    // 保存
    handleSave() {
      this.$refs['ruleForm'].validate((valid) => {
        if (!valid) return
        this.saveLoading = true
        const params = {
          docModel: 'SalesCustomerLevel',
          formData: JSON.stringify({ ...this.formData })
        }
        const paramsObj = {
          module: 'sales',
          params: { ...params }
        }
        FormApis['SaveDocument'](paramsObj).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '保存成功'
            })
            this.$refs.commonList && this.$refs.commonList.getList() // 刷新列表
            this.dialogVisible = false
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: 5000
            })
          }
        }).finally(() => {
          this.saveLoading = false
        })
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.w100 {
  width: 100%;
}
</style>
