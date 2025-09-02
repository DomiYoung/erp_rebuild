<template>
  <!-- 品牌/红人目标详情 -->
  <div>
    <el-row class="approvalTitle pd10">
      <span v-if="flag!=='look'" class="statusColor">编辑中</span>
      <span v-else class="statusColor">{{ typeList[status].name }}</span>
      <el-button v-waves class="filter-item ml_10" type="default" @click="handleBack">返回</el-button>
      <span v-if="flag!=='look'">
        <el-button v-waves :loading="saveFlag" :disabled="saveFlag" class="filter-item saveBtn ml_10" @click="saveApproval">保存</el-button>
        <el-button v-waves :loading="subFlag" :disabled="subFlag" class="filter-item saveBtn" @click="submitApproval">保存并提交审批</el-button>
      </span>
      <span v-if="flag=='look'">
        <el-button v-waves v-if="status == 1" :loading="cancelFlag" :disabled="cancelFlag" class="filter-item ml_10" @click="handleCancel">撤销审批</el-button>
        <el-button v-waves v-if="status == 3" :loading="auditFlag" :disabled="auditFlag" class="filter-item saveBtn ml_10" @click="handleAudit">提交审批</el-button>
      </span>
      <div class="inline-block ml_10" @click="handleMore">
        <span class="cp fz-m color7f">更多操作
          <i class="el-icon-arrow-down"></i>
        </span>
      </div>
    </el-row>
    <div class="detail-setting-container pd10">
      <div class="flex_between_start">
        <div class="flex_between_start">
          <div v-if="flag!=='look'" class="mr_20">
            <span class="fz-m targetColor" style="width:40px;vertical-align: middle;">维度</span>
            <el-radio-group v-trim v-model="target_info.approval_type" @change="handleChangeType">
              <el-radio-button label="1">品牌</el-radio-button>
              <el-radio-button label="2">红人</el-radio-button>
            </el-radio-group>
          </div>
          <el-form ref="target_info" :inline="true" :model="target_info" :rules="rules1" label-width="65px" label-position="right">
            <el-form-item label="年度:" prop="year">
              <span v-if="flag=='look'" class="targetColor" style="width:40px">{{ target_info.year }}</span>
              <el-date-picker v-trim v-else v-model="target_info.year" :clearable="false" type="year" value-format="yyyy" style="width:100px" placeholder="请选择年度" @change="handleShowTip" />
            </el-form-item>
            <el-form-item label="标题:" prop="title">
              <span v-if="flag=='look'" class="targetColor">{{ target_info.title }}</span>
              <el-input v-trim v-else v-model="target_info.title" placeholder="请输入标题" clearable style="width:200px" />
            </el-form-item>
            <el-form-item label="备注:" prop="remark">
              <span v-if="flag=='look'" class="targetColor">{{ target_info.remark }}</span>
              <el-input v-trim v-else v-model="target_info.remark" placeholder="请输入备注" clearable style="width:240px" />
            </el-form-item>
            <el-form-item v-if="flag=='look'" label="渠道:" prop="group_name_list">
              <el-tooltip :disabled="target_info.approval_type=='2'" :content="this.group_names" placement="top">
                <span class="targetColor cp">{{ this.group_names }}</span>
              </el-tooltip>
            </el-form-item>
            <el-form-item>
              <el-checkbox v-trim v-model="target_info.isShowUp" :true-label="1" :false-label="0">显示增涨率</el-checkbox>
            </el-form-item>
            <el-form-item v-if="flag !== 'look'" label="目标版本:" prop="target_version" label-width="83px">
              <!-- 目标版本 -->
              <span>{{ target_info.target_version ? '业务预测' : '财务预算' }}</span>
              <!-- <el-switch v-model="target_info.target_version" disabled :width="40" :active-value="0" :inactive-value="1" active-color="#4D939F" inactive-color="#13C19F" class="switch" active-text="财务预算" inactive-text="业务预测" @change="switchHandle" /> -->
            </el-form-item>
            <el-form-item v-else label="目标版本:" prop="target_version" label-width="83px">
              <span>{{ target_info.target_version ? '业务预测' : '财务预算' }}</span>
            </el-form-item>
          </el-form>
        </div>
        <ApproveBtnGroup ref="approveBtnGroup" :is-show-btn="flag == 'look'&&status == 1 && checkPermissionByMeta('approve',this.$route.meta.page_functions)=='9'" @spBtnOprFunc="spBtnOprFunc" />
      </div>
      <el-table v-loading="listLoading" ref="table" :span-method="objectSpanMethod" :cell-style="cellStyle" :cell-class-name="cellClass" :key="0" :data="list" class="approval tableStyle2" height="60vh" border fit stripe highlight-current-row style="width:100%;" header-cell-class-name="headerstyle2"
        @header-click="handleEditTarget" @header-contextmenu="openCollectMenu" @cell-click="handleChangeTarget">
        <el-table-column v-if="flag!=='look'" width="40" align="center" prop="delete" label=" ">
          <template slot-scope="scope">
            <span v-if="flag!=='look' && scope.$index !== list.length - 2" class="el-icon-delete" style="color:#f56c6c;cursor:pointer;font-size:18px" @click="handleDelElement(scope.$index,scope.row)"></span>
          </template>
        </el-table-column>
        <el-table-column v-else width="40" label=" " prop="index" align="center" />
        <el-table-column v-if="target_info.approval_type=='1'" label="品牌" prop="brand_name" align="left" width="100">
          <template slot-scope="scope">
            <span v-if="scope.row.brand_name">{{ scope.row.brand_name }}</span>
            <el-select v-trim v-if="flag!=='look'&&scope.$index == list.length - 2" v-model="scope.row.brand_code" :remote-method="remoteBrand" style="width:100%;" clearable filterable remote placeholder="品牌" @change="handleBrandChange(scope.row,scope.$index)">
              <el-option v-for="item in brandList" :key="item.code" :label="item.name" :disabled="item.disabled" :value="item.code" />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column v-if="target_info.approval_type=='1'" label="渠道" prop="group_name" align="left" width="100">
          <template slot-scope="scope">
            <span v-if="scope.row.group_name">{{ scope.row.group_name }}</span>
            <el-select v-trim v-if="flag!=='look'&&scope.$index == list.length - 2" v-model="scope.row.group_rch_id" style="width:100%;" clearable filterable placeholder="渠道" @change="handleGroupChange(scope.row,scope.$index)">
              <el-option v-for="item in groupList" :key="item.code" :disabled="item.disabled" :label="item.name" :value="item.code" />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column v-if="target_info.approval_type=='2'" label="KOL" prop="celebrity_name" align="left" width="150">
          <template slot-scope="scope">
            <span v-if="scope.row.celebrity_name">{{ scope.row.celebrity_name }}</span>
            <el-select v-trim v-if="flag!=='look'&&scope.$index == list.length - 2" v-model="scope.row.celebrity_id" :remote-method="remoteCeleb" style="width:100%;" clearable filterable remote placeholder="红人" @change="handleCelebChange(scope.row,scope.$index)">
              <el-option v-for="item in celebList" :key="item.code" :disabled="item.disabled" :label="item.name" :value="item.code" />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="销售额" prop="title" align="left" width="70">
          <template slot-scope="scope">
            <span>{{ scope.row.title }}</span>
          </template>
        </el-table-column>
        <template v-for="(item,index) in months">
          <el-table-column :label="item.name" :prop="item.value" :key="index" :column-key="item.columnKey" :render-header="renderHeaderMonth" align="right" width="108">
            <template slot-scope="scope">
              <div class="flex_between_center cp">
                <span v-if="scope.row[item.value]">
                  <span v-if="scope.row.target_type==0&&target_info.isShowUp&&list[scope.$index-1][item.value].target_amount!==0&&list[scope.$index][item.value].target_amount!==0">
                    <span v-if="scope.row[item.value].target_amount-list[scope.$index-1][item.value].target_amount>0">↑</span>
                    <span v-else>↓</span>
                    <span
                      v-if="list[scope.$index-1][item.value].target_amount!==0&&list[scope.$index][item.value].target_amount!==0">{{ Math.abs((((scope.row[item.value].target_amount-list[scope.$index-1][item.value].target_amount)/list[scope.$index-1][item.value].target_amount)*100).toFixed(0)) }}%</span>
                  </span>
                </span>
                <span v-if="scope.row[item.value]">
                  <span>{{ scope.row[item.value].target_amount==0?'':number_format(scope.row[item.value].target_amount,0) }}</span>
                  <i v-if="scope.row[item.value].target_amount==0&&scope.row.target_type==0&&flag!=='look'&&isShowEditIcon(item.columnKey)" class="el-icon-edit"></i>
                </span>
              </div>
            </template>
          </el-table-column>
        </template>
        <el-table-column label="合计" prop="total_amount" align="right">
          <template slot-scope="scope">
            <span v-if="scope.row.total_amount">{{ number_format(scope.row.total_amount,0) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <el-table v-if="totalList.length > 0 && 'month_1_total_amount' in totalList[0]" ref="totalTable" :data="totalList" :span-method="objectSpanMethod" :cell-class-name="cellClass" :show-header="false" class="totalTable tableStyle2" border fit stripe highlight-current-row style="width:100%;">
        <el-table-column width="40" align="center" prop="delete">
          <template slot-scope="scope">
            <span>总计</span>
          </template>
        </el-table-column>
        <el-table-column v-if="target_info.approval_type=='1'" label="品牌" prop="brand_name" align="left" width="100" />
        <el-table-column v-if="target_info.approval_type=='1'" label="渠道" prop="group_name" align="left" width="100" />
        <el-table-column v-if="target_info.approval_type=='2'" label="KOL" prop="celebrity_name" align="left" width="150" />
        <el-table-column label="销售额" prop="sales_description" align="left" width="70">
          <template slot-scope="scope">
            <span>{{ scope.row.target_type === 0?`${ target_info.year }目标`:`${ target_info.year -1 }实际` }}</span>
          </template>
        </el-table-column>
        <el-table-column v-for="( i,index ) in 12" :key="index" :label="i+&quot;月&quot;" :column-key="i+''" prop="target_amount" align="right" width="108">
          <template slot-scope="scope">
            <span>{{ !scope.row[`month_${i}_total_amount`]||scope.row[`month_${i}_total_amount`]==0?'':number_format(scope.row[`month_${i}_total_amount`],0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="合计" prop="amount" align="right">
          <template slot-scope="scope">
            <span>{{ !scope.row.total_amount||scope.row.total_amount==0?'':number_format(scope.row.total_amount,0) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <Contextmenu ref="menuMore">
      <div slot="menuList">
        <el-dropdown-item v-if="flag=='look'&& (status == 3||status == 0)" size="mini" icon="el-icon-edit" @click.native="handleEdit()">
          <span>去编辑</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="flag!=='look'" size="mini" icon="el-icon-upload2" @click.native="handleUpload()">
          <span>导入</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="flag!=='look'" size="mini" icon="el-icon-refresh" @click.native="handleRefresh()">
          <span>重置</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="flag=='look'" size="mini" icon="el-icon-download" @click.native="handleExport()">
          <span>导出</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="flag=='look'&& status !== 2" size="mini" icon="el-icon-delete" @click.native="handleDel()">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <Contextmenu ref="menuCollect">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-arrow-left">
          <span>返回默认</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-folder-opened" @click.native="handleCollect(1,'brand')">
          <span>以品牌汇总</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-tickets" @click.native="handleCollect(2,'channel')">
          <span>以渠道汇总</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" title="上传" width="500px">
      <el-form ref="send" :model="formdata" :rules="rules2" label-position="right" label-width="100px">
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件" prop="filePath">
          <UploadFile v-if="dialogUploadVisible" id="logo" :files="formdata.filePath" :accepted-files="'.xlsx,.xls'" :max-files="1" :disabled="true" @changeFile="changeFile" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false;">取消</el-button>
        <el-button :loading="isCanSave" :disabled="isCanSave?true:false" type="primary" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogcolumnVisible" :append-to-body="true" :close-on-click-modal="false" title="批量设置目标" width="500px">
      <el-form ref="rateData" :model="rateData" :rules="rules3" class="rateData">
        <el-form-item label=" " prop="rate">
          <el-input-number v-trim v-model="rateData.rate" :min="1" :controls="false" placeholder="输入比例" clearable style="width:90%" class="inputNum inputRate" />
          <span class="rateAppend">%</span>
        </el-form-item>
        <p class="text-right">以上一年度实际销售额的百分比进行显示</p>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogcolumnVisible = false">取消</el-button>
        <el-button type="primary" @click="saveRate()">保存</el-button>
      </div>
    </el-dialog>
    <!-- 设置单元格目标值 -->
    <SettingTarget ref="SettingTarget" :operate="operate" :query="settingTargetQuery" :show-rate="true" :title="titleName" :target="row_target_amount" :target-type="targetType" @updateTarget="saveCellTarget" />
    <!-- 品牌/渠道汇总 -->
    <el-dialog :title="titleName" :visible.sync="dialogCollectVisible" :append-to-body="true" width="90%" min-height="600px" top="10vh" style="padding-bottom: 20px;">
      <ViewTable :list-loading="collectLoading" :header-list="headerList[source]" :is-show-up="target_info.isShowUp" :judge-field="judgeField" :list="collectList" :height="500" />
    </el-dialog>
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import Api from '@/api/brandTarget/brandTargetApproval'
import ApiCommon from '@/api/brandTarget/common'
import waves from '@/directive/waves' // Waves directive
import ApiList from '@/api/brandTarget/brandCheckList'
import ApiCollect from '@/api/brandTarget/channelTargetList'
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
import SettingTarget from '../SettingTarget'
import ViewTable from '../ViewTable'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { GetBaseDataByCodetype } from '@/api/common'
import SwitchBase from '../SwitchBase'
import {
  number_format,
  addClac,
  parseTime,
  excClac,
  subClac,
  rideClac,
} from '@/utils/index'

export default {
  name: 'TargetInfo',
  directives: { waves },
  components: {
    Contextmenu,
    UploadFile,
    SettingTarget,
    ViewTable,
    ApproveBtnGroup,
    SwitchBase,
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      listLoading: false,
      collectLoading: false,
      flag: '',
      id: undefined,
      rules1: {
        year: [{ required: true, message: '请输入年度', trigger: 'blur' }],
        title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
        target_version: [
          { required: true, message: '请选择目标版本', trigger: 'blur' },
        ],
      },
      rateChecked: false,
      list: [],
      totalList: [],
      target_info: {
        year: '',
        title: '',
        remark: '',
        approval_type: undefined, // 1品牌 2红人
        switch: '',
        target_version: 1,
      },
      brandList: [],
      groupList: [],
      celebList: [],
      queryList: {
        page_size: 20,
        page_no: 1,
      },
      isCanSave: false,
      dialogUploadVisible: false, // 导入
      exampleFile: '',
      formdata: {
        filePath: '',
      },
      rules2: {
        filePath: [
          { required: true, message: '请上传文件', trigger: 'change' },
        ],
      },
      dialogCellVisible: false,
      titleName: '',
      formdata1: {},
      settingTargetQuery: {}, // 修改目标
      months: [
        { name: '1月', value: 'month_1', columnKey: '1' },
        { name: '2月', value: 'month_2', columnKey: '2' },
        { name: '3月', value: 'month_3', columnKey: '3' },
        { name: '4月', value: 'month_4', columnKey: '4' },
        { name: '5月', value: 'month_5', columnKey: '5' },
        { name: '6月', value: 'month_6', columnKey: '6' },
        { name: '7月', value: 'month_7', columnKey: '7' },
        { name: '8月', value: 'month_8', columnKey: '8' },
        { name: '9月', value: 'month_9', columnKey: '9' },
        { name: '10月', value: 'month_10', columnKey: '10' },
        { name: '11月', value: 'month_11', columnKey: '11' },
        { name: '12月', value: 'month_12', columnKey: '12' },
      ],
      dialogcolumnVisible: false,
      rateData: {
        rate: '',
      },
      rules3: {
        rate: [{ required: true, message: '请输入比例', trigger: 'blur' }],
      },
      operate: '',
      apiList: [
        'GetBcstBrandChannelSalesTargetDraftDetailList',
        'GetBcstCelebritySalesTargetDraftDetailList',
      ],
      targetType: '',
      row_target_amount: 0,
      currentYear: new Date().getFullYear(), // 当前年
      currentMonth: new Date().getMonth() + 1, // 当前月
      group_names: '', // 查看详情-全渠道
      uploadApi: [
        'ImportBcstBrandChannelSalesTarget',
        'ImportBcstCelebritySalesTarget',
      ],
      importApi: [
        'ExportBcstBrandChannelDraftSalesTarget',
        'ExportBcstCelebrityDraftSalesTarget',
      ],
      saveFlag: false, // 操作按钮状态
      subFlag: false,
      cancelFlag: false,
      auditFlag: false,
      downFlag: false,
      changeStoreVisible: false,
      beforeStorageValue: '', // 中介值
      afterStorageValue: '',
      typeList: [
        { name: '草稿' },
        { name: '待审批' },
        { name: '已通过' },
        { name: '未通过' },
      ],
      existBrandGroupArr: [], // 品牌id+渠道id
      existCelebArr: [], // 红人id
      approveLoading: false, // 同意loading
      rejectLoading: false, // 驳回loading
      dialogCollectVisible: false,
      headerList: {
        channel: [
          { name: '渠道', value: 'group_name' },
          { name: '销售额', value: 'title' },
        ],
        brand: [
          { name: '品牌', value: 'brand_name' },
          { name: '销售额', value: 'title' },
        ],
      },
      judgeField: 'target_type',
      collectList: [],
      source: '',
      approveData: {}, // 审批数据
      canEditPastTarget: 0,
      isFinancialBP: false, // 是否BP
    }
  },
  watch: {
    'target_info.year': {
      deep: true,
      immediate: true,
      handler: function (val, old) {
        if (this.beforeStorageValue) {
          if (val !== this.beforeStorageValue) {
            this.changeStoreVisible = true
          }
        }
      },
    },
  },
  created() {
    if (this.$route.query) {
      this.flag = this.$route.query.flag
      this.id = this.$route.query.id
      this.status = this.$route.query.status
      this.target_info.approval_type = this.$route.query.approval_type
    }
    // 查看明细
    if (this.flag == 'create') {
      this.$set(this.target_info, 'year', parseTime(new Date(), '{y}'))
    } else {
      this.getDetail()
    }
    // 是否编辑
    if (this.flag !== 'look') {
      this.list = this.list.concat(this.appendEditRow())
    }
    this.month = undefined
    this.columnKey = undefined
    this.GetBrandList()
    this.getGroupList()
    this.getCelebList()
    this.getInfo()
  },
  mounted() {
    this.beforeStorageValue = this.target_info.year
  },
  methods: {
    number_format,
    addClac,
    rideClac,
    excClac,
    parseTime,
    checkPermissionByMeta,
    // 目标版本切换
    switchHandle(val) {
      if (this.list.length > 2) {
        this.$confirm('此操作会清空列表数据，是否继续', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            this.handleRefresh()
          })
          .catch(() => {
            this.target_info.target_version = this.target_info.target_version
              ? 0
              : 1
          })
      }
    },
    getInfo() {
      // 获取配置是否可编辑历史月份
      GetBaseDataByCodetype({
        codetype: 'IsEditPastTarget',
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          const list = response.data.res_content
          this.canEditPastTarget = list && list[0].value
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
          })
        }
      })
      // 判断是否财务BP
      Api.GetIsFinancialBP().then((response) => {
        // 1 财务 target_version对应的是0
        // 0 非财务 target_version对应的是1
        if (response.data.res_status_code === '0') {
          const bol = response.data.res_content
          this.$set(this.target_info, 'target_version', bol < 1 ? 1 : 0)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
          })
        }
      })
    },
    // 详情数据
    getDetail() {
      this.listLoading = true
      const params = {
        id: this.id,
        target_version: this.target_info.target_version || null,
      }
      Api[this.apiList[this.target_info.approval_type == '1' ? 0 : 1]](
        params
      ).then((res) => {
        if (res.data.res_status_code == 0) {
          this.target_info = res.data.res_content
          const list = this.target_info.detail_view_list
          const group_list = []
          // 编辑状态添加编辑行
          switch (this.flag) {
            case 'edit':
              this.list = list.concat(this.appendEditRow())
              break
            case 'look':
              // 区分品牌红人渠道展示信息，红人的渠道只有MCN
              switch (this.target_info.approval_type) {
                case 1:
                  if (list && list.length > 0) {
                    list.forEach((el) => {
                      if (el.target_type == 0) {
                        group_list.push(el.group_name)
                      }
                    })
                  }
                  this.$set(
                    this,
                    'group_names',
                    [...new Set(group_list)].join(',')
                  )
                  break
                case 2:
                  this.$set(this, 'group_names', 'MCN')
                  break
              }
              this.$set(this, 'list', list)
              break
          }
          this.rowTotal(this.list)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
          })
        }
        this.listLoading = false
      })
    },
    GetBrandList(name) {
      ApiList.GetBcstBrandPageList({ ...this.queryList, name: name }).then(
        (res) => {
          if (res.data.res_status_code == 0) {
            this.brandList = res.data.res_content.data_list
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
            })
          }
        }
      )
    },
    getGroupList() {
      ApiList.GetBcstRealChannelPageList({ ...this.queryList }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.groupList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
          })
        }
      })
    },
    getCelebList(name) {
      ApiList.GetBcstCelebrityPageList({ ...this.queryList, name: name }).then(
        (res) => {
          if (res.data.res_status_code == 0) {
            this.celebList = res.data.res_content.data_list
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
            })
          }
        }
      )
    },
    // 品牌远程搜索
    remoteBrand(query) {
      if (query) {
        this.GetBrandList(query)
      } else {
        this.brandList = []
      }
    },
    // 红人远程搜索
    remoteCeleb(query) {
      if (query) {
        this.getCelebList(query)
      } else {
        this.groupList = []
      }
    },
    // 更多操作
    handleMore() {
      this.$refs.menuMore.openMenu('', '', 'click')
    },
    // 返回
    handleBack() {
      if (this.flag !== 'look' && this.list[0].target_type) {
        this.$confirm(`编辑中数据返回时，新增数据将会被清空`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            this.closeCurrentPage()
          })
          .catch(() => {})
      } else {
        this.closeCurrentPage()
      }
    },
    // 去编辑
    handleEdit() {
      this.flag = 'edit'
      this.list = this.list.concat(this.appendEditRow())
    },
    // 区分品牌和红人导出
    handleExport() {
      let groupby = []
      let i = 0
      if (this.target_info.approval_type == '1') {
        i = 0
        groupby = [1, 2]
      } else {
        i = 1
        groupby = [3]
      }
      this.downFlag = true
      const params = {
        id: this.id,
        groupby: groupby,
        target_version: this.target_info.target_version || null,
      }
      Api[this.importApi[i]](params).then((res) => {
        this.downFlag = false
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
          })
        }
      })
    },
    // 导入弹框
    handleUpload() {
      this.$confirm(`确认选择该目标版本导入数据吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.dialogUploadVisible = true
          this.formdata.filePath = ''
          this.$nextTick(() => {
            this.$refs['send'].clearValidate()
          })
          this.target_info.approval_type == '1'
            ? (this.exampleFile =
                process.env.BASE_Download_API + 'Templates/品牌目标导入.xlsx')
            : (this.exampleFile =
                process.env.BASE_Download_API + 'Templates/红人目标导入.xlsx')
        })
        .catch(() => {})
    },
    // 删除
    handleDel() {
      const h = this.$createElement
      this.$msgbox({
        title: '提示',
        message: h('p', null, [h('span', null, `确认删除吗?`)]),
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            ApiCommon.DeleteBcstSalesTarget({
              id: this.id,
            })
              .then((res) => {
                done()
                if (res.data.res_status_code == 0) {
                  this.$message({
                    type: 'success',
                    message: '删除成功',
                  })
                  this.closeCurrentPage()
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message,
                  })
                }
                instance.confirmButtonLoading = false
              })
              .catch((err) => {
                console.log(err)
              })
          } else {
            done()
          }
        },
      }).catch((action) => {})
    },
    // 同意/驳回
    approveOpr(status) {
      this.$refs['target_info'].validate((valid) => {
        if (valid) {
          ApiCommon.BCSTStatusChangeRequest({
            id: this.id,
            approver_remarks: this.approveData.reason || '', // 驳回原因
            status: status,
          })
            .then((res) => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功',
                })
                this.$refs.approveBtnGroup.closeModal()
                this.closeCurrentPage()
              } else {
                this.$refs.approveBtnGroup.closeModal()
                this.$message({
                  type: 'error',
                  message: res.data.res_message,
                })
              }
            })
            .catch((error) => {
              this[
                `${status == 2 ? 'approveLoading' : 'rejectLoading'}`
              ] = false
            })
        }
      })
    },
    // 审批按钮组件
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      this.approveData = spBtnFormData
      console.log(data)
      this.approveOpr(spType === '99' ? 2 : 3)
    },
    // 导入目标审批
    changeFile(i) {
      this.formdata.filePath = i
    },
    // 删除目标行
    handleDelElement(index, item) {
      const list = []
      // 删除合并数据
      this.list.forEach((el, idx) => {
        if (idx !== index && idx !== index + 1) {
          list.push(el)
        }
      })
      // list没数据 无表尾合计行
      if (list.length < 3) {
        this.$set(this, 'totalList', [])
      }
      // 标记list删除当前行
      this.existBrandGroupArr.forEach((a, i) => {
        if (
          item.celebrity_id == a ||
          item.brand_code + '_' + item.group_rch_id == a
        ) {
          this.existBrandGroupArr.splice(i, 1)
        }
      })
      this.list = JSON.parse(JSON.stringify(list))
      this.colTotal()
    },
    // 确定导入
    submitFile() {
      this.$refs['send'].validate((valid) => {
        if (valid) {
          this.formdata.id = this.id
          this.formdata.year = this.target_info.year
          this.formdata.target_version = this.target_info.target_version
          this.isCanSave = true
          Api[this.uploadApi[this.target_info.approval_type == '1' ? 0 : 1]](
            this.formdata
          )
            .then((res) => {
              if (res.data.res_status_code == 0) {
                if (res.data.res_message) {
                  this.$message({
                    type: 'warning',
                    message: res.data.res_message,
                  })
                } else {
                  this.$message({
                    type: 'success',
                    message: '导入成功',
                  })
                }
                this.dialogUploadVisible = false
                const list = res.data.res_content
                const list2 = this.list.concat(list)
                const listFilter = list2.filter((item) => {
                  return item.month_1
                })
                // 导入后去重
                let temp = {},
                  newArr = []
                newArr = listFilter
                  .filter((item) => item.target_type !== 2)
                  .map((item) => {
                    item[
                      'unique_code'
                    ] = `${item['brand_code']}_${item['group_rch_id']}_${item['celebrity_id']}_${item['target_type']}`
                    return item
                  })
                  .reverse()
                  .reduce((pre, cur) => {
                    temp[cur['unique_code']]
                      ? ''
                      : pre.push(cur) && (temp[cur['unique_code']] = 1)
                    return pre
                  }, [])
                  .reverse()
                  .concat(this.appendEditRow())
                this.rowTotal(newArr)
                this.brandAttrCode() // 导入时标记唯一编码
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message,
                })
              }
              this.isCanSave = false
            })
            .catch((res) => {
              this.isCanSave = false
            })
        }
      })
    },
    // 默认显示一条空白行
    appendEditRow() {
      const list = []
      if (this.target_info.approval_type == '1') {
        list.push(
          { brand_code: '', group_rch_id: '' },
          { brand_code: '', group_rch_id: '' }
        )
      } else {
        list.push({ celebrity_id: '' }, { celebrity_id: '' })
      }
      return list
    },
    // 改变月份提示 清空list
    handleShowTip() {
      if (this.list.length > 2) {
        this.$confirm('此操作会清空列表数据，是否继续', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            this.handleRefresh()
            this.beforeStorageValue = this.target_info.year // 确定更改后使中介值等于目前框内的值，这样下次确定改变取消的话，可以回到现在的值
            this.changeStoreVisible = false
          })
          .catch(() => {
            this.$set(this.target_info, 'year', this.beforeStorageValue)
            this.changeStoreVisible = false
          })
      }
    },
    // 切换品牌/红人提示 清空list
    handleChangeType(val) {
      if (this.list.length > 2) {
        this.$confirm('此操作会清空列表数据，是否继续', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            this.handleRefresh()
          })
          .catch(() => {
            if (val == '2') {
              this.$set(this.target_info, 'approval_type', '1')
            } else {
              this.$set(this.target_info, 'approval_type', '2')
            }
          })
      }
    },
    // 合并列
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (
        column.property == 'delete' ||
        column.property == 'brand_name' ||
        column.property == 'group_name' ||
        column.property == 'celebrity_name' ||
        column.property == 'index'
      ) {
        if (rowIndex % 2 === 0) {
          return {
            rowspan: 2,
            colspan: 1,
          }
        } else {
          return {
            rowspan: 0,
            colspan: 0,
          }
        }
      }
    },
    // 月份表头有编辑按钮
    renderHeaderMonth(h, { column }) {
      const { columnKey } = column
      const { year } = this.target_info
      console.log(
        (this.currentMonth <= +columnKey && this.currentYear == year) ||
          this.currentYear < year
      )
      return h('span', {}, [
        h('span', { class: 'mg_5' }, column.label),
        (this.canEditPastTarget == '1' ||
          (this.currentMonth <= +columnKey && this.currentYear == year) ||
          this.currentYear < year) &&
          h('i', { class: this.flag !== 'look' ? 'el-icon-edit cp' : '' }, ''),
      ])
    },
    // 选择品牌
    handleBrandChange(item, index) {
      const value = 'brand_code'
      this.brandGroupTip(item, index, value)
    },
    // 选择渠道
    handleGroupChange(item, index) {
      const value = 'group_rch_id'
      this.brandGroupTip(item, index, value)
    },
    // 品牌渠道去重
    brandGroupTip(item, index, value) {
      if (item.brand_code && item.group_rch_id) {
        console.log('this.existBrandGroupArr', this.existBrandGroupArr)
        if (
          this.existBrandGroupArr.indexOf(
            item.brand_code + '_' + item.group_rch_id
          ) < 0
        ) {
          this.brandAttrCode()
          this.addBrandChannel(item, index)
        } else {
          this.$set(item, [value], '')
          this.showSameError()
        }
      }
    },
    // 添加目标行
    addBrandChannel(item, index) {
      const data = {
        brand_list: [],
        group_rch_list: [],
      }
      data.brand_list.push(item.brand_code)
      data.group_rch_list.push(item.group_rch_id)
      data.year = this.target_info.year
      data.target_version = this.target_info.target_version
      Api.AddBcstBrandChannelSalesTarget(data).then((res) => {
        if (res.data.res_status_code == 0) {
          const list = res.data.res_content
          const list2 = this.list.concat(list)
          const listFilter = list2.filter((item) => {
            return item.month_1
          })
          this.rowTotal(listFilter.concat(this.appendEditRow()))
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
          })
        }
      })
    },
    // 选择红人
    handleCelebChange(item, index) {
      if (this.existBrandGroupArr.indexOf(item.celebrity_id) < 0) {
        this.brandAttrCode()
        const data = { celebrity_list: [] }
        data.celebrity_list.push(item.celebrity_id)
        data.year = this.target_info.year
        data.target_version = this.target_info.target_version
        Api.AddBcstCelebritySalesTarget(data).then((res) => {
          if (res.data.res_status_code == 0) {
            const list = res.data.res_content
            const list2 = this.list.concat(list)
            const listFilter = list2.filter((item) => {
              return item.month_1
            })
            this.rowTotal(listFilter.concat(this.appendEditRow()))
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
            })
          }
        })
      } else {
        this.$set(item, 'celebrity_id', '')
        this.showSameError()
      }
    },
    // 保存审批
    saveApproval() {
      this.target_info.status = 0
      this.saveInfo()
    },
    // 保存并提交审批
    submitApproval() {
      this.target_info.status = 1
      this.saveInfo()
    },
    // 撤销审批
    handleCancel() {
      this.$confirm(`确认撤销吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }).then(() => {
        this.cancelFlag = true
        ApiCommon.BCSTStatusChangeRequest({ id: this.id, status: 5 }).then(
          (response) => {
            this.cancelFlag = false
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '撤销成功',
              })
              this.closeCurrentPage()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message,
              })
            }
          }
        )
      })
    },
    // 提交审批
    handleAudit() {
      this.$confirm(`确认提交审批吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }).then(() => {
        this.auditFlag = true
        ApiCommon.CreateBCSTWorkFlow({ id: this.id }).then((response) => {
          this.auditFlag = false
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '提交成功',
            })
            this.closeCurrentPage()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message,
            })
          }
        })
      })
    },
    saveInfo() {
      this.$refs['target_info'].validate((valid) => {
        if (valid) {
          // 目标版本的再次确定
          this.targetVersionHandle()
        }
      })
    },
    // 目标版本处理
    targetVersionHandle() {
      this.$confirm(`确认选择该目标版本吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }).then(() => {
        if (this.target_info.status) {
          this.subFlag = true
        } else {
          this.saveFlag = true
        }
        this.target_info.detail_view_list = this.list.filter((item) => {
          return item.month_1
        })
        this.target_info.id = this.id
        console.log('this.target_info', this.target_info)
        Api.SaveBcstSalesTarget(this.target_info).then((res) => {
          this.subFlag = false
          this.saveFlag = false
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '保存成功',
            })
            this.closeCurrentPage()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
            })
          }
        })
      })
    },
    // 点击单元格 显示设置目标值弹框
    handleChangeTarget(row, column, cell, event) {
      if (row.target_type == 0 && column.columnKey) {
        const data = {}
        data.year = this.target_info.year
        data.month = column.columnKey
        data.target_version = this.target_info.target_version
        // 区分品牌和红人传参
        if (this.target_info.approval_type == '1') {
          data.brand_code = row.brand_code
          data.group_rch_id = row.group_rch_id
        } else {
          data.celebrity_id = row.celebrity_id
        }
        this.settingTargetQuery = data
        if (this.target_info.approval_type == '1') {
          this.targetType = 'brand'
          row.titleName =
            row.brand_name +
            '/' +
            row.group_name +
            '/' +
            column.columnKey +
            '月'
        } else if (this.target_info.approval_type == '2') {
          this.targetType = 'celeb'
          row.titleName = row.celebrity_name + '/' + column.columnKey + '月'
        }
        if (this.flag == 'look') {
          this.titleName = `查看目标：${row.titleName}`
        } else {
          this.titleName = `设置目标：${row.titleName}`
        }
        this.operate =
          this.isShowEditIcon(column.columnKey) && this.flag !== 'look'
            ? 'edit'
            : 'view'
        this.row_target_amount = row[`month_${column.columnKey}`].target_amount
        this.$nextTick(() => {
          this.$refs.SettingTarget.open()
        })
        this.month = column.columnKey
        this.cellFlag = row.titleName
      }
    },
    // 点击月份表头 显示批量设置目标弹框
    handleEditTarget(column, event) {
      if (column.columnKey && this.isShowEditIcon(column.columnKey)) {
        this.columnKey = column.columnKey
        this.dialogcolumnVisible = true
        this.$set(this.rateData, 'rate', undefined)
        this.$nextTick(() => {
          this.$refs['rateData'].clearValidate()
        })
      }
    },
    // 汇总
    handleCollect(groupby, source) {
      this.collectLoading = true
      this.dialogCollectVisible = true
      this.source = source
      this.headerList[this.source]
      this.titleName = this.headerList[this.source][0].name + '汇总'
      Api[this.apiList[0]]({
        id: this.id,
        groupby: [groupby],
        target_versio: this.target_info.target_version,
      }).then((res) => {
        this.collectLoading = false
        if (res.data.res_status_code == 0) {
          this.collectList = res.data.res_content.detail_view_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
          })
        }
      })
    },
    // 保存目标值 更新列表
    saveCellTarget(val) {
      const list = JSON.parse(JSON.stringify(this.list))
      this.months.forEach((el) => {
        list.forEach((item) => {
          if (item.target_type == 0) {
            if (
              item.titleName == this.cellFlag &&
              item[el.value].month == this.month
            ) {
              item[el.value].target_amount = val
            }
          }
        })
      })
      this.rowTotal(list)
    },
    // 批量设置目标值 更新列表
    saveRate() {
      this.$refs['rateData'].validate((valid) => {
        if (valid) {
          this.dialogcolumnVisible = false
          const list = JSON.parse(JSON.stringify(this.list))
          const rates = (1 + this.rateData.rate / 100).toFixed(2)
          this.months.forEach((el) => {
            list.forEach((item, idx) => {
              if (item.target_type == 0) {
                if (item[el.value].month == this.columnKey) {
                  list[idx][el.value].target_amount =
                    list[idx - 1][el.value].target_amount * rates
                }
              }
            })
          })
          this.rowTotal(list)
        }
      })
    },
    // 合计
    rowTotal(list) {
      // 行合计
      list.forEach((item) => {
        item.total_amount = 0
        this.months.forEach((el) => {
          if (item.target_type == 0) {
            item.total_amount += item[el.value].target_amount
          }
        })
      })
      // 查看时添加序号
      if (this.flag == 'look') {
        let index = 1
        list.forEach((el, i) => {
          if (i == 0) {
            this.$set(el, 'index', index)
          } else {
            if (
              list[i].celebrity_id + list[i].brand_code + list[i].group_name ==
              list[i - 1].celebrity_id +
                list[i - 1].brand_code +
                list[i - 1].group_name
            ) {
              this.$set(el, 'index', list[i - 1].index)
            } else {
              index = index + 1
              this.$set(el, 'index', index)
            }
          }
        })
      }
      this.$set(this, 'list', list)
      this.colTotal()
    },
    // 表尾合计
    colTotal() {
      let totalList = [],
        tempArr = [],
        obj = {
          0: { brand_name: '', group_name: '', target_type: 0 },
          1: { brand_name: '', group_name: '', target_type: 1 },
        }
      tempArr = this.list.filter((item) => item.month_1)
      for (let i = 1; i < 14; i++) {
        tempArr.forEach((item) => {
          if (i <= 12) {
            obj[item.target_type][`month_${i}_total_amount`] = this.addClac(
              item[`month_${i}`].target_amount,
              obj[item.target_type][`month_${i}_total_amount`] || 0
            )
          } else {
            obj[item.target_type][`total_amount`] = this.addClac(
              item.total_amount,
              obj[item.target_type][`total_amount`] || 0
            )
          }
        })
      }
      for (var item in obj) {
        totalList.push(obj[item])
      }
      this.$set(this, 'totalList', totalList.reverse())
    },
    // 历史月份不可编辑
    isShowEditIcon(month) {
      const { year } = this.target_info
      return (
        this.canEditPastTarget == '1' ||
        (this.currentMonth <= +month && this.currentYear == year) ||
        this.currentYear < year
      )
    },
    // 添加目标行唯一标识
    brandAttrCode() {
      this.existBrandGroupArr = Array.from(
        new Set(
          this.list
            .slice(0)
            .map((item) => {
              if (
                'group_rch_id' in item &&
                'brand_code' in item &&
                item.brand_code &&
                item.group_rch_id
              ) {
                return item.brand_code + '_' + item.group_rch_id
              } else if (item.celebrity_id) {
                return item.celebrity_id
              }
            })
            .filter(Boolean)
        )
      )
    },
    // 关闭当前页面
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'brandTargetApproval',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'brandTargetApproval',
        },
      })
    },
    // 重置
    handleRefresh() {
      this.$set(this, 'list', this.appendEditRow())
      this.$set(this, 'totalList', [])
      this.$set(this.target_info, 'title', '')
      this.$set(this.target_info, 'remark', '')
      this.$set(this.target_info, 'isShowUp', false)
      this.$set(this, 'existBrandGroupArr', [])
    },
    // 设置单元格颜色 区分当前目标是否修改过
    cellStyle({ row, column, rowIndex, columnIndex }) {
      if (
        row.target_type == 0 &&
        row[`month_${column.columnKey}`] &&
        row[`month_${column.columnKey}`].current_target_amount !== 0 &&
        row[`month_${column.columnKey}`].target_amount !==
          row[`month_${column.columnKey}`].current_target_amount
      ) {
        return 'color: #ff9501!important;'
      }
    },
    cellClass({ row, column, rowIndex, columnIndex }) {
      if (
        column.property == 'index' ||
        column.property == 'brand_name' ||
        column.property == 'group_name' ||
        column.property == 'delete' ||
        column.property == 'celebrity_name'
      ) {
        return 'whitebg'
      }
    },
    // 提示数据重复，重新选择
    showSameError() {
      return this.$message({
        type: 'warning',
        message: '存在相同数据，请重新选择',
      })
    },
    // 右键汇总
    openCollectMenu(column, event) {
      if (this.target_info.approval_type == 1 && column.property == 'index') {
        this.$refs.menuCollect.openMenu('', '', 'click')
      }
    },
  },
}
</script>
<style lang="scss" scoped>
/deep/.approval {
  min-height: 400px;
  .el-table--border .cell {
    padding-left: 0px !important;
  }
  .el-table tr:nth-child(2) {
    background-color: red;
  }
}
.targetColor {
  display: inline-block;
  width: 150px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.switch {
  margin-left: -8px;
}
</style>
