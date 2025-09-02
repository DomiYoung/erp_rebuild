<template>
    <div class="app-container">
        <div class="filter-container">
            <el-input placeholder='编号' v-trim v-model='listQuery.provider_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
            <el-input placeholder='名称' v-trim v-model='listQuery.provider_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
            <el-input placeholder='座机' v-trim v-model='listQuery.telno' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu"  @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
             <el-table-column label='供应商编号' sortable="custom" width="180" prop='provider_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.provider_no }}</span>
                </template>
             </el-table-column>
             <el-table-column label='供应商名称' sortable="custom" width="200" prop='provider_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.provider_name }}</span>
                </template>
             </el-table-column>
             <el-table-column label='联系人' sortable="custom" width="100" prop='contact' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.contact }}</span>
                </template>
             </el-table-column>
             <el-table-column label='座机' sortable="custom" width="100" prop='telno' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.telno }}</span>
                </template>
             </el-table-column>
             <el-table-column label='移动电话' sortable="custom" width="100" prop='mobile' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.mobile }}</span>
                </template>
             </el-table-column>
             <el-table-column label='省份' sortable="custom" width="100" prop='province_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.province_name }}</span>
                </template>
             </el-table-column>
             <el-table-column label='城市' sortable="custom" width="100" prop='city_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.city_name }}</span>
                </template>
             </el-table-column>
             <el-table-column label='区县' sortable="custom" width="100" prop='district_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.district_name }}</span>
                </template>
             </el-table-column>
             <el-table-column label='地址' sortable="custom" width="200" prop='address' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.address }}</span>
                </template>
             </el-table-column>
             <el-table-column label='旺旺' sortable="custom" width="100" prop='wangwang' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.wangwang }}</span>
                </template>
             </el-table-column>
             <el-table-column label='备注' sortable="custom" width="160" prop='remark' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.remark }}</span>
                </template>
             </el-table-column>
             <el-table-column label='停用' sortable="custom" width="80" prop='is_disabled' align="center">
                <template slot-scope="scope">
                    <span v-if="scope.row.is_disabled == 1">是</span>
                    <span v-if="scope.row.is_disabled == 0">否</span>
                </template>
             </el-table-column>
             <el-table-column label='最后修改时间' sortable="custom" width="180" prop='modified' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.modified) }}</span>
                </template>
             </el-table-column>
             <el-table-column label='创建时间' sortable="custom" width="180" prop='created' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.created) }}</span>
                </template>
             </el-table-column>
             <el-table-column label='银行账号' sortable="custom" width="180" prop='account_bank_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.account_bank_no }}</span>
                </template>
             </el-table-column>
             <el-table-column label='收款银行' sortable="custom" width="180" prop='account_bank' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.account_bank }}</span>
                </template>
             </el-table-column>
             <el-table-column label='收款人' sortable="custom" width="180" prop='collect_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.collect_name }}</span>
                </template>
             </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> 
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
                    <span>修改</span>
                </el-dropdown-item>   
                <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
                    <span>删除</span>
                </el-dropdown-item> 
            </div>
        </Contextmenu>
        <el-dialog :title="titleName" :visible.sync="dialogFormVisible" :append-to-body="true" width="70%">
            <el-form ref="send" :model="formdata" :rules="rules" label-position="right" label-width="110px">
                <el-row>
                    <el-col :span="6">
                         <el-form-item label="编号" prop="provider_no">
                            <el-input type="text" clearable filterable placeholder="编号" v-trim v-model="formdata.provider_no">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="名称" prop="provider_name">
                            <el-input type="text" clearable filterable placeholder="名称" v-trim v-model="formdata.provider_name">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="联系人" prop="contact">
                            <el-input type="text" clearable filterable placeholder="联系人" v-trim v-model="formdata.contact">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="座机" prop="telno">
                            <el-input type="text" clearable filterable placeholder="座机" v-trim v-model="formdata.telno">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="6">
                         <el-form-item label="采购周期" prop="purchase_cycle_days">
                            <el-input type="text" clearable filterable placeholder="采购周期" v-trim v-model="formdata.purchase_cycle_days">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="到货周期" prop="arrive_cycle_days">
                            <el-input type="text" clearable filterable placeholder="到货周期" v-trim v-model="formdata.arrive_cycle_days">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="最小采购量" prop="min_purchase_num">
                            <el-input type="text" clearable filterable placeholder="最小采购量" v-trim v-model="formdata.min_purchase_num">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="最后采购日期" prop="last_purchase_time">
                            <el-date-picker type="date" clearable filterable placeholder="最后采购日期" v-trim v-model="formdata.last_purchase_time" value-format="yyyy-MM-dd" class="filter-item" style="width: 100%;">
                            </el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="6">
                         <el-form-item label="结算周期" prop="charge_cycle_days">
                            <el-input type="text" clearable filterable placeholder="结算周期" v-trim v-model="formdata.charge_cycle_days">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="移动电话" prop="mobile">
                            <el-input type="text" clearable filterable placeholder="移动电话" v-trim v-model="formdata.mobile">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="传真" prop="fax">
                            <el-input type="text" clearable filterable placeholder="传真" v-trim v-model="formdata.fax">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="邮编" prop="zip">
                            <el-input type="text" clearable filterable placeholder="邮编" v-trim v-model="formdata.zip">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="6">
                         <el-form-item label="邮件" prop="email">
                            <el-input type="text" clearable filterable placeholder="邮件" v-trim v-model="formdata.email">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="QQ" prop="qq">
                            <el-input type="text" clearable filterable placeholder="QQ" v-trim v-model="formdata.qq">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="旺旺" prop="wangwang">
                            <el-input type="text" clearable filterable placeholder="旺旺" v-trim v-model="formdata.wangwang">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="网址" prop="website">
                            <el-input type="text" clearable filterable placeholder="网址" v-trim v-model="formdata.website">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="6">
                         <el-form-item label="银行账号" prop="account_bank_no">
                            <el-input type="text" clearable filterable placeholder="银行账号" v-trim v-model="formdata.account_bank_no">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="收款银行" prop="account_bank">
                            <el-input type="text" clearable filterable placeholder="收款银行" v-trim v-model="formdata.account_bank">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="收款人" prop="collect_name">
                            <el-input type="text" clearable filterable placeholder="收款人" v-trim v-model="formdata.collect_name">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="6">
                         <el-form-item label="省份" prop="province">
                            <el-select v-trim v-model="formdata.province" filterable placeholder="省份" @change="getCity" style="width:100%;">
                                <el-option v-for="item in province" :key="item.province_id" :label="item.name" :value="item.province_id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="城市" prop="city">
                            <el-select v-trim v-model="formdata.city" filterable placeholder="城市" @change="getDistrict" style="width:100%;">
                                <el-option v-for="item in city" :key="item.city_id" :label="item.name" :value="item.city_id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                         <el-form-item label="区县" prop="district">
                            <el-select v-trim v-model="formdata.district"  filterable placeholder="区县" style="width:100%;">
                                <el-option v-for="item in district" :key="item.district_id" :label="item.name" :value="item.district_id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="18">
                        <el-form-item label="地址" prop="address">
                            <el-input type="text" clearable filterable placeholder="地址" v-trim v-model="formdata.address" style="width:100%;">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="18">
                        <el-form-item label="备注" prop="remark">
                            <el-input type="text" clearable filterable placeholder="备注" v-trim v-model="formdata.remark" style="width:100%;">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6" style="text-align:center;">
                         <el-checkbox label='停用' v-trim v-model='formdata.is_disabled' :true-label='1' :false-label='0'></el-checkbox>
                    </el-col>
                </el-row>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="handleSure">保存</el-button>
            </div>
        </el-dialog> 
    </div>
