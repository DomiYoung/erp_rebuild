<!--
 * @Descripttion: 引用退货单列表 
 * @Author: etong
 * @Date: 2021-03-16 14:57:04
 * @LastEditors: WangQi
 * @LastEditTime: 2021-05-28 14:14:20
-->
<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.company_no' class="filter-item wth_150" clearable filterable disabled placeholder='选择公司'>
        <el-option v-for="item in organizationList" :key="item.org_code" :label="item.org_short_name" :value="item.org_code"></el-option>
      </el-select>
      <el-input placeholder='请输入供应商名称' v-trim v-model='listQuery.provider_name' clearable disabled class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-input placeholder='请输入采购退货单号' v-trim v-model='listQuery.refund_no' clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-input placeholder='请输入采购单号' v-trim v-model='listQuery.purchase_no' clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-input placeholder='请输入货品编号' v-trim v-model='listQuery.goods_no' clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-input placeholder='请输入货品名称' v-trim v-model='listQuery.goods_name' clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"></el-button>
    </div>  
    <CommonTable ref="commonTable" :list="list" :total="total" height="42vh" :fieldConf="fieldConf" :listLoading="listLoading"  @getSelectionData="getSelectionData" @refresh="getList" :selection="true">
      <template slot="wdt_refund_no" slot-scope="slotProps">
        <span>{{ slotProps.row.wdt_refund_no }}</span>  
      </template>
      <template slot="order_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{changeType(slotProps.row)[0]}}</tag>
      </template>
    </CommonTable>
    <div slot="footer" class="dialog-footer">
      <el-button @click="handleCloseThat">取消</el-button>
      <el-button size="mini" type="primary" @click="handlerSave">确定</el-button>
    </div>
  </div>
</template>

<script>
import Api from "@/api/purchaseSettlement/creditNoteInfo";
import { GetBaseDataByCodetype } from "@/api/common";
import {
  getCreatePaymentOrgList,
} from "@/utils/purchaseSettlement";
import waves from "@/directive/waves"; // Waves directive
import CommonTable from "@/components/CommonTable";
export default {
  name: "purchaseReturn",
  components: {
    CommonTable,
  },
  directives: {
    waves,
  },
  props: {
    query: {
      type: Object,
    },
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        is_prepayment: 1, //是否是引用列表：1是
      }, //搜索条件
      list: [],
      organizationList: [],
      fieldConf: {},
      statusList: []
    };
  },
  methods: {
    open(){
      this.getInfo()
      this.getList()
    },
    getInfo() {
      getCreatePaymentOrgList({ code_type: "paid_account" }).then((data) => {
        this.organizationList = data;
      });
      GetBaseDataByCodetype({ codetype: "purchase_refund_order_status" }).then(
        (res) => {
          if (res.data.res_status_code == 0) {
            this.statusList = res.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message,
            });
          }
        }
      );
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listQuery.company_no = this.query.company_no
      this.listQuery.provider_id = this.query.provider_id
      this.listQuery.provider_name = this.query.provider_name
      this.listQuery.currency_code = this.query.currency_code
      this.listQuery.refund_nos = this.query.refund_nos
      let listQuery = {...this.listQuery}
      delete listQuery.provider_name
      this.listLoading = true
      Api.QuotePurchaseRefundOrder(listQuery,...tableListQuery).then((response) => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.fieldConf = response.data.res_content.field_conf;
          this.$nextTick(()=>{
            this.$refs.commonTable.doLayout()
          })
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    changeType(row) {
      let returnVal = [];
      this.statusList && this.statusList.forEach(element => {
        if (element.value == row.order_status) {
            returnVal.push(element.name);
            returnVal.push(element.style_label);
          }
        });
      return returnVal;
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat() {
      this.$emit("handleCloseThat", true);
    },
    //多选
    getSelectionData(data) {
      this.multipleSelection = data;
    },
    /**
     * @description: 选中后的结果
     * @param {*}
     * @return {*}
     */
    handlerSave() {
      this.$emit("getGoodsData",this.multipleSelection);
      this.handleCloseThat();
    }
  },
};
</script>


