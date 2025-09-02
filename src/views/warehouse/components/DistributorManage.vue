<template>
  <div>
    <div class="filter-container">
      <el-input placeholder='请输入客户网名' v-trim v-model='listQuery.distributor_nick' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.shop_type' clearable filterable placeholder='请选择店铺类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shop_type_list" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='请选择分销平台' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shop_no_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-plus"
        @click="addAccount"
      >新增分销商</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleImport">
        <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
      </el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
   <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='客户网名' align="left" width="250">
        <template slot-scope="scope">
          <span>{{ scope.row.distributor_nick}}</span>
        </template>
      </el-table-column>
      <el-table-column label='店铺类型' sortable="custom" prop='shop_type' align="center" width="150">
        <template slot-scope="scope">
          <el-tag type='success' v-if="scope.row.shop_type=='01'">淘宝</el-tag>
          <el-tag type='primary' v-if="scope.row.shop_type=='02'">天猫</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='币种' align="left" width="120">
        <template slot-scope="scope">
          <span>{{ scope.row.currency}}</span>
        </template>
      </el-table-column>
      <el-table-column label='供销平台详情' width="180">
        <template slot-scope="scope">
          <el-popover placement="right" width="800" trigger="click" @show="handleGetCurrencyDetailList(scope.row)">
            <h3>供销平台详情</h3>
            <el-header>
              <span class="nick-name">客户网名：{{nickname}}</span>
            </el-header>
            <el-table v-loading="listLoading1" :key="tableKey1" ref="table1" :data="currencyDetailList" border fit stripe highlight-current-row style="width: 100%;"  height="400" header-cell-class-name="headerstyle">
              <el-table-column fixed label='供销平台' align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.shop_name}}</span>
                </template>
              </el-table-column>
              <el-table-column label='合作状态' width="200" align="center">
                <template slot-scope="scope">
                  <el-tag v-if="scope.row.active_flag === 0" type="success">合作中</el-tag>
                  <el-tag type="danger" v-else>终止</el-tag>
                </template>
              </el-table-column>
              <el-table-column label='业务员' width="300" align="left">
                <template slot-scope="scope">
                  <div>{{ scope.row.user_name }}</div>
                </template>
              </el-table-column>
            </el-table>
            <!-- <pagination v-show="total1>0" :total="total1" :page.sync="currencyDetailListQuery.page_no" :limit.sync="currencyDetailListQuery.page_size" @pagination="getCurrencyDetailList" /> -->
            <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
                <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />查看</span>
            </el-popover>
        </template>
      </el-table-column>
      <el-table-column label='店铺链接' align="left">
        <template slot-scope="scope">
          <a :href="scope.row.shop_url" target="_blank">{{scope.row.shop_url}}</a>
        </template>
      </el-table-column>
      <el-table-column label='更新人' align="left" width="180">
        <template slot-scope="scope">
          <div>{{ scope.row.update_user_name }}</div>
          <div>{{ parseTime(scope.row.update_time, '{y}-{m}-{d}') }}</div>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog :title="titleType == 'edit' ? '编辑分销商信息' : '新增分销商信息'" :visible.sync="dialogVisible" width="1000px" :append-to-body="true">
      <el-form class="ruleForm" :model="ruleForm" ref="ruleForm" :rules="rules" label-position="right" v-loading="dialogLoading">
        <el-row>
          <el-col :span="8">
            <el-form-item label="客户网名" prop="distributor_nick" label-width="80px">
              <el-input
                placeholder="请输入客户网名"
                v-trim v-model="ruleForm.distributor_nick">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="店铺类型" prop="shop_type" label-width="80px">
              <el-select v-trim v-model='ruleForm.shop_type' clearable filterable placeholder='请选择店铺类型' style="width:100%">
                <el-option v-for="item in shop_type_list" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="店铺链接" prop="shop_url" label-width="80px">
              <el-input
                placeholder="请输入店铺链接"
                v-trim v-model="ruleForm.shop_url">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider></el-divider>
        <el-row style="margin-bottom: 20px;">
          <span>分销平台信息</span>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="addCurrency">添加分销平台</el-button>
        </el-row>
        <el-table :key="tableKey" :data="ruleForm.shops" border fit stripe highlight-current-row  style="width: 100%;" height="400" header-cell-class-name="headerstyle">
          <el-table-column label='分销平台' align="center">
            <template slot-scope="scope">
              <el-select v-trim v-model='scope.row.shop_no' filterable placeholder='请选择分销平台' class="filter-item" @change="handleChangeShop(scope.$index, scope.row.shop_no)">
                <el-option v-for="item in shop_no_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label='业务员' align="center">
            <template slot-scope="scope">
              <el-select v-trim v-model='scope.row.operator_id' filterable placeholder='请选择业务员' class="filter-item">
                <el-option v-for="item in operator_list" :key="item.user_id" :label="item.salesman" :value="item.user_id">
                </el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label='合作状态' align="center">
            <template slot-scope="scope">
              <el-select v-trim v-model='scope.row.active_flag' filterable placeholder='请选择合作状态' class="filter-item">
                <el-option v-for="item in active_flag_list" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label='操作' align="center">
            <template slot-scope="scope">
              <el-button type="danger" @click="handleDeleteCol(scope.row)" :disabled="scope.row.disabled">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">提交</el-button>
      </span>
    </el-dialog>
    <!-- 导入 -->
    <el-dialog title="上传" :visible.sync="dialogUploadVisible" :append-to-body="true">
      <el-form ref="send" :model="formdata" :rules="formRules" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="分销平台" prop="shop_no">
          <el-select v-trim v-model='formdata.shop_no' filterable placeholder='请选择分销平台' class="filter-item">
            <el-option v-for="item in shop_no_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="上传文件">
          <UploadFile :files="formdata.filepath" v-if="dialogUploadVisible" id="logo" :acceptedFiles="'.xlsx,'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetDistributorList, DistributorList, GetAllShopList, GetAllOperatorList, SaveDistributor, ImportDistributor, GetDistributorShopList, GetDistributorDetail } from "@/api/warehouse";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
  name: "distributorManage",
  components: { Pagination, Contextmenu, UploadFile },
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
      tableKey1: 1,
      total: 0,
      total1: 0,
      listLoading: true, //加载loading
      listLoading1: true,
      dialogLoading: true, // 新增/编辑分销商loading
      titleType: 'create',
      dialogVisible: false,
      exampleFile: process.env.BASE_Download_API + "Templates/yinhe_template.xlsx",
      dialogUploadVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      currencyDetailListQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      },
      list: [], 
      currencyDetailList: [], // 详情list
      activeTableRow: {},
      shop_type_list: [
        { label: '淘宝', value: "01" },
        { label: '天猫', value: "02" }
      ],
      shop_no_list: [], // 分销商平台list
      operator_list: [], // 业务员list
      active_flag_list: [{ label: "正常", value: 0 }, { label: "终止", value: 1 }], // 合作状态list
      ruleForm: {
        distributor_nick: "",
        shop_type: "",
        shops: [{ shop_no: '', operator_id: 973, active_flag: 0, disabled: false }]
      },
      rules: {
        distributor_nick: [{ required: true, message: "请输入客户网名", trigger: "blur" }],
        shop_type: [{ required: true, message: "请选择店铺类型", trigger: "change" }],
      },
      formRules: {
        shop_no: [{ required: true, message: "请选择分销平台", trigger: "change" }]
      },
      formdata: {
        filepath: "",
        shop_no: ""
      },
      nickname: "12312321"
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
    parseTime,
    // 获取列表
    getList() {
      this.listLoading = true;
      GetDistributorList(this.listQuery).then(response => {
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
    getCurrencyDetailList(id) {
      GetDistributorShopList(this.currencyDetailListQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.listLoading1 = false;
          this.currencyDetailList = response.data.res_content;
          // this.total1 = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    getInfo() {
      GetAllShopList().then(response => {
        if (response.data.res_status_code == 0) {
          this.shop_no_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetAllOperatorList().then(response => {
        if (response.data.res_status_code == 0) {
          this.operator_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    addAccount() {
      this.dialogVisible = true;
      this.dialogLoading = true;
      this.titleType = "create";
      this.$nextTick(() => {
         this.dialogLoading = false;
         this.$refs['ruleForm'].resetFields();
         this.ruleForm = {
          distributor_nick: "",
          shop_type: "",
          shops: [{ shop_no: '', operator_id: 973, active_flag: 0, disabled: false }]
        }
      })
    },
    addCurrency() {
      this.ruleForm.shops.push({ shop_no: '', operator_id: 973, active_flag: 0, disabled: false });
    },
    // 分销平台下拉change(已经选过不让选择)
    handleChangeShop(index, shop_no) {
      let arr = [];
      arr = this.ruleForm.shops.slice(0, index);
      arr.concat(this.ruleForm.shops.slice(index, this.ruleForm.shops.length))
      arr.forEach(item=> {
        if(item.shop_no === shop_no) {
          this.$message({
              type: "error",
              message: '该供销平台已存在，不可重复添加'
            });
        }
      })
    },
    handleEdit(row) {
      this.dialogVisible = true;
      this.dialogLoading = true;
      this.titleType = "edit";
      this.$nextTick(() => {
        this.ruleForm.id = row.id;
        GetDistributorDetail({ distributor_id: this.ruleForm.id }).then(response => {
          if (response.data.res_status_code == 0) {
            this.dialogLoading = false;
            let data = response.data.res_content;
            this.$set(this.ruleForm, 'distributor_nick', data.distributor_nick);
            this.$set(this.ruleForm, 'shop_type', data.shop_type);
            this.$set(this.ruleForm, 'shop_url', data.shop_url);
            // 编辑内容无法删除
            data.platform_list.forEach(item => {
              item.disabled = true;
            });
            this.ruleForm.shops = data.platform_list;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      })
    },
    handleSubmit() {
      this.$refs["ruleForm"].validate(valid => {
        if(valid) {
          let flag = true;
          this.ruleForm.shops.some(item => {
            if(item.shop_no === '') {
              flag = false;
              return this.$message({
                type: "error",
                message: '请选择分销平台'
              });
            }
            if(item.operator_id === '') {
              flag = false;
              return this.$message({
                type: "error",
                message: '请选择业务员'
              });
            }
            flag = true;
          })
          if(flag) {
            SaveDistributor(this.ruleForm).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
                this.dialogVisible = false;
                this.getList();
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
              }
            });
          }
        }else {
          return false;
        }
      })
    },
    handleDeleteCol(item) {
      let index = this.ruleForm.shops.indexOf(item)
      if (index !== -1) {
          this.ruleForm.shops.splice(index, 1)
      }
    },
    handleDownload() {
      GetDistributorList({ ...this.listQuery, export_excel: 1 }).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content), 500);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleImport() {
      this.dialogUploadVisible = true;
      this.formdata.filepath = "";
    },
    changeFile(i) {
      this.formdata.filepath = i;
    },
    submitFile() {
      this.$refs["send"].validate(valid => {
        if(valid) {
          ImportDistributor(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "导入成功"
              });
              this.getList();
              this.dialogUploadVisible = false;
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        }else {
          return false
        }
      })
    },
    handleGetCurrencyDetailList(row) {
      this.listLoading1 = true;
      this.nickname = row.distributor_nick;
      this.currencyDetailListQuery.distributor_id = row.id;
      this.getCurrencyDetailList();
    }
  }
};
</script>

<style lang="scss" scoped>
a {
  text-decoration: underline;
  color: #4D939F;
}
</style>