</template>

<script>
import { GetProvider, AddProvider, RemoveProvider } from "@/api/erp";
import {
  ProvinceList,
  CityList,
  DistrictList,
} from "@/api/erpCommon";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
    name: "erpSupplierList",
    components: { Pagination, Contextmenu },
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data(){
        return {
            activeTableRow:{}, 
            tableKey: 0,
            total: 0,
            listLoading: false, //加载loading
            list:[],
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: ""
            }, //搜索条件
            dialogFormVisible:false,
            titleName:'', // 新增编辑显示
            titleNo:null, // 区分新增编辑
            province: [], // 省
            city: [{city_id:0,name:'无'}], // 市
            district: [{district_id:0,name:'无'}], // 区
            formdata:{
                provider_id:null, // id
                provider_no:'', // 编号
                provider_name:'', // 名称
                contact:'', // 联系人
                telno:'', // 座机
                purchase_cycle_days:'', // 采购周期
                arrive_cycle_days:'', // 到货周期
                min_purchase_num:'', // 最小采购量
                last_purchase_time:'', // 最后采购日期
                charge_cycle_days:'', // 结算周期
                mobile:'', // 移动电话
                fax:'', // 传真
                zip:'', // 邮编
                email:'', // 邮件
                qq:'', // QQ
                wangwang:'', // 旺旺
                website:'', // 网址
                account_bank_no:'', // 银行账号
                account_bank:'', // 收款银行
                collect_name:'', // 收款人
                province:'', // 省份id
                city:'', // 城市id
                district:'', // 地区id
                address:'', // 地址
                remark:'', // 备注
                is_disabled:'', 
            },
            rules:{
                provider_no: [{ required: true, message: '请输入编号', trigger: 'blur' }],
                provider_name:[{ required: true, message: '请输入名称', trigger: 'blur' }],
                purchase_cycle_days:[{ required: true, message: '请输入采购周期', trigger: 'blur' }],
                arrive_cycle_days:[{ required: true, message: '请输入到货周期', trigger: 'blur' }],
                min_purchase_num:[{ required: true, message: '请输入最小采购量', trigger: 'blur' }],
                charge_cycle_days:[{ required: true, message: '请输入结算周期', trigger: 'blur' }],
            }
        }
    },
    created() {
        // 获取信息
        this.getInfo();
        this.getList();
    },
    mounted() {
        this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
            this.$refs.menu.closeMenu();
        });
    },
    methods:{
      parseTime,
      amountFormat,
      getInfo(){
          ProvinceList().then(response => {
            if (response.data.res_status_code == 0) {
                this.province = response.data.res_content;
                this.province.push({province_id:0,name:'无'})
            } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
            }
        });
      },
      getList(){
            this.listLoading = true;
            GetProvider(this.listQuery).then(response => {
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
            })
      },
      // 搜索
      handleFilter(){
          this.getList();
      },
      // 导出
      handleDownload(){
        GetProvider({
            ...this.listQuery,
            export_excel:1
        }).then(res => {
            if(res.data.res_status_code == 0){
                window.open(res.data.res_content);
            }else{
                this.$message({
                    type:'error',
                    message:res.data.res_message
                })
            }
        })
      },
      // 新增
      handleAdd(){
          this.titleName = '新增';
          this.titleNo = 0;
          this.dialogFormVisible = true;
          this.$nextTick(() => {
             this.$refs['send'].resetFields();
             this.city = [];
             this.district = [];
             this.formdata = {
                provider_id:null, // id
                provider_no:'', // 编号
                provider_name:'', // 名称
                contact:'', // 联系人
                telno:'', // 座机
                purchase_cycle_days:'', // 采购周期
                arrive_cycle_days:'', // 到货周期
                min_purchase_num:'', // 最小采购量
                last_purchase_time:'', // 最后采购日期
                charge_cycle_days:'', // 结算周期
                mobile:'', // 移动电话
                fax:'', // 传真
                zip:'', // 邮编
                email:'', // 邮件
                qq:'', // QQ
                wangwang:'', // 旺旺
                website:'', // 网址
                account_bank_no:'', // 银行账号
                account_bank:'', // 收款银行
                collect_name:'', // 收款人
                province:'', // 省份id
                city:'', // 城市id
                district:'', // 地区id
                address:'', // 地址
                remark:'', // 备注
                is_disabled:'', 
            };
          })
      },
      // 编辑
      handleEdit(row){
          this.formdata = Object.assign({},row);
          if (row.province) {
                this.getDistrictEdit(row.district);
                this.getCityEdit(row.city);
          }
          this.titleName = '编辑';
          this.titleNo = 1;
          this.dialogFormVisible = true;        
      },
      // 删除
      handleDelete(row){
        this.$confirm('确定删除吗?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        }).then(() => {
         RemoveProvider(row).then(res => {
              if(res.data.res_status_code == 0){
                  this.$message({
                      type:'success',
                      message:'删除成功！'
                  })
                  this.getList();
              }else{
                  this.$message({
                      type:'error',
                      message:res.data.res_message
                  })
              }
         })
        }).catch(() => {
        this.$message({
            type: 'info',
            message: '已取消删除'
        });          
        });
         
      },
      // 保存确认按钮
      handleSure(){
         this.$refs['send'].validate((valid) => {
            if (valid) { 
                AddProvider(this.formdata).then(res => {
                    if(res.data.res_status_code == 0){
                        this.$message({
                            type:'success',
                            message:'保存成功！'
                        })
                        this.dialogFormVisible = false;
                        this.getList();
                    }else{
                        this.$message({
                            type:'error',
                            message:res.data.res_message
                        })
                    }
                })
            }else{

            } 
         })
      },
      // 排序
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
      getCityEdit(city){
          CityList({ province_id: this.formdata.province }).then(response => {
            if (response.data.res_status_code == 0) {
                this.city = response.data.res_content;
                this.$set(this.formdata, "city", city);
            } else {
            this.$message({
                type: "error",
                message: response.data.res_message
            });
            }
        });
      },
      getDistrictEdit(district){
         DistrictList({ city_id: this.formdata.city }).then(response => {
            if (response.data.res_status_code == 0) {
                this.district = response.data.res_content;
                this.$set(this.formdata, "district", district);
            } else {
            this.$message({
                type: "error",
                message: response.data.res_message
            });
            }
        });
      },
      getCity() {
        this.city = [];
        this.district = [];
        this.$set(this.formdata, "district", "");
        this.$set(this.formdata, "city", "");
        CityList({ province_id: this.formdata.province }).then(response => {
            if (response.data.res_status_code == 0) {
                this.city = response.data.res_content;
                this.city.push({city_id:0,name:'无'});
            } else {
            this.$message({
                type: "error",
                message: response.data.res_message
            });
            }
        });
    },
    getDistrict() {
        this.district = [];
        this.$set(this.formdata, "district", "");
        DistrictList({ city_id: this.formdata.city }).then(response => {
            if (response.data.res_status_code == 0) {
                this.district = response.data.res_content;
                this.district.push({district_id:0,name:'无'})
            } else {
            this.$message({
                type: "error",
                message: response.data.res_message
            });
            }
        });
      },
      // 右击菜单
      openMenu(row, column, event) {
            this.$refs.menu.openMenu(row, column, event);
            this.activeTableRow = row;
        }  
    }
}
</script>

<style scoped>

</style>