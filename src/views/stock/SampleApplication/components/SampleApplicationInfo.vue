<!-- 创建样品申请单-->
<template>
  <div class="fx-orderlist-wrapper">
    <el-form ref="ruleForm" :model="formdata" :rules="rules" :disabled="+orderFlag===3" label-width="120px">
      <el-alert v-if="showAlert" :title="showAlertMessage" type="error" class="position_0_0" @close="handleCloseAlert" />
      <el-row :class="showAlert ? 'mt_43' : ''">
        <el-col :span="6">
          <el-form-item label="申请单号" prop="apply_no">
            <el-input v-model="formdata.apply_no" disabled placeholder="申请单号" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="申请用途" prop="purpose_use_levels">
            <el-cascader
              v-model="formdata.purpose_use_levels"
              :options="useIdOptions"
              :props="defaultUseIdProps"
              class="w100"
              placeholder="申请用途"
              clearable
              @change="handleCascaderChange($event,true)"
            />
            <!-- Tooltip 提示信息 -->
            <el-tooltip
              :disabled="!formdata.use_remark"
              :content="formdata.use_remark"
              placement="top-start"
              effect="dark"
            >
              <i class="el-icon-warning-outline fz-ll orangeColor position_5_20"></i>
            </el-tooltip>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="需求部门" prop="department_levels">
            <el-cascader
              v-model="formdata.department_levels"
              :props="defaultDeptProps"
              class="w100"
              collapse-tags
              :options="deptOptions"
              placeholder="需求部门"
              clearable
              @change="handleDepartmentChange"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="成本中心" prop="cost_center_no">
            <el-select
              v-model="formdata.cost_center_no"
              class="w100"
              placeholder="请选择"
              filterable
              clearable
            >
              <el-option v-for="item in costCenterList" :key="item.cost_center_no" :label="item.cost_center_name" :value="item.cost_center_no" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="是否跨境" prop="is_cross_border">
            <el-select
              v-model="formdata.is_cross_border"
              class="w100"
              placeholder="是否跨境"
              filterable
              @change="handleIsCrossBorderChange"
            >
              <el-option v-for="item in baseInfo.common_bool" :key="item.value" :label="item.name" :value="+item.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="18">
          <el-form-item label="申请原因" prop="apply_reason">
            <el-input v-model="formdata.apply_reason" v-trim placeholder="请输入" clearable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="商品种类" prop="goods_category_num">
            <el-input v-model="formdata.goods_category_num" v-trim disabled placeholder="商品种类" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="商品数量" prop="goods_num">
            <el-input v-model="formdata.goods_num" v-trim disabled placeholder="商品数量" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col v-if="readAmountPower" :span="6">
          <el-form-item label="申请总额" prop="goods_amount">
            <el-input v-model="formdata.goods_amount" v-trim disabled placeholder="申请总额" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="发货地址数量" prop="receiver_address_num">
            <el-input v-model="formdata.receiver_address_num" v-trim disabled placeholder="发货地址数量" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item v-if="readAmountPower" label="单个地址成本" prop="single_address_amount">
            <el-input v-model="formdata.single_address_amount" v-trim disabled placeholder="单个地址成本" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="是否需归还样品" prop="is_return_sample">
            <el-select
              v-model="formdata.is_return_sample"
              clearable
              disabled
              class="w100"
              placeholder="是否需归还样品"
              filterable
            >
              <el-option v-for="item in baseInfo.common_bool" :key="item.value" :label="item.name" :value="+item.value" />
            </el-select>
            <!-- Tooltip 提示信息 -->
            <el-tooltip
              content="若是否需归还样品=是，则需在使用样品后归还"
              placement="top-start"
              effect="dark"
            >
              <i v-if="+orderFlag !== 3" class="el-icon-warning-outline fz-ll orangeColor position_5_20"></i>
            </el-tooltip>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="申请人员" prop="apply_user_name">
            <el-input v-model="formdata.apply_user_name" v-trim disabled placeholder="申请人员" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="单据状态" prop="status_name">
            <el-input v-model="formdata.status_name" v-trim disabled placeholder="单据状态" clearable filterable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-form-item label="附件" prop="file_list">
          <UploadFile
            id="logo"
            :files="formdata.file_list"
            :accepted-files="'.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx'"
            :max-files="5"
            :version="2"
            :is-allow="+orderFlag !== 3"
            :disabled="true"
            @changeFileList="changeFileList"
          />
        </el-form-item>
      </el-row>
      <el-row class="mg_bom_05">
        <el-col v-if="+orderFlag !== 3" :span="24">
          <el-button type="text" class="fz-l btnColor" @click="handleAddRow">添加</el-button>
          <el-button type="text" class="fz-l btnColor" @click="handleImport()">导入</el-button>
          <el-button
            type="text"
            class="fz-l btnColor"
            :disabled="multipleSelection.length < 1"
            @click="handleRemove"
          >批量删除 <span v-if="multipleSelection.length" class="fz-13 btnColor">( {{ multipleSelection.length }} )</span>
          </el-button>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label-width="0">
            <CommonTable
              ref="table"
              :height="tableHeight"
              :total="0"
              :list="formdata.detail_list"
              :field-conf="fieldConf"
              header-cell-class-name="headerstyle2"
              class="tableStyle3"
              cell-class-name="inputCell"
              :selection="+orderFlag!==3"
              @handleSelectionChangeAll="getSelectionData"
              @getSelectionData="getSelectionData"
            >

              <!-- 行备注 -->
              <template slot="remark" slot-scope="slotProps">
                <el-form-item
                  :prop="`detail_list.` + slotProps.index + '.remark'"
                  :rules="[
                    { max: 200, message: '备注长度不能超过 200 个字符', trigger: ['blur', 'change'] },
                    {
                      validator: (rule, value, callback) => {
                        if (!value) {
                          callback(); // 允许空值
                          return;
                        }
                        const emojiRegex = /[\uD800-\uDFFF]|[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F700}-\u{1F77F}]|[\u{1F900}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu
                        if (emojiRegex.test(value)) {
                          callback('备注不能包含表情符号')
                        } else {
                          callback();
                        }
                      },
                      trigger: ['blur', 'change']
                    }
                  ]"
                  :label-width="'0'"
                >
                  <el-input v-if="+orderFlag !== 3" v-model="slotProps.row.remark" v-trim placeholder="不超过200个字符" rows="1" clearable type="textarea" />
                  <span v-else>{{ slotProps.row.remark }}</span>
                </el-form-item>
              </template>

              <!-- 行附件 -->
              <template slot="file_list" slot-scope="slotProps">
                <el-form-item
                  :prop="`detail_list.` + slotProps.index + '.file_list'"
                  :show-message="false"
                  :label-width="'0'"
                >
                  <el-button type="text" class="fz-l btnColor" :disabled="false" @click="handleOpenRowFiles(slotProps.row)">
                    {{ +orderFlag=== 3?'查看附件':'上传附件' }}
                  </el-button>
                  <span class="fz-l btnColor">
                    {{ slotProps.row.file_list ? `(${slotProps.row.file_list.length})` : '' }}
                  </span>
                </el-form-item>
              </template>

              <!-- 下单预警 -->
              <template slot="warning_remark" slot-scope="slotProps">
                <div class="infoStyle">{{ slotProps.row.warning_remark }}</div>
              </template>

              <!-- 操作 -->
              <template slot="operation" slot-scope="slotProps">
                <el-button
                  v-if="+orderFlag !== 3"
                  type="text"
                  size="mini"
                  icon="el-icon-edit"
                  class="fz-l btnColor"
                  @click="handleEditRow(formdata,slotProps.row)"
                />
                <el-button
                  v-if="+orderFlag === 3"
                  type="text"
                  size="mini"
                  icon="el-icon-view"
                  class="fz-l btnColor"
                  :disabled="false"
                  @click="handleEditRow(formdata,slotProps.row)"
                />
              </template>
            </CommonTable>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <!-- 明细表行附件的弹框 -->
    <AttachmentDialog ref="AttachmentDialog" :obj-data="activeTableRow" :order-flag="orderFlag" @update-row="updateRow" />

    <!-- 导入收货地址信息 -->
    <UploadTemplate ref="importAddressList" :template-code="'GoodSampleChooseAddress'" @submitFile="submitFile" />

    <!-- 收货地址信息的弹框 -->
    <ShippingAddressDialog
      ref="ShippingAddressDialog"
      :read-amount-power="readAmountPower"
      :area-cascader-select-options="areaCascaderSelectOptions"
      :auxiliary-accounting-project="auxiliaryAccountingProject"
      :order-flag="orderFlag"
      :is-cross-border="formdata.is_cross_border"
      @updateShippingAddressData="updateShippingAddressData"
    />
  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import { deepClone, organizeRegions } from '@/utils/index'
