<template>
  <div>
    <el-row v-if="isShowbtn" class="mg_bom_10">
      <el-col :span="14">
        <el-button
          v-waves
          class="filter-item hasIcon-btn"
          round
          type="default"
          icon="el-icon-plus"
          @click="referenceDocuments()"
        >关联店铺</el-button>
      </el-col>
    </el-row>
    <el-form
      ref="tableSlots"
      :model="formdata"
      :show-message="false"
      label-width="0px"
    >
      <CommonTable
        ref="table"
        :min-height="100"
        :is-show-index="true"
        :list="formdata.detail_list"
        :total="0"
        :list-loading="listLoading"
        :field-conf="fieldConf"
      >
        <template slot="action" slot-scope="slotProps">
          <div v-if=" isShowbtn">
            <span class="cursor btncolor" @click="openRemove(slotProps.row)">
              移除
            </span>
          </div>
        </template>
      </CommonTable>
    </el-form>
    <MultipleSelectPop
      ref="MultipleSelectPop"
      :dialog-title="'选择店铺'"
      :search-fields="searchFields"
      :special-treatment="specialTreatment"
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
// 选择弹框
import MultipleSelectPop from '@/components/MultipleSelectPop/index.vue'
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
  props: {
    operationType: {
      type: String,
      default: ''
    }
  },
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
      searchFields: [
        { prop: 'shop_type', label: '店铺类型', type: 'select', remote: false, disabled: false, codeType: 'fx_shop_type' },
        { prop: 'shop_name', label: '店铺名称', type: 'input', remote: false, disabled: false },
        { prop: 'shop_code', label: '店铺编码', type: 'input', remote: false, disabled: false },
        { prop: 'update_user_name', label: '更新人', type: 'input', remote: false, disabled: false }
      ],
      apiConfig: {
        docModel: 'FxSellerShopModule',
        queryName: 'GetFxSellerShopList'
      },
      baseDataTypes: 'fx_shop_type',
      specialTreatment: true, // 特殊处理
      initialQuery: {
        status: 1
      },
      pickerOptionsStart: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7 // 当天及未来不可选
        }
      },
      transferObject: {},
      customerCodeList: [],
      businessType: 1,
      fieldConf: {},
      deleteList: [] // 删除的列表
    }
  },
  computed: {
    // 页面地址
    isShowbtn() {
      return this.flagType !== 3 || this.operationType === 'edit'
    }
  },
  watch: {
    isShowbtn: {
      handler(newVal) {
        if (this.fieldConf.field_list) {
          this.updateActionColumn()
        }
      }
    }
  },
  created() {
    this.getFieldList()
  },
  methods: {
    amountFormat,
    deepClone,
    parseTime,
    number_format,

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    async getList(id) {
      this.listLoading = true
      try {
        const params = {
          module: 'erp',
          docModel: 'FxSellerModule',
          queryName: 'GetSellerShopList',
          query: {
            id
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
        }
      } catch (error) {
        this.$message({
          type: 'error',
          message: error.message || '获取列表失败'
        })
      } finally {
        this.listLoading = false
      }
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
        item.change_type = 0

        // 为新行初始化空的客户列表
        this.$set(this.customerListMap, startIndex + index, [])
      })
      const list = [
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
      if (this.businessType !== 2) {
        const list = []
        // 过滤已经选择的数据
        if (this.formdata.detail_list && this.formdata.detail_list.length > 0) {
          this.formdata.detail_list.forEach((item) => {
            list.push(item.shop_code)
          })
          const shop_code_ids = list.join(',')
          this.initialQuery = {
            not_shop_code: shop_code_ids,
            status: 1
          }
        }
      }
      this.$refs.MultipleSelectPop.handleOpen()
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
          this.$emit('update:detailList', newList)
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    // 移除
    // 1. id=0，点击移除按钮，按照删除处理，直接删除掉这条数据
    // 2. id !== 0 ,点击移除按钮，将change_type = 1,不用删除数据
    // 移除
    openRemove(row) {
      this.$confirm('确认移除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const list = this.formdata.detail_list
          if (row.id === 0) {
            // 如果id为0，直接删除这条数据
            const newList = list.filter(item => item.line_no !== row.line_no)
            this.$set(this.formdata, 'detail_list', newList)
          } else {
            const index = list.findIndex(item => item.id === row.id)
            if (index !== -1) {
              this.$set(list[index], 'change_type', 1)
            }
            // 将删除的数据添加到delete_list中
            this.deleteList.push(row)
            const newList = list.filter(item => item.id !== row.id)
            this.$set(this.formdata, 'detail_list', newList)
          }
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

    // 更新操作列显示
    updateActionColumn() {
      const actionColumn = {
        'id': 0,
        'base_master_id': 0,
        'base_detail_id': 27566,
        'user_id': 0,
        'field_width': 100,
        'is_show': 1,
        'field_sort': 60,
        'update_time': '0001-01-01T00:00:00',
        'field_code': 'action',
        'field_name': '操作',
        'can_visible': 1,
        'text_align': 'left',
        'freeze_type': 'right',
        'field_type': 'string',
        'show_tooltip': 0,
        'is_slot': 1,
        'user_visible': 0,
        'is_sort': 1,
        'is_sum': 0,
        'memo': null,
        'field_input_type': null,
        'field_value_type': null,
        'field_data_value': null,
        'data_source_name': null
      }

      // 先移除已存在的action列
      this.fieldConf.field_list = this.fieldConf.field_list.filter(item => item.field_code !== 'action')

      // 根据isShowbtn决定是否添加action列
      if (this.isShowbtn) {
        this.fieldConf.field_list.push(actionColumn)
      }
    },

    // 处理删除列表
    handleDeleteList() {
      return [...this.formdata.detail_list, ...this.deleteList]
    },

    /**
     * @description:  获取表头
     */
    getFieldList() {
      GetUserListField({
        function_method: 'GetSellerShopList'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.fieldConf = response.data.res_content
          this.updateActionColumn()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>
<style lang='scss' scoped>
 /deep/.el-input-group__append, .el-input-group__prepend{
    padding: 0 2px !important;
  }
</style>

