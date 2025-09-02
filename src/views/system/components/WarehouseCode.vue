<template>
  <div class="warehouse-code">
    <split-pane split="horizontal" :style="{height:height}" :default-percent='50'>
      <template slot="paneL">
        <div>
          <div class="filter-container">
              <el-input placeholder='仓库编码' v-trim v-model='listQueryHouse.warehouse_no' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilterHouse" />
              <el-input placeholder='仓库名' v-trim v-model='listQueryHouse.warehouse_name' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilterHouse" /> 
              <el-checkbox label="未维护财务编码" v-trim v-model="listQueryHouse.financial_code_status" :true-label="0" :false-label="1" @change="handleFilterHouse" @keyup.enter.native="handleFilterHouse"></el-checkbox>
              <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilterHouse">搜索</el-button> 
          </div>
          <el-table v-loading="listLoadingHouse" ref="tableHouse" :data="listHouse"  border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="handleRowClick" @sort-change="sortChangeHouse" style="width: 100%;" :height="height-height*0.55"  header-cell-class-name="headerstyle"> 
                <el-table-column label='仓库编码' width="120" sortable="custom" prop='warehouse_no' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.warehouse_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='仓库名称' width="120" sortable="custom" prop='warehouse_name' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.warehouse_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='仓库类型' width="90" sortable="custom" prop='bond_flag' align="center">
                    <template slot-scope="scope">
                        <el-tag type='primary' v-if="scope.row.bond_flag=='0'">非保税</el-tag>
                        <el-tag type='primary' v-if="scope.row.bond_flag=='1'">保税</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='是否考核' width="90" sortable="custom" prop='assess_flag' align="center">
                    <template slot-scope="scope">
                        <el-tag type='primary' v-if="scope.row.assess_flag=='0'">不考核</el-tag>
                        <el-tag type='success ' v-if="scope.row.assess_flag=='1'">考核</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='在用标记' width="90" sortable="custom" prop='in_use_flag' align="center">
                    <template slot-scope="scope">
                        <el-tag type='info' v-if="scope.row.in_use_flag=='0'">停用</el-tag>
                        <el-tag type='primary' v-if="scope.row.in_use_flag=='1'">在用</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='小程序统计库存' width="120" sortable="custom" prop='mini_flag' align="center">
                    <template slot-scope="scope">
                        <el-tag type='info' v-if="scope.row.mini_flag=='0'">未启用</el-tag>
                        <el-tag type='primary' v-if="scope.row.mini_flag=='1'">启用</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='运营公司' width="120" sortable="custom" prop='warehouse_keeper' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.warehouse_keeper}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='是否独立仓' width="110" sortable="custom" prop='is_independent' align="center">
                    <template slot-scope="scope">
                        <el-tag type='primary' v-if="scope.row.is_independent=='0'">非独立仓</el-tag>
                        <el-tag type='primary' v-if="scope.row.is_independent=='1'">芳星独立仓</el-tag>
                        <el-tag type='primary' v-if="scope.row.is_independent=='2'">自采独立仓</el-tag>
                        <el-tag type='primary' v-if="scope.row.is_independent=='3'">供应商寄售仓</el-tag>
                        <el-tag type='primary' v-if="scope.row.is_independent=='4'">独立仓(不结算)</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='是否打标' width="90" sortable="custom" prop='is_print_label' align="center">
                    <template slot-scope="scope">
                        <el-tag type='primary' v-if="scope.row.is_print_label=='0'">不打标</el-tag>
                        <el-tag type='primary' v-if="scope.row.is_print_label=='1'">打标</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='是否虚拟仓' width="100" sortable="custom" prop='is_virtual' align="center">
                    <template slot-scope="scope">
                        <el-tag type='primary' v-if="scope.row.is_virtual=='0'">否</el-tag>
                        <el-tag type='primary' v-if="scope.row.is_virtual=='1'">是</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='类型' sortable="custom" prop='warehouse_type' align="center">
                    <template slot-scope="scope">
                        <span>{{ fatterType(scope.row.warehouse_type)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='调拨优先级' width="100" sortable="custom" prop='allocate_level' align="center">
                    <template slot-scope="scope">
                        <span>{{scope.row.allocate_level}}</span>
                    </template>
                </el-table-column>

                <el-table-column label='仓库名' sortable="custom" prop='name' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='仓库地址' width="150" sortable="custom" prop='province' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.province}}{{ scope.row.city}}{{ scope.row.district}}{{ scope.row.address}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='联系人' width="80" sortable="custom" prop='contact' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.contact}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='联系方式' width="100" sortable="custom" prop='mobile' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.mobile}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='备注' sortable="custom" prop='remark' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.remark}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='未维护财务编码' sortable="custom" prop='financial_code_status' align="center" :show-overflow-tooltip="true" width="180">
                  <template slot-scope="scope">
                    <el-tag type='primary' v-if="scope.row.financial_code_status==0">是</el-tag>
                    <el-tag type='danger' v-if="scope.row.financial_code_status==1">否</el-tag>
                  </template>
                </el-table-column>
            </el-table>
            <pagination v-if="totalHouse>0" :total="totalHouse" :page.sync="listQueryHouse.page_no" :limit.sync="listQueryHouse.page_size" @pagination="getListHouse" />
            <Contextmenu ref="menu" :offsetY="80">
              <div slot="menuList">
                <el-dropdown-item
                  size="mini"
                  icon="el-icon-plus"
                  @click.native="handleAddCode(activeTableRow)"
                >
                  <span>新增</span>
                </el-dropdown-item>
              </div>
            </Contextmenu>
        </div>
      </template>
      <template slot="paneR">
        <div style="background:white;height:100%;margin-top:10px;">
          <div class="filter-container">
             <el-input placeholder='财务系统编码名称' v-trim v-model='listQuery.u8_value' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          </div>
          <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange"  style="width: 100%;" height="50%"  header-cell-class-name="headerstyle" >
            <el-table-column label="操作" width="200" align="center">
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="primary"
                  @click="handleEditBtn(scope.row)">编辑</el-button>
                <Log showType="button" type="u8_mapping_tbl" :id="scope.row.id" />
              </template>
            </el-table-column>
            <el-table-column label='仓库编码' sortable="custom" prop='us_code' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.us_code}}</span>
              </template>
            </el-table-column>
            <el-table-column label='仓库名称' sortable="custom" prop='us_value' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.us_value}}</span>
              </template>
            </el-table-column>
            <el-table-column label='财务系统编码' sortable="custom" prop='u8_code' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.u8_code}}</span>
              </template>
            </el-table-column>
            <el-table-column label='财务系统编码名称' sortable="custom" prop='u8_value' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.u8_value}}</span>
              </template>
            </el-table-column>
            <el-table-column label='公司名称' sortable="custom" prop='company_name' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.company_name}}</span>
              </template>
            </el-table-column>
            <el-table-column label='创建时间' sortable="custom" prop='create_time' align="center" :formatter="parseTime">
            </el-table-column>
            <el-table-column label='创建人' sortable="custom" prop='create_user_name' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.create_user_name}}</span>
              </template>
            </el-table-column>
            <el-table-column label='更新时间' sortable="custom" prop='update_time' align="center" :formatter="parseTime">
            </el-table-column>
            <el-table-column label='更新人' sortable="custom" prop='update_user_name' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.update_user_name}}</span>
              </template>
            </el-table-column>
          </el-table>
          <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
          <el-dialog :title="titleName" :visible.sync="dialogVisible" width="900px" :append-to-body="true">
            <el-form class="ruleForm" :model="ruleForm" ref="ruleForm" :rules="rules" label-position="right" label-width="150px">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="选择仓库" prop="us_code">
                    <el-select v-trim v-model='ruleForm.us_code' style="width:200px;" clearable filterable placeholder='请选择店铺'>
                        <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                        </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="公司名称" prop="company_name">
                    <el-select v-trim v-model='ruleForm.company_name' style="width:200px;" clearable filterable placeholder='请选择公司'>
                          <el-option v-for="item in companyList" :key="item.value" :label="item.name" :value="item.value">
                          </el-option>
                      </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="财务系统编码" prop="u8_code">
                    <el-input
                      placeholder="请输入财务系统编码"
                      style="width:200px;"
                      v-trim v-model="ruleForm.u8_code">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="财务系统编码名称" prop="u8_value">
                    <el-input
                      placeholder="请输入财务系统编码名称"
                      style="width:200px;"
                      v-trim v-model="ruleForm.u8_value">
                    </el-input>
                  </el-form-item>
                </el-col>
                
              </el-row>
            </el-form>
            <span slot="footer" class="dialog-footer">
              <el-button @click="dialogVisible = false">取 消</el-button>
              <el-button type="primary" @click="handleSubmit">提 交</el-button>
            </span>
          </el-dialog>
          </div>
      </template>
    </split-pane>
   </div>
