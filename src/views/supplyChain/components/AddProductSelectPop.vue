<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="添加商品" width="1200px" top="20vh">
    <div class="filter-container">
      <el-select v-if="type === 1" v-model="listQuery.warehouse_no" v-trim disabled class="filter-item" clearable style="width: 180px;" placeholder="仓库" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in wmsWarehousesList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no" />
      </el-select>
      <el-select
        v-model="listQuery.brand_code"
        :remote-method="remoteBrand"
        remote
        clearable
        filterable
        placeholder="品牌"
        class="wth_250 filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code" />
      </el-select>
      <el-input v-model.trim="listQuery.wdt_spec_no" placeholder="商品编码" clearable class="wth_200 filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-model.trim="listQuery.goods_name" placeholder="商品名称" clearable class="wth_200 filter-item" @keyup.enter.native="handleFilter" />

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
          :field-conf="fieldConf"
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
import { GetProducts, GetProductsWithStock, GetStockIoWarehouse } from '@/api/supplyChain'
import { deepClone } from '@/utils/index'
import { GetBrandList } from '@/api/common'
import { GetUserListField } from '@/api/erpCommon'
import waves from '@/directive/waves'
import { debounce } from 'lodash'
export default {
  name: 'AddProductSelectPop',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    // 1.组装商品 2.拆卸商品 3.组装商品(批量添加) 4.拆卸商品(批量添加)
    fileType: {
      type: Number,
      default: 1
    }
  },
  data() {
    return {
      total: 0,
      listQuery: {},
      dialogVisable: false,
      multipleSelection: [],
      list: [],
      fieldConf: {},
      listLoading: false,
      brandList: [],
      type: null,
      wmsWarehousesList: []
    }
  },
  created() {
    this.getWmsWarehouses()
    this.getFieldList()
  },
  methods: {
    deepClone,

    /**
     * @description:  获取表头
     */
    getFieldList() {
      GetUserListField({
        function_method: 'GetProductsWithStock'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          // 开始配置数据源
          const fieldConf = response.data.res_content
          // 如果title= 组装商品 ，response.data.res_content.field_list去掉num字段
          if (this.fileType === 2 || this.fileType === 3) {
            fieldConf.field_list = fieldConf.field_list.filter(item => item.field_code !== 'stock_num')
            this.fieldConf = fieldConf
          }
          this.fieldConf = fieldConf
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取wms仓库
     */
    async getWmsWarehouses() {
      // 获取wms仓库
      await GetStockIoWarehouse().then(response => {
        if (+response.data.res_status_code === 0) {
          this.wmsWarehousesList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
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
    handleOpen(data) {
      const { ids, warehouse_no, type } = data
      this.type = type
      this.multipleSelection = []
      const listQuery = {
        page_no: 1,
        page_size: 50,
        AddedItems: ids || '',
        brand_code: '',
        goods_name: '',
        wdt_spec_no: '',
        status: 40,
        sku_goods_type_not_in: '5,7,8,10', // 排除商品类型
        warehouse_no: warehouse_no || ''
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
    getList(tableQuery = {}) {
      this.listLoading = true
      const listQuery = Object.assign(
        {},
        this.listQuery,
        tableQuery['tableListQuery']
      )
      this.listLoading = true
      // 优化一下这个代码
      const api = this.type === 1 ? GetProductsWithStock : GetProducts
      api({
        ...listQuery
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      }).finally(() => {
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
