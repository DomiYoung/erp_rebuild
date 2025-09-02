<template>
    <div>
        <el-dialog title="操作记录" :visible.sync="dialogVisibleKolSimple" width="950px" :append-to-body="true">
            <el-table v-loading="listLoadingKolSimple" stripe :key="1" :data="listKolSimple" border fit highlight-current-row style="width: 100%;" height="400">
                <el-table-column label="序号" type="index" prop="id" align="center">
                </el-table-column>
                <el-table-column label="红人名称" width="120" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.nick_name}}</span>
                </template>
                </el-table-column>
                <el-table-column label="操作" align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.option_log}}</span>
                </template>
                </el-table-column>
                <el-table-column label="操作时间" width="150" align="center" prop="create_time">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.create_time) }}</span>
                </template>
                </el-table-column>
                <el-table-column label="操作员" width="100" align="center" prop="create_user_name">
                <template slot-scope="scope">
                    <span>{{ scope.row.create_user_name}}</span>
                </template>
                </el-table-column>
            </el-table>
        </el-dialog>    
    </div>
</template>

<script>
import {
   GetOperationHistoryList, // 单个kol审核日志
} from "@/api/media";
import { GetBaseDataByCodetype } from "@/api/common";
import { parseTime, amountFormat } from "@/utils/index";
import waves from "@/directive/waves"; // Waves directive
export default {
    name:'AuditLogRecond',
    directives: { waves },
    props:{},
    data(){
        return {
            dialogVisibleKolSimple:false,
            listLoadingKolSimple:false, 
            listKolSimple:[],
        }
    },
    methods:{
       parseTime,
       amountFormat,
       // 打开审核记录的弹窗
       handleDiaOpenLog(row){
           this.dialogVisibleKolSimple = true;
           this.handleKolSimple(row);
       },
       handleKolSimple(row) {
        this.listLoadingKolSimple = true;
        // 日志接口
        GetOperationHistoryList({
            apply_id: row.apply_id,
            celebrity_id: row.celebrity_id,
            order_by: "create_time",
            direction: "desc"
        }).then(res => {
            this.listLoadingKolSimple = false;
            if (res.data.res_status_code == 0) {
                this.listKolSimple = res.data.res_content.data_list;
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