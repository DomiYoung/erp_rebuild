<!--
 * @Descripttion: 货品库存列表
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2024-06-05 14:58:39
-->
<template>
  <div class="app-container padding-10-container height-container">
    <split-pane :min-percent="50" :default-percent="70" split="horizontal">
      <template slot="paneL">
        <div class="filter-container">
          <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
            <div slot="searchHeader">
              <!-- <el-select v-trim v-model='listQuery.company' class="filter-item" clearable style="width: 150px;" placeholder='选择公司' @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_warehouse" :key="item.value" :label="item.name" :value="item.value">
                    </el-option>
                </el-select> -->
              <el-select v-trim v-model="listQuery.warehouse_codes" class="filter-item" clearable style="width: 150px;" placeholder="选择仓库" @keyup.enter.native="handleFilter">
                <el-option v-for="item in baseInfo.wms_outsource_bonded_warehouse" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
              <el-input v-trim v-model="listQuery.sku_no" placeholder="请输入备案编号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
              <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="请输入货品编号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
              <el-input v-trim v-model="listQuery.product_name" placeholder="请输入货品名称" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
            </div>
            <div slot="searchButton" class="searchButton">
              <div>
                <el-button v-waves class="filter-item clearButton" @click="handleClear">清空</el-button>
                <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
              </div>
              <!-- <div>
                    <el-button v-waves class="filter-item " type="primary" icon="el-icon-close" @click="handleFilter">清空</el-button>
                </div> -->
            </div>
            <!-- 表格得查询条件 -->
            <!-- 表格得查询条件 -->
            <div slot="searchList" class="filter-container">
              <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="130px">
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="货品分类" prop="product_type">
                      <el-select v-trim v-model="listQuery.product_type" class="w100" clearable placeholder="请选择" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in baseInfo.wms_asn_business_type" :key="item.value" :label="item.name" :value="item.value"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="品牌" prop="brand_name">
                      <el-select v-trim v-model="listQuery.brand_name" class="w100" clearable filterable placeholder="请选择" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in baseInfo.wms_asn_logistics_type" :key="item.value" :label="item.name" :value="item.value"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="库存" prop="inventory_start">
                      <el-row>
                        <el-col :span="11">
                          <el-input v-trim v-model="listQuery.inventory_start" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-col>
                        <el-col :span="2" class="text-center">
                          <span style="vertical-align: -5px;">至</span>
                        </el-col>
                        <el-col :span="11">
                          <el-input v-trim v-model="listQuery.inventory_end" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-col>
                      </el-row>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="警戒库存" prop="validity_day_begin">
                      <el-row>
                        <el-col :span="11">
                          <el-input v-trim v-model="listQuery.validity_day_begin" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-col>
                        <el-col :span="2" class="text-center">
                          <span style="vertical-align: -5px;">至</span>
                        </el-col>
                        <el-col :span="11">
                          <el-input v-trim v-model="listQuery.validity_day_end" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-col>
                      </el-row>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="占用库存" prop="validity_day_begin">
                      <el-row>
                        <el-col :span="11">
                          <el-input v-trim v-model="listQuery.occupied_inventory_start" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-col>
                        <el-col :span="2" class="text-center">
                          <span style="vertical-align: -5px;">至</span>
                        </el-col>
                        <el-col :span="11">
                          <el-input v-trim v-model="listQuery.occupied_inventory_end" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-col>
                      </el-row>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="采购在途" prop="validity_day_begin">
                      <el-row>
                        <el-col :span="11">
                          <el-input v-trim v-model="listQuery.validity_day_begin" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-col>
                        <el-col :span="2" class="text-center">
                          <span style="vertical-align: -5px;">至</span>
                        </el-col>
                        <el-col :span="11">
                          <el-input v-trim v-model="listQuery.validity_day_end" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-col>
                      </el-row>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="可用库存" prop="validity_day_begin">
                      <el-row>
                        <el-col :span="11">
                          <el-input v-trim v-model="listQuery.available_inventory_start" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-col>
                        <el-col :span="2" class="text-center">
                          <span style="vertical-align: -5px;">至</span>
                        </el-col>
                        <el-col :span="11">
                          <el-input v-trim v-model="listQuery.available_inventory_end" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-col>
                      </el-row>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="调拨在途" prop="validity_day_begin">
                      <el-row>
                        <el-col :span="11">
                          <el-input v-trim v-model="listQuery.validity_day_begin" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-col>
                        <el-col :span="2" class="text-center">
                          <span style="vertical-align: -5px;">至</span>
                        </el-col>
                        <el-col :span="11">
                          <el-input v-trim v-model="listQuery.validity_day_end" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-col>
                      </el-row>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
            </div>
          </AdvancedSearch>
        </div>
        <div class="table-wrapper">
          <CommonTable :list="list" :total="total" :field-conf="fieldConf" :list-loading="listLoading" height="100%" @refresh="getList" @rightMenuOperation="rightMenuOperation">
            <template slot="stockchange_no" slot-scope="slotProps">
              <a target="_blank" rel="noopener noreferrer" @click="handleOpenDetail(slotProps.row)">{{ slotProps.row.stockchange_no }}</a>
            </template>
            <template slot="status" slot-scope="slotProps">
              <tag :type="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
            </template>
            <template slot="wms_date" slot-scope="slotProps">
              <span>{{ parseTime(slotProps.row.wms_date, '{y}-{m}-{d}') }}</span>
            </template>

          </CommonTable>
        </div>
        <!-- <Contextmenu ref="menu"> -->
        <!-- <div slot="menuList">
                  <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
                      <span>详情</span>
                  </el-dropdown-item>
              </div> -->
        <!-- </Contextmenu> -->
      </template>
      <template slot="paneR">
        <div style="width:100%;height:100%">
          <SkuStockInfo :formdata="formdata" />
        </div>
      </template>
    </split-pane>
  </div>

