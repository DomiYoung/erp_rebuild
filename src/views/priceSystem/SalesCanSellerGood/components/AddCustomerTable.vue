<template>
  <div>
    <el-row v-if="flagType !== 3" class="mg_bom_10">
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
        <el-button
          v-waves
          class="filter-item hasIcon-btn"
          round
          type="default"
          icon="el-icon-plus"
          @click="referenceDocuments('customer')"
        >添加客户</el-button>
        <el-button
          v-waves
          class="filter-item hasIcon-btn"
          round
          type="default"
          icon="el-icon-plus"
          @click="referenceDocuments('customer_category')"
        >添加客户分类</el-button>
        <el-button
          v-waves
          class="filter-item hasIcon-btn"
          round
          type="default"
          icon="el-icon-plus"
          @click="importData()"
        >导入</el-button>
      </el-col>
    </el-row>
    <el-form
      ref="tableSlots"
      :model="formdata"
      :show-message="false"
      :rules="rules"
      label-width="0px"
    >
      <CommonTable
        ref="table"
        :height="200"
        :list="formdata.detail_list"
        :total="0"
        :list-loading="listLoading"
        :selection="flagType !== 3"
        field-conf-method="GetAddCustomer"
        @getSelectionData="getSelectionData"
        @refresh="getList"
      >
        <!-- 客户分类|客户 -->
        <template slot="customer_code" slot-scope="scope">
          <span v-if="scope.row.customer_type === 1">
            {{ scope.row.sales_channel_name + ' - ' + scope.row.customer_category_name }}
            <span v-show="scope.row.customer_level_name">{{ ' - ' + scope.row.customer_level_name }}</span>
          </span>
          <span v-else>
            {{ scope.row.customer_code + ' ' + scope.row.seller_nickname }}
          </span>
        </template>
        <!-- 排除客户明细 -->
        <template slot="exclude_customer_list" slot-scope="scope">
          <span v-if="flagType === 3">{{
            scope.row.exclude_customer_name
          }}</span>
          <el-form-item
            v-else
            :prop="'detail_list.' + scope.index + '.exclude_customer_list'"
          >
            <el-select
              v-model="scope.row.exclude_customer_list"
              placeholder="请搜索"
              style="width: 100%;"
              :disabled="scope.row.customer_type === 2"
              multiple
              remote
              :remote-method="(query) => GetCustomerListForRemote(query, scope.index,scope.row)"
              filterable
            >
              <el-option
                v-for="item in customerListMap[scope.index] || []"
                :key="item.customer_code"
                :label="item.name"
                :value="item.customer_code"
              />
            </el-select>
          </el-form-item>
        </template>
        <!-- 备注 -->
        <template slot="remark" slot-scope="scope">
          <span v-if="flagType === 3">{{
            scope.row.remark
          }}</span>
          <el-form-item
            v-else
            :prop="'detail_list.' + scope.index + '.remark'"
            :rules="rules.remark"
          >
            <el-input
              v-model="scope.row.remark"
              v-trim
              class="text-right w100"
              placeholder="请输入"
              size="mini"
              type="textarea"
              maxlength="200"
              :rows="2"
              clearable
              autosize
            />
          </el-form-item>
        </template>
      </CommonTable>
    </el-form>
    <MultipleSelectPop
      ref="MultipleSelectPop"
      :dialog-title="dialogTitle[selectType]"
      :search-fields="searchFields[selectType]"
      :api-config="apiConfig[selectType]"
      :base-data-types="baseDataTypes"
      :initial-query="initialQuery[selectType]"
      :detail-list="formdata.detail_list"
      @select="selectHandle"
    />
    <!-- 导入模态框 -->
    <UploadTemplate
      ref="uploadTemplate"
      :template-code="templateCode"
      @submitFile="submitFile"
    />
  </div>
</template>

