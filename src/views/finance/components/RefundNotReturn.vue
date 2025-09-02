<template>
    <div>
        <div class="filter-container">
            <el-date-picker type="date" placeholder='开始时间' v-trim v-model='listQuery.Timeenter' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-date-picker type="date" placeholder='结束时间' v-trim v-model='listQuery.Timeout' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker> 
            <el-select v-trim v-model='listQuery.Warehousename' clearable filterable placeholder='选择仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
              <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
              </el-option>
            </el-select>   
            <el-select v-trim v-model='listQuery.Storename' clearable filterable placeholder='选择店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
              <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
              </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">查询</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" :disabled="disabledFlag" @click="handleDownload">导出</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row  @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='退换单号' sortable="custom" width="120" prop='refund_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.refund_no }}</span>
                </template>
            </el-table-column>
            <el-table-column label='店铺' sortable="custom" width="100" prop='shop_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='仓库' sortable="custom" width="100" prop='warehouse_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.warehouse_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='类型' sortable="custom" width="140" prop='type' align="center">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.type == 1">退款（未发货，退款申请）</el-tag>
                    <el-tag type="info" v-if="scope.row.type == 2">退货</el-tag>
                    <el-tag type="warning" v-if="scope.row.type == 3">换货</el-tag>
                    <el-tag type="success" v-if="scope.row.type == 4">退款不退货</el-tag>
                    <el-tag v-if="scope.row.type == 5">订单补款</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='建单者' sortable="custom" width="100" prop='creator_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.creator_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='平台退款单号' sortable="custom" width="140" prop='src_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.src_no }}</span>
                </template>
            </el-table-column>
            <el-table-column label='处理状态' sortable="custom" width="120" prop='process_status' align="center">
                <template slot-scope="scope">
                    <el-tag type="info" v-if="scope.row.process_status == 10">已取消</el-tag>
                    <el-tag v-if="scope.row.process_status == 20">待审核</el-tag>
                    <el-tag type="success" v-if="scope.row.process_status == 30">已同意</el-tag>
                    <el-tag type="danger" v-if="scope.row.process_status == 40">已拒绝</el-tag>
                    <el-tag v-if="scope.row.process_status == 50">待财审</el-tag>
                    <el-tag v-if="scope.row.process_status == 60">待收货</el-tag>
                    <el-tag type="warning" v-if="scope.row.process_status == 70">部分到货</el-tag>
                    <el-tag type="warning" v-if="scope.row.process_status == 80">待结算</el-tag>
                    <el-tag type="success" v-if="scope.row.process_status == 90">已完成</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='平台状态' sortable="custom" width="120" prop='status' align="center">
                <template slot-scope="scope">
                    <el-tag type="info" v-if="scope.row.status == 1">取消退款</el-tag>
                    <el-tag type="success" v-if="scope.row.status == 2">已申请退款</el-tag>
                    <el-tag type="warning" v-if="scope.row.status == 3">等待退货</el-tag>
                    <el-tag type="warning" v-if="scope.row.status == 4">等待收货</el-tag>
                    <el-tag type="success" v-if="scope.row.status == 5">退款成功</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='原始订单' sortable="custom" width="140" prop='tid' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.tid }}</span>
                </template>
            </el-table-column>
            <el-table-column label='系统订单' sortable="custom" width="120" prop='sales_tid' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.sales_tid }}</span>
                </template>
            </el-table-column>
            <el-table-column label='客户网名' sortable="custom" width="120" prop='buyer_nick' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.buyer_nick }}</span>
                </template>
            </el-table-column>
            <el-table-column label='姓名' sortable="custom" width="100" prop='customer_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.customer_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='支付账号' sortable="custom" width="140" prop='pay_account' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.pay_account }}</span>
                </template>
            </el-table-column>
            <el-table-column label='退货金额' sortable="custom" width="100" prop='direct_refund_amount' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.direct_refund_amount) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='实际应退金额' sortable="custom" width="120" prop='actual_refund_amount' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.actual_refund_amount) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='已退款' sortable="custom" width="100" prop='paid' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.paid) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='邮费' sortable="custom" width="100" prop='post_amount' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.post_amount) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='退款完成时间' sortable="custom" width="160" prop='modified' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.modified) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='退款原因' sortable="custom" width="140" prop='reason' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.reason }}</span>
                </template>
            </el-table-column>
            <el-table-column label='备注' sortable="custom" width="140" prop='remark' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.remark }}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>

<script>
import {
    GetShopList,
    GetWarehouseList
}from "@/api/common"
import {GetSalesByCondition} from "@/api/finance"
import waves from "@/directive/waves"; // Waves directive
import { parseTime,amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
    name:'RefundNotReturn',
    components: { Pagination },
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data(){
        return {
            tableKey: 0,
            total: 0,
            listLoading: true, //加载loading
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
            }, //搜索条件
            list: [],
            warehouseList:[], // 仓库
            shopList:[], // 店铺
            disabledFlag:false,
        }
    },
    created(){
        this.getList();
        this.getInfo();
    },
    methods:{
        parseTime,
        amountFormat,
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
        getInfo(){
            GetShopList().then(res =>{
                if(res.data.res_status_code == 0){
                    this.shopList = res.data.res_content;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
            GetWarehouseList().then(res =>{
                if(res.data.res_status_code == 0){
                    this.warehouseList = res.data.res_content;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        getList(){
            this.listLoading = true;
            GetSalesByCondition(this.listQuery).then(res => {
                this.listLoading = false;
                if (res.data.res_status_code == 0) {
                this.list = res.data.res_content.data_list;
                this.total = res.data.res_content.total_count;
                if (this.$refs.table) { 
                    this.$refs.table.bodyWrapper.scrollTop = 0;
                }
                } else {
                this.$message({
                    type: "error",
                    message: res.data.res_message
                });
                }
            });
        },
        handleFilter(){
            this.getList();
        },
        handleDownload(){
            this.disabledFlag = true;
            let listQuery=Object.assign({},this.listQuery)
            listQuery.export_excel = 1
            GetSalesByCondition(listQuery).then(res => {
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
        } 
    }
}
</script>

<style scoped>
    
</style>