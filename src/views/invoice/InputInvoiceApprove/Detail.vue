<!--
 * @Descripttion: 进项发票交接详情
 * @Author: etong
 * @Date: 2024-08-23 13:33:00
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-09-10 15:42:11
-->
<template>
  <div v-loading="loading">
    <CommonPage
      ref="commonPage"
      :slots-form-data="formData"
      :is-custom-back-path="true"
      :module-prop="modules"
      doc-model-prop="InputInvoiceApprove"
      custom-back-path="/invoice/InputInvoiceApprove"
      @getDocumentByIdData="getDocumentByIdData"
      @getDocumentPageListData="getDocumentPageListData"
    >
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :rules="rules"
          :model="formData"
          :disabled="flagType === 3"
          label-width="80px"
        >
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="店铺" prop="shop_no">
                <el-select
                  v-model="formData.shop_no"
                  clearable
                  filterable
                  placeholder="选择店铺"
                  class="w100"

                >
                  <el-option
                    v-for="item in shopList"
                    :key="item.shop_no"
                    :label="item.shop_name"
                    :value="item.shop_no"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="渠道" prop="channel">
                <el-select
                  v-model="formData.channel"
                  clearable
                  filterable
                  placeholder="选择渠道"
                  class="w100"
                  @change="getIncomeExpenseList($event,true)"
                >
                  <el-option
                    v-for="item in baseInfo.Channel"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="备注">
                <el-input v-trim v-model="formData.remark" clearable />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-form-item label="发票附件" prop="file_list">
              <UploadFile
                :files="formData.file_list"
                :version="2"
                :accepted-files="'.odf,.pdf,.png,.jpg'"
                :max-files="99"
                :is-allow="flagType<3"
                @changeFileList="changeFileList"
                @deleteFile="deleteFile"
              >
                <template slot="UploadFileSlots" slot-scope="UploadFileSlotsData" class="mt_05">
                  <span
                    :class="['mt_05','inline-block',UploadFileSlotsData.SlotsData.is_recognition===1?
                    'minuscolor':'colord9']">{{ UploadFileSlotsData.SlotsData.is_recognition_name }}</span>
                </template>
              </UploadFile>
            </el-form-item>
          </el-row>
        </el-form>
      </template>
      <template slot="tableItemsSlots">
        <el-row v-if="flagType !== 3" class="mg_bom_10">
          <el-button
            v-waves
            :disabled="!multipleSelection.length"
            class="filter-item"
            round
            type="default"
            icon="el-icon-plus"
            @click="handleAddRow()"
          >增加费用类型
          </el-button>
          <el-button
            v-waves
            :disabled="!multipleSelection.length"
            class="filter-item"
            round
            type="default"
            icon="el-icon-close"
            @click="handleRemove"
          >删除费用类型
          </el-button>
          <span class="fz-13">
            <i class="el-icon-warning orangeColor fz-ll" type="warning"></i>
            <span>AI识别发票后自动填充发票号码、金额！需手工</span>
            <span class="colord9">填写费用类型及费用所属期间！</span>
          </span>
        </el-row>
        <el-form ref="tableSlots" :model="addJsonForm" :show-message="false" label-width="0px">
          <CommonTable
            ref="commonTable"
            :list="addJsonForm.params"
            :total="0"
            :list-loading="detailsListLoading"
            :field-conf="detailsFieldConf"
            :is-show-index="true"
            :selection="+flagType!==3"
            :span-method="arraySpanMethod"
            :summary-method="summaryMethod"
            @getSelectionData="getSelectionData"
          >
            <!-- 发票验真 -->
            <template slot="is_true_status_name" slot-scope="scope">
              <span>
                {{ scope.row.is_true_status_name }}
              </span>
              <el-tooltip placement="top">
                <div slot="content">{{ scope.row.is_true_message }}</div>
                <i v-if="scope.row.is_true_status === 2" class="el-icon-question fz-l"></i>
              </el-tooltip>
            </template>
            <!-- 费用类型 -->
            <template slot="item_name" slot-scope="scope">
              <el-form-item :prop="'params.' + scope.index + '.item_no'" :rules="addJsonForm.addJsonRules.item_no">
                <el-select
                  v-model="scope.row.item_no"
                  clearable
                  filterable
                  placeholder="请选择"
                  class="w100">
                  <el-option v-for="item in costTypeList" :key="item.Key" :label="item.Value" :value="item.Key" />
                </el-select>
              </el-form-item>
            </template>
            <!-- 费用金额 -->
            <template slot="amount" slot-scope="scope">
              <el-form-item :prop="'params.' + scope.index + '.amount'" :rules="addJsonForm.addJsonRules.amount">
                <el-input-number
                  v-model="scope.row.amount"
                  :precision="2"
                  :controls="false"
                  placeholder="填写金额"
                  class="inputNum text-right w100"
                  @focus="focus"/>
              </el-form-item>
            </template>
            <!-- 费用所属期间 -->
            <template slot="payment_date_time" slot-scope="scope">
              <el-form-item :prop="'params.' + scope.index + '.payment_date_time'" :rules="addJsonForm.addJsonRules.payment_date_time">
                <el-date-picker
                  v-model="scope.row.payment_date_time"
                  type="month"
                  placeholder="选择月"
                  value-format="yyyy-MM"
                  format="yyyy-MM"
                  clearable
                  class="w100"/>
              </el-form-item>
            </template>
          </CommonTable>
        </el-form>
      </template>
    </CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import { GetShopByUser,
} from '@/api/common'
import { GetUserListField } from '@/api/erpCommon'
import { GetOCRCheckInfo, GetIncomeExpenseDropDownList } from '@/api/invoice/inputInvoiceApprove'
import waves from '@/directive/waves'
import CommonTable from '@/components/CommonTable'
import UploadFile from '@/components/UploadFile'
import { parseTime, sumAddClac, number_format } from '@/utils/index'
import commonMixin from '@/utils/mixins/commonMixin.js'

