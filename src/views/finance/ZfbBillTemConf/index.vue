<template>
<!-- 账单支付宝模板配置 -->
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch class="filter-item" ref="advancedSearch" @clearQuery="clearQuery" :isShowMore="false">
        <div slot="searchHeader" style="margin-right:10px">
          <el-select v-trim v-model='listQuery.bill_template' class="filter-item" style="width: 300px;" @keyup.enter.native="handleFilter" filterable clearable placeholder='请选择模板类型'>
            <el-option v-for="item in billTemList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
          <el-select v-trim v-model='listQuery.alipay_value' class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" filterable clearable placeholder='请选择支付宝交易类型'>
            <el-option v-for="item in paymentTypeList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
          <el-input v-trim v-model='listQuery.field_name' class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" filterable clearable placeholder='请输入账单模板明细'>
          </el-input>
          <el-checkbox v-trim v-model='listQuery.only_no_maintain' class="filter-item">只看未维护</el-checkbox>
        </div>
        <div slot="searchButton">
          <el-button v-waves icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"></el-button>
          <el-button v-waves class="filter-item" type="primary" @click="handleCreate">新增</el-button>
        </div>
        <div  slot="searchList" class="searchList"  >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable ref="commonTable" :listQuery="listQuery" :total="total" :list="list" height="72vh" :fieldConf="fieldConf" :listLoading="listLoading" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="alipay_name" slot-scope="slotProps">
        <span>{{ slotProps.row.alipay_name ? slotProps.row.alipay_name : '/' }}</span>
      </template>
      <template slot="field_name" slot-scope="slotProps">
        <span v-if="slotProps.row.field_name">{{ slotProps.row.field_name }}</span>
        <span v-else style="color:red;font-weight:700">未维护</span>
      </template>
      <template slot="choose_status" slot-scope="slotProps">
        <span>{{ slotProps.row.choose_status == 1 ? '是' : '否' }}</span>
      </template>
      <template slot="font" slot-scope="slotProps">
        <span>{{ slotProps.row.font ? '加粗' : '不加粗' }}</span>
      </template>
      <template slot="calculate_type" slot-scope="slotProps">
        <span>{{ slotProps.row.calculate_type == 1 ? '加项' : '减项'}}</span>
      </template>
    </CommonTable>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-s-promotion" @click.native="handleBatchConf(activeTableRow)">
          <span>批量配置</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 新增/编辑 -->
    <el-dialog :title="type == 0 ? '新增':'编辑'" :visible.sync="dialogVisible" :close-on-click-modal="false" :append-to-body="true" width="30%">
      <el-form v-loading="loading" ref="send" :rules="formRules" :model="formdata" class="send-wrapper" label-position="right" label-width="120px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="模板类型" prop="bill_template">
              <el-select v-trim v-model="formdata.bill_template" clearable filterable placeholder="请选择模板类型" style="width:100%;">
                <el-option v-for="item in billTemList" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="支付宝交易类型" prop="alipay_value">
              <el-select v-trim v-model="formdata.alipay_value" clearable filterable placeholder="请选择支付宝交易类型" style="width:100%;">
                <el-option v-for="item in paymentTypeList" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="账单模板明细" prop="field_name">
              <el-input v-trim v-model="formdata.field_name" clearable filterable placeholder="请输入账单模板明细" style="width:100%;"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="类型" prop="field_category">
              <el-select v-trim v-model="formdata.field_category" clearable filterable placeholder="请选择类型" style="width:100%;">
                <el-option v-for="item in setConFieldList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="加减项" prop="calculate_type">
              <el-select v-trim v-model="formdata.calculate_type" clearable filterable placeholder="请选择加减项" style="width: 100%;">
                <el-option v-for="item in calculateTypeList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="默认是否选中" prop="choose_status">
              <el-checkbox v-trim v-model="formdata.choose_status" :true-label="1" :false-label="0"></el-checkbox>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="排序号" prop="sort_no">
              <el-input v-trim v-model="formdata.sort_no" placeholder="请输入排序号" clearable></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="加粗" prop="font">
              <el-select v-trim v-model="formdata.font" clearable filterable placeholder="请选择" style="width: 100%;">
                <el-option v-for="item in fontList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="handleSubmitSave">确定</el-button>
      </div>
    </el-dialog>
    <el-dialog title="批量配置" :visible.sync="dialogVisible1" :close-on-click-modal="false" :append-to-body="true" width="30%">
      <div style="margin-bottom:15px">请选择店铺</div>
      <el-select v-trim v-model='formdata1.shop_no_list' style="width:100%;" filterable clearable multiple placeholder='请选择店铺'>
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
        </el-option>
      </el-select>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible1 = false">取消</el-button>
        <el-button :loading="confLoading" type="primary" @click="handleSureConf">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import waves from "@/directive/waves"; // Waves directive
