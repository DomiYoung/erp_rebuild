<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2021-01-12 09:36:21
-->
<template>
  <div class="app-container padding-10-container">
    <div v-if="!isShowSelection" class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.warehouse_code" class="filter-item" clearable style="width: 150px;" placeholder="选择仓库" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_outsource_bonded_warehouse" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.product_kind" class="filter-item" clearable style="width: 150px;" placeholder="货品品类" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_goods_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.sku_no" placeholder="请输入备案编号" clearable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.product_name" placeholder="请输入货品名称" clearable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.wdt_no" placeholder="请输入旺店通编码" clearable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <span class="filter-item date-picker-smaller">
            <el-date-picker
              v-trim v-model="time1"
              type="daterange"
              size="mini"
              value-format="yyyy-MM-dd"
              format="yyyy-MM-dd"
              style="width: 220px;vertical-align: middle;"
              range-separator="-"
              start-placeholder="创建日期"
              end-placeholder="结束日期"
              @keyup.enter.native="handleFilter"
              @change="changeCreateTime"/>
          </span>
          <el-select v-trim v-model="listQuery.status" class="filter-item" clearable style="width: 150px;" placeholder="备案状态" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_goods_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-row class="w100">
            <el-col :span="6">
              <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
            </el-col>
            <el-col :span="18" align="right">
              <!-- <el-button v-waves class="filter-item primary-btn hasIcon-btn" type="primary" round icon="el-icon-plus" @click="handleImport">新建</el-button> -->
              <el-button v-waves :loading="uploadLoading" class="filter-item hasIcon-btn" type="default" round icon="el-icon-upload2" @click="handleUpload">导入</el-button>
              <el-button v-waves :icon="csvFlag?'el-icon-loading':'el-icon-download'" :disabled="csvFlag" class="filter-item hasIcon-btn" type="default" round @click="handleDownload">导出</el-button>
            </el-col>
          </el-row>
        </div>
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="货品条码" prop="barcode">
                  <el-input v-trim v-model="listQuery.barcode" placeholder="请输入" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备案条码" prop="record_barcode">
                  <el-input v-trim v-model="listQuery.record_barcode" placeholder="请输入" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="保质期" prop="validity_day_begin">
                  <el-row>
                    <el-col :span="8">
                      <el-input v-trim v-model="listQuery.validity_day_begin" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                    </el-col>
                    <el-col :span="2" class="text-center">
                      <span style="vertical-align: -5px;">至</span>
                    </el-col>
                    <el-col :span="8">
                      <el-input v-trim v-model="listQuery.validity_day_end" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                    </el-col>
                    <el-col :span="6" class="text-align-right">
                      <el-checkbox v-trim v-model="listQuery.is_expire" true-label="1" false-label="0" style="vertical-align: -5px;">长期有效</el-checkbox>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="是否保质期" prop="is_validity">
                  <el-select v-trim v-model="listQuery.is_validity" class="w100" clearable placeholder="请选择" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in isValidityList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="生产企业名称" prop="manufacturer_name">
                  <el-input v-trim v-model="listQuery.manufacturer_name" placeholder="请输入" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="是否锁定" prop="record_status">
                  <el-select v-trim v-model="listQuery.record_status" class="filter-item" clearable style="width: 150px;" placeholder="请选择" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_record_status" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="申报要素" prop="declare_keys">
                  <el-input v-trim v-model="listQuery.declare_keys" placeholder="请输入" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="海关编码" prop="hs_code">
                  <el-input v-trim v-model="listQuery.hs_code" placeholder="请输入" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="create_user_name">
                  <el-input v-trim v-model="listQuery.create_user_name" placeholder="请输入" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备注" prop="memo">
                  <el-input v-trim v-model="listQuery.memo" placeholder="请输入" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="修改人" prop="update_user_name">
                  <el-input v-trim v-model="listQuery.update_user_name" placeholder="请输入" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="最后修改日期" prop="time">
                  <el-date-picker
                    :unlink-panels="false"
                    v-trim v-model="time"
                    value-format="yyyy-MM-dd"
                    format="yyyy-MM-dd"
                    style="width: 100%;vertical-align: middle;"
                    type="daterange"
                    range-separator="—"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                    @change="changeUpdateTime"
                    @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="" prop="is_oak">
                  <el-checkbox v-trim v-model="listQuery.is_oak" true-label="1" false-label="0">过滤OAK货品缺失数据</el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="" prop="not_is_oak">
                  <el-checkbox v-trim v-model="listQuery.not_is_oak" true-label="1" false-label="0">仅看OAK货品缺失数据</el-checkbox>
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
          <el-button v-waves size="mini" class="hasIcon-btn" round type="default" icon="el-icon-s-promotion" @click="multipleEditExpiry">批量修改保质期</el-button>
          <!-- <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-download">导出选择</el-button> -->
        </div>
      </el-col>
    </el-row>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :selection="true"
      height="72vh"
      @refresh="getList"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll"
      @selectChange="selectChange"
      @rightMenuOperation="rightMenuOperation">
      <template slot="sku_no" slot-scope="slotProps">
        <a target="_blank" rel="noopener noreferrer" @click="handleOpenDetail(slotProps.row)">{{ slotProps.row.sku_no }}</a>
      </template>
      <template slot="status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
      <template slot="validity_days" slot-scope="slotProps">
        <span v-if="slotProps.row.is_expire>0">长期有效</span>
        <span v-else>{{ slotProps.row.validity_days }}天</span>
      </template>
      <template slot="record_status" slot-scope="slotProps">
        <span :class="slotProps.row.record_status==='1'?'':'colord9'">{{ slotProps.row.record_status>0?'正常':'锁定' }}</span>
      </template>
    </CommonTable>
    <!-- 新增导入 -->
    <Recombination ref="RecombinationAdd" :title="titleName" :icon-flag="false" top="2vh" width="625" @handleBeforeClose="dialogVisibleAdd=false">
      <div slot="body">
        <div style="margin:5px 0 10px 25px">从
          <el-select v-trim v-model="warehouse_no" class="filter-item" clearable style="width: 150px;" placeholder="选择仓库" filterable>
            <el-option v-for="item in baseInfo.wms_outsource_bonded_warehouse" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          导入
        </div>
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <AddImport v-if="dialogVisibleAdd" :warehouse_no="warehouse_no" @handlerSuccess="handlerSuccess" @handleCloseThat="handleAddCloseThat" @refresh="getList"/>
        </transition>
      </div>
    </Recombination>
    <!-- 批量修改保质期 -->
    <Recombination ref="RecombinationMul" :title="titleName" :icon-flag="false" top="2vh" width="500" @handleBeforeClose="dialogVisibleMul=false">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <MultipleEdit v-if="dialogVisibleMul" :flag="flag" :obj-data="detailData" @handlerSuccess="handlerSuccess" @handleCloseThat="handleMulCloseThat" @refresh="getList" />
        </transition>
      </div>
    </Recombination>
    <!-- 更换备案编号 -->
    <Recombination ref="RecombinationNo" :title="titleName" :icon-flag="false" top="15vh" width="500" @handleBeforeClose="dialogVisibleNo=false">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <ChangeNo v-if="dialogVisibleNo" :obj-data="activeTableRow" @handlerSuccess="handlerSuccess" @handleCloseThat="handleCloseNo" @refresh="getList" />
        </transition>
      </div>
    </Recombination>
    <!-- 修改出库顺序 -->
    <Recombination ref="RecombinationOrder" :title="titleName" :icon-flag="false" top="15vh" width="500" @handleBeforeClose="dialogVisibleOrder=false">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <ChangeOrder v-if="dialogVisibleOrder" :obj-data="activeTableRow" @handlerSuccess="handlerSuccess" @handleCloseThat="handleCloseOrder" @refresh="getList" />
        </transition>
      </div>
    </Recombination>
    <!-- 锁定/解锁 -->
    <Recombination ref="RecombinationLock" :title="titleName" :icon-flag="false" top="15vh" width="500" @handleBeforeClose="dialogVisibleLock=false">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <ChangeLock v-if="dialogVisibleLock" :obj-data="activeTableRow" :lock-type="lockType" @handlerSuccess="handlerSuccess" @handleCloseThat="handleCloseLock" @refresh="getList" />
        </transition>
      </div>
    </Recombination>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>订单详情</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.warehouse_code=='SQ'" size="mini" icon="el-icon-edit" @click.native="handleChangeNo(activeTableRow)">
          <span>更换备案编号</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="editExpiryDate(activeTableRow)">
          <span>修改保质期</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="editStockOutOrder(activeTableRow)">
          <span>修改出库顺序</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.record_status==0" size="mini" icon="el-icon-lock" @click.native="editStockOutLock(activeTableRow, 0)">
          <span>锁定</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.record_status==1" size="mini" icon="el-icon-unlock" @click.native="editStockOutLock(activeTableRow, 1)">
          <span>解除锁定</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" type="wms_goods_tbl" title="操作日志" show-type="text" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <UploadTemplate ref="uploadTemplate" :max-files="1" template-code="sq_records_import" @submitFile="submitFile" />
  </div>