import {
  GetPurposeUseList,
  CheckMobileAndAddress,
  Save,
  ImportAddressAndGoods
} from '@/api/ypOrder/sampleApplicationApi'
import baseConfigApis from '@/api/ypOrder/baseConfig'
import { GetPartmentDepartmentIds, GetRegionList } from '@/api/common'
import ApiForm from '@/api/commonPage/commonForm.js'
import UploadFile from '@/components/UploadFile'
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import resizableTableMixin from '@/utils/resizableTableMixin'
import AttachmentDialog from './AttachmentDialog'
import ShippingAddressDialog from './ShippingAddressDialog'
import UploadTemplate from '@/components/UploadTemplate'
import commonListApis from '@/api/commonPage/commonList.js'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { debounce } from 'lodash'

export default {
  name: 'SampleApplicationInfo',
  components: {
    UploadFile,
    CommonTable,
    AttachmentDialog,
    UploadTemplate,
    ShippingAddressDialog
  },
  directives: {
    waves
  },
  mixins: [commonMixin, resizableTableMixin],
  props: {
    objData: {
      type: Object,
      default: () => {}
    },
    orderFlag: {
      type: [Number, String],
      default: 1 // 区分新增修改查看 3 查看
    }
  },
  data() {
    return {
      showAlert: false,
      showAlertMessage: '',
      formdata: {
        detail_list: [],
        apply_user_name: this.$store.getters.userinfo.user_name, // 获取当前登录人
        status_name: '草稿',
        status: 0
      },
      useIdOptions: [],
      defaultUseIdProps: {
        expandTrigger: 'hover',
        value: 'value',
        label: 'name',
        children: 'children_list'
      },
      deptOptions: [],
      defaultDeptProps: {
        expandTrigger: 'hover',
        value: 'dept_id',
        label: 'dept_name',
        children: 'children_list',
        checkStrictly: true
      },
      baseInfo: {},
      detail_function_method: 'MapleGoodsSampleApplyAddEditDetailList',
      initFieldList: [],
      fieldConf: {},
      activeTableRow: {},
      multipleSelection: [], // 多选
      areaCascaderSelectOptions: [], // 省市区级联菜单数据源
      auxiliaryAccountingProject: [], // 辅助核算项目,用于判断明细表展示的列
      purposeCostCenter: [], // 存储用途配置的成本中心
      defaultCostCenter: '', // 需求部门默认带出的成本中心
      isEditMode: false, // 判断收货地址弹框是否编辑模式    false 新增模式  true 编辑模式
      masterDataCostCenterList: [], // 主数据成本中心的 状态为正常的数据源
      costCenterList: [], // 成本中心的下拉数据源
      rules: {
        cost_center_name: [{ required: true, message: '不能为空', trigger: 'change' }],
        purpose_use_levels: [{ required: true, message: '不能为空', trigger: 'change' }],
        department_levels: [{ required: true, message: '不能为空', trigger: 'change' }],
        is_cross_border: [{ required: true, message: '不能为空', trigger: 'change' }],
        cost_center_no: [{ required: true, message: '不能为空', trigger: 'change' }],
        apply_reason: [
          { max: 400, message: '申请原因长度不能超过 400 个字符', trigger: ['blur', 'change'] },
          { required: true, message: '不能为空', trigger: 'change' }
        ]
      },
      // 是否具有查看 【申请总额】 【单个地址成本】 【明细表的商品金额】 【商品明细中的申请金额】的权限
      readAmountPower: checkPermissionByMeta('readAmountPower', this.$route.meta.page_functions) === '9'
    }
  },
  computed: { },
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        if (newValue) {
          const { id } = newValue
          if (id) {
            const list = newValue
            this.formdata = deepClone(list)
            // 格式化数据源
            this.initData()
          }
        }
      },
      deep: true,
      immediate: true
    },

    // 深度监听 formdata.detail_list，监听其变化
    'formdata.detail_list': {
      handler: debounce(function() {
        this.updateSummary()
      }, 900),
      deep: true
    }

  },
  created() {
    this.getInfo()
    // 在新增获取目的用途级联数据源  编辑和详情页面会在 initData Promise 中获取
    this.orderFlag === 1 && this.loadPurposeUseList()
    this.orderFlag === 1 && this.GetCostCenterList()
  },
  mounted() {},
  methods: {
    // 权限判断函数
    checkPermissionByMeta,

    /**
     * @description: 格式化数据源
     * @return {*}
     */
    async initData() {
      // 回显需求部门的链路数据
      this.$set(this.formdata, 'department_levels', this.formdata.department_levels ? this.formdata.department_levels.split(',').map(Number) : [])

      // 处理收货地址的展示
      this.formdata.detail_list.forEach(async item => {
        // 回显省市区级联菜单选择
        if (item.receiver_area) {
          item.receiver_area = item.receiver_area.split(' ').join(' / ')
        }
      })

      this.defaultCostCenter = this.formdata.cost_center_no

      // 编辑和详情的时候 需要获取 申请用途的数据源  成本中心主数据的数据源  获取主数据成本中心的 状态为正常的数据源
      await Promise.all([this.processObjData(), this.loadPurposeUseList(), this.GetCostCenterList()])
      // 此时两个异步操作都完成，再调用 handleCascaderChange
      if (this.orderFlag !== 1 && Array.isArray(this.formdata.purpose_use_levels) && this.formdata.purpose_use_levels.length > 0) {
        // 非手动触发
        this.handleCascaderChange(this.formdata.purpose_use_levels, false)
      }

      // 复制的时候 需要把 头表的 申请单号清空，单据状态改为草稿   detail_list 中每一行的 下单预警 旺店通单号 原始单号 清空  detail_list 每一项中的 goods_list 中的 旺店通单号 清空
      if (+this.orderFlag === 4) {
        this.$set(this.formdata, 'id', 0)
        this.$set(this.formdata, 'apply_no', '')
        this.$set(this.formdata, 'status', 0)
        this.$set(this.formdata, 'status_name', '草稿')

        // 判断detail_list是否存在且为数组
        if (this.formdata && this.formdata.detail_list && Array.isArray(this.formdata.detail_list)) {
          this.formdata.detail_list.forEach(item => {
            if (item) {
              item.warning_remark = ''
              item.wdt_trade_no = ''
              item.trade_no = ''

              // 判断goods_list是否存在且为数组
              if (item.goods_list && Array.isArray(item.goods_list)) {
                item.goods_list.forEach(goods => {
                  if (goods) {
                    goods.wdt_trade_no = ''
                  }
                })
              }
            }
          })
        }
      }

      // 告诉表格重新计算布局
      this.$nextTick(() => {
        this.resizeTable()
      })
    },

    /**
     * @description: 回显申请用途的链路数据
     * @return {*}
     */
    async processObjData() {
      await new Promise((resolve) => {
        this.$set(this.formdata, 'purpose_use_levels', this.formdata.purpose_use_levels ? this.formdata.purpose_use_levels.split(',').map(Number) : [])
        resolve()
      })
    },

    /**
     * @description: 关闭顶部提示
     * @return {*}
     */
    handleCloseAlert() {
      this.showAlert = false
      // 重新计算表格高度
      this.resizeTable()
    },

    /**
     * @description: 获取初始化信息
     * @param {type}
     * @return {type}
     */
    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('common_bool') || {} // 使用混入方法并处理返回结果
      // 获取初始化表头
      this.$set(this, 'initFieldList', await this.getUserFieldList(this.detail_function_method))
      // 格式化表头list
      this.formatFieldList()

      // 查询部门级联数据源
      await baseConfigApis.GetDeptList({ is_query: 0 }).then(response => {
        if (response.data.res_status_code === '0') {
          this.deptOptions = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      //  在父组件调用接口，父组件和子组件都需要用到 areaCascaderSelectOptions 数据源
      await GetRegionList({ parent_id: -1 }).then(response => {
        if (response.data.res_status_code === '0') {
          this.areaCascaderSelectOptions = organizeRegions(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 在新增页面获取当前的部门id以及上级部门id
      if (+this.orderFlag === 1) {
        this.GetPartmentDepartmentIds()
      }
    },

    /**
     * @description: 获取主数据成本中心的 状态为正常的数据源
     * @param {*} query
     * @return {*}
     */

    async GetCostCenterList() {
      try {
        const PageInfo = {
          page_size: 999,
          page_no: 1
        }
        const params = {
          DocModel: 'MainDataCostCenter',
          queryName: 'GetCostCenterList',
          Query: {
            status: '40'
          },
          ...PageInfo
        }
        const paramsObj = {
          module: 'erp',
          params: { ...params }
        }

        const res = await commonListApis.GetDocumentPageList(paramsObj)

        if (res.data.res_status_code === '0') {
          this.masterDataCostCenterList = res.data.res_content.data_list
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    },

    /**
     * @description: 查询目的用途级联数据源
     * @return {*}
     */
    async loadPurposeUseList() {
      const response = await GetPurposeUseList()
      if (response.data.res_status_code === '0') {
        const useIdOptions = response.data.res_content
        // 给 status 为 0 的项添加 disabled 属性
        this.useIdOptions = this.addDisabledToStatus(useIdOptions)
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message
        })
      }
    },

    /**
     * @description: 增加 disabled 属性到 status 为 0 的项 判断
     * @param {*} data
     * @return {*}
     */
    addDisabledToStatus(data) {
      data.forEach(item => {
        // 如果当前项的 status 为 0，添加 disabled: true
        if (+item.status === 0) {
          item.disabled = true
        }

        // 如果有子项，递归处理子项
        if (item.children_list && item.children_list.length > 0) {
          item.children_list.forEach(child => {
            if (+child.status === 0) {
              child.disabled = true
            }
          })
        }
      })
      return data
    },

    /**
     * @description: 获取当前人的部门id以及上级部门id【新增页面】
     * @return {*}
     */
    async GetPartmentDepartmentIds() {
      // 获取当前人的部门id以及上级部门id
      await GetPartmentDepartmentIds().then(response => {
        if (response.data.res_status_code === '0') {
          // 只有一个部门的时候，自动带出，多个部门的时候，不带出
          this.formdata.department_levels = response.data.res_content.length === 1
            ? response.data.res_content[0].ids
            : []
          // 只有一个部门的时候，自动带出成本中心
          response.data.res_content.length === 1 && this.handleDepartmentChange()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 格式化表头list
     * @param {*} field_list - 初始化表头list
     * @return {*}
     */
    formatFieldList() {
      let field_lists = [...this.initFieldList]

      // 在编辑页面不展示 原始单号 旺店通单号
      if (+this.orderFlag !== 3) {
        field_lists = field_lists.filter(item => item.field_code !== 'wdt_trade_no' && item.field_code !== 'trade_no')
      }

      // 当没有 readAmountPower 权限的时候，不展示 商品金额 这一列
      if (!this.readAmountPower) {
        field_lists = field_lists.filter(item => item.field_code !== 'goods_amount')
      }

      // 当 是否跨境=是 显示  身份证姓名  身份证号码 发货仓库
      if (this.formdata.is_cross_border === 0) {
        field_lists = field_lists.filter(item => item.field_code !== 'idcard_name' && item.field_code !== 'idcard' && item.field_code !== 'warehouse_name')
      }

      // 辅助核算项目 店铺 1 really_shop_name   红人 2 celebrity_name  分销客户 3 fx_seller_name
      // 定义一个 map，用于映射 auxiliaryAccountingProject 与 field_code 的关系  基础配置中辅助核算项目配置了什么，这里显示哪列
      const fieldMap = {
        '1': 'really_shop_name',
        '2': 'celebrity_name',
        '3': 'fx_seller_name'
      }

      // 遍历 map，根据 auxiliaryAccountingProject 过滤掉不需要的字段
      Object.keys(fieldMap).forEach(key => {
        if (!this.auxiliaryAccountingProject.includes(key)) {
          field_lists = field_lists.filter(item => item.field_code !== fieldMap[key])
        }
      })

      this.$set(this.fieldConf, 'field_list', field_lists)
      // 告诉表格重新计算布局
      this.$nextTick(() => {
        this.$refs.table.doLayout()
      })
    },

    /**
     * @description: 取出用途说明
     * @param {*} value
     * @param {boolean} isHandleTigger - 是否手动触发
     * @return {*}
     */
    handleCascaderChange(value, isHandleTigger = false) {
      // 获取选择的值
      const selectedOption = this.getSelectedOption(value)

      // 设置 tooltip 的内容为该选项的 remark
      this.$set(this.formdata, 'use_remark', selectedOption ? selectedOption.remark : '')
      // 带出是否归还样品的信息
      this.$set(this.formdata, 'is_return_sample', selectedOption ? selectedOption.is_return_sample : null)

      // 获取用途中的辅助核算项目
      this.$set(
        this, 'auxiliaryAccountingProject',
        (selectedOption && selectedOption.auxiliary_accounting_project) ? selectedOption.auxiliary_accounting_project.split(',') : [])

      // 获取用途中配置好的 成本中心
      const costCenter = selectedOption && selectedOption.cost_center_nos ? selectedOption.cost_center_nos.split(',') : []
      // 用途配置了成本中心就用用途的，没有配置就用主数据的

      this.costCenterList = costCenter.length > 0
        ? costCenter.map(item => {
          return this.masterDataCostCenterList.find(cost => cost.cost_center_no === item)
        })
        : this.masterDataCostCenterList

      // 手动触发的时候，才去获取用途配置的成本中心
      if (isHandleTigger) {
        // 需求部门默认带出的成本中心在用途中配置的成本中心中，就带出
        this.isExitCostCenter()
      }

      // 格式化表头list
      this.formatFieldList()
    },

    /**
     * @description: 判断需求部门带出的成本中心是否在成本中心下拉数据源里
     * @return {*}
     */
    isExitCostCenter() {
      const isExit = this.costCenterList.some(item => item.cost_center_no === this.defaultCostCenter)
      if (isExit) {
        this.$set(this.formdata, 'cost_center_no', this.defaultCostCenter)
      } else {
        this.$set(this.formdata, 'cost_center_no', '')
      }
    },

    /**
     * @description: 取出用途说明
     * @param {*} value
     * @return {*}
     */
    getSelectedOption(value) {
    // 查找对应的选项数据
      for (const option of this.useIdOptions) {
        const selectedOption = option.children_list.find(item => item.value === value[1])
        if (selectedOption) {
          return selectedOption
        }
      }
      return null
    },

    /**
     * @description: 选择需求部门，自动带出成本中心
     * @return {*}
     */
    async handleDepartmentChange() {
      const deptId = this.formdata.department_levels.length > 0 && this.formdata.department_levels[this.formdata.department_levels.length - 1]

      // 查出部门成本中心
      deptId && await this.GetDeptCostCenter(deptId)

      // 如果没有选择部门，清空成本中心
      if (!deptId) {
        this.$set(this.formdata, 'cost_center_name', '')
        this.$set(this.formdata, 'cost_center_no', '')
      }
    },

    /**
     * @description: 查询部门成本中心
     * @param {*} params
     * @return {*}
     */

    async GetDeptCostCenter(id) {
      try {
        const params = {
          DocModel: 'MainDataDepartment',
          queryName: 'GetDepartmentList',
          id
        }
        const response = await ApiForm.GetDocumentById({
          module: 'erp',
          params
        })
        if (response.data.res_status_code === '0') {
          const deptCostCenter = deepClone(response.data.res_content.info) || {}
          this.$set(this.formdata, 'cost_center_name', deptCostCenter ? deptCostCenter.cost_center_name : '')
          this.$set(this, 'defaultCostCenter', deptCostCenter ? deptCostCenter.cost_center_no : '')

          // 当触发选择需求部门的时候，判断需求部门带出的成本中心是否在成本中心下拉数据源里
          this.costCenterList.length > 0 && this.isExitCostCenter()
        } else {
          this.$message.error(response.data.res_message)
        }
      } catch (error) {
        this.$message.error('An error occurred while fetching the list.')
      }
    },

    /**
     * @description:上传附件
     * @param {*} i
     * @return {*}
     */
    changeFileList(fileList) {
      this.formdata.file_list = fileList
    },

    /**
     * @description: 切换是否跨境的时候，清空明细列表
     * @return {*}
     */
    handleIsCrossBorderChange() {
      this.$set(this.formdata, 'detail_list', [])
      // 当 是否跨境=是 显示  身份证姓名  身份证号码 发货仓库
      this.formatFieldList()
    },

    /**
     * @description: 勾选事件
     * @param {*} val - 勾选的明细列表数据
     * @return {*}
     */
    getSelectionData(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 对选中的明细列表进行删除
     * @param {type}
     * @return {type}
     */
    handleRemove() {
      const list = [...this.formdata.detail_list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.multipleSelection.forEach((el) => {
            list.forEach((item, index) => {
              if (el.line_no === item.line_no) {
                list.splice(index, 1)
              }
            })
          })
          this.mixinListLineNoSort('formdata', list, 'line_no')
        })
    },

    /**
     * @description: 打开行附件的弹框
     * @param {*} row
     * @return {*}
     */
    handleOpenRowFiles(row) {
      this.activeTableRow = deepClone(row)
      this.$refs.AttachmentDialog.handleOpenDialog()
    },

    /**
     * @description: 根据 line_no 更新附件信息
     * @param {*} updatedRowData
     * @return {*}
     */
    updateRow(updatedRowData) {
      // 使用传递回来的索引来更新数据
      const line_no = this.formdata.detail_list.findIndex(item => item.line_no === updatedRowData.line_no)
      if (line_no !== -1) {
        // 如果找到，更新该行数据
        this.$set(this.formdata.detail_list, line_no, updatedRowData)
      }
    },

    /**
     * @description: 添加一行收货地址信息以及商品信息
     * @param {*} formdata
     * @param {*} row
     * @param {*} index
     * @return {*}
     */
    handleAddRow() {
      // 保存当前行数据,用于更新明细表商品信息
      // this.activeTableRow = deepClone(row)
      const { is_cross_border, purpose_use_levels } = this.formdata
      // 校验申请用途是否选择
      if (!purpose_use_levels || purpose_use_levels.length === 0) {
        this.$message.warning('请选择申请用途')
        return
      }
      if (is_cross_border === undefined || is_cross_border === '' || is_cross_border === null) {
        return this.$message.warning('请先选择是否跨境')
      }

      // 新增模式
      this.isEditMode = false

      this.$refs.ShippingAddressDialog.handleOpenDialog(this.formdata, {}, this.isEditMode)
    },

    /**
     * @description: 打开编辑的弹框
     * @param {*} formdata  需要传给查询商品是否跨境的参数
     * @param {*} row
     * @param {*} index
     * @return {*}
     */
    handleEditRow(formdata, row) {
      // 保存当前行数据,用于更新明细表商品信息
      this.activeTableRow = deepClone(row)

      // 编辑模式
      this.isEditMode = true

      this.$refs.ShippingAddressDialog.handleOpenDialog(formdata, row, this.isEditMode)
    },

    /**
     * @description: 新增的时候更新数据
     * @param {*} data
     * @return {*}
     */
    updateShippingAddressData(data) {
      if (this.isEditMode) {
        // 编辑模式
        this.updateEditRow(data)
      } else {
        // 新增模式
        this.updateAddRow(data)
      }

      // 计算明细列表的商品数量、商品种类数量和商品总金额
      this.updateDetailListTotalNumData()
    },

    /**
     * @description: 新增模式
     * @param {*} data
     * @return {*}
     */
    updateAddRow(data) {
      // 新增模式
      const initRow = {
        id: 0,
        warehouse_name: '商丘保税仓（C店）', // 当「是否跨境=是」时，显示并必填，自动带出默认仓库：商丘保税仓（C店）
        warehouse_no: '117',
        ...data
      }
      this.formdata.detail_list.push(initRow)

      //  处理行号排序问题
      this.mixinListLineNoSort('formdata', this.formdata.detail_list, 'line_no')
    },

    /**
     * @description: 更新明细表中的行数据
     * @param {*} data
     * @return {*}
     */
    updateEditRow(data) {
      const line_no = this.formdata.detail_list.findIndex(item => item.line_no === this.activeTableRow.line_no)
      if (line_no !== -1) {
        // 如果找到了对应的行，更新该行数据的 goods_list
        this.$set(this.formdata.detail_list, line_no, { ...this.formdata.detail_list[line_no], ...data })
      }
    },

    /**
     * @description: 计算明细列表的商品数量、商品种类数量和商品总金额
     * @return {*}
     */
    async updateDetailListTotalNumData() {
      this.formdata.detail_list.forEach(detail => {
        // 使用 reduce 来计算 totalGoodsNum 和 totalGoodsAmount，并通过 Set 来统计唯一的 goods_no
        // 判断 goods_list 是否存在且是一个数组
        if (Array.isArray(detail.goods_list)) {
          const { totalGoodsNum, totalGoodsAmount, uniqueGoodsNos } = detail.goods_list.reduce((acc, goods) => {
            acc.totalGoodsNum += parseFloat(goods.goods_num) || 0 // 累加 goods_num
            acc.totalGoodsAmount += parseFloat(goods.goods_amount) || 0 // 累加 goods_amount
            acc.uniqueGoodsNos.add(goods.goods_no) // 统计唯一的 goods_no
            return acc
          }, { totalGoodsNum: 0, totalGoodsAmount: 0, uniqueGoodsNos: new Set() })

          // 更新 detail 中的 goods_num、goods_category_num 和 goods_amount
          detail.goods_num = totalGoodsNum
          detail.goods_category_num = uniqueGoodsNos.size // 唯一 goods_no 的数量
          detail.goods_amount = totalGoodsAmount.toFixed(2) // 保留两位小数
        }
      })
    },

    /**
     * @description: 计算表头中的的商品数量、商品种类数量和申请总金额
     * @return {*}
     */
    updateSummary() {
      let totalGoodsNum = 0
      let totalGoodsAmount = 0
      const uniqueGoodsNos = new Set() // 用 Set 来存储唯一的 goods_no
      const uniqueAddresses = new Set() // 用 Set 来存储唯一的收货地址

      // 用于存储符合条件的收件人信息
      const mobileAddressCheckList = []
      this.formdata.detail_list.length > 0 && this.formdata.detail_list.forEach(detail => {
        totalGoodsNum += parseFloat(detail.goods_num) || 0
        totalGoodsAmount += parseFloat(detail.goods_amount) || 0

        // 遍历 goods_list 中的每个商品，去重 goods_no
        detail.goods_list && detail.goods_list.forEach(goods => {
          uniqueGoodsNos.add(goods.goods_no) // Set 会自动去重
        })

        // 判断收货地址
        const addressKey = `${detail.receiver_province_id}-${detail.receiver_city_id}-${detail.receiver_district_id}-${detail.receiver_address}`
        uniqueAddresses.add(addressKey) // 用 Set 去重收货地址

        // 筛选出 receiver_mobile 和 receiver_address 有值的项，校验预警信息
        if (detail.receiver_mobile && detail.receiver_address) {
          mobileAddressCheckList.push(detail)
        }
      })

      // 校验收件人校验手机号码和地址
      // 只在草稿状态校验预警信息
      if (+this.formdata.status === 0 && mobileAddressCheckList.length > 0) {
        this.checkMobileAndAddress(mobileAddressCheckList)
      }

      // 更新汇总数据
      this.$set(this.formdata, 'goods_num', totalGoodsNum)
      this.$set(this.formdata, 'goods_amount', totalGoodsAmount.toFixed(2))
      this.$set(this.formdata, 'goods_category_num', uniqueGoodsNos.size)
      this.$set(this.formdata, 'receiver_address_num', uniqueAddresses.size)

      // 计算单个地址的成本
      let single_address_amount = (totalGoodsAmount / uniqueAddresses.size).toFixed(2)
      // 如果计算结果是 NaN，设置为 0
      if (isNaN(single_address_amount)) {
        single_address_amount = '0.00'
      }
      this.$set(this.formdata, 'single_address_amount', single_address_amount)
    },

    /**
     * @description: 校验收件人校验手机号码和地址
     * @return {*}
     */
    async checkMobileAndAddress(mobileAddressCheckList) {
      await CheckMobileAndAddress({ mobileAddressCheckList }).then(response => {
        if (response.data.res_status_code === '0') {
          const { warning_remark, mobileAddressCheckList } = response.data.res_content
          if (warning_remark) {
            this.showAlert = true
            this.$set(this, 'showAlertMessage', warning_remark)
          } else {
            this.showAlert = false
          }
          // 更新明细表中的 warning_remark
          mobileAddressCheckList.length > 0 && mobileAddressCheckList.forEach(item => {
            const line_no = this.formdata.detail_list.findIndex(detail => detail.line_no === item.line_no)
            if (line_no !== -1) {
              this.$set(this.formdata.detail_list[line_no], 'warning_remark', item.warning_remark)
            }
          })
          // 告诉表格重新计算布局
          this.$nextTick(() => {
            this.resizeTable()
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
    * @description: 导入收货地址信息
    * @return {*}
    */
    handleImport() {
      // 校验申请用途是否选择
      if (!this.formdata.purpose_use_levels || this.formdata.purpose_use_levels.length === 0) {
        this.$message.error('请选择申请用途')
        return
      }
      const { is_cross_border } = this.formdata
      if (is_cross_border === undefined || is_cross_border === '' || is_cross_border === null) {
        return this.$message.warning('请先选择是否跨境')
      }
      if (this.formdata.detail_list.length > 0) {
        this.$confirm('导入会清空收货地址信息。是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            this.$refs.importAddressList.handleOpen()
          })
      } else {
        this.$refs.importAddressList.handleOpen()
      }
    },

    /**
    * @description: 点击导入确定
    * @param {*} path
    * @return {*}
    */
    submitFile(file_path) {
      const params = {
        file_path,
        is_cross_border: this.formdata.is_cross_border,
        use_id: this.formdata.purpose_use_levels[this.formdata.purpose_use_levels.length - 1]
      }
      ImportAddressAndGoods(params).then(response => {
        const { res_content, res_message, res_status_code } = response.data
        if (res_status_code === '0') {
          const listData = deepClone(res_content)

          // 解析地址，通过省市区拿到省市区id
          listData.forEach(item => {
            this.$set(item, 'idcard_name', item.receiver_name)
            const { provinceName, cityName, districtName } = this.getRegionNames(this.areaCascaderSelectOptions, item.receiver_province_id, item.receiver_city_id, item.receiver_district_id)
            if (provinceName && cityName && districtName) {
              this.$set(item, 'receiver_area', `${provinceName} / ${cityName} / ${districtName}`)
            } else {
              this.$set(item, 'receiver_area', '')
            }
            // 当「是否跨境=是」时，显示并必填，自动带出默认仓库：商丘保税仓（C店）
            this.$set(item, 'warehouse_name', '商丘保税仓（C店）')
            this.$set(item, 'warehouse_no', '117')
          })

          this.$set(this.formdata, 'detail_list', deepClone(listData))

          this.$message({
            type: 'success',
            message: '导入成功'
          })
        } else if (res_status_code === '99999') {
          this.$refs.importAddressList.submitErrorCb(res_content)
        } else {
          this.$message.error(res_message)
        }
      }).finally(() => {
        this.$refs.importAddressList.handleClose()
      })
    },

    /**
     * @description: 点击保存
     * @return {*}
     */
    async handleSubmit(type) {
      this.$refs['ruleForm'].validate(async valid => {
        if (!valid) {
          return
        }

        // 处理提交给后端的数据源格式
        const formData = deepClone(this.formdata)

        // 校验 formData.detail_list 中每一项的 goods_list 商品数据必须有值
        for (const item of formData.detail_list) {
          if (!item.goods_list || item.goods_list.length === 0) {
            this.$message.error('您有未选择的商品，请检查商品数量为0的行')
            return // 如果发现 goods_list 为空，阻止继续执行
          }

          // 处理收件人姓名，去除换行符
          if (item.receiver_name) {
            item.receiver_name = item.receiver_name.replace(/\n/g, '')
          }

          // 校验每一行的必填字段是否有值
          const missingFields = []

          if (this.auxiliaryAccountingProject.includes('1') && !item.really_shop_no) missingFields.push('店铺')
          if (this.auxiliaryAccountingProject.includes('2') && !item.celebrity_id) missingFields.push('红人')
          if (this.auxiliaryAccountingProject.includes('3') && !item.fx_seller_id) missingFields.push('分销客户')
          if (!item.receiver_name) missingFields.push('收件人姓名')
          if (!item.receiver_mobile) missingFields.push('收件人电话')
          if (!item.receiver_area) missingFields.push('省市区')
          if (!item.receiver_address) missingFields.push('收件详细地址')
          if (this.formdata.is_cross_border === 1 && !item.idcard_name) missingFields.push('身份证姓名')
          if (this.formdata.is_cross_border === 1 && !item.idcard) missingFields.push('身份证号码')

          if (missingFields.length > 0) {
            // 提示用户缺少的字段和所在行号
            this.$message.error(`第 ${item.line_no} 行: 缺少 ${missingFields.join('、')}，请检查`)
            return // 如果发现缺少字段，阻止继续执行
          }
        }

        formData.type = type // 保存类型

        formData.department_id = formData.department_levels[formData.department_levels.length - 1] // 部门id
        // 处理成字符串拼接
        formData.department_levels = formData.department_levels.join(',')

        formData.use_id = formData.purpose_use_levels[formData.purpose_use_levels.length - 1] // 用途id
        formData.purpose_use_levels = formData.purpose_use_levels.join(',')

        // 循环把 formData.detail_list 把 shopList celebrityLibraryList sellerListByConditionList 三个字段清空
        formData.detail_list.forEach(item => {
          item.shopList = []
          item.celebrityLibraryList = []
          item.sellerListByConditionList = []
        })

        this.$emit('openSubmitSaveLoading', true)

        try {
          const response = await Save(formData)

          if (+response.data.res_status_code === 0) {
            this.$message.success('操作成功')
            //  使用来自 commonMixin 混入的 closeCurrentPage 方法
            this.closeCurrentPage()
          } else {
            this.$message.error(response.data.res_message)
          }
        } catch (error) {
          console.error(error)
          this.$message.error('请求发生错误')
        } finally {
          this.$emit('closeSubmitSaveLoading', false)
        }
      })
    }

  }
}

</script>

<style lang="scss" scoped>
.position_5_20{
  position: absolute;
  top: 5px;
  right: -20px
}

.btnColor{
  color: #46b7b7;
}

.infoStyle{
  color: #e049c4;
}

.mt_43{
  margin-top: 43px;
}

.position_0_0{
  width: 78%;
  position: absolute;
  top: 0;
  left: 0;
  padding: 12px 16px;
  color: #ae0f91;
  font-size: 13px;
  font-weight: 700;
}
</style>
