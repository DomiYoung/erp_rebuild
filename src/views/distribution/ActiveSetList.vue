<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-checkbox v-trim v-if="$route.query.from" :true-label="1" :false-label="0" v-model="listQuery.IsExamine" class="filter-item" @keyup.enter.native="handleFilter">查看待办</el-checkbox>
          <el-select v-trim v-model="listQuery.activity_state" class="filter-item" clearable style="width: 200px;" placeholder="活动状态" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in activeStatusList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.activity_type" class="filter-item" clearable style="width: 200px;" placeholder="活动类型" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in activeTypeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.shop_no" multiple class="filter-item" clearable style="width: 200px;" collapse-tags placeholder="活动店铺" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in activeShopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <el-input v-trim v-model="listQuery.activity_name_id" placeholder="请输入活动名称" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">创建单品促销</el-button>
          <el-button v-waves :disabled="true" class="filter-item" type="primary" icon="el-icon-plus">创建满赠促销</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="活动对象" prop="seller_nickname_id">
                  <el-input v-trim v-model="listQuery.seller_nickname_id" placeholder="请输入活动对象" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备注" prop="activity_note">
                  <el-input v-trim v-model="listQuery.activity_note" placeholder="备注" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="create_name">
                  <el-select v-trim v-model="listQuery.create_name" clearable style="width:100%;" class="filter-item" placeholder="创建人" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in createList" :key="item.create_user_id" :label="item.user_name" :value="item.create_user_id"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="创建时间" prop="time1">
                  <el-date-picker v-trim v-model="listQuery.time1" value-format="yyyy-MM-dd" style="width:100%;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始时间" end-placeholder="结束时间" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="活动开始时间">
                  <el-date-picker v-trim v-model="listQuery.time" value-format="yyyy-MM-dd" style="width:100%;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="开始时间" end-placeholder="结束日期" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="活动结束时间">
                  <el-date-picker v-trim v-model="listQuery.endActivityTime" value-format="yyyy-MM-dd" style="width:100%;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="开始时间" end-placeholder="结束日期" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>

    </div>
    <!-- 统计 -->
    <div class="statistics">
      <span class="mr30 hoverChangeBackground" @click="quickFilter('60')">活动中：<span class="red">({{ activity_num.activiting_num }})</span></span>
      <span class="mr30 hoverChangeBackground" @click="quickFilter('20')">审批中：<span class="red">({{ activity_num.approval_num }})</span></span>
      <span class="mr30 hoverChangeBackground" @click="quickFilter('300')">将过期：<span class="red">({{ activity_num.over_num }})</span></span>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :data="list"
      :height="tableHeight"
      :row-style="{height:'40px'}"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @header-contextmenu="openHeaderMenu"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @header-dragend="handleDragent">
      <el-table-column label="序号" align="left" type="index" width="40"/>
      <template v-for="(item,index) in field_conf.field_list">
        <!-- 活动名称 -->
        <el-table-column v-if="item.field_code=='activity_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.activity_name }}</span>
          </template>
        </el-table-column>
        <!-- 活动店铺 -->
        <el-table-column v-else-if="item.field_code=='shop_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.shop_name }}</span>
          </template>
        </el-table-column>
        <!-- 活动对象 -->
        <el-table-column v-else-if="item.field_code=='seller_nickname'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-popover :width="scope.row.seller_nickname.split(',').length>1?'600':'150'" popper-class="nickname-tooltip-container" placement="right" trigger="click">
              <!-- <el-row :gutter="2">
                                <el-col v-for="(item,index) in scope.row.seller_nickname.split(',')" :key="index" :span="scope.row.seller_nickname.split(',').length>5?6:6">{{item}}</el-col>
                            </el-row> -->
              <table class="custome-show-tip-table">
                <tr v-for="(item,index) in scope.row.seller_nickname.split(',')" v-if="scope.row.seller_nickname.split(',').length>4 && (index)%4===0" :key="index">
                  <td>{{ scope.row.seller_nickname.split(',')[index]==null?"":scope.row.seller_nickname.split(',')[index] }}</td>
                  <td>{{ scope.row.seller_nickname.split(',')[index+1]==null?"":scope.row.seller_nickname.split(',')[index+1] }}</td>
                  <td>{{ scope.row.seller_nickname.split(',')[index+2]==null?"":scope.row.seller_nickname.split(',')[index+2] }}</td>
                  <td>{{ scope.row.seller_nickname.split(',')[index+3]==null?"":scope.row.seller_nickname.split(',')[index+3] }}</td>
                </tr>
                <tr v-if="scope.row.seller_nickname.split(',').length>1&&scope.row.seller_nickname.split(',').length<=4">
                  <td>{{ scope.row.seller_nickname.split(',')[0]==null?"":scope.row.seller_nickname.split(',')[0] }}</td>
                  <td>{{ scope.row.seller_nickname.split(',')[1]==null?"":scope.row.seller_nickname.split(',')[1] }}</td>
                  <td>{{ scope.row.seller_nickname.split(',')[2]==null?"":scope.row.seller_nickname.split(',')[2] }}</td>
                  <td>{{ scope.row.seller_nickname.split(',')[3]==null?"":scope.row.seller_nickname.split(',')[3] }}</td>
                </tr>
                <tr v-if="scope.row.seller_nickname.split(',').length===1">
                  <td>{{ scope.row.seller_nickname.split(',')[0]==null?"":scope.row.seller_nickname.split(',')[0] }}</td>
                </tr>
              </table>
              <span slot="reference" class="primarycolor cp">{{ scope.row.seller_nickname.split(',').length>1?`(${scope.row.seller_nickname.split(',').length})`:'' }}{{ scope.row.seller_nickname.split(',')[0] }}</span>
            </el-popover>
          </template>
        </el-table-column>
        <!-- 开始时间 -->
        <el-table-column v-else-if="item.field_code=='activity_begin_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.activity_begin_time) }}</span>
          </template>
        </el-table-column>
        <!-- 结束时间 -->
        <el-table-column v-else-if="item.field_code=='activity_end_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.activity_end_time) }}</span>
          </template>
        </el-table-column>
        <!-- 活动状态 -->
        <el-table-column v-else-if="item.field_code=='activity_state'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div v-if="scope.row.activity_state == 10"><Mkstag :style-css="{color:'#a7a9ad',border:'1px solid #a7a9ad',background:'#f4f4f5'}">草稿</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 100"><Mkstag :style-css="{color:'#66b488',border:'1px solid #66b488',background:'#e4f1f0'}">已审核</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 20"><Mkstag :style-css="{color:'#88aafa',border:'1px solid #88aafa',background:'#eff4fe'}">审批中</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 30"><Mkstag :style-css="{color:'#a7a9ad',border:'1px solid #a7a9ad',background:'#f4f4f5'}">已取消</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 40"><Mkstag :style-css="{color:'#dd8c8c',border:'1px solid #dd8c8c',background:'#faf0f0'}">已驳回</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 50"><Mkstag :style-css="{color:'#dbba6d',border:'1px solid #dbba6d',background:'#fbf7ed'}">未开始</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 60"><Mkstag :style-css="{color:'#9dd16a',border:'1px solid #9dd16a',background:'#f2fae9'}">活动中</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 70"><Mkstag :style-css="{color:'#a7a9ad',border:'1px solid #a7a9ad',background:'#f4f4f5'}">已暂停</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 80"><Mkstag :style-css="{color:'#a7a9ad',border:'1px solid #a7a9ad',background:'#f4f4f5'}">已结束</Mkstag></div>
            <div v-else></div>
          </template>
        </el-table-column>
        <!-- 流转明细 -->
        <el-table-column v-else-if="item.field_code=='settlement_type'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div>
              <el-popover
                v-trim
                v-model="scope.row.visibleBpm"
                placement="right"
                width="400"
                trigger="click">
                <div v-loading="scope.row.bpmLoading" id="bpmContainer" style="min-height:100px;padding: 10px;">
                  <span v-if="BPMScheduleList.length===0">暂无审批数据</span>
                  <el-timeline v-else>
                    <el-timeline-item
                      v-for="(activity, index) in BPMScheduleList"
                      :key="index"
                      :color="switchNodeWord( activity.IsPass, activity.ActionType, index ).color"
                      :timestamp="activity.RDT">
                      <span :style="{ color: switchNodeWord( activity.IsPass, activity.ActionType, index ).color }">{{ activity.EmpName }} {{ activity.NodeName }} {{ switchNodeWord( activity.IsPass, activity.ActionType, index ).nodeStatus }} {{ activity.Msg }}</span>
                    </el-timeline-item>
                  </el-timeline>
                </div>
                <el-link v-if="+scope.row.activity_state !== 10" slot="reference" type="primary" @click="showTheBPM(scope.row)">流转明细</el-link>
              </el-popover>
            </div>
          </template>
        </el-table-column>
        <!-- 备注 -->
        <el-table-column v-else-if="item.field_code=='activity_note'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.activity_note }}</span>
          </template>
        </el-table-column>
        <!-- 创建时间 -->
        <el-table-column v-else-if="item.field_code=='create_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.trade_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else :label="item.field_name" :show-overflow-tooltip="true" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>

      </template>
    </el-table>
    <HeaderContextmenu ref="headerMenu" :offset-y="80" :method="field_conf.function_method" @refresh="getList"/>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 审核驳回原因 -->
    <!-- <el-dialog title="审核与驳回" :visible.sync="dialogVisible" width="800px" :close-on-click-modal="false" :append-to-body="true">
            <el-form class="ruleForm" :model="ruleForm" ref="ruleForm" label-position="right" label-width="120px">
                <el-form-item label="原因" prop="reason">
                    <el-input v-trim v-model="ruleForm.reason" type="textarea" :rows="3" style="width:90%" placeholder="请输入原因"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button :disabled="adoptLoading||rejectLoading" :loading="adoptLoading" type="primary" @click="handleSaveAdopt">审核</el-button>
                <el-button :disabled="adoptLoading||rejectLoading" :loading="rejectLoading" type="primary" @click="handleSaveReject">驳回</el-button>
            </span>
        </el-dialog> -->
    <el-dialog v-if="dialogVisible" :visible.sync="dialogVisible" :close-on-click-modal="false" :append-to-body="true" title="审核" width="600px">
      <el-form ref="ruleForm" :model="ruleForm" label-position="right" label-width="120px">
        <el-form-item label="审核状态" prop="approval_result">
          <el-radio-group v-trim v-model="approval_state">
            <el-radio :label="1">通过</el-radio>
            <el-radio :label="2">驳回</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="原因" prop="reason">
          <el-input v-trim :rows="4" v-model="ruleForm.reason" type="textarea" placeholder="请输入原因"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="adoptLoading" type="primary" @click="handleApprove(approval_state)">确认</el-button>
      </div>
    </el-dialog>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          v-if="checkPermissionByMeta('busOperation',this.$route.meta.page_functions)=='9'&&(activeTableRow.activity_state==10||activeTableRow.activity_state==40)"
          :disabled="activeTableRow.activity_state != 10 && activeTableRow.activity_state != 40"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="checkPermissionByMeta('busOperation',this.$route.meta.page_functions)=='9'&&activeTableRow.activity_state == 70"
          :disabled="activeTableRow.activity_state != 70"
          size="mini"
          icon="el-icon-video-play"
          @click.native="handleOpen(activeTableRow)">
          <span>开启</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="checkPermissionByMeta('busOperation',this.$route.meta.page_functions)=='9'&&activeTableRow.activity_state == 60"
          :disabled="activeTableRow.activity_state != 60"
          size="mini"
          icon="el-icon-video-pause"
          @click.native="handleSuspend(activeTableRow)">
          <span>暂停</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="checkPermissionByMeta('busOperation',this.$route.meta.page_functions)=='9'&& (activeTableRow.activity_state == 40||activeTableRow.activity_state == 10)"
          :disabled="activeTableRow.activity_state != 10 && activeTableRow.activity_state != 40"
          size="mini"
          icon="el-icon-position"
          @click.native="handleSubmitAudit(activeTableRow)">
          <span>提交审核</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item size="mini" icon="el-icon-check" @click.native="handlePassForCustomerAudit(activeTableRow)" v-if="(checkPermissionByMeta('customerCheck',this.$route.meta.page_functions)=='9' && activeTableRow.trade_status == 10) && activeTableRow.shop_no!='131'">
                <span>客审通过</span>
                </el-dropdown-item> -->
        <!-- (没有财审权限 || 有客审权限) && (trade_status == 待客审 || trade_status == 待财审 || trade_status == 已审核 || trade_status == 推单失败) -->
        <el-dropdown-item
          v-if="checkPermissionByMeta('busOperation',this.$route.meta.page_functions)=='9'&& activeTableRow.activity_state != 30&& activeTableRow.activity_state != 80"
          :disabled="activeTableRow.activity_state != 10
            && activeTableRow.activity_state != 20
            && activeTableRow.activity_state != 40
            && activeTableRow.activity_state != 50
            && activeTableRow.activity_state != 60
            && activeTableRow.activity_state != 70
          "
          size="mini"
          icon="el-icon-circle-close"
          @click.native="handleCencel(activeTableRow)">
          <span>取消</span>
        </el-dropdown-item>
        <!-- 只可业务操作 -->
        <el-dropdown-item v-if="checkPermissionByMeta('busOperation',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-tickets" @click.native="handleCopy(activeTableRow)">
          <span>复制</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleLook(activeTableRow)">
          <span>查看详情</span>
        </el-dropdown-item>
        <!-- 只可审批人操作 -->
        <el-dropdown-item
          v-if="checkPermissionByMeta('approved',this.$route.meta.page_functions)=='9'&&activeTableRow.activity_state == 20&&activeTableRow.HasPower>0"
          :disabled="activeTableRow.activity_state != 20 || activeTableRow.HasPower===0"
          size="mini"
          icon="el-icon-tickets"
          @click.native="handleAudit(activeTableRow)">
          <span>审核</span>
        </el-dropdown-item>
        <!-- 撤销审核 -->
        <el-dropdown-item
          v-if="+activeTableRow.HasPower>0&&checkPermissionByMeta('busOperation',this.$route.meta.page_functions)=='9'&&activeTableRow.activity_state == 20"
          :disabled="activeTableRow.activity_state != 20"
          size="mini"
          icon="el-icon-tickets"
          @click.native="handleCencelAudit(activeTableRow)">
          <span>撤销审核</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="activity_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <Recombination
      ref="Recombination"
      :is-allow-esc-close="isAllowEscClose"
      :width="isShowLog?1440:1200"
      :icon-flag="typeFlag === 3"
      :type="'activity_tbl'"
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
          <SingleProductSaleTemplate v-if="recombinationShow" :obj-data="objData" :flag.sync="typeFlag" @handleCloseThat="handleCloseThat"/>
        </transition>
      </div>
    </Recombination>
  </div>
