<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-09-22 10:54:49
 * @LastEditors: etong
 * @LastEditTime: 2020-11-20 13:46:42
-->
<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.client_username" placeholder="请输入客户名称" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.client_phone" placeholder="请输入客户电话" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.salesman_id" class="filter-item" clearable style="width: 200px;" placeholder="请选择业务员" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in salesman_user_id_list" :key="item.id" :label="item.user_name" :value="item.id"/>
      </el-select>
      <el-select v-trim v-model="listQuery.review_status" class="filter-item" clearable style="width: 200px;" placeholder="审核状态" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in tfx_review_statusList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.cooperation_status" class="filter-item" clearable style="width: 200px;" placeholder="合作状态" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in tfx_cooperation_statusList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">添加</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-upload2" @click.native="handleImportOpen">导入</el-button>
      <el-button v-waves :disabled="exportExcelFlag" :icon="exportExcelFlag ? 'el-icon-loading':'el-icon-download'" class="filter-item" type="primary" @click.native="handleExportExcel(1)">导出</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :data="list"
      :row-style="{height:'40px'}"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @header-dragend="handleDragent">
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='client_code'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='客户编码' prop='trade_no' align="left" width="130" fixed > -->
          <template slot-scope="scope">
            <div>
              <span ref="list-copy" style="cursor:pointer;">{{ scope.row.client_code }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='client_username'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='客户网名' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <a rel="noopener noreferrer" @click="handleEdit(scope.row)">{{ scope.row.client_username }}</a>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='shop_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='店铺名称' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.shop_name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='review_status'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='审核状态' prop='trade_status' align="center" width="100" fixed> -->
          <template slot-scope="scope">
            <el-tag v-if="scope.row.review_status == '01'" type="info" >草稿</el-tag>
            <el-tag v-if="scope.row.review_status == '05'">待审核</el-tag>
            <el-tag v-if="scope.row.review_status == '10'" type="warning">已审核</el-tag>
            <el-tag v-if="scope.row.review_status == '15'" type="danger">已驳回</el-tag>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='cooperation_status'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='合作状态' prop='trade_status' align="center" width="100" fixed> -->
          <template slot-scope="scope">
            <el-tag v-if="scope.row.cooperation_status == '01'" type="info" >未合作</el-tag>
            <el-tag v-if="scope.row.cooperation_status == '02'">合作中</el-tag>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='group_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='客户分组' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.group_name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='client_phone'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='客户电话' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.client_phone }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='biz_customer_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='结算主体' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <div>
                <el-tag v-if="scope.row.biz_customer_type == '0'" >公司</el-tag>
                <el-tag v-if="scope.row.biz_customer_type == '1'" type="success">个人</el-tag>
              </div>
              <span>{{ scope.row.biz_customer_name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='settle_account'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='结算账户' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.settle_method_name + "/"+ scope.row.settle_account }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='account_credentials'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='账户凭证' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div class="encloseImg">
              <el-image :preview-src-list="[`${BASE_CDN_API}${scope.row.account_credentials}`]" :src="`${BASE_CDN_API}${scope.row.account_credentials}`" fit="scale-down"/>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='protocol'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='协议' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div class="encloseImg">
              <el-image :preview-src-list="[`${BASE_CDN_API}${scope.row.protocol}`]" :src="`${BASE_CDN_API}${scope.row.protocol}`" fit="scale-down"/>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='shop_link'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='店铺链接' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <a :href="scope.row.shop_link" target="_blank" rel="noopener noreferrer">{{ scope.row.shop_link }}</a>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='salesman_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='业务员' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.salesman_name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='update_user_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='更新人' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.update_user_name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='update_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='更新时间' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ parseTime(scope.row.update_time) }}</span>
            </div>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          v-if="(checkPermissionByMeta('taoDistributionOpr',this.$route.meta.page_functions)=='9' && (activeTableRow.review_status == '01' || activeTableRow.review_status == '15'))"
          size="mini"
          icon="el-icon-position"
          @click.native="handleAdopt(activeTableRow)">
          <span>提交审核</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="(checkPermissionByMeta('taoDistributionOpr',this.$route.meta.page_functions)=='9' && (activeTableRow.review_status != '05'))"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="(checkPermissionByMeta('taoDistributionCustomCheck',this.$route.meta.page_functions)=='9' && (activeTableRow.review_status == '05' ))"
          size="mini"
          icon="el-icon-position"
          @click.native="submitAdopt(activeTableRow)">
          <span>审核</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="(checkPermissionByMeta('taoDistributionOpr',this.$route.meta.page_functions)=='9' && (activeTableRow.review_status != '05'))"
          size="mini"
          icon="el-icon-video-play"
          @click.native="handleDel(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-video-play"
          @click.native="seeAccountHistory(activeTableRow)">
          <span>账户历史</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="tfx_customer_info_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 导入模态框 -->
    <UploadTemplate ref="uploadTemplate" :example-file-url="exampleFileUrl" :example-file-name="exampleFileName" @submitFile="submitFile" />
    <!-- 新增编辑 -->
    <Recombination
      ref="Recombination"
      :key="'1'"
      :is-allow-esc-close="isAllowEscClose"
      :width="isShowLog?1440:1200"
      :icon-flag="typeFlag > 2"
      :type="'tfx_customer_info_tbl'"
      :active-name="'approveRecord'"
      :is-show-log="isShowLog"
      :id="detailId"
      :btn-prev="btnPrev"
      :btn-next="btnNext"
      :title="titleName"
      top="2vh"
      @handleArrowUp="handleArrowUp"
      @handleArrowDown="handleArrowDown"
      @handleArrowReresh="handleArrowReresh"
      @handleBeforeClose="handleBeforeClose">
      <span slot="title-wrapper">
        <el-tag v-if="activeTableRow.review_status == '01'" type="info" >草稿</el-tag>
        <el-tag v-if="activeTableRow.review_status == '05'">待审核</el-tag>
        <el-tag v-if="activeTableRow.review_status == '10'" type="warning">已审核</el-tag>
        <el-tag v-if="activeTableRow.review_status == '15'" type="danger">已驳回</el-tag>
      </span>
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <MaintainCustomeInfo v-if="recombinationShow" :obj-data="objData" :flag.sync="typeFlag" @handleCloseThat="handleCloseThat" @handleFreshThat="handleFreshThat"/>
        </transition>
      </div>
      <template slot="tab_body">
        <el-tab-pane label="审批记录" name="approveRecord">
          <ApproveRecord :b-pmschedule-list="BPMScheduleList" :id="detailId"/>
        </el-tab-pane>
        <el-tab-pane :label="'操作日志('+logtotal+')'" name="operationLog">
          <OperationLog :type="'tfx_customer_info_tbl'" :id="detailId" :logtotal.sync="logtotal" />
        </el-tab-pane>
      </template>
    </Recombination>
    <el-dialog v-if="dialogHistoryVisible" :visible.sync="dialogHistoryVisible" :close-on-click-modal="false" :append-to-body="true" title="账户历史" width="600px">
      <el-table
        v-loading="historyListLoading"
        :data="historyList"
        :row-style="{height:'40px'}"
        :height="height-50-summaryHeight"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle">
        <el-table-column label="序号" align="left" type="index" width="40"/>
        <!-- 分组名称 -->
        <el-table-column label="结算账户" prop="operation_log" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.operation_log }}</span>
          </template>
        </el-table-column>
        <el-table-column label="生效时间" prop="operation_date_time" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.operation_date_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="更新人" prop="user_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.user_name }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="hisToryTotal>0" :total="hisToryTotal" :page.sync="historyListQuery.page_no" :limit.sync="historyListQuery.page_size" @pagination="getAccountHistoryList" />
    </el-dialog>

  </div>