</template>
<script>
import { GetFsystemCodeMappingList, AddFsysMapping, UpdateFsysMapping, GetWarehouseFullListProcess } from "@/api/system";
import { GetWarehouseList,GetBaseDataByCodetype } from '@/api/common'
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination";
import Contextmenu from "@/components/Contextmenu";
import splitPane from "vue-splitpane";
import Log from "@/components/Log";
export default {
  name: "ClientCode",
  components: { Pagination, Contextmenu, Log, splitPane },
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
      dialogVisible: false,
      isEdit: false,
      titleName: "新增",
      activeTableRow: {},
      type: [
        { label: "普通仓库", value: "1" },
        { label: "自动流传外部", value: "2" },
        { label: "京东仓储", value: "3" },
        { label: "科捷", value: "4" },
        { label: "百世物流", value: "5" },
        { label: "SKU360", value: "6" },
        { label: "通天晓", value: "7" },
        { label: "中联网仓", value: "8" },
        { label: "顺丰仓储", value: "9" },
        { label: "网仓2号", value: "10" },
        { label: "奇门仓储", value: "11" },
        { label: "旺店通仓储", value: "12" },
        { label: "心怡仓储", value: "13" },
        { label: "力威仓储", value: "14" },
        { label: "其它", value: "127" }
      ],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        u8_value:"",
        us_code:"",
        mapping_type: 1
      }, //搜索条件
      list: [], 
      warehouseList:[], // 仓库
      companyList:[], // 公司
      ruleForm: {
        mapping_type: 1,
        us_code: "",
        u8_code: "",
        u8_value: "",
        company_name:""
      },
      rules: {
        us_code: [{ required: true, message: "请选择仓库", trigger: "change" }],
        u8_code: [{ required: true, message: "请输入财务系统编码", trigger: "blur" }],
        u8_value: [{ required: true, message: "请输入财务系统编码名称", trigger: "blur" }],
        company_name:[{ required: true, message: "请选择公司", trigger: "change" }],
      },
      // 仓库管理列表
      listQueryHouse:{
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        warehouse_no:"",// 仓库编码
        warehouse_name:"", // 仓库名称
        financial_code_status:0,
        mapping_type: 1
      },
      listHouse:[],
      totalHouse: 0,
      listLoadingHouse: false, //加载loading


    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
    this.getListHouse();
  },
  mounted() {
    this.$refs.tableHouse.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
 },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      GetFsystemCodeMappingList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) { 
          this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: "us_company" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.companyList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetWarehouseList().then(res => {
        if(res.data.res_status_code == 0){
           this.warehouseList = res.data.res_content;
        }else{
          this.$message({
            type:'error',
            message:res.data.res_message
          })
        }
      })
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
    parseTime(row, column) {
      if (column.property == 'update_time') return parseTime(row.update_time);
      if (column.property == 'create_time') return parseTime(row.create_time);
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    handleAddCode(row) { // 新增
      this.dialogVisible = true;
      this.isEdit = false;
      this.ruleForm.id = "";
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
        this.$set(this.ruleForm,'us_code',row.warehouse_no);
      })
    },
    handleSubmit() { // 确定
      this.$refs["ruleForm"].validate(valid => {
        if(valid) {
          if(!this.isEdit) {
            AddFsysMapping(this.ruleForm).then(res => { // 新增
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
                this.dialogVisible = false;
                this.getList();
                this.getListHouse();
              } else {
                this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            })
          }else {
            UpdateFsysMapping(this.ruleForm).then(res => { // 编辑
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
                this.dialogVisible = false;
                this.getList();
              } else {
                this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            })
          }
        }else {
          return false
        }
      })
      
    },
    handleEditBtn(row) { // 编辑
      this.isEdit = true;
      this.dialogVisible = true;
      this.titleName = "编辑"
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
        this.ruleForm.id = row.id;
        this.ruleForm.us_code = row.us_code;
        this.ruleForm.u8_code = row.u8_code;
        this.ruleForm.u8_value = row.u8_value;
        this.ruleForm.company_name = row.company_name;
      })
    },
    // 行点击
    handleRowClick(row,column,event){
      this.$set(this.listQuery,'us_code',row.warehouse_no);
      this.getList();
    },
    // 仓库
    handleFilterHouse(){
      this.getListHouse();
    },
    getListHouse(){
      this.listLoadingHouse = true;
      GetWarehouseFullListProcess(this.listQueryHouse).then(response => {
        this.listLoadingHouse = false;
        if (response.data.res_status_code == 0) {
          this.listHouse = response.data.res_content.data_list;
          this.totalHouse = response.data.res_content.total_count;
          if (this.$refs.table) { 
          this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    sortChangeHouse(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQueryHouse.direction = "desc";
      } else if (order == "ascending") {
        this.listQueryHouse.direction = "asc";
      } else {
        this.listQueryHouse.direction = "";
      }
      this.listQueryHouse.order_by = prop;
      this.getListHouse();
    },    
    fatterType(i) {
      var val = "";
      this.type.forEach(element => {
        if (element.value == i) {
          val = element.label;
        }
      });
      return val;
    },    
  }
};
</script>
<style scoped>
  .warehouse-code {
  padding-right: 20px;
  position: absolute;
  height: 100%;
  width: 100%;
  overflow: auto;
}
.components-container {
  position: relative;
  height: 100vh;
}

.left-container {
  background-color: #f38181;
  height: 100%;
}

.right-container {
  background-color: #fce38a;
  height: 200px;
}

.top-container {
  background-color: #fce38a;
  width: 100%;
  height: 100%;
}

.bottom-container {
  width: 100%;
  background-color: #95e1d3;
  height: 100%;
}
</style>

