<template>
  <div>
    <!-- 差异系数 -->
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.warehouse_no' filterable clearable placeholder='请选择发货仓库' style="width: 200px;"
        class="filter-item">
        <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddDifactor">新增
      </el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" :height="height" border fit stripe highlight-current-row
      style="width: 100%;" @row-contextmenu="openMenu" @row-click="openMenu" header-cell-class-name="headerstyle">
      <el-table-column label="发货仓库" prop="warehouse_name" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="差异系数（kg）" prop="variance_coefficient" align="right" sortable>
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.variance_coefficient) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="包材重量系数" prop="weight_coefficient" align="right" sortable>
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.weight_coefficient) }}</span>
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
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelDifactor(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log title='操作日志' showType="text" type="warehouse_variance_config_tbl" :id="activeTableRow.id"/>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="titleName" :visible.sync="dialogDifactorVisible" :close-on-click-modal="false" :append-to-body="true"
      width="500px">
      <el-form ref="send" :model="formdata" :rules="formRules" label-position="right" label-width="100px"
        class="difactor">
        <el-form-item label="发货仓库" prop="warehouse_no">
          <el-select v-trim v-model='formdata.warehouse_no' filterable clearable placeholder='请选择发货仓库'
            style="width: 220px;">
            <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="差异系数" prop="variance_coefficient">
          <el-input type="number" v-trim v-model="formdata.variance_coefficient" placeholder="请输入差异系数"
            style="width: 220px;">
            <template slot="append">kg</template>
          </el-input>
        </el-form-item>
        <el-form-item label="包材重量系数" prop="weight_coefficient">
          <el-input type="number" v-trim v-model="formdata.weight_coefficient" placeholder="请输入包材重量系数"
            style="width: 220px;">
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogDifactorVisible = false">取消</el-button>
        <el-button type="primary" :loading="saveLoading" @click="saveDifactor()">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getWarehouseList } from "@/api/repertory/utils";
import Api from "@/api/repertory/settlementParameter";
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Log from "@/components/Log";
import Contextmenu from "@/components/Contextmenu";
import { amountFormat } from "@/utils/index";
export default {
  name: "difFactor",
  directives: { waves },
  components: { Pagination, Contextmenu, Log },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      listLoading: false,
      tableKey: 0,
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
      },
      list: [],
      activeTableRow: {},
      warehouseList: [],
      dialogDifactorVisible: false,
      saveLoading: false,
      titleName:null,
      formdata: {},
      formRules: {
        warehouse_no: [
          { required: true, message: "请选择发货仓库", trigger: "change" },
        ],
        variance_coefficient: [
          { required: true, message: "请输入差异系数", trigger: "blur" },
        ],
      },
    };
  },
  created() {
    this.getInfo();
    this.getList();
  },
  methods: {
    amountFormat,
    getInfo() {
      getWarehouseList().then((data) => {
        this.warehouseList = data;
      });
    },
    getList() {
      this.listLoading = true;
      Api.GetWarehouseVarianceConfigList(this.listQuery).then((res) => {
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
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    //新增
    handleAddDifactor() {
      this.titleName = "新增差异系数"
      this.dialogDifactorVisible = true;
      for (let key in this.formdata) {
        this.formdata[key] = "";
      }
      delete this.formdata.id
      this.$nextTick(() => {
        this.$refs["send"].clearValidate();
      });
    },
    //编辑
    handleEdit(row){
      this.titleName = "编辑差异系数"
      this.dialogDifactorVisible = true;
      this.$set(this.formdata,'warehouse_no',row.warehouse_no)
      this.$set(this.formdata,'variance_coefficient',row.variance_coefficient)
      this.$set(this.formdata,'weight_coefficient',row.weight_coefficient)
      this.$set(this.formdata,'id',row.id)
    },
    //删除
    handleDelDifactor(row){
      this.$confirm('确认删除吗?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          Api.DeleteWarehouseVarianceConfig(row).then(res => {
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
    //保存
    saveDifactor() {
      this.$refs["send"].validate((valid) => {
        if (valid) {
          this.saveLoading = true;
          Api.SaveWarehouseVarianceConfig(this.formdata).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功！",
              });
              this.getList();
              this.dialogDifactorVisible = false;
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message,
              });
            }
            this.saveLoading = false;
          });
        }
      });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
  },
};
</script>
<style lang="scss" scoped>
/deep/.difactor {
  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
  }
  input[type="number"] {
    -moz-appearance: textfield;
  }
}
</style>