<script>
import { amountFormat, deepClone, parseTime, number_format } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { ImportCustomerCategorySeller } from '@/api/priceSystem'
// 选择弹框
import MultipleSelectPop from '@/components/MultipleSelectPop/index.vue'
// 上传模板
import UploadTemplate from '@/components/UploadTemplate'
export default {
  name: 'Detail',
  components: {
    CommonTable,
    MultipleSelectPop,
    UploadTemplate
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  data() {
    return {
      formdata: {
        'detail_list': [],
        'status': '',
        'delete_ids': ''
      },
      customerListMap: {}, // 存储每行的客户列表数据
      multipleSelection: [],
      subjectOrCustomersList: [],
      pickerOptions: '',
      module: 'sales',
      docModel: 'SalesCanSellerGood',
      flagType: +this.$route.query.type,
      baseInfo: {},
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除i
      type: '',
      rules: {
        exclude_customer_list: [{ required: true, message: '请选择客户', trigger: 'change' }]
      },
      selectType: 'customer', // 选择类型 customer | customer_category
      dialogTitle: {
        'customer': '选择客户',
        'customer_category': '选择客户分类'
      },
      searchFields: {
        'customer': [
          { prop: 'customer_code', label: '客户编码', type: 'input', remote: false, disabled: false },
          { prop: 'seller_nickname', label: '客户名称', type: 'input', remote: false, disabled: false },
          { prop: 'nc_customer_no', label: '主体NC编码', type: 'input', remote: false, disabled: false },
          { prop: 'customer_category_no', label: '客户分类', type: 'select', remote: true, remoteMethod: 'GetSalesCustomerCategory', remoteList: 'cateGoryList' },
          { prop: 'create_user_name', label: '创建人', type: 'input', remote: false, disabled: false },
          { prop: 'status', label: '客户状态', type: 'select', remote: false, disabled: false, codeType: 'BasicDataStatus' }
        ],
        'customer_category': [
          { prop: 'customer_category_name', label: '客户分类', type: 'input', remote: false, disabled: false },
          { prop: 'customer_level_name', label: '客户等级', type: 'input', remote: false, disabled: false }
        ]
      },
      apiConfig: {
        'customer': {
          module: 'sales',
          docModel: 'SalesCanSellerGood',
          queryName: 'GetSalesCanSellerGoodChooseCustomer'
        },
        'customer_category': {
          module: 'sales',
          docModel: 'SalesCanSellerGood',
          queryName: 'GetSalesCanSellerGoodChooseCategory'
        }
      },
      baseDataTypes: 'BasicDataStatus',
      initialQuery: {
        'customer': {},
        'customer_category': {}
      },
      pickerOptionsStart: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7 // 当天及未来不可选
        }
      },
      templateCode: 'CanSellerGoodsCategory',
      transferObject: {},
      customerCodeList: []
    }
  },
  created() {
    if (this.flagType !== 1) {
      this.getList()
    }
  },
  methods: {
    amountFormat,
    deepClone,
    parseTime,
    number_format,

    /**
     * @description: 表格多选
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    async getList() {
      const params = {
        module: 'sales',
        docModel: 'SalesCanSellerGood',
        queryName: 'GetSalesCanSellerGoodCustomerDetail',
        query: {
          id: this.$route.query.id
        },
        page_no: 1,
        page_size: 999
      }
      const res = await this.GetPageList(params)
      if (res) {
        // 复制的时候，初始化行状态
        if (this.flagType === 4) {
          res.forEach((item) => {
            item.status_name = ''
          })
        }
        const data = this.dataHandle(res)
        this.$set(this.formdata, 'detail_list', data)
        this.$emit('update:detailList', res)
      }
    },

    // 处理数据
    dataHandle(res) {
      // 排除客户明细处理
      res.forEach((item) => {
        // 初始化客户列表

        if (Array.isArray(item.exclude_customer_list)) {
          // 处理回显数据源
          const list = item.exclude_customer_list.map(customer => {
            return { customer_code: customer.customer_code, name: customer.customer_code + ' ' + customer.seller_nickname }
          })
          // 如果没有客户列表数据，则初始化为空数组
          this.$set(this.customerListMap, item.line_no - 1, list)
          // 初始化详情显示字段
          item.exclude_customer_name = item.exclude_customer_list.map(customer => customer.customer_code + ' ' + customer.seller_nickname).join(', ')
          // 将 exclude_customer_list 转换为 customer_code 数组
          item.exclude_customer_list = item.exclude_customer_list.map(customer => customer.customer_code)
        }
      })
      return res
    },

    /**
     * @description: 提醒框切换导致的明细表删除，需要记录ids
     * @param {type}
     * @return {type}
     */
    deleteldHandle() {
      const status = this.formdata.detail_list.every((v) => v.id === 0)
      if (!status && this.flagType === 2) {
        this.deleteIds = []
        this.formdata.detail_list.forEach((element) => {
          if (element.id !== 0) {
            this.deleteIds.push(element.id)
          }
        })
        this.slotDelIds = this.deleteIds.join(',')
      }
    },

    // 客户远程搜索
    async GetCustomerListForRemote(query, rowIndex, row) {
      // 获取品牌数据
      const params = {
        module: 'sales',
        docModel: 'SalesCanSellerGood',
        queryName: 'GetSalesCanSellerGoodChooseCustomer',
        Query: {
          seller_nickname: query,
          customer_category_no: row.customer_category_no
        }
      }
      const res_content = await this.GetPageTurnList(params)
      if (res_content) {
        // 处理数据 name =  customer_code  + seller_nickname
        res_content.data_list.forEach((item) => {
          item.name = item.customer_code + ' ' + item.seller_nickname
        })
        this.$set(this.customerListMap, rowIndex, res_content.data_list)
      }
    },

    /**
     * @description: 选中输入框内容
     * @param {*} i
     * @return {*}
     */
    focus(event) {
      event.currentTarget.select()
    },

    /* @description: 导入确定按钮
     * @param {*} file_path
     * @return {*}
     */
    submitFile(file_path) {
      const params = {
        file_path: file_path
      }
      ImportCustomerCategorySeller(params).then(res => {
        if (res.data.res_status_code === '0') {
          // 清空当前数据
          this.$set(this.formdata, 'detail_list', [])

          // 处理导入的数据
          const importedData = this.dataHandle(res.data.res_content)
          importedData.forEach((item, index) => {
            item.id = 0
            item.line_no = index + 1
          })
          this.$set(this.formdata, 'detail_list', importedData)
          this.$message.success('导入成功')
          this.$refs.uploadTemplate.handleClose()
        } else {
          const { res_content } = res.data
          if (!res_content) return this.$message.error(res.data.res_message)
          const errorMessage = '<span>' + res_content.map(item => {
            const rows = item.row_list.map(row => `第${row}行`).join('、')
            return `${rows}，${item.type_name}`
          }).join('<br/>') + '</span>'
          this.$message.error({
            dangerouslyUseHTMLString: true,
            message: errorMessage
          })
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        }
      }).catch(() => {
        this.$message.error('导入失败')
      })
    },

    /**
     * @description: 引用货品选择确认弹框
     * @param {*} query
     * @return {*}
     */
    selectHandle(data, type) {
      const startIndex = this.formdata.detail_list.length
      data.forEach((item, index) => {
        // 将生效时间和失效时间与formdata的生效时间和失效时间进行赋值
        item.id = 0
        item.line_no = startIndex + index + 1
        item.customer_type = this.selectType === 'customer' ? 2 : 1
        // 为新行初始化空的客户列表
        this.$set(this.customerListMap, startIndex + index, [])
      })
      const list = type === 'upload' ? data : [
        ...this.formdata.detail_list,
        ...data
      ]
      this.$set(this.formdata, 'detail_list', list)
      this.$emit('update:detailList', list)
    },

    /**
     * @description:  打开引用系统账户弹框
     * @param {type}
     * @return {type}
     */
    referenceDocuments(val) {
      this.selectType = val
      this.initialClearSelectPop()
      this.$refs.MultipleSelectPop.handleOpen()
    },

    initialClearSelectPop() {
      // 客户过滤项处理
      // 客户分类过滤项处理
      const customerCodes = []
      const customerCategoryNos = []

      if (this.formdata.detail_list && this.formdata.detail_list.length > 0) {
        this.formdata.detail_list.forEach(item => {
          if (item.customer_code) {
            customerCodes.push(item.customer_code)
          }
          if (item.filter_key) {
            customerCategoryNos.push(item.filter_key)
          }
        })
      }

      this.initialQuery.customer.filter_ids = customerCodes.join(',')
      this.initialQuery.customer_category.filter_ids = customerCategoryNos.join(',')
    },
    /**
     * @description: 页面假删除
     */
    handleRemove() {
      this.formdata.detail_list.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },

    /**
     * @description: 删除事件
     * @param {*} indexArr
     */
    listRowDel(indexArr) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const list = this.formdata.detail_list
          const newList = []
          list.forEach((element, index) => {
            if (indexArr.indexOf(index) < 0) {
              newList.push(element)
            } else {
              if (element.id !== 0 && this.flagType === 2) {
                this.deleteIds.push(element.id)
              }
              // 删除对应行的客户列表数据
              this.$delete(this.customerListMap, index)
            }
          })
          // 重新整理索引
          newList.forEach((_, index) => {
            if (this.customerListMap[index + newList.length]) {
              this.$set(this.customerListMap, index, this.customerListMap[index + newList.length])
              this.$delete(this.customerListMap, index + newList.length)
            }
          })
          this.slotDelIds = this.deleteIds.join(',')
          this.$set(this.formdata, 'detail_list', newList)
          this.initialClearSelectPop()
          this.$emit('update:detailList', newList)
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    /**
     * @description: 导入模态框打开
     * @param {type}
     * @return {type}
     */
    importData() {
      // 提示会清空数据
      const length = this.formdata.detail_list.length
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

    /**
     * @description: 明细表格必填校验
     */
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate((valid) => {
          if (valid) {
            // 如果没有数据，需要提示
            if (this.formdata.detail_list.length === 0) {
              return this.$message.error('请选择客户|客户分类')
            }
            // 如果数据大于200条，需要提示
            if (this.formdata.detail_list.length > 200) {
              return this.$message.error('客户|客户分类数量不能超过200条')
            }

            // 客户 客户分类 品牌 相同的时候，提示不能重复，提示第几行数据重复
            const uniqueKeys = ['customer_code', 'brand_code', 'customer_category_no']
            const uniqueMap = new Map()
            const duplicateLines = []

            this.formdata.detail_list.forEach((item, index) => {
              const uniqueKey = uniqueKeys.map((key) => item[key]).join('|')
              if (uniqueMap.has(uniqueKey)) {
                // 记录当前重复项的行号和之前重复项的行号
                const previousLine = uniqueMap.get(uniqueKey).line
                duplicateLines.push({
                  currentLine: index + 1,
                  previousLine: previousLine
                })
              } else {
                uniqueMap.set(uniqueKey, {
                  item: item,
                  line: index + 1
                })
              }
            })

            if (duplicateLines.length > 0) {
              const duplicateMessages = duplicateLines.map(duplicate =>
                `第${duplicate.currentLine}行与第${duplicate.previousLine}行`
              )
              return this.$message.error(`发现重复数据：${duplicateMessages.join('、')}，请检查客户/客户分类/品牌组合`)
            }

            const list = deepClone(this.formdata.detail_list)
            // 处理exclude_customer_list= ['123','456'] exclude_customer_list = [{customer_code:'123'},{customer_code:'456'}]
            list.forEach((item) => {
              if (Array.isArray(item.exclude_customer_list)) {
                item.exclude_customer_list = item.exclude_customer_list.map(customer_code => ({ customer_code }))
              }
            })

            resolve({
              type: 'table',
              valid: true,
              tableData: list
            })
          } else {
            reject({
              valid: false,
              message: '客户明细校验不通过'
            })
          }
        })
      })
    },

    clearTable() {
      this.$set(this.formdata, 'detail_list', [])
      this.$emit('update:detailList', [])
      this.multipleSelection = []
      this.customerListMap = {}
      this.initialQuery = {
        'customer': {},
        'customer_category': {}
      }
    }
  }
}
</script>
<style lang='scss' scoped>
 /deep/.el-input-group__append, .el-input-group__prepend{
    padding: 0 2px !important;
  }
</style>

