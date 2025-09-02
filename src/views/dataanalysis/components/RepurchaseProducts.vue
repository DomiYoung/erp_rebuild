<template>
    <div>
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.shop_no' filterable placeholder='店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
            </el-select>
            <el-date-picker value-format="yyyy-MM-dd" v-trim v-model="listQuery.time" style="width: 330px;vertical-align: middle;margin-bottom: 10px;" type="daterange" @keyup.enter.native="handleFilter" @change="handleFilter" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期">
            </el-date-picker>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading"  :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row  style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='商品编码' width="200"  prop='goods_no' sortable align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_no }}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品名称' min-width="200"  prop='goods_name' sortable align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='复购次数' width="200"  prop='repurchase_num' sortable align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.repurchase_num }}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

    </div>
</template>


<script>
import {
    GetShopList,
}from "@/api/common"
import {
GetRepurchaseGoodsList, // 复购产品
}from "@/api/dataanalysis"
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
    name:'RepurchaseProducts',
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
            activeTableRow: {},
            tableKey: 0,
            total: 0,
            listLoading: true, //加载loading
            listQuery:{
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
            },
            list: [],
            shopList:[],
        }
    },
    async created() {
        await this.getInfo();
        this.getList();
    },
    methods:{
        parseTime,
        amountFormat, 
        handleFilter(){
            this.listQuery.page_no = 1;
            this.getList();
        },
        async getInfo(){
            await GetShopList().then(res => {
                if(res.data.res_status_code == 0){
                    this.shopList = res.data.res_content;
                    this.$set(this.listQuery,'shop_no',this.shopList[0].shop_no);
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        getList(){
            let listQuery = Object.assign({},this.listQuery);
            if(listQuery.time && listQuery.time.length > 0){
                listQuery.start_time = listQuery.time[0];
                listQuery.end_time = listQuery.time[1];
            }else{
                listQuery.start_time = '';
                listQuery.end_time = '';
            }
            this.listLoading = true;
            GetRepurchaseGoodsList(listQuery).then(res => {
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
        
    }
}
</script>


<style scoped>
    
</style>