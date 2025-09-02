<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: WangQi
 * @LastEditTime: 2021-03-16 15:27:11
-->
<template>
  <div class="app-container padding-10-container">
    <div v-if="!isShowSelection" class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.receipt_warehouse_code" class="filter-item" clearable style="width: 150px;" placeholder="选择仓库" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_outsource_bonded_warehouse" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.asn_bh_no" placeholder="请输入收货单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.stockin_no" placeholder="请输入入库单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="请输入货品编号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.sku_no" placeholder="请输入备案编号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-trim v-model="stockin_time"
            value-format="yyyy-MM-dd"
            clearable
            style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
            type="daterange"
            range-separator="—"
            start-placeholder="入库日期"
            end-placeholder="结束日期"
            @keyup.enter.native="handleFilter"
            @change="changeStockinTime"/>
          <el-select v-trim v-model="listQuery.push_status" class="filter-item" clearable style="width: 150px;" multiple collapse-tags placeholder="推送状态" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_asn_stockin_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves class="filter-item hasIcon-btn" type="default" round icon="el-icon-download" @click="handleExport">导出</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="申请入库单号" prop="asn_stockin_no">
                  <el-input v-trim v-model="listQuery.asn_stockin_no" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="境外发货人" prop="consignor">
                  <el-input v-trim v-model="listQuery.consignor" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="备案产品条码" prop="record_barcode">
                  <el-input v-trim v-model="listQuery.record_barcode" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="货品名称" prop="spec_name">
                  <el-input v-trim v-model="listQuery.spec_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="货品批次号" prop="batch_no">
                  <el-input v-trim v-model="listQuery.batch_no" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="货品有效期" prop="spec_name">
                  <el-date-picker v-trim v-model="expire_time" value-format="yyyy-MM-dd" style="width: 100%;vertical-align: middle;" type="daterange" range-separator="—" start-placeholder="开始日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter" @change="changeExpireTime"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="业务类型" prop="entry_type">
                  <el-select v-trim v-model="listQuery.entry_type" class="w100" placeholder="请选择" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_asn_business_type" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="物流渠道" prop="logistics_channel_code">
                  <el-select v-trim v-model="listQuery.logistics_channel_code" class="w100" filterable placeholder="请选择" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_asn_logistics_type" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="销售类型" prop="sales_type">
                  <el-select v-trim v-model="listQuery.sales_type" class="w100" filterable placeholder="请选择" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_asn_sell_type" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="进出口口岸" prop="import_export_port">
                  <el-input v-trim v-model="listQuery.import_export_port" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                  <!-- <el-select v-trim v-model='listQuery.import_export_port' class="w100"  filterable placeholder='请选择' @keyup.enter.native="handleFilter" >
                                            <el-option v-for="item in baseInfo.wms_asn_ieport" :key="item.value" :label="item.name" :value="item.value">
                                            </el-option>
                                        </el-select> -->
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="create_user_name">
                  <el-input v-trim v-model="listQuery.create_user_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备注" prop="memo">
                  <el-input v-trim v-model="listQuery.memo" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="修改人" prop="update_user_name">
                  <el-input v-trim v-model="listQuery.update_user_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="修改日期" prop="update_time">
                  <el-date-picker v-trim v-model="update_time" value-format="yyyy-MM-dd" style="width: 100%;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter" @change="changeUpdateTime"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="" prop="lack_no_tag">
                  <el-checkbox v-trim v-model="listQuery.lack_no_tag" true-label="1" false-label="0">缺少源单信息的ASN</el-checkbox>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-row v-if="isShowSelection&&multipleSelection.length>0" type="flex" align="middle">
      <el-col :span="24" class="listChoose-floatHeader-container">
        <div class="left-choose-container">
          <i class="el-icon-close cp" @click="closeFloatHeader"></i>
        </div>
        <span class="choose-text-container">已选择 {{ multipleSelection.length }} 项</span>
        <div class="opr-button-container">
          <el-button v-waves size="mini" round type="default" icon="el-icon-s-promotion" @click="pushInstock">推送入库</el-button>
          <el-button v-waves class="filter-item" round type="default" icon="el-icon-download">导出明细</el-button>
        </div>
      </el-col>
    </el-row>
    <CommonTable
      ref="commonTable"
      :total="total"
      :list="list"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :selection="true"
      :select-init="selectInit"
      height="72vh"
      @refresh="getList"
      @getSelectionData="getSelectionData"
      @rightMenuOperation="rightMenuOperation"
      @handleSelectionChangeAll="handleSelectionChangeAll">
      <template slot="push_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
      <template slot="position_no" slot-scope="slotProps">
        <span :class="slotProps.row.stock_area_type">{{ slotProps.row.position_no }}</span>
      </template>
      <template slot="expired_date" slot-scope="slotProps">
        <span>{{ parseTime(slotProps.row.expired_date, '{y}-{m}-{d}') }}</span>
      </template>
      <template slot="create_time" slot-scope="slotProps">
        <span>{{ parseTime(slotProps.row.create_time, '{y}-{m}-{d}') }}</span>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="lookLog(activeTableRow)">
          <span>查看日志</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 推送入库 -->
    <Recombination ref="Recombination" :title="'确认推送入库'" :icon-flag="false" top="2vh" width="600" height="480" @handleBeforeClose="handleBeforeClose">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <PushInStock v-if="dialogVisible" :obj-data="detailData" @getGoodsData="getGoodsData" @handlerSuccess="handlerSuccess" @handleCloseThat="handleCloseThat" />
        </transition>
      </div>
    </Recombination>
    <!-- 推送日志 -->
    <Recombination ref="RecombinationLog" :title="'推送日志'" :icon-flag="false" top="2vh" width="1200" height="650" @handleBeforeClose="handleCloseLogThat">
      <div slot="body">
        <DetailTrackLog v-if="dialogVisibleLog" ref="DetailTrackLog" :no="activeTableRow.stockin_no" height="30vh" @handleCloseLogThat="handleCloseLogThat" />
      </div>
    </Recombination>
  </div>

