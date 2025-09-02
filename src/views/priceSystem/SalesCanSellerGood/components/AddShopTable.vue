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
          @click="referenceDocuments()"
        >添加货品</el-button>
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
        :field-conf="detailsFieldConf"
        @getSelectionData="getSelectionData"
        @refresh="getList"
      >
        <!-- 变更类型 -->
        <template slot="change_type" slot-scope="scope">
          <span v-if="flagType === 3">{{ scope.row.change_name }}</span>
          <el-form-item
            v-else
            :prop="'detail_list.' + scope.index + '.change_type'"
            :rules="rules.change_type"
          >
            <el-select
              v-model="scope.row.change_type"
              placeholder="请选择"
              clearable
              class="w100"
            >
              <el-option
                v-for="item in sell_change_type"
                :key="+item.value"
                :label="item.name"
                :value="+item.value"
              />
            </el-select>
          </el-form-item>
        </template>
        <!-- 客户名称 -->
        <template slot="customer_code" slot-scope="scope">
          <span v-if="flagType === 3">{{ scope.row.customer_code }} {{ scope.row.seller_nickname }}</span>
          <el-form-item
            v-else
            :prop="'detail_list.' + scope.index + '.customer_code'"
            :rules="rules.customer_code"
          >
            <el-select
              v-model="scope.row.customer_code"
              placeholder="请搜索"
              style="width: 100%;"
              remote
              :remote-method="(query) => GetCustomerListForRemote(query, scope.index)"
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
      :dialog-title="'选择货品'"
      :search-fields="searchFields"
      :api-config="apiConfig"
      :base-data-types="baseDataTypes"
      :initial-query="initialQuery"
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
import { ImportGoodsSeller, ImportCustomerCanGoodsSeller } from '@/api/priceSystem'
// 选择弹框
import MultipleSelectPop from '@/components/MultipleSelectPop/index.vue'
// 上传模板
import UploadTemplate from '@/components/UploadTemplate'
import { GetUserListField } from '@/api/erpCommon'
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
      sell_change_type: [],
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除i
      type: '',
      rules: {
        customer_code: [{ required: true, message: '请选择客户', trigger: 'change' }]
      },
      searchFields: [
        { prop: 'brand_code', label: '品牌', type: 'select', remote: true, remoteMethod: 'GetBrandListForRemote', remoteList: 'brandList' },
        { prop: 'wdt_goods_no', label: '货品编码', type: 'input', remote: false, disabled: false },
        { prop: 'goods_name', label: '货品名称', type: 'input', remote: false, disabled: false },
        { prop: 'spu_no', label: 'SPU编码', type: 'input', remote: false, disabled: false },
        { prop: 'spu_name', label: 'SPU名称', type: 'input', remote: false, disabled: false },
        { prop: 'goods_stage', label: '货品阶段', type: 'select', remote: false, disabled: false, codeType: 'goods_stage' }
      ],
      apiConfig: {
        module: 'sales',
        docModel: 'SalesSuggestRetailPrice',
        queryName: 'GetSuggestRetailPriceChooseGoods'
      },
      baseDataTypes: 'goods_stage',
      initialQuery: {},
      pickerOptionsStart: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7 // 当天及未来不可选
        }
      },
      templateCode: 'CanSellerGoods',
      transferObject: {},
      customerCodeList: [],
      detailsFieldConf: {},
      businessType: 1
    }
  },
  created() {
    this.getInfo()
    this.getFieldList()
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
     * @description:  获取表头
     */
    getFieldList() {
      GetUserListField({
        function_method: 'GetAddShop'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.detailsFieldConf = response.data.res_content
          this.businessTypeHandle(this.businessType)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 表头处理
    businessTypeHandle(data) {
      this.businessType = data
      this.templateCode = data === 2 ? 'CanSellerGoodsCustomer' : 'CanSellerGoods'
      this.detailsFieldConf && this.detailsFieldConf.field_list && this.detailsFieldConf.field_list.forEach((item) => {
        if (item.field_code === 'customer_code') {
          item.is_show = data === 2 ? 1 : 0
        }
      })
      this.$set(this, 'detailsFieldConf', this.detailsFieldConf)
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
        queryName: 'GetSalesCanSellerGoodGoodsDetail',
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
        // 下拉数据源处理customerListMap
        res.forEach((item, index) => {
          // 初始化每行的客户列表
          if (item.customer_code) {
            const list = [{
              customer_code: item.customer_code,
              name: item.customer_code + ' ' + item.seller_nickname
            }]
            this.$set(this.customerListMap, index, list)
          }
          // 初始化change_name
          const changeObj = this.sell_change_type.find(change => +change.value === item.change_type)
          item.change_name = changeObj ? changeObj.name : ''
        })
        this.$set(this.formdata, 'detail_list', res)
        this.$emit('update:detailList', res)
      }
    },

    /**
     * @description: 基础数据源下拉数据
     * @param {type}
     * @return {type}
     */
    async getInfo() {
      // 获取商品类别
      const list = await this.fetchBaseInfo('sell_change_type') || {} // 使用混入方法并处理返回结果
      // 过滤掉value === '3' 的数据
      this.sell_change_type = list.sell_change_type.filter(item => item.value !== '3')
    },

    // 客户远程搜索
    async GetCustomerListForRemote(query, rowIndex) {
      const params = {
        module: 'sales',
        docModel: 'SalesCanSellerGood',
        queryName: 'GetSalesCanSellerGoodChooseCustomer',
        Query: {
          seller_nickname: query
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
      const api = this.businessType === 2 ? ImportCustomerCanGoodsSeller : ImportGoodsSeller
      api(params).then(res => {
        if (res.data.res_status_code === '0') {
          // 清空当前数据
          this.$set(this.formdata, 'detail_list', [])

          // 处理导入的数据
          const importedData = res.data.res_content || []
          this.selectHandle(importedData, 'upload')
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
        item.change_type = 1
        // 为新行初始化空的客户列表
        if (item.customer_code) {
          const list = [{
            customer_code: item.customer_code,
            name: item.customer_code + ' ' + item.seller_nickname
          }]
          this.$set(this.customerListMap, startIndex + index, list)
        }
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
      this.initialClearSelectPop()
      this.$refs.MultipleSelectPop.handleOpen()
    },

    initialClearSelectPop() {
      if (this.businessType !== 2) {
        const list = []
        // 过滤已经选择的数据
        if (this.formdata.detail_list && this.formdata.detail_list.length > 0) {
          this.formdata.detail_list.forEach((item) => {
            list.push(item.wdt_goods_no)
          })
          const wdt_goods_no_ids = list.join(',')
          this.initialQuery.filter_ids = wdt_goods_no_ids
        } else {
          this.initialQuery.filter_ids = ''
        }
      }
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
              return this.$message.error('请选择货品')
            }
            // 如果数据大于200条，需要提示
            if (this.formdata.detail_list.length > 200) {
              return this.$message.error('货品数量不能超过200条')
            }

            // 检查重复数据
            const uniqueMap = new Map()
            const duplicateLines = []
            let hasCustomerCode = false

            this.formdata.detail_list.forEach((item, index) => {
              // 记录是否存在客户编码
              hasCustomerCode = hasCustomerCode || !!item.customer_code
              // 根据是否有客户编码构建唯一键
              const uniqueKey = item.customer_code
                ? `${item.wdt_goods_no}_${item.customer_code}`
                : item.wdt_goods_no

              if (uniqueMap.has(uniqueKey)) {
                // 记录当前重复项的行号和之前重复项的行号
                const previousLine = uniqueMap.get(uniqueKey).line
                const previousItem = uniqueMap.get(uniqueKey).item

                // 当存在客户编码时，只有当客户编码也相同才算重复
                if (!item.customer_code || (item.customer_code && item.customer_code === previousItem.customer_code)) {
                  duplicateLines.push({
                    currentLine: index + 1,
                    previousLine: previousLine
                  })
                }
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
              const errorMsg = hasCustomerCode
                ? `发现相同客户下重复数据：${duplicateMessages.join('、')}，请检查货品编码`
                : `发现重复数据：${duplicateMessages.join('、')}，请检查货品编码`
              return this.$message.error(errorMsg)
            }

            resolve({
              type: 'table',
              valid: true,
              tableData: this.formdata.detail_list
            })
          } else {
            reject({
              valid: false,
              message: '货品明细校验不通过'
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
      this.initialQuery = {}
    }
  }
}
</script>
<style lang='scss' scoped>
 /deep/.el-input-group__append, .el-input-group__prepend{
    padding: 0 2px !important;
  }
</style>

