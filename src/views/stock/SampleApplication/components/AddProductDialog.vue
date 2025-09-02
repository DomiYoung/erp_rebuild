<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="添加商品" width="1200px" top="20vh">
    <div class="filter-container">
      <el-select
        v-model="listQuery.brand_code"
        :remote-method="remoteBrand"
        remote
        clearable
        filterable
        placeholder="请输入搜索品牌"
        class="wth_250 filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code" />
      </el-select>
      <el-input v-model.trim="listQuery.goods_name" placeholder="商品名称" clearable class="wth_200 filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-model.trim="listQuery.goods_no" placeholder="商品编码" clearable class="wth_200 filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="primary-btn filter-item" type="primary" icon="el-icon-search" @click="handleFilter" />
    </div>
    <div class="mg_bom_10">
      <el-button>已选择{{ multipleSelection.length }}/{{ total }}</el-button>
      <el-button class="primary-btn" type="primary" @click="handleSave">批量添加</el-button>
    </div>
    <el-row>
      <el-col :span="24">
        <CommonTable
          ref="table"
          :list-query="listQuery"
          :selection="true"
          :total="total"
          :list="list"
          :field-conf="field_conf"
          :list-loading="listLoading"
          height="45vh"
          @refresh="getList"
          @getSelectionData="handleSelectionChange"
        />
      </el-col>
    </el-row>
  </el-dialog>
</template>
<script>
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import { deepClone } from '@/utils/index'
import { GetBrandList } from '@/api/common'
import waves from '@/directive/waves'
import { debounce } from 'lodash'
export default {
  name: 'AddProductDialog',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  data() {
    return {
      total: 0,
      listQuery: {},
      dialogVisable: false,
      multipleSelection: [],
      list: [],
      field_conf: {},
      listLoading: false,
      brandList: []
    }
  },
  created() {
  },
  methods: {
    deepClone,
    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBrand(query) {
      if (query) {
        this.GetBrandListDebounced(query)
      } else {
        this.brandList = []
      }
    },
    GetBrandListDebounced: debounce(async function(query) {
      try {
        const res = await GetBrandList({ brand_name: query, is_use: false })
        if (res.data.res_status_code === '0') {
          this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 打开添加商品弹框
     * @param {type} data - 主表数据
     * @return {type}
     */
    openDialog(data) {
      const { is_cross_border, filter_ids } = data
      const listQuery = {
        page_no: 1,
        page_size: 50,
        is_cross_border,
        filter_ids
      }
      this.$set(this, 'listQuery', listQuery)
      this.dialogVisable = true
      this.getList()
    },

    /**
     * @description: 查询初始化
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 查询物料列表数据
     * @param {type}
     * @return {type}
     */
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      const { page_size, page_no, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'MapGoodsSampleApplyList',
        queryName: 'MapleGoodsSampleApplyChooseGoods',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'maple',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.list = data_list
          this.field_conf = field_conf
          this.total = total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
        .finally(() => {
          this.listLoading = false
        })
    },

    /**
     * @description: 勾选数据
     * @param {*} selection
     * @return {*}
     */
    handleSelectionChange(selection) {
      this.multipleSelection = selection
    },

    /**
     * @description: 批量添加
     * @param {*}
     * @return {*}
     */
    handleSave() {
      this.dialogVisable = false
      this.$emit('getGoodsData', this.multipleSelection)
    }

  }
}
</script>