</template>

<script>
import { GetStockInDetailsList } from '@/api/bhStockControl/ASNWarehousingDetailList'
import {
  GetBaseDataByCondition,
  GetBaoHongWarehouseList,
  GetBaseData
} from '@/api/common'
import { parseTime, amountFormat, deepClone, addClac } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import Contextmenu from '@/components/Contextmenu'
import Recombination from '@/components/Recombination'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import PushInStock from './components/PushInStock'
import DetailTrackLog from '../components/DetailTrackLog'
import AdvancedSearch from '@/components/AdvancedSearch'
export default {
  name: 'ASNWarehousingDetailList',
  components: {
    Contextmenu,
    CommonTable,
    Recombination,
    PushInStock,
    DetailTrackLog,
    AdvancedSearch
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        lack_no_tag: 0,
        update_user_name: '',
        memo: '',
        create_user_name: '',
        import_export_port: '',
        sales_type: '',
        logistics_channel_code: '',
        entry_type: '',
        spec_name: '',
        spec_no: '',
        record_barcode: '',
        batch_no: '',
        consignor: '',
        push_status: ['20', '30', '50'],
        asn_stockin_no: '' // 申请入库单号
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      wms_asn_stockin_typeList: [], // 推送状态
      receipt_warehouseList: [], // 仓库
      isShowSelection: false, // 是否显示选中项顶部显示栏
      multipleSelection: [],
      _spec_no: '', // 选择的spec_no 备案编号
      _stockin_no: '', // 选择收货单号 _stockin_no
      dialogVisible: false, //
      total: 0,
      dialogVisibleLog: false, // 日志
      baseInfo: {},
      update_time: '',
      expire_time: '',
      stockin_time: ''
    }
  },
  computed: {},
  watch: {
    multipleSelection: {
      handler(newVal, oldVal) {
        if (newVal.length > 0) {
          this.isShowSelection = true
        } else {
          this.isShowSelection = false
        }
      },
      deep: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  destroyed() {},
  methods: {
    deepClone,
    parseTime,
    checkPermissionByMeta,
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */

    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.update_time = ''
      this.expire_time = ''
      this.handleFilter()
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      // 推送状态
      this.listQuery['push_status'] &&
        (listQuery['push_status'] = this.listQuery['push_status'].join(','))
      // 修改起止日期 修改起止日期
      if (this.expire_time && this.expire_time.length > 0) {
        listQuery.production_date = this.expire_time[0]
        listQuery.expired_date = this.expire_time[1]
      } else {
        listQuery.production_date = ''
        listQuery.expired_date = ''
      }
      // 修改起止日期 修改起止日期
      if (this.update_time && this.update_time.length > 0) {
        listQuery.modify_start_time = this.update_time[0]
        listQuery.modify_end_time = this.update_time[1]
      } else {
        listQuery.modify_start_time = ''
        listQuery.modify_end_time = ''
      }
      GetStockInDetailsList({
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
          'wms_asn_stockin_type,wms_outsource_bonded_warehouse,wms_asn_logistics_type,wms_asn_business_type,wms_asn_sell_type,wms_asn_ieport'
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
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    },
    /**
     * @description: 推送入库
     * @param {*}
     * @return {*}
     */
    pushInstock() {
      console.log(this.multipleSelection)
      if (this.multipleSelection.length < 1) return
      this.$refs.Recombination.handleOpenDialog()
      this.dialogVisible = true
      this.detailData = []
      this.detailData.push(...this.multipleSelection)
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    selectChange() {},
    /**
     * @description: 关闭头部浮窗事件
     * @param {*}
     * @return {*}
     */
    closeFloatHeader() {
      this.isShowSelection = false
      this.$refs.commonTable.$emit('tableclearSelection', '')
    },
    /**
     * @description: 复选初始化
     * @param {*} row
     * @param {*} index
     * @return {*}
     */
    selectInit(row, index) {
      if (this._spec_no && this._stockin_no) {
        return (
          row.spec_no === this._spec_no && row.stockin_no === this._stockin_no
        )
      } else {
        return row.to_push_towdt_qty > 0
      }
    },
    /**
     * @description: 全选
     * @param {*}
     * @return {*}
     */
    handleSelectionChangeAll(data) {
      let isAllTrue = true
      const cpdata = deepClone(data)
      console.log(cpdata)
      cpdata.forEach(element => {
        if (element.spec_no !== cpdata[0].spec_no) {
          isAllTrue = false
        }
      })
      if (!isAllTrue) {
        this.closeFloatHeader()
        return this.$message({
          type: 'error',
          message: '请选择相同货品编号'
        })
      }
    },
    /**
     * @description: 获取子组件确定后的值
     * @param {*} data
     * @return {*}
     */
    getSelectionData(data) {
      console.log(data)
      let cpData = [] // 子组件返回数据
      let _spec_no = '' // 选中的字段数据 例如备案编号
      let _stockin_no = '' // 收货单号
      cpData = deepClone(data)
      _spec_no = cpData.length > 0 && cpData[0].spec_no
      _stockin_no = cpData.length > 0 && cpData[0].stockin_no
      this._spec_no = _spec_no
      this._stockin_no = _stockin_no
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
    /**
     * @description: 获取子组件确定后的值
     * @param {*} data
     * @return {*}
     */
    getGoodsData(data) {
      let cpData = [] // 子组件返回数据
      cpData = deepClone(data)
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleBeforeClose() {
      this.detailData = []
      this.dialogVisible = false
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat() {
      this.detailData = []
      this.$refs.Recombination.handleClose()
      this.dialogVisible = false
      // this.isShowSelection = false; // 选择了 弹框出来后取消了 会不显示弹框
    },
    /**
     * @description: 推送日志
     * @param {*}
     * @return {*}
     */
    handleCloseLogThat() {
      this.dialogVisibleLog = false
    },
    /**
     * @description: 成功回调
     * @param {*}
     * @return {*}
     */
    handlerSuccess() {
      this.handleCloseThat()
      this.getList()
    },
    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {},
    /**
     * @description: 查看日志
     * @param {*}
     * @return {*}
     */
    lookLog() {
      this.$refs.RecombinationLog.handleOpenDialog()
      this.dialogVisibleLog = true
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.wms_asn_stockin_type &&
        this.baseInfo.wms_asn_stockin_type.forEach(element => {
          if (element.value == row.push_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    /**
     * @description: 更改修改时间
     * @param {type}
     * @return {type}
     */
    changeUpdateTime() {
      this.$set(
        this.listQuery,
        'modify_start_time',
        (this.update_time && this.update_time[0]) || ''
      )
      this.$set(
        this.listQuery,
        'modify_end_time',
        (this.update_time && this.update_time[1]) || ''
      )
      // this.handleFilter();
    },
    /**
     * @description: 更改有效期
     * @param {*}
     * @return {*}
     */
    changeExpireTime() {
      this.$set(
        this.listQuery,
        'modify_start_time',
        (this.expire_time && this.expire_time[0]) || ''
      )
      this.$set(
        this.listQuery,
        'modify_end_time',
        (this.expire_time && this.expire_time[1]) || ''
      )
      // this.handleFilter();
    },
    /**
     * @description: 更改入库日期
     * @param {*}
     * @return {*}
     */
    changeStockinTime() {
      this.$set(
        this.listQuery,
        'stockin_start_time',
        (this.stockin_time && this.stockin_time[0]) || ''
      )
      this.$set(
        this.listQuery,
        'stockin_end_time',
        (this.stockin_time && this.stockin_time[1]) || ''
      )
      // this.handleFilter();
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
/deep/.advancedBtn {
  margin: 0px 0 -20px 0;
}
</style>
