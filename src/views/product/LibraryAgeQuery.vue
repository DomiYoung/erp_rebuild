<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input
        placeholder="商品编码 / 商品名称"
        v-trim v-model="listQuery.goods_no"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-select v-trim v-model="listQuery.brand_code" placeholder="请选择品牌" filterable clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>
      <el-select
        v-trim v-model="listQuery.warehouse_no"
        clearable
        filterable
        placeholder="请选择仓库"
        style="width: 200px;"
        class="filter-item"
        multiple
        collapse-tags
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in warehouseList"
          :key="item.warehouse_no"
          :label="item.warehouse_name"
          :value="item.warehouse_no"
        ></el-option>
      </el-select>
      <!-- <el-input
        placeholder="批次号"
        v-trim v-model="listQuery.batch_no"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      /> -->
      <el-input
        placeholder="有效期剩余天数"
        v-trim v-model="listQuery.remaining_days_from"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <span style="vertical-align: top;line-height: 28px;">-</span>
      <el-input
        placeholder="有效期剩余天数"
        v-trim v-model="listQuery.remaining_days_to"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        placeholder="库龄天数"
        v-trim v-model="listQuery.account_age_day"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <!-- <el-date-picker
        type="date"
        placeholder="选择分析日期"
        v-trim v-model="listQuery.statistic_date"
        value-format="yyyy-MM-dd"
        class="filter-item"
        style="width: 200px;"
      ></el-date-picker> -->
      <el-select v-trim v-model="listQuery.is_brand_type_D" placeholder="选择是否总代" filterable clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in is_brand_type_D_list" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.statistic_date" placeholder="选择分析日期" filterable clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in statisticDate_list" :key="item" :label="item" :value="item"/>
      </el-select>
      <el-checkbox label="有效期为空" v-trim v-model="listQuery.expire_is_empty" :true-label="1" :false-label="0" @change="handleFilter" @keyup.enter.native="handleFilter"></el-checkbox>
      <el-checkbox label="不查看虚拟仓" v-trim v-model="listQuery.is_virtual" :true-label="1" :false-label="0" @change="handleFilter" @keyup.enter.native="handleFilter" checked></el-checkbox>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      >查询</el-button>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-download"
        :disabled="disabledFlag"
        @click="handleDownload"
      >导出</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" :disabled="disabledUnsalableFlag" @click="handleDownloadUnsalable">滞销品导出</el-button>
      <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleCreateTask">创建分析任务</el-button>   -->
    </div>
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      ref="table"
      :data="list"
      border
      fit
      stripe
      highlight-current-row
      @sort-change="sortChange"
      style="width: 100%;"
      :height="height"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      header-cell-class-name="headerstyle"
    >
      <el-table-column label="序号" type="index" width="50"></el-table-column>
      <el-table-column label="商品编码" sortable="custom" width="130" prop="goods_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" sortable="custom" min-width="220" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label='财务分类' width="100" sortable="custom" prop='finance_property_value' align="center">
          <template slot-scope="scope">
              <span>{{ scope.row.finance_property_value}}</span>
          </template>
      </el-table-column>
      <el-table-column label="品牌" sortable="custom" min-width="100" prop="brand_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label='仓库编号' sortable="custom" width="100" prop='warehouse_no' align="center">
        <template slot-scope="scope">
            <span>{{ scope.row.warehouse_no }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="仓库名"
        sortable="custom"
        width="140"
        prop="warehouse_name"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="所属公司"
        sortable="custom"
        width="140"
        prop="company_name"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.company_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="批次号" sortable="custom" width="150" prop="batch_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.batch_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="库存量（件）" sortable="custom" width="120" prop="goods_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="生产日期" sortable="custom" width="100" prop="production_date" align="center">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.production_date) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="保质期（天）" sortable="custom" width="120" prop="validity_days" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.validity_days }}</span>
        </template>
      </el-table-column>
      <el-table-column label="有效期" sortable="custom" width="100" prop="expire_date" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.expire_date == '0001-01-01T00:00:00' ? "" :  parseTime(scope.row.expire_date, "{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="入库日期"
        sortable="custom"
        width="160"
        prop="stockin_date"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.stockin_date) }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='入库类型' sortable="custom" width="140" prop='stockin_type_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.stockin_type_name }}</span>
        </template>
      </el-table-column> -->
      <el-table-column label="库龄（天）" sortable="custom" width="120" prop="kl" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.kl }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)"
        >
          <span>修改效期</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
        >
          <Log showType="text" type="goods_stockin_date_tbl" :id="activeTableRow.goods_no+'_'+activeTableRow.batch_no" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
    <el-dialog title="修改" :visible.sync="dialogFormVisible" :append-to-body="true" width="1200px">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="110px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="批次号" prop="batch_no">
              <el-input type="text" placeholder="请输入批次号" v-trim v-model="formdata.batch_no" :disabled="!isEditBatchNo">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="生产日期" prop="production_date">
              <el-date-picker placeholder='请填写生产日期' v-trim v-model='formdata.production_date' value-format="yyyy-MM-dd" style="width:100%"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="有效期（月）" prop="guarantee_period_month">
              <el-input type="text" placeholder="请输入有效期（月）" v-trim v-model="formdata.guarantee_period_month">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { GetWarehouseList, GetBrandList } from "@/api/common";
