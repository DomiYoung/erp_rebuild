<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      custom-back-path="/celeb/commonList/kolPurchase/KolPickOrderModule"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formDropdownItemnSlots">
        <el-dropdown-item
          v-if="formdata.status === 20"
          icon="el-icon-delete"
          @click.native="handleCancel('void')"
        >作废</el-dropdown-item
        >
        <el-dropdown-item
          v-if="formdata.status === 20"
          icon="el-icon-circle-close"
          @click.native="handleCancel('close')"
        >关闭</el-dropdown-item
        >
        <el-dropdown-item
          v-if="[15, 20].includes(formdata.status)"
          icon="el-icon-tickets"
          @click.native="handleChange()"
        >查看变更</el-dropdown-item
        >
      </template>
      <template slot="formTopLeftBtnItemSlots">
        <el-button
          v-if="+flagType === 3 && formdata.status === 20 && isChange"
          size="mini"
          icon="el-icon-edit"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="toChange"
        >去变更</el-button
        >
        <el-button
          v-if="+flagType !== 3 && formdata.status === 20 && isChange"
          :loading="changeSubmitLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="onSubmitChangeApproval"
        >提交变更审批</el-button
        >
      </template>
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :rules="rules"
          :model="formdata"
          :disabled="flagType === 3"
          label-width="120px"
          class="form kol_container"
        >
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="申请单号" prop="pick_order">
                <el-input
                  v-model.trim="formdata.pick_order"
                  disabled
                  clearable
                  class="filter-item w100"
                  placeholder="待生成"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="单据状态" prop="status_name">
                <el-input
                  v-model.trim="formdata.status_name"
                  disabled
                  clearable
                  class="filter-item w100"
                  placeholder="草稿"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="申请人" prop="charge_user_name">
                <el-input
                  v-model.trim="formdata.charge_user_name"
                  disabled
                  class="filter-item w100"
                  clearable
                  placeholder="请输入"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="申请部门" prop="department_code">
                <el-select
                  v-model="formdata.department_code"
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 100%"
                  class="filter-item w100"
                >
                  <el-option
                    v-for="item in departmentList"
                    :key="+item.id"
                    :label="item.name"
                    :value="+item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item
                :class="{ 'highlight-label': highlightLabel('pick_name') }"
                label="申请名称"
                prop="pick_name"
                class="formLh"
              >
                <el-tooltip
                  :open-delay="500"
                  :disabled="!highlightLabel('pick_name')"
                  :content="tooltipContent('pick_name')"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <el-input
                    v-model.trim="formdata.pick_name"
                    clearable
                    placeholder="请输入"
                    class="filter-item w100"
                  />
                </el-tooltip>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item
                :class="{ 'highlight-label': highlightLabel('project_no') }"
                label="所属推广方案"
                prop="project_no"
              >
                <el-tooltip
                  :open-delay="500"
                  :disabled="!highlightLabel('project_no')"
                  :content="tooltipContent('project_no')"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <PromotionplanCom
                    :nc-id.sync="formdata.project_no"
                    :nc-name.sync="formdata.project_name"
                    @select="selectHandle"
                  />
                </el-tooltip>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item
                :class="{ 'highlight-label': highlightLabel('budget_amount') }"
                label="预算金额(元)"
                prop="budget_amount"
              >
                <el-tooltip
                  :open-delay="500"
                  :disabled="!highlightLabel('budget_amount')"
                  :content="tooltipContent('budget_amount')"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <el-input
                    v-model="formdata.budget_amount"
                    placeholder="请输入"
                    class="textRight filter-item w100"
                    clearable
                    @input="
                      (value) =>
                        (formdata.budget_amount = handleInput(value, 2))
                    "
                  />
                </el-tooltip>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item
                :class="{
                  'highlight-label': highlightLabel('plan_work_count'),
                }"
                label="目标合作数"
                prop="plan_work_count"
              >
                <el-tooltip
                  :open-delay="500"
                  :disabled="!highlightLabel('plan_work_count')"
                  :content="tooltipContent('plan_work_count')"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <el-input
                    v-model="formdata.plan_work_count"
                    placeholder="请输入"
                    class="filter-item w100"
                    clearable
                    @input="(value) =>(formdata.plan_work_count = handleInput(value, 0))"
                  />
                </el-tooltip>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item
                :class="{ 'highlight-label': highlightLabel('start_time') }"
                label="申请开始时间"
                prop="start_time"
              >
                <el-tooltip
                  :open-delay="500"
                  :disabled="!highlightLabel('start_time')"
                  :content="tooltipContent('start_time')"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <el-date-picker
                    v-model="formdata.start_time"
                    :picker-options="pickerOptionsStart"
                    value-format="yyyy-MM-dd"
                    style="width: 100%"
                    type="date"
                    class="filter-item"
                    placeholder="申请开始时间"
                  />
                </el-tooltip>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item
                :class="{ 'highlight-label': highlightLabel('end_time') }"
                label="申请结束时间"
                prop="end_time"
              >
                <el-tooltip
                  :open-delay="500"
                  :disabled="!highlightLabel('end_time')"
                  :content="tooltipContent('end_time')"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <el-date-picker
                    v-model="formdata.end_time"
                    :picker-options="pickerOptionsEnd"
                    value-format="yyyy-MM-dd"
                    style="width: 100%"
                    type="date"
                    class="filter-item"
                    placeholder="申请结束时间"
                  />
                </el-tooltip>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item
                :class="{ 'highlight-label': highlightLabel('remark') }"
                label="备注"
                prop="remark"
              >
                <el-tooltip
                  :open-delay="500"
                  :disabled="!highlightLabel('remark')"
                  :content="tooltipContent('remark')"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <el-input
                    v-model.trim="formdata.remark"
                    clearable
                    class="filter-item w100"
                    placeholder="请输入"
                  />
                </el-tooltip>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item
                :class="{
                  'highlight-label': highlightLabel('customer_company_id'),
                }"
                label="供应商"
                prop="customer_company_id"
              >
                <el-tooltip
                  :open-delay="500"
                  :disabled="!highlightLabel('customer_company_id')"
                  :content="tooltipContent('customer_company_id')"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <ChooseMain
                    :nc-id.sync="formdata.customer_company_id"
                    :is-need-filter="true"
                    :is-check-link="false"
                    :nc-name.sync="formdata.customer_company_name"
                  />
                </el-tooltip>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item
                :class="{
                  'highlight-label': highlightLabel('payment_company_name'),
                }"
                label="付款公司"
                prop="payment_company_name"
              >
                <el-tooltip
                  :open-delay="500"
                  :disabled="!highlightLabel('payment_company_name')"
                  :content="tooltipContent('payment_company_name')"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <el-input
                    v-model.trim="formdata.payment_company_name"
                    disabled
                    clearable
                    class="filter-item w100"
                    placeholder="关联方案自动带出"
                  />
                </el-tooltip>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item
                :class="{ 'highlight-label': highlightLabel('file_url') }"
                label="附件"
                prop="file_url"
              >
                <el-tooltip
                  :open-delay="500"
                  :disabled="!highlightLabel('file_url')"
                  :content="tooltipContent('file_url')"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <UploadFile
                    id="logo2"
                    :is-allow="flagType !== 3"
                    :version="2"
                    :files.sync="file_list"
                    :max-files="1"
                    :disabled="flagType == 3"
                    class="uploadClas"
                    @changeFileList="uploadFile"
                  />
                </el-tooltip>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
    </CommonPage>
    <!-- 弹框 -->
    <CloseModule ref="CloseModule" @submit="submitHandle" />
    <!-- 变更记录弹框 -->
    <el-dialog
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="查看变更记录"
      top="5vh"
      width="60%"
    >
      <div>
        <CommonTable
          ref="table"
          :height="500"
          :list="list"
          :total="total"
          :list-loading="listLoading"
          field-conf-method="Jinjia.CELEB.API.KolPurchase.GetPickOrderChangeList"
          @refresh="getList"
        >
          <template slot-scope="scope" slot="before_value">
            <span v-if="scope.row.field_name === '附件'">
              <a v-if="scope.row.before_value" :href="baseurl + scope.row.before_value" target="view_window">
                <svg-icon class-name="link" icon-class="link" />
                点击查看
              </a>
            </span>
            <span v-else>
              {{ scope.row.before_value }}
            </span>
          </template>
          <template slot-scope="scope" slot="after_value">
            <span v-if="scope.row.field_name === '附件'">
              <a v-if="scope.row.after_value" :href="baseurl + scope.row.after_value" target="view_window">
                <svg-icon class-name="link" icon-class="link" />
                点击查看
              </a>
            </span>
            <span v-else>
              {{ scope.row.after_value }}
            </span>
          </template>
        </CommonTable>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import ChooseMain from '@/components/ChooseMain' // 客商
