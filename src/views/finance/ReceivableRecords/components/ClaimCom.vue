<template>
  <div>
    <el-dialog
      v-if="dialogAuditVisible"
      :title="title"
      :visible.sync="dialogAuditVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      :width="width"
      @close="closeModal"
    >
      <p v-if="disTypes === 'batch'" class="batch">
        批量认领仅支持认领一笔流水只有一行明细
      </p>
      <p v-if="disTypes === 'receipts'" class="batch">
        批量暂收款后，识别、认领完成，无需辅助核算项，可直接推送NC
      </p>
      <el-form
        ref="formSlots"
        :model="formData"
        :rules="rules"
        label-width="0px"
      >
        <el-form-item label="业务类型" label-width="80px" prop="business_no">
          <el-select
            v-model.trim="formData.business_no"
            :disabled="disTypes === 'receipts'"
            class="filter-item"
            style="width: 250px"
            clearable
            multiple
            filterable
            placeholder="业务类型"
            @change="typeChange"
          >
            <el-option
              v-for="item in tmsBusinessTypeList"
              :key="item.code"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <p v-if="disTypes === 'batch' || disTypes === 'receipts'" class="mgl12">
          合计 {{ total_price }} 笔，合计金额 {{ amount_price }}
        </p>
        <template
          v-if="disTypes === 'claim' || disTypes === 'temporaryReceipts'"
        >
          <el-form-item label="认领明细" label-width="80px">
            <span class="amount">金额合计：{{ total_amount }}</span>
          </el-form-item>
        </template>
        <template v-if="disTypes !== 'receipts'">
          <CommonTable
            ref="commonTable"
            :list="formData.detail_list"
            :list-loading="detailsListLoading"
            :field-conf="detailsFieldConf"
            :total="0"
            height="52vh"
            @cellClick="celledit"
          >
            <template
              v-for="(item, index) in detailsFieldList"
              slot-scope="scope"
              :slot="item.field_code"
            >
              <template
                v-if="
                  item.field_code === 'action' &&
                    (disTypes === 'claim' || disTypes === 'temporaryReceipts')
                "
              >
                <!-- 新增 -->
                <span class="cp edit" @click="addHandle">
                  <i class="el-icon-plus icon-area" aria-disabled="true"></i>
                </span>
                <!-- 删除 -->
                <span
                  class="cp delete"
                  @click="deleteHandle(scope.row, scope.index)"
                >
                  <i class="el-icon-minus icon-area"></i>
                </span>
              </template>
              <template v-else>
                <!-- 输入框显示 -->
                <el-form-item
                  v-if="changeSelect[`${scope.row.uuid}_${item.field_code}`]"
                  :class="classRequire(scope.row, item.field_code)"
                  :show-message="false"
                  :rules="[
                    { required: isRequired(scope.row, item.field_code) },
                  ]"
                  :prop="'detail_list.' + scope.index + '.' + item.field_code"
                >
                  <template
                    v-if="
                      item.field_code === 'receivables_item'
                    "
                  >
                    <el-select
                      v-model.trim="scope.row.receivables_item"
                      class="filter-item"
                      style="width: 100%"
                      clearable
                      filterable
                      placeholder="款项"
                      @change="paymentChange(scope.row)"
                    >
                      <el-option
                        v-for="item in paymentList"
                        :key="item.code"
                        :label="item.name"
                        :value="item.code"
                      />
                    </el-select>
                  </template>
                  <template
                    v-else-if="item.field_code === 'receivables_amount'"
                  >
                    <el-input
                      v-model.trim="scope.row.receivables_amount"
                      placeholder="请输入"
                      class="filter-item"
                      style="width: 100%"
                      onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')"
                      clearable
                      @change="amountHandle"
                    />
                  </template>
                  <template v-else>
                    <el-select
                      v-model.trim="scope.row[item.field_code]"
                      :remote-method="
                        (query) => {
                          remoteMethod(query, item, scope.row);
                        }
                      "
                      class="filter-item"
                      style="width: 100px"
                      clearable
                      remote
                      filterable
                      placeholder="请选择"
                      @change="selectChange(item.field_code, scope.row)"
                    >
                      <el-option
                        v-for="val in selectObj[
                          `${scope.row.uuid}_${item.field_code}`
                        ]"
                        :key="val.strValue"
                        :label="val.strKey"
                        :value="val.strValue"
                      />
                    </el-select>
                  </template>
                </el-form-item>
                <!-- 文本显示 -->
                <el-form-item
                  v-else
                  :class="spanClassRequire(scope.row, item.field_code)"
                  :show-message="false"
                  :rules="[
                    { required: isRequired(scope.row, item.field_code) },
                  ]"
                  :prop="'detail_list.' + scope.index + '.' + item.field_code"
                >
                  <template v-if="item.field_code === 'receivables_item'">
                    <span>{{ scope.row.receivables_item_name }}</span>
                  </template>
                  <template
                    v-else-if="item.field_code === 'receivables_amount'"
                  >
                    <span>{{ scope.row.receivables_amount }}</span>
                  </template>
                  <template v-else>
                    <span>{{
                      scope.row[item.field_code.replace("_no", "_name")]
                    }}</span>
                  </template>
                </el-form-item>
              </template>
            </template>
          </CommonTable>
        </template>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogAuditVisible = false">取 消</el-button>
        <el-button
          :loading="saveLoading"
          type="primary"
          @click="saveClickLook"
        >保存</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import { GetUserListField } from '@/api/erpCommon'
