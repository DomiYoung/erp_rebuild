<template>
  <div>
    <!-- 折扣费率 -->
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.warehouse_no' filterable clearable placeholder='请选择始发仓库' style="width: 200px;"
        class="filter-item">
        <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.logistics_name' filterable clearable placeholder='请选择结算承运商'
        style="width: 200px;" class="filter-item">
        <el-option v-for="item in logisticList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleDiscount">新增</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" :height="height" border fit stripe
      highlight-current-row style="width: 100%;" @row-contextmenu="openMenu" @row-click="openMenu"
      header-cell-class-name="headerstyle">
      <el-table-column label="结算承运商" prop="logistics_name" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.logistics_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发货仓库" prop="warehouse_name" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="折扣规则" prop="discount_rule" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.discount_rule }}</span>
        </template>
      </el-table-column>
      <el-table-column label="生效时间" prop="active_date" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.active_date }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" prop="update_name" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.update_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" prop="update_time_yyyymmdd" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.update_time_yyyymmdd }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log title='操作日志' showType="text" type="logistics_discount_rate_tbl" :id="activeTableRow.id"/>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 折扣费率 -->
    <el-dialog :title="titleName" :visible.sync="dialogDiscountVisible" :close-on-click-modal="false" :append-to-body="true" width="800px">
      <el-form ref="send" :model="formdata" :rules="formRules" label-position="right" label-width="100px">
        <el-form-item label="结算承运商" prop="logistics_name">
          <el-select v-trim v-model='formdata.logistics_name' filterable :disabled="type == 'edit'" placeholder='请选择结算承运商'
            style="width: 220px;">
            <el-option v-for="item in logisticList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="始发仓库" prop="warehouse_no">
          <el-select v-trim v-model='formdata.warehouse_no' filterable clearable :disabled="type == 'edit'" placeholder='请选择始发仓库' style="width: 220px" class="filter-item">
            <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="有效期" prop="time">
          <el-date-picker value-format="yyyy-MM-dd" v-trim v-model="formdata.time" style="width: 220px;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——"
            start-placeholder="生效时间起" end-placeholder="生效时间止">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="折扣方式" prop="discount_type">
          <el-radio-group v-trim v-model="formdata.discount_type">
            <el-radio v-for="item in discounTypeList" :key="item.value" :label="item.value">{{item.name}}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="折扣规则" prop="waybill_quantity">
          <div class="rule">
            <span>运单量</span>
            <el-input placeholder="请输入运单量" type="number" v-trim v-model="formdata.waybill_quantity" style="width: 220px;">
              <el-select v-trim v-model="formdata.operators" slot="prepend" placeholder="请选择" style="width: 100px;">
                <el-option v-for="item in operatorList" :key="item.value" :label="item.name" :value="item.value"></el-option>
              </el-select>
            </el-input>
            <span>件</span>
          </div>
          <div class="rule">
            <span>以基础费率 </span><el-input v-trim v-model="formdata.base_rate" type="number" :controls="false" class="inputNum"></el-input><span> %结算</span>
          </div>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogDiscountVisible = false">取消</el-button>
        <el-button type="primary" :loading="saveLoading" @click="saveDiscount()">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getWarehouseList, getLogisticList } from "@/api/repertory/utils";
