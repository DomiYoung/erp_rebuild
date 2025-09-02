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
          @click="handleRefresh()"
        >刷新关联</el-button>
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
        field-conf-method="GetSellerContractList"
      />
    </el-form>
  </div>
</template>

<script>
import { amountFormat, deepClone, parseTime, number_format } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
export default {
  name: 'Detail',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  props: {
    companyList: {
      type: Array,
      default: () => []
    },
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
      module: 'sales',
      docModel: 'SalesCanSellerGood',
      flagType: +this.$route.query.type, // 1:新增 2:编辑 3:查看 4:复制
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除i
      type: '',
      transferObject: {},
      category_name: '',
      baseInfo: {
        fx_seller_category_name: []
      } // 下拉数据元
    }
  },
  computed: {
    // 页面地址
    isShowbtn() {
      return this.flagType !== 3 || this.operationType === 'edit'
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    amountFormat,
    deepClone,
    parseTime,
    number_format,
    async getInfo() {
      // 获取页面传递的参数
      // 获取下拉数据元
      this.baseInfo = await this.fetchBaseInfo('fx_seller_category_name')
      // 多个逗号拼接
      if (this.baseInfo && this.baseInfo['fx_seller_category_name']) {
        this.category_name = this.baseInfo['fx_seller_category_name'].map(item => item.value).join(',')
      }
    },

    handleRefresh() {
      // 获取所有nc_customer_no并用逗号拼接
      const partyNumbers = this.companyList.map(item => item.nc_customer_no).filter(Boolean)
      if (!partyNumbers.length) {
        this.$message.error('请选择主体信息')
        return
      }
      this.getList(partyNumbers.join(','), 'refresh')
    },

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    async getList(partyNumber = '', type) {
      this.listLoading = true
      try {
        const params = {
          module: 'erp',
          docModel: 'FxSellerModule',
          queryName: 'GetSellerContractList',
          query: {
            party_number: partyNumber,
            category_name: this.category_name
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
          type === 'refresh' && this.$message({
            type: 'success',
            message: '刷新关联成功'
          })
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
            list.push(item.wdt_goods_no)
          })
          const wdt_goods_no_ids = list.join(',')
          this.initialQuery.filter_ids = wdt_goods_no_ids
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
    }
  }
}
</script>
<style lang='scss' scoped>
 /deep/.el-input-group__append, .el-input-group__prepend{
    padding: 0 2px !important;
  }
</style>

