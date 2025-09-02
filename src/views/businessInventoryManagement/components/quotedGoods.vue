
<template>
  <div>
    <Recombination ref="Recombination" :icon-flag="false" top="2vh" width="1200" height="700">
      <div slot="title-wrapper" class="mg_bom_10">
        <span class="titleName">{{ '选择'+titleName }}</span>
      </div>
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <div class="table-container">
            <div class="filter-container">
              <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
                <div slot="searchHeader">
                  <el-select v-if="referenceType" v-model="listQuery.WarehouseNo" v-trim disabled class="filter-item" clearable style="width: 180px;" placeholder="仓库" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in wmsWarehousesList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no" />
                  </el-select>
                  <el-select v-model="listQuery.BrandName" v-trim :remote-method="remoteBrand" remote class="filter-item" clearable style="width: 150px;" placeholder="品牌" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_name" />
                  </el-select>
                  <el-input v-model="listQuery.WdtSpecNo" v-trim placeholder="货品编号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
                  <el-input v-model="listQuery.GoodsName" v-trim placeholder="货品名称" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
                  <el-input v-model="listQuery.Barcode" v-trim placeholder="货品条码" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
                </div>
                <div slot="searchButton">
                  <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter" />
                </div>
                <!-- 表格得查询条件 -->
                <div slot="searchList" class="filter-container">
                  <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px" />
                </div>
              </AdvancedSearch>
            </div>
            <!-- 商品列表 -->
            <CommonTable
              ref="commonTable"
              :list="list"
              :total="total"
              :height="400"
              :field-conf="fieldConf"
              :list-query="listQuery"
              :field-conf-method="fieldConf.function_method"
              :list-loading="listLoading"
              :selection="true"
              :row-key="'id'"
              class="mg_bom_10 w100"
              @getSelectionData="getSelectionData"
              @refresh="getList"
            />
            <div slot="footer" class="dialog-footer flex_between_center w100">
              <el-checkbox v-model="isKeep" v-trim :true-label="1" :false-label="0">确定后继续</el-checkbox>
              <div>
                <el-button @click="handleCloseThat">取消</el-button>
                <el-button size="mini" type="primary" @click="handlerSave">确定</el-button>
              </div>
            </div>
          </div>
        </transition>
      </div>
    </Recombination>
  </div>

</template>

<script>
import Recombination from '@/components/Recombination'
import AdvancedSearch from '@/components/AdvancedSearch'
import { GetProducts } from '@/api/businessInventoryManagement/qtStockinApplyOrder'
import { GetBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import { deepClone } from '@/utils/index'
import { GetStockIoWarehouse } from '@/api/supplyChain'
export default {
  name: 'QuotedGoods',
  components: {
    CommonTable,
    Recombination,
    AdvancedSearch
  },
  directives: {
    waves
  },
  props: {
    modular: {
      type: String,
      default: null
    },
    warehouseNo: {
      type: String,
      default: null
    },
    specNoList: {
      type: Array,
      default: () => []
    },
    referenceType: {
      type: [String, Number],
      default: 0 // 0 入库 1出库
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        WarehouseNo: '',
        BrandName: '',
        WdtSpecNo: '',
        GoodsName: '',
        Barcode: '',
        IsNotVirtual: true
      }, // 搜索条件
      list: [],
      fieldConf: {
        function_method: 'Jinjia.ERP.API.Controllers.CommonController GetProductsWithStock Core'
      },
      titleName: '商品列表',
      multipleSelection: [],
      isKeep: false,
      brandList: [],
      wmsWarehousesList: [],
      idList: []
    }
  },
  computed: {
  },
  created() {},
  methods: {
    deepClone,
    open() {
      this.$refs.Recombination.handleOpenDialog()
      this.$set(this, 'isKeep', false)
      this.$set(this, 'listQuery', {
        page_size: 50,
        page_no: 1,
        WarehouseNo: '',
        BrandName: '',
        WdtSpecNo: '',
        GoodsName: '',
        Barcode: '',
        IsNotVirtual: true
      })
      this.$nextTick(() => {
        this.idList = []
        this.getInfo()
        this.getList()
      })
    },
    remoteBrand(query) {
      if (query) {
        this.GetBrandList(query)
      } else {
        this.brandList = []
      }
    },
    GetBrandList(name) {
      GetBrandList({ brand_name: name, is_use: false }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    async getInfo() {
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
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.idList = [...new Set([...this.idList, ...this.specNoList])]
      let AddedItems = ''
      if (this.idList && this.idList.length) {
        AddedItems = this.idList.join(',')
      }
      if (this.warehouseNo && this.referenceType === 1) this.$set(this.listQuery, 'WarehouseNo', this.warehouseNo)
      const listQuery = deepClone(this.listQuery)
      this.listLoading = true
      GetProducts({ ...listQuery, ...tableListQuery, AddedItems }).then((response) => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.$nextTick(() => {
            this.$refs.commonTable.doLayout()
            this.$refs.commonTable.$emit('tableclearSelection', '')
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat() {
      this.$refs.Recombination.handleClose()
    },
    // 多选
    getSelectionData(data) {
      this.multipleSelection = data
    },
    /**
     * @description: 选中后的结果
     * @param {*}
     * @return {*}
     */
    handlerSave() {
      this.$emit('getOrderData', this.multipleSelection)
      if (this.isKeep) {
        // this.idList = this.specNoList
        this.multipleSelection && this.multipleSelection.forEach(item => {
          if (item.wdtSpecNo) { this.idList.push(item.wdtSpecNo); this.idList = [...new Set(this.idList)] }
        })
        this.getList()
      } else {
        this.handleCloseThat()
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.titleName{
  margin-left: 10px;
}
.leftTab{
  flex-grow: 1;
  height: 450px;
  /deep/.el-tabs__item.is-active{
    color: #fff;
    background: #4D939F;
  }
  /deep/.el-tabs__item{
    border: 1px solid #ccc;
    height: 30px;
    line-height: 30px;
    padding: 0 10px;
  }
  /deep/.el-tabs__item:not(:last-child){
    border-bottom: 0;
  }
  /deep/.el-tabs__nav-wrap.is-left::after{
    width: 0 !important;
  }
  /deep/.el-tabs__active-bar{
    background-color: transparent
  }
}
.right{
  width: 1040px;
}
</style>

