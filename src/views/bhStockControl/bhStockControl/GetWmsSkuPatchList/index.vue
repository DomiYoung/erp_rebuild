<!--
 * @Descripttion: 货品批次明细详情
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: your name
 * @LastEditTime: 2021-03-02 10:13:56
-->
<template>
  <div class="app-container padding-10-container">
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
          <el-select v-trim v-model="listQuery.stock_area_type" class="filter-item" clearable style="width: 150px;" placeholder="选择货区类型" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_change_stock_area_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.position_no" placeholder="请输入货位编号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.sku_no" placeholder="请输入备案编号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="请输入货品编号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.outer_stockin_no" placeholder="请输入入库单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button v-waves class="filter-item clearButton" @click="handleClear">清空</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          </div>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="货品分类" prop="product_type">
                  <!-- <el-select v-trim v-model='listQuery.product_type' class="w100" clearable placeholder='请选择' @keyup.enter.native="handleFilter">
                                        <el-option v-for="item in baseInfo.wms_asn_business_type" :key="item.value" :label="item.name" :value="item.value">
                                        </el-option>
                                    </el-select> -->
                  <el-input v-trim v-model="listQuery.product_type" placeholder="请输入" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="品牌" prop="brand_name">
                  <el-input v-trim v-model="listQuery.brand_name" placeholder="请输入" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="库存" prop="validity_day_begin">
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
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable :list="list" :total="total" :field-conf="fieldConf" :list-loading="listLoading" height="72vh" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="stockchange_no" slot-scope="slotProps">
        <a target="_blank" rel="noopener noreferrer" @click="handleOpenDetail(slotProps.row)">{{ slotProps.row.stockchange_no }}</a>
      </template>
      <template slot="status" slot-scope="slotProps">
        <tag :type="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
      <template slot="wms_date" slot-scope="slotProps">
        <span>{{ parseTime(slotProps.row.wms_date, '{y}-{m}-{d}') }}</span>
      </template>
      <template slot="production_date" slot-scope="slotProps">
        <span>{{ parseTime(slotProps.row.production_date, '{y}-{m}-{d}') }}</span>
      </template>
      <template slot="expired_date" slot-scope="slotProps">
        <span>{{ parseTime(slotProps.row.expired_date, '{y}-{m}-{d}') }}</span>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <!-- <div slot="menuList">
                  <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
                      <span>详情</span>
                  </el-dropdown-item>
              </div> -->
    </Contextmenu>
  </div>

</template>

<script>
import '@/styles/bhStockControl/index.scss'
import Apis from '@/api/bhStockControl/getWmsSkuPatchList'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import SkuStockInfo from '../components/SkuStockInfo' // 货品库存详情信息
export default {
  name: 'GetWmsSkuPatchList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Recombination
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
      btnNext: false
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    // this.getList()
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
      // 创建时间
      if (listQuery.time && listQuery.time.length > 0) {
        listQuery.wms_date_begin = listQuery.time[0]
        listQuery.wms_date_end = listQuery.time[1]
      } else {
        listQuery.wms_date_begin = ''
        listQuery.wms_date_end = ''
      }
      Apis.GetProductInventoryList({
        ...listQuery, ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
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
        codetypes:
          'wms_outsource_bonded_warehouse,wms_push_log_type,wms_outsource_bonded_warehouse'
      }).then(response => {
        if (response.data.res_status_code == 0) {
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
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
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
      this.baseInfo.wms_outsource_bonded_pushStatus && this.baseInfo.wms_outsource_bonded_pushStatus.forEach(element => {
        if (element.value == row.status) {
          returnVal.push(element.name)
          returnVal.push(element.style_label)
        }
      })
      return returnVal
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
    /deep/.tableStyle2 td{
      padding: 7px 0 !important;
    }
</style>
