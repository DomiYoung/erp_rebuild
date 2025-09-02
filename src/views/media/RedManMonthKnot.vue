<template>
    <div class="app-container">
        <div class="filter-container">  
           <el-select v-trim v-model='listQuery.hr_id' clearable filterable placeholder='红人' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in redList" :key="item.id" :label="item.nick_name" :value="item.id">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.clearing_type'  filterable placeholder='结算方式' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in clearing_typeList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-date-picker type="month" placeholder='结算月份' v-trim v-model='listQuery.clearing_month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-select v-trim v-model='listQuery.month_range'  filterable placeholder='月范围' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in month_rangeList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.is_pay_hr' clearable filterable placeholder='结算状态（是否KOL付款）' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in is_pay_hrList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" @row-contextmenu="openMenu" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" show-summary :summary-method="getSummaries" header-cell-class-name="headerstyle">
            <el-table-column label='红人昵称' sortable="custom" prop='nick_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.nick_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='结算月份' sortable="custom" prop='clearing_month' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.clearing_month }}</span>
                </template>
            </el-table-column>
            <el-table-column label='推广单金额' sortable="custom" prop='contract_amount' align="right">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.contract_amount) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='红人收益' sortable="custom" prop='hr_share_amount' align="right">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.hr_share_amount) }}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item  size="mini" icon="el-icon-edit-outline" @click.native="handleDetail(activeTableRow)">
                    <span>详细</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
    </div>  
</template>



<script>
import {
    GetCelebrityByCondition,

} from '@/api/common'
import { 
    GetHrMonthListByCondition,
} from '@/api/media'
import waves from "@/directive/waves"; // Waves directive
import { parseTime,amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Log from "@/components/Log";
import UploadFile from "@/components/UploadFile";
export default {
    name: "redManMonthKnot",
    components: { Pagination,Contextmenu,Log,UploadFile },
    directives: { waves },
    data(){
        return {
            activeTableRow:{},
            tableKey: 0,
            total: 0,
            listLoading: true, //加载loading
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
                clearing_type:'1',
                month_range:'1'
            }, //搜索条件
            height:700,
            list: [],
            sum_data:{},
            redList:[],
            clearing_typeList:[
                {
                    label:'按广告投放日期',
                    value:'1'
                },
                {
                    label:'按广告主打款日期',
                    value:'2'
                },

            ],
            month_rangeList:[
               {
                    label:'自然月',
                    value:'1'
                },
                {
                    label:'至15日',
                    value:'2'
                }, 
            ],
            is_pay_hrList:[
                {
                    label:'已付款',
                    value:'Y'
                },
                {
                    label:'部分付款',
                    value:'P'
                },  
                {
                    label:'未付款',
                    value:'N'
                },  
            ],
        }
    },
    created(){
        this.getInfo();
        if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
            this.listQuery = JSON.parse(sessionStorage.getItem(this.$route.name));
        }
        this.getList();
        
    },
    mounted() {
        this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
            this.$refs.menu.closeMenu();
        });
    },
    methods:{
        parseTime,
        amountFormat,
        getInfo(){
        // 红人
            GetCelebrityByCondition({
                is_hr_account: "Y"
            }).then(res => {
                if (res.data.res_status_code == 0) {
                this.redList = res.data.res_content;
                } else {
                this.$message({
                    type: "error",
                    message: res.data.res_message
                });
                }
            });
        },
        handleFilter(){
            this.listQuery.page_no = 1;
            this.getList();
        },
        getList(){
            this.listLoading = true;
            sessionStorage.setItem(this.$route.name, JSON.stringify(this.listQuery));
            let params = Object.assign({},this.listQuery);
            GetHrMonthListByCondition(params).then(res => {
                this.listLoading = false;
                if(res.data.res_status_code == 0){
                    this.list = res.data.res_content.data_list;
                    this.total = res.data.res_content.total_count;
                    this.sum_data = res.data.res_content.sum_data;
                    if (this.$refs.table) {
                        this.$refs.table.bodyWrapper.scrollTop = 0;
                    }
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        handleDetail(row){
            let dObj = {};
            dObj.nick_name = row.nick_name;
            dObj.hr_id = row.hr_id || '';
            dObj.clearing_type = this.listQuery.clearing_type || '';
            dObj.clearing_month = row.clearing_month;
            dObj.month_range = this.listQuery.month_range || '';
            dObj.is_pay_hr = this.listQuery.is_pay_hr || '';
            this.$store.dispatch("delView", this.$route);
            this.$router.push({
                name: "redManMonthDetail",
                query: {
                    t: +new Date(), //保证每次点击路由的query项都是不一样的，确保会重新刷新view
                    parent_t: this.$route.query.t,
                    dObj:dObj,
                }
            });
        },
        getSummaries(param) {
            const { columns, data } = param;
            const sums = [];
            columns.forEach((column, index) => {
                if (index === 0) {
                sums[index] = "合计：";
                return;
                }
                if (column.property == "contract_amount") {
                sums[index] = this.amountFormat(this.sum_data.total_contract_amount);
                } else if (column.property == "hr_share_amount") {
                sums[index] = this.amountFormat(this.sum_data.total_hr_share_amount);
                }
            });

            return sums;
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
        openMenu(row, column, event) {
            this.$refs.menu.openMenu(row, column, event);
            this.activeTableRow = row;
        },

    }
}
</script>

<style scoped>
    
</style>