export default {
  name: 'InputInvoiceApproveDetail',
  components: {
    CommonPage,
    CommonTable,
    UploadFile,
  },
  directives: {
    waves,
  },
  mixins: [commonMixin],
  data() {
    const { query: { type }} = this.$route
    return {
      flagType: +type,
      loading: false,
      formData: {
        file_list: [],
        approve_status: 0,
      },
      shopList: [],
      modules: 'invoice',
      detailsFieldConf: {},
      detailsListLoading: false,
      detailstFunctionMethod: 'GetInputInvoiceDetailList.GetPageList',
      multipleSelection: [],
      costTypeList: [],
      baseInfo: {},
      rules: {
        shop_no: [
          { required: true, message: '请选择店铺名称', trigger: 'change' },
        ],
        channel: [
          { required: true, message: '请选择渠道', trigger: 'change' },
        ],
        file_list: [
          { required: true, message: '请选择发票附件', trigger: 'change' },
        ],
      },
      addJsonForm: {
        params: [],
        addJsonRules: {
          item_no: [
            { required: true, message: '', trigger: 'change' },
          ],
          amount: [
            { required: true, message: '', trigger: ['blur', 'change'] },
          ],
          payment_date_time: [
            { required: true, message: '', trigger: 'change' },
          ],
        },
      },
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     * commonMixin:
     * - fetchBaseInfo()  查询base数据源
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */
    parseTime,
    sumAddClac,
    number_format,
    /**
     * @description: 获取信息
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('Channel') || {} // 使用混入方法并处理返回结果
      GetShopByUser().then((res) => {
        const { res_status_code, res_content, res_message } = res.data
        if (res_status_code === '0') {
          this.shopList = res_content
        } else {
          this.$message({
            type: 'error',
            message: res_message,
          })
        }
      })
      GetUserListField({ function_method: this.detailstFunctionMethod }).then((res) => {
        const { res_status_code, res_content: { field_list }, res_message } = res.data
        if (res_status_code === '0') {
          this.formatFieldList(field_list)
        } else {
          this.$message({
            type: 'error',
            message: res_message,
          })
        }
      })
    },

    /**
     * @description: 获取详情数据后的回调函数
     * @param {*} data CommonPage组件的数据
     * @return {*}
     */
    getDocumentByIdData(data) {
      if (data && this.flagType > 1) {
        this.loading = true
        data.formValue.file_list = JSON.parse(data.formValue.file_list)
        this.$set(this, 'formData', Object.assign({}, data.formValue))
        this.getIncomeExpenseList(this.formData.channel, false)
        this.closeLoading()
      }
    },

    /**
     * @description: 获取详情明细列表数据后的回调函数
     * @param {*}
     * @return {*}
     */
    getDocumentPageListData(data) {
      if (data && this.flagType > 1) {
        this.detailsListLoading = true
        const list = data.list.map((item) => {
          return {
            ...item,
            payment_date_time: this.parseTime(item.payment_date_time, '{y}-{m}'),
          }
        })
        this.$set(this.addJsonForm, 'params', this.uniqueKeyGenerator(list))
        this.closeLoading()
      }
    },

    /**
     * @description: loading关闭函数
     */
    closeLoading() {
      this.$nextTick(() => {
        this.loading = !this.formData.id && !this.addJsonForm.params
        this.detailsListLoading = !this.addJsonForm.params
        this.$refs.formSlots.clearValidate()
      })
    },

    /**
     * @description: 文件上传回调
     * @param {*} file_list 文件列表
     * @return {*}
     */
    changeFileList(file_list) {
      if (file_list && file_list.length > 0) {
        this.getInvoiceInfo(file_list)
      }
    },

    /**
     * @description: 获取发票信息
     * @param {*} file_list 文件列表
     * @return {*}
     */
    getInvoiceInfo(uploadFilelist) {
      let invoice_url = ''
      const { file_list } = this.formData
      // 如果有上传的文件，且有识别结果的发票，只识别新增的发票
      if (file_list && file_list.length > 0) {
        const newFileList = file_list.map((item) => item.file_url)
        invoice_url = uploadFilelist.filter((item) => !newFileList.includes(item.file_url)).map((item) => item.file_url).join(',')
      } else {
        invoice_url = uploadFilelist.map((item) => item.file_url).join(',')
      }
      if (invoice_url) {
        GetOCRCheckInfo({
          invoice_url,
        }).then((res) => {
          const { res_status_code, res_content, res_message } = res.data
          if (res_status_code === '0') {
            this.formatInvoiceInfo(res_content, uploadFilelist)
          } else {
            this.$message({
              type: 'error',
              message: res_message,
            })
          }
        })
      }
    },

    /**
     * @description: 格式化发票信息
     * @param {*} invoiceList  发票列表
     * @param {*} uploadFilelist 当前页面全部的文件列表
     * @return {*}
     */
    formatInvoiceInfo(invoiceList, uploadFilelist) {
      const newFileList = uploadFilelist.map((fileItem) => {
        // 在 newArr 中查找与 fileItem.fileUrl 相同的 newItem
        const newItem = invoiceList.find((newItem) => fileItem.file_url === newItem.file_path)

        // 如果找到了相同的 newItem，则将 newItem 的 is_recognition_name 赋值给 fileItem
        if (newItem) {
          return {
            ...fileItem,
            is_recognition_name: newItem.is_recognition_name,
            is_recognition: newItem.is_recognition,
          }
        }
        return fileItem
      })
      this.$set(this.formData, 'file_list', newFileList) // 更新发票附件列表
      // 过滤识别成功的发票，添加到明细列表
      const newDetailList = invoiceList.filter((item) => item.is_recognition === 1)
      const newArr = [...this.addJsonForm.params, ...newDetailList]
      // 费用金额amount 根据“发票金额（元）” invoice_amount自动带出，并可手工编辑修改。
      newArr.forEach((item) => {
        item.amount = item.invoice_amount
      })

      this.$set(this.addJsonForm, 'params', this.uniqueKeyGenerator(newArr))
    },

    /**
     * @description: 附件删除回调事件
     * @param {*} item - 当前删除对象
     * @return {*}
     */
    deleteFile(item) {
      // 获取要删除的文件 URL
      const fileUrlToRemove = item.file_url

      // 过滤掉与要删除的文件 URL 相同的文件路径
      const detail_list = this.addJsonForm.params.filter((detail) => detail.file_path !== fileUrlToRemove)

      // 更新 this.addJsonForm.params，移除已删除的文件
      this.$set(this.addJsonForm, 'params', detail_list)
    },

    /**
     * @description: 勾选事件
     * @param {*} val - 勾选的列表数据
     * @return {*}
     */
    getSelectionData(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 增加行
     * @param {*}
     * @return {*}
     */
    handleAddRow() {
      if (this.multipleSelection.length > 1) {
        return this.$message.warning('只能选择一条数据进行操作')
      }
      const row = this.multipleSelection[0]

      if (row.detail_status === '1') {
        return this.$message.warning('只能选中自动识别的发票增加费用类型')
      }
      const initRow = {
        detail_status: '1',
        item_name: undefined,
        item_no: undefined,
        amount: undefined,
        payment_date_time: '',
      }
      const newRow = { ...row, ...initRow }
      this.addJsonForm.params.splice(row.uniqueKey, 0, newRow)
      this.$set(this.addJsonForm, 'params', this.uniqueKeyGenerator(this.addJsonForm.params)) // 重新赋值，触发视图更新
    },

    /**
     * @description: 对选中的明细列表进行删除
     * @param {type}
     * @return {type}
     */
    handleRemove() {
      const isTrueStatus = this.multipleSelection.some((item) => item.detail_status === '0')
      if (isTrueStatus) {
        return this.$message.warning('只能删除手动填写的费用类型')
      }
      const list = [...this.addJsonForm.params]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.multipleSelection.forEach((el) => {
            list.forEach((item, index) => {
              if (el.uniqueKey === item.uniqueKey) {
                list.splice(index, 1)
              }
            })
          })
          this.$set(this.addJsonForm, 'params', this.uniqueKeyGenerator(list))
        })
    },

    /**
     * @description: 根据渠道获取费用类型
     * @param {String} channel - 渠道value值
     * @param {String} isNeedClearItemno - 是否需要清空费用类型
     * @return {type}
     */
    getIncomeExpenseList(channel, isNeedClearItemno) {
      if (channel) {
        GetIncomeExpenseDropDownList({ channel }).then((res) => {
          const { res_status_code, res_content, res_message } = res.data
          if (res_status_code === '0') {
            this.$set(this, 'costTypeList', res_content)
          } else {
            this.$message.error(res_message)
          }
        })
      } else {
        this.$set(this, 'costTypeList', [])
      }
      isNeedClearItemno && this.clearDetailItemNo()
    },

    /**
     * @description: 清空费用类型
     * @param {type}
     * @return {type}
     */
    clearDetailItemNo() {
      const detail_list = this.addJsonForm.params.map((item) => {
        return {
          ...item,
          item_no: undefined,
        }
      })
      this.$set(this.addJsonForm, 'params', detail_list)
    },

    /**
     * @description: 选中输入框内容
     * @param {*} event
     * @return {*}
    */
    focus(event) {
      event.currentTarget.select()
    },

    /**
     * @description: 格式化字段列表
     * @param {*} initFieldList
     * @return {*}
     */
    formatFieldList(initFieldList) {
      let fieldList = [...initFieldList]
      // 详情时都是非插槽
      if (this.flagType === 3) {
        fieldList = fieldList.map((item) => ({ ...item, is_slot: 0 }))
      } else {
        // 编辑时插槽列
        fieldList = fieldList.map((item) => ['item_name', 'amount', 'payment_date_time'].includes(item.field_code) ? { ...item, is_slot: 1 } : item)
      }
      this.$set(this.detailsFieldConf, 'field_list', fieldList)
    },

    /**
     * @description: 为 detail_list 中的每个元素生成一个唯一的键，用于删除费用类型
     * @param {Array} detail_list - 需要生成唯一键的列表
     * @return {Array} - 生成唯一键后的新列表
     */
    uniqueKeyGenerator(detail_list) {
      const list = [...detail_list]
      list.forEach((el, index) => {
        el['uniqueKey'] = index + 1
      })
      return list
    },

    /**
     * @description: 根据特定条件合并表格单元格
     * @param {Object} param - 包含行、列和行索引的对象
     * @param {Object} param.row - 当前行数据
     * @param {Object} param.column - 当前列数据
     * @param {number} param.rowIndex - 当前行索引
     * @return {Array|boolean} - 返回合并后的列表或 false
     */
    arraySpanMethod({ row, column, rowIndex }) {
      const columnPropertyList = ['invoice_no', 'bill_type_name', 'invoice_date', 'company_name', 'output_name', 'is_true_status_name', 'invoice_amount', 'total_tax', 'tax_rate']
      const mergeList = this.getArrayMergeMethod(row, column, rowIndex, this.addJsonForm.params, columnPropertyList, 'file_path')
      return mergeList
    },

    /**
     * @description: 获取合并方法
     * @param {Object} row - 当前行数据
     * @param {Object} column - 当前列数据
     * @param {number} rowIndex - 当前行索引
     * @param {Array} detail_list - 详情列表
     * @param {Array} columnPropertyList - 需要合并的列
     * @param {string} uniqueKeyGenerator - 生成唯一键的方法
     * @return {Array|boolean} - 返回合并后的列表或 false
     */
    getArrayMergeMethod(row,
      column,
      rowIndex,
      detail_list,
      columnPropertyList,
      uniqueKeyGenerator) {
      if (!detail_list || detail_list.length === 0) return false
      // 检查当前列是否是需要合并的列
      if (columnPropertyList.includes(column.property)) {
        // 获取唯一键
        const getUniqueKey = (item) => {
          if (typeof uniqueKeyGenerator === 'function') {
            return uniqueKeyGenerator(item)
          }
          return item[uniqueKeyGenerator]
        }

        const currentUniqueKey = getUniqueKey(row)

        // 如果不是第一行，并且前一行的与当前行相同，进行行合并
        if (rowIndex !== 0) {
          const prevRow = detail_list[rowIndex - 1]
          if (prevRow && getUniqueKey(prevRow) === currentUniqueKey) {
            return [0, 0] // 当前行应该被合并
          }
        }
        let span = 1
        for (let i = rowIndex + 1; i < detail_list.length; i++) {
          // 如果下一行的唯一键与当前行相同，增加 span
          if (getUniqueKey(detail_list[i]) === currentUniqueKey) {
            span++ // 计算跨越的行数
          } else {
            break
          }
        }
        return [span, 1]
      }
      return [1, 1] // 其他列不合并
    },

    /**
     * @description: 合计方法
     * @param {Object} param - 包含列和数据的对象
     * @param {Array} param.columns - 列数据
     * @param {Array} param.data - 数据
     * @return {Array} - 返回合计后的列表
     */
    summaryMethod(param) {
      const {
        columns,
        data,
      } = param
      const sums = []
      const values = {
        invoice_amount: [],
        total_tax: [],
        amount: [],
      }
      // 提取唯一发票
      const uniqueInvoices = Array.from(
        data.reduce((map, invoice) => {
          if (!map.has(invoice.invoice_no)) {
            map.set(invoice.invoice_no, invoice)
          }
          return map
        }, new Map()).values()
      )

      // 提取所需的值
      values.invoice_amount = uniqueInvoices.map((item) => Number(item.invoice_amount))
      values.total_tax = uniqueInvoices.map((item) => Number(item.total_tax))
      values.amount = data.map((item) => Number(item.amount))
      // 遍历列并计算合计值
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        const property = column.property
        if (values[property]) {
          sums[index] = this.number_format(this.sumAddClac(values[property]))
        }
      })

      return sums
    },

    /**
   * @description: formItemsSlots表单校验
   * @param {type}
   * @return {type}
   */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate((valid) => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.formData)
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp,
            })
          } else {
            reject({
              valid: false,
              message: '表单校验不通过',
            })
            this.$message.warning('表单校验不通过')
          }
        })
      })
    },

    /**
   * @description: tableSlots表格校验
   * @param {type}
   * @return {type}
   */
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate((valid) => {
          if (valid) {
            const testTableDataCp = Object.assign([], this.addJsonForm['params'])
            resolve({
              type: 'table',
              valid,
              tableData: testTableDataCp,
            })
          } else {
            reject({
              valid: false,
              message: '表格校验不通过',
            })
            this.$message.warning('表格校验不通过')
          }
        })
      })
    },
  },
}
</script>