import { GetWarehouseAgeList,ExportWarehouseAgeList,ExportWarehouseAgeByUnsalableList, UpdateProductionDate } from "@/api/finance"
import { GetStatisticDate } from "@/api/product"
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Log from "@/components/Log";
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "libraryAgeQuery",
  components: { Pagination, Log, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  created() {
    this.getInfo();
    this.getList();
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
        expire_is_empty:0,
      }, //搜索条件
      list: [],
      warehouseList: [],
      brandList: [],
      disabledFlag: false, // 导出按钮
      disabledUnsalableFlag:false, // 滞销品导出
      statisticDate_list: [],
      is_brand_type_D_list: [
        { label: "全部", value: 0 },
        { label: "总代", value: 1 },
        { label: "非总代", value: 2 }
      ],
      activeTableRow: {},
      dialogFormVisible: false,
      formdata: {
        production_date: "",
        guarantee_period_month: ""
      },
      rules: {
        batch_no: [
          { required: true, message: "请填写批次号", trigger: "blur" }
        ],
        production_date: [
          { required: true, message: "请填写生产日期", trigger: "blur" }
        ],
        guarantee_period_month: [
          { required: true, message: "请填写有效期", trigger: "blur" }
        ]
      },
      isEditBatchNo: false,
    };
  },
  methods: {
    parseTime,
    amountFormat,
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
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
    getInfo() {
      GetWarehouseList().then(res => {
        if (res.data.res_status_code == 0) {
          this.warehouseList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetStatisticDate().then(response => {
        if (response.data.res_status_code == 0) {
          response.data.res_content.forEach(element => {
            this.statisticDate_list.push(parseTime(element, '{y}-{m}-{d}'))
          });
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    getList() {
      this.listLoading = true;
      GetWarehouseAgeList(this.listQuery).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          let list = res.data.res_content.data_list;
          // 先判断real_production_date 是不是null/''/初始日期。如果是，保持原样，如果不是
          list.forEach(item => {
            if(item.real_production_date !== "" && item.real_production_date !== null && item.real_production_date !== "0001-01-01T00:00:00") {
              item.production_date = item.real_production_date; // 生产日期
              item.validity_days = item.guarantee_period; // 保质期
              item.expire_date = item.expiring_date; // 有效期
            }
            if(!item.batch_no) {
              item.batch_no = item.erpa_batch_no;
            }
          })
          this.list = list;
          this.total = res.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.$refs.table.doLayout();
          })
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 创建分析任务
    // handleCreateTask(){
    // },
    // 导出
    handleDownload() {
      this.disabledFlag = true;
      ExportWarehouseAgeList(this.listQuery).then(res => {
        this.disabledFlag = false;
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 滞销品导出
    handleDownloadUnsalable(){
      this.disabledUnsalableFlag = true;
      ExportWarehouseAgeByUnsalableList(this.listQuery).then(res => {
          this.disabledUnsalableFlag = false;
          if (res.data.res_status_code == 0) {
            window.open(res.data.res_content);
          } else {
          this.$message({
              type: "error",
              message: res.data.res_message
          });
          }
      });
    },
    // 编辑效期
    handleEdit() {
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.formdata = Object.assign({}, {});
        // 判断有没有批次号，没批次号不允许改batch_no
        if(!this.activeTableRow.batch_no) {
          if(!this.activeTableRow.erpa_batch_no) {
            this.$set(this.formdata, "batch_no", this.activeTableRow.batch_no);
            this.isEditBatchNo = true;
            this.formdata.new_batch_no_flag  = "1" // 新加batch_no
          }else {
            this.$set(this.formdata, "batch_no", this.activeTableRow.erpa_batch_no);
            this.isEditBatchNo = false;
            this.formdata.new_batch_no_flag  = "0" // 原有的erpa_batch_no赋给batch_no
          }
        }else {
          this.$set(this.formdata, "batch_no", this.activeTableRow.batch_no);
          this.isEditBatchNo = false;
          this.formdata.new_batch_no_flag  = "0" // 原有的batch_no
        }
        this.$refs["send"].resetFields();
      })
    },
    // 编辑效期提交
    submitApply() {
      this.$refs["send"].validate(valid => {
        if(valid) {
          this.formdata.goods_no = this.activeTableRow.goods_no;
          this.formdata.stockin_no = this.activeTableRow.stockin_no;
          UpdateProductionDate(this.formdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.dialogFormVisible = false;
              this.getList();
            } else {
              this.$message({
                  type: "error",
                  message: res.data.res_message
              });
            }
          });
        }else {
          return false;
        }
      })
    }
  }
};
</script>

<style scoped>
</style>