<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.brand_name' clearable filterable placeholder='品牌' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brand_code_list" :key="item.brand_code" :label="item.brand_name" :value="item.brand_name">
        </el-option>
      </el-select>
      <el-input placeholder=' 商品编号' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='商品名称' v-trim v-model='listQuery.goods_name	' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.batch_no' clearable filterable placeholder='批次' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in batch_list" :key="item.batch_no" :label="item.batch_no" :value="item.batch_no">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
 <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='品牌' sortable="custom" prop='brand_name' align="center" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品编号' sortable="custom" prop='goods_no' align="center" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品名称' sortable="custom" prop='goods_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='配方批次' align="center" width="150">
        <template slot-scope="scope">
          <el-popover placement="right" width="800" height="500" trigger="click" @show="handleGetBatchByCondition(scope.row)" v-if="scope.row.batch_count>0">
            <el-table :data="BatchByCondition_list" :span-method="objectSpanMethod" border>
              <el-table-column label='配方名' prop='recipe_name' align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.recipe_name}}</span>
                </template>
              </el-table-column>
              <el-table-column label='配方编号' sortable="custom" prop='recipe_no' align="center" width="150">
                <template slot-scope="scope">
                  <span>{{ scope.row.recipe_no}}</span>
                </template>
              </el-table-column>
              <!-- <el-table-column label='项目编号' prop='project_no' align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.project_no}}</span>
                </template>
              </el-table-column> -->
              <el-table-column label='批次号' prop='batch_no' align="center" width="120">
                <template slot-scope="scope">
                  <span>{{ scope.row.batch_no}}</span>
                </template>
              </el-table-column>
              <el-table-column label='生产数量' prop='batch_num' align="center" width="100">
                <template slot-scope="scope">
                  <span>{{ scope.row.batch_num}}</span>
                </template>
              </el-table-column>
            </el-table>
            <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
                <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />查看</span>
        </el-popover>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>添加批次</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog title="添加批次" :visible.sync="dialogFormVisible" :append-to-body="true" width="500px">
      <el-form :model="formdata" :rules="rules" ref="ruleForm" label-width="130px" class="demo-ruleForm">
        <el-form-item label='商品编号' prop='goods_no'>
          <el-input v-trim v-model="formdata.goods_no" placeholder="请输入商品编号" disabled></el-input>
        </el-form-item>
        <el-form-item label='商品名称' prop='goods_name'>
          <el-input v-trim v-model="formdata.goods_name " placeholder="请输入商品名称" disabled></el-input>
        </el-form-item>
        <el-form-item label='配方' prop='recipe_id'>
          <el-select v-trim v-model='formdata.recipe_id' clearable filterable placeholder='请选择配方' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in repice_list" :key="item.id" :label="item.recipe_name" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label='批次号' prop='batch_no'>
          <el-input v-trim v-model="formdata.batch_no " placeholder="请输入批次号"></el-input>
        </el-form-item>
        <el-form-item label='生产数量' prop='batch_num'>
          <el-input-number v-trim v-model="formdata.batch_num " :min="1" placeholder="请输入生产数量" style="width:100%"></el-input-number>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetGoodsByCondition, GetBatchByCondition, GetAllBatch, AddSampleBatchInfo, GetAllRepice } from "@/api/ownbrand";
import { GetBrandList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "GoodsList",
  components: { Pagination,Contextmenu },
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
        direction: ""
      }, //搜索条件
      list: [], 
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      formdata: {},
      rules: {
        recipe_id: [
          { required: true, message: "请选择配方", trigger: "change" }
        ],
        batch_no: [
          { required: true, message: "请填写批次号", trigger: "blur" }
        ],
        batch_num: [
          { required: true, message: "请填写生产数量", trigger: "blur" }
        ]
      },
      brand_code_list: [],
      BatchByCondition_list: [],
      batch_list: [],
      repice_list: [],
      spanArr: [],
      pos: null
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
      GetGoodsByCondition(this.listQuery).then(response => {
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
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brand_code_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetAllBatch().then(response => {
        if (response.data.res_status_code == 0) {
          this.batch_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetAllRepice().then(response => {
        if (response.data.res_status_code == 0) {
          this.repice_list = response.data.res_content;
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
    // 编辑
    handleEdit() {
      this.formdata = Object.assign({},this.activeTableRow);
      this.dialogFormVisible = true;
      this.type = "edit";
    },
    // 提交
    submitApply() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({}, this.formdata);
           AddSampleBatchInfo(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogFormVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    handleGetBatchByCondition(row) {
      GetBatchByCondition({ goods_no: row.goods_no }).then(response => {
        if (response.data.res_status_code == 0) {
          this.BatchByCondition_list = response.data.res_content;
           this.spanArr = [];
           this.pos = null;
          this.getSpanArr(this.BatchByCondition_list);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 0) {
        const _row = this.spanArr[rowIndex];
        const _col = _row > 0 ? 1 : 0;
        return {
          rowspan: _row,
          colspan: _col
        }
      }
    },
    getSpanArr(data) {
      for (var i = 0; i < data.length; i++) {
        if (i === 0) {
          this.spanArr.push(1);
          this.pos = 0
        } else {
          // 判断当前元素与上一个元素是否相同
          if (data[i].recipe_id === data[i - 1].recipe_id) {
            this.spanArr[this.pos] += 1;
            this.spanArr.push(0);
          } else {
            this.spanArr.push(1);
            this.pos = i;
          }
        }
      }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
  }
};
</script>