</template>

<script>
import {
  GetGoodsList,
  ExportWmsGoods,
  ImportGoodsExcel
} from '@/api/bhStockControl/recordsGoodsList'
import { GetBaseDataByCondition, GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, deepClone } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AddImport from './components/AddImport' // 导入模板
import MultipleEdit from './components/MultipleEdit' // 多选修改保质期
import ChangeNo from './components/ChangeNo'
import ChangeOrder from './components/ChangeOrder'
import ChangeLock from './components/ChangeLock'
import '@/styles/bhStockControl/index.scss'
import UploadTemplate from '@/components/UploadTemplate'
import Log from '@/components/Log'

export default {
  name: 'RecordsGoodsList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Recombination,
    AddImport,
    MultipleEdit,
    UploadTemplate,
    ChangeNo,
    ChangeOrder,
    ChangeLock,
    Log
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      time: '', // 修改日期
      time1: '', // 建单日期
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      dialogVisibleAdd: false, //
      dialogVisibleMul: false, //
      dialogVisibleNo: false,
      dialogVisibleOrder: false,
      dialogVisibleLock: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        barcode: '',
        wdt_no: '',
        validity_day_begin: '',
        validity_day_end: '',
        is_validity: '',
        create_user_name: '',
        manufacturer_name: '',
        update_user_name: '',
        is_expire: 0,
        declare_keys: '',
        hs_code: '',
        memo: '',
        not_is_oak: 0,
        is_oak: 0,
        record_barcode: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      skuTypeList: [],
      skuStateList: [],
      titleName: '批量编辑',
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      isShowSelection: false, // 是否显示选中项顶部显示栏
      multipleSelection: [],
      flag: 1, // 1 单选 2 批量
      btnPrev: false,
      btnNext: false,
      baseInfo: {},
      isValidityList: [
        {
          name: '是',
          value: 1
        },
        {
          name: '否',
          value: 0
        }
      ],
      csvFlag: false, // 导出
      warehouse_no: '',
      uploadFormdata: {},
      uploadLoading: false,
      lockType: 1 // 0锁定 1解除锁定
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
    if (this.$route.query.obj) {
      // this.listQuery.barcode = this.$route.query.obj.barcode
      // this.listQuery.record_barcode = this.$route.query.obj.record_barcode
      // this.listQuery.validity_days = this.$route.query.obj.validity_days
      this.listQuery.wdt_no = this.$route.query.obj.spec_no
    }
    this.getInfo()
    this.getList()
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
    deepClone,
    checkPermissionByMeta,
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */

    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.listQuery.barcode = ''
      this.time = ''
      this.$set(this.listQuery, 'validity_day_end', '')
      this.$set(this.listQuery, 'is_expire', 0)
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
      // 建单时间 建单最晚时间
      if (this.time1 && this.time1.length > 0) {
        listQuery.wms_create_time_start = this.time1[0]
        listQuery.wms_create_time_end = this.time1[1]
      } else {
        listQuery.wms_create_time_start = ''
        listQuery.wms_create_time_end = ''
      }
      // 建单时间 建单最晚时间
      if (this.time && this.time.length > 0) {
        listQuery.update_time_start = this.time[0]
        listQuery.update_time_end = this.time[1]
      } else {
        listQuery.update_time_start = ''
        listQuery.update_time_end = ''
      }
      this.listQuery.validity_day_begin &&
        (listQuery.validity_day_begin = listQuery.validity_day_begin)
      this.listQuery.validity_day_end &&
        (listQuery.validity_day_end = listQuery.validity_day_end)
      GetGoodsList({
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
        codetypes: 'wms_goods_type,wms_goods_status,wms_outsource_bonded_warehouse,wms_record_status'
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
     * @description: 更改建单时间
     * @param {type}
     * @return {type}
     */
    changeCreateTime() {
      this.$set(
        this.listQuery,
        'wms_create_time_start',
        (this.time1 && this.time1[0]) || ''
      )
      this.$set(
        this.listQuery,
        'wms_create_time_end',
        (this.time1 && this.time1[1]) || ''
      )
      // this.handleFilter();
    },
    /**
     * @description: 修改时间
     * @param {*}
     * @return {*}
     */
    changeUpdateTime() {
      this.$set(
        this.listQuery,
        'update_time_start',
        (this.time && this.time[0]) || ''
      )
      this.$set(
        this.listQuery,
        'update_time_end',
        (this.time && this.time[1]) || ''
      )
    },
    /**
     * @description: 创建 导入
     * @param {*}
     * @return {*}
     */
    handleImport() {
      this.$refs.RecombinationAdd.handleOpenDialog()
      this.dialogVisibleAdd = true
      this.titleName = '导入备案货品'
      this.warehouse_no = ''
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
        path: 'recordsGoodsDetail',
        query: {
          warehouse_code: obj.warehouse_code,
          id: obj.id,
          sku: obj.sku_no,
          btnPrev: this.btnPrev,
          btnNext: this.btnNext,
          t: +new Date(),
          backUrl: 'recordsGoodsList'
        }
      })
      console.log(this.activeTableRow)
    },
    /**
     * @description: 修改保质期
     * @param {*}
     * @return {*}
     */
    editExpiryDate(row) {
      this.$refs.RecombinationMul.handleOpenDialog()
      this.dialogVisibleMul = true
      this.detailData = []
      this.detailData.push({ ...row })
      this.flag = 1
      this.titleName = `编辑`
    },
    /**
     * @description: 全选
     * @param {*}
     * @return {*}
     */
    handleSelectionChangeAll(data) {
      const isAllTrue = true
      const cpdata = deepClone(data)
      console.log(cpdata)
      // cpdata.forEach(element => {
      //     if (element.spec_no !== cpdata[0].spec_no) {
      //         isAllTrue = false;
      //     };
      // });
      // if (!isAllTrue) {
      //     this.closeFloatHeader();
      //     return this.$message({
      //         type: "error",
      //         message: "请选择相同货品编号"
      //     });
      // };
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    selectChange() {},
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    multipleEditExpiry() {
      if (this.multipleSelection.length < 1) return
      this.$refs.RecombinationMul.handleOpenDialog()
      this.dialogVisibleMul = true
      this.detailData = []
      this.detailData.push(...this.multipleSelection)
      this.flag = 2
      this.titleName = `批量编辑（已选 ${this.multipleSelection.length} 项）`
    },
    /**
     * @description: 获取子组件确定后的值
     * @param {*} data
     * @return {*}
     */
    getSelectionData(data) {
      let cpData = [] // 子组件返回数据
      let _spec_no = '' // 选中的字段数据 例如备案编号
      cpData = deepClone(data)
      _spec_no = cpData.length > 0 && cpData[0].spec_no
      this._spec_no = _spec_no
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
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
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleAddCloseThat(val) {
      this.dialogVisibleAdd = false
      this.$refs.RecombinationAdd.handleClose()
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleMulCloseThat(val) {
      this.$refs.RecombinationMul.handleClose()
      this.dialogVisibleMul = false
    },
    /**
     * @description: 成功回调
     * @param {*}
     * @return {*}
     */
    handlerSuccess() {
      this.handleAddCloseThat()
      this.handleMulCloseThat()
      this.handleCloseNo()
      this.handleCloseOrder()
      this.handleCloseLock()
      this.getList()
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.wms_goods_status &&
        this.baseInfo.wms_goods_status.forEach(element => {
          if (element.value == row.status) {
            returnVal.push(element.name)

            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */

    handleDownload(data = {}) {
      const { tableListQuery = {}} = data
      const listQuery = Object.assign({}, this.listQuery)
      // 建单时间 建单最晚时间
      if (this.time1 && this.time1.length > 0) {
        listQuery.wms_create_time_start = this.time1[0]
        listQuery.wms_create_time_end = this.time1[1]
      } else {
        listQuery.wms_create_time_start = ''
        listQuery.wms_create_time_end = ''
      }
      // 建单时间 建单最晚时间
      if (this.time && this.time.length > 0) {
        listQuery.update_time_start = this.time[0]
        listQuery.update_time_end = this.time[1]
      } else {
        listQuery.update_time_start = ''
        listQuery.update_time_end = ''
      }
      this.listQuery.validity_day_begin &&
        (listQuery.validity_day_begin = listQuery.validity_day_begin)
      this.listQuery.validity_day_end &&
        (listQuery.validity_day_end = listQuery.validity_day_end)
      this.csvFlag = true
      ExportWmsGoods(listQuery).then(res => {
        this.csvFlag = false
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 导入
    handleUpload() {
      this.uploadFormdata.filePath = ''
      this.$refs.uploadTemplate.handleOpen()
    },
    submitFile(path) {
      this.uploadFormdata.filePath = path
      this.uploadLoading = true
      ImportGoodsExcel(this.uploadFormdata)
        .then(res => {
          this.uploadLoading = false
          if (res.data.res_status_code == 0) {
            if (res.data.res_message) {
              this.$message({
                type: 'warning',
                message: res.data.res_message
              })
            } else {
              this.getList()
              this.$message({
                type: 'success',
                message: '导入成功'
              })
            }
            this.$refs.uploadTemplate.handleClose()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
        .catch(res => {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
    },
    // 更换备案编号
    handleChangeNo(row) {
      this.titleName = '更换备案编号'
      this.$refs.RecombinationNo.handleOpenDialog()
      this.dialogVisibleNo = true
    },
    handleCloseNo() {
      this.$refs.RecombinationNo.handleClose()
      this.dialogVisibleNo = false
    },
    // 修改出库顺序
    editStockOutOrder(row) {
      this.titleName = '修改出库顺序'
      this.$refs.RecombinationOrder.handleOpenDialog()
      this.dialogVisibleOrder = true
    },
    handleCloseOrder() {
      this.$refs.RecombinationOrder.handleClose()
      this.dialogVisibleOrder = false
    },
    // 锁定/解锁
    editStockOutLock(row, type) {
      // type 0锁定 1解除锁定
      this.titleName = '操作'
      this.lockType = type
      this.$refs.RecombinationLock.handleOpenDialog()
      this.dialogVisibleLock = true
    },
    handleCloseLock() {
      this.$refs.RecombinationLock.handleClose()
      this.dialogVisibleLock = false
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
/deep/.advancedBtn {
  margin: 0px 0 -20px 0;
}
</style>
