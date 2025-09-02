<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input placeholder='子订单号' v-trim v-model='listQuery.src_tid' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='买家昵称' v-trim v-model='listQuery.buyer_nick' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.shop_no' clearable filterable multiple placeholder='选择店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.sms_status' clearable filterable placeholder='短信发送状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in sms_status" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-date-picker type="date" placeholder='支付时间' v-trim v-model='listQuery.pay_time_fr' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="date" placeholder='支付时间' v-trim v-model='listQuery.pay_time_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-select v-trim v-model='listQuery.status' clearable placeholder='申请状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in status" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='原始单号' sortable="custom" width="150" prop='src_tid' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.src_tid}}</span>
        </template>
      </el-table-column>
      <el-table-column label='买家昵称' sortable="custom" width="90" prop='buyer_nick' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.buyer_nick}}</span>
        </template>
      </el-table-column>
      <el-table-column label='电话' sortable="custom" width="90" prop='receiver_mobile' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.receiver_mobile}}</span>
        </template>
      </el-table-column>
      <el-table-column label='店铺' sortable="custom" width="120" prop='shop_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='身份证号/姓名/备注' sortable="custom" type="index" width="150" prop='id_no'>
        <template slot-scope="scope">
          <el-popover placement="bottom" width="400" trigger="click" @show="getTableInfo(scope.row,scope.$index)" v-trim v-model="scope.row.visible">
            <el-form :model="formdata" ref="ruleForm2" label-width="100px">
              <el-form-item label="身份证号" prop="id_no">
                <el-input type="text" v-trim v-model="formdata.id_no"></el-input>
              </el-form-item>
              <el-form-item label="姓名" prop="name">
                <el-input type="text" v-trim v-model="formdata.name"></el-input>
              </el-form-item>
              <el-form-item label="备注" prop="remark">
                <el-input type="text" v-trim v-model="formdata.remark"></el-input>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="submitForm('ruleForm2')">提交</el-button>
              </el-form-item>
            </el-form>
            <div slot="reference" class="flex_start_center">
              <i class="el-icon-edit"></i>
              <div>
                <span style="display:block">{{ scope.row.id_no}}</span>
                <span style="display:block">{{ scope.row.name}}</span>
                <span style="display:block">{{ scope.row.remark}}</span>
              </div>
            </div>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label='状态' sortable="custom" width="120" prop='status' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' >{{scope.row.sta_name}}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='催讨方式' sortable="custom" width="145" prop='way' align="center">
        <template slot-scope="scope">
          <div>
            <el-checkbox v-trim v-model="scope.row.Againway[0]" true-label="1" false-label="0" @change="changeInfo(scope.row)">旺旺</el-checkbox>
            <el-checkbox v-trim v-model="scope.row.Againway[1]" true-label="1" false-label="0" @change="changeInfo(scope.row)">电话</el-checkbox>
            <!-- <el-checkbox v-trim v-model="scope.row.Againway[2]" true-label="1" false-label="0" @change="changeInfo(scope.row)">短信</el-checkbox> -->
          </div>
          <!-- <div v-if="scope.row.way=='0'||!scope.row.way">
            <el-checkbox v-trim v-model="scope.row.way" true-label="1" false-label="0" @change="changeInfo(scope.row)">旺旺</el-checkbox>
            <el-checkbox v-trim v-model="scope.row.way" true-label="2" false-label="0" @change="changeInfo(scope.row)">电话</el-checkbox>
          </div>
          <div v-if="scope.row.way=='1'">
            <el-checkbox v-trim v-model="scope.row.way" true-label="1" false-label="0" @change="changeInfo(scope.row)">旺旺</el-checkbox>
            <el-checkbox v-trim v-model="scope.row.way" true-label="3" false-label="0" @change="changeInfo(scope.row)">电话</el-checkbox>
          </div>
          <div v-if="scope.row.way=='2'">
            <el-checkbox v-trim v-model="scope.row.way" true-label="3" false-label="0" @change="changeInfo(scope.row)">旺旺</el-checkbox>
            <el-checkbox v-trim v-model="scope.row.way" true-label="2" false-label="0" @change="changeInfo(scope.row)">电话</el-checkbox>
          </div>
          <div v-if="scope.row.way=='3'">
            <el-checkbox v-trim v-model="scope.row.way" true-label="3" false-label="2" @change="changeInfo(scope.row)">旺旺</el-checkbox>
            <el-checkbox v-trim v-model="scope.row.way" true-label="3" false-label="1" @change="changeInfo(scope.row)">电话</el-checkbox>
          </div> -->
        </template>
      </el-table-column>
      <el-table-column label='身份证号/姓名(系统)' sortable="custom" width="150" prop='customer_id' align="left">
        <template slot-scope="scope">
          <span style="display:block">{{ scope.row.customer_id}}</span>
          <span style="display:block">{{ scope.row.customer_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='短信状态' sortable="custom" width="90" prop='sms_status' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.sms_status=='1'">发送成功</el-tag>
          <el-tag type='warning' v-if="scope.row.sms_status=='2'">发送不成功</el-tag>
          <el-tag type='success' v-if="scope.row.sms_status=='3'">已回复</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='回复内容' sortable="custom" width="120" prop='receive_message' align="center">
        <template slot-scope="scope">
          <span>{{scope.row.receive_message}}</span>
        </template>
      </el-table-column>
      <el-table-column label='客服备注' sortable="custom" width="120" prop='cs_remark' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.cs_remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='支付时间' sortable="custom" width="125" prop='pay_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='旺旺催讨时间' sortable="custom" width="125" prop='last_sendmsg_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='短信发送时间' sortable="custom" width="125" prop='send_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='短信回复时间' sortable="custom" width="125" prop='process_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='系统获取时间' sortable="custom" width="125" prop='last_get_id_card_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='更新时间' sortable="custom" width="135" prop='last_up_time' align="center" :formatter="parseTime">
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

  </div>
</template>
<script>
import { GetIdInfoList, SaveIdInfo, ChangeWay } from "@/api/customer";
import { GetShopByUser,GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "customerCards",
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
        pay_time_fr: parseTime(
          new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
          "{y}-{m}-{d}"
        ),
        pay_time_to: "",
        status:"0"
      }, //搜索条件
      list: [],
      shopList: [],
      formdata: {},
      status: [
      ],
      visible: false,
      tableindex: 0,
      dialogFormVisible: false,

      sms_status: [
        { label: "发送成功", value: "1" },
        { label: "发送不成功", value: "2" },
        { label: "已回复", value: "3" }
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
      if (this.listQuery.page_no !== 1) {
        if (this.$refs.table) {
          this.$refs.table.bodyWrapper.scrollTop = 0;
        }
      }
      var query = Object.assign({}, this.listQuery); // copy obj
      if (query.shop_no) {
        query.shop_no = query.shop_no.join(",");
      }
      GetIdInfoList(query).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          response.data.res_content.data_list.forEach(element => {
            element.visible = false;
            // element.way="0,0,1";
            if (element.way == null) {
              element.Againway = ["0", "0", "0"];
            } else {
              element.Againway = element.way.split(",");
            }
          });
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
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
      GetBaseDataByCodetype({ codetype: "buyer_id_status" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.status = response.data.res_content;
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
    parseTime(row, column) {
      if (column.property == "pay_time") return parseTime(row.pay_time);
      if (column.property == "last_sendmsg_time")
        return parseTime(row.last_sendmsg_time);
      if (column.property == "last_get_id_card_time")
        return parseTime(row.last_get_id_card_time);
      if (column.property == "last_up_time") return parseTime(row.last_up_time);
      if (column.property == "send_time") return parseTime(row.send_time);
      if (column.property == "process_time") return parseTime(row.process_time);
    },
    getTableInfo(item, i) {
      item.visible = true;
      this.formdata = Object.assign({}, item); // copy obj
      this.tableindex = i;
    },
    submitForm() {
      this.formdata.visible = false;
      this.$set(this.list, this.tableindex, this.formdata);
      SaveIdInfo(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "操作成功"
          });
        } else {
          this.getList();
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    changeInfo(value) {
      value.way = value.Againway.join(",");
      ChangeWay(value).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "操作成功"
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    }
  }
};
//{"search":[{"type":"input","placeholder":"子订单号","model":"src_tid","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"买家昵称","model":"buyer_nick"},{"type":"select","placeholder":"选择店铺","data":"shopList","label":"shop_name","value":"shop_no","model":"shop_no","func":"GetDfShopList"},{"type":"datepicker","placeholder":"支付时间","model":"pay_time_fr"},{"placeholder":"支付时间","type":"datepicker","model":"pay_time_to"}],"add":{"show":false,"link":""},"table":[{"label":"原始单号","type":"text","prop":"src_tid","content":"src_tid"},{"label":"买家昵称","type":"text","prop":"buyer_nick","content":"buyer_nick"},{"label":"电话","type":"text","prop":"receiver_mobile","content":"receiver_mobile"},{"label":"店铺","type":"text","prop":"shop_name","content":"shop_name"},{"label":"客服备注","type":"text","prop":"cs_remark","content":"cs_remark"},{"label":"支付时间","type":"time","prop":"pay_time","content":"pay_time"},{"label":"旺旺催讨时间","type":"time","prop":"last_sendmsg_time","content":"last_sendmsg_time"},{"label":"系统获取时间","type":"time","prop":"last_get_id_card_time","content":"last_get_id_card_time"},{"label":"身份证号","type":"text","prop":"id_no","content":"id_no"},{"label":"姓名","type":"text","prop":"customer_name","content":"customer_name"},{"label":"备注","type":"text","prop":"remark","content":"remark"},{"label":"催讨方式","type":"text","prop":"way","content":"way"},{"label":"身份证号(系统)","type":"text","prop":"customer_id","content":"customer_id"},{"label":"姓名(系统)","type":"text","prop":"customer_name","content":"customer_name"},{"label":"更新时间","type":"time","prop":"last_up_time","content":"last_up_time"}],"name":"customerCards","file":"customer","pagesize":"20","port":"GetIdInfoList"}
</script>

<style scoped>
.el-checkbox + .el-checkbox {
  margin-left: 2px;
}
</style>