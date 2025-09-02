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
             <el-table-column label='入库单号' sortable="custom" width="100" prop='order_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.order_no }}</span>
                </template>
             </el-table-column>
             <el-table-column label='入库状态' sortable="custom" width="100" prop='status' align="center">
                <template slot-scope="scope">
                    <el-tag type="info" v-if="scope.row.status == 10">已取消</el-tag>
                    <el-tag type="warning" v-if="scope.row.status == 30">待审核</el-tag>
                    <el-tag type="warning" v-if="scope.row.status == 60">退款不退货</el-tag>
                    <el-tag type="success" v-if="scope.row.status == 80">已完成</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='商家编码' sortable="custom" width="120" prop='spec_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.spec_no }}</span>
                </template>
             </el-table-column>
            <el-table-column label='货品编码' sortable="custom" width="120" prop='spec_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.spec_no }}</span>
                </template>
            </el-table-column>
            <el-table-column label='货品名称' sortable="custom" width="180" prop='goods_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='规格名称' sortable="custom" width="120" prop='spec_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.spec_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='规格码' sortable="custom" width="120" prop='spec_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.spec_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='品牌' sortable="custom" width="120" prop='brand_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.brand_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='分类' sortable="custom" width="100" prop='class_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.class_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='退货量' sortable="custom" width="100" prop='right_num' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.right_num }}</span>
                </template>
            </el-table-column>
            <el-table-column label='入库仓库' sortable="custom" width="120" prop='warehouse_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.warehouse_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='仓库编码' sortable="custom" width="100" prop='u8_code' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.u8_code }}</span>
                </template>
            </el-table-column>
            <el-table-column label='入库量负数' sortable="custom" width="100" prop='right_num' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.right_num }}</span>
                </template>
            </el-table-column>
            <el-table-column label='入库金额负数' sortable="custom" width="120" prop='tax_amount' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.tax_amount }}</span>
                </template>
            </el-table-column>
            <el-table-column label='入库金额负(原币)' sortable="custom" width="130" prop='tax_num' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.tax_num }}</span>
                </template>
            </el-table-column>
            <el-table-column label='入库量' sortable="custom" width="100" prop='goods_count' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_count }}</span>
                </template>
            </el-table-column>
            <el-table-column label='币种' sortable="custom" width="100" prop='currency_code' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.currency_code }}</span>
                </template>
            </el-table-column>
            <el-table-column label='原币单价' sortable="custom" width="100" prop='currency_price' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.currency_price) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='单价' sortable="custom" width="100" prop='src_price' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.src_price) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='入库总额' sortable="custom" width="100" prop='tax_amount' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.src_price) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='入库批次' sortable="custom" width="100" prop='batch_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.batch_no }}</span>
                </template>
            </el-table-column>
            <el-table-column label='退换单号' sortable="custom" width="100" prop='src_order_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.src_order_no }}</span>
                </template>
            </el-table-column>
            <el-table-column label='退换单状态' sortable="custom" width="100" prop='int_process_status' align="center">
                <template slot-scope="scope">
                    <el-tag type="info" v-if="scope.row.int_process_status == 10">已取消</el-tag>
                    <el-tag v-if="scope.row.int_process_status == 20">待审核</el-tag>
                    <el-tag type="success" v-if="scope.row.int_process_status == 30">已同意</el-tag>
                    <el-tag type="danger" v-if="scope.row.int_process_status == 40">已拒绝</el-tag>
                    <el-tag v-if="scope.row.int_process_status == 50">待财审</el-tag>
                    <el-tag v-if="scope.row.int_process_status == 60">待收货</el-tag>
                    <el-tag type="warning" v-if="scope.row.int_process_status == 70">部分到货</el-tag>
                    <el-tag type="warning" v-if="scope.row.int_process_status == 80">待结算</el-tag>
                    <el-tag type="success" v-if="scope.row.int_process_status == 90">已完成</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='来源订单号' sortable="custom" width="120" prop='sales_tid' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.sales_tid }}</span>
                </template>
            </el-table-column>
            <el-table-column label='客户网名' sortable="custom" width="100" prop='buyer_nick' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.buyer_nick }}</span>
                </template>
            </el-table-column>
            <el-table-column label='收件人姓名' sortable="custom" width="100" prop='receiver_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.receiver_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='店铺' sortable="custom" width="130" prop='shop_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='退换原因' sortable="custom" width="130" prop='reason' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.reason }}</span>
                </template>
            </el-table-column>
            <el-table-column label='建单时间' sortable="custom" width="140" prop='created_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.created_time) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='汇率' sortable="custom" width="100" prop='rate' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.rate }}</span>
                </template>
            </el-table-column>
            <el-table-column label='客户编码' sortable="custom" width="100" prop='mapping_type' align="center">
                <template slot-scope="scope">
                    <el-tag  v-if="scope.row.mapping_type == 0">客户编码对照</el-tag>
                    <el-tag type="warning" v-if="scope.row.mapping_type == 1">仓库编码对照</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='部门编码' sortable="custom" width="100" prop='u8_department_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.u8_department_name }}</span>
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
import {GetTabrkthByCondition} from "@/api/finance"
import waves from "@/directive/waves"; // Waves directive
import { parseTime,amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
    name:'ReturnStorage',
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
            GetTabrkthByCondition(this.listQuery).then(res => {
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
            let listQuery = Object.assign({},this.listQuery)
            listQuery.export_excel = 1
            GetTabrkthByCondition(listQuery).then(res => {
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