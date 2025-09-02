<template>
  <div>
    <el-table v-loading="listLoading" ref="table" stripe :key="tableKey" :data="list" @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" border fit highlight-current-row style="width: 100%;" height="180" class="tablestyle" header-cell-class-name="headerstyle">
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='shop_name'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.shop_id">{{ scope.row[item.field_code]}}</span>
            <span v-if="scope.row.shop_id==0">全部</span>
          </template>
        </el-table-column>
         <el-table-column v-else-if="item.field_code=='name'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.warehouse_id">{{ scope.row[item.field_code]}}</span>
            <span v-if="scope.row.warehouse_id==0">全部</span>
          </template>
        </el-table-column>
        <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code]}}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList" :offsetX="20" :offsetY="650"></HeaderContextmenu>
  </div>
</template>
<script>
import { GetLogistics } from "@/api/erp";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import HeaderContextmenu from "@/components/HeaderContextmenu";
export default {
  name: "OutboundLogistics",
  directives: { waves },
  components: { HeaderContextmenu },
  props: {
    listQuery: {
      type: Object
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      list: [],
      field_conf: {}
    };
  },
  created() {
    // 获取信息
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      
      var query = { spec_no: this.listQuery.spec_no };
      GetLogistics(query).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.field_conf = response.data.res_content.field_conf;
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
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    parseTime(row, column) {},
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    }
  },
  watch: {
    listQuery: {
      handler(newValue, oldValue) {
       if (newValue.spec_no!==oldValue.spec_no) {
          this.getList();
        }
      }
    }
  }
};
</script>