<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-12-22 11:05:30
-->
<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.warehouse_no" class="filter-item" clearable style="width: 150px;" placeholder="选择仓库" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_outsource_bonded_warehouse" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.stockout_no" placeholder="请填写申请出库单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.outsource_bonded_no" placeholder="请输入复出境单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.source_no" placeholder="请输入源单单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-date-picker :unlink-panels="false" v-trim v-model="listQuery.time" value-format="yyyy-MM-dd" style="width: 220px;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="制单日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter"/>
          <el-select v-trim v-model="listQuery.push_status" class="filter-item" multiple collapse-tags clearable style="width: 150px;" placeholder="推送状态" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_outsource_bonded_pushStatus" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.status" class="filter-item" clearable style="width: 150px;" placeholder="订单状态" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_outsource_bonded_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleCreate">新建</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <!-- <el-row>
                            <el-col :span="12">
                                <el-form-item label="申请出库单号" prop="stockout_no">
                                    <el-input placeholder='请填写' v-trim v-model='listQuery.stockout_no' clearable filterable @keyup.enter.native="handleFilter" />
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="车牌号" prop="car_number">
                                    <el-input placeholder='请填写' v-trim v-model='listQuery.car_number' clearable filterable @keyup.enter.native="handleFilter" />
                                </el-form-item>
                            </el-col>
                        </el-row> -->
            <el-row>
              <el-col :span="12">
                <el-form-item label="备案编号" prop="record_no">
                  <el-input v-trim v-model="listQuery.record_no" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备案产品条码" prop="record_barcode">
                  <el-input v-trim v-model="listQuery.record_barcode" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="货品编号" prop="wdt_spec_no">
                  <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="货品名称" prop="goods_name">
                  <el-input v-trim v-model="listQuery.goods_name" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="货区货架" prop="position_no">
                  <el-input v-trim v-model="listQuery.position_no" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="批次号" prop="batch_no">
                  <el-input v-trim v-model="listQuery.batch_no" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="业务类型" prop="business_type">
                  <el-select v-trim v-model="listQuery.business_type" class="w100" clearable placeholder="请选择" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_formType" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="目的地" prop="destination">
                  <el-select v-trim v-model="listQuery.destination" class="w100" clearable placeholder="请选择" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_tradeCountryCode" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="运输方式" prop="traf_mode">
                  <el-select v-trim v-model="listQuery.traf_mode" class="w100" clearable placeholder="请选择" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_trafMode" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="进出口岸" prop="port_no">
                  <el-select v-trim v-model="listQuery.port_no" class="w100" clearable placeholder="请选择" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_port" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="监管方式" prop="regulatory_type">
                  <el-select v-trim v-model="listQuery.regulatory_type" class="w100" clearable placeholder="请选择" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_tradeMode" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="包装类型" prop="packaging_type">
                  <el-select v-trim v-model="listQuery.packaging_type" class="w100" clearable placeholder="请选择" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_packagingType" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="create_user_name">
                  <el-input v-trim v-model="listQuery.create_user_name" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim v-model="listQuery.remark" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="修改人" prop="update_user_name">
                  <el-input v-trim v-model="listQuery.update_user_name" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="修改日期" prop="time2">
                  <el-date-picker v-trim v-model="listQuery.time2" value-format="yyyy-MM-dd" style="width: 100%;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable :list="list" :total="total" :field-conf="fieldConf" :list-loading="listLoading" height="72vh" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="stock_out_no" slot-scope="slotProps">
        <a target="_blank" rel="noopener noreferrer" @click="handleOpenDetail(slotProps.row)">{{ slotProps.row.stock_out_no }}</a>
      </template>
      <template slot="push_status_name" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
      <template slot="outsource_bonded_no" slot-scope="slotProps">
        <span>{{ slotProps.row.outsource_bonded_no || '待生成' }}</span>
      </template>
      <template slot="source_nos" slot-scope="slotProps">
        <div v-if="slotProps.row.source_nos">
          <el-popover :width="slotProps.row.source_nos.split(',').length>4?'270':'135'" placement="left" trigger="hover">
            <el-row :gutter="8">
              <el-col v-for="(item,index) in slotProps.row.source_nos.split(',')" :key="index" :span="slotProps.row.source_nos.split(',').length>4?12:24">{{ item }}</el-col>
            </el-row>
            <span v-show="slotProps.row.source_nos&&slotProps.row.source_nos.split(',').length>1" slot="reference" class="primarycolor cp">({{ slotProps.row.source_nos.split(',').length }}){{ slotProps.row.source_nos.split(',')[0] }}</span>
          </el-popover>
          <span v-show="slotProps.row.source_nos&&slotProps.row.source_nos.split(',').length==1" class="primarycolor cp">{{ slotProps.row.source_nos.split(',')[0] }}</span>
        </div>
      </template>

    </CommonTable>

    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>详情</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>

</template>

<script>
import '@/styles/bhStockControl/index.scss'
import Apis from '@/api/bhStockControl/reExitList'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'ReExitList',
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
        direction: '',
        stockout_no: '',
        car_number: '',
        record_no: '',
        record_barcode: '',
        wdt_spec_no: '',
        goods_name: '',
        position_no: '',
        batch_no: '',
        business_type: '',
        destination: '',
        traf_mode: '',
        port_no: '',
        regulatory_type: '',
        packaging_type: '',
        create_user_name: '',
        remark: '',
        update_user_name: ''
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
    this.getList()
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
    checkPermissionByMeta,
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      console.log(this.listQuery['push_status'])
      // 推送状态
      this.listQuery['push_status'] &&
        (listQuery['push_status'] = this.listQuery['push_status'].join(','))
      // 创建时间
      if (listQuery.time && listQuery.time.length > 0) {
        listQuery.create_time_begin = listQuery.time[0]
        listQuery.create_time_end = listQuery.time[1]
      } else {
        listQuery.create_time_begin = ''
        listQuery.create_time_end = ''
      }
      // 修改时间
      if (listQuery.time2 && listQuery.time2.length > 0) {
        listQuery.update_time_begin = listQuery.time2[0]
        listQuery.update_time_end = listQuery.time2[1]
      } else {
        listQuery.update_time_begin = ''
        listQuery.update_time_end = ''
      }
      Apis.GetSourceBondedStockOutList({
        ...listQuery,
        ...tableListQuery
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
          'wms_outsource_bonded_tradeCountryCode,wms_outsource_bonded_pushStatus,wms_outsource_bonded_smCode,wms_outsource_bonded_status,wms_outsource_bonded_packagingType,wms_outsource_bonded_trafMode,wms_outsource_bonded_transMode,wms_outsource_bonded_tradeMode,wms_outsource_bonded_port,wms_outsource_bonded_stockType,wms_outsource_bonded_formType,wms_outsource_bonded_warehouse'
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
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    },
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
        path: 'editReExit',
        query: {
          id: obj.id,
          type: 'view',
          parent_t: this.$route.query.t,
          btnPrev: this.btnPrev,
          btnNext: this.btnNext,
          t: +new Date(),
          backUrl: 'reExitList'
        }
      })
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.wms_outsource_bonded_pushStatus &&
        this.baseInfo.wms_outsource_bonded_pushStatus.forEach(element => {
          if (element.value == row.push_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    /**
     * @description: 跳转创建
     * @param {*}
     * @return {*}
     */
    handleCreate() {
      this.$router.push({
        name: 'createReExit',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          parent_t: this.$route.query.t,
          backUrl: 'reExitList'
        }
      })
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
/deep/ .advancedBtn {
  margin: 0px 0 -20px 0;
}
</style>
