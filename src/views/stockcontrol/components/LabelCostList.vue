<template>
  <div>
    <div class="filter-container">
      <el-input placeholder='供应商' v-trim v-model='listQuery.logistics_company' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='提单号' v-trim v-model='listQuery.lading_bill_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='供应商' sortable="custom" prop='logistics_company' min-width="260" fixed align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.logistics_company}}</span>
        </template>
      </el-table-column>
      <el-table-column label='提单号' sortable="custom" prop='lading_bill_no' width="240" fixed align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.lading_bill_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='数量（PCS）' sortable="custom" prop='total_count' width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.total_count}}</span>
        </template>
      </el-table-column>
      <el-table-column label='金额（RMB）' sortable="custom" prop='rate_total_trans_fee' width="130" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.rate_total_trans_fee)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='关联采购单' sortable="custom" prop='related_purchase_no' width="120" align="center">
        <template slot-scope="scope">
          <el-popover placement="right" width="350" trigger="click" @show="getPurchaselist(scope.row.id)">
            <div style="max-height:200px;overflow-y:auto">
              <el-table :data="detail_list">
                <el-table-column width="150" property="purchase_no" label="采购单号" />
                <el-table-column width="100" property="goods_name" label="是否推送NC">
                  <template slot-scope="scope">
                    <el-tag type='primary' v-if="scope.row.nc_push_status==0">未推送</el-tag>
                    <el-tag type='success' v-if="scope.row.nc_push_status==1">部分推送</el-tag>
                    <el-tag type='success' v-if="scope.row.nc_push_status==2">已推送</el-tag>
                  </template>
                </el-table-column>
              </el-table>
            </div>
            <span slot="reference">
              <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px">点击查看 </i>
            </span>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label='发票状态' sortable="custom" prop='invoice_status' width="120" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_status}}</span>
        </template>
      </el-table-column>    
      <el-table-column label='付款状态' sortable="custom" prop='is_payed' width="120" align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.is_payed=='N'">未支付</el-tag>
          <el-tag type='success' v-if="scope.row.is_payed=='Y'">已支付</el-tag>
          <el-tag type='primary' v-if="scope.row.is_payed=='P'">部分付款</el-tag>
        </template>
      </el-table-column>
       <el-table-column label='创建人' sortable="custom" prop='create_user_name' width="120" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label='创建时间' sortable="custom" prop='create_time_yyyymmdd' width="130" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.create_time_yyyymmdd}}</span>
        </template>
      </el-table-column>
      <el-table-column label='更新人' sortable="custom" prop='update_user_name' width="150" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='更新时间' sortable="custom" prop='update_time_yyyymmdd' width="130" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.update_time_yyyymmdd}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-close" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log showType="text" type="lading_bill_tbl" :id="activeTableRow.id" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="80%">
      <el-form :model="formdata" :rules="rules" ref="ruleForm" label-width="150px" class="demo-ruleForm">
        <el-row>
          <el-divider content-position="left">标签费基础信息</el-divider>
          <el-col :span="6">
            <el-form-item label='供应商' prop='logistics_company_cust_id'>
              <el-select v-trim v-model='formdata.logistics_company_cust_id' style="width:100%;" clearable filterable placeholder='请选择供应商'>
                <el-option v-for="item in logistics_company" :key="item.id" :label="item.short_name" :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label='提单号' prop='lading_bill_no'>
              <el-input placeholder='请输入提单号' v-trim v-model='formdata.lading_bill_no'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label='金额(RMB)' prop='rate_total_trans_fee'>
              <el-input placeholder='请输入金额' v-trim v-model='formdata.rate_total_trans_fee'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label='备注' prop='remark'>
              <el-input placeholder='请输入备注' type="textarea" v-trim v-model='formdata.remark'></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="left">分摊规则</el-divider>
        <el-row>
          <el-col :span="24">
            <el-form-item label='分摊规则' prop='share_type'>
              <div>
                <span>（标签费默认以数量进行分摊）</span>
                <el-button type="success" size="mini" round @click="calculateAmount">
                  <svg-icon style="margin:0 10px 0 0" icon-class="calculate" />计算分摊</el-button>
              </div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
         <el-col :span="10">
            <el-form-item label='选择单号类型'>
              <el-select v-trim v-model='request_order_type'>
                <el-option v-for="item in requestOrderList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
              <el-input v-trim v-model="addPurchaseNo" placeholder="输入采购单号" style="width:200px"></el-input>
              <el-button type="primary" :disabled="addPurchaseNo?false:true" icon="plus" @click="addPurchase">新增</el-button>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-form-item label=''>
            <el-table :key="2" ref="related_list" :data="formdata.related_list" border fit stripe highlight-current-row :height="300" style="width:1130px" header-cell-class-name="headerstyle">
              <el-table-column label='操作' align="center"  width="100">
                <template slot-scope="scope">
                  <el-button type="danger" size="mini" plain @click="deletePurchase(scope.$index,scope.row)">删除</el-button>
                </template>
              </el-table-column>
               <el-table-column label='辅助系统采购单号' prop='purchase_no' width="160" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.purchase_no}}</span>
                </template>
              </el-table-column>
              <el-table-column label='旺店通采购单号' prop='wdt_purchase_no' width="138" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.wdt_purchase_no}}</span>
                </template>
              </el-table-column>
              <el-table-column label='入库单号' prop='stockin_no' width="160" align="center" :render-header="renderHeader">
                <template slot-scope="scope">
                 <el-select :disabled="scope.row.purchase_no == null || scope.row.purchase_no == ''" @change='handleChangeOrderType($event,scope.row)' v-trim v-model='scope.row.stockin_no' style="width:100%;" clearable filterable placeholder='入库单号'>
                  <el-option v-for="item in scope.row.stockin_list" :key="item" :label="item" :value="item">
                  </el-option>
                 </el-select>
                </template>
              </el-table-column>
              <el-table-column label='入库单/调拨单数量' prop='instock_count' width="140" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.instock_count}}</span>
                </template>
              </el-table-column>
              <el-table-column label='编辑分摊数量' prop='share_count' width="140" align="center">
                <template slot-scope="scope">
                  <el-input  v-trim v-model="scope.row.share_count"></el-input>
                </template>
              </el-table-column>
              <el-table-column label='分摊运费金额(原币)'  prop='share_amount' width="180" align="center">
                <template slot-scope="scope">
                  <span>{{scope.row.share_amount}}</span>
                </template>
              </el-table-column>
              <el-table-column label='是否推送NC' prop='nc_push_status' width="110" align="center">
                <template slot-scope="scope">
                  <el-tag type='primary' v-if="scope.row.nc_push_status==0">未推送</el-tag>
                  <el-tag type='success' v-if="scope.row.nc_push_status==1">部分推送</el-tag>
                  <el-tag type='success' v-if="scope.row.nc_push_status==2">已推送</el-tag>
                </template>
              </el-table-column>
            </el-table>
          </el-form-item>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('ruleForm')">提交</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetLadingBillList,
  SaveLadingBill,
  LadingRelatedPurchaseList,
  GetPurchaseInfo,
  ShareLogisticsFee2Purchase,
  LadingBillDetail,
  DeleteLadingBill, // 删除
} from "@/api/stockcontrol";
import {
  GetBaseDataByCodetype,
  GetLogisticsCompanyList,
  GetCurrencyFinanceRate,
  GetStockinOrderByPurchaseNo, // 根据采购单号获取入库单号
} from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Log from "@/components/Log";
export default {
  name: "purchaseOrderFreightManagement",
  components: { Pagination, Contextmenu, Log },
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
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        lading_fee_type:2
      }, //搜索条件
      list: [],
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      formdata: {
        related_list: [],
        share_type: 1,
      },
      fee_typeList:[], // 费用项
      rules: {
        // lading_bill_no: [
        //   { required: true, message: "请填写提单号", trigger: "change" }
        // ],
        logistics_company_cust_id: [
          { required: true, message: "请填写供应商", trigger: "change" }
        ],
        rate_total_trans_fee: [
          { required: true, message: "请填写金额（RMB）", trigger: "change" }
        ],
        currency_code: [
          { required: true, message: "请选择币种", trigger: "change" }
        ]
      },
      detail_list: [], // 关联采购单list
      currencyList: [], // 币种
      logistics_company: [], // 承认商
      addPurchaseNo: "", // 新增采购单的单号
      request_order_type:0, // 选择单号类型
      requestOrderList:[
        {
          label:'ERP采购单号',
          value:0
        },
        {
          label:'旺店通采购单号',
          value:1
        }, 
      ]
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      GetLadingBillList(this.listQuery).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: "currency" }).then(res => {
        if (res.data.res_status_code == 0) {
          this.currencyList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      GetLogisticsCompanyList().then(res => {
        if (res.data.res_status_code == 0) {
          this.logistics_company = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    renderHeader (h,{column}) { // h即为cerateElement的简写，具体可看vue官方文档
      return h(
      'span',[
      h('span', column.label),
      h('el-tooltip',{
        props:{
        effect:'dark',
        content:'真正分摊是以入库单为准',
        placement:'top',
        },
      },
      [h('i', {
        class:'el-icon-question',
        style:'color:#409eff;margin-left:5px;cursor:pointer;margin-top:5px;'
      })],
        {content: '真正分摊是以入库单为准'})
      ]);
      },
    sortChange(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery.direction = "asc";
      } else {
        this.listQuery.direction = "";
      }
      this.listQuery.order_by = prop;
      this.getList();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 删除
    handleDelete(){
        this.$confirm('确定删除该条记录?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          DeleteLadingBill({
            id: this.activeTableRow.id
          }).then(res => {
            if(res.data.res_status_code == 0){
              this.$message({
                type: 'success',
                message: '删除成功!'
              });
              this.getList();
            }else{
              this.$message({
                type: 'error',
                message:res.data.res_message
              });  
            }
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          });          
        });
    },
    // 新增
    handleAdd() {
      this.dialogFormVisible = true;
      this.type = "create";
      this.$nextTick(() => {
        this.formdata = Object.assign({}, {
          related_list: [],
          share_type: 1,
          fee_detail_flag:0,
        });
        this.$refs['ruleForm'].resetFields();
        this.addPurchaseNo = '';
        this.request_order_type = 0; // 默认单号类型为erp
      })
    },
    // 编辑
    handleEdit() {
      LadingBillDetail({ id: this.activeTableRow.id }).then(res => {
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content;
          this.dialogFormVisible = true;
          this.type = "edit";
          this.addPurchaseNo = '';
          this.formdata.share_type = 1;
          this.request_order_type = 0; // 默认单号类型为erp
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 提交
    submitApply() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({}, this.formdata);
          formdata.lading_fee_type = 2;
          SaveLadingBill(formdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogFormVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    getPurchaselist(id) {
      LadingRelatedPurchaseList({ lading_id: id }).then(res => {
        if (res.data.res_status_code == 0) {
          this.detail_list = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
     // 根据入库单请求出入库单号
    handleChangeOrderType(val,row){
      GetOrderCountByRequestType({
        request_order_type:3,
        request_order_no:val
      }).then(res => {
        if(res.data.res_status_code == 0){
          let count = res.data.res_content;
           this.$set(
             row,
             'instock_count',
             count
           ) 
        }else{
          this.$message({
               type:'error',
               message:res.data.res_message
          })
        }
      })  
    },
    // 添加采购单
    addPurchase() {
      let purchase_no = this.addPurchaseNo;
      let related_purchase_no_list = [];
      this.formdata.related_list.forEach(element => {
        related_purchase_no_list.push(element.purchase_no);
      });
      related_purchase_no_list.push(purchase_no);
      //!新增采购单
      this.handleCommonGetPurchase(purchase_no,related_purchase_no_list);
    },
    // 增加采购单和删除采购单公用接口
   async handleCommonGetPurchase(purchase_no,related_purchase_no_list){
      let params = {};
      if(purchase_no){
        params = {
          purchase_no: purchase_no,
          related_purchase_no: related_purchase_no_list.join(";"),
          request_order_type:this.request_order_type
        }
      }else{
        params = {
          related_purchase_no: related_purchase_no_list.join(";")
        }
      }
    await GetPurchaseInfo(params).then(res => {
        if (res.data.res_status_code == 0) {
          // 如果币种是null，该采购
          if(purchase_no){
             if((res.data.res_content.purchase_no == null || res.data.res_content.purchase_no == '') 
              && (res.data.res_content.wdt_purchase_no == null || res.data.res_content.wdt_purchase_no == ''))
              {
                return this.$message({
                  type:'error',
                  message:'该采购单不存在，请确认！'
                })
              } 
          }
           // 判断是否重复单号
          let flag = this.formdata.related_list.every(item => {
            return res.data.res_content.purchase_no !== item.purchase_no;
          })
          if(!flag){
            return this.$message({
              type:'error',
              message:'该采购单已添加，不能重复添加'
            })
          }
         if(purchase_no){
            let obj = {};
            if(res.data.res_content.wdt_purchase_no != null && res.data.res_content.wdt_purchase_no != ''){
              // 这里新增
              GetStockinOrderByPurchaseNo({
                wdt_purchase_no:res.data.res_content.wdt_purchase_no
              }).then(response =>{
                if(response.data.res_status_code == 0){ 
                  obj.stockin_list = response.data.res_content; // 入库单号
                  obj.purchase_no = res.data.res_content.purchase_no;// erp单号
                  obj.wdt_purchase_no = res.data.res_content.wdt_purchase_no; // 旺店通单号
                  obj.nc_push_status = res.data.res_content.nc_push_status; // 是否推送nc
                  obj.instock_count = ''; // 入库单调拨单数量
                  obj.share_count = 0;
                  // 新增采购单
                  this.formdata.related_list.push(obj);
                }else{
                  this.$message({
                    type:'error',
                    message:response.data.res_message
                  })
                }
              }) 
            }
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    // 计算分摊
    calculateAmount() {
      if(this.formdata.related_list.length <= 0){
         return
      }
       let flag = this.formdata.related_list.every(element => {
          return Number(element.share_count) > 0;
        });
        if(!flag){
           return this.$message({
             type:'error',
             message:'采购单分摊数量不能是0'
           })
        }
      ShareLogisticsFee2Purchase(this.formdata).then(res => {
        if (res.data.res_status_code == 0) {
          let data = res.data.res_content;
          this.formdata.related_list = data.related_list;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 删除采购单async
   async deletePurchase(index, item) {
      //todo 重算采购单
      let related_purchase_no_list = [];
      this.formdata.related_list.splice(index, 1);
      this.formdata.related_list.forEach(element => {
        related_purchase_no_list.push(element.purchase_no);
      });
      // 只按照数量进行分摊
      await this.handleCommonGetPurchase(null,related_purchase_no_list);
      // 计算分摊
      this.calculateAmount();
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime(row, column) {
      if (column.property == "start_date") return row.start_date;
      if (column.property == "arrival_date") return row.arrival_date;
      if (column.property == "payed_date") return row.payed_date;
      if (column.property == "invoice_date") return row.invoice_date;
      if (column.property == "create_time") return parseTime(row.create_time);
    },
    amountFormat
  }
};
//{"search":[{"type":"input","placeholder":"承运商","model":"logistics_company","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","placeholder":"仓库","model":"warehouse_no","data":"warehouseList","func":"GetWarehouseList","label":"warehouse_name","value":"warehouse_no"},{"type":"input","placeholder":"提单号","model":"lading_bill_no"},{"type":"input","placeholder":"采购单号","model":"purchase_no"},{"type":"datepicker","placeholder":"出发日期","model":"start_date_from"},{"model":"arrival_date_from","placeholder":"到达日期","type":"datepicker"},{"type":"input","placeholder":"提单支付状态","model":"is_payed"},{"type":"input","placeholder":"运费占比超出（10%）","model":"transport_rate"},{"type":"input","placeholder":"出发地","model":"start_place"},{"model":"arrival_place","placeholder":"目的地","type":"input"},{"type":"datepicker","placeholder":"Invoice日期起","model":"invoice_date_from"},{"placeholder":"Invoice日期止","model":"invoice_date_to","type":"datepicker"},{"placeholder":"Invoice No","type":"input","model":"invoice_no"}],"button":{"add":true,"delete":false,"edit":true},"table":[{"label":"承运商","prop":"logistics_company","type":"text","content":"logistics_company","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"提单号","prop":"lading_bill_no","type":"text","content":"lading_bill_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"重量","prop":"weight","type":"text","content":"weight","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"运费","prop":"logistics_fee","type":"text","content":"logistics_fee","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"出发日期","prop":"start_date","type":"time","content":"start_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"预计到达日期","prop":"arrival_date","type":"time","content":"arrival_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"出发地","prop":"start_place","type":"text","content":"start_place","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"目的地","prop":"arrival_place","type":"text","content":"arrival_place","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"关联采购单","prop":"related_purchase_no","type":"text","content":"related_purchase_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"运输方式","prop":"transport_type","type":"tag","content":"transport_type","is_edit":false,"enum":[{"status_code":"air","status":"空运","type":"primary"},{"type":"primary","status_code":"ship","status":"海运"},{"status_code":"land","type":"primary","status":"快递"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"采购单总额","prop":"total_purchase_amount","type":"text","content":"total_purchase_amount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"采购单总额(RMB)","prop":"total_purchase_amount_rmb","type":"text","content":"total_purchase_amount_rmb","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"运费占比","prop":"transport_rate","type":"text","content":"transport_rate","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"付款状态","prop":"is_payed","type":"tag","content":"is_payed","is_edit":false,"enum":[{"status_code":"N","status":"未支付","type":"primary"},{"status_code":"Y","type":"success","status":"已支付"},{"status_code":"P","type":"primary","status":"部分付款"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"付款日期","prop":"payed_date","type":"time","content":"payed_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"备注","prop":"remark","type":"text","content":"remark","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"币种","prop":"currency_code","type":"text","content":"currency_code","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"汇率","prop":"currency_rate","type":"text","content":"currency_rate","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"折算RMB","prop":"cost_amount","type":"text","content":"cost_amount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"发票日期","prop":"invoice_date","type":"time","content":"invoice_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"发票号","prop":"invoice_no","type":"text","content":"invoice_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"创建人","prop":"create_user_name","type":"text","content":"create_user_name ","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"更新人","prop":"update_user_name","type":"text","content":"update_user_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}}],"edit_list":[],"name":"purchaseOrderFreightManagement","file":"stockcontrol","pagesize":"50","port":"GetLadingBillList","saveport":"SaveLadingBill","deleteport":"","iscontextmenu":true,"isCustomize":false}
</script>

