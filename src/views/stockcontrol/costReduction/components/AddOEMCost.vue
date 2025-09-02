<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="添加代工费" width="950px" top="10vh">
    <div class="filter-container">
      <el-select v-model="ProvideList" multiple clearable style="width: 300px;" placeholder="委外商" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in ProvideListData" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
      </el-select>

      <el-select v-model="listQuery.brand_code" :remote-method="remoteBrand" clearable style="width: 150px;" placeholder="品牌" remote filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>

      <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="请输入商品编码" clearable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="请输入商品名称" clearable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <div class="mg_bom_10">
      <el-button>已选择{{ multipleSelection.length }}/{{ total }}</el-button>
      <el-button class="primary-btn" type="primary" @click="handleSave">批量添加</el-button>
    </div>
    <CommonTable
      ref="table"
      :list="list"
      :list-query="listQuery"
      :field-conf="field_conf"
      :selection="true"
      :select-init="selectInit"
      :total="total"
      :list-loading="listLoading"
      style="padding-top: 10px"
      height="50vh"
      @getSelectionData="handleSelectionChange"
      @refresh="getList"
    />

  </el-dialog>
</template>
<script>
import {
  GetGoodsProcessCostList
} from '@/api/costReduction/costReductionTableList'
import {
  EexcuteDataSource
} from '@/api/system'
import CommonTable from '@/components/CommonTable'
import { deepClone } from '@/utils/index'
import waves from '@/directive/waves'
import { GetBrandList } from '@/api/common'
export default {
  name: 'AddOEMCost',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    // 过滤明细列表
    filter_lists: {
      type: Array,
      default: () => []
    },
    // 查询参数
    filter_query: {
      type: Object,
      default: () => {}
    },
    // 引用类型
    refType: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      list: [],
      listLoading: false,
      dialogVisable: false,
      listQuery: {
        page_no: 1,
        page_size: 50,
        filter_list: this.filter_lists
      },
      ProvideList: [],
      total: 0,
      field_conf: {},
      ProvideListData: [],
      multipleSelection: [],
      GoodsTypeList: [],
      brandList: [],
      queryList: []
    }
  },
  mounted() {

  },
  created() {

  },
  methods: {
    deepClone,
    /**
     * @description: 获取委外商下拉
     * @param {*} query
     * @return {*}
     */

    GetOutProvider() {
      EexcuteDataSource({ data_source_code: 'GetOutProvider', keyword_value: '' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.ProvideListData = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },

    /**
     * @description: 打开添加商品弹框
     * @param {*} query
     * @return {*}
     */
    handleOpen() {
      this.dialogVisable = true
      this.$set(this, 'list', [])
      this.$set(this, 'multipleSelection', [])
      this.$set(this, 'ProvideList', [])
      this.$set(this, 'total', 0)
      this.GetOutProvider()
      this.$nextTick(() => {
        this.listQuery = Object.assign(this.clearQuery(), this.filter_query)
        // this.$refs.table && this.$refs.table.clearSelection()
      })
    },

    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBrand(query) {
      if (query) {
        this.GetBrandList(query)
      } else {
        this.brandList = []
      }
    },

    GetBrandList(name) {
      GetBrandList({ ...this.queryList, brand_name: name, is_use: false }).then(res => {
        if (res.data.res_status_code == 0) {
          this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    selectInit(row, index) {
      return true
    },

    /**
     * @description: 勾选框选中事件
     * @param {*} query
     * @return {*}
     */
    handleSelectionChange(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 重置筛选条件
     * @param {*} query
     * @return {*}
     */

    clearQuery() {
      return {
        page_no: 1,
        page_size: 50,
        filter_list: this.filter_lists || []
      }
    },

    /**
     * @description: 批量添加
     * @param {*} query
     * @return {*}
     */
    handleSave() {
      if (!this.ProvideList.length) {
        return this.$message.error('请选择为外商')
      }
      this.dialogVisable = false
      var providerParamsData = []
      this.ProvideList.forEach((item) => {
        this.ProvideListData.forEach((itemChild) => {
          if (itemChild.strValue === item) {
            providerParamsData.push(itemChild)
          }
        })
      })

      /**
       *  笛卡尔积
       */

      var goodsData = []
      var multipleSelectionData = deepClone(this.multipleSelection)
      providerParamsData.forEach(item => {
        multipleSelectionData.forEach((itemChild) => {
          /** 引用数据类型，后面会被覆盖 */
          const newItem = { ...itemChild }
          newItem.provider_id = item.strValue
          newItem.provider_name = item.strKey
          goodsData.push(newItem)
        })
      })

      this.$emit('getGoodsData', goodsData)
    },

    /**
     * @description: 查询商品列表
     * @param {*} query
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList() {
      this.listLoading = true
      const listQuery = deepClone(this.listQuery)
      listQuery.wdt_sepc_no_list = []
      listQuery.file_path = ''
      GetGoodsProcessCostList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>
