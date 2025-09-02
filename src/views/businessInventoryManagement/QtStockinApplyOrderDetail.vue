<template>
  <div v-loading="loading">
    <CommonPage
      ref="commonPage"
      :slots-form-data="slotsformdata"
      :is-custom-back-path="true"
      :slot-del-ids="slotDelIds"
      module-prop="erp"
      doc-model-prop="QtStockinApplyOrder"
      custom-back-path="/erp/commonList/businessInventoryManagement/qtStockinApplyOrder"
      old-detail-list="oldDetailList"
      new-detail-list="newDetailList"
      @getFilesListData="getFilesListData"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
      @getDocumentPageListData="getDocumentPageListData"
      @getApprovePermissionData="getApprovePermissionData"
    >
      <template slot="formDropdownItemnSlots">
        <el-dropdown-item
          v-if="+formdata.doc_status === 0"
          icon="el-icon-delete"
          @click.native="handleDelet"
        >删除</el-dropdown-item>
        <el-dropdown-item
          v-if="[0,20].includes(+formdata.process_status) && +formdata.doc_status === 50"
          icon="el-icon-close"
          @click.native="handleClose()"
        >关闭</el-dropdown-item>
      </template>
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" label-width="100px" :disabled="+flagType==3">
          <el-row>
            <el-col :span="8">
              <el-form-item label="申请单号" prop="order_no">
                <el-input v-model="formdata.order_no" v-trim disabled clearable placeholder="待生成" class="w100" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="单据类型" prop="business_type">
                <el-select v-model="formdata.business_type" v-trim :disabled="+flagType==3" clearable filterable placeholder="请选择" class="w100" @change="handleTypeChange($event)">
                  <el-option v-for="item in orderTypeList" :key="item.type_code" :label="item.type_name" :value="item.type_code" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="单据状态" prop="doc_status">
                <el-select v-model="formdata.doc_status" v-trim disabled clearable filterable placeholder="请选择" class="w100">
                  <el-option v-for="item in baseInfoInt.qtstockin_order_status" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="入库仓库" prop="warehouse_no">
                <el-select v-model="formdata.warehouse_no" v-trim :disabled="+flagType==3" clearable filterable placeholder="请选择" class="w100" @change="handleChange($event,'warehouse_no',formdata)">
                  <el-option v-for="item in wmsWarehousesList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="物流单号" prop="express_code">
                <el-input v-model="formdata.express_code" v-trim :disabled="+flagType==3" clearable placeholder="请输入" class="w100" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="飞书审批" prop="approval_code" :rules="is_need_batch ? rules.approval_code : []">
                <div class="input-with-tip">
                  <el-input v-model="formdata.approval_code" v-trim :disabled="+flagType==3" clearable placeholder="请输入" class="w100" />
                  <el-tooltip content="需填写飞书中对应「存货处理申请」的申请编号" placement="top">
                    <i class="el-icon-question tip-icon"></i>
                  </el-tooltip>
                </div>
              </el-form-item>
            </el-col>

            <el-col v-if="formdata.business_type === 'QTRKTF'" :span="8">
              <el-form-item label="源单单号" prop="reference_no">
                <el-input v-model="formdata.reference_no" v-trim :disabled="+flagType==3" clearable placeholder="请输入" class="w100" />
              </el-form-item>
            </el-col>
            <el-col v-else :span="8">
              <el-form-item label="源单单号" prop="reference_no" :rules="is_need_related_zzcx_type ? rules.reference_no : []">
                <div class="input-with-tip">
                  <!-- 远程搜索下拉 -->
                  <el-select
                    v-model="formdata.reference_no"
                    v-trim
                    :remote-method="(query) => { remoteMethod(query)}
                    "
                    clearable
                    placeholder="请选择"
                    remote
                    filterable
                    class="filter-item"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in referenceList"
                      :key="item"
                      :label="item"
                      :value="item"
                    />
                  </el-select>
                  <el-tooltip content="仅可选择「组装状态=组装中」「拆卸状态=拆卸中」的单据" placement="top">
                    <i class="el-icon-question tip-icon"></i>
                  </el-tooltip>
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="申请说明" prop="remark">
                <el-input
                  v-model.trim="formdata.remark"
                  type="textarea"
                  placeholder="请填写，不超过200个字符"
                  :autosize="{ minRows: 2, maxRows: 4}"
                  maxlength="200"
                  clearable
                  show-word-limit
                />
              </el-form-item>
            </el-col>

          </el-row>
          <el-row>
            <el-col>
              <el-form-item label="附件">
                <UploadFile id="logo" :files="formdata.file_list" :version="2" :accepted-files="'.xlsx,.xls,.doc,.docx,.pdf,.png,.jpg'" :max-files="99" :is-allow="+flagType!==3" disabled />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row v-if="+flagType !== 3" class="import-opr-container mg_bom_10">
            <!-- 查看状态 以及 完善状态时不可修改 -->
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
                  >( {{ multipleSelection.length }} )</span>
                </el-button>
              </el-col>
              <el-col :span="10" class="right-opr-container flex_end_center">
                <el-button
                  v-waves
                  :disabled="!formdata.warehouse_no"
                  class="filter-item hasIcon-btn"
                  round
                  type="default"
                  icon="el-icon-plus"
                  @click="addProduct"
                >引用货品</el-button>
                <el-button
                  v-waves
                  :disabled="!formdata.warehouse_no"
                  class="filter-item hasIcon-btn"
                  round
                  type="default"
                  icon="el-icon-plus"
                  @click="handleUpload"
                >导入</el-button>
              </el-col>
            </el-row>
          </el-row>
        </el-form>
      </template>
      <template slot="tableItemsSlots">
        <el-form ref="tableSlots" :model="addJsonForm" :show-message="false" label-width="0px">
          <CommonTable
            ref="commonTable"
            :list="addJsonForm.params"
            :total="total"
            :field-conf="detailsFieldConf"
            :list-loading="detailsListLoading"
            :summary-method="getDetailSummary"
            :field-conf-method="detailsFieldConf.function_method"
            :selection="+flagType != 3"
            @getSelectionData="getSelectionData"
            @refresh="getDetailList"
          >
            <!-- 入库数量 -->
            <template slot="actual_num" slot-scope="scope">
              <span v-if="+flagType == 3">{{ scope.row.actual_num }}</span>
              <el-form-item
                v-else
                :prop="'params.' + scope.index + '.actual_num'"
                :rules="addJsonForm.addJsonRules.actual_num"
              >
                <el-input-number
                  v-model="scope.row.actual_num"
                  v-trim
                  :controls="false"
                  :min="1"
                  size="mini"
                  clearable
                  @change="handleChange($event,'actual_num',scope.row)"
                />
              </el-form-item>
            </template>
            <!-- 批次号 -->
            <template slot="batch_no" slot-scope="scope">
              <span v-if="+flagType == 3">{{ scope.row.batch_no }}</span>
              <el-form-item
                v-else
                :prop="'params.' + scope.index + '.batch_no'"
              >
                <el-input
                  v-model="scope.row.batch_no"
                  v-trim
                  size="mini"
                  clearable
                />
              </el-form-item>
            </template>
            <!-- 生产日期 production_date -->
            <template slot="production_date" slot-scope="scope">
              <span v-if="+flagType == 3">{{ parseTime(scope.row.production_date,'{y}-{m}-{d}') }}</span>
              <el-form-item
                v-else
                :prop="'params.' + scope.index + '.production_date'"
              >
                <el-date-picker
                  v-model="scope.row.production_date"
                  type="date"
                  placeholder="请选择"
                  format="yyyy-MM-dd"
                  value-format="yyyy-MM-dd"
                  clearable
                  size="mini"
                />
              </el-form-item>
            </template>
            <!-- 有效期 expire_date -->
            <template slot="expire_date" slot-scope="scope">
              <span v-if="+flagType == 3">{{ parseTime(scope.row.expire_date,'{y}-{m}-{d}') }}</span>
              <el-form-item
                v-else
                :prop="'params.' + scope.index + '.expire_date'"
              >
                <el-date-picker
                  v-model="scope.row.expire_date"
                  type="date"
                  placeholder="请选择"
                  format="yyyy-MM-dd"
                  value-format="yyyy-MM-dd"
                  clearable
                  size="mini"
                />
              </el-form-item>
            </template>

            <template slot="remark" slot-scope="scope">
              <span v-if="+flagType === 3">{{ scope.row.remark }}</span>
              <el-form-item
                v-else
                :prop="'params.' + scope.index + '.remark'"
              >
                <el-input
                  v-model="scope.row.remark"
                  v-trim
                  clearable
                />
              </el-form-item>
            </template>
          </CommonTable>
        </el-form>
      </template>
    </CommonPage>
    <QuotedGoods ref="QuotedGoods" :reference-type="0" :spec-no-list="specNoList" :warehouse-no="formdata.warehouse_no" @getOrderData="getOrderData" />
    <!-- 导入模态框 -->
    <UploadTemplate
      ref="uploadTemplate"
      :template-code="templateCode"
      @submitFile="submitFile"
    />
  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import CommonPage from '@/views/commonPage/commonForm'
