<template>
    <div>
        <div class="filter-container">
            <el-date-picker type="year" :clearable="false" placeholder='年份' v-trim v-model='listQuery.year_month' value-format="yyyy" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-button v-waves class="filter-item" :loading="listLoading?true:false" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table
        class="combine-table"
        ref="table"
        border fit stripe highlight-current-row  style="width: 100%;"
        :row-style="{height:'40px'}" 
        header-cell-class-name="headerstyle">
            <el-table-column label='销售方（乙方）' prop='org_name' align="left" width="200"  >
            </el-table-column>
            <el-table-column label='购买方（甲方）' prop='casscust_name' align="left" width="200"  >
            </el-table-column>
            <template v-for="(item,index) in monthNumArr">
              <el-table-column :label="item+'月'" align="right" prop='amount' :key="index">
              </el-table-column>
            </template>
        </el-table>
        <div v-for="(item, index) in list" :key="item.summary_type" style="width: 100%;">
          <span class="module-container">{{item.summary_type_name}}</span>
          <el-table 
          ref="table1"
          :show-header="false"
          :data="item.details" border fit stripe highlight-current-row  style="width: 100%;"
          :row-style="{height:'40px'}" 
          header-cell-class-name="headerstyle">
              <el-table-column label='销售方（乙方）' prop='org_name' align="left" width="200"  >
                <template slot-scope="scope">
                    <div>
                      <span style="cursor:pointer;">{{ scope.row.org_name }}</span>
                    </div>
                </template>
              </el-table-column>
              <el-table-column label='购买方（甲方）' prop='casscust_name' align="left" width="200" >
                <template slot-scope="scope">
                    <div>
                      <span style="cursor:pointer;">{{ scope.row.casscust_name }}</span>
                    </div>
                </template>
              </el-table-column>
              <template v-for="(el,elindex) in monthNumArr">
                <el-table-column :label="el+'月'" prop='amount' align="right" :key="elindex">
                  <template slot-scope="scope">
                      <div v-for="(temp, index) in scope.row.details" :key="index">
                        <span v-if="+temp.year_month.split('-')[1]===el">{{ amountFormat(temp.amount) }}</span>
                      </div>
                  </template>
                </el-table-column>
              </template>
          </el-table>
        </div>

    </div>
</template>
<script>
import { InternalSalesSummaryReportForm } from "@/api/finance";
import { GetBaseDataByCondition } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import CommonTable from "@/components/CommonTable";
import UploadFile from "@/components/UploadFile";

export default {
  name: "InternalSalesReportSum",
  components: { Pagination, Contextmenu, CommonTable, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    reportType: {
      type: String
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {
        year_month: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}"
        ),
      }, //搜索条件
      list: [],
      activeTableRow: {},
      monthNumArr: [...Array(13).keys()].slice(1),
    };
  },
  mounted() {

  },
  created() {
    console.log(+('2020-01').split('-')[1])
    // 获取信息
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      InternalSalesSummaryReportForm({
        ...this.listQuery
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          //   this.total = response.data.res_content.total_count;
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
    handleFilter() {
      //   this.listQuery.page_no = 1;
      this.getList();
    },
    showMonthAmount(date) {
      let monthStrArr = this.monthNumArr(item=>item<10?('0'+item):item)
    },
    amountFormat
  }
};
//{"search":[{"type":"input","placeholder":"仓库名","model":"warehouse_name","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"物料编码","model":"mater_code"},{"type":"input","placeholder":"上传人","model":"create_user_name"},{"type":"datepicker","placeholder":"时间","model":"start_date"},{"type":"input","placeholder":"组织","model":"orgs_name"}],"add":{"show":false,"link":""},"table":[{"prop":"warehouse_name","content":"warehouse_name","type":"text","label":"仓库名称"},{"prop":"mater_code","content":"mater_code","type":"text","label":"物料编码"},{"label":"物料名称","prop":"mater_name","content":"mater_name","type":"text"},{"prop":"brand","content":"brand","type":"text","label":"品牌名称"},{"prop":"standard","content":"standard","type":"text","label":"规格"},{"prop":"model","content":"model","type":"text","label":"型号"},{"prop":"unit","content":"unit","type":"text","label":"主单位"}],"name":"financialStatement","file":"finance","pagesize":"50","port":"RHSSummaryInquire","iscontextmenu":true,"isCustomize":false}
</script>
<style lang="scss" scoped>
  .combine-table{
      /deep/ .el-table__empty-block{
        display: none;
      }
    }
  .module-container {
    display: block;
    padding: 10px;
  }
</style>

