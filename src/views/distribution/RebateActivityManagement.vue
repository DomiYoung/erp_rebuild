<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-09-22 10:54:49
 * @LastEditors: etong
 * @LastEditTime: 2020-11-05 10:04:20
-->
<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <span class="filter-item date-picker-smaller">
            <el-date-picker
              v-trim
              v-model="time1"
              :picker-options="pickerOptions"
              type="daterange"
              size="mini"
              value-format="yyyy-MM-dd"
              format="yyyy-MM-dd"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              @keyup.enter.native="handleFilter"
              @change="changeCreateTime"/>
          </span>
          <el-select v-trim v-model="listQuery.activity_type" class="filter-item" clearable style="width: 200px;" placeholder="活动类型" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in activity_type_list" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.return_dimension" class="filter-item" clearable style="width: 200px;" placeholder="活动维度" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in tfx_activity_dimensionList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.examine_status" class="filter-item" clearable style="width: 200px;" placeholder="活动状态" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in tfx_activity_statusList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.name" placeholder="请输入活动名称" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.create_user_name" placeholder="请输入创建人" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">添加</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="商品编码" prop="goods_code">
                  <el-input v-trim v-model="listQuery.goods_code" placeholder="请输入商品编码" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="商品名称" prop="goods_name">
                  <el-input v-trim v-model="listQuery.goods_name" placeholder="请输入商品名称" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="客户/店铺编码" prop="customer_code">
                  <el-input v-trim v-model="listQuery.customer_code" placeholder="请输入客户/店铺编码" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="客户/店铺名称" prop="customer_name">
                  <el-input v-trim v-model="listQuery.customer_name" placeholder="请输入客户/店铺名称" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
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
        <el-table-column v-if="item.field_code=='activity_code'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='活动编码' prop='trade_no' align="left" width="130" fixed > -->
          <template slot-scope="scope">
            <div>
              <span ref="list-copy" style="cursor:pointer;">{{ scope.row.activity_code }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='活动名称' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='activity_type'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='活动类型' prop='trade_status' align="center" width="100" fixed> -->
          <template slot-scope="scope">
            <el-tag v-if="scope.row.activity_type == '1'" type="info" >淘分销返佣</el-tag>
            <el-tag v-if="scope.row.activity_type == '2'">淘分销退运费</el-tag>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='return_dimension'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='维度' prop='trade_status' align="center" width="100" fixed> -->
          <template slot-scope="scope">
            <span v-if="scope.row.return_dimension == 0" >销量</span>
            <!-- 预定 虚拟单使用 -->
            <span v-if="scope.row.return_dimension == 1" type="info">销售额</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='rule_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='规则' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.rule_name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='remarks'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='备注' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.remarks }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='start_validity_date'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='有效期' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ `${parseTime(scope.row.start_validity_date)}-${parseTime(scope.row.end_validity_date)}` }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='all_customer_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='参与活动店铺/客户' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <!-- <div>
                    <span><a>{{ `${scope.row.all_customer_name.length>1?`(${scope.row.all_customer_name.length})`:''} `}}</a> {{` ${scope.row.all_customer_name.length>=1?scope.row.all_customer_name[0]:''}` }}</span>
                </div> -->
            <el-popover :width="scope.row.all_customer_name.length>1?'600':'150'" popper-class="nickname-tooltip-container" placement="right" trigger="click">
              <!-- <el-row :gutter="2">
                        <el-col v-for="(item,index) in scope.row.seller_nickname.split(',')" :key="index" :span="scope.row.seller_nickname.split(',').length>5?6:6">{{item}}</el-col>
                    </el-row> -->
              <table class="custome-show-tip-table">
                <tr v-for="(item,index) in scope.row.all_customer_name" v-if="scope.row.all_customer_name.length>4 && (index)%4===0" :key="index">
                  <td>{{ scope.row.all_customer_name[index]==null?"":scope.row.all_customer_name[index] }}</td>
                  <td>{{ scope.row.all_customer_name[index+1]==null?"":scope.row.all_customer_name[index+1] }}</td>
                  <td>{{ scope.row.all_customer_name[index+2]==null?"":scope.row.all_customer_name[index+2] }}</td>
                  <td>{{ scope.row.all_customer_name[index+3]==null?"":scope.row.all_customer_name[index+3] }}</td>
                </tr>
                <tr v-if="scope.row.all_customer_name.length>1&&scope.row.all_customer_name.length<=4">
                  <td>{{ scope.row.all_customer_name[0]==null?"":scope.row.all_customer_name[0] }}</td>
                  <td>{{ scope.row.all_customer_name[1]==null?"":scope.row.all_customer_name[1] }}</td>
                  <td>{{ scope.row.all_customer_name[2]==null?"":scope.row.all_customer_name[2] }}</td>
                  <td>{{ scope.row.all_customer_name[3]==null?"":scope.row.all_customer_name[3] }}</td>
                </tr>
                <tr v-if="scope.row.all_customer_name.length===1">
                  <td>{{ scope.row.all_customer_name[0]==null?"":scope.row.all_customer_name[0] }}</td>
                </tr>
              </table>
              <span slot="reference" class="primarycolor cp">{{ scope.row.all_customer_name.length>1?`(${scope.row.all_customer_name.length})`:'' }}{{ scope.row.all_customer_name[0] || '全部淘分销客户' }}</span>
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='goods_count'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='参与活动商品' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <a rel="noopener noreferrer" @click="gotoProductPage(scope.row)">{{ scope.row.goods_count }}</a>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='examine_status_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='状态' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <el-tag v-if="scope.row.examine_status == '01'" type="info" >草稿</el-tag>
            <!-- 审核中 -->
            <el-tag v-if="scope.row.examine_status == '05'">审核中(一级审核)</el-tag>
            <el-tag v-if="scope.row.examine_status == '10'">审核中(二级审核)</el-tag>
            <el-tag v-if="scope.row.examine_status == '15'">审核中(三级审核)</el-tag>
            <el-tag v-if="scope.row.examine_status == '20'">审核中(终审)</el-tag>
            <el-tag v-if="scope.row.examine_status == '25'" type="warning">未开始</el-tag>
            <el-tag v-if="scope.row.examine_status == '30'">进行中</el-tag>
            <el-tag v-if="scope.row.examine_status == '35'">已结束</el-tag>
            <el-tag v-if="scope.row.examine_status == '40'" type="danger">已驳回</el-tag>
            <el-tag v-if="scope.row.examine_status == '45'" type="danger">已作废</el-tag>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='create_user_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='创建人' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.create_user_name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='create_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='创建时间' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ parseTime(scope.row.create_time) }}</span>
            </div>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleLook(activeTableRow)">
          <span>查看详情</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="checkPermissionByMeta('tfxCustomCheck',this.$route.meta.page_functions)=='9' && (activeTableRow.examine_status == '01' || activeTableRow.examine_status == 40)"
          size="mini"
          icon="el-icon-position"
          @click.native="handleCommonOperator(activeTableRow, 'SubmitTfxActivity', 0)">
          <span>提交审核 </span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="checkPermissionByMeta('tfxCustomCheck',this.$route.meta.page_functions)=='9'&& activeTableRow.examine_status == '05'"
          size="mini"
          icon="el-icon-remove"
          @click.native="handleCommonOperator(activeTableRow, 'RevokeTfxActivity', 1)">
          <span>撤销审核</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="checkPermissionByMeta('tfxCustomCheck',this.$route.meta.page_functions)=='9' && (activeTableRow.examine_status == '01' || activeTableRow.examine_status == 40)"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="checkPermissionByMeta('tfxCustomCheck',this.$route.meta.page_functions)=='9' && (activeTableRow.examine_status == '01' || activeTableRow.examine_status == 40)"
          size="mini"
          icon="el-icon-delete"
          @click.native="handleCommonOperator(activeTableRow, 'DeleteTfxActivity', 3)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="checkPermissionByMeta('tfxCustomCheck',this.$route.meta.page_functions)=='9' && (activeTableRow.examine_status == 25 || activeTableRow.examine_status == 30 || activeTableRow.examine_status == 35)"
          size="mini"
          icon="el-icon-circle-close"
          @click.native="handleCommonOperator(activeTableRow, 'InvalidTfxActivity', 5)">
          <span>作废</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="checkPermissionByMeta('tfxCustomCheck',this.$route.meta.page_functions)=='9' && (activeTableRow.examine_status == 25 || activeTableRow.examine_status == 30 || activeTableRow.examine_status == 35)"
          size="mini"
          icon="el-icon-circle-close"
          @click.native="earlyDeadline(activeTableRow)">
          <span>提前截止</span>
        </el-dropdown-item>
        <!-- 只可业务操作 -->
        <el-dropdown-item v-if="checkPermissionByMeta('tfxCustomCheck',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-tickets" @click.native="handleCommonOperator(activeTableRow, 'CopyTfxActivity', 4)">
          <span>复制</span>
        </el-dropdown-item>
        <!-- 只可审批人操作 -->
        <el-dropdown-item
          v-if="checkPermissionByMeta('tfxAdminCheck',this.$route.meta.page_functions)=='9'&& (activeTableRow.examine_status == '05' || activeTableRow.examine_status == '10' || activeTableRow.examine_status == '15' || activeTableRow.examine_status == '20')"
          size="mini"
          icon="el-icon-s-custom"
          @click.native="handleAudit(activeTableRow)">
          <span>审核</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="tfx_activity_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 有权限控制 及 可修改可审核控制 目前不做上下条切换 -->
    <Recombination
      ref="Recombination"
      :is-allow-esc-close="isAllowEscClose"
      :active-name="'approveRecord'"
      :width="isShowLog?1140:900"
      :icon-flag="false"
      :type="'tfx_activity_tbl'"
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
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <TfxActivityDetail v-if="recombinationShow" :obj-data="objData" :flag.sync="typeFlag" @handleCloseThat="handleCloseThat" @handleFreshThat="handleFreshThat" />
        </transition>
      </div>
      <template slot="tab_body">
        <el-tab-pane label="审批记录" name="approveRecord">
          <ApproveRecord :b-pmschedule-list="BPMScheduleList" :id="detailId" />
        </el-tab-pane>
        <el-tab-pane :label="'操作日志('+logtotal+')'" name="operationLog">
          <OperationLog :type="'tfx_activity_tbl'" :id="detailId" :logtotal.sync="logtotal" />
        </el-tab-pane>
      </template>
      <template slot="title-wrapper">
        <el-tag v-if="activeTableRow.examine_status == '01'" type="info" >草稿</el-tag>
        <!-- 审核中 -->
        <el-tag v-if="activeTableRow.examine_status == '05'">审核中(一级审核)</el-tag>
        <el-tag v-if="activeTableRow.examine_status == '10'">审核中(二级审核)</el-tag>
        <el-tag v-if="activeTableRow.examine_status == '15'">审核中(三级审核)</el-tag>
        <el-tag v-if="activeTableRow.examine_status == '20'">审核中(终审)</el-tag>
        <el-tag v-if="activeTableRow.examine_status == '25'" type="warning">未开始</el-tag>
        <el-tag v-if="activeTableRow.examine_status == '30'">进行中</el-tag>
        <el-tag v-if="activeTableRow.examine_status == '35'">已结束</el-tag>
        <el-tag v-if="activeTableRow.examine_status == '40'" type="danger">已驳回</el-tag>
        <el-tag v-if="activeTableRow.examine_status == '45'" type="danger">已作废</el-tag>
      </template>
    </Recombination>
    <el-dialog v-if="dialogHistoryVisible" :visible.sync="dialogHistoryVisible" :close-on-click-modal="false" :append-to-body="true" title="提前截止" width="600px">
      <el-form ref="rejectToCustomerAuditForm" :model="formdata" label-position="right" label-width="120px">
        <el-form-item label="活动结束时间" prop="end_validity_date">
          <el-date-picker
            v-trim
            v-model="formdata.end_validity_date"
            :picker-options="pickerOptionsEnd"
            type="datetime"
            placeholder="请选择时间"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogHistoryVisible = false">取消</el-button>
        <el-button :loading="customerAuditLoading" type="primary" @click="handleCommonOperator(activeTableRow, 'EarlyEndTfxActivity', 6)">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetTfxActivityList, // 获取列表
  SubmitTfxActivity, // 提交
  RevokeTfxActivity, // 撤销
  EarlyEndTfxActivity, // 结束
  ApprovalTfxActivity, // 审核
  OverruleTfxActivity, // 驳回
  DeleteTfxActivity, // 删除
  CopyTfxActivity, // 复制
  GetTfxActivityDetails, // 查看活动详情
  GetActivityBPMSchedule, // bpm审批活动轨迹
  InvalidTfxActivity, // 活动作废
  GenCompetence // 获取人员权限
} from '@/api/taoDistribution/RebateActivityManagement'
import { GetBankAccountListByApplicationType, GetSalesmanUserList, GetBaseDataByCodetype, GetWarehouseList, GetLogisticsInfoList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import TfxActivityDetail from './components/TfxActivityDetail' // 活动详情界面
import ApproveRecord from '@/components/ApproveRecord' // 审批记录
import OperationLog from '@/components/OperationLog' // 操作日志
import Recombination from '@/components/Recombination'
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
    TfxActivityDetail, // 活动详情
    ApproveRecord, // 审批
    OperationLog // 操作日志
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
      logtotal: 0, // 日志总数
      time1: '', // 创建时间
      activity_type_list: [], // 活动类型下拉数据
      tfx_review_statusList: [], // 淘分销审核状态
      tfx_activity_dimensionList: [], // 淘分销维度
      tfx_cooperation_statusList: [], // 淘分销合作状态
      tfx_activity_statusList: [], // 淘分销活动状态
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
      detailQuery: {
        goods_page_size: 50,
        goods_page_no: 1,
        customer_page_size: 50,
        customer_page_no: 1
      }, // 详情搜索条件
      summaryHeight: 0,
      dialogVisible: false, // 新增弹框
      saveLoading: false, // 保存
      dialogHistoryVisible: false, //
      title: '', //
      formdata: {
        end_validity_date: '' // 作废时间
      },
      ruleForm: {
        id: 0,
        group_name: '' // 分组名称
      },
      rules: {
        group_name: [
          { required: true, message: '请输入分组名称', trigger: 'blur' }
        ]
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
      pickerOptions: {
        shortcuts: [
          {
            text: '今天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近3天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 3)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近7天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近15天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 15)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近30天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
              picker.$emit('pick', [start, end])
            }
          }
        ]
      },
      BPMScheduleList: [], // bpm流程轨迹
      customerAuditLoading: false, //
      pickerOptionsEnd: {
        disabledDate: this.disabledDate
      }
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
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
    SubmitTfxActivity, // 提交
    RevokeTfxActivity, // 撤销
    EarlyEndTfxActivity, // 结束
    DeleteTfxActivity, // 删除
    CopyTfxActivity, // 复制
    InvalidTfxActivity, // 作废

    async getInfo() {
      // 活动类型
      await GetBaseDataByCodetype({ codetype: 'tfx_activity_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.activity_type_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 活动维度
      await GetBaseDataByCodetype({ codetype: 'tfx_activity_dimension' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.tfx_activity_dimensionList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 活动状态
      await GetBaseDataByCodetype({ codetype: 'tfx_activity_status' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.tfx_activity_statusList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 获得当前人员的权限
      await GenCompetence().then(response => {
        if (response.data.res_status_code == 0) {
          this.$set(this.listQuery, 'examine_status', response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      this.getList()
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
      // 活动开始开始时间，活动开始结束时间
      if (this.time1 && this.time1.length > 0) {
        listQuery.create_time_begin = this.time1[0]
        listQuery.create_time_end = this.time1[1]
      }
      GetTfxActivityList(listQuery).then(response => {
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
         * @description: 新增
         * @param {type}
         * @return {type}
         */
    handleAdd(row) {
      // this.$refs.Recombination.handleOpenDialog();
      // this.typeFlag = 1;
      // this.titleName = "新增客户";
      // this.recombinationShow = true;
      // this.isShowLog = false;
      this.$router.push({
        path: 'RebateActivityCreation',
        params: {
          type: 1 // 1 创建 2 编辑
        },
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }

      })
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
      this.showTheBPM(this.detailId)
      console.log(this.detailId)
      this.isShowLog = true
    },
    /**
         * @description: 查看详情
         * @param {type}
         * @return {type}
         */
    handleLook(row) {
      this.typeFlag = 3
      this.$refs.Recombination.handleOpenDialog()
      this.recombinationShow = true
      this.detailId = row.id
      this.getDetail(row.id, 0)
      this.showTheBPM(this.detailId)
      console.log(this.$data)
      this.isShowLog = true
      this.$forceUpdate()
    },
    /**
         * @description: 审批
         * @param {type}
         * @return {type}
         */
    handleAudit(row) {
      this.typeFlag = 5
      this.$refs.Recombination.handleOpenDialog()
      this.recombinationShow = true
      this.detailId = row.id
      this.getDetail(row.id, 0)
      this.showTheBPM(this.detailId)
      console.log(this.$data)
      this.isShowLog = true
      this.$forceUpdate()
    },
    /**
         * @description: 通用方法
         * @param {type}
         * @return {type} 0 提交 1 撤销 2 结束 3 删除 4 复制 5作废 6提前截止
         */
    handleCommonOperator(row, optMethod, type) {
      // 0 提交 1 撤销 2 结束 3 删除 4 复制 5作废 6提前截止
      const optTypeMap = new Map([
        [0, '提交'],
        [1, '撤销'],
        [2, '结束'],
        [3, '删除'],
        [4, '复制'],
        [5, '作废'],
        [6, '提前截止']
      ])
      const optName = optTypeMap.get(type)
      this.$confirm(`确认${optName}?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            const params = {
              id: row.id
            };
            (+type === 6) && (params['end_validity_date'] = this.formdata.end_validity_date)
            console.log(params)
            this[optMethod]({
              ...params
            }).then(res => {
              done()
              this.dialogHistoryVisible = false
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: `${optName}成功`
                })
                this.handleFilter()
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
      }).catch((err) => {
        this.$message({
          type: 'info',
          message: '已取消提交'
        })
      })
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
        DeleteTfxActivity({ id: row.id }).then(response => {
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
         * @description: 打开右键
         * @param {type}
         * @return {type}
         */
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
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
         * @description: 请求详情
         * @param {type}
         * @return {type}
         */
    getDetail(id, offset) {
      GetTfxActivityDetails({ offset, active_id: id, ...this.detailQuery }).then(response => {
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
          this.titleName = `活动详情：ID${res_content.data.id}`
          if (+this.typeFlag === 4) {
            return
          }
          this.titleName = `活动详情：ID${res_content.data.id}`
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
      // this.handleFilter();
    },
    /**
         * @description: 新建修改保存
         * @param {type}
         * @return {type}
         */
    handleSave(type) {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.$confirm('确认提交?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            this.saveLoading = true
            UpdateTfxCustomerGroupById(this.ruleForm).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.dialogVisible = false
                this.handleFilter()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
              this.saveLoading = false
            })
          }).catch((err) => {
            this.$message({
              type: 'info',
              message: '已取消提交'
            })
          })
        }
      })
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
         * @description: 点击导出excel
         * @param type {number} 1 导出 2 强制财审导出
         * @return {type}
         */
    handleExportExcel(type) {
      this[`${+type === 2 ? 'exportFinaceCheckExcelFlag' : 'exportExcelFlag'}`] = true
      GetFXOrderList({ ...this.listQuery, export_excel: type }).then(response => {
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
         * @description: 更改建单时间
         * @param {type}
         * @return {type}
         */
    changeCreateTime() {
      this.$set(this.listQuery, 'create_time_begin', (this.time1 && this.time1[0]) || '')
      this.$set(this.listQuery, 'create_time_end', (this.time1 && this.time1[1]) || '')
      this.handleFilter()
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
      GetActivityBPMSchedule(params).then(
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
    },
    /**
         * @description: 提前截止
         * @param {*}
         * @return {*}
         */
    earlyDeadline(data) {
      this.dialogHistoryVisible = true
      this.$set(this.formdata, 'end_validity_date', data.end_validity_date)
    },
    /**
         * @description: 时间禁选范围
         * @param {*} time
         * @return {*}
         */
    disabledDate(time) {
      const myDate = new Date()
      const yearNum = myDate.getFullYear() // 获取年份
      const dateNum = myDate.getDate() > 9 ? myDate.getDate() : '0' + myDate.getDate() // 获取当前日 几号
      const monthNum = myDate.getMonth() > 9 ? myDate.getMonth() : '0' + myDate.getMonth() // 获取月份
      const currentMonthNum = myDate.getMonth() + 1 > 9 ? myDate.getMonth() + 1 : '0' + (myDate.getMonth() + 1) // 当前月份
      // 获取上个月
      const lastMonth = new Date(myDate.getFullYear(), myDate.getMonth() - 1, myDate.getDate())// 上个月
      // 上个月的1号
      const lastMonthfirst = `${lastMonth.getFullYear()}-${lastMonth.getMonth() + 1 > 9 ? lastMonth.getMonth() + 1 : '0' + (lastMonth.getMonth() + 1)}-01`
      // 当前月1号
      const currentDateTime = yearNum + '-' + currentMonthNum + '-01'
      const startTime = this.activeTableRow.start_validity_date.replace(/T/, ' ').split(' ')[0]
      if (dateNum < 20) {
        // 当前日期 小于20号  开始日期与上个月1号做对比 取大的console.log('')
        if (new Date(Date.parse(startTime)) > new Date(Date.parse(lastMonthfirst))) {
          return time && (time.valueOf() < new Date(startTime).getTime() - 8.64e7 || time.valueOf() > new Date(this.activeTableRow.end_validity_date).getTime() + 8.64e7)
        } else {
          return time && (time.valueOf() < new Date(lastMonthfirst).getTime() - 8.64e7 || time.valueOf() > new Date(this.activeTableRow.end_validity_date).getTime() + 8.64e7)
        }
      } else {
        // 开始日期与当月1号对比 取大的
        if (new Date(Date.parse(startTime)) >= new Date(Date.parse(currentDateTime))) {
          return time && (time.valueOf() < new Date(startTime).getTime() - 8.64e7 || time.valueOf() > new Date(this.activeTableRow.end_validity_date).getTime() + 8.64e7)
        } else {
          return time && (time.valueOf() < new Date(currentDateTime).getTime() - 8.64e7 || time.valueOf() > new Date(this.activeTableRow.end_validity_date).getTime() + 8.64e7)
        }
      }
    },
    /**
         * @description: 跳转到商品选择界面
         * @param {type}
         * @return {type}
         */
    gotoProductPage(row) {
      this.$router.push({
        path: 'tfxActivityProducts',
        query: {
          active_id: row.id,
          return_dimension: row.return_dimension, // 维度
          activity_type: row.activity_type, // 类型
          activity_goods_type: row.activity_goods_type, // 商品类型
          examine_status: row.examine_status // 活动状态
        }
      })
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
    .nickname-tooltip-container {
    .el-col-6 {
        padding: 4px;
        border: 1px solid #EBEEF5;
    }
}

/deep/ .el-date-editor .el-range-separator {
    width: 8%;
}

.custome-show-tip-table {
    display: table;
    border-collapse: collapse;
    border-color: grey;
    color: #606266;
    & tr td {
        border:1px solid #ebeef5;
        padding: 12px 10px;
        width: 180px;
        text-overflow: ellipsis;
        min-height: 0px;
        line-height: 23px;
    }
    tr {
        background-color: #fff;
    }
    td {
        border-right: 1px solid #ebeef5;
        border-bottom: 1px solid #ebeef5;
        padding: 12px 0;
        min-width: 0;
        box-sizing: border-box;
        text-overflow: ellipsis;
        vertical-align: middle;
        position: relative;
        text-align: left;
        display: table-cell;
    }
}

</style>
