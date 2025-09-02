<template>
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker type="date" placeholder="开始日期" v-trim v-model="listQuery.start_time" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <span style="line-height: 28px;vertical-align: top;">-</span>
      <el-date-picker type="date" placeholder="结束日期" v-trim v-model="listQuery.end_time" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='请选择店铺' style="width: 200px;"
        class="filter-item" @change="handleFilter">
        <el-option v-for="item in shop_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
        </el-option>
      </el-select>
      <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;"
        class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='活动名称' v-trim v-model='listQuery.active_name' clearable filterable style="width: 200px;"
        class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新建</el-button>
    </div>
    <el-table ref="table" :key="tableKey" v-loading="listLoading" border fit stripe highlight-current-row :data="list"
      @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" :height="height"
      header-cell-class-name="headerstyle">
      <el-table-column type="expand">
        <template slot-scope="scope">
          <el-table :data="scope.row.detail_list" :key="2" border fit highlight-current-row
            style="width:97%;margin-left:50px;overflow:hidden">
            <el-table-column label="商品编码" align="left" prop="goods_no">
              <span>{{ scope.row.goods_no}}</span>
            </el-table-column>
            <el-table-column label="商品名称" align="left" prop="goods_name">
              <span>{{ scope.row.goods_name}}</span>
            </el-table-column>
            <el-table-column label="商品数量" align="right" prop="goods_num">
              <span>{{ scope.row.goods_num}}</span>
            </el-table-column>
          </el-table>
        </template>
      </el-table-column>
      <el-table-column label='店铺号' prop='shop_no' align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.shop_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='店铺名称' prop='shop_name' align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='活动名' prop='active_name' align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.active_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label='活动描述' prop='active_desc' align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.active_desc}}</span>
        </template>
      </el-table-column>
      <el-table-column label='优惠金额' prop='discount_amount' align="right" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.discount_amount}}</span>
        </template>
      </el-table-column>
      <el-table-column label='优先级' prop='priority' align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.priority}}</span>
        </template>
      </el-table-column>
      <el-table-column label='生效开始时间' prop='active_from_time' align="left" sortable>
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.active_from_time,'{y}-{m}-{d}')}}</span>
        </template>
      </el-table-column>
      <el-table-column label='生效结束时间' prop='active_to_time' align="left" sortable>
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.active_to_time,'{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size"
      @pagination="getList" />
    <!-- 新增或编辑 -->
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogVisibleDetail" :close-on-click-modal="false"
      :append-to-body="true" width="70%">
      <el-form :model="formdata" ref="send" :rules="rules" label-width="130px" label-position="right">
        <el-row>
          <el-col :span="6">
            <el-form-item label="店铺" prop="shop_no">
              <el-select v-trim v-model='formdata.shop_no' clearable filterable placeholder='请选择店铺' class="filter-item"
                style="width: 100%;" @change="handleFilter">
                <el-option v-for="item in shop_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="活动名称" prop="active_name">
              <el-input placeholder="请输入活动名称" v-trim v-model="formdata.active_name">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="活动描述" prop="active_desc">
              <el-input placeholder="请输入活动描述" style="width:350px;" v-trim v-model="formdata.active_desc"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="优惠金额" prop="discount_amount">
              <el-input placeholder="请输入优惠金额" type="number" v-trim v-model="formdata.discount_amount">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="优先级" prop="priority">
              <el-input placeholder="请输入优先级" type="number" v-trim v-model="formdata.priority">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='生效时间范围' prop='effect_time' class="set-margin">
              <el-date-picker v-trim v-model="formdata.effect_time" type="daterange" unlink-panels
                value-format="yyyy-MM-dd" range-separator="至" style="width:350px;vertical-align: middle;"
                start-placeholder="生效时间始" end-placeholder="生效时间止"> </el-date-picker>
            </el-form-item>
          </el-col>
          <el-button v-waves class="filter-item" style="margin-left:60px" type="primary" icon="el-icon-plus"
            @click="handleAddDetail">添加明细</el-button>
        </el-row>
        <el-table v-loading="detaillistLoading" :key="2" ref="detailTable" :data="formdata.detail_list" border fit
          stripe highlight-current-row style="width: 100%;" :height="400" header-cell-class-name="headerstyle">
          <el-table-column label='商品名称' sortable prop='goods_no' align="left">
            <template slot-scope="scope">
              <el-select v-trim v-model='scope.row.goods_no' clearable remote filterable placeholder='请输入商品名称'
                style="width: 100%;" @clear="clearList" :remote-method="remoteMethod" :loading="selectLoading">
                <el-option v-for="item in goodsList" :key="item.goods_no + item.goods_name"
                  :label="'【'+item.goods_no+'】'+ item.goods_name" :value="item.goods_no">
                </el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="商品数量" sortable prop='goods_num' align="left">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.goods_num" type="number" size="mini"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="200" prop="operation" align="right">
            <template slot-scope="scope">
              <el-button type="danger" @click="handleDeleteCol(scope.$index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleDetail = false">取消</el-button>
        <el-button type="primary" :loading="btnLoading" @click="submitApply()">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetShopByUser } from "@/api/common";
