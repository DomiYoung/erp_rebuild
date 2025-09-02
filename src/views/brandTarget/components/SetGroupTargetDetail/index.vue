<template>
  <!-- 组目标审批 -->
  <div v-loading="saveLoading">
    <el-row class="approvalTitle pd10">
      <span v-if="flag!=='look'" class="statusColor">编辑中</span>
      <span v-else class="statusColor mg_0_10">{{ typeList[target_status || 0].name }}</span>
      <el-button v-waves class="filter-item ml_10" type="default" @click="handleBack">返回</el-button>
      <span v-if="flag!=='look'" class="">
        <el-button v-waves class="filter-item saveBtn ml_10" :loading="saveFlag" :disabled="saveFlag" @click="saveApproval">保存</el-button>
        <el-button v-waves class="filter-item saveBtn" :loading="subFlag" :disabled="subFlag" @click="submitApproval">保存并提交审批</el-button>
      </span>
      <span v-else>
        <el-button v-waves class="filter-item ml_10" v-if="target_status == 1" :loading="cancelFlag" @click="handleCancel">撤销审批</el-button>
        <el-button v-waves class="filter-item saveBtn ml_10" v-if=" target_status == 3" :loading="auditFlag" :disabled="auditFlag" @click="handleAudit">提交审批</el-button>
      </span>
      <div @click="handleMore" class="more mg_0_10">
        <span class="cp fz-m color7f">更多操作<i class="el-icon-arrow-down"></i></span>
      </div>
    </el-row>
    <div class="app-container detail-setting-container pd10">
      <el-row>
        <el-col :span="24">
          <div class="flex_between_start">
            <div class="flex_between_start">
              <el-form ref="target_info" :inline="true" :model="target_info" :rules="rules1" label-width="70px" label-position="right">
                <el-form-item label="年度：" prop="year">
                  <span v-if="flag=='look'">{{target_info.year}}</span>
                  <el-date-picker v-else v-trim v-model="target_info.year" type="year" :clearable="false"
                  value-format="yyyy" style="width:100px" placeholder="请选择年度" @change="handleShowTip"></el-date-picker>
                </el-form-item>
                <el-form-item label="标题：" prop="title">
                  <span v-if="flag=='look'">{{target_info.title}}</span>
                  <el-input v-else placeholder='请输入标题' v-trim v-model='target_info.title' clearable style="width:200px" />
                </el-form-item>

                <el-form-item label="渠道：" prop="group_rch_id">
                  <span v-if="flag=='look'">{{target_info.real_channel_name}}</span>
                  <el-select v-else v-trim v-model='target_info.group_rch_id' :clearable="false" placeholder='请选择渠道' ref="selection" style="width:150px;"
                    class="filter-item" @change="handleChannelChange" >
                    <el-option v-for="item in realChannelList" :key="item.id" :label="item.group_name" :value="item.id"></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="总目标：" prop="target_amount">
                  <span v-if="flag=='look'">{{ target_info.target_amount }}</span>
                  <el-input v-else disabled placeholder='请输入' v-trim v-model='target_info.target_amount' clearable style="width:150px" />
                  <span style="margin-left: 4px;" v-if="+isAbove<0">超渠道目标<span class="minuscolor"> {{ aboveTotal }} </span>元</span>
                  <span style="margin-left: 4px;" v-else-if="+isAbove>0">有 <span class="colorlightRed"> {{  aboveTotal  }} </span> 元未分配</span>
                  <span></span>
                </el-form-item>
                <el-form-item v-if="target_info.remark" label="备注：" prop="remark">
                  <span v-if="flag=='look'">{{target_info.remark}}</span>
                  <el-input v-else placeholder='请输入备注' v-trim v-model='target_info.remark' clearable style="width:180px" />
                </el-form-item>
                <el-form-item>
                  <el-checkbox v-trim v-model="target_info.isShowUp" :true-label="1" :false-label="0">显示增涨率</el-checkbox>
                </el-form-item>
                <el-form-item v-if="flag !== 'look'" label="目标版本:" prop="target_version" label-width="83px">
                <!-- 目标版本 -->
                <span>{{ target_info.target_version ? '业务预测' : '财务预算' }}</span>
                <!-- <el-switch
                  v-model="target_info.target_version"
                  disabled
                  :width="75"
                  :active-value="0"
                  :inactive-value="1"
                  active-color="#4D939F"
                  inactive-color="#13C19F"
                  class="switch"
                  active-text="财务预算"
                  inactive-text="业务预测"
                  @change="switchHandle"
                /> -->
              </el-form-item>
              <el-form-item v-else label="目标版本:" prop="target_version" label-width="83px">
                <span>{{ target_info.target_version ? '业务预测' : '财务预算' }}</span>
              </el-form-item>
              </el-form>
            </div>
            <ApproveBtnGroup ref="approveBtnGroup" :isShowBtn="flag == 'look'&&target_status == 1 && checkPermissionByMeta('approve',this.$route.meta.page_functions)=='9'" @spBtnOprFunc="spBtnOprFunc" />
            <!-- <div v-if="flag == 'look'">
              <el-button-group v-if="target_status == 1">
                <el-button v-waves class="filter-item approve" type="success" icon="el-icon-success" :loading="approveLoading" @click="approveOpr(2)">同意</el-button>
                <el-button v-waves class="filter-item approve" type="danger" icon="el-icon-error" :loading="rejectLoading" @click="approveOpr(3)">驳回</el-button>
              </el-button-group>
            </div> -->
          </div>
          <el-table class="approval tableStyle2" :span-method="objectSpanMethod" @row-contextmenu="openMenu" @header-click="handleEditTarget"
          @header-contextmenu="handleEditTarget" @cell-click="handleChangeTarget" :key="0" ref="table"
          :cell-style="cellStyle" :cell-class-name="cellClass"
          :data="target_info.detail_view_list" border fit stripe highlight-current-row style="width:100%;" header-cell-class-name="headerstyle2" height="60vh">
            <el-table-column width="40" align="center" prop='delete'>
              <template slot-scope="scope">
                <span v-if="scope.row.data_type === 0 && flag!=='look'" class="el-icon-delete cp"
                  style="color:#f56c6c;cursor:pointer;font-size:18px" @click="handleDelElement(scope.$index,scope.row)"></span>
                <span v-if="scope.$index == target_info.detail_view_list.length - 1&&target_info.detail_view_list.length>2">总计</span>
              </template>
            </el-table-column>
            <el-table-column label='组名' prop='group_name' align="left" width="100">
              <template slot-scope="scope">
                <span v-if="scope.row.group_name">{{ scope.row.group_name }}</span>
                <el-select v-if="flag!=='look'&& isCreateBlock(scope.$index) && !scope.row.group_name" style="width:100%;"
                ref="group_name"
                v-trim v-model="scope.row.group_sfc_id"
                @click.native="showNoChannelError"
                @change="handleGroupChange(scope.row,scope.$index)"
                @clear="setValueNull(scope.row,scope.$index)"
                clearable filterable placeholder="组名">
                  <el-option v-for="item in groupList" :key="item.id" :label="item.group_name" :value="item.id"></el-option>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label='店铺/组员' prop='sales_unit_name' align="left" width="100">
              <template slot-scope="scope">
                <span v-if="scope.row.sales_unit_name">{{ scope.row.sales_unit_name }}</span>
                <el-select v-if="flag!=='look'&& !scope.row.sales_unit_name && isCreateBlock(scope.$index)" style="width:100%;"
                ref="sales_unit_name"
                v-trim v-model="scope.row.sales_unit_id"
                @click.native="showNoGroupError"
                @change="handleShopChange(scope.row,scope.$index)" clearable
                  filterable placeholder="店铺/组员">
                  <el-option v-for="item in shopList"
                  :disabled="item.disabled"
                  :key="item.id" :label="item.sales_unit_name" :value="item.id"></el-option>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label='销售额' prop='sales_description' align="left" width="70">
              <template slot-scope="scope">
                <span>{{ scope.row.sales_description}}</span>
              </template>
            </el-table-column>
            <template v-for="(item,index) in months">
              <el-table-column :label="item.name" :prop="item.value" :key="index" :column-key="item.columnKey" align="right" :render-header="renderHeaderMonth" min-width="80" width="108">
                <template slot-scope="scope">
                  <div class="flex_between_center cp">
                    <span v-if="scope.row[item.value]">
                      <span v-if="scope.row.detail_type==0&&
                      target_info.isShowUp&&
                      target_info.detail_view_list[scope.$index-1]&&target_info.detail_view_list[scope.$index-1][item.value].target_amount!==0&&
                      target_info.detail_view_list[scope.$index][item.value].target_amount!==0">
                        <span v-if="scope.row[item.value].target_amount-(target_info.detail_view_list[scope.$index-1]&&target_info.detail_view_list[scope.$index-1][item.value].target_amount)>0">↑</span>
                        <span v-else>↓</span>
                        <span v-if="target_info.detail_view_list[scope.$index-1]&&target_info.detail_view_list[scope.$index-1][item.value].target_amount!==0&&
                        target_info.detail_view_list[scope.$index][item.value].target_amount!==0">{{Math.abs((((scope.row[item.value].target_amount-(target_info.detail_view_list[scope.$index-1]&&
                        target_info.detail_view_list[scope.$index-1][item.value].target_amount))/(target_info.detail_view_list[scope.$index-1]&&
                        target_info.detail_view_list[scope.$index-1][item.value].target_amount))*100).toFixed(0))}}%</span>
                      </span>
                    </span>
                    <span v-if="scope.row[item.value]">
                      <span>{{scope.row[item.value].target_amount==0?'':number_format(scope.row[item.value].target_amount,0) }}</span>
                      <i v-if="scope.row[item.value].target_amount==0&&scope.row.detail_type==0&&flag!=='look'&&isShowEditIcon(item.columnKey)&&scope.row.data_type==0" class="el-icon-edit"></i>
                    </span>
                  </div>
                </template>
              </el-table-column>
            </template>
            <el-table-column label='合计' prop='total_amount' align="right">
              <template slot-scope="scope">
                <span>{{ !scope.row.total_amount&&scope.row.total_amount!==0?'':number_format(scope.row.total_amount, 0) }}</span>
              </template>
            </el-table-column>

          </el-table>
          <el-table v-if=" totalList.length > 0 && 'month_1_total_amount' in totalList[0]" :cell-class-name="cellClass" :data="totalList" class="totalTable tableStyle2" ref="totalTable" :span-method="objectSpanMethod"
          :show-header="false"
          border fit stripe highlight-current-row style="width:100%;">
            <el-table-column width="40" align="center" prop='delete'>
              <template slot-scope="scope">
                <span>总计</span>
              </template>
            </el-table-column>
            <el-table-column label='组名' prop='group_name' align="left" width="100">
            </el-table-column>
            <el-table-column label='店铺' prop='sales_unit_name' align="left" width="100">
            </el-table-column>
            <el-table-column label='销售额' prop='sales_description' align="left" width="70">
              <template slot-scope="scope">
                <span>{{ scope.row.detail_type === 0?`${ target_info.year }目标`:`${ target_info.year -1 }实际` }}</span>
              </template>
            </el-table-column>
            <el-table-column v-for="( i,index ) in 12" :key="index" :label='i+"月"' :column-key="i+''" prop='target_amount' align="right" width="108">
              <template slot-scope="scope">
                <span>{{ !scope.row[`month_${i}_total_amount`]&&scope.row[`month_${i}_total_amount`]!==0?'':number_format(scope.row[`month_${i}_total_amount`], 0) }}</span>
              </template>
            </el-table-column>
            <el-table-column label='合计' prop='amount' align="right" >
              <template slot-scope="scope">
                <span>{{ !scope.row.total_amount&&scope.row.total_amount!==0?'':number_format(scope.row.total_amount, 0) }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-col>
        <el-col :span="24" v-if="false">
          <DetailMultiTabsContainer :id="id" :logType="'bcst_yearly_draft_plan_tbl'" :logDetailType="'bcst_yearly_draft_plan_detail_tbl'" :isShowTabs="true" :isShowSpBtn="false" :activeName="activeName" >
            <template slot="tab_body">
            </template>
          </DetailMultiTabsContainer>
        </el-col>
      </el-row>
    </div>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <!-- <el-dropdown-item size="mini" icon="el-icon-arrow-left" v-if="flag === 'look'" @click.native="handleBack()">
          <span>返回</span>
        </el-dropdown-item> -->
        <el-dropdown-item size="mini" icon="el-icon-edit" v-if="flag === 'look' && (target_status == 3 || target_status == 0)" @click.native="handleEdit()">
          <span>去编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-upload2" v-if="flag!=='look'" @click.native="handleUpload()">
          <span>导入</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-refresh" v-if="flag!=='look'" @click.native="handleRefresh()">
          <span>重置</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-download" v-if="flag=='look'" @click.native="handleExport()">
          <span>导出</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" v-if="flag=='look'&& target_status !== 2" @click.native="handleDel()">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog title="上传" :visible.sync="dialogUploadVisible" :append-to-body="true"  :close-on-click-modal="false" width="500px" >
      <el-form ref="send" :model="formdata" label-position="right" :rules="rules2" label-width="100px">
        <el-form-item label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件" prop="filePath">
          <UploadFile :files="formdata.filePath" v-if="dialogUploadVisible" id="logo" :acceptedFiles="'.xlsx,.xls'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" :loading="isCanSave" :disabled="isCanSave?true:false" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
    <el-dialog title="批量设置目标" :visible.sync="dialogcolumnVisible" :append-to-body="true"  :close-on-click-modal="false" width="500px" >
      <el-form ref="rateData" :model="rateData" :rules="rules3" class="rateData" >
        <el-form-item label=" " prop="rate">
          <el-input-number placeholder='输入比例' v-trim v-model='rateData.rate' clearable :min="1" :controls="false" style="width:90%" class="inputNum inputRate"></el-input-number>
          <span class="rateAppend">%</span>
        </el-form-item>
        <p class="text-right">以上一年度实际销售额的百分比进行显示</p>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogcolumnVisible = false">取消</el-button>
        <el-button type="primary" @click="saveRate()">保存</el-button>
      </div>
    </el-dialog>
    <SettingTarget ref="SettingTarget" :operate="operate" :query="settingTargetQuery" :showRate="true" :target="row_target_amount" :title="titleName"  targetType="shopOrmember" @updateTarget="saveCellTarget" />
  </div>
</template>
<script>
import "@/styles/brandTarget/index.scss";
import Api from "@/api/brandTarget/channelAndShopTargetSetting";
import waves from "@/directive/waves"; // Waves directive
import ApiCommon from "@/api/brandTarget/common.js";
import ApiList from "@/api/brandTarget/brandCheckList.js";
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
import { amountFormat, parseTime, addClac, number_format, deepClone } from "@/utils/index";
import numberPrecision from "number-precision";
import SettingTarget from "../SettingTarget";
import Log from "@/components/Log";
import DetailMultiTabsContainer from "@/components/DetailMultiTabsContainer";
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import { GetBaseDataByCodetype } from '@/api/common'
import SwitchBase from '../SwitchBase'

export default {
  name: "setGroupTargetDetail",
  directives: { waves },
  components: { Contextmenu, UploadFile, SettingTarget, Log, DetailMultiTabsContainer, ApproveBtnGroup ,SwitchBase},
  data(){
    return{
      flag: "",
      id: undefined,
      rules1:{
        year: [{ required: true, message: "请输入年度", trigger: "blur" }],
        title: [{ required: true, message: "请输入标题", trigger: "blur" }],
        group_rch_id: [{ required: true, message: "请选择", trigger: "change" }],
      },
      totalList: [],
      target_info: {
        year: parseTime(new Date(), "{y}"),
        title: "",
        remark: "",
        detail_view_list: [],
        isShowUp: false, //
        group_rch_id: '',
        target_version:1
      },
      type:"",
      activeTableRow:{},
      queryList:{
        page_size: 20,
        page_no: 1,
      },
      isCanSave: false,
      dialogUploadVisible: false, // 导入
      exampleFile: process.env.BASE_Download_API + "Templates/小组目标导入.xlsx",
      formdata:{
        filePath:"",
        year:"",
        group_rch_id: ''
      },
      rules2:{
        filePath: [{ required: true, message: "请上传文件", trigger: "change" }],
      },
      realChannelList: [],
      shopList: [],
      groupList: [],
      currentMonth: new Date().getMonth() + 1, // 当前月
      newGroup_sfc_id: '', // 新增小组id
      existGroupShopArr: [], // 分组店铺数组 小组id+店铺id
      currentYear: new Date().getFullYear(), // 當前年
      saveLoading: false, //
      settingTargetQuery: {}, //修改目标
      months: [
        { name: "1月", value: "month_1", columnKey:'1'},
        { name: "2月", value: "month_2", columnKey:'2'},
        { name: "3月", value: "month_3", columnKey:'3'},
        { name: "4月", value: "month_4", columnKey:'4'},
        { name: "5月", value: "month_5", columnKey:'5'},
        { name: "6月", value: "month_6", columnKey:'6'},
        { name: "7月", value: "month_7", columnKey:'7'},
        { name: "8月", value: "month_8", columnKey:'8'},
        { name: "9月", value: "month_9", columnKey:'9'},
        { name: "10月", value: "month_10", columnKey:'10'},
        { name: "11月", value: "month_11", columnKey:'11' },
        { name: "12月", value: "month_12", columnKey:'12' },
      ],
      dialogcolumnVisible:false,
      rateData:{
        rate:"",
      },
      rules3:{
        rate: [ { required: true, message: "请输入比例", trigger: "blur" } ],
      },
      titleName: "",
      operate:'',
      row_target_amount: 0,
      changeStoreVisible: false,
      beforeStorageValue: '', // 中介值
      afterStorageValue: '',
      beforeStorageIdValue: '',
      afterStorageIdValue: '',
      approveLoading: false, // 同意loading
      rejectLoading: false, // 驳回loading
      downFlag:false,
      saveFlag:false, //操作按钮状态
      subFlag:false,
      cancelFlag:false,
      auditFlag:false,
      typeList:[
        {name:"草稿"},
        {name:"待审批"},
        {name:"已通过"},
        {name:"未通过"},
      ],
      isAbove: '',
      aboveTotal: '',
      activeName: 'approveAndComment',
      approveData: {}, // 审批数据
      canEditPastTarget:0,
    }
  },
  created(){
    if ( this.$route.query ) {
      this.flag = this.$route.query.flag;
      this.id = this.$route.query.id;
      this.year = this.$route.query.year;
      this.target_status = this.$route.query.target_status;
      this.target_info.target_version = this.$route.query.target_version || 1
    }
    if(this.flag!=='look'){
      let { detail_view_list } = this.target_info, _tempArr = [];
      _tempArr = detail_view_list.concat(this.appendEditRow());
      this.$set(this.target_info, 'detail_view_list', _tempArr);
      this.operate = 'edit'
    }else {
      this.operate = 'view'
    }
    this.getInfo();
    // 是否查看
    if(this.flag !== "create"){
      this.saveLoading = true;
      this.getDetail()
    }
  },
  mounted() {
    this.beforeStorageValue = this.target_info.year;
    this.beforeStorageIdValue = this.target_info.group_rch_id;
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
        }
      },
      'target_info.group_rch_id': {
        deep: true,
        immediate: true,
        handler: function (val, old) {
        if(!old) {
          old = val;
          this.beforeStorageIdValue = val;
        }
        if (this.beforeStorageIdValue) {
          if (val !== this.beforeStorageIdValue) {
            this.changeStoreVisible = true
          }
        };
        if( val ) {
          // 重新获取渠道下小组
          this.channelChangeHandler();
        }
        }
      },
  },

  computed: {
    isCreateBlock: function() {
      let { detail_view_list } = this.target_info;
      return function( index ) {
        return index == detail_view_list.length - 2;
      }
    },
  },
  methods:{
    number_format,
    parseTime,
    addClac,
    amountFormat,
    deepClone,
    checkPermissionByMeta,
    totalTargetFloat() {
      let { target_amount } = this.target_info ;
      this.isAbove = (( target_amount || 0 ) - ( (this.totalList[1] && this.totalList[1].total_amount)));
      this.aboveTotal = Math.abs((( target_amount || 0 ) - ( (this.totalList[1] && this.totalList[1].total_amount) || 0).toFixed(0)));
    },
    async getInfo(){
      // 获取渠道
      await ApiCommon.GetRealChannelList().then(res => {
          if(res.data.res_status_code == 0){
              this.realChannelList = res.data.res_content;
          }else{
              this.$message({
                  type:'error',
                  message:res.data.res_message
              })
          }
      });
      // 获取配置是否可编辑历史月份
      GetBaseDataByCodetype({
        codetype: 'IsEditPastTarget'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          const list = response.data.res_content
          this.canEditPastTarget = list && list[0].value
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
    getDetail() {
      Api.GetShopOrCrewTargetDetailList( { id: this.id, year: this.year,target_version : this.target_info.target_version } ).then(res => {
            this.saveLoading = false;
            if ( res.data.res_status_code == 0 ) {
              this.dialogUploadVisible = false;
              let _res_content = res.data.res_content,
              _detail_view_list = _res_content.detail_view_list,
              { detail_view_list, ...params, } = _res_content,
              list2 = this.target_info.detail_view_list.concat(_detail_view_list).slice(0),
              listFilter = list2.filter(item=>{ return item.month_1}),
              temp = {}, newArr = [];
              params['group_rch_id'] = _detail_view_list[0].group_rch_id; // 渠道id
              params['real_channel_name'] = _detail_view_list[0].real_channel_name; // 渠道名称
              this.$set(this, 'target_info', params);
              newArr = listFilter.filter(item=>item.data_type!==2).map((item)=>{
                item['unique_code'] =  `${item['group_sfc_id']}_${item['sales_unit_id']}_${item['detail_type']}`;
                return item;
              }).reverse().reduce(( pre, cur ) => {
                temp[cur['unique_code']]?'': pre.push(cur) && (temp[cur['unique_code']] = 1);
                return pre;
              }, []).reverse();
              if( this.flag !== 'look' ) {
                newArr = newArr.concat(this.appendEditRow())
              }
              this.$set(this.target_info, 'detail_view_list', newArr);
              // 重新获取渠道下小组
              this.tableDataChange();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          }).catch(err=>{
            this.saveLoading = false;
          });
    },
    //更多操作
    handleMore(){
      this.$refs.menu.openMenu("","",'click');
    },
    /**
     * @description: 切换年度
     * @param {*} val
     * @return {*}
     */
    handleShowTip(val){
      let _target_info = this.target_info;
      if( _target_info.detail_view_list.length > 2 ){
        this.$confirm('此操作会清空列表数据，是否继续','提示',{
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$set(this.target_info,'detail_view_list',this.appendEditRow());
          this.beforeStorageValue = this.target_info.year; // 确定更改后使中介值等于目前框内的值，这样下次确定改变取消的话，可以回到现在的值
          this.changeStoreVisible = false;
          this.groupList = [];
          this.shopList = [];
          this.existGroupShopArr = []; // 清空筛选禁选的
          this.channelChangeHandler();
        }).catch(() => {
          this.$set(this.target_info, 'year', this.beforeStorageValue);
          this.changeStoreVisible = false;
        });
        return;
      }
    },
    //返回
    handleBack(){
      this.closeCurrentPage();
    },
    //去编辑
    handleEdit(){
      this.flag = 'edit';
      let { detail_view_list } = this.target_info, newArr = [];
      newArr = detail_view_list.concat(this.appendEditRow());
      this.$set(this.target_info, 'detail_view_list', newArr);

    },
    //撤回
    handleCancel(){
      this.$confirm(`确认撤销吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.cancelFlag = true
        ApiCommon.BCSTStatusChangeRequest({id:this.id, status:5}).then(response => {
          this.cancelFlag = false
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "撤销成功"
            });
            this.closeCurrentPage()
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      })
    },
    //导出
    handleExport(){

      this.downFlag = true;
      Api['ExportGroupTargetDetailList']({ id: this.id, year: this.target_info.year,target_version : this.target_info.target_version }).then( res => {
        this.downFlag = false;
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    //导入弹框
    handleUpload(){
      this.$confirm(`确认选择该目标版本导入数据吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.formdata.filePath = "";
        let target_info = Object.assign({}, this.target_info);
        let { year, group_rch_id } = target_info;
        if( !year ) {
          this.$message({
            type: "warning",
            message: "年度未选择，请先选择年度"
          });
          return;
        }
        if( !group_rch_id ) {
          this.$message({
            type: "warning",
            message: "渠道未选择，请先选择渠道"
          });
          return;
        }
        this.dialogUploadVisible = true;
        this.$nextTick(()=>{
          this.$refs["send"].clearValidate()
        })
      }).catch(() => {})


    },
    /**
     * @description: 关闭当前页面
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch("delView", this.$route);
      this.$router.push({
        name: "channelAndShopTargetList",
        query: {
          t: +new Date(), //保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: "channelAndShopTargetList"
        }
      });
    },
    /**
     * @description: 重置
     * @param {*}
     * @return {*}
     */
    handleRefresh() {
      let { detail_view_list } = this.target_info;
      this.$set(this.target_info, 'detail_view_list', [].concat(this.appendEditRow()));
      this.$set(this,'totalList',[]);
      this.$set(this,'existGroupShopArr',[]); // 清空筛选禁选的
      this.$set(this,'shopList',[]);
      this.$set(this.target_info,'title',"");
      this.$set(this.target_info,'remark',"");
      this.$set(this.target_info,'isShowUp',false);
    },
    //导入目标审批
    changeFile(i){
      this.formdata.filePath = i;
    },
    //删除
    handleDel() {
        const h = this.$createElement;
        this.$msgbox({
            title: '提示',
            message: h('p', null, [
                h('span', null, '是否删除? '),
            ]),
            type: 'warning',
            showCancelButton: true,
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            beforeClose: (action, instance, done) => {
                if (action === 'confirm') {
                    instance.confirmButtonLoading = true;
                    ApiCommon.DeleteBcstSalesTarget({
                        id: this.id
                    }).then( res => {
                        done();
                        if ( res.data.res_status_code == 0 ) {
                            this.$message({
                            type: "success",
                            message: "删除成功！"
                            });
                            this.closeCurrentPage();
                        } else {
                            this.$message({
                                type: "error",
                                message: res.data.res_message
                            });
                        }
                        instance.confirmButtonLoading = false;
                    }).catch( err => {
                        instance.confirmButtonLoading = false;
                    })
                } else {
                    done();
                }
            }
        }).catch(action => {
        });
    },
    // 删除目标行
    handleDelElement(index,item){
      let { detail_view_list } = this.target_info,
      list = [], isHasSameRchId = true, newList = [];

      detail_view_list.forEach(( el, idx )=>{
        if(idx!==index&&idx!==index+1){
          list.push(el)
        }
      });

      isHasSameRchId = list.find( temp => {
        return temp.group_sfc_id === item.group_sfc_id && temp.data_type === 0;
      });
      // 过滤组id 相同 但是是总计的数据
      newList = !isHasSameRchId?list.filter( temp => temp.group_sfc_id !== item.group_sfc_id ):list;

      if( newList.length < 3 ) {
        this.$set(this, 'totalList', []);
      };

      this.$set(this.target_info, 'detail_view_list', newList);

      this.tableDataChange();
    },
    //确定导入
    submitFile(){
          let formdata = Object.assign({}, this.formdata);
          formdata.year = this.target_info.year;
          formdata.group_rch_id = this.target_info.group_rch_id;
          formdata.target_version = this.target_info.target_version
          formdata.id  = this.id;
          formdata.real_channel_name = this.$refs.selection.selectedLabel;
          formdata.grouping_type = 0; // 0 店铺 1 组员
          this.isCanSave = true;

          Api.ImportBcstGroupTargetApproval( formdata ).then(res => {
            if ( res.data.res_status_code == 0 ) {
              if( res.data.res_message ) {
                this.$message({
                  type: "warning",
                  message: res.data.res_message
                });
              }else{
                this.$message({
                  type: "success",
                  message: "导入成功"
                });
              }
              this.dialogUploadVisible = false;
              let { detail_view_list } = this.target_info;
              let _res_content = res.data.res_content;
              let list2 = detail_view_list.concat(_res_content).slice(0);
              let listFilter = list2.filter(item=>{ return item.month_1});
              let temp = {}, newArr = [];
              newArr = listFilter.filter(item=>item.data_type!==2).map((item)=>{
                item['unique_code'] =  `${item['group_sfc_id']}_${item['sales_unit_id']}_${item['detail_type']}`;
                return item;
              }).reverse().reduce(( pre, cur ) => {
                temp[cur['unique_code']]?'': pre.push(cur) && (temp[cur['unique_code']] = 1);
                return pre;
              }, []).reverse().concat(this.appendEditRow());
              this.$set(this.target_info, 'detail_view_list', newArr);
              this.tableDataChange();

            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
            this.isCanSave = false;
          }).catch(err=>{
            this.isCanSave = false;
          });
    },
    /**
     * @description: 店铺添加唯一编码
     * @param {*}
     * @return {*}
     */
    shopAttrUniqueCode() {
      let { detail_view_list } = this.target_info;
      this.existGroupShopArr = Array.from( new Set( detail_view_list.slice(0).map(( item ) => {
        if( 'sales_unit_id' in item && item.sales_unit_id ) {
          return item.group_sfc_id + '_' + item.sales_unit_id;
        }
      }).filter(Boolean)));
    },
    //默认显示一条空白行
    appendEditRow(){
      let list = []
      list.push({
        sales_unit_id:"",
        group_rch_id:"",
      },{
        sales_unit_id:"",
        group_rch_id:"",
      })
      return list;
    },
    //合并列
    objectSpanMethod({ row, column, rowIndex, columnIndex }){
      if( column.property == 'delete' || column.property == 'sales_unit_name' || column.property == 'group_name' ){
        if (rowIndex % 2 === 0) {
          return {
            rowspan: 2,
            colspan: 1
          };
        } else {
          return {
            rowspan: 0,
            colspan: 0
          };
        }
      }
    },
    //月份表头有编辑按钮
    renderHeaderMonth( h, { column } ){
      let { columnKey } = column;
      let { year } = this.target_info;
        return h("span", {}, [
          h("span",{ class: 'mg_5' },column.label),
          (this.canEditPastTarget=='1' || (this.currentMonth <= +columnKey && this.currentYear == year) || this.currentYear < year) &&
          this.flag!=='look'&&
          h("i",{class: this.flag!=='look'?'el-icon-edit cp':''},""),
        ]);
    },
    handleUpdateList(arr){

    },
    /**
     * @description: 选择渠道
     * @param {*}
     * @return {*}
     */
    async handleChannelChange() {
      let _target_info = this.target_info;
      if( _target_info.detail_view_list.length > 2 ){
        this.$confirm('此操作会清空列表数据，是否继续','提示',{
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$set(this.target_info,'detail_view_list',this.appendEditRow());
          this.beforeStorageIdValue = this.target_info.group_rch_id; // 确定更改后使中介值等于目前框内的值，这样下次确定改变取消的话，可以回到现在的值
          this.changeStoreVisible = false;
          this.groupList = [];
          this.shopList = [];
          this.existGroupShopArr = []; // 清空筛选禁选的
          this.channelChangeHandler();

        }).catch(() => {
          this.$set(this.target_info, 'group_rch_id', this.beforeStorageIdValue);
          this.changeStoreVisible = false;
        });
        return;
      }
    },
    async channelChangeHandler() {
      await ApiCommon.GetSalesForceGroupList({
        group_rch_id: this.target_info.group_rch_id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.groupList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      }).catch( err => {
      });

      await Api.GetChannelTotalTargetAmount({
        year: this.target_info.year,
        group_rch_id: this.target_info.group_rch_id,
        target_version:this.target_info.target_version
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$set( this.target_info, 'target_amount', res.data.res_content | 0 );
          this.totalTargetFloat();

        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      }).catch( err => {
      })
    },
    /**
     * @description: 选择小组
     * @param {*}
     * @return {*}
     */
    async handleGroupChange(item,index) {
      this.newGroup_sfc_id = item.group_sfc_id; // 新增小组id
      if( !item.group_sfc_id ) {
        return;
      }
      await Api.GetSalesUnitByGroupId({
        // ...this.queryList,
        // sales_unit_name:'',
        group_sfc_id: this.newGroup_sfc_id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          let _existGroupShopArr = this.existGroupShopArr.slice(0);
          this.shopList = res.data.res_content.slice(0).map(temp => {
            let curkey = item.group_sfc_id + '_' + temp.id;
            temp['disabled'] = _existGroupShopArr.includes(curkey); // 如果 已经存在小组+店铺相同的 即禁选
            return temp;
          })
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      }).catch( err => {
      })
    },

    // 选择店铺
    async handleShopChange(item,index){
      let data = {}, uniqueKey = item.group_sfc_id + '_' + item.sales_unit_id, obj = {};
      data.group_rch_id = this.target_info.group_rch_id;
      data.group_sfc_id = this.newGroup_sfc_id;
      data.year = this.target_info.year;
      data.list_sales_unit_id = item.sales_unit_id;
      data.group_name = this.$refs.group_name.selectedLabel;
      obj = this.shopList.find((temp)=>{
        return temp.id === item.sales_unit_id;
      });
      data.sales_unit_name = obj.sales_unit_name;
      if( !this.existGroupShopArr.includes(uniqueKey) ) {
        data.target_version = this.target_info.target_version;
        this.addBrandChannel(data);
      }
    },
    /**
     * @description: 清空店铺
     * @param {*}
     * @return {*}
     */
    setValueNull(item,index) {
      this.shopList = [];
    },
    addBrandChannel(data){
      Api.GetShopOrCrewActualDetailList(data).then(res => {
        if (res.data.res_status_code == 0) {
          let { detail_view_list } = this.target_info,
          _arr = [],
          i = 1,
          newArr = []; // 接收拼接后数组
          let _res_content = res.data.res_content.slice(0);
          // 是否含有该组
          let isHasGroup = detail_view_list.find(( temp ) => {
            return temp.group_sfc_id === data.group_sfc_id && temp.data_type > 0;
          });
          // 当前数组中没有 该组的合计
          if(!isHasGroup) {
            // 目标的target_amount默认取now_target_amount
            _res_content.forEach(item=>{
              if(item.detail_type==0){
                for(var i = 1;i < 13;i++) {
                  item[`month_${i}`]['target_amount'] = item[`month_${i}`]['now_target_amount']
                };
              }
            })
            _arr= [];
            _arr.push( deepClone(_res_content[0]) );
            _arr.push( deepClone(_res_content[1]) );
          }
          // 将复制的对象 改为组数据 同时拼接上返回数据
          newArr = _arr.map((item, index) => {
            item['data_type'] = 1;
            item['sales_unit_id'] = 0;
            item['sales_unit_name'] = '组合计：';
            return item;
          }).concat(_res_content);

          let list2 = detail_view_list.concat(newArr);
          let listFilter = list2.filter(item=>{ return item.month_1});

          detail_view_list = listFilter.concat(this.appendEditRow());

          this.$set(this.target_info, 'detail_view_list', detail_view_list);
          this.shopList = [];
          this.tableDataChange();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    /**
     * @description: 列表数据变化
     * @param {*}
     * @return {*}
     */
    tableDataChange() {
      this.shopAttrUniqueCode();
      this.rowTotal();
      this.colTotal();
      this.totalTargetFloat();
    },
    /**
     * @description: 合计
     * @param {*}
     * @return {*}
     */
    rowTotal(){
      // 行合计
      let { detail_view_list } = this.target_info;
      let _list = detail_view_list.slice(0), obj = [], _group_id = '', group_ids = [];
      _list.forEach( item => {
        if( item.data_type == 1 ) {
          _group_id = item['group_sfc_id'];
          for(var i = 1;i < 13;i++) {
            item[`month_${i}`]['target_amount'] = 0; // 组总计全部置为0
          };
          obj.push(Object.assign( {}, item ));
          group_ids.push(item['group_sfc_id']);
        }else{
            if(group_ids.includes(item['group_sfc_id']) ) {
            obj.reduce((pre,cur) => {
              if( cur.group_sfc_id === item.group_sfc_id && cur.detail_type === item.detail_type ) {
                for(var i = 1; i < 13; i++) {
                  cur[`month_${i}`]['target_amount']+=item[`month_${i}`]['target_amount'];
                };
                pre.push(cur);
              }
              return pre;
            }, [])
            }
        }
      });
      _list.filter(item => item.month_1).forEach( item=> {
        // if( item.detail_type == 0 ){
          item.total_amount = this.addClac(
            item.month_1.target_amount,
            item.month_2.target_amount,
            item.month_3.target_amount,
            item.month_4.target_amount,
            item.month_5.target_amount,
            item.month_6.target_amount,
            item.month_7.target_amount,
            item.month_8.target_amount,
            item.month_9.target_amount,
            item.month_10.target_amount,
            item.month_11.target_amount,
            item.month_12.target_amount
          )
        // }
      });

      this.$set(this.target_info,'detail_view_list',_list);
    },
    /**
     * @description: 合计
     * @param {*}
     * @return {*}
     */
    colTotal(){
      // 行合计 0 目标  实际
      let { detail_view_list } = this.target_info,
      totalList = [], tempArr = [], obj = {
        0: {
          'sales_unit_name': '',
          'group_name': '',
          detail_type: 0
        },
        1: {
          'sales_unit_name': '',
          'group_name': '',
          detail_type: 1,
        },
      }, _list = [];
      _list = detail_view_list.slice(0).filter( item =>item.data_type === 1 );
      tempArr = _list.filter(item=>item.month_1);
      for( let i = 1; i < 14; i++ ) {
        tempArr.forEach( item => {
            if(i<=12) {
              obj[item.detail_type][`month_${i}_total_amount`] = this.addClac( item[`month_${i}`].target_amount, (obj[item.detail_type][`month_${i}_total_amount`] || 0) );
            }else{
              obj[item.detail_type][`total_amount`] = this.addClac( item.total_amount, (obj[item.detail_type][`total_amount`] || 0) );
            }
        })
      };
      for(var item in obj) {
        totalList.push(obj[item]);
      };
      this.$set(this,'totalList',totalList.reverse());
    },
    //保存审批
    saveApproval(){
      this.target_info.status = 0;
      this.saveInfo()
    },
    /**
     * @description: 保存并提交审批
     * @param {*}
     * @return {*}
     */
    submitApproval(){
      this.target_info.status = 1;
      this.saveInfo();
    },
    saveInfo(){
      let { detail_view_list } = this.target_info,
      _newArr = detail_view_list.filter(item=>item.month_1);

      this.$refs["target_info"].validate( valid => {
        if( valid ) {
          if( _newArr.length<=0 ) {
            this.$message({
              type: 'warning',
              message: '请新增店铺、组员数据'
            });
            return;
          }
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
        type: 'warning'
      }).then(() => {
        console.log('我进入保存了')
        if(this.target_info.status){
            this.subFlag = true
          }else{
            this.saveFlag = true
          };
          Api.SaveGroupTargetApproval( this.target_info ).then( res => {
            this.subFlag = false
            this.saveFlag = false
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.handleBack();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            };
          }).catch(( error )=>{
            this.subFlag = false
            this.saveFlag = false
          })
      })
    },
    //更改目标值
    handleChangeTarget(row, column, cell, event){
      if( row.detail_type == 0 && column.columnKey && row.data_type < 1) {
        row.showEdit = true
        this.showNoYearError()
        let data = {};
        data.year = this.target_info.year;
        data.month = column.columnKey;
        data.sales_unit_id = row.sales_unit_id;
        data.group_rch_id =this.target_info.group_rch_id;
        data.target_version = this.target_info.target_version
        this.settingTargetQuery = data;
        this.row_target_amount = row[`month_${column.columnKey}`].target_amount;
        this.operate = this.isShowEditIcon( column.columnKey ) && this.flag!=='look' ? 'edit' : 'view';
        this.$nextTick(()=>{
          this.$refs.SettingTarget.open();
        });
        row.titleName = row.group_name + "/" + row.sales_unit_name + "/" + column.columnKey +"月";
        if ( this.operate == "view" ) {
          this.titleName = `查看目标：${row.titleName}`;
        } else {
          this.titleName = `设置目标：${row.titleName}`;
        }
        this.month = column.columnKey
        this.cellFlag = row.titleName
      }
    },
    /**
     * @description: 显示批量设置目标弹框
     * @param {*} column
     * @param {*} event
     * @return {*}
     */
    handleEditTarget(column,event){
      if(column.columnKey && this.isShowEditIcon(column.columnKey)){
        this.columnKey = column.columnKey
        this.dialogcolumnVisible = true;
        this.$set(this.rateData,'rate',undefined)
        this.$nextTick(()=>{
          this.$refs["rateData"].clearValidate()
        })
      }
    },
    /**
     * @description: 保存目标值 更新列表
     * @param {*} val
     * @return {*}
     */
    saveCellTarget(val) {
      let { detail_view_list } = this.target_info,
      list = detail_view_list.slice(0);
      this.months.forEach((el)=>{
        list.forEach((item)=>{
          if(item.detail_type == 0){
            if( item.titleName == this.cellFlag && item[el.value].month == this.month ){
              item[el.value].target_amount = val
            }
          }
        })
      })
      this.$set(this.target_info, 'detail_view_list', list);
      this.tableDataChange();
    },
    /**
     * @description: 批量设置目标值 更新列表
     * @param {*}
     * @return {*}
     */
    saveRate(){
      this.$refs["rateData"].validate(valid => {
        if(valid) {
          this.dialogcolumnVisible = false;
          let { detail_view_list } = this.target_info,
          list = detail_view_list.slice(0);
          let rates = (1 + this.rateData.rate / 100).toFixed(2);
          this.months.forEach(el=>{
            list.forEach((item,idx)=>{
              if(item.detail_type == 0){
                if(item[el.value].month == this.columnKey){
                  list[idx][el.value].target_amount = list[idx-1][el.value].target_amount * rates
                }
              }
            })
          })
        this.$set(this.target_info, 'detail_view_list', list);
        this.tableDataChange();
        }
      })
    },
    openMenu(row, column, event) {
      this.activeTableRow = row;
    },
    /**
     * @description: 没有渠道提示
     * @param {*}
     * @return {*}
     */
    showNoChannelError() {
      if( !this.target_info.group_rch_id ) {
        this.$message({
          type: "warning",
          message: '渠道未选择，请先选择渠道'
        });
        return;
      }
    },
    /**
     * @description: 没有小组提示
     * @param {*}
     * @return {*}
     */
    showNoGroupError() {
      if( !this.newGroup_sfc_id ) {
        this.$message({
          type: "warning",
          message: '小组未选择，请先选择小组'
        });
        return;
      }
    },
    /**
     * @description: 是否可以编辑 当前年历史月份
     * @param {*}
     * @return {*}
     */
    isShowEditIcon( month ) {
      let { year } = this.target_info;
      return this.canEditPastTarget == '1'|| ((this.currentMonth <= +month && this.currentYear == year) || this.currentYear < year);
    },
    showNoYearError(){
      if (!this.target_info.year) {
        return this.$message({
          type: "warning",
          message: "年度未选择，请先选择年度"
        });
      }
    },
    changeStoreCancle() {
      this.storeLocation = this.beforeStorageValue
      this.changeStoreVisible = false
    },
    changeStoreForm() {
      this.beforeStorageValue = this.target_info // 确定更改后使中介值等于目前框内的值，这样下次确定改变取消的话，可以回到现在的值
      this.changeStoreVisible = false
    },
    /**
     * @description: 同意
     * @param {*}
     * @return {*}
     */
    approveOpr( status ) {
      let { detail_view_list } = this.target_info,
      _newArr = detail_view_list.filter(item=>item.month_1);

      this.$refs["target_info"].validate( valid => {
        if( valid ) {
          if( _newArr.length<=0 ) {
            this.$message({
              type: 'warning',
              message: '请新增店铺、组员数据'
            });
            return;
          }
          // this[`${status==2?'approveLoading':'rejectLoading'}`] = true;
          ApiCommon.UpdateGroupTargetStatus( {
            id: this.id,
            approver_remarks: this.approveData.reason || '', // 驳回原因
            status: status
          } ).then( res => {
            // this[`${status==2?'approveLoading':'rejectLoading'}`] = false;
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "操作成功"
              });
              this.$refs.approveBtnGroup.closeModal();
              this.closeCurrentPage();
            } else {
              this.$refs.approveBtnGroup.closeModal();
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            };
          }).catch(( error )=>{
            this[`${status==2?'approveLoading':'rejectLoading'}`] = false;
          })
        }
      })
    },
    /**
     * @description: 单元格style
     * @param {*} row
     * @param {*} column
     * @param {*} rowIndex
     * @param {*} columnIndex
     * @return {*}
     */
    cellStyle({ row, column, rowIndex, columnIndex }) {
      // 不能和总计这行 目标
      if ( row.data_type === 0 && row.detail_type==0 && row[`month_${column.columnKey}`] && row[`month_${column.columnKey}`].now_target_amount !==0
          && row[`month_${column.columnKey}`].target_amount !== row[`month_${column.columnKey}`].now_target_amount ) {
        return 'color: #ff9501!important;';
      }
    },
    /**
     * @description:
     * @param {*} row
     * @param {*} column
     * @param {*} rowIndex
     * @param {*} columnIndex
     * @return {*}
     */
    cellClass({ row, column, rowIndex, columnIndex }) {
      if (
        column.property == "sales_unit_name" ||
        column.property == "group_name" ||
        column.property == "delete"
      ) {
        return "whitebg";
      }
    },
    /**
     * @description: 审批按钮组件
     * @param {*}
     * @return {*}
     */
    spBtnOprFunc( data ) {
      let { spType, spBtnFormData } = data;
      this.approveData = spBtnFormData;
      console.log(data)
      this.approveOpr(spType === '99'?2:3);
    },
    /**
     * @description: 提交审批
     * @param {*}
     * @return {*}
     */
    handleAudit(){
      this.$confirm(`确认提交审批吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.auditFlag = true
        ApiCommon.CreateBCSTWorkFlow({id:this.id}).then(response => {
          this.auditFlag = false
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "提交成功"
            });
            this.closeCurrentPage()
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      })
    },
    /**
     * @description: 关闭审批模态框
     * @param {*}
     * @return {*}
     */
    closeSpModal() {

    },
    // 目标版本切换
    switchHandle(val) {
      let _target_info = this.target_info;
      if( _target_info.detail_view_list.length > 2 ){
        this.$confirm('此操作会清空列表数据，是否继续', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.handleRefresh()
        }).catch(() => {
          this.target_info.target_version = this.target_info.target_version ? 0 : 1
        })
      }
    },
  },
}
</script>
<style lang="scss" scoped>
.approvalTitle{
  border-top: 3px solid #f0f0f0;
  border-bottom: 3px solid #f0f0f0;
}
.statusColor{
  color:#FF9501
}
.saveBtn{
  background:#1bcca1;
  color:#fff;
}
.more{
  display: inline-block;
}
.approval{
  min-height: 400px;
  max-height: 1000px;
}
/deep/.detail-setting-container {
  /deep/.el-form-item--mini .el-form-item__content,
  .el-form-item--mini .el-form-item__label {
    font-weight: normal;
  }
  /deep/.el-form-item--mini .el-form-item__content {
    .el-checkbox__label {
      padding-left: 4px;
    }
  }
}

.switch {
  margin-left: -8px;
}

</style>
