<template>
  <div class="client-code">
    <split-pane split="horizontal" :style="{height:height}" :default-percent='50'>
      <template slot="paneL">
          <div>
             <div class="filter-container">
                <el-input placeholder='店铺号' v-trim v-model='listQueryShop.us_code' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilterShop" />
                <el-input placeholder='店铺名' v-trim v-model='listQueryShop.us_value' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilterShop" />
                <el-checkbox label="未维护财务编码" v-trim v-model="listQueryShop.financial_code_status" :true-label="0" :false-label="1" @change="handleFilterShop" @keyup.enter.native="handleFilterShop"></el-checkbox>
                <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilterShop">搜索</el-button>    
             </div>             
             <el-table v-loading="listLoadingShop" ref="tableShop" :data="listShop" border fit stripe highlight-current-row @row-contextmenu="openMenu" @sort-change="sortChangeShop" @row-click="handleRowClick" style="width: 100%;" :height="height-height*0.55" header-cell-class-name="headerstyle">
                <el-table-column label='店铺号' sortable="custom" prop='shop_no' align="center" width="100">
                  <template slot-scope="scope">
                    <span>{{ scope.row.shop_no}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='店铺名' sortable="custom" prop='shop_name' align="center" width="100">
                  <template slot-scope="scope">
                    <span>{{ scope.row.shop_name}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='店铺平台账户号' sortable="custom" prop='shop_account_no' :show-overflow-tooltip="true" align="center" width="150">
                  <template slot-scope="scope">
                    <span>{{ scope.row.shop_account_no}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='实时结算账户号' sortable="custom" prop='agency_account_no' align="center" width="130">
                  <template slot-scope="scope">
                    <span>{{ scope.row.agency_account_no}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='店铺logo' align="center" width="100">
                  <template slot-scope="scope">
                    <img width="50" :src="scope.row.potrait_url" :alt="scope.row.potrait_url">
                  </template>
                </el-table-column>
                <el-table-column label='结算类型' sortable="custom" prop='clearingType' :show-overflow-tooltip="true" align="center" width="100">
                  <template slot-scope="scope">
                    <span>{{ scope.row.shop_clearing_name }}</span>
                  </template>
                </el-table-column>
                <el-table-column label='平台类型' sortable="custom" prop='platform_type' align="center" width="100">
                  <template slot-scope="scope">
                    <span>{{ scope.row.platform_name }}</span>
                  </template>
                </el-table-column>
                <el-table-column label='店铺类型' sortable="custom" prop='shop_type' align="center" width="100">
                  <template slot-scope="scope">
                    <span>{{ scope.row.shop_type_name }}</span>
                  </template>
                </el-table-column>
                <el-table-column label='菜鸟仓物流' sortable="custom" prop='cainiao_logistic_sync' align="center" width="100">
                  <template slot-scope="scope">
                    <el-tag type='primary' v-if="scope.row.cainiao_logistic_sync=='1'">是</el-tag>
                    <el-tag type='danger' v-if="scope.row.cainiao_logistic_sync=='0'">不是</el-tag>
                  </template>
                </el-table-column>
                <el-table-column label='海关申报电商品台代码名' sortable="custom" prop='ebp_code' align="center" :show-overflow-tooltip="true" width="180">
                  <template slot-scope="scope">
                    <span>{{ scope.row.ebp_code}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='海关申报电商平台名称' sortable="custom" prop='ebp_name' align="center" :show-overflow-tooltip="true" width="180">
                  <template slot-scope="scope">
                    <span>{{ scope.row.ebp_name}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='海关申报电商企业代码' sortable="custom" prop='ebc_code' align="center" :show-overflow-tooltip="true" width="180">
                  <template slot-scope="scope">
                    <span>{{ scope.row.ebc_code}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='海关申报电商企业名称' sortable="custom" prop='ebc_name' align="center" :show-overflow-tooltip="true" width="180">
                  <template slot-scope="scope">
                    <span>{{ scope.row.ebc_name}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='是否有效' sortable="custom" prop='action_flag' align="center" width="100">
                  <template slot-scope="scope">
                    <el-tag type='success ' v-if="scope.row.action_flag=='1'">有效</el-tag>
                    <el-tag type='danger' v-if="scope.row.action_flag=='0'">无效</el-tag>
                  </template>
                </el-table-column>
                <el-table-column label='平台推送支付单标志' sortable="custom" prop='plateform_push_pay_flag' align="center" width="150">
                  <template slot-scope="scope">
                    <el-tag type='success ' v-if="scope.row.plateform_push_pay_flag=='0'">我方主体推送</el-tag>
                    <el-tag type='warning ' v-if="scope.row.plateform_push_pay_flag=='1'">平台主体推送</el-tag>
                  </template>
                </el-table-column>
                <el-table-column label='平台推送订单标志' sortable="custom" prop='plateform_push_order_flag' align="center" width="150">
                  <template slot-scope="scope">
                    <el-tag type='success ' v-if="scope.row.plateform_push_order_flag=='0'">我方主体推送</el-tag>
                    <el-tag type='warning ' v-if="scope.row.plateform_push_order_flag=='1'">平台主体推送</el-tag>
                  </template>
                </el-table-column>
                <el-table-column label='保宏仓库特殊作业店铺代码' sortable="custom" prop='bh_warehouse_shop_no' align="center" :show-overflow-tooltip="true" width="180">
                  <template slot-scope="scope">
                    <span>{{ scope.row.bh_warehouse_shop_no}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='未维护财务编码' sortable="custom" prop='financial_code_status' align="center" :show-overflow-tooltip="true" width="180">
                  <template slot-scope="scope">
                    <el-tag type='primary' v-if="scope.row.financial_code_status==0">是</el-tag>
                    <el-tag type='danger' v-if="scope.row.financial_code_status==1">否</el-tag>
                  </template>
                </el-table-column>
              </el-table>
              <pagination v-show="totalShop>0" :total="totalShop" :page.sync="listQueryShop.page_no" :limit.sync="listQueryShop.page_size" @pagination="getListShop" />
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
          <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" height="50%" header-cell-class-name="headerstyle">
            <el-table-column label="操作" width="200" align="center">
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="primary"
                  @click="handleEditBtn(scope.row)">编辑</el-button>
                <Log showType="button" type="u8_mapping_tbl" :id="scope.row.id" />
              </template>
            </el-table-column>
            <el-table-column label='店铺编码' sortable="custom" width="90" prop='us_code' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.us_code}}</span>
              </template>
            </el-table-column>
            <el-table-column label='店铺名称' sortable="custom" width="100" prop='us_value' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.us_value}}</span>
              </template>
            </el-table-column>
            <el-table-column label='财务系统编码' sortable="custom" width="160" prop='u8_code' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.u8_code}}</span>
              </template>
            </el-table-column>
            <el-table-column label='财务系统编码名称' sortable="custom" width="160" prop='u8_value' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.u8_value}}</span>
              </template>
            </el-table-column>
            <el-table-column label='财务系统部门编码' sortable="custom" width="160" prop='u8_department_code' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.u8_department_code}}</span>
              </template>
            </el-table-column>
            <el-table-column label='财务系统部门名称' sortable="custom" width="160" prop='u8_department_name' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.u8_department_name}}</span>
              </template>
            </el-table-column>
            <el-table-column label='客户网名' sortable="custom" width="160" prop='buyer_nick' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.buyer_nick}}</span>
              </template>
            </el-table-column>
            <el-table-column label='币种' sortable="custom" prop='currency_code' width="100"  align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.currency_code}}</span>
              </template>
            </el-table-column>
            <el-table-column label='公司名称' sortable="custom" prop='company_name' width="140" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.company_name}}</span>
              </template>
            </el-table-column>
            <el-table-column label='创建时间' sortable="custom" prop='create_time' width="140" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.create_time}}</span>
              </template>
            </el-table-column>
            <el-table-column label='创建人' sortable="custom" prop='create_user_name' width="100" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.create_user_name}}</span>
              </template>
            </el-table-column>
            <el-table-column label='更新时间' sortable="custom" prop='update_time' align="center" width="140" :formatter="parseTime">
            </el-table-column>
            <el-table-column label='更新人' sortable="custom" prop='update_user_name' width="100" align="center">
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
                  <el-form-item label="选择店铺" prop="us_code">
                    <el-select v-trim v-model='ruleForm.us_code' style="width:200px;" clearable filterable placeholder='请选择店铺'>
                        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                        </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="客户网名" prop="buyer_nick">
                    <el-input
                      placeholder="请输入客户网名"
                      style="width:200px;"
                      v-trim v-model="ruleForm.buyer_nick">
                    </el-input>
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
                <!-- 新加字段 -->
                <el-col :span="12">
                  <el-form-item label="财务系统部门编码" prop="u8_department_code">
                    <el-input
                      placeholder="请输入财务系统部门编码"
                      style="width:200px;"
                      v-trim v-model="ruleForm.u8_department_code">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="财务系统部门名称" prop="u8_department_name">
                    <el-input
                      placeholder="请输入财务系统部门名称"
                      style="width:200px;"
                      v-trim v-model="ruleForm.u8_department_name">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="币种" prop="currency_code">
                    <el-select v-trim v-model='ruleForm.currency_code' style="width:200px;" clearable filterable placeholder='币种'>
                        <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value">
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
import { 
  GetFsystemCodeMappingList,
  AddFsysMapping, 
  UpdateFsysMapping, 
  GetShopListProcess
 } from "@/api/system";
