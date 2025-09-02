<template>
  <div class="filter-container">
    <div v-loading="listLoading" class="acclass">
      <div v-if="list.length>0">
        <el-collapse v-trim v-model="activeNames" accordion>
          <el-collapse-item v-for="(item,index) in list" :key="index" :name="item.index">
            <template slot="title">
              <div class="accordionTit fz-m">
                <span>{{item.user_name}}</span><span class="accordionSpan">{{parseTime(item.update_time)}}</span>
                <span v-if="item.deleted==0">新建了</span><span v-else>修改了</span><span>匹配单</span>
              </div>
            </template>
            <div class="tabFlex">
              <el-table :data="item.bh_details" ref="bhTable" :key="1" border fit stripe highlight-current-row
                header-cell-class-name="headerstyle" height="180">
                <el-table-column label='原单据号' align="left" prop="stockio_no">
                  <template slot-scope="scope">
                    <span>{{ scope.row.stockio_no}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='类别' width="100" align="left" prop="src_order_type_name">
                  <template slot-scope="scope">
                    <span>{{ scope.row.src_order_type_name}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='数量' width="100" align="right" prop="num">
                  <template slot-scope="scope">
                    <span>{{ scope.row.num}}</span>
                  </template>
                </el-table-column>
              </el-table>
              <el-table :data="item.wdt_details" ref="wtdTable" :key="2" border fit stripe highlight-current-row
                header-cell-class-name="headerstyle" style="margin-left:10px;" :height="180">
                <el-table-column label='原单据号' width="140" align="left" prop="src_order_no">
                  <template slot-scope="scope">
                    <span>{{ scope.row.src_order_no}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='出入库单号' width="120" align="left" prop="stockio_no">
                  <template slot-scope="scope">
                    <span>{{ scope.row.stockio_no}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='类别' align="left" prop="src_order_type_name">
                  <template slot-scope="scope">
                    <span>{{ scope.row.src_order_type_name}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='数量' width="70" align="right" prop="num">
                  <template slot-scope="scope">
                    <span>{{ scope.row.num}}</span>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-collapse-item>
        </el-collapse>
        <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size"
          @pagination="getList(listQuery)" />
      </div>
      <div v-else class="fz-m tc">暂无数据</div>
    </div>
  </div>
</template>
<script>
import { GetBhWtdStockMappedHistory } from "@/api/warehouseManagement";
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination";

export default {
  name: "InventoryLooklog",
  components: { Pagination },
  props: {
    logObj: {
      type: Object,
      default: function () {
        return {};
      },
    }
  },
  created() {},
  data() {
    return {
      total: 0,
      listQuery: {
        page_no: 1,
        page_size: 20,
      },
      bhDetail: [],
      wdtDetail: [],
      list: [],
      activeNames: [],
      listLoading: false,
    };
  },
  methods: {
    parseTime,
    getList(listQuery) {
      this.listLoading = true;
      if (listQuery.src_order_no && listQuery.stockio_no) {
        listQuery.wdt_orders = listQuery.src_order_no;
      } else if (listQuery.stockio_no) {
        listQuery.bh_orders = listQuery.stockio_no;
      }
      GetBhWtdStockMappedHistory(listQuery).then((res) => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          if (this.$refs.wtdTable) {
            this.$refs.wtdTable.bodyWrapper.scrollTop = 0;
            this.$refs.bhTable.bodyWrapper.scrollTop = 0;
          }
        } else {
          (this.list = []), (this.total = 0);
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
  },
  watch: {
    logObj: {
      handler: function (newValue, oldValue) {
        this.$set(this, "listQuery", newValue);
        this.listQuery.page_no = 1
        this.listQuery.page_size = 20 
        this.getList(this.listQuery);
      },
      immediate: true,
    },
  },
};
</script>
<style scoped>
.tabFlex {
  display: flex;
}
.filter-container >>> .el-collapse-item__header {
  height: 30px;
  line-height: 30px;
}
.accordionTit .accordionSpan {
  display: inline-block;
  margin: 0 5px;
}
.acclass{
  min-height: 300px;
  max-height: 700px;
}
.acclass .fz-m{
  text-align: center;
  line-height: 300px;
}
</style>