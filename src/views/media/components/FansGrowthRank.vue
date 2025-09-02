<template>
    <div class="app-container">
        <div class="filter-container">
            <el-row>
                <span class="filter-item">日期：</span>
                <el-date-picker
                    style="width: 200px;" 
                    class="filter-item"
                    v-trim v-model="listQuery.start_date"
                    type="date"
                    placeholder="开始日期">
                </el-date-picker>
                <el-date-picker
                    style="width: 200px;" 
                    class="filter-item"
                    v-trim v-model="listQuery.end_date"
                    type="date"
                    placeholder="结束日期">
                </el-date-picker>
                <el-button type="primary" class="filter-item" @click="handleRefresh">刷新</el-button>
            </el-row>    
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='微博名称' sortable="custom" prop='nick_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.nick_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='粉丝增长量' sortable="custom" prop='fans_count' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.fans_count }}</span>
                </template>
            </el-table-column>
            <el-table-column label='录入时间' sortable="custom" prop='create_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.create_time) }}</span>
                </template>
            </el-table-column>
        </el-table>
    </div>
</template>

<script>
import {
    GetPlatformDataByCondition
} from "@/api/media";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
    name: "FansGrowthRank",
    components: { Pagination },
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data(){
        return{
            tableKey: 0,
            listLoading: false, //加载loading
            listQuery:{
              start_date:'',
              end_date:''   
            },
            list: [],
        }
    },
    created(){
        this.getCurrentMonthFirst();
        this.getCurrentMonthLast();
    },
    methods:{
        parseTime,
        handleRefresh(){
            this.getList();
        },
        getList(){
            this.listLoading = true;
            let {
                start_date,
                end_date 
            } = this.listQuery
            GetPlatformDataByCondition({
                type:2,
                platform:'wb',
                start_date,
                end_date
            }).then(response => {
                this.listLoading = false;
                if (response.data.res_status_code == 0) {
                    this.list = response.data.res_content.platform_data;
                } else {
                    this.$message({
                        type: "error",
                        message: response.data.res_message
                    });
                }
            })   
        },
        // 排序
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
        getCurrentMonthFirst () {
            var date = new Date()
            date.setDate(1)
            var month = parseInt(date.getMonth() + 1)
            var day = date.getDate()
            if (month < 10)  month = '0' + month
            if (day < 10)  day = '0' + day
            this.listQuery.start_date = date.getFullYear() + '-' + month + '-' + day
        },
        getCurrentMonthLast () {
            var date = new Date()
            var month = parseInt(date.getMonth() + 1)
            var day = date.getDate();
            if (month < 10)  month = '0' + month
            if (day < 10)  day = '0' + day
            this.listQuery.end_date = date.getFullYear() + '-' + month + '-' + day
        },
    }
}
</script>