</template>

<script>
import {
  GetCustomerInfoList, // 获取列表
  GetCustomerInfoDetails, // 查看详情
  SubmitCustomerInfo, // 提交审核
  DaletedCustomerInfo, // 删除客户信息
  GetAccountHistory, // 账户历史数据
  ImportCustomerInfo, // 导入方法
  GetCustomerBPMSchedule // bpm
} from '@/api/taoDistribution/TaoDistributionCustomerManagement'
import { GetBankAccountListByApplicationType, GetSalesmanUserList, GetBaseDataByCodetype, GetWarehouseList, GetLogisticsInfoList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import MaintainCustomeInfo from './components/MaintainCustomeInfo' // 客户管理
import Recombination from '@/components/Recombination'
import UploadTemplate from '@/components/UploadTemplate'
import ApproveRecord from '@/components/ApproveRecord' // 审批记录
import OperationLog from '@/components/OperationLog' // 操作日志
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'TaoDistributionCustomerManagement',
  components: {
    Pagination,
    Contextmenu,
    AdvancedSearch,
    HeaderContextmenu,
    Log,
    Recombination,
    MaintainCustomeInfo,
    UploadTemplate, // 上传文件
    ApproveRecord, // 审批记录
    OperationLog // 操作历史
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      logtotal: 0, // 弹框中操作日志的长度
      salesman_user_id_list: [], // 业务员下拉接口
      tfx_review_statusList: [], // 淘分销审核状态
      tfx_cooperation_statusList: [], // 淘分销合作状态
      total: 0,
      activeTableRow: {},
      list: [], // 列表数据
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      historyList: [], // 账户历史数据列表数据
      historyListLoading: false, // 账户历史loading
      historyListQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      summaryHeight: 0,
      dialogVisible: false, // 新增弹框
      saveLoading: false, // 保存
      title: '', //
      ruleForm: {
        id: 0,
        group_name: '' // 分组名称
      },
      formdata: {},
      rules: {

      },
      typeFlag: null, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      detailId: null, // 记录查看时更改的id
      objData: {}, // 传入子组件
      titleName: '', // 修改和查看模态框名称\
      btnPrev: false,
      btnNext: false,
      isShowLog: false,
      exportExcelFlag: false, // 导出excel时间慢
      field_conf: {},
      isAllowEscClose: false, // 是否允许按esc关闭弹框
      recombinationShow: false, //
      exampleFileUrl: process.env.BASE_Download_API + 'Templates/淘分销客户导入模板.xlsx', // 模板导入实例文件地址
      exampleFileName: '淘分销客户导入模板', // 模板导入实例文件名称
      dialogHistoryVisible: false, // 账户历史
      hisToryTotal: 0, // 账户历史数据总数
      BPMScheduleList: [] // bpm流程轨迹
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    this.getList()
  },

  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    checkPermissionByMeta,
    parseTime,
    amountFormat,
    getInfo() {
      // 获取业务员
      GetSalesmanUserList().then(response => {
        if (response.data.res_status_code == 0) {
          this.salesman_user_id_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 审核状态
      GetBaseDataByCodetype({ codetype: 'tfx_review_status' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.tfx_review_statusList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 合作状态
      GetBaseDataByCodetype({ codetype: 'tfx_cooperation_status' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.tfx_cooperation_statusList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 清空查询条件
         * @param {type}
         * @return {type}
         */
    clearQuery() {
      this.listQuery.time1 = []
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
         * @description: 查询列表
         * @param {type}
         * @return {type}
         */
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      this.$route.query.group_id && (listQuery['group_id'] = this.$route.query.group_id)
      GetCustomerInfoList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.field_conf = response.data.res_content.field_conf
          this.$nextTick(() => {
            this.$refs['table'].doLayout()
          })
          this.$nextTick(() => {
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else {
          return this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 查询账户历史列表
         * @param {type}
         * @return {type}
         */
    getAccountHistoryList() {
      this.historyListLoading = true
      const historyListQuery = Object.assign({}, this.historyListQuery)
      historyListQuery.id = this.activeTableRow.id
      GetAccountHistory(historyListQuery).then(response => {
        this.historyListLoading = false
        if (response.data.res_status_code == 0) {
          this.historyList = response.data.res_content.data_list
          this.historyTotal = response.data.res_content.total_count
          this.$nextTick(() => {
            this.$refs['table'].doLayout()
          })
          this.$nextTick(() => {
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else {
          return this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 新增
         * @param {type}
         * @return {type}
         */
    handleAdd(row) {
      this.$refs.Recombination.handleOpenDialog()
      this.typeFlag = 1
      this.activeTableRow = {}
      this.objData = {}
      this.titleName = '新增客户'
      this.recombinationShow = true
      this.isShowLog = false
    },
    /**
         * @description: 修改
         * @param {type}
         * @return {type}
         */
    handleEdit(row) {
      this.$refs.Recombination.handleOpenDialog()
      this.typeFlag = 2
      this.titleName = '修改客户'
      this.recombinationShow = true
      this.detailId = row.id
      this.getDetail(row.id, 0)
      this.showTheBPM(row.id)
      console.log(this.detailId)
      this.isShowLog = true
    },
    /**
         * @description: 刷新
         * @param {type}
         * @return {type}
         */
    handleFreshThat(row) {
      this.detailId = row.id
      this.handleArrowReresh()
      this.handleFilter()
    },
    /**
         * @description: 审核
         * @param {type}
         * @return {type}
         */
    submitAdopt(row) {
      this.$refs.Recombination.handleOpenDialog()
      this.typeFlag = 3
      this.titleName = '修改客户'
      this.recombinationShow = true
      this.detailId = row.id
      this.getDetail(row.id, 0)
      this.showTheBPM(row.id)
      console.log(this.detailId)
      this.isShowLog = true
    },
    /**
         * @description: 删除
         * @param {type}
         * @return {type}
         */
    handleDel(row) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DaletedCustomerInfo({ id: row.id }).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '删除成功'
            })
            this.handleFilter()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }).catch((err) => {
        this.$message({
          type: 'info',
          message: '已取消提交'
        })
      })
    },
    /**
         * @description: 提交客审
         * @param {type}
         * @return {type}
         */
    handleAdopt(row) {
      this.$confirm('是否提交审核?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            SubmitCustomerInfo({
              id: row.id
            }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '提交成功！'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {
        // this.$message({
        //     type: "info",
        //     message: "已取消操作"
        // });
      })
    },
    /**
         * @description: 打开右键
         * @param {type}
         * @return {type}
         */
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
      this.list.forEach((item, index) => {
        if (row.id === item.id) {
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
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    /**
         * @description: 上一条数据
         * @param {type}
         * @return {type}
         */
    handleArrowUp() {
      this.getDetail(this.detailId, -1)
    },
    /**
         * @description: 下一条数据
         * @param {type}
         * @return {type}
         */
    handleArrowDown() {
      this.getDetail(this.detailId, 1)
    },
    /**
         * @description: 刷新
         * @param {type}
         * @return {type}
         */
    handleArrowReresh() {
      this.getDetail(this.detailId, 0)
      this.showTheBPM(this.detailId)
    },
    /**
         * @description: 查看账户历史
         * @param {type}
         * @return {type}
         */
    seeAccountHistory() {
      this.dialogHistoryVisible = true
      this.getAccountHistoryList()
    },
    /**
         * @description: 请求详情
         * @param {type}
         * @return {type}
         */
    getDetail(id, offset) {
      GetCustomerInfoDetails({
        id,
        offset,
        next: this.btnNext,
        prev: this.btnPrev,
        ...this.listQuery

      }).then(response => {
        if (response.data.res_status_code == 0) {
          const res_content = response.data.res_content
          this.activeTableRow = res_content.data
          this.objData = res_content.data // 传入子组件
          this.btnNext = res_content.next
          this.btnPrev = res_content.prev
          this.detailId = res_content.data.id
          Math.abs(offset) > 0 && this.showTheBPM(this.detailId)
          if (+this.typeFlag === 4) {
            return
          }
          this.titleName = `客户详情：ID${res_content.data.id}`
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 取消按钮关闭模态框
         * @param {type}
         * @return {type}
         */
    handleCloseThat(val) {
      this.$refs.Recombination.handleClose()
      this.recombinationShow = false
      this.isShowLog = false
      this.objData = {}
      if (val) {
        this.handleFilter()
      }
    },
    /**
         * @description: 关闭
         * @param {type}
         * @return {type}
         */
    handleBeforeClose() {
      this.recombinationShow = false
      this.isShowLog = false
      this.objData = {}
      this.handleFilter()
    },
    /**
         * @description: 新建修改保存
         * @param {type}
         * @return {type}
         */
    handleSave(type) {

    },
    /**
         * @description: 打开导入弹框
         * @param {type}
         * @return {type}
         */
    handleImportOpen() {
      this.$refs.uploadTemplate.handleOpen()
    },
    /**
         * @description: 点击导出excel
         * @param type {number} 1 导出 2 强制财审导出
         * @return {type}
         */
    handleExportExcel(type) {
      this[`${+type === 2 ? 'exportFinaceCheckExcelFlag' : 'exportExcelFlag'}`] = true
      GetCustomerInfoList({ ...this.listQuery, export_excel: type }).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this[`${+type === 2 ? 'exportFinaceCheckExcelFlag' : 'exportExcelFlag'}`] = false
      })
    },
    /**
         * @description: 导入确认按钮
         * @param {type}
         * @return {type}
         */
    submitFile(file_path) {
      ImportCustomerInfo({
        path: file_path
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$refs.uploadTemplate.handleClose()
          this.handleFilter()
        } else {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    /**
         * @description: 获取bpm活动轨迹
         * @param {type}
         * @return {type}
         */
    showTheBPM(id) {
      this.BPMScheduleList = []
      const params = {
        id
      }
      GetCustomerBPMSchedule(params).then(
        response => {
          if (response.data.res_status_code == 0) {
            const res_content = response.data.res_content
            this.BPMScheduleList = res_content.sort(this.compare('Step'))
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    compare(p) {
      return function(pre, next) {
        return next[p] - pre[p]
      }
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
    a {
        color: rgb(66, 185, 131);
        text-decoration: underline;
    }
    /* 用来设置当前页面element全局table 选中某行时的背景色*/
    /deep/.el-table__body tr.current-row > td {
        background-color: #f0f9eb !important;
    }
</style>
