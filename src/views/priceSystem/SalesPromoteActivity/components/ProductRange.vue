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
          <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
        </el-button>
        <el-button
          v-waves
          class="filter-item hasIcon-btn"
          round
          type="default"
          icon="el-icon-plus"
          @click="referenceDocuments()"
        >添加货品</el-button>
      </el-col>
    </el-row>
    <CommonTable
      ref="table"
      :height="200"
      :list="formdata.detail_list"
      :total="0"
      :list-loading="listLoading"
      :selection="flagType !== 3"
      :field-conf="fieldConf"
      @getSelectionData="getSelectionData"
      @refresh="getList"
    />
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
// 表头
import { GetUserListField } from '@/api/erpCommon'
export default {
  name: 'Detail',
  components: {
    CommonTable,
    MultipleSelectPop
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
      fieldConf: {},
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
      transferObject: {},
      customerCodeList: []
    }
  },
  created() {
    if (this.flagType !== 1) {
      this.getList()
    }
    this.getFieldList()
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

    getFieldList() {
      this.loading = true
      GetUserListField({
        function_method: 'SalesPromoteActivityGoodsDetailList'
      }).then(response => {
        if (Number(response.data.res_status_code) === 0) {
          // 处理返回的字段配置
          this.fieldConf = response.data.res_content
          const list = response.data.res_content.field_list.filter(item => {
            return item.field_code !== 'gift_num'
          })
          this.fieldConf.field_list = list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).finally(() => {
        this.loading = false
      })
    },

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    async getList() {
      const params = {
        module: 'sales',
        docModel: 'SalesPromoteActivity',
        queryName: 'SalesPromoteActivityGoodsDetailList',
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
        this.$set(this.formdata, 'detail_list', res)
        this.$emit('update:detailList', res)
      }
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
    getProductList() {
      return this.formdata.detail_list
    }
  }
}
</script>
<style lang='scss' scoped>
/deep/.el-input-group__append,
.el-input-group__prepend {
  padding: 0 2px !important;
}
</style>
