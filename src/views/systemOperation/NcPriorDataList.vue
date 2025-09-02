<template>
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker type="month" placeholder='月份' v-trim v-model='listQuery.time' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-select v-trim v-model="listQuery.custcode" filterable clearable remote reserve-keyword placeholder="客商" :remote-method="remoteMethod" :loading="loading" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in options" :key="item.id" :label="item.name" :value="item.nc_customer_no">
        </el-option>
      </el-select>
      <el-select v-trim v-model="listQuery.shop_no" filterable clearable placeholder="选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="'shop_'+item.shop_no" :label="item.shop_name" :value="item.shop_no"></el-option>
      </el-select>
      <el-select v-trim v-model="listQuery.channel" filterable clearable placeholder="选择渠道" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in channelList" :key="item.sales_channel" :label="item.sales_channel" :value="item.sales_channel"></el-option>
      </el-select>
      <el-select v-trim v-model="listQuery.orgcode" filterable clearable placeholder="选择组织" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in orgcode" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-select v-trim v-model="listQuery.status" filterable clearable placeholder="状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in statusList" :key="item.value" :label="item.label" :value="item.value"></el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='组织' width="70" sortable="custom" prop='orgcode' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.orgcode}}</span>
        </template>
      </el-table-column>
      <el-table-column label='制单日期' width="100" sortable="custom" prop='createdate' align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdate,'{y}-{m}-{d}')}}</span>
        </template>
      </el-table-column>
      <el-table-column label='nc店铺号/店铺名称' width="200" sortable="custom" prop='shop_name' align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.vbdef4">【{{scope.row.vbdef4}}】</span>
          <span>{{ scope.row.shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='原币=>本币' width="180" sortable="custom" prop='bbcurrcode' align="left">
        <template slot-scope="scope">
          <div class="flex_start_center">
            <el-tag v-if="scope.row.nprice" type="primary" size="mini">{{ scope.row.nprice}}</el-tag>
            <div class="flex_center_center flex_column" style="width:60px">
              <span class="minuscolor">{{ scope.row.nexchangerate}}</span>
              <i class="el-icon-right minuscolor"></i>
            </div>
            <el-tag v-if="scope.row.bbcurrcode" type="success" size="mini">{{ scope.row.bbcurrcode}}</el-tag>
          </div>
        </template>
      </el-table-column>
      <el-table-column label='税率' width="70" sortable="custom" prop='taxrate' align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.taxrate}}</span>
        </template>
      </el-table-column>
      <el-table-column label='总金额' width="80" sortable="custom" prop='acount' align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.acount)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='代收代付税费' width="110" sortable="custom" prop='colandpay' align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.colandpay)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='客户编码/客户名称' width="280" sortable="custom" prop='name' align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.custcode">【{{scope.row.custcode}}】</span>
          <span>{{ scope.row.name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='渠道' width="70" sortable="custom" prop='channel' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.channel}}</span>
        </template>
      </el-table-column>
      <el-table-column label='开票客户名称' width="120" sortable="custom" prop='invcustname' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.invcustname}}</span>
        </template>
      </el-table-column>
      <el-table-column label='条数' width="70" sortable="custom" prop='tcount' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.tcount}}</span>
        </template>
      </el-table-column>
      <el-table-column label='类型-收支项目' sortable="custom" prop='type' align="left">
        <template slot-scope="scope">
          <el-tag type="primary" size="mini" v-if="scope.row.type">{{ scope.row.type}}</el-tag>
          <el-tag type="primary" size="mini" v-if="scope.row.szxm">{{ scope.row.szxm}}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='状态' width="70" sortable="custom" prop='status' align="left">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.status=='0'" type="primary" size="mini">待推送</el-tag>
          <el-tag v-if="scope.row.status=='1'" type="success" size="mini">推送成功</el-tag>
          <el-tag v-if="scope.row.status=='-1'" type="danger" size="mini">推送失败</el-tag>
          <el-tag v-if="scope.row.status=='2'" type="primary" size="mini">无需推送</el-tag>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  NcPriorDataList,
  GetCustomer,
  GetSalesChannel
} from "@/api/systemOperation";
import { GetShopByUser, GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "ncPriorDataList",
  components: { Pagination },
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
        status: "3",
        time: parseTime(
          new Date(new Date().getTime() - 31 * 24 * 60 * 60 * 1000),
          "{y}-{m}"
        )
      }, //搜索条件
      list: [],
      shopList: [],
      channelList: [],
      loading: false,
      options: [],
      orgcode: [],
      statusList: [
        { label: "状态(全部)", value: "3" },
        { label: "待推送", value: "0" },
        { label: "推送成功", value: "1" },
        { label: "推送失败", value: "-1" },
        { label: "无需推送", value: "2" }
      ]
    };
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
      NcPriorDataList(this.listQuery).then(response => {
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
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetSalesChannel().then(response => {
        if (response.data.res_status_code == 0) {
          this.channelList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "nc_org" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.orgcode = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    remoteMethod(query) {
      if (query !== "") {
        this.loading = true;
        GetCustomer({ custName: query }).then(response => {
          this.loading = false;
          if (response.data.res_status_code == 0) {
            this.options = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      } else {
        this.options = [];
      }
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
    amountFormat,
    parseTime
  }
};
//{"search":[{"type":"input","placeholder":"单据号","model":"id"},{"placeholder":"选择月份","model":"create_time","type":"datepicker"}],"add":{"show":false,"link":""},"table":[{"label":"推送nc的web接口","prop":"method_name_des","content":"method_name_des","type":"text"},{"label":"pending_id","prop":"pending_id","content":"pending_id","type":"text"},{"label":"公司编码","prop":"orgcode","content":"orgcode","type":"text"},{"label":"来源单号","prop":"sourcecode","content":"sourcecode","type":"text"},{"label":"制单人编码","prop":"creatorcode","content":"creatorcode","type":"text"},{"label":"制单日期","type":"text","prop":"createdate","content":"createdate"},{"prop":"deptcode","content":"deptcode","type":"text","label":"部门编码"},{"prop":"custcode","content":"custcode","label":"客户编码","type":"text"},{"label":"开票客户编码","prop":"invcustcode","content":"invcustcode","type":"text"},{"prop":"ybcurrcode","content":"ybcurrcode","type":"text","label":"原币币种编码"},{"prop":"totalmny","content":"totalmny","type":"text","label":"价税合计"},{"prop":"channel","content":"channel","type":"text","label":"渠道"},{"label":"供应商编码","prop":"suppcode","content":"suppcode","type":"text"},{"label":"订单类型","prop":"ordertype","content":"ordertype","type":"text"},{"label":"发票类型","prop":"invoicetype","content":"invoicetype","type":"text"},{"label":"来源销售订单或出库单号","prop":"ordercode","content":"ordercode","type":"text"},{"prop":"outstorcode","content":"outstorcode","type":"text","label":"出库仓库编码"},{"label":"出库部门编码","prop":"outdeptcode","content":"outdeptcode","type":"text"},{"prop":"instorcode","content":"instorcode","label":"入库仓库编码","type":"text"},{"prop":"indeptcode","content":"indeptcode","type":"text","label":"入库部门编码"},{"label":"应到日期","prop":"arrivaldate","content":"arrivaldate","type":"text"},{"prop":"deliverdate","content":"deliverdate","type":"text","label":"应发日期"},{"prop":"isreturn","content":"isreturn","type":"text","label":"是否退货"},{"prop":"poinvoicecode","content":"poinvoicecode","type":"text","label":"采购发票单号"},{"label":"仓库编码","prop":"storcode","content":"storcode","type":"text"},{"prop":"billtype","content":"billtype","type":"text","label":"单据类型"},{"label":"店铺编码","prop":"vbdef4","content":"vbdef4","type":"text"},{"prop":"status","content":"status","type":"text","label":"状态"},{"prop":"package_id","content":"package_id","type":"text","label":"打包ID"}],"name":"ncPriorDataList","file":"systemOperation","pagesize":"50","port":"GetInventoryLedgerList","iscontextmenu":false,"isCustomize":false}
</script>