import { QueryGoods } from "@/api/brand";
import {
  GetShopActivitiesList,
  DeleteShopActivity,
  SaveShopActivity,
} from "@/api/product";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "ProductGroupPrice",
  components: { Pagination, Contextmenu },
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
      listLoading: false, //加载loading
      selectLoading: false,
      btnLoading: false, //按钮loading
      detaillistLoading: false,
      dialogVisibleDetail: false,
      listQuery: {
        start_time:parseTime(new Date(new Date().setDate(1)), "{y}-{m}-{d}"),
        page_size: 50,
        page_no: 1,
      }, //搜索条件
      list: [],
      shop_list: [],
      type: "create",
      goodsList: [],
      formdata: {
        shop_no: "",
        priority: "",
        effect_time: [],
        active_desc: "",
        active_name: "",
        discount_amount: "",
        detail_list:[],
      },
      rules: {
        shop_no: [{ required: true, message: "请选择店铺", trigger: "change" }],
        active_name: [
          { required: true, message: "请输入活动名称", trigger: "blur" },
        ],
        active_desc: [
          { required: true, message: "请输入活动描述", trigger: "blur" },
        ],
        discount_amount: [
          { required: true, message: "请输入优惠金额", trigger: "blur" },
        ],
        priority: [
          { required: true, message: "请输入优先级", trigger: "blur" },
        ],
        effect_time: [
          { required: true, message: "请选择生效时间", trigger: "change" },
        ],
      },
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    parseTime,
    getInfo() {
      GetShopByUser().then((response) => {
        if (response.data.res_status_code == 0) {
          this.shop_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    getList() {
      GetShopActivitiesList(this.listQuery).then((response) => {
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
            message: response.data.res_message,
          });
        }
      });
    },
    // 商品模糊查询
    remoteMethod(query) {
      if (query !== "") {
        this.selectLoading = true;
        QueryGoods({ keyword: query, page_size: 50 }).then((res) => {
          if (res.data.res_status_code == 0) {
            this.selectLoading = false;
            this.goodsList = res.data.res_content.data_list;
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message,
            });
          }
        });
      } else {
        this.goodsList = [];
        this.formdata.goods_no = "";
      }
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    //新增
    handleAdd() {
      this.type = "create";
      this.formdata.detail_list = [
        {
          goods_no: "",
          goods_num: "",
        },
      ];
      this.$set(this.formdata,'shop_no',"")
      this.$set(this.formdata,'priority',"")
      this.$set(this.formdata,'effect_time',[])
      this.$set(this.formdata,'active_desc',"")
      this.$set(this.formdata,'active_name',"")
      this.$set(this.formdata,'discount_amount',"")
      this.dialogVisibleDetail = true;
      this.$nextTick(() => {
        this.$refs.send.clearValidate();
      });
    },
    handleEdit(row) {
      this.type = "edit";
      this.formdata =JSON.parse(JSON.stringify(row));
      this.$set(this.formdata,'effect_time',[])
      this.$set(this.formdata.effect_time,'0',this.formdata.active_from_time)
      this.$set(this.formdata.effect_time,'1',this.formdata.active_to_time)
      this.$nextTick(() => {
        this.dialogVisibleDetail = true;
      });
    },
    // 删除
    handleDelete(row) {
      this.$confirm("确定删除该条数据吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          DeleteShopActivity(row).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功！",
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message,
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },
    handleAddDetail() {
      this.formdata.detail_list.push({
        goods_no: "",
        goods_num: "",
      });
    },
    handleDeleteCol(index) {
      this.formdata.detail_list.splice(index, 1);
    },
    // 清空商品列表
    clearList() {
      this.goodsList = [];
    },
    submitApply() {
      this.$refs["send"].validate((valid) => {
        if (valid) {
          this.formdata.active_from_time = this.formdata.effect_time[0];
          this.formdata.active_to_time = this.formdata.effect_time[1];
          if (this.formdata.detail_list.length < 1) {
            this.activitySubmit = false;
            this.$message({
              type: "error",
              message: "请输入商品数量和商品名称",
            });
          } else {
            this.formdata.detail_list.forEach((item) => {
              if(item.goods_no != "" && item.goods_num != ""){
                this.activitySubmit = true;
              } else{
                this.activitySubmit = false;
                this.$message({
                  type: "error",
                  message: "请输入商品数量或商品名称",
                });
              }
            });
          }
          if (this.activitySubmit == true) {
            this.saveSubmit();
          }
        }
      });
    },
    saveSubmit() {
      this.btnLoading = true;
      SaveShopActivity(this.formdata).then((response) => {
        this.btnLoading = false;
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功",
          });
          this.dialogVisibleDetail = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = Object.assign({}, row);
    },
  },
};
</script>
<style lang="scss" scoped>
/deep/ input::-webkit-outer-spin-button,
/deep/ input::-webkit-inner-spin-button {
  -webkit-appearance: none !important;
}
/deep/ input[type="number"] {
  -moz-appearance: textfield;
}
/deep/.el-table__expanded-cell {
  padding: 0;
}
/deep/.el-table th.gutter {
  display: table-cell !important;
}
</style>