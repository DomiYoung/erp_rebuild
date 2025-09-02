<template>
  <div>
    <div class="filter-container">
      <AdvancedSearch class="filter-item" ref="advancedSearch" @clearQuery="clearQuery" :isShowMore="false">
        <div slot="searchHeader" style="margin-right:10px">
          <el-select v-trim v-model='listQuery.shop_nos' class="filter-item " style="width: 220px;" @keyup.enter.native="handleFilter" multiple collapse-tags filterable clearable placeholder='请选择店铺'>
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
            </el-option>
          </el-select>
          <span class="filter-item">
            <el-date-picker v-trim v-model="listQuery.year" style="width: 100px;" format="yyyy" value-format="yyyy" type="year" @keyup.enter.native="handleFilter" filterable clearable placeholder="选择年"></el-date-picker>
          </span>
          <el-select v-if="activeName == 'Quarter'" v-trim v-model='listQuery.monthly' class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" filterable clearable placeholder='请选择季度'>
            <el-option v-for="item in quarterList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
          <el-select v-if="activeName == 'HalfYear'" v-trim v-model='listQuery.monthly' class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" filterable clearable placeholder='请选择半年度'>
            <el-option v-for="item in halfYearList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button v-waves icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"></el-button>
        </div>
        <div  slot="searchList" class="searchList"  >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable ref="commonTable" :summaryMethod="summaryMethod" :listQuery="listQuery" :total="total" :list="list" height="72vh" :fieldConf="fieldConf" :listLoading="listLoading" @refresh="getList">
      <template slot="shop_name" slot-scope="slotProps">
        <span>{{ slotProps.row.shop_name }}</span>
      </template>
      <template slot="kol_percentage" slot-scope="slotProps">
        <span>{{ slotProps.row.kol_percentage }}</span>
      </template>
    </CommonTable>
  </div>
</template>

<script>
import waves from "@/directive/waves"; // Waves directive
import AdvancedSearch from "@/components/AdvancedSearch";
import CommonTable from "@/components/CommonTable";
import Contextmenu from "@/components/Contextmenu";
import { number_format, addClac } from '@/utils/index'
import {
  GetShopByClearingShop
} from "@/api/common";
import { GetCshopSettleList } from '@/api/finance'

export default {
name: 'Statistical',
components: { AdvancedSearch, Contextmenu, CommonTable },
directives: { waves },
props:{
  activeName:{
    type:String
  }
},
watch:{
  activeName:{
    handler(newValue, oldValue){
      if(newValue){
        this.listQuery.query_type = newValue
        this.getList()
      }
    },
    deep: true,
    immediate: true
  }
},
data() {
    return {
        tableKey: 0,
        total: 0,
        listLoading: false, // 加载loading
        listQuery: {
            page_size: 50,
            page_no: 1,
            order_by: '',
            direction: '',
            query_type: ''
        }, // 搜索条件
        list: [],
        activeTableRow: {},
        fieldConf: {},
        slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
        shopList: [],
        quarterList: [
          { label: 'Q1', value: 1 },
          { label: 'Q2', value: 2 },
          { label: 'Q3', value: 3 },
          { label: 'Q4', value: 4 },
        ],
        halfYearList: [
          { label: 'H1', value: 1 },
          { label: 'H2', value: 2 },
        ],
    }
},
created() {
    // 获取信息
    this.getInfo();
},
methods:{
    getInfo() {
      GetShopByClearingShop({shop_type:'Cshop,Tmall',realizable_method:-1,is_kol_clearing:1}).then(response => {
        if (response.data.res_status_code == 0) {
        this.shopList = response.data.res_content;
        } else {
        this.$message({
            type: "error",
            message: response.data.res_message
        });
        }
      });
    },
    // 获取列表
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true
      if(this.listQuery.shop_nos){
        this.listQuery.shop_no = this.listQuery.shop_nos.join()
      }
      GetCshopSettleList({...this.listQuery, ...tableListQuery}).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf;
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields();
      this.handleFilter()
    },
        /**
     * @description: 总计
     * @param {type} 
     * @return {type} 
     */
    summaryMethod(param) {
        const {
            columns,
            data
        } = param;
        let sums = [];
        let values = {};
        values["total_bill_amount"] = data.map(item => Number(item["total_bill_amount"])); //成交金额 
        values["refund_amount"] = data.map(item => Number(item["refund_amount"])); // 售后退款
        values["kol_service_amount"] = data.map(item => Number(item["kol_service_amount"])); // kol服务费 
        columns.forEach((column, index) => {
            if(index === 0) {
                sums[index] = '合计';
                return;
            }
            switch(column.property) {
                case "total_bill_amount":
                  sums[index] = this.number_format(this.sum(values["total_bill_amount"]));
                break;
                default:
                break;
            }
            switch(column.property) {
                case "refund_amount":
                  sums[index] = this.number_format(this.sum(values["refund_amount"]));
                break;
                default:
                break;
            }
            switch(column.property) {
                case "kol_service_amount":
                    sums[index] = this.number_format(this.sum(values["kol_service_amount"]));
                break;
                default:
                break;
            }
            switch(column.property) {
                case "kol_percentage":
                  sums[index] = this.number_format((this.sum(values["kol_service_amount"]) / this.sum(values["total_bill_amount"])) * 100) + '%';
                break;
                default:
                break;
            }
        });
        
        return sums;
    },
    sum(val) {
        return val.reduce((prev, curr) => {
            const value = Number(curr);
                if (!isNaN(value)) {
                    return this.addClac(prev,curr);
                } else {
                    return prev;
                }
        }, 0);
    },
    addClac,
    number_format
}
}
</script>

<style lang="scss" scoped>
.filter-container {
  padding-bottom: 10px;
  margin-top: 10px;
}
</style>