import UploadFile from '@/components/UploadFile'
import UploadTemplate from '@/components/UploadTemplate'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { deepClone, addClac, parseTime, amountFormat, number_format, getNameByValue } from '@/utils/index'
import { GetBaseData, GetBaseDataInt } from '@/api/common'
import { GetDocTypeList, GetDisAndAssemblyOrders } from '@/api/supplyChain.js'
import CommonApis from '@/api/commonPage/common.js'
import {
  GetOrganizations,
  InvalidQtStock,
  PushOrderQtStockIn,
  OmsOrderSyncQtStockIn,
  RecallOrderQtStockIn,
  GetLogisticsCompanies,
  SyncWdtStockinInfo } from '@/api/businessInventoryManagement/qtStockinApplyOrder'
import QuotedGoods from './components/quotedGoods'
import { GetStockIoWarehouse, ImportGoods, CloseStockInOrder } from '@/api/supplyChain'
import commonMixin from '@/utils/mixins/commonMixin.js'

export default {
  name: 'QtStockinApplyOrderDetail',
  components: {
    CommonPage,
    UploadFile,
    CommonTable,
    QuotedGoods,
    UploadTemplate
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  props: {
  },
  // eslint-disable-next-line
  data() {
    return {
      formdata: {
        order_no: '自动生成',
        doc_status: 0,
        business_type: '',
        order_type: 'QTRK',
        warehouse_no: '',
        expect_time: null,
        logistics_code: '',
        remark: '',
        logistics_no: '',
        file_list: []
      },
      referenceList: [], // 源单单号
      templateCode: 'StockIoImportGoods',
      slotsformdata: {}, // formdata副本
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除id
      flagType: null,
      submitLoading: false, // 保存loading
      addJsonForm: {
        params: [],
        addJsonRules: {
          actual_num: [
            { required: true, message: '', trigger: ['blur', 'change'] }
          ],
          price: [
            { required: true, message: '', trigger: ['blur', 'change'] }
          ],
          totoal_amount: [
            { required: true, message: '', trigger: ['blur', 'change'] }
          ]
        }
      },
      orderTypeList: [], // 单据类型
      rules: {
        business_type: [{
          required: true,
          message: '单据类型不能为空',
          trigger: ['change', 'blur']
        }],
        warehouse_no: [{
          required: true,
          message: '入库仓库不能为空',
          trigger: ['change', 'blur']
        }],
        approval_code: [{
          required: true,
          message: '飞书审批不能为空',
          trigger: ['change', 'blur']
        }],
        reference_no: [{
          required: true,
          message: '源单单号不能为空',
          trigger: ['change', 'blur']
        }]
      },
      is_need_batch: null,
      is_need_related_zzcx_type: false,
      approvePermissionData: {}, // 判断是否显示审批按钮
      saveLoading: false,
      baseInfo: {}, // 下拉列表
      wmsWarehousesList: [], // wms仓库
      organizationsList: [], // 公司主体
      logisticCompanysList: [], // 物流公司
      baseInfoInt: {}, // 下拉列表 int
      total: 0,
      detailsFieldConf: {
        function_method: 'QtStockinApplyOrder.erp_qtstockin_order_detail_tbl.GetPageList'
      },
      detailsListLoading: false,
      loading: false,
      checkLoading: false, // 提交审批loading
      revokeLoading: false,
      operateLoading: false,
      multipleSelection: [], //
      apiList: {
        'InvalidQtStock': InvalidQtStock,
        'PushOrderQtStockIn': PushOrderQtStockIn,
        'OmsOrderSyncQtStockIn': OmsOrderSyncQtStockIn,
        'RecallOrderQtStockIn': RecallOrderQtStockIn,
        'wdtStockinInfo': SyncWdtStockinInfo
      },
      modular_key: 'qtstockin_apply_order_jjflow',
      specNoList: [],
      stockoutLoading: false
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.flagType = this.$route.query.type
  },

  destroyed() {},
  methods: {
    amountFormat,
    number_format,
    parseTime,
    deepClone,
    addClac,
    checkPermissionByMeta,
    getNameByValue,
    initFormData() {

    },
    submitFile(file_path) {
      ImportGoods({
        filePath: file_path,
        isStockOut: false,
        warehouseNo: this.formdata.warehouse_no
      }).then(res => {
        const { res_status_code, res_content, res_message } = res.data

        // 处理响应状态错误
        if (res_status_code !== '0') {
          this.$message.error(res_message)
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
          return
        }

        // 处理空内容
        if (!res_content) {
          this.$message.error(res_message)
          return
        }

        const { errorMessages, successItems, hasErrors } = res_content

        // 处理成功数据
        if (successItems && successItems.length) {
          // 获取现有数据的ID列表
          const existingIds = this.addJsonForm.params
            .filter(item => item.id)
            .map(item => item.id)
            .join(',')

          // 更新删除ID列表
          this.slotDelIds = this.slotDelIds + existingIds

          // 更新表格数据
          this.$set(this.addJsonForm, 'params', successItems)

          // 关闭上传弹窗并提示成功
          this.$refs.uploadTemplate.handleClose()
          this.$message.success('导入成功')
        }

        // 处理错误信息
        if (hasErrors && errorMessages && errorMessages.length) {
          this.$message({
            dangerouslyUseHTMLString: true,
            message: `<div>${errorMessages.join('<br/>')}</div>`,
            type: 'error',
            duration: 5000 // 错误提示显示5秒
          })
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        }

        // 如果既没有成功数据也没有错误信息
        if ((!successItems || !successItems.length) && (!errorMessages || !errorMessages.length)) {
          this.$message.warning('没有可导入的数据')
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        }
      }).catch(error => {
        console.error('Import failed:', error)
        this.$message.error('导入失败，请重试')
        this.$refs.uploadTemplate.handleChangeSubmitLoading()
      })
    },
    getFilesListData(data) {
      if (data) {
        this.formdata = deepClone(data.formValue)
        this.$set(this.formdata, 'expect_time', parseTime(this.formdata.expect_time, '{y}-{m}-{d}'))
      }
    },
    // 源单单号搜索
    remoteMethod(query) {
      if (query) {
        this.referenceList = []
        GetDisAndAssemblyOrders({
          OrderNo: query
        }).then(response => {
          if (+response.data.res_status_code === 0) {
            this.referenceList = response.data.res_content || []
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.referenceList = []
      }
    },

    // 单据关闭
    handleClose() {
      this.$confirm('确认关闭该单据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.operateLoading = true
        CloseStockInOrder({ id: this.formdata.id }).then(res => {
          if (+res.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            const formInstance = this.$refs['commonPage']
            formInstance.handleOpenDetail({ id: this.formdata.id })
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
            this.operateLoading = false
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消关闭'
        })
      })
    },
    getDocumentByIdData(data) {
      if (data) {
        this.loading = true
        this.formdata = deepClone(data.formValue)
        this.modular_key = data.modular_key
        this.approvePermissionData = data.approvePermissionData
        this.$set(this.formdata, 'expect_time', parseTime(this.formdata.expect_time, '{y}-{m}-{d}'))
        // 复制初始化
        if (+this.flagType === 4) {
          this.formdata.order_no = null
          this.formdata.doc_status = 0
        }
        this.$nextTick(() => {
          this.loading = +this.flagType === 4 ? false : !this.formdata.id
          this.checkLoading = false
          this.revokeLoading = false
          this.operateLoading = false
          this.submitLoading = false
          this.stockoutLoading = false
        })
      }
    },
    getDocumentPageListData(data) {
      if (data) {
        this.detailsListLoading = true
        // 复制的时候，处理id
        if (+this.flagType === 4) {
          data.list.forEach(item => {
            item.id = 0
            item.arrival_num = 0
          })
        }
        this.addJsonForm.params = data.list
        this.total = data.total
        this.$nextTick(() => {
          this.detailsListLoading = false
        })
      }
    },

    // 单据类型切换后判断飞鼠审批是否必填
    handleTypeChange(vale) {
      const id = getNameByValue(
        this.orderTypeList,
        vale,
        'type_code',
        'id'
      )
      const params = {
        DocModel: 'StockIoDocTypeConfig',
        id: id,
        isInit: false,
        queryName: 'GetStockIoDocTypeConfigList',
        module: 'erp'
      }
      this.GetSingleById(params).then(res => {
        this.is_need_batch = res.is_need_batch
        this.is_need_related_zzcx_type = res.is_need_related_zzcx_type
      })
    },
    // 翻页后刷新列表页
    getDetailList(data) {
      const formInstance = this.$refs['commonPage']
      formInstance && formInstance.getList(data)
    },
    getApprovePermissionData(data) {
      if (data) {
        this.approvePermissionData = data.approvePermissionData
      }
    },
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes:
          'qtstockin_business_type,qtstock_push_status'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await GetBaseDataInt({
        codetypes:
          'qtstockin_order_status'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfoInt = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 获取单据类型
      GetDocTypeList({ businessType: '其他入库申请', isUserCreated: 1 }).then(res => {
        this.orderTypeList = res.data.res_content
      })
      // 获取wms仓库
      await GetStockIoWarehouse().then(response => {
        if (+response.data.res_status_code === 0) {
          this.wmsWarehousesList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 获取公司主体
      await GetOrganizations().then(response => {
        if (+response.data.res_status_code === 0) {
          this.organizationsList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 物流
      GetLogisticsCompanies().then(response => {
        if (+response.data.res_status_code === 0) {
          this.logisticCompanysList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    changeFileList(arr) {
      this.$set(this.formdata, 'file_list', arr)
    },
    // 去编辑
    handleEdit() {
      const formInstance = this.$refs['commonPage']
      formInstance.toEdit()
      this.flagType = this.$route.query.type
    },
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
          }
        })
      })
    },
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate(valid => {
          if (valid) {
            const testTableDataCp = Object.assign([], this.addJsonForm['params'])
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
          }
        })
      })
    },
    validateDetailsList() {
      return new Promise((resolve, reject) => {
        if (this.addJsonForm.params.length) {
          resolve()
        } else {
          this.$message.warning('货品明细不能为空')
          reject()
        }
      })
    },
    // 保存
    handleSubmit() {
      Promise.all([this.slotsFormValidate(), this.slotsTableValidate(), this.validateDetailsList()]).then((res) => {
        this.slotsformdata = deepClone(this.formdata)
        const formInstance = this.$refs['commonPage']
        this.submitLoading = true
        formInstance.onSubmit({})
      }).catch(err => {
        return err
      })
    },
    // 提交审批
    onSubmitCheck() {
      this.slotsformdata = deepClone(this.formdata)
      const formInstance = this.$refs['commonPage']
      this.checkLoading = true
      formInstance.onSubmitCheck()
    },
    // 撤销审批
    handleRevoke() {
      this.slotsformdata = deepClone(this.formdata)
      const formInstance = this.$refs['commonPage']
      this.revokeLoading = true
      formInstance.handleRevoke()
    },
    spBtnOprFunc(data) {
      const formInstance = this.$refs['commonPage']
      formInstance.spBtnOprFunc(data)
    },
    callBack() {
      this.$router.push({
        path: '/erp/commonList/businessInventoryManagement/qtStockinApplyOrder',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
      return
      // formInstance.closeCurrentPage()
    },
    // 取消
    HandleCloseCurrentPage() {
      const formInstance = this.$refs['commonPage']
      formInstance.closeCurrentPage()
    },
    handleChange(val, type, row) {
      // 入库数量
      if (type === 'actual_num') {
        this.$set(row, 'totoal_amount', val * row.price)
      }
      // 单价
      if (type === 'price') {
        this.$set(row, 'totoal_amount', val * row.actual_num)
      }
      // 金额
      if (type === 'totoal_amount') {
        this.$set(row, 'price', val / row.actual_num)
      }
      // 入库仓库 公司由仓库带出
      // if (type === 'warehouse_no') {
      //   const obj = this.wmsWarehousesList.find(item => item.warehouse_no === val)
      //   this.$set(row, 'org_code', obj.warehouse_no)
      // }
    },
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
          this.$refs.commonTable.tableclearSelection()
          this.$refs.formSlots.clearValidate()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    addProduct() {
      const detailList = deepClone(this.addJsonForm.params)
      this.specNoList = detailList.map(item => item.wdt_spec_no) // 明细表货品编码list
      this.$refs.QuotedGoods && this.$refs.QuotedGoods.open()
    },
    getOrderData(val) {
      if (val) {
        const arr = deepClone(val)
        arr.forEach(item => {
          if (item['goodsName']) {
            this.$set(item, 'goods_name', item.goodsName)
            delete item.goodsName
          }
          if (item['wdtSpecNo']) {
            this.$set(item, 'wdt_spec_no', item.wdtSpecNo)
            delete item.wdtSpecNo
          }
          if (item['oakSpecNo']) {
            this.$set(item, 'oak_spec_no', item.oakSpecNo)
            delete item.oakSpecNo
          }
          if (item['mapleUnitName']) {
            this.$set(item, 'unit', item.mapleUnitName)
            delete item.mapleUnitName
          }
          this.$set(item, 'actual_num', 1)
          this.$set(item, 'price', 0)
          this.$set(item, 'totoal_amount', 0)
        })
        this.addJsonForm.params = [...this.addJsonForm.params, ...arr]
      }
    },
    handleUpload() {
      // 提示会清空数据
      const length = this.addJsonForm.params.length
      length > 0 ? (this.$confirm('导入数据会清空当前数据，是否继续？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.$refs.uploadTemplate.handleOpen()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })) : this.$refs.uploadTemplate.handleOpen()
    },
    changeType(row) {
      const returnVal = []
      if (+row.doc_status < 30 || +row.doc_status === 100) {
        this.baseInfoInt.qtstockin_order_status &&
          this.baseInfoInt.qtstockin_order_status.forEach(element => {
            if (Number(element.value) === row.doc_status) {
              returnVal.push(element.name)
              returnVal.push(element.style_label)
            }
          })
      } else {
        this.baseInfo.qtstock_push_status &&
          this.baseInfo.qtstock_push_status.forEach(element => {
            if (Number(element.value) === row.push_status) {
              returnVal.push(element.name)
              returnVal.push(element.style_label)
            }
          })
      }
      return returnVal
    },
    // 明细列表合计
    getDetailSummary(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['actual_num'] = data.map(item => Number(item['actual_num']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
        case 'actual_num':
          sums[index] = this.sum(values['actual_num'])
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
    /**
     * @description: 详情页面初始化
     * @param {*}
     * @return {*}
     */
    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.formdata, 'doc_status', 0)
        data.formValue = this.formdata
      }
    },
    // 删除事件
    handleDelet() {
      const params = {
        module: this.module,
        params: {
          id: this.$route.query.id,
          docModel: 'QtStockinApplyOrder'
        }
      }
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            CommonApis.DeleteDocumentById({
              ...params
            }).then(res => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                const formInstance = this.$refs['commonPage']
                formInstance.closeCurrentPage()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
/deep/ {
  .el-table tr td .cell .el-form-item--mini.el-form-item{
    margin-bottom: 0;
  }
}
.input-with-tip {
  display: flex;
  align-items: center;
  .tip-icon {
    margin-left: 8px;
    color: #909399;
    cursor: pointer;
    &:hover {
      color: #409EFF;
    }
  }
}
</style>
