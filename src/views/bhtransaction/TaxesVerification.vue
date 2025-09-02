<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input placeholder='单号' v-trim v-model='listQuery.trade_no' clearable filterable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='商品编码' v-trim v-model='listQuery.good_no' clearable filterable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='物流单号' v-trim v-model='listQuery.logistic_no' clearable filterable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.status' clearable filterable placeholder='核销状态' style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.type' clearable filterable placeholder='类型' style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in type" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <span class="filter-item Small">保宏税费</span>
      <el-select v-trim v-model='listQuery.differ' clearable filterable placeholder='请选择' style="width:100px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in differ" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <span class="filter-item Small">缙嘉税费</span>
      <span class="filter-item" style="width:250px;">
        <el-date-picker
          v-trim v-model="listQuery.time"
          type="daterange"
          align="right"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          format="yyyy-MM-dd"
          value-format='yyyy-MM-dd'
          style="width:100%;">
        </el-date-picker>
      </span>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-upload2" @click="handleUpload">上传</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" :show-summary="summary" :summary-method="getSummaries" style="width: 100%;" :height="height-summaryHeight" header-cell-class-name="headerstyle">
      <el-table-column label='订单号' sortable="custom" prop='trade_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='物流单号' sortable="custom" prop='logistic_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.logistic_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品编码' sortable="custom" prop='good_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.good_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品数量' sortable="custom" prop='good_count' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.good_count}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品价格' sortable="custom" prop='good_price' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.good_price}}</span>
        </template>
      </el-table-column>
      <el-table-column label='申报价格' sortable="custom" prop='declare_price' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.declare_price}}</span>
        </template>
      </el-table-column>
      <el-table-column label='分摊邮费' sortable="custom" prop='share_post' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.share_post}}</span>
        </template>
      </el-table-column>
      <el-table-column label='缙嘉税费' sortable="custom" prop='bh_tax' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.bh_tax}}</span>
        </template>
      </el-table-column>
      <el-table-column label='保宏税费' sortable="custom" prop='upload_tax' align="center">
        <template slot-scope="scope">
          <span v-if="!scope.row.is_null">{{ scope.row.upload_tax}}</span>
        </template>
      </el-table-column>
      <el-table-column label='核销状态' sortable="custom" prop='status' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.status=='1'">已核销</el-tag>
          <el-tag type='info' v-if="scope.row.status=='0'">未核销</el-tag>
          <el-tag type='primary' v-if="scope.row.status=='2'">多次核销</el-tag>
          <el-tag type='danger' v-if="scope.row.status=='3'">核销错误</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='核销日期' sortable="custom" prop='check_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='税率' sortable="custom" prop='tax_rate' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.tax_rate}}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog title="上传" :visible.sync="dialogFormVisible" :append-to-body="true" width="55%">
      <el-form class="ruleFormPaper" :model="formPaper" ref="formPaper" :rules="rulesPaper" label-position="right" label-width="110px">

        <el-form-item label="类型" prop="type">
          <el-select v-trim v-model='formPaper.type' clearable filterable placeholder='类型' @change="handleTypeChange">
            <el-option v-for="item in type" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="上传模板">
          <el-link :href="exampleFile" type="primary" target="_blank">点击下载</el-link>
        </el-form-item>
        <el-form-item label="上传" prop="file_path">
          <UploadFile :files="formPaper.file_path" v-if="dialogFormVisible" id="logo" :acceptedFiles="'.xlsx'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div style="min-height:300px">

      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">关闭</el-button>
        <el-button type="primary" @click="submitSave()">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetBHTaxListByCondition,
  ProcessUploadSummaryData
} from "@/api/bhtransaction";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
const end = new Date();
const start = new Date();
start.setDate(1);
export default {
  name: "taxesVerification",
  components: { Pagination, UploadFile },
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
        direction: "",
        differ: 2,
        time: [parseTime(start, '{y}-{m}-{d}'),parseTime(end, '{y}-{m}-{d}')],
        type: '0'
      }, //搜索条件
      list: [],
      sum_data: {},
      status: [
        { value: 1, label: "已核销" },
        { value: 0, label: "未核销" },
        { value: 2, label: "多次核销" },
        { value: 3, label: "核销错误" }
      ],
      differ: [
        { value: 0, label: "等于" },
        { value: 1, label: "大于" },
        { value: -1, label: "小于" },
        { value: 2, label: "不过滤" }
      ],
      dialogFormVisible: false,
      file_path: "",
      summary: false,
      summaryHeight: 0,
      type: [],
      exampleFile:
        process.env.BASE_Download_API + "/Templates/八达通税费上传模板.xlsx",
      formPaper: {
        file_path: ""
      },
      rulesPaper: {
        type: [{ required: true, message: "请选择类型", trigger: "blur" }],

        file_path: [{ required: true, message: "请上传文件", trigger: "blur" }]
      },
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    initListQuery() {
      if(this.listQuery.time) {
        this.listQuery.check_time_start = this.listQuery.time[0];
        this.listQuery.check_time_end = this.listQuery.time[1];
      }else {
        this.listQuery.check_time_start = '';
        this.listQuery.check_time_end = '';
      }
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      this.initListQuery();
      GetBHTaxListByCondition(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.sum_data = response.data.res_content.sum_data;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight = 1;
            this.$refs.table && this.$refs.table.doLayout();
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: "tax_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.type = response.data.res_content;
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
    handleTypeChange() {
      let currentType = this.type.find(item => item.value == this.formPaper.type);
      this.exampleFile = `${process.env.BASE_Download_API}/Templates/${currentType.memo}`;
    },
    parseTime(row, column) {
      if (column.property == "check_time") return parseTime(row.check_time);
    },
    getSummaries(param) {
      const { columns, data } = param;
      const sums = [];
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "合计：";
          return;
        }
        if (column.property == "upload_tax") {
          sums[index] = this.sum_data.sum_bh_tax;
        } else if (column.property == "bh_tax") {
          sums[index] = this.amountFormat(this.sum_data.sum_our_tax);
        }
      });
      return sums;
    },
    handleUpload() {
      this.dialogFormVisible = true;
    },
    changeFile(i) {
      this.formPaper.file_path = i;
    },
    submitSave() {
      this.$refs["formPaper"].validate(valid => {
        if (valid) {
          ProcessUploadSummaryData({ type:this.formPaper.type,file_path: this.formPaper.file_path }).then(response => {
            this.dialogFormVisible = false;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                dangerouslyUseHTMLString: true,
                message:
                  '<a href="#/mysql/taskList?t=123">上传成功，查看进度请点击此处前往任务列表</a>',
                showClose: true
              });
              this.file_path = "";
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
    amountFormat
  }
};
//{"search":[{"type":"input","placeholder":"单号","model":"trade_no","dataname":"","func":"","label":"","value":"","format":""},{"model":"good_no","type":"input","placeholder":"商品编码"},{"placeholder":"核销状态","type":"input","model":"status"},{"placeholder":"请选择","model":"differ","type":"input"}],"add":{"show":false,"link":""},"table":[{"prop":"trade_no","content":"trade_no","type":"text","label":"订单号"},{"prop":"good_no","content":"good_no","type":"text","label":"商品编码"},{"label":"商品数量","prop":"good_count","content":"good_count","type":"text"},{"label":"商品价格","prop":"good_price","content":"good_price","type":"text"},{"prop":"declare_price","content":"declare_price","type":"text","label":"申报价格"},{"prop":"share_post","content":"share_post","type":"text","label":"分摊邮费"},{"label":"含分摊运费的税费","prop":"bh_tax","content":"bh_tax","type":"text"},{"prop":"upload_tax","content":"upload_tax","type":"text","label":"保宏税费"},{"prop":"status","content":"status","type":"tag","label":"核销状态","enum":[{"type":"primary","status":"已核销","status_code":"1"},{"type":"info","status_code":"0","status":"未核销"},{"type":"primary","status_code":"2","status":"多次核销"},{"type":"danger","status_code":"3","status":"核销错误"}]},{"label":"核销日期","prop":"check_time","content":"check_time","type":"time"},{"prop":"tax_rate","content":"tax_rate","type":"text","label":"税率"}],"name":"taxesVerification","file":"bhtransaction","pagesize":"50","port":"GetBHTaxListByConditio"}
</script>
<style scoped>
.Small {
  font-size: 12px;
}
</style>

