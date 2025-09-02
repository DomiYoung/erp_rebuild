<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-11-16 17:00:56
 * @LastEditors: etong
 * @LastEditTime: 2020-11-16 17:13:55
-->
<template>
    <!-- 审核日志 mks-->
        <el-dialog
            :title="'审批记录—'+work_nos"
            :visible.sync="dialogVisible"
            width="800"
            top="5vh"
            :append-to-body="true"
            >
            <el-table v-loading="listLoading" :height="600" :key="0" ref="table" :data="list" fit highlight-current-row style="width:100%;">
                <el-table-column label='操作人' width="220" prop='user_name' align="left">
                    <template slot-scope="scope">
                        {{scope.row.user_name}}<br/>
                        {{parseTime(scope.row.approve_time)}}
                    </template>
                </el-table-column>
                <el-table-column label='操作' min-width="200" prop='result' align="left">
                    <template slot-scope="scope">
                        {{scope.row.remark}}
                    </template>
                </el-table-column>
            </el-table>
        </el-dialog>
</template>



<script>
import Api from "@/api/mediaPromotion/promoteImplementation"
import { parseTime, amountFormat } from "@/utils/index";
export default {
    name:'OperationLog',
    props:{
        package_id:{
            type:[String,Number]
        }
    },
    data(){
        return{
            dialogVisible:false,
            listLoading:false,
            total:0,
            list:[],
            work_nos:'', // 推广号
        }
    },
    methods:{
        parseTime,
        amountFormat,
        handleOpen(){
            this.dialogVisible = true;
        },
        getList(){
            this.listLoading = true;
            Api.GetApproveRecord({
                package_id:this.package_id
            }).then(res => {
                this.listLoading = false;
                if(res.data.res_status_code == 0){
                    let data = res.data.res_content;
                    this.list = data.record_list || [];
                    this.work_nos = data.work_nos;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
    },
    watch:{
        dialogVisible(newValue,oldValue){
            if(newValue){
                this.getList();
            }   
        }
    }
}
</script>


<style scoped>
    
</style>