</template>

<script>
import '@/styles/bhStockControl/index.scss'
import Apis from '@/api/bhStockControl/getWmsSkuStockList'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
import SkuStockInfo from '../components/SkuStockInfo'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import splitPane from 'vue-splitpane'

export default {
  name: 'GetWmsSkuStockList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Recombination,
    SkuStockInfo,
    splitPane
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      time1: '',
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      dialogVisible: false, //
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      baseInfo: [],
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      btnPrev: false,
      btnNext: false,
      formdata: {} //
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    parseTime,
    checkPermissionByMeta,
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign(this.listQuery, {})

      Apis.GetInventoryList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          this.formdata = {}
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes: 'wms_outsource_bonded_warehouse,wms_push_log_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 清空筛选项
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    /**
     * @description:
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row } = childProps
      this.activeTableRow = row
      this.formdata = row
    },
    /**
     * @description: 查看详情
     * @param {*} obj
     * @return {*}
     */
    handleOpenDetail(obj) {
      this.list.forEach((item, index) => {
        if (obj.id === item.id) {
          this.listindex = index
        }
      })
      const arr = this.$getMenuChangeToStatus(
        this.list.length,
        this.listQuery.page_no,
        this.listQuery.page_size,
        this.listindex,
        this.total
      );
      [this.btnPrev, this.btnNext] = arr
      this.$router.push({
        path: 'viewBorrowOutStockDetail',
        query: {
          id: obj.id,
          type: 'view',
          btnPrev: this.btnPrev,
          btnNext: this.btnNext,
          t: +new Date(),
          backUrl: 'borrowOutStockList'
        }
      })
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.wms_outsource_bonded_pushStatus &&
        this.baseInfo.wms_outsource_bonded_pushStatus.forEach(element => {
          if (element.value == row.status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    setCurrent(row) {
      this.$refs.table.setCurrentRow(row)
    },
    handleClear() {
      this.listQuery = {}
      this.handleFilter()
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
/deep/ .advancedBtn {
  margin: 0px 0 -20px 0;
}
/deep/.tableStyle2 td {
  padding: 7px 0 !important;
}
.table-wrapper {
  height: 100%;
  /deep/ .common_table-container {
    height: calc(100% - 80px);
  }
  /deep/.tableStyle2 .el-table__body tr.current-row {
    background-color: #b8cfce !important
  }
  /deep/.tableStyle2 .el-table__body tr.current-row td{
    background-color: #b8cfce !important
  }
}
.height-container{
  height: calc(100vh - 90px) !important;
}
</style>
