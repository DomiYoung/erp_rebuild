<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="添加商品" width="80%" top="10vh">
    <div class="filter-container">
      <el-select v-model.trim="listQuery.warehouse_no" disabled clearable style="width: 200px;" placeholder="源仓库" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in wareshouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-select v-model.trim="listQuery.brand_code" :remote-method="remoteBrand" clearable style="width: 150px;" placeholder="品牌" remote filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>
      <el-input v-model.trim="listQuery.wdt_spec_no" placeholder="请输入商品编码" clearable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-model.trim="listQuery.goods_name" placeholder="请输入商品名称" clearable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <div class="mg_bom_10">
      <el-button>已选择{{ multipleSelection.length }}/{{ total }}</el-button>
      <el-button class="primary-btn" type="primary" @click="handleSave">批量引用</el-button>
    </div>
    <CommonTable
      ref="commonTable"
      :list="list"
      :list-query="listQuery"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :selection="true"
      height="50vh"
      @handleSelectionChangeAll="handleSelectionChangeAll"
      @getSelectionData="getSelectionData"
      @refresh="getList" >
      <template slot="add" slot-scope="slotProps">
        <el-button round @click="handleAdd(slotProps.row)">添加</el-button>
      </template>
    </CommonTable>
    <!-- <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisable = false">取消</el-button>
      <el-button class="primary-btn" type="primary" @click="handleSave">确认</el-button>
    </div> -->
  </el-dialog>
</template>
<script>
import Apis from '@/api/commonPage/commonList.js'
import { deepClone } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves'
import { GetBrandList } from '@/api/common'
export default {
  name: 'AddGoods',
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
    },
    // 仓库
    wareshouseList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      docModel: 'TransferApplyOrder',
      module: 'erp',
      queryName: 'GetGoodsTransferApplyList',
      list: [],
      listLoading: false,
      fieldConf: {},
      dialogVisable: false,
      listQuery: {
        page_no: 1,
        page_size: 50,
        filter_list: ''
      },
      total: 0,
      multipleSelection: [],
      brandList: [],
      queryList: [],
      activeTableRow: {},
      filter_list: []
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    handleOpen() {
      this.dialogVisable = true
      this.$set(this, 'list', [])
      this.$set(this, 'multipleSelection', [])
      this.$nextTick(() => {
        this.filter_list = []
        this.listQuery = Object.assign(this.clearQuery(), this.filter_query)
        this.$refs.table && this.$refs.table.clearSelection()
        this.getList()
      })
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
    clearQuery() {
      return {
        page_no: 1,
        page_size: 50,
        filter_list: ''
      }
    },
    handleSave() {
      this.dialogVisable = false
      this.$emit('getGoodsData', this.multipleSelection)
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList(data = {}) {
      let filter_list = []
      filter_list = [...this.filter_list, ...this.filter_lists]
      this.$set(this.listQuery, 'filter_list', '')
      this.$set(this.listQuery, 'filter_list', filter_list.join(','))
      const { tableListQuery = {}} = data
      const { page_size, page_no, direction, order_by } = tableListQuery
      const PageInfo = {
        page_size,
        page_no,
        direction,
        order_by
      }
      let params = {}
      const queryData = {
        DocModel: this.docModel,
        QueryName: this.queryName,
        Query: { ...this.listQuery },
        ...PageInfo
      }
      params = {
        module: this.module,
        params: { ...queryData }
      }
      this.listLoading = true
      Apis.GetDocumentPageList(params).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.fieldConf = res.data.res_content.field_conf
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // this.activeTableRow = {}
    },
    getInfo() { },
    handleSelectionChangeAll(data) {
      data && this.callbackData(data)
    },
    getSelectionData(data) {
      data && this.callbackData(data)
    },
    callbackData(data) {
      this.multipleSelection = []
      this.multipleSelection = deepClone(data)
    },
    handleAdd(row) {
      // this.activeTableRow = deepClone(row)
      // this.activeTableRow.wdt_spec_no && this.filter_list.push(this.activeTableRow.wdt_spec_no)
      // this.getList()
      this.dialogVisable = false
      this.$emit('getGoodsData', [row])
    }
  }
}
</script>
