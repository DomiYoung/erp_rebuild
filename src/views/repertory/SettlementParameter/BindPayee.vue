<template>
  <div>
    <!-- 收款方绑定 todo王琪 -->
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.warehouse_no' filterable clearable placeholder='请选择发货仓库' style="width: 200px;" class="filter-item">
        <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.logistics_name' filterable clearable placeholder='请选择结算承运商'
        style="width: 200px;" class="filter-item">
        <el-option v-for="item in logisticList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddPay">新增</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" :height="height" border fit stripe highlight-current-row
      style="width: 100%;" @row-contextmenu="openMenu" @row-click="openMenu" header-cell-class-name="headerstyle">
      <el-table-column label="结算承运商" prop="logistics_name" align="left" sortable width="250">
        <template slot-scope="scope">
          <span>{{ scope.row.logistics_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发货仓库" prop="warehouse_name" align="left" sortable width="250">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="收款方" prop="provider_name" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.provider_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" prop="update_user_name" align="left" sortable width="250">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" prop="update_time_yyyymmdd" align="left" sortable width="250">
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
          <Log title='操作日志' showType="text" type="logistics_payee_config_tbl" :id="activeTableRow.id"/>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type=='create'?'新增承运商收款方':'修改承运商收款方'" :visible.sync="dialogPayVisible" :close-on-click-modal="false" :append-to-body="true" width="500px">
      <el-form ref="send" :model="formdata" :rules="formRules" label-position="right" label-width="100px"
        class="difactor">
        <el-form-item label="结算承运商" prop="logistics_name">
          <el-select v-trim v-model='formdata.logistics_name' filterable multiple :disabled="type=='edit'" placeholder='请选择结算承运商'
            style="width: 360px;" class="filter-item">
            <el-option v-for="item in logisticList" :key="item.value" :label="item.name" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="始发仓库" prop="warehouse_no">
          <el-select v-trim v-model='formdata.warehouse_no' filterable clearable :disabled="type=='edit'" placeholder='请选择始发仓库'
            style="width: 360px;">
            <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item> 
        <el-form-item label="收款方名称" prop="provider_id">
          <SupplierTemplate :logisticsIdProp.sync="formdata.provider_id"></SupplierTemplate>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogPayVisible = false">取消</el-button>
        <el-button type="primary" :loading="saveLoading" @click="saveSubmit()">保存</el-button>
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
import SupplierTemplate from "@/views/stockcontrol/components/SupplierTemplate";
import Log from "@/components/Log";
export default {
  name:"bindPayee",
  components: { Pagination, Contextmenu, Log, SupplierTemplate },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data(){
    return{
      total:0,
      tableKey:0,
      listQuery:{
        page_no:1,
        page_size:50
      },
      listLoading:false,
      list:[],
      warehouseList:[],
      logisticList:[],
      activeTableRow:{},
      dialogPayVisible:false,
      saveLoading:false,
      formdata:{
        warehouse_no:"",
        logistics_name:"",
        provider_id:"",
      },
      type:'create',
      formRules: {
        warehouse_no: [
          { required: true, message: "请选择始发仓库", trigger: "change" },
        ],
        logistics_name: [
          { required: true, message: "请选择结算承运商", trigger: "change" },
        ],
        provider_id: [
          { required: true, message: "请选择收款方", trigger: "change" },
        ],
      },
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
      Api.GetLogisticsPayeeConfigList(this.listQuery).then((res) => {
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
      this.listQuery.page_no = 1;
      this.getList();
    },
    //新增
    handleAddPay(){
      this.type = 'create'
      this.dialogPayVisible = true
      this.$nextTick(()=>{
        this.$refs["send"].clearValidate(); 
      })
      for(let key in this.formdata){
        this.formdata[key] = undefined
      }
    },
    //编辑
    handleEdit(row){
      this.type = 'edit'
      this.formdata.logistics_name=[]
      this.formdata.warehouse_no = row.warehouse_no
      this.formdata.logistics_name[0] = row.logistics_name
      this.formdata.provider_id = row.provider_id
      this.formdata.id = row.id
      this.dialogPayVisible = true
    },
    saveSubmit(){
      this.$refs["send"].validate((valid) => {
        if (valid) {
          let formdata = Object.assign({},this.formdata)
          formdata.logistics_name = this.formdata.logistics_name.join(",")
          this.saveLoading = true
          Api.SaveLogisticsPayeeConfig(formdata).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功！",
              });
              this.getList();
              this.dialogPayVisible = false;
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message,
              });
            }
            this.saveLoading = false
          }); 
        }
      })    
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
  }
}
</script>