import Api from '@/api/platformRecharge/index'
import { handleInput } from '@/utils'
import UploadFile from '@/components/UploadFile'
import CloseModule from '@/views/kolPurchase/components/CloseModule'
import {
  EditPickOrder,
  GetPickOrderChangeList,
  GetPickOrderChanges
} from '@/api/kolPurchase/KolPickOrder'
import PromotionplanCom from '@/views/kolPurchase/components/PromotionplanCom' // 客商
export default {
  name: 'Detail',
  components: {
    CommonPage,
    CommonTable,
    ChooseMain,
    UploadFile,
    CloseModule,
    PromotionplanCom
  },
  directives: {
    waves
  },
  data() {
    return {
      formdata: {},
      file_list: [],
      departmentList: [],
      type: '',
      baseurl: process.env.BASE_CDN_API,
      dialogVisible: false,
      rules: {
        charge_user_name: [
          {
            required: true,
            message: '请输入申请人',
            trigger: ['blur', 'change']
          }
        ],
        department_code: [
          {
            required: true,
            message: '请选择申请部门',
            trigger: ['blur', 'change']
          }
        ],
        pick_name: [
          {
            required: true,
            message: '请输入申请名称',
            trigger: ['blur', 'change']
          }
        ],
        project_no: [
          {
            required: true,
            message: '请选择所属推广方案',
            trigger: ['change']
          }
        ],
        budget_amount: [
          {
            required: true,
            message: '请输入预算金额',
            trigger: ['blur', 'change']
          }
        ],
        plan_work_count: [
          {
            required: true,
            message: '请输入目标合作数',
            trigger: ['blur', 'change']
          }
        ],
        start_time: [
          {
            required: true,
            message: '请选择申请开始时间',
            trigger: ['blur', 'change']
          }
        ],
        end_time: [
          {
            required: true,
            message: '请选择申请结束时间',
            trigger: ['blur', 'change']
          }
        ],
        customer_company_id: [
          {
            required: true,
            message: '请选择供应商',
            trigger: ['blur', 'change']
          }
        ]
      },
      docModel: 'KolPickOrderModule',
      flagType: +this.$route.query.type,
      pickerOptionsStart: {
        disabledDate: (time) => {
          const endDateVal = this.formdata.end_time
          if (endDateVal) {
            return time.getTime() > new Date(endDateVal).getTime()
          }
        }
      },
      pickerOptionsEnd: {
        disabledDate: (time) => {
          const today = new Date(new Date().setHours(0, 0, 0, 0)) // 今天，时间清零
          let beginDateVal = this.formdata.start_time
          if (beginDateVal) {
            beginDateVal = new Date(beginDateVal)
            // 禁用所有早于开始日期或今天之前的日期，但允许选择与开始日期相同的日期
            return (
              time.getTime() <
              Math.max(beginDateVal.setHours(0, 0, 0, 0), today.getTime())
            )
          } else {
            // 如果没有开始日期，只禁用今天之前的日期
            return time.getTime() < today.getTime()
          }
        }
      },
      listLoading: false,
      total: 0,
      list: [],
      redList: [],
      changeList: [],
      changeSubmitLoading: false,
      isChange: false
    }
  },
  computed: {
    // 预算金额是否无效
    isBudgetAmountInvalid() {
      return true
    },

    // 轻提示内容
    tooltipContent() {
      return function(key) {
        if (this.redList.includes(key)) {
          const obj = this.changeList.find((v) => v.prop_key === key)
          return `变更前: ${obj.before_value_text}`
        }
      }
    },

    // label颜色控制
    highlightLabel() {
      return function(key) {
        return this.redList.includes(key)
      }
    }
  },
  created() {
    this.getInfo()
    // 详情页面初始化
    if (this.$store.getters.userinfo) {
      this.formdata.charge_user_name = this.$store.getters.userinfo.login_id
      this.formdata.charge_user_id = this.$store.getters.userinfo.user_id
    }
  },
  methods: {
    handleInput,
    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    getInfo() {
      // 申请部门
      Api.GetCurrentUserDeptList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.departmentList = response.data.res_content
          if (this.departmentList.length === 1) {
            this.$set(
              this.formdata,
              'department_code',
              this.departmentList[0].id
            )
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 提交变更审批
    onSubmitChangeApproval() {
      this.changeSubmitLoading = true
      const formInstance = this.$refs['commonPage']
      formInstance.onSaveAndSubmitCheck({})
      setTimeout(() => {
        this.changeSubmitLoading = false
      }, 3000)
    },

    /**
     * @description: 启禁用
     * @param {type}
     * @return {type}
     */
    handleCancel(val) {
      this.type = val
      const name = val === 'void' ? '作废' : '关闭'
      this.$refs.CloseModule.openHandle(name)
    },

    /**
     * @description: 保存
     * @param {type}
     * @return {type}
     */
    submitHandle(data) {
      const params = {
        remark: data,
        id: this.$route.query.id,
        action_type: this.type
      }
      EditPickOrder(params)
        .then((response) => {
          if (response.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            const formInstance = this.$refs['commonPage']
            formInstance.getDetail(this.formdata.id)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
        .finally(() => {
          this.$refs.CloseModule.closeHandle()
        })
    },

    // 上传附件
    uploadFile(val) {
      this.$set(this, 'file_list', val)
    },

    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (!data || this.flagType <= 1) return
      
      this.$set(this, 'formdata', { ...data.formValue })

      this.handleFileList()
      this.handleUserChange()
      this.getChangeList()

      this.formdata.department_code = Number(this.formdata.department_code)

      if ([2, 3].includes(this.flagType)) {
        this.ensureDepartmentInList()
      }

      if (this.flagType === 4) {
        this.handleCopyRequest()
      }
    },

    // 处理图片
    handleFileList() {
      if (this.formdata.file_url) {
        this.file_list = [{ file_url: this.formdata.file_url, file_name: this.formdata.file_name }]
      }
    },

    // 用户是否可以编辑
    handleUserChange() {
      const userinfo = this.$store.getters.userinfo
      if (userinfo) {
        this.isChange = userinfo.user_id === this.formdata.charge_user_id
      }
    },

    // 确保部门在列表中
    ensureDepartmentInList() {
      const departmentExists = this.departmentList.some(
        (v) => v.id === this.formdata.department_code
      )

      if (!departmentExists) {
        this.departmentList.push({
          id: this.formdata.department_code,
          name: this.formdata.department_name
        })
      }
    },

    //  复制请求
    handleCopyRequest() {
      const userinfo = this.$store.getters.userinfo

      if (userinfo) {
        this.formdata.charge_user_name = userinfo.login_id
        this.formdata.charge_user_id = userinfo.user_id
      }

      if (this.departmentList.length === 1) {
        this.$set(this.formdata, 'department_code', this.departmentList[0].id)
      }
    },

    // 获取biang内容
    getChangeList() {
      const params = {
        pickOrderId: this.$route.query.id
      }
      GetPickOrderChanges(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.changeList = res.data.res_content
          this.redList = this.changeList.map((v) => v.prop_key)
        }
      })
    },

    /**
     * @description: 推广方案弹框选中数据
     * @param {type}
     * @return {type}
     */
    selectHandle(row) {
      const {
        project_no,
        project_name,
        company_archive_name,
        biz_customer_id
      } = row
      this.$set(this.formdata, 'project_no', project_no)
      this.$set(this.formdata, 'project_name', project_name)
      this.$set(this.formdata, 'payment_company_name', company_archive_name)
      this.$set(this.formdata, 'payment_company_id', biz_customer_id)
    },

    /**
     * @description: 表格验证
     * @param {*}
     * @return {*}
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate((valid) => {
          if (valid) {
            // 处理图片
            this.formdata.file_url = this.file_list.length === 1 ? this.file_list[0].file_url : ''
            this.formdata.file_name = this.file_list.length === 1 ? this.file_list[0].file_name : ''
            const testFormDataCp = { ...this.formdata }
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject(new Error('表单校验不通过'))
          }
        })
      })
    },

    /**
     * @description: 详情页面初始化
     * @param {*}
     * @return {*}
     */
    handleInitCb(data) {
      if (this.flagType === 1) {
        this.$set(this.formdata, 'status', 0)
        data.formValue = this.formdata
      }
    },

    // 变更更
    toChange() {
      const {
        path,
        query: { id, backPath }
      } = this.$route
      this.$router.push({
        path,
        query: {
          id,
          type: '5',
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath
        }
      })
    },

    // 变更记录
    handleChange() {
      this.dialogVisible = true
      this.getList()
    },

    // 查看记录弹框
    getList() {
      this.listLoading = true
      const params = {
        pickOrderId: this.$route.query.id
      }
      GetPickOrderChangeList(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content
        }
      }).finally(() => {
        this.listLoading = false
      })
    }
  }
}
</script>
<style lang='scss' scoped>
.brder_title {
  border-top: 1px solid rgba(170, 170, 170, 1);
  margin: 5px 0 15px 0;
}
.highlight-label {
  /deep/.el-form-item__label {
    color: red;
  }
}

  /deep/.el-form-item--mini .el-form-item__content {
    line-height: 18px;
  }
</style>