import {
  GetBaseDataByCodetype,
  GetShopList
} from '@/api/common'
import waves from "@/directive/waves"; // Waves directive
import splitPane from "vue-splitpane";
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination";
import Contextmenu from "@/components/Contextmenu";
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
      currencyList:[], // 币种
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      dialogVisible: false,
      isEdit: false,
      titleName: "新增",
      activeTableRow: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        u8_value:'',
        us_code:'',
        mapping_type: 0
      }, //搜索条件
      list: [], 
      companyList:[], // 公司列表
      shopList:[], // 店铺列表
      ruleForm: {
        mapping_type: 0,
        buyer_nick:"",
        us_code: "",
        u8_code: "",
        u8_value: "",
        u8_department_code:"", // 财务系统部门编码
        u8_department_name:"", // 财务系统部门名称
        currency_code:"", // 币种
        company_name:"", //  公司名称
      },
      rules: {
        us_code: [{ required: true, message: "请选择店铺", trigger: "change" }],
        u8_code: [{ required: true, message: "请输入财务系统编码", trigger: "blur" }],
        u8_value: [{ required: true, message: "请输入财务系统编码名称", trigger: "blur" }],
        u8_department_code:[{ required: true, message: "请输入财务系统部门编码", trigger: "blur" }],
        u8_department_name:[{ required: true, message: "请输入财务系统部门名称", trigger: "blur" }],
        currency_code:[{ required: true, message: "请输入币种", trigger: "change" }],
        company_name:[{ required: true, message: "请选择公司", trigger: "change" }],
      },
      // 店铺管理相关数据
      listQueryShop:{
        page_size: 50,
        page_no: 1,
        us_value: "",
        order_by: "",
        direction: "",
        us_code:"",
        financial_code_status:0,
        mapping_type: 0
      },
      listShop:[],
      totalShop: 0,
      listLoadingShop: false, //加载loading


    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
    this.getListShop();
  },
  mounted() {
    this.$refs.tableShop.bodyWrapper.addEventListener("scroll", () => {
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
       GetBaseDataByCodetype({ codetype: "currency" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currencyList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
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
      GetShopList().then(res => {
        if(res.data.res_status_code == 0){
          this.shopList = res.data.res_content;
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
        this.$set(this.ruleForm,'us_code',row.shop_no);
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
                this.getListShop();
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
          return false;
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
        this.ruleForm.buyer_nick = row.buyer_nick;
        this.ruleForm.us_code = row.us_code;
        this.ruleForm.u8_code = row.u8_code;
        this.ruleForm.u8_value = row.u8_value;
        this.ruleForm.u8_department_code = row.u8_department_code;
        this.ruleForm.u8_department_name = row.u8_department_name;
        this.ruleForm.currency_code = row.currency_code;
        this.ruleForm.company_name = row.company_name;
      })
    },
    // 行点击
    handleRowClick(row,column, event){
      this.$set(this.listQuery,'us_code',row.shop_no);
      this.getList();
    },
    /** 店铺管理列表 **/ 
    sortChangeShop(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQueryShop.direction = "desc";
      } else if (order == "ascending") {
        this.listQueryShop.direction = "asc";
      } else {
        this.listQueryShop.direction = "";
      }
      this.listQueryShop.order_by = prop;
      this.getListShop();
    },
    handleFilterShop(){
      this.getListShop();
    },  
    getListShop(){
      this.listLoadingShop = true;
      GetShopListProcess(this.listQueryShop).then(response => {
        this.listLoadingShop = false;
        if (response.data.res_status_code == 0) {
          this.listShop = response.data.res_content.data_list;
          this.totalShop = response.data.res_content.total_count;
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
    }

  }
};
</script>
<style scoped>
.client-code {
  padding-right: 20px;
  position: absolute;
  height: 100%;
  width: 100%;
  overflow: auto;
}
/* .components-container {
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
} */
</style>