import AdvancedSearch from "@/components/AdvancedSearch";
import CommonTable from "@/components/CommonTable";
import Contextmenu from "@/components/Contextmenu";
import { parseTime } from '@/utils/index'
import _ from 'lodash';
import {
  GetShopByClearingShop,
  GetBaseDataByCodetype
} from "@/api/common";
import { GetDefaultSettlementConfig, AddOrUpdateDefaultSettlementConfig, BatchUpdateShopsSettlementConfig } from '@/api/finance'
export default {
name: 'ZfbBillTemConf',
components: { AdvancedSearch, Contextmenu, CommonTable },
directives: { waves },
data() {
  return {
    loading: false,
    submitLoading: false,
    confLoading: false,
    tableKey: 0,
    total: 0,
    listLoading: false, // 加载loading
    listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        report_type:'kol_clearing'
    }, // 搜索条件
    list: [],
    activeTableRow: {},
    fieldConf: {},
    slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
    shopList: [],
    billTemList: [],
    paymentTypeList: [],
    setConFieldList: [],
    calculateTypeList: [
      { name: '加项', value: 1 },
      { name: '减项', value: -1 }
    ],
    fontList: [
      { name: '加粗', value: 'Bold' },
      { name: '不加粗', value: '' }
    ],
    dialogVisible:false,
    dialogVisible1:false,
    formdata: {
      bill_template: "",
      field_name: "",
      field_value: null,
      alipay_value: "",
      choose_status: 0,
      sort_no: null,
      field_category: "",
      font: "",
      calculate_type: null,
      id: ""
    },
    formdata1: {},
    type: 0,
    formRules: {
      bill_template: [{ required: true, message: '请选择模板类型', trigger: 'change' }],
      calculate_type: [{ required: true, message: '请选择加减项', trigger: 'change' }],
      sort_no: [{ required: true, message: '请输入排序号', trigger: 'blur' }],
      field_name: [{ required: true, message: '请输入账单模板明细', trigger: 'blur' }],
    },
  }
},
created() {
    // 获取信息
    this.getInfo();
    this.getList()
},
methods:{
    parseTime,
    getInfo() {
        GetShopByClearingShop({ shop_type:'Cshop,Tmall', realizable_method:-1 }).then(response => {
          if (response.data.res_status_code == 0) {
            this.shopList = response.data.res_content;
          } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
          }
        });
        // 模板类型
        GetBaseDataByCodetype({ codetype:"settlement_bill_template" }).then(response => {
          if (response.data.res_status_code == 0) {
            this.billTemList = response.data.res_content;
          } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
          }
        });
        // 支付宝交易类型
        GetBaseDataByCodetype({ codetype:"platform_payment_type" }).then(response => {
          if (response.data.res_status_code == 0) {
            this.paymentTypeList = response.data.res_content;
          } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
          }
        });
        // 账单明细字段
        GetBaseDataByCodetype({ codetype:"settlement_config_field_category" }).then(response => {
          if (response.data.res_status_code == 0) {
            this.setConFieldList = response.data.res_content;
          } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
          }
        });
    },
    // 获取列表
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true
      GetDefaultSettlementConfig({...this.listQuery, ...tableListQuery}).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf;
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields();
      this.handleFilter()
    },
    rightMenuOperation(childProps) {
      let { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event);
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row;
    },
    // 新增
    handleCreate() {
      this.type = 0
      this.dialogVisible = true
      this.$nextTick(()=>{
        this.$refs['send'].clearValidate();
        this.$refs['send'].resetFields();
      })
    },
    // 编辑
    async handleEdit(row) {
      this.type = 1
      this.dialogVisible = true
      this.submitLoading = false;
      this.loading = true;
      this.formdata = _.cloneDeep(row);
      await this.$nextTick(()=>{
        this.$refs['send'].clearValidate();
      });
      this.loading = false;
    },
    // 批量配置
    handleBatchConf(row){
      this.dialogVisible1 = true
      this.formdata1 = {}
    },
    // 确定新增/编辑
    handleSubmitSave(){
      this.$refs['send'].validate((valid) => {
        if (valid) {
        this.submitLoading = true
        let formdata = {}
        if(this.type == 0){
          formdata = {
            bill_template: this.formdata.bill_template,
            field_name: this.formdata.field_name,
            field_value: this.formdata.field_value,
            alipay_value: this.formdata.alipay_value,
            choose_status: this.formdata.choose_status,
            sort_no: this.formdata.sort_no,
            field_category: this.formdata.field_category,
            font: this.formdata.font,
            calculate_type: this.formdata.calculate_type,
            id: ""
          }
        }else{
          formdata = Object.assign({},this.formdata)
        }
        AddOrUpdateDefaultSettlementConfig({...formdata,report_type:'kol_clearing'}).then(response => {
          this.submitLoading = false
          if (response.data.res_status_code == 0) {
            this.$message.success('保存成功')
            this.dialogVisible = false;
            this.getList();
          } else {
          this.$message({
              type: "error",
              message: response.data.res_message
          });
          }
        });
        } else {
          this.submitLoading = false;
          return false;
        }
      });
    },
    // 确定批量配置
    handleSureConf(){
      this.confLoading = true
      if(this.formdata1.shop_no_list){
        this.formdata1.shop_no_str = this.formdata1.shop_no_list.join(',')
      }
      BatchUpdateShopsSettlementConfig({ ...this.activeTableRow, ...this.formdata1 }).then(response => {
        this.confLoading = false
        if (response.data.res_status_code == 0) {
          this.$message.success('配置成功')
          this.dialogVisible1 = false;
          this.getList();
        } else {
        this.$message({
            type: "error",
            message: response.data.res_message
        });
        }
      });
    },
}
}
</script>
<style lang="scss" scoped>
</style>