</template>

<script>
import {
  GetActivityList, // 活动设置列表
  GetActivityCreaUserList, // 创建人列表
  GetActivityStateList, // 活动状态
  GetActivityShopList, // 活动店铺
  GetActivityTypeList, // 活动类型
  SubmitActivityState, // 修改活动状态
  GetActivityDetail // 查看活动详情
} from '@/api/distribution'
import { GetBPMSchedule } from '@/api/order'// BPM流程轨迹查询
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import Mkstag from '@/components/Mkstag'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import CusNetName from '@/components/CusNetName' // 客户网名
import SingleProductSaleTemplate from './components/SingleProductSaleTemplate'
import Recombination from '@/components/Recombination'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'ActiveSetList',
  components: {
    Mkstag,
    Pagination,
    Contextmenu,
    AdvancedSearch,
    HeaderContextmenu,
    Log,
    CusNetName,
    Recombination,
    SingleProductSaleTemplate
  },
  directives: { waves },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      ncId: '',
      ncName: '',
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        time: new Date(2016, 9, 10, 18, 40),
        endActivityTime: '',
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        time1: '',
        IsExamine: 0
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      summaryHeight: 0,
      field_conf: {},
      sum_data: 0,
      activity_num: {
        activiting_num: 0, // 活动中
        approval_num: 0, // 审批中
        over_num: 0 // 将过期
      }, // 活动的几种值得统计
      activeStatusList: [], // 活动状态
      activeTypeList: [], // 活动类型
      activeShopList: [], // 活动店铺
      createList: [], // 创建人
      dialogVisible: false, // 审核与驳回
      ruleForm: {
        reason: '' // 审核/驳回原因
      },
      typeFlag: null, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      detailId: null, // 记录查看时更改的id
      objData: {}, // 传入子组件
      titleName: '', // 修改和查看模态框名称\
      btnPrev: false,
      btnNext: false,
      isShowLog: false,
      BPMScheduleList: [], // bpm轨迹列表
      rejectToCustomerAuditFormdata: { op_type: 1 },
      dialogRejectToCustomerAuditVisible: false,
      rejectToCustomerAuditFormRules: {
        reason: [{ required: true, message: '请输入驳回原因', trigger: 'blur' }],
        op_type: [{ required: true, message: '请选择审核状态', trigger: 'change' }]
      },
      customer_audit_type_list: [
        { label: '通过', value: 1 },
        { label: '驳回', value: 0 }
      ],
      customerAuditLoading: false,
      isLastNode: false, // 是否是最后一个节点
      submitApproveLoading: false, // 提交审核
      approveLoading: false, //
      adoptLoading: false, // 审核
      rejectLoading: false, // 驳回
      recombinationShow: false, //
      isAllowEscClose: false, // 是否允许按esc关闭弹框
      approval_state: 1 // 审批状态
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },

  created() {
    this.getInfo()
    this.$route.query['from'] && this.$set(this.listQuery, 'IsExamine', 1)
    this.getList()
  },
  methods: {
    checkPermissionByMeta,
    parseTime,
    amountFormat,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getInfo() {
      // 创建人列表
      GetActivityCreaUserList().then(res => {
        if (res.data.res_status_code == 0) {
          this.createList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 活动状态接口
      GetActivityStateList().then(res => {
        if (res.data.res_status_code == 0) {
          this.activeStatusList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 获取活动店铺
      GetActivityShopList().then(res => {
        if (res.data.res_status_code == 0) {
          this.activeShopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 活动类型下拉
      GetActivityTypeList().then(res => {
        if (res.data.res_status_code == 0) {
          this.activeTypeList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 请求公用接口
    requestCommon(type, list) {
      GetBaseDataByCodetype({ codetype: type }).then(res => {
        if (res.data.res_status_code == 0) {
          this[list] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      // 活动开始开始时间，活动开始结束时间
      if (this.listQuery.time && this.listQuery.time.length > 0) {
        listQuery.activity_begin_starttime = this.listQuery.time[0]
        listQuery.activity_begin_endtime = this.listQuery.time[1]
      } else {
        listQuery.activity_begin_starttime = ''
        listQuery.activity_begin_endtime = ''
      }
      // 活动结束开始时间，活动结束结束时间
      if (this.listQuery.endActivityTime && this.listQuery.endActivityTime.length > 0) {
        listQuery.activity_end_starttime = this.listQuery.endActivityTime[0]
        listQuery.activity_end_endtime = this.listQuery.endActivityTime[1]
      } else {
        listQuery.activity_end_starttime = ''
        listQuery.activity_end_endtime = ''
      }
      // 创建时间
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.create_begin_time = this.listQuery.time1[0]
        listQuery.create_end_time = this.listQuery.time1[1]
      } else {
        listQuery.create_begin_time = ''
        listQuery.create_end_time = ''
      }
      // 活动店铺
      if (listQuery.shop_no && listQuery.shop_no.length > 0) {
        listQuery.shop_no = listQuery.shop_no.join(',')
      }
      GetActivityList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          const pageList = res.data.res_content.pageList
          this.list = pageList.data_list
          this.total = pageList.total_count
          this.field_conf = pageList.field_conf
          this.sum_data = pageList.sum_data
          this.activity_num = res.data.res_content.activity_num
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
            message: res.data.res_message
          })
        }
      })
    },
    // 修改活动状态公用
    handleCommonUpdateType(text, obj) {
      const h = this.$createElement
      const row = this.activeTableRow
      this.$msgbox({
        title: '消息',
        message: h('p', null, [
          h('span', null, `确定${text}活动?`)
        ]),
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            if (text + '' === '提交审核') {
              this.submitApproveLoading = true
            } else if (text + '' === '审核') {
              this.adoptLoading = true
            } else if (text + '' === '驳回') {
              this.rejectLoading = true
            }
            SubmitActivityState(obj).then(res => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: `${text}成功!`
                })
                this.dialogVisible = false
                this.submitApproveLoading = false
                this.adoptLoading = false
                this.rejectLoading = false
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
                this.submitApproveLoading = false
                this.adoptLoading = false
                this.rejectLoading = false
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(action => {
        // this.$message({
        //     type: 'info',
        //     message: '已取消操作'
        // });
        this.submitApproveLoading = false
        this.adoptLoading = false
        this.rejectLoading = false
      })
      // this.$confirm(`确定${text}活动?`, '提示', {
      //     confirmButtonText: '确定',
      //     cancelButtonText: '取消',
      //     type: 'warning'
      // }).then(() => {
      //     if (text + "" === "提交审核") {
      //         this.submitApproveLoading = true;
      //     } else if (text + "" === "审核") {
      //         this.adoptLoading = true;
      //     } else if (text + "" === "驳回") {
      //         this.rejectLoading = true;
      //     }
      //     SubmitActivityState(obj).then(res => {
      //         if(res.data.res_status_code == 0){
      //             this.$message({
      //                 type: 'success',
      //                 message: `${text}成功!`
      //             });
      //             this.dialogVisible = false;
      //             this.submitApproveLoading = false;
      //             this.adoptLoading = false;
      //             this.rejectLoading = false;
      //             this.getList();
      //         }else{
      //             this.$message({
      //                 type:'error',
      //                 message:res.data.res_message
      //             })
      //             this.submitApproveLoading = false;
      //             this.adoptLoading = false;
      //             this.rejectLoading = false;
      //         }

      //     })
      // }).catch(() => {
      //     this.$message({
      //         type: 'info',
      //         message: `已取消${text}`
      //     });
      //     this.submitApproveLoading = false;
      //     this.adoptLoading = false;
      //     this.rejectLoading = false;
      // });
    },
    /**
         * @description: 新增
         * @param {type}
         * @return {type}
         */
    handleAdd(row) {
      this.$refs.Recombination.handleOpenDialog()
      this.typeFlag = 1
      this.titleName = '创建活动'
      this.recombinationShow = true
      this.isShowLog = false
    },
    /**
         * @description: 修改
         * @param {type}
         * @return {type}
         */
    handleEdit(row) {
      console.log(row)
      this.$refs.Recombination.handleOpenDialog()
      this.typeFlag = 2
      this.titleName = '修改活动'
      this.recombinationShow = true
      this.detailId = row.id
      this.getDetail(row.id, 0)
      console.log(this.detailId)
      this.isShowLog = true
    },
    //! 开启
    handleOpen(row) {
      this.handleCommonUpdateType('开启', { id: this.activeTableRow.id, state: 60 })
    },
    //! 暂停
    handleSuspend(row) {
      this.handleCommonUpdateType('暂停', { id: this.activeTableRow.id, state: 70 })
    },
    //! 提交审核
    handleSubmitAudit(row) {
      this.handleCommonUpdateType('提交审核', { id: this.activeTableRow.id, state: 20 })
    },
    //! 取消
    handleCencel(row) {
      this.handleCommonUpdateType('取消', { id: this.activeTableRow.id, state: 30 })
    },
    //! 复制
    handleCopy(row) {
      this.$refs.Recombination.handleOpenDialog()
      this.typeFlag = 4
      this.titleName = '创建订单'
      this.recombinationShow = true
      this.isShowLog = false
      this.getDetail(row.id, 0)
    },
    //! 查看详情
    handleLook(row) {
      this.$refs.Recombination.handleOpenDialog()
      this.typeFlag = 3
      this.recombinationShow = true
      this.titleName = `活动详情：ID${row.id}`
      this.detailId = row.id
      this.getDetail(row.id, 0)
      this.isShowLog = true
    },
    //! 审核
    handleAudit(row) {
      this.dialogVisible = true
      this.$set(this.ruleForm, 'reason', '')
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields()
      })
    },
    //! 撤销审核
    handleCencelAudit() {
      this.handleCommonUpdateType('撤销审核', { id: this.activeTableRow.id, state: 10 })
    },
    // 审核确定
    handleApprove(type) {
      if (+type > 1) {
        this.handleSaveReject()
      } else {
        this.adoptLoading = true
        this.handleCommonUpdateType('审核', { id: this.activeTableRow.id, state: 100, reason: this.ruleForm.reason })
      }
    },
    // 驳回确定
    handleSaveReject() {
      if (!this.ruleForm.reason) {
        return this.$message({
          type: 'error',
          message: '请输入驳回原因'
        })
      }
      this.adoptLoading = true
      this.handleCommonUpdateType('驳回', { id: this.activeTableRow.id, state: 40, reason: this.ruleForm.reason })
    },
    // 清空查询条件
    clearQuery() {
      this.listQuery.time1 = []
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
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
    },
    /**
         * @description: 请求详情
         * @param {type}
         * @return {type}
         */
    getDetail(id, offset) {
      const loading = this.$loading({
        lock: true,
        text: '加载中...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      GetActivityDetail({ id, offset }).then(response => {
        loading.close()
        if (response.data.res_status_code == 0) {
          const data = response.data.res_content
          this.objData = data // 传入子组件
          this.btnNext = data.next
          this.btnPrev = data.prev
          this.detailId = data.id
          if (+this.typeFlag === 4) {
            return
          }
          this.titleName = `活动详情：ID${data.id}`
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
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
      this.handleCloseThat()
    },
    /**
         * @description: 获取bpm活动轨迹
         * @param {type}
         * @return {type}
         */
    showTheBPM(el) {
      const params = {
        business_id: el.id,
        schedule_type: 1
      }
      el.bpmLoading = true
      el.visibleBpm = true
      GetBPMSchedule(params).then(
        response => {
          if (response.data.res_status_code == 0) {
            const res_content = response.data.res_content
            this.BPMScheduleList = res_content.sort(this.compare('RDT'))
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
            el.visibleBpm = false
          }
          el.bpmLoading = false
        }
      )
    },
    compare(p) {
      return function(pre, next) {
        const first = new Date(pre[p]).getTime()
        const second = new Date(next[p]).getTime()
        return second - first
      }
    },
    // 提交客审
    handleSubmitCustomerCheck(row) {
      this.$confirm('是否提交审核?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          // SubmitToCustomerAudit({
          SubmitFXOrderApproval({
            id: row.id,
            trade_no: row.trade_no
          }).then(res => {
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
          })
        })
        .catch(() => {
          // this.$message({
          // type: "info",
          // message: "已取消操作"
          // });
        })
    },
    // 客审驳回
    handleRejectedForCustomerAudit(row) {
      this.dialogRejectToCustomerAuditVisible = true
      this.$nextTick(() => {
        this.rejectToCustomerAuditFormdata = Object.assign({}, { op_type: 1 })
        this.rejectToCustomerAuditFormdata.id = row.id
        this.rejectToCustomerAuditFormdata.trade_no = row.trade_no
      })
    },
    /**
     * @description: 流转明细轨迹
     * @param {type}
     * @return {type}
     */
    switchNodeWord(IsPass, ActionType, index) {
      const len = this.BPMScheduleList.length
      let obj = {
        color: '',
        nodeStatus: ''
      }
      const isLast = len > 1 && index > 0
      this.isLastNode = isLast
      if (+index === 0) {
        obj = {
          color: isLast ? '#909399' : '#409eff',
          nodeStatus: ''
        }
        if (len > 1) {
          switch (+ActionType) {
            case 1:
              obj = {
                color: isLast ? '#909399' : '#e6a23c',
                nodeStatus: IsPass > 0 ? '已审批' : '审批中'
              }
              break
            case 2:
              obj = {
                color: isLast ? '#909399' : '#f56c6c',
                nodeStatus: '已驳回'
              }
              break
            case 5:
              obj = {
                color: isLast ? '#909399' : '#409eff',
                nodeStatus: '已申请'
              }
              break
            case 8:
              obj = {
                color: isLast ? '#909399' : '#67c23a',
                nodeStatus: '审批通过'
              }
              break
            default:
              break
          }
        }
        return obj
      }

      if (+index > 0 && +ActionType === 1) {
        obj = {
          color: isLast ? '#909399' : '#e6a23c',
          nodeStatus: IsPass > 0 ? '已审批' : '审批中'
        }
        return obj
      }

      if (+index > 0 && +ActionType === 2) {
        obj = {
          color: isLast ? '#909399' : '#f56c6c',
          nodeStatus: '已驳回'
        }
        return obj
      }

      if (+index > 0 && +ActionType === 5) {
        obj = {
          color: isLast ? '#909399' : '#f56c6c',
          nodeStatus: '已申请'
        }
        return obj
      }

      if (+index > 0 && +ActionType === 8) {
        obj = {
          color: isLast ? '#909399' : '#67c23a',
          nodeStatus: '审批通过'
        }
        return obj
      }
    },
    /**
     * @description: 切换活动状态
     * @param {type}
     * @return {type}
     */
    quickFilter(type) {
      this.$set(this.listQuery, 'activity_state', type)
      this.handleFilter()
    }
  }

}
</script>

<style lang="scss" scoped>
.red{
    // color:red;
}
.statistics{
    // padding-left:30px;
    margin-bottom: 10px;
}
.mr30{
    // margin-right:30px;
}
.gray {
    color: #909399;
}

 /* 用来设置当前页面element全局table 选中某行时的背景色*/
/deep/.el-table__body tr.current-row>td{
  background-color: #f0f9eb !important;
}

.hoverChangeBackground {
    display: inline-block;
    padding: 6px 10px;
    box-sizing: border-box;
    border-radius: 4px;
    font-size: 14px;
    &:nth-of-type(1) {
        border: 1px solid #67c23a;
        color: #67c23a;
        &:hover {
            background: #67c23a;
            color: #fff;
            opacity:0.95;
        }
    }
    &:nth-of-type(2) {
        border: 1px solid #e6a23c;
        color: #e6a23c;
        margin-left: -6px;
        &:hover {
            background: #e6a23c;
            color: #fff;
            opacity:0.95;
        }
    }
    &:nth-of-type(3) {
        border: 1px solid #f56c6c;
        color: #f56c6c;
        margin-left: -5px;
        &:hover {
            background: #f56c6c;
            color: #fff;
            opacity:0.95;
        }
    }
}

.nickname-tooltip-container {
    .el-col-6 {
        padding: 4px;
        border: 1px solid #EBEEF5;
    }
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