import Api from "@/api/repertory/settlementParameter";
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Log from "@/components/Log";
export default {
  name: "discountRate",
  components: { Pagination, Contextmenu, Log },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    var validateBill = (rule, value, callback)=>{
      if (this.formdata.operators == undefined || this.formdata.waybill_quantity == undefined|| this.formdata.base_rate == undefined) {
        return callback(new Error("请完善折扣规则"));
      } else {
        callback();
      }
    }
    return {
      listLoading:false,
      tableKey: 0,
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
      },
      list:[],
      activeTableRow:{},
      warehouseList:[],
      logisticList:[],
      dialogDiscountVisible:false,
      type:"create",
      titleName:"",
      formdata:{
        operators:'>=',
        time:[],
        warehouse_no:"",
        logistics_name:"",
        discount_type:0,
        base_rate:"",
      },
      formRules: {
        warehouse_no: [{ required: true, message: "请选择始发仓库", trigger: "change" },],
        logistics_name: [{ required: true, message: "请选择结算承运商", trigger: "change" },],
        time: [{ required: true, message: "请选择有效期", trigger: "change" }],
        discount_type:[{ required: true, message: "请选择折扣方式", trigger: "change" },],
        waybill_quantity:[{ validator: validateBill, trigger: 'blur',required:true }]
      },
      discounTypeList:[
        {value:0,name:"日均单量"},
        {value:1,name:"月均单量"}
      ],
      operatorList:[
        {value:'>=',name:'>='},
        {value:'<=',name:"<="},
        {value:'>',name:">"},
        {value:'<',name:"<"},
      ],
      saveLoading:false,
    }
  },
  created() {
    this.getInfo();
    this.getList();
  },
  methods:{
    getInfo() {
      getWarehouseList().then((data) => {
        this.warehouseList = data;
      });
      getLogisticList().then((data) => {
        this.logisticList = data;
      });
    }, 
    getList() {
      this.listLoading = true;
      Api.GetLogisticsDiscountRateList(this.listQuery).then((res) => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    handleFilter(){
      this.listQuery.page_no = 1
      this.getList();
    }, 
    //新增
    handleDiscount(){
      this.type = 'create'
      this.titleName = "新增折扣费率"
      this.dialogDiscountVisible = true;
      this.$nextTick(()=>{
        this.$refs["send"].clearValidate(); 
      })
      //折扣方式默认日均 清空其它选项
      for(let key in this.formdata){
        if(key=='discount_type'){
          this.formdata[key] = 0
        }else{
          this.formdata[key] = undefined
        }
      }
    },
    getdetail(row){
      Api.GetLogisticsDiscountRateDetailList({ id: row.id }).then((res) => {
        this.weightLoading = false
        if (res.data.res_status_code == 0) {
          let formdata = res.data.res_content;
          formdata.time = []
          this.$set(formdata.time,0,formdata.active_date_from)
          this.$set(formdata.time,1,formdata.active_date_to)
          formdata.warehouse_name = row.warehouse_name
          this.formdata = Object.assign({},formdata)
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    //编辑
    handleEdit(row){
      this.type = 'edit'
      this.titleName = "编辑折扣费率"
      this.getdetail(row);
      this.dialogDiscountVisible = true;
    },
    //保存
    saveDiscount(){
      this.$refs["send"].validate((valid) => {
        if (valid) {
          let flag = true
          let formdata = Object.assign({},this.formdata)
          if (formdata.time && formdata.time.length > 0) {
            formdata.active_date_from = formdata.time[0];
            formdata.active_date_to = formdata.time[1];
          } else {
            formdata.active_date_from = "";
            formdata.active_date_to = "";
          }
          delete formdata.time;
          if (flag) {
            this.saveLoading = true
            Api.SaveLogisticsDiscountRate(formdata).then((res) => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "保存成功！",
                });
                this.getList();
                this.dialogDiscountVisible = false;
              } else {
                this.$message({
                  type: "error",
                  message: res.data.res_message,
                });
              }
              this.saveLoading = false
            }); 
          } else{
            this.$message({
              type: "error",
              message: "请完善所有必填项"
            });
          } 
        }
      })    
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
  }
   
};
</script>
<style lang="scss" scoped>
/deep/.rule{
  display: inline-block;
  margin-right: 20px;
  .el-input-group{
    vertical-align: middle;
    .el-input-group__prepend, .el-input-group__prepend{
      background-color: #fff;
      color: #606266;
      padding: 0 10px;
    }
  } 
  input::-webkit-outer-spin-button,input::-webkit-inner-spin-button {
    -webkit-appearance: none;
  }
  input[type="number"]{
    -moz-appearance: textfield;
  }
  .el-form-item__content .el-input-group{
    vertical-align: middle;
  }
  .inputNum{
    width:150px;
    .el-input__inner{
      text-align: left;
    }
  }
}


</style>