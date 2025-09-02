<template>
  <div v-loading="loading" class="">
    <CommonPage
      ref="commonPage"
      :slots-form-data="slotsformdata"
      :is-custom-back-path="true"
      :slot-del-ids="slotDelIds"
      module-prop="erp"
      doc-model-prop="InternalServiceFeeRule"
      custom-back-path="/finance/InternalServiceFeeRule"
      old-detail-list="oldDetailList"
      new-detail-list="newDetailList"
      @handleInitCb="handleInitCb"
      @getFilesListData="getFilesListData"
      @getDocumentByIdData="getDocumentByIdData"
      @getDocumentPageListData="getDocumentPageListData"
      @getApprovePermissionData="getApprovePermissionData"
      @submitErrorCbData="submitErrorCbData"
    >
      <template slot="formTopLeftBtnSlots">

        <el-button
          v-waves
          size="mini"
          class="hasIcon-btn color333"
          type="default"
          icon="el-icon-back"
          @click="HandleCloseCurrentPage"
        >返回</el-button>
        <el-button
          v-if="+flagType < 3"
          v-waves
          :loading="submitLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="handleSubmit"
        >保存</el-button>
        <el-button
          v-if="+flagType == 3"
          v-waves
          v-preventReClick
          size="mini"
          icon="el-icon-edit"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="handleEdit"
        >去编辑</el-button>
        <!-- <el-button
            v-waves
            v-if="+flagType === 3 && +formdata.doc_status === 0
            && checkPermissionByMeta('submitReviePower',$route.meta.page_functions)=='9'"
            :loading="checkLoading"
            size="mini"
            class="hasIcon-btn primary-btn"
            type="primary"
            @click="onSubmitCheck">提交审批</el-button>
          <el-button v-waves v-if="approvePermissionData.is_revoke && formdata.doc_status == 10" :loading="revokeLoading" class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="handleRevoke">撤销审批</el-button>
          <el-button v-waves v-if="+flagType == 3 && formdata.doc_status==20" :loading="operateLoading" type="primary" class="primary-btn" @click="handleOperate('PushOrderQtStockIn')">推送仓库</el-button>
          <el-button v-waves v-if="+flagType == 3 && formdata.push_status==40" :loading="operateLoading" type="default" class="colord9" @click="handleOperate('RecallOrderQtStockIn')">撤回推送</el-button>
          <el-button v-waves v-if="+flagType == 3 && formdata.push_status==45" :loading="operateLoading" type="primary" class="primary-btn" @click="handleOperate('OmsOrderSyncQtStockIn')">回传旺店通</el-button>
          <tag v-if="+flagType==3&&formdata.doc_status" :is-text="true" :scene="changeType(formdata)[1]">{{ changeType(formdata)[0] }}</tag> -->
      </template>
      <template slot="formTopCenterBtnSlots">
        <!-- <el-dropdown
            v-if="+flagType === 3 && (+formdata.doc_status===0||+formdata.doc_status===20)"
            trigger="click"
            style=""
            placement="bottom-start"
          >
            <span class="el-dropdown-link">
              操作
              <i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item
                icon="el-icon-close"
                @click.native="handleOperate('InvalidQtStock')"
              >作废</el-dropdown-item
              >
            </el-dropdown-menu>
          </el-dropdown> -->
      </template>
      <template slot="formTopRightBtnSlots">
        <!-- <el-row :gutter="2" type="flex" justify="end" class="flex_end_center pd0_5">
            <span
              v-if="formdata.update_time && +flagType == 3 && formdata.push_status > 45"
              class="fz-s"
            >最后一次同步时间: {{ parseTime(formdata.update_time) }}
            </span>
            <el-button
              v-waves
              v-if="+flagType == 3 && formdata.push_status > 45"
              :loading="stockoutLoading"
              class="color333 hasIcon-btn"
              size="mini"
              round
              type="default"
              icon="el-icon-refresh"
              @click="handleOperate('wdtStockinInfo')"
            >获取旺店通源单数据</el-button
            >
            <ApproveBtnGroup
              ref="approveBtnGroup"
              :is-show-btn="Boolean(modular_key && approvePermissionData.is_reciew&&formdata.doc_status==10)"
              parent-component-name="CommonForm"
              @spBtnOprFunc="spBtnOprFunc" />
          </el-row> -->
      </template>
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" label-width="120px">
          <el-row>
            <el-col :span="6">
              <el-form-item label="交易类型" prop="accrual_type">
                <el-select v-model="formdata.accrual_type" v-trim :disabled="+flagType==3" clearable filterable placeholder="请选择交易类型" class="w100">
                  <el-option v-for="item in baseInfo.NoSrcOrderBusinessType_内部转移定价" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="计提周期" prop="accrual_cycle">
                <el-select v-model="formdata.accrual_cycle" v-trim :disabled="+flagType==3" clearable filterable placeholder="请选择计提周期" class="w100">
                  <el-option v-for="item in baseInfo.internal_service_fee_rule_tbl_accrual_cycle" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row v-if="+flagType < 3" class="import-opr-container mg_bom_10">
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
                  class="filter-item hasIcon-btn"
                  round
                  type="default"
                  icon="el-icon-plus"
                  @click="handleAdd"
                >新增</el-button>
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
            :field-conf-method="detailsFieldConf.function_method"
            :selection="+flagType != 3"
            @getSelectionData="getSelectionData"
            @refresh="getDetailList"
          >

            <!-- 销售方名称 -->
            <template slot="sell_code" slot-scope="scope">
              <span v-if="+flagType == 3">{{ scope.row.sell_name }}</span>
              <el-form-item
                v-if="+flagType < 3"
                :prop="'params.' + scope.index + '.sell_code'"
                :rules="addJsonForm.addJsonRules.sell_code"
              >
                <el-select v-model="scope.row.sell_code" v-trim :disabled="+flagType==3" clearable filterable placeholder="请选择销售方名称" class="w100">
                  <el-option v-for="item in organizationsList" :key="item.valstrValueue" :label="item.strKey" :value="item.strValue" />
                </el-select>
              </el-form-item>
            </template>
            <!-- 采购方名称 -->
            <template slot="purchase_code" slot-scope="scope">
              <span v-if="+flagType == 3">{{ scope.row.purchase_name }}</span>
              <el-form-item
                v-if="+flagType < 3"
                :prop="'params.' + scope.index + '.purchase_code'"
                :rules="addJsonForm.addJsonRules.purchase_code"
              >
                <el-select v-model="scope.row.purchase_code" v-trim :disabled="+flagType==3" clearable filterable placeholder="请选择采购方名称" class="w100">
                  <el-option v-for="item in organizationsList" :key="item.strValue" :label="item.strKey" :value="item.strValue" />
                </el-select>
              </el-form-item>
            </template>
            <!-- 预提比例 (%) -->
            <template slot="provision_ratio" slot-scope="scope">
              <span v-if="+flagType == 3">{{ scope.row.provision_ratio }}%</span>
              <el-form-item
                v-if="+flagType < 3"
                :prop="'params.' + scope.index + '.provision_ratio'"
                :rules="addJsonForm.addJsonRules.provision_ratio"
              >
                <el-input
                  v-model.number="scope.row.provision_ratio"
                  v-trim
                  size="mini"
                  clearable
                  placeholder="预提比例"
                  @input="validateNumber($event, scope.row, 'provision_ratio')"
                >
                  <template slot="append">%</template>
                </el-input>
              </el-form-item>
            </template>
            <!-- 实际比例 (%) -->
            <template slot="ratio" slot-scope="scope">
              <span v-if="+flagType == 3">{{ number_format(scope.row.ratio,2) }}%</span>
              <el-form-item
                v-if="+flagType < 3"
                :prop="'params.' + scope.index + '.ratio'"
                :rules="addJsonForm.addJsonRules.ratio"
              >
                <el-input
                  v-model.number="scope.row.ratio"
                  v-trim
                  clearable
                  placeholder="实际比例"
                  @input="validateNumber($event, scope.row, 'ratio')"
                >
                  <template slot="append">%</template>
                </el-input>
              </el-form-item>
            </template>
            <!-- 适用起始时间 -->
            <template slot="start_time" slot-scope="scope">
              <span v-if="+flagType == 3">{{ scope.row.start_time }}</span>
              <el-form-item
                v-if="+flagType < 3"
                :prop="'params.' + scope.index + '.start_time'"
                :rules="addJsonForm.addJsonRules.start_time"
              >
                <el-date-picker
                  v-model="scope.row.start_time"
                  v-trim
                  type="month"
                  placeholder="请选择起始时间"
                  value-format="yyyy-MM"
                  format="yyyy-MM"
                  clearable
                />
              </el-form-item>
            </template>
            <!-- 适用结束时间 -->
            <template slot="end_time" slot-scope="scope">
              <span v-if="+flagType == 3">{{ scope.row.end_time }}</span>
              <el-form-item
                v-if="+flagType < 3"
                :prop="'params.' + scope.index + '.end_time'"
                :rules="addJsonForm.addJsonRules.end_time"
              >
                <el-date-picker
                  v-model="scope.row.end_time"
                  v-trim
                  type="month"
                  placeholder="请选择结束时间"
                  value-format="yyyy-MM"
                  format="yyyy-MM"
                  clearable
                />
              </el-form-item>
            </template>
            <!-- 适用起止时间 -->
            <template slot="datetime" slot-scope="scope">
              <span v-if="+flagType == 3">{{ scope.row.datetime }}</span>
              <el-form-item
                v-if="+flagType < 3"
                :prop="'params.' + scope.index + '.datetime'"
                :rules="addJsonForm.addJsonRules.datetime"
              >
                <el-date-picker
                  v-model="scope.row.datetime"
                  v-trim
                  type="monthrange"
                  range-separator="-"
                  start-placeholder="开始"
                  end-placeholder="结束"
                  value-format="yyyy-MM"
                  format="yyyy-MM"
                  clearable
                  @change="handleDateTimeChange($event,'datetime',scope.row)"
                />
              </el-form-item>
            </template>
            <!-- 规则类型 -->
            <template slot="rule_type" slot-scope="scope">
              <span v-if="+flagType == 3">{{ scope.row.rule_type_name }}</span>
              <el-form-item
                v-if="+flagType < 3"
                :prop="'params.' + scope.index + '.rule_type'"
                :rules="addJsonForm.addJsonRules.rule_type"
              >
                <el-select v-model="scope.row.rule_type" v-trim :disabled="+flagType==3" clearable filterable placeholder="请选择规则类型" class="w100">
                  <el-option v-for="item in baseInfo.internal_service_fee_rule_detail_tbl_rule_type" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </template>
            <!-- 规则值 -->
            <template slot="rule_value" slot-scope="scope">
              <span v-if="+flagType == 3">{{ scope.row.rule_value }}</span>
              <el-form-item
                v-if="+flagType < 3"
                :prop="'params.' + scope.index + '.rule_value'"
                :rules="addJsonForm.addJsonRules.rule_value"
              >
                <el-input
                  v-model="scope.row.rule_value"
                  v-trim
                  clearable
                  placeholder="请输入规则值"
                />
              </el-form-item>
            </template>
            <!-- 备注 -->
            <template slot="remark" slot-scope="scope">
              <span v-if="+flagType == 3">{{ scope.row.remark }}</span>
              <el-form-item
                v-if="+flagType < 3"
                :prop="'params.' + scope.index + '.remark'"
              >
                <el-input
                  v-model="scope.row.remark"
                  v-trim
                  clearable
                  placeholder="请输入备注"
                />
              </el-form-item>
            </template>
          </CommonTable>
        </el-form>
      </template>
    </CommonPage>
  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { deepClone, addClac, parseTime, amountFormat, number_format } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import {
  EexcuteDataSource
} from '@/api/system'