import { debounce } from 'lodash'
import { EexcuteDataSource } from '@/api/system'
import { createUuid, deepClone } from '@/utils/index'
import FormApis from '@/api/commonPage/commonForm.js'
import {
  TmsIncomeClaimTotal,
  BatchClaimSave,
  BatchTemporaryReceipts,
  ReClaimSave,
  GetClaimByShopNo,
  GetShopByBankNo
} from '@/api/fundManagement'
import {
  Claim,
  GetRequiredFields,
  ClaimSave,
  GetPaymentItems,
  GetTmsBusinessClassification
} from '@/api/finance'
export default {
  components: {
    CommonTable
  },
  props: {
    // 右键认领，重新认领
    id: {
      type: Number,
      default: null
    },
    // 父组件区分
    disTypes: {
      type: String,
      default: ''
    },
    // 批量操作
    ids: {
      type: Array,
      default: () => []
    },
    // 详情数据
    detailObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      dialogAuditVisible: false,
      detailsListLoading: false,
      saveLoading: false,
      fieldConfMethod: '',
      formData: {
        detail_list: [],
        business_no: []
      },
      rules: {
        business_no: [
          {
            required: true,
            message: '请选择业务类型',
            trigger: ['blur', 'change']
          }
        ]
      },
      total: 0,
      tmsBusinessTypeList: [],
      detailsFieldConf: {},
      detailsFieldList: [],
      selectObj: {},
      changeSelect: {},
      paymentList: [],
      total_amount: 0,
      amount_price: 0,
      total_price: 0
    }
  },
  computed: {
    // 必填数据
    isRequired() {
      return function(row, filed_code) {
        if (
          filed_code === 'receivables_amount' ||
          filed_code === 'receivables_item'
        ) {
          return true
        }
        return row.requiredList && row.requiredList.includes(filed_code)
      }
    },

    // 输入框必填样式判断
    classRequire() {
      return function(row, filed_code) {
        return row[filed_code]
          ? ''
          : this.isRequired(row, filed_code)
            ? 'required-field'
            : ''
      }
    },

    // 文本必填样式判断
    spanClassRequire() {
      return function(row, filed_code) {
        return row[filed_code]
          ? ''
          : this.isRequired(row, filed_code)
            ? 'required-span'
            : ''
      }
    },

    // 弹框标题区分
    title() {
      const obj = {
        claim: '认领',
        batch: '批量认领',
        receipts: '批量暂收款',
        repeatedClaims: '重复认领'
      }
      return obj[this.disTypes]
    },

    // 弹框宽度区分
    width() {
      return this.disTypes === 'receipts' ? '35%' : '70%'
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    deepClone,
    /**
     * @description: 合计金额
     */
    amountHandle() {
      const total_amount = this.formData.detail_list.reduce(
        (accumulator, currentValue) =>
          accumulator + parseFloat(currentValue.receivables_amount),
        0
      )
      this.total_amount = total_amount.toFixed(2)
    },

    /**
     * 处理单元格编辑事件。
     * @param {Object} row - 行对象。
     * @param {Object} column - 列对象。
     * @param {Object} cell - 单元格对象。
     * @param {Event} event - 事件对象。
     */
    celledit({ row, column, cell, event }) {
      // 遍历对象的所有键，并将每个键的值设置为 false
      Object.keys(this.changeSelect).forEach((key) => {
        this.changeSelect[key] = false
      })
      // 将当前点击的更换为true
      const key = `${row.uuid}_${column.property}`
      this.$set(this.changeSelect, key, true)
      // 处理数据源
      if (
        !this.selectObj.hasOwnProperty(key) &&
        column.property !== 'receivables_item' &&
        column.property !== 'receivables_amount'
      ) {
        const codeKey = column.property.replace('_no', '_name')
        const obj = [
          {
            strKey: row[codeKey],
            strValue: row[column.property]
          }
        ]
        this.$set(this.selectObj, key, obj)
      }
    },

    /**
     * @description: 初始化下拉数据源
     */
    getInfo() {
      GetTmsBusinessClassification().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.tmsBusinessTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 关掉当前弹框
     */
    closeModal() {
      this.dialogAuditVisible = false
    },

    /**
     * @description: 保存
     */
    saveClickLook() {
      // 批量暂收款
      if (this.disTypes === 'receipts') {
        // 默认业务类型为其他认领
        const params = {
          ids: this.ids,
          receivables_item: 'SK078'
        }
        this.saveClaim(params, BatchTemporaryReceipts)
        return
      }
      // 认领/批量认领
      this.$refs.formSlots.validate((valid) => {
        if (valid) {
          const { id, detail_list, business_no, business_name } = this.formData
          const formData = {
            DocModel: '',
            FormData: JSON.stringify({
              ...{ id, business_no, business_name, detail_list }
            })
          }
          this.saveLoading = true
          // 批量认领
          if (this.disTypes === 'batch') {
            const params = {
              ...{ ids: this.ids, business_no, business_name, detail_list }
            }
            this.saveClaim(params, BatchClaimSave)
            // 暂收款
          } else if (this.disTypes === 'temporaryReceipts') {
            this.saveClaim(formData, ReClaimSave)
            // 收款认领
          } else {
            this.saveClaim(formData, ClaimSave)
          }
        } else {
          this.$message({
            type: 'error',
            message: '请完善所有必填项'
          })
        }
      })
    },

    /**
     * @description: 保存通用方法
     */
    saveClaim(formData, apiCall) {
      apiCall({ ...formData })
        .then((response) => {
          if (+response.data.res_status_code === 0) {
            this.dialogAuditVisible = false
            this.$message({
              type: 'success',
              message: '保存成功'
            })
            this.$emit('submit')
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
        .finally(() => {
          this.saveLoading = false
        })
    },

    /**
     * @description: 业务类型变更
     */
    typeChange(val) {
      // 将对应name处理一下
      const list = []
      this.tmsBusinessTypeList.forEach((item) => {
        this.formData.business_no.forEach((v) => {
          if (item.code === v) {
            list.push(item.name)
          }
        })
      })
      this.$set(this.formData, 'business_name', list)
      this.getPayment('edit')
      if (this.formData.detail_list.length === 0) {
        this.addHandle()
      }
    },

    /**
     * @description: 默认新增一条数据
     */
    addHandle() {
      const obj = {
        uuid: createUuid(8, 16),
        receivables_item: '',
        receivables_amount: '',
        requiredList: []
      }
      if (this.formData.detail_list.length === 0) {
        obj.receivables_amount = this.detailObj.amount
        this.total_amount = this.detailObj.amount
      }
      this.formData.detail_list.push(obj)
    },

    /**
     * @description: 打开弹框
     */
    openHandle() {
      this.dialogAuditVisible = true
      // 获取表头数据
      this.getFieldList()
      this.detailsListLoading = true
      // 获取认领数据
      this.getClaim()
      // 批量认领，批量暂收款  获取总金额数
      if (this.disTypes === 'batch' || this.disTypes === 'receipts') {
        this.getTmsIncomeClaimTotal()
      }
    },

    /**
     * @description:  获取批量合计行数据
     */
    getTmsIncomeClaimTotal() {
      TmsIncomeClaimTotal(this.ids).then((response) => {
        if (+response.data.res_status_code === 0) {
          const { amount, count } = response.data.res_content
          this.amount_price = amount
          this.total_price = count
        }
      })
    },

    /**
     * @description:  获取明细列表数据
     */
    getClaim() {
      // 批量暂收款，默认其他款项
      if (this.disTypes === 'receipts') {
        this.$set(this.formData, 'business_no', ['SK078'])
        this.$set(this.formData, 'business_name', ['其他款项'])
        return
      }
      // 获取认领数据
      const params = {
        id: this.id
      }
      Claim(params)
        .then((response) => {
          if (+response.data.res_status_code === 0) {
            // 后端需要转义数据
            const obj = JSON.parse(response.data.res_content)
            obj.detail_list.forEach((item) => {
              item.uuid = createUuid(8, 16)
            })
            setTimeout(() => {
              this.$set(this.formData, 'business_no', obj.business_no)
              this.$set(this.formData, 'business_name', obj.business_name)
              this.$set(this.formData, 'detail_list', obj.detail_list)
              this.$set(this.formData, 'id', obj.id)
              const total_amount = this.formData.detail_list.reduce(
                (accumulator, currentValue) =>
                  accumulator + parseFloat(currentValue.receivables_amount),
                0
              )
              this.total_amount = total_amount.toFixed(2)
              // 获取款项下拉
              this.getPayment('detail')
            }, 300)
          }
        })
        .finally(() => {
          this.detailsListLoading = false
        })
    },

    /**
     * @description:  获取款项下拉
     */
    getPayment(type) {
      const params = {
        business_nos: this.formData.business_no
      }
      GetPaymentItems(params).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.paymentList = response.data.res_content
          if (type === 'edit') {
            this.filterate()
          }
        }
      })
    },

    /**
     * @description:  过滤款项
     */
    filterate() {
      // 将款项下拉数据源中不包含的款项数据清除掉
      this.formData.detail_list.forEach((item) => {
        const staus = this.paymentList.find(
          (v) => v.code === item.receivables_item
        )
        if (!staus) {
          item.receivables_item = '';
          item.receivables_item_name = '';
          item.requiredList = [];
        }
      })
    },

    /**
     * @description:  获取表头
     */
    getFieldList() {
      GetUserListField({
        function_method: 'GetClaimDetailsListAll'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          // 开始配置数据源
          const { field_list } = response.data.res_content
          // 批量认领:过滤掉操作和金额列
          if (this.disTypes === 'batch') {
            const list = response.data.res_content.field_list.filter(
              (v) =>
                v.field_code !== 'action' &&
                v.field_code !== 'receivables_amount'
            )
            this.$set(this.detailsFieldConf, 'field_list', list)
          } else {
            this.$set(this, 'detailsFieldConf', response.data.res_content)
          }
          this.detailsFieldCode(field_list)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description:  获取表头
     */
    detailsFieldCode(field_list) {
      const params = {
        caculate_item: ''
      }
      GetRequiredFields(params).then((response) => {
        if (+response.data.res_status_code === 0) {
          // 开始处理数据
          const result = field_list.map((item) => ({
            ...item,
            ...response.data.res_content.find(
              (element) => element.field_code === item.field_code
            )
          }))
          // 批量认领清除掉操作和金额列
          this.$set(this, 'detailsFieldList', result)
        }
      })
    },

    /**
     * @description:  款项变更
     */
    paymentChange(row) {
      // 调用接口获取必填的数据
      if (row.receivables_item) {
        const params = {
          caculate_item: row.receivables_item
        }
        GetRequiredFields(params).then((response) => {
          if (+response.data.res_status_code === 0) {
            const requiredFields = response.data.res_content
              .filter((item) => item.is_required)
              .map((item) => item.field_code)
            this.$set(row, 'requiredList', requiredFields)
             // 手动触发表单验证更新
            this.$nextTick(() => {
              this.$refs.formSlots && this.$refs.formSlots.validate();
            });
          }
        })
        // 获取当前行必填
        // 获取款项对应文本
        const findItem = this.paymentList.find(
          (item) => item.code === row.receivables_item
        )
        if (findItem) {
          this.$set(row, 'receivables_item_name', findItem.name)
        }
      } else {
        this.$set(row, 'requiredList', [])
      }
    },

    /**
     * @description:  删除
     */
    deleteHandle(row, index) {
      const list = this.formData.detail_list.filter((v) => v.uuid !== row.uuid)
      this.$set(this.formData, 'detail_list', list)
      if (this.formData.detail_list.length === 0) {
        this.addHandle()
      }
    },

    /**
     * @description 动态下拉搜索项处理
     * @param {string} filed_code - 字段代码
     * @param {Object} row - 当前行数据对象
     */
    selectChange(filed_code, row) {
      const key = `${row.uuid}_${filed_code}`
      const name_key = filed_code.replace('_no', '_name')

      if (row[filed_code]) {
        const findItem = this.selectObj[key].find(
          (item) => item['strValue'] === row[filed_code]
        )
        if (findItem) {
          this.$set(row, name_key, findItem.strKey)
          // 人员档案和部门关联，选择后自动获取部门
           this.handlePersonnel(filed_code,row,findItem.strKey)
        }

        // 店铺编号 选择后自动获取认领数据
        this.handleShopNo(filed_code,row)

        // 银行账号 选择后自动获取认领数据
        this.handleBankAccountNo(filed_code,row)
        
      } else {
        this.$set(row, name_key, '')
      }
    },

    // 处理店铺
    handleShopNo(filed_code,row) {
      if (filed_code === 'shop_no') {
        const params = { shopNo: row[filed_code] }
        GetClaimByShopNo(params).then((response) => {
          this.handleResponse(response, row, row.requiredList)
        })
      }
    },

    // 处理银行账号
    handleBankAccountNo(filed_code,row) {
      if (filed_code === 'bank_account_no') {
        const params = {
          queryName: 'ReceivableRecordsNCShopByAlipayId',
          docModel: 'ReceivableRecords',
          query: { bank_account_no: row[filed_code] }
        }
        GetShopByBankNo(params).then((response) => {
          if (+response.data.res_status_code === 0) {
            const { info } = response.data.res_content
            if (info && Object.keys(info).length > 0) {
              const list = deepClone(Object.keys(info))
              list.forEach((v) => {
                const name_key = v.replace('_no', '_name')
                if (info[v] || info[name_key]) {
                  this.$set(row, v, info[v])
                  this.$set(row, name_key, info[name_key])
                }
              })

              const params = { shopNo: info['shop_no'] }
              GetClaimByShopNo(params).then((response) => {
                this.handleResponse(response, row, row.requiredList)
              })
            }
          }
        })
      }
    },

    // 人员档案和部门关联
    handlePersonnel(filed_code,row,name) {
      if (filed_code === 'pf_no') {
        const queryData = {
        DocModel: 'BaseDataQuery',
        queryName: '部门',
        Query: {
          key: name
        }
      }
      const params = {
        module: 'nc',
        params: { ...queryData }
      }
      FormApis.GetDocumentById({
        ...params
      }).then(response => {
        if (response.data.res_status_code === '0') {
          const res = response.data.res_content.info
          // 将部门编号和部门名称赋值给当前行department_no  department_name
          this.$set(row, 'department_no', res.code)
          this.$set(row, 'department_name', res.name)
        } else {
          this.$message.error(res.data.res_message)
          this.detailLoading = false
        }
      })
      }
    },

    /**
     * @description 处理响应数据并更新行数据
     * @param {Object} response - API响应数据
     * @param {Object} row - 当前行数据对象
     * @param {Array} requiredList - 需要更新的字段列表
     */
    handleResponse(response, row, requiredList) {
      if (+response.data.res_status_code === 0) {
        const obj = response.data.res_content
        if (requiredList && requiredList.length > 0) {
          const list = deepClone(requiredList)
          list.forEach((v) => {
            const name_key = v.replace('_no', '_name')
            if (obj[v] || obj[name_key]) {
              this.$set(row, v, obj[v])
              this.$set(row, name_key, obj[name_key])
            }
          })
        }
      }
    },

    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteMethod(query, item, row) {
      if (query) {
        this.GetGoodsList(query, item, row)
      } else {
        const key = `${row.uuid}_${item.field_code}`
        this.$set(this.selectObj, key, [])
      }
    },

    GetGoodsList: debounce(async function(query, item, row) {
      try {
        const res = await EexcuteDataSource({
          data_source_code: item.code_type,
          keyword_value: query || ''
        })
        if (+res.data.res_status_code === 0) {
          const key = `${row.uuid}_${item.field_code}`
          this.$set(this.selectObj, key, res.data.res_content)
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500)
  }
}
</script>

<style lang="scss" scoped>
/deep/.el-table .el-table__body .el-table__cell {
  padding: 1px 0px !important;
  height: 31px;
}
.hover-div {
  height: 31px;
  transition: background-color 0.3s, opacity 0.3s;
  span {
    height: 16px;
    line-height: 16px;
    display: inline-block;
  }
}
.hover-div:hover {
  background-color: #f5f5f5; /* 或任何其他颜色 */
  opacity: 0.9; /* 调整透明度 */
}
.required-field::before {
  content: "*";
  color: #f56c6c;
  position: absolute;
  z-index: 2;
  top: 10px;
  left: 12px;
}
.required-span::before {
  content: "*";
  color: #f56c6c;
  position: absolute;
  z-index: 2;
  top: 8px;
  left: 0px;
}
.delete {
  margin-left: 10px;
  /deep/.el-icon-minus:before {
    color: red;
    font-size: 16px;
  }
}
.edit {
  /deep/.el-icon-plus:before {
    color: #4d939f;
    font-size: 16px;
  }
}
.amount {
  display: flex;
  justify-content: center;
  flex-direction: column;
  margin-top: 5px;
}
.batch {
  margin-top: -40px;
  margin-left: 120px;
  margin-bottom: 30px;
  color: #d9001b;
}
.mgl12 {
  margin-left: 12px;
}
</style>
