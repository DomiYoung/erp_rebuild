<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="添加物料" width="950px" top="10vh">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.property_level_id" clearable filterable placeholder="生产包材类" style="width: 200px;" @keyup.enter.native="handleFilter">
        <el-option v-for="item in classParentList" :key="item.id" :label="item.classification_name" :value="item.id"/>
      </el-select>
      <el-input v-trim v-model="listQuery.goods_no" placeholder="物料编码" clearable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="物料名称" clearable style="width: 250px;" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <div class="mg_bom_10">
      <el-button>已选择{{ multipleSelection.length }}/{{ total }}</el-button>
      <el-button class="primary-btn" type="primary" @click="handleSave">批量添加</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      id="goodDetail"
      ref="table"
      :key="999"
      :data="list"
      class="tableStyle2"
      border
      fit
      stripe
      highlight-current-row
      header-cell-class-name="headerstyle2"
      height="500"
      row-key="wdt_spec_no"
      @selection-change="handleSelectionChange">
      <el-table-column label="  " align="center" width="40" prop="index" type="selection"/>
      <el-table-column label="物料编码" align="left" width="150" prop="wdt_spec_no"/>
      <el-table-column label="物料名称" align="left" prop="goods_name" />
    </el-table>
    <pagination v-show="total>0" :total="total" :small="true" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

  </el-dialog>
</template>
<script>
import {
  GetMouldOrderGoodsList
} from '@/api/moldInformation'
import Pagination from '@/components/Pagination'
import { GetStair } from '@/api/product'
import { deepClone } from '@/utils/index'
import waves from '@/directive/waves'
export default {
  name: 'AddMaterial',
  components: {
    Pagination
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
        property_level_id: 6096,
        filter_list: this.filter_lists
      },
      total: 0,
      classParentList: [],
      multipleSelection: []
    }
  },
  mounted() {

  },
  created() {
    this.getInfo()
  },
  methods: {

    /**
     * @description: 打开添加商品弹框
     * @param {*} query
     * @return {*}
     */
    handleOpen() {
      this.dialogVisable = true
      this.$set(this, 'list', [])
      this.$set(this, 'multipleSelection', [])
      this.$set(this, 'total', 0)
      this.$nextTick(() => {
        this.listQuery = Object.assign(this.clearQuery(), this.filter_query)
        // this.$refs.table && this.$refs.table.clearSelection()
        this.getList()
      })
    },

    getInfo() {
      GetStair().then(response => {
        if (+response.data.res_status_code === 0) {
          this.classParentList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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
        property_level_id: 6096,
        filter_list: this.filter_lists || []
      }
    },

    /**
     * @description: 批量添加
     * @param {*} query
     * @return {*}
     */
    handleSave() {
      this.dialogVisable = false
      this.$emit('getMaterialData', this.multipleSelection)
    },

    /**
     * @description: 查询物料列表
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
      GetMouldOrderGoodsList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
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