export default {
  name: 'InternalServiceFeeRuleDetail',
  components: {
    CommonPage,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      formdata: {
        accrual_type: '',
        accrual_cycle: ''
      },
      slotsformdata: {}, // formdata副本
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除id
      flagType: null,
      submitLoading: false, // 保存loading
      addJsonForm: {
        params: [],
        addJsonRules: {
          sell_code: [
            { required: true, message: '销售方不能为空', trigger: ['blur', 'change'] }
          ],
          purchase_code: [
            { required: true, message: '采购方不能为空', trigger: ['blur', 'change'] }
          ],
          rule_type: [
            { required: true, message: '规则类型不能为空', trigger: ['blur', 'change'] }
          ],
          rule_value: [
            { required: true, message: '规则值不能为空', trigger: ['blur', 'change'] }
          ],
          datetime: [
            { required: true, message: '适用起止时间不能为空', trigger: ['blur', 'change'] }
          ],
          provision_ratio: [
            { required: true, message: '预提比例不能为空', trigger: ['blur', 'change'] }
          ]
        }
      },
      rules: {
        accrual_type: [{
          required: true,
          message: '交易类型不能为空',
          trigger: ['change', 'blur']
        }],
        accrual_cycle: [{
          required: true,
          message: '计提周期不能为空',
          trigger: ['change', 'blur']
        }]
      },
      approvePermissionData: {}, // 判断是否显示审批按钮
      saveLoading: false,
      baseInfo: {}, // 下拉列表
      organizationsList: [], // 公司主体列表
      baseInfoInt: {}, // 下拉列表 int
      total: 0,
      detailsFieldConf: {
        function_method: 'InternalServiceFeeRule_GetDetailList'
      },
      detailsListLoading: false,
      loading: false,
      checkLoading: false, // 提交审批loading
      revokeLoading: false,
      operateLoading: false,
      multipleSelection: [], //
      modular_key: 'internal_service_fee_rule_jjflow',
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
    this.getOrganizationsList()
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前

  destroyed() {},
  // 生命周期 - 销毁完成
  beforeDestroy() {
    sessionStorage.removeItem('GetInternalCompanyList')
  },
  methods: {
    amountFormat,
    number_format,
    parseTime,
    deepClone,
    addClac,
    checkPermissionByMeta,
    initFormData() {

    },
    getFilesListData(data) {
      if (data) {
        this.formdata = deepClone(data.formValue)
      }
    },
    getDocumentByIdData(data) {
      if (data) {
        this.loading = true
        this.formdata = deepClone(data.formValue)
        this.modular_key = data.modular_key
        this.approvePermissionData = data.approvePermissionData
        this.$nextTick(() => {
          this.loading = !this.formdata.id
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
        // 处理datetime格式，仅在编辑模式下将字符串转换为数组格式以适配monthrange组件
        const processedList = data.list.map(item => {
          if (item.datetime && typeof item.datetime === 'string' && +this.flagType < 3) {
            // 仅在编辑模式下，将datetime字符串格式转换为数组格式
            const dateParts = item.datetime.split('-')
            if (dateParts.length >= 4) {
              item.datetime = [dateParts[0] + '-' + dateParts[1], dateParts[2] + '-' + dateParts[3]]
            }
          }
          return item
        })
        this.addJsonForm.params = processedList
        this.total = data.total
        this.$nextTick(() => {
          this.detailsListLoading = !this.addJsonForm.params.length
        })
      }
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
      // 获取基础数据
      await GetBaseData({
        codetypes: 'internal_service_fee_rule_detail_tbl_rule_type,internal_service_fee_rule_tbl_accrual_cycle,NoSrcOrderBusinessType_内部转移定价'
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
    },
    changeFile(i) {
      // this.formdata.file_list = i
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
            // 构建明细数据，新增时id为0，编辑时保持原id
            const testTableDataCp = this.addJsonForm.params.map(item => ({
              id: item.id || 0,
              sell_code: item.sell_code,
              purchase_code: item.purchase_code,
              provision_ratio: item.provision_ratio,
              ratio: item.ratio,
              start_time: item.start_time || '',
              end_time: item.end_time || '',
              rule_type: item.rule_type,
              rule_value: item.rule_value,
              remark: item.remark || ''
            }))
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
          this.$message.warning('明细数据不能为空')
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
        console.log('err', err)
        return err
      })
    },
    // 取消
    HandleCloseCurrentPage() {
      const formInstance = this.$refs['commonPage']
      formInstance.closeCurrentPage()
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
        .catch(err => {
          console.log(err)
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
          this.$set(item, 'actual_num', 1)
          this.$set(item, 'price', 0)
          this.$set(item, 'totoal_amount', 0)
        })
        this.addJsonForm.params = [...this.addJsonForm.params, ...arr]
      }
    },
    handleUpload() {
      // this.uploadFormdata.filePath = ''
      // this.$refs.uploadTemplate.handleOpen()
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
    submitErrorCbData(data) {
      this.submitLoading = false
    },
    /**
     * @description: 适用起止时间
     * @param {Array} val 时间
     * @param {String} type 类型
     * @param {Object} row 行数据
     * @return {*}
     */
    handleDateTimeChange(val, type, row) {
      if (val && val.length === 2) {
        console.log('val', val)
        this.$set(row, 'start_time', val[0])
        this.$set(row, 'end_time', val[1])
      } else {
        this.$set(row, 'start_time', '')
        this.$set(row, 'end_time', '')
      }
    },
    /**
     * @description: 新增
     * @return {*}
     */
    handleAdd() {
      this.addJsonForm.params.push({
        id: 0, // 新增时id为0
        sell_code: '',
        purchase_code: '',
        rule_type: '',
        rule_value: '',
        datetime: [], // monthrange组件需要数组格式
        start_time: '',
        end_time: '',
        ratio: '',
        provision_ratio: '',
        remark: ''
      })
    },
    /**
     * @description: 数值验证方法
     * @param {String} value 输入值
     * @param {Object} row 行数据
     * @param {String} prop 属性名
     * @return {*}
     */
    validateNumber(value, row, prop) {
      // 只允许输入数字和小数点
      const numStr = String(value).replace(/[^\d.]/g, '')

      // 处理多个小数点的情况，只保留第一个
      const parts = numStr.split('.')
      let result = parts[0]
      if (parts.length > 1) {
        result += '.' + parts.slice(1).join('').slice(0, 2) // 保留2位小数
      }

      // 转换为数字并限制范围（0-100）
      const num = parseFloat(result)
      if (!isNaN(num)) {
        if (num > 1000) {
          result = '1000'
        } else if (num < 0) {
          result = '0'
        }
      }

      // 更新行数据，保持字符串格式以保留小数点
      this.$set(row, prop, result)
    },

    // 获取公司主体列表
    getOrganizationsList() {
      const options = JSON.parse(sessionStorage.getItem('GetInternalCompanyList'))
      if (options && Object.keys(options).length > 0) {
        this.organizationsList = options
      } else {
        EexcuteDataSource({ data_source_code: 'GetInternalCompanyList' }).then(response => {
          if (+response.data.res_status_code === 0) {
            sessionStorage.setItem('GetInternalCompanyList', JSON.stringify(response.data.res_content))
            this.organizationsList = response.data.res_content
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },
    /**
     * @description: 详情页面初始化
     * @param {*}
     * @return {*}
     */
    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.formdata, 'status', 0)
        data.formValue = this.formdata
      }
    }
  }
}
</script>
  <style lang='scss' scoped>
  /deep/ {
    .el-table tr td .cell .el-form-item--mini.el-form-item{
      margin-bottom: 0;
    }
  }
  </style>
