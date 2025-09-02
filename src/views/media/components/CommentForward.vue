<template>
    <div>
         <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
             <el-table-column label='红人微博id' sortable="custom" width="140" prop='hongren_id' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.hongren_id }}</span>
                </template>
             </el-table-column>
             <el-table-column label='红人微博名' sortable="custom" width="140" prop='hongren_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.hongren_name }}</span>
                </template>
             </el-table-column>
             <el-table-column label='微博主题' sortable="custom" :show-overflow-tooltip="true" min-width="260" prop='weibo_title' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.weibo_title }}</span>
                </template>
             </el-table-column>
             <el-table-column label='用户名' sortable="custom" width="120" prop='follower_user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.follower_user_name }}</span>
                </template>
             </el-table-column>
             <el-table-column label='用户转发内容' sortable="custom" :show-overflow-tooltip="true" width="180" prop='follower_text' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.follower_text }}</span>
                </template>
             </el-table-column>
             <el-table-column label='用户转发时间' sortable="custom" width="180" prop='follower_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.follower_time) }}</span>
                </template>
             </el-table-column>
             <el-table-column label='粉丝数' sortable="custom" width="100" prop='fans_num' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.fans_num }}</span>
                </template>
             </el-table-column>
             <el-table-column label='关注数' sortable="custom" width="100" prop='gz_num' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.gz_num }}</span>
                </template>
             </el-table-column>
             <el-table-column label='微博数' sortable="custom" width="100" prop='weibo_num' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.weibo_num }}</span>
                </template>
             </el-table-column>
         </el-table>  
         <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />  
    </div>
</template>

<script>
import { 
         GetWeiboInstanceAllDetailData 
} from "@/api/media";
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
    name:'commentForward',
    components: { Pagination },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
        follower_type:{
            type: String
        },
        id:{
            type: Number
        }
    },
    created(){
        this.getList();
    },
    data(){
        return{
            tableKey: 0,
            total: 0,
            listLoading: false, //加载loading
            list:[], 
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: ""
            }, //搜索条件 
        }
    },
    methods:{
        parseTime,
        amountFormat,
        getList(){
            this.listLoading = true;
            GetWeiboInstanceAllDetailData({
                ...this.listQuery,
                follower_type:this.follower_type,
                id:this.id
            }).then(response => {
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
    }
}
</script>
<style scoped>
    
</style>