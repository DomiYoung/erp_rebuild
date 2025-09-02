<template>
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker v-trim v-model="listQuery.start_time" type="date" placeholder="开始日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.end_time" type="date" placeholder="结束日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-select v-trim v-model="listQuery.bonded_area_declare_company" clearable filterable placeholder="保税仓" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in bondedAreaDeclareList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shop_no_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <!-- <el-input placeholder='商品编号' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" /> -->
      <el-input v-trim v-model="listQuery.trade_nos" placeholder="JY单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.reference_nos" placeholder="交易订单" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <!-- <el-input placeholder='客户网名' v-trim v-model='listQuery.buyer_nick' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" /> -->
      <el-input v-trim v-model="listQuery.tid" placeholder="原始单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.logistic_no" placeholder="物流单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.platform_type" clearable filterable placeholder="平台类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in platform_type_list" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.merge_push_model" clearable filterable placeholder="类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in merge_push_model_list" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.sync_status" clearable multiple filterable placeholder="流转状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in sync_status_list" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves :disabled="selection_data.length == 0" class="filter-item" type="primary" icon="el-icon-refresh-right" @click="handleFlow">转到待流转</el-button>
      <el-button v-waves :disabled="selection_data.length == 0" class="filter-item" type="primary" icon="el-icon-refresh-right" @click="GetLatestStatus">获取最新状态</el-button>
      <el-button v-waves :disabled="selection_data.length == 0" class="filter-item" type="primary" icon="el-icon-close" @click="handleCancelOrder">手动取消订单</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-thumb" @click="handleObtainOrder">手动获取订单</el-button>
      <el-button v-waves :disabled="selection_data.length == 0" class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddAbnormalOrders">加入异常订单处理</el-button>
      <el-button v-waves :disabled="selection_data.length == 0" class="filter-item" type="primary" icon="el-icon-refresh-right" @click="handlePinDuoDuo">拼多多电子面单手动更新</el-button>
      <el-button
        v-waves
        v-if="
          checkPermissionByMeta(
            'controlBondedOrderPush',
            this.$route.meta.page_functions
          ) == '9'
        "
        v-show="bHOrderTaskStatus!==null"
        class="filter-item"
        type="primary"
        @click="pushPauseOrRecover">{{ bHOrderTaskStatus?'暂停':'开启' }}保税订单推送</el-button>
        <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-s-promotion" @click="handlePinDuoDuo" :disabled="selection_data.length == 0">手动推送物流信息</el-button> -->
    </div>
    <div class="list-container">
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="tableKey"
        :data="list"
        :height="height-225"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle"
        @row-contextmenu="openMenu"
        @row-click="openMenu"
        @sort-change="sortChange"
        @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="26"/>
        <el-table-column label="保税仓" sortable="custom" prop="bonded_area_declare_company" align="left" width="90">
          <template slot-scope="scope">
            <span>{{ scope.row.bonded_area_declare_company_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="JY单号" sortable="custom" prop="trade_no" align="left" width="130">
          <!-- <template slot-scope="scope">
            <span>{{ scope.row.trade_no}}</span>
          </template> -->
        </el-table-column>
        <!-- <el-table-column label='订单编号' sortable="custom" prop='trade_no' align="center" width="130">
          <template slot-scope="scope">
            <span>{{ scope.row.trade_no}}</span>
          </template>
        </el-table-column> -->
        <el-table-column label="交易订单号" sortable="custom" prop="reference_no" align="left" width="150">
          <template slot-scope="scope">
            <span>{{ scope.row.reference_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="类型" sortable="custom" prop="merge_push_model" align="center" width="90">
          <template slot-scope="scope">
            <span>{{ scope.row.merge_push_model == '0' ? '普通订单' : '合并订单' }}</span>
          </template>
        </el-table-column>
        <el-table-column label="平台类型" sortable="custom" prop="platform_type_name" align="center" width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.platform_type_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="店铺" sortable="custom" prop="shop_name" align="left" width="200">
          <template slot-scope="scope">
            <span>{{ scope.row.shop_name }}</span>
          </template>
        </el-table-column>
        <!-- <el-table-column label='客户网名' sortable="custom" prop='buyer_nick' align="center" width="150">
          <template slot-scope="scope">
            <span>{{ scope.row.buyer_nick}}</span>
          </template>
        </el-table-column> -->
        <!-- <el-table-column label='收件人姓名' sortable="custom" prop='receiver_name' align="center" width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_name}}</span>
          </template>
        </el-table-column> -->
        <!-- <el-table-column label='收件人电话' sortable="custom" prop='receiver_mobile' align="center" width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_mobile}}</span>
          </template>
        </el-table-column> -->
        <el-table-column label="订单报文状态" sortable="custom" prop="pay_message_status" align="center" width="120">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.order_message_status==-1" type="primary">无需生成</el-tag>
            <el-tag v-if="scope.row.order_message_status==0" type="warning">未生成</el-tag>
            <el-tag v-if="scope.row.order_message_status==1" type="success">已生成</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="支付报文状态" sortable="custom" prop="order_message_status" show-overflow-tooltip align="center" width="120">
          <template slot-scope="scope">
            <el-popover placement="right" trigger="hover" @show="getOrderMessageDetail(scope.row)">
              <el-table v-loading="orderMessageLoading" :data="orderMessageList">
                <el-table-column :formatter="parseTime" width="150" property="create_time" label="时间"/>
                <el-table-column width="200" property="return_msg" label="说明"/>
              </el-table>
              <el-tag v-if="scope.row.pay_message_status==-1" slot="reference" type="primary">无需生成</el-tag>
              <el-tag v-if="scope.row.pay_message_status==0" slot="reference" type="warning">未生成</el-tag>
              <el-tag v-if="scope.row.pay_message_status==1" slot="reference" type="success">已生成</el-tag>
              <el-tag v-if="scope.row.pay_message_status==2" slot="reference" type="danger">调用失败</el-tag>
            </el-popover>
          </template>
        </el-table-column>

        <el-table-column label="流转状态" sortable="custom" prop="sync_status" align="center" width="100">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.sync_status=='0'" type="primary">待流转</el-tag>
            <el-tag v-if="scope.row.sync_status=='-5'" type="warning">已取消</el-tag>
            <el-tag v-if="scope.row.sync_status=='3'" type="success">强制流转中</el-tag>
            <el-tag v-if="scope.row.sync_status=='5'" type="danger">被拦截</el-tag>
            <el-tag v-if="scope.row.sync_status=='10'" type="success">已推送</el-tag>
            <el-tag v-if="scope.row.sync_status=='20'" type="success">已发货</el-tag>
            <el-tag v-if="scope.row.sync_status=='25'" type="danger">物流反馈失败</el-tag>
          </template>
        </el-table-column>
        <!-- <el-table-column label='仓库物流轨迹' sortable="custom" prop='sync_message' align="center" show-overflow-tooltip width="250">
          <template slot-scope="scope">
            <el-popover placement="right" trigger="hover" @show="getWarehouseLogisticsTrack(scope.row)">
              <el-table v-loading="warehouseLogisticsTrackLoading" :data="warehouseLogisticsTrackList">
                <el-table-column width="150" property="operate_time" :formatter="parseTime" label="操作时间"></el-table-column>
                <el-table-column width="100" property="status" label="状态"></el-table-column>
              </el-table>
              <el-button slot="reference" type="text">仓库物流轨迹
                <i class="el-icon-search" style="margin-left:4px;"></i>
              </el-button>

            </el-popover>
          </template>
        </el-table-column> -->
        <el-table-column label="流转说明" sortable="custom" prop="sync_message" align="left" show-overflow-tooltip width="250">
          <template slot-scope="scope">
            <span>{{ scope.row.sync_message }}</span>
          </template>
        </el-table-column>
        <!-- <el-table-column label='年购买力超额' sortable="custom" prop='over_amount_limit_flag' align="center" width="120">
          <template slot-scope="scope">
            <el-tag type='danger' v-if="scope.row.over_amount_limit_flag=='1'">超额</el-tag>
          </template>
        </el-table-column> -->
        <!-- <el-table-column label='保宏订单号' sortable="custom" prop='bh_order_no' align="center" width="120">
          <template slot-scope="scope">
            <span>{{ scope.row.bh_order_no}}</span>
          </template>
        </el-table-column> -->
        <el-table-column label="运单号" sortable="custom" prop="logistic_no" align="left" width="120">
          <template slot-scope="scope">
            <span>{{ scope.row.logistic_no }}</span>
          </template>
        </el-table-column>
        <!-- todo -->
        <el-table-column label="原JY单号" sortable="custom" prop="original_trade_no" align="left" width="120">
          <template slot-scope="scope">
            <span>{{ scope.row.original_trade_no }}</span>
          </template>
        </el-table-column>
        <el-table-column :formatter="parseTime" label="创建时间" sortable="custom" prop="create_time" align="left" width="150"/>
      </el-table>
    </div>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleAddRecording(activeTableRow)">
          <span>补发单补录</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handlePlayLog(activeTableRow)">
          <span>操作记录</span>
        </el-dropdown-item>
        <!-- 两个功能不再使用 -->
        <!-- <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>省市对照修改</span>
        </el-dropdown-item> -->
        <!-- <el-dropdown-item size="mini" icon="el-icon-document" @click.native="GetLatestStatus(activeTableRow)">
          <span>获取最新状态</span>
        </el-dropdown-item> -->
      </div>
    </Contextmenu>
    <!-- 详情 -->
    <CommonTable
      :list="list1"
      :total="total1"
      :field-conf="fieldConf1"
      :style=" total>0 ? '':'margin-top:52px'"
      :list-loading="listLoading1"
      height="20vh"
    >
      <template slot="status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{
          changeType(slotProps.row)[0]
        }}</tag>
      </template>
    </CommonTable>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

    <el-dialog :visible.sync="dialogObtainOrderVisible" :append-to-body="true" title="手动获取订单" width="500px">
      <el-form ref="ruleObtainOrderForm" :model="ObtainOrderFormdata" :rules="ObtainOrderRules" label-width="100px" class="demo-ruleForm">
        <el-row>
          <el-alert title="输入订单编号（多个订单编号以半角逗号分隔)：" type="success" style="margin-bottom: 20px" effect="dark"/>
          <el-col :span="24">
            <el-form-item label="订单编号" prop="trade_nos">
              <el-input v-trim v-model="ObtainOrderFormdata.trade_nos" type="text"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogObtainOrderVisible = false">取消</el-button>
        <el-button type="primary" @click="submitObtainOrderApply('ruleObtainOrderForm')">获取</el-button>
      </div>
    </el-dialog>

    <el-dialog :visible.sync="dialogAbnormalOrdersVisible" :append-to-body="true" title="加入异常订单处理" width="500px">
      <el-form ref="ruleAbnormalOrdersForm" :model="AbnormalOrdersFormdata" :rules="AbnormalOrdersRules" label-width="100px" class="demo-ruleForm">
        <el-row>
          <el-col :span="24">
            <el-form-item label="已选择订单" prop="trade_nos">
              <el-input v-trim v-model="AbnormalOrdersFormdata.trade_nos" type="text" disabled/>
            </el-form-item>
            <el-form-item label="异常原因" prop="exception_type">
              <el-select v-trim v-model="AbnormalOrdersFormdata.exception_type" clearable filterable placeholder="请选择异常原因" class="filter-item">
                <el-option v-for="item in exception_type_list" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
            <el-form-item label="异常描述" prop="reason">
              <el-input v-trim v-model="AbnormalOrdersFormdata.reason" :rows="3" type="textarea" placeholder="请填写异常描述"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAbnormalOrdersVisible = false">取消</el-button>
        <el-button type="primary" @click="submitAbnormalOrdersApply()">加入异常订单</el-button>
      </div>
    </el-dialog>

    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" title="省市对照修改" width="500px">
      <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="100px" class="demo-ruleForm">
        <el-row>
          <el-col :span="24">
            <el-form-item label="原始省" prop="Province">
              <el-input v-trim v-model="formdata.Province" type="text" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="原始市" prop="City">
              <el-input v-trim v-model="formdata.City" type="text" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="更新省" prop="Province">
              <el-input v-trim v-model="formdata.Province" type="text" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="更新市" prop="update_city">
              <el-select v-trim v-model="formdata.update_city" filterable placeholder="请选择市" class="filter-item">
                <el-option v-for="(item,index) in formdata.City_List" :key="index" :label="item" :value="item"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('ruleForm')">确定修改</el-button>
      </div>
    </el-dialog>
    <!-- 操作日志 -->
    <el-dialog :visible.sync="dialogVisibleAudit" :append-to-body="true" :close-on-click-modal="false" title="操作记录" width="950px">
      <el-table v-loading="listLoadingAudit" :key="tableKey" :data="listAudit" stripe border fit highlight-current-row style="width: 100%;" height="400">
        <el-table-column label="序号" type="index" prop="id" align="center"/>
        <el-table-column label="订单号" width="120" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.operation_key }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.operation_log }}</span>
          </template>
        </el-table-column>
        <el-table-column :formatter="parseTime" label="操作时间" prop="operation_date_time" align="center" width="150"/>
        <el-table-column label="操作员" width="100" align="center" prop="user_name">
          <template slot-scope="scope">
            <span>{{ scope.row.user_name }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
    <!-- 补发单补录 -->
    <el-dialog :visible.sync="dialogRecordVisible" :append-to-body="true" :close-on-click-modal="false" title="补发单补录" width="480px">
      <el-form ref="record" :model="recordFormdata" :rules="recordRules" label-width="100px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="原JY单号" prop="original_trade_no">
              <el-input v-trim v-model="recordFormdata.original_trade_no" type="text" disabled/>
            </el-form-item>
            <el-form-item label="补发JY单" prop="new_trade_no">
              <el-input v-trim v-model="recordFormdata.new_trade_no" clearable placeholder="请填写补发JY单"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogRecordVisible = false">取消</el-button>
        <el-button :loading="addRecordingBtnLoading" type="primary" @click="submitAddRecording()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
// common address province api methods
import {
  GeBHtOrderList,
  UpdateTradeNo,
  GotoWaiting,
  BHOrderCancel,
  AddOrdersManually,
  BHOrderAddToException,
  GetMappingCity,
  UpdateRegionOfCity,
  BHOrderAddExceptionRecord,
  RebuildPddOrder,
  GetBDTLogisticsTraceList, // 物流仓库轨迹列表
  GetPayorderPushLogList// 支付报文信息
  , GetBHTradeDetail,
  ControlBHOrderPushTask,
  GetCurrentBHOrderTaskStatus
} from '@/api/order'
import { GetShopByUser, GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'BhOrderList',
  components: { Pagination, Contextmenu, CommonTable },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listLoadingAudit: true,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        start_time: this.getNowTime(),
        end_time: this.getNowTime()
      }, // 搜索条件
      list: [],
      listAudit: [],
      activeTableRow: {},
      type: 'create',
      dialogFormVisible: false,
      dialogObtainOrderVisible: false,
      dialogAbnormalOrdersVisible: false,
      dialogVisibleAudit: false,
      formdata: {
        update_city: '',
        Province: '',
        City: '',
        City_List: []
      },
      rules: {},
      ObtainOrderFormdata: {},
      ObtainOrderRules: {
        trade_nos: [
          { required: true, message: '请填写订单编号', trigger: 'blur' }
        ]
      },
      AbnormalOrdersFormdata: {
        exception_type: '',
        reason: ''
      },
      AbnormalOrdersRules: {
        exception_type: [
          { required: true, message: '请选择异常原因', trigger: 'change' }
        ],
        reason: [{ required: true, message: '请填写异常描述', trigger: 'blur' }]
      },
      shop_no_list: [],
      sync_status_list: [
        { label: '已取消', value: '-5' },
        { label: '待流转', value: '0' },
        { label: '强制流转中', value: '3' },
        { label: '被拦截', value: '5' },
        { label: '已推送', value: '10' },
        { label: '已发货', value: '20' },
        { label: '物流反馈失败', value: '25' }
      ],
      trade_nos_str: '',
      selection_data: [],
      exception_type_list: [],
      bondedAreaDeclareList: [], // 保宏仓下拉列表
      orderMessageList: [], // 订单报文列表
      orderMessageLoading: false, // 报文列表数据loading
      warehouseLogisticsTrackList: [], // 仓库物流轨迹列表
      warehouseLogisticsTrackLoading: false, // 仓库物流轨迹数据loading
      listLoading1: false, // 加载loading
      total1: 0,
      list1: [],
      fieldConf1: {},
      platform_type_list: [],
      merge_push_model_list: [
        { label: '普通订单', value: '0' },
        { label: '合并订单', value: '1' }
      ],
      dialogRecordVisible: false,
      addRecordingBtnLoading: false,
      recordFormdata: {},
      recordRules: {
        new_trade_no: [
          { required: true, message: '请填写补发JY单', trigger: 'blur' }
        ]
      },
      bHOrderTaskStatus: null
    }
  },
  mounted() {
    console.log(this.parseTime('2020-08-01T12:01:56'))
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getBondedAreaDeclareList()
    this.getList()
    this.getCurrentBHOrderTaskStatus()
  },
  methods: {
    checkPermissionByMeta,
    getCurrentBHOrderTaskStatus() {
      const params = { name: 'BaohongOrderPush' }
      GetCurrentBHOrderTaskStatus(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.bHOrderTaskStatus = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 拼多多电子面单手动刷新
    handlePinDuoDuo() {
      RebuildPddOrder({ trade_nos: this.trade_nos_str }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '刷新成功！'
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getNowTime() {
      var now = new Date()
      var year = now.getFullYear() // 得到年份
      var month = now.getMonth() // 得到月份
      var date = now.getDate() // 得到日期
      month = month + 1
      month = month.toString().padStart(2, '0')
      date = date.toString().padStart(2, '0')
      var defaultDate = `${year}-${month}-${date}`
      return defaultDate
    },
    // 获取列表
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (listQuery.sync_status) {
        listQuery.sync_status = listQuery.sync_status.join(',')
      }
      GeBHtOrderList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.list.length > 0) {
            this.activeTableRow = this.list[0]
            this.getDetails()
          } else {
            this.activeTableRow = {}
          }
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
    getInfo() {
      GetShopByUser().then(response => {
        if (response.data.res_status_code === '0') {
          this.shop_no_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({
        codetype: 'bonded_order_exception_type'
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.exception_type_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({
        codetype: 'platform_type'
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.platform_type_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    sortChange(data) {
      const { prop, order } = data
      if (order === 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order === 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleSelectionChange(data) {
      const trade_nos_arr = []
      this.selection_data = data
      this.selection_data.forEach(item => {
        trade_nos_arr.push(item.trade_no)
      })
      this.trade_nos_str = trade_nos_arr.join(',')
    },
    // 推送暂停 /恢复
    pushPauseOrRecover() {
      this.$confirm('是否变更保税订单推送状态?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const params = { enable: this.bHOrderTaskStatus }
          ControlBHOrderPushTask(params).then(response => {
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'suceess',
                message: '更改成功'
              })
              this.getCurrentBHOrderTaskStatus()
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    // 转到待流转
    handleFlow() {
      this.$confirm('确认转到待流转?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          GotoWaiting({ trade_nos: this.trade_nos_str }).then(response => {
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'suceess',
                message: '保存成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    // 手动取消订单
    handleCancelOrder() {
      this.$confirm('确认取消订单?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          BHOrderCancel({ trade_nos: this.trade_nos_str }).then(response => {
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'suceess',
                message: '保存成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    // 手动获取订单
    handleObtainOrder() {
      this.dialogObtainOrderVisible = true
      this.$nextTick(() => {
        this.ObtainOrderFormdata = Object.assign({ trade_nos: '' }, {})
        this.$refs['ruleObtainOrderForm'].resetFields()
      })
    },
    // 手动获取订单
    submitObtainOrderApply() {
      this.$refs['ruleObtainOrderForm'].validate(valid => {
        if (valid) {
          AddOrdersManually(this.ObtainOrderFormdata).then(response => {
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogObtainOrderVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 加入异常订单处理
    handleAddAbnormalOrders() {
      this.dialogAbnormalOrdersVisible = true
      this.AbnormalOrdersFormdata.exception_type = ''
      this.AbnormalOrdersFormdata.reason = ''
      const ids_arr = []
      const nos_arr = []
      this.selection_data.forEach(item => {
        ids_arr.push(item.id)
        nos_arr.push(item.trade_no)
      })
      this.AbnormalOrdersFormdata.trade_ids = ids_arr.join(',')
      this.AbnormalOrdersFormdata.trade_nos = nos_arr.join(',')
      // this.$nextTick(() => {
      //   this.$refs['ruleAbnormalOrdersForm'].resetFields();
      // })
    },
    // 加入异常订单处理
    submitAbnormalOrdersApply() {
      this.$refs['ruleAbnormalOrdersForm'].validate(valid => {
        if (valid) {
          BHOrderAddToException(this.AbnormalOrdersFormdata).then(response => {
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogAbnormalOrdersVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 编辑
    handleEdit() {
      this.dialogFormVisible = true
      GetMappingCity({ trade_nos: this.activeTableRow.trade_no }).then(
        response => {
          if (response.data.res_status_code === '0') {
            this.formdata = Object.assign(
              { update_city: '' },
              response.data.res_content
            )
            this.formdata.trade_no = this.activeTableRow.trade_no
            this.formdata.update_city = this.formdata.City_List[0]
            // this.$nextTick(() => {
            //   this.$refs['ruleForm'].resetFields();
            // })
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 提交
    submitApply() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          const formdata = Object.assign({}, this.formdata)
          UpdateRegionOfCity({
            init_province: formdata.Province,
            init_city: formdata.City,
            update_city: formdata.update_city,
            trade_no: formdata.trade_no
          }).then(response => {
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 补发单补录
    handleAddRecording(row) {
      this.dialogRecordVisible = true
      this.$nextTick(() => {
        this.$set(this.recordFormdata, 'original_trade_no', row.trade_no)
        this.$set(this.recordFormdata, 'new_trade_no', '')
      })
    },
    // 保存补发单补录
    submitAddRecording() {
      console.log(this.recordFormdata)
      this.$refs['record'].validate(valid => {
        if (valid) {
          this.addRecordingBtnLoading = true
          UpdateTradeNo(this.recordFormdata).then(response => {
            this.addRecordingBtnLoading = false
            this.dialogRecordVisible = false
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.getList()
            } else {
              this.$alert(response.data.res_message, '更新失败', {
                confirmButtonText: '确定',
                callback: action => {}
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 操作记录
    handlePlayLog() {
      this.listLoadingAudit = true
      this.dialogVisibleAudit = true
      BHOrderAddExceptionRecord({
        trade_nos: this.activeTableRow.trade_no
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.listLoadingAudit = false
          this.listAudit = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
      if (event.type === 'click') {
        this.getDetails()
      }
    },
    parseTime(row, column) {
      if (row.create_time && column.property === 'create_time') { return parseTime(row.create_time) }
      if (row.operate_time && column.property === 'operate_time') { return parseTime(row.operate_time) }
      if (row.operation_date_time && column.property === 'operation_date_time') { return parseTime(row.operation_date_time) }
    },
    /**
     * @description: 查看仓库物流轨迹
     * @param {type}
     * @return {type}
     */
    getWarehouseLogisticsTrack(item) {
      this.warehouseNumList_loading = true
      GetBDTLogisticsTraceList({
        reference_no: item.reference_no
      }).then(response => {
        this.warehouseNumList_loading = false
        if (response.data.res_status_code === '0') {
          this.warehouseLogisticsTrackList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 查看支付报文
     * @param {type}
     * @return {type}
     */
    getOrderMessageDetail(item) {
      this.orderMessageLoading = true
      GetPayorderPushLogList({
        reference_no: item.reference_no
      }).then(response => {
        this.orderMessageLoading = false
        if (response.data.res_status_code === '0') {
          this.orderMessageList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取保宏仓库下拉列表
     * @param {type}
     * @return {type}
     */
    getBondedAreaDeclareList() {
      GetBaseDataByCodetype({
        codetype: 'bonded_area_declare_company'
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          // code fault handling
          this.bondedAreaDeclareList = response.data.res_content
          // this.$set(this.listQuery, 'warehouse_no', this.wareHouseList[0].value); // choose the first one
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getDetails() {
      this.listLoading1 = true
      GetBHTradeDetail({ id: this.activeTableRow.id }).then(response => {
        this.listLoading1 = false
        if (response.data.res_status_code === '0') {
          this.list1 = response.data.res_content.data_list
          this.fieldConf1 = response.data.res_content.field_conf
          // this.total1 = response.data.res_content.total_count;
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取最新流转状态
    GetLatestStatus() {},
    changeType(row) {
      const returnVal = []
      // let status_list = [
      //   { name: "申报失败", value: "0", style_label:"danger" },
      //   { name: "申报成功", value: "1", style_label:"success" },
      // ]
      // status_list &&
      //   status_list.forEach(element => {
      //     if (element.value == row.status) {
      //       returnVal.push(element.name);
      //       returnVal.push(element.style_label);
      //     }
      //   });
      return returnVal
    }
  }
}
</script>

<style scoped lang='scss'>
/deep/ {
  .list-container .el-table__body tr.current-row > td {
      background-color: #b8cfce !important;
  }
}
</style>
