<template>
    <div>
        <div class="repairList" v-for="item in list" :key="item.id">
            <div>   
                <span>{{item.user_name}}：{{item.comment}}</span>
                <span style="color:blue;font-size:12px;cursor:pointer;" @click="replyComment(item.id)">回复</span>
            </div>
            <div v-if="item.child_comment_list!==null && item.child_comment_list.length > 0">
                <RepairList @handleEmitDetail="handleEmitDetail" :id="id" :list="item.child_comment_list"></RepairList>
            </div>
        </div>
        <!-- 回复评论 -->
        <el-dialog title="回复" :close-on-click-modal="false" :visible.sync="dialogVisibleReply" width="600px" top="5vh" :append-to-body="true">
            <el-form class="ruleForm" :model="formdataReply" ref="formdataReply" :rules="rulesReply" label-position="right" label-width="130px">
                <el-form-item label="回复" prop="comment">
                    <el-input :rows="3" type="textarea" placeholder="请输入回复内容" v-trim v-model="formdataReply.comment" style="width:90%;"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisibleReply = false">取 消</el-button>
                <el-button type="primary" @click="handleSaveReply">确 定</el-button>
            </span>
        </el-dialog>
    </div>
    
</template>

<script>
import { ReplyComment } from "@/api/systemOperation";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import RepairList from "./RepairList";
export default {
    name:'RepairList',
    components: {RepairList},
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
        list:{
            type:Array
        },
        id:{
            type:Number
        }
    },
    data(){
        return {
            dialogVisibleReply:false, // 回复
            formdataReply:{
                comment:''
            },
            rulesReply:{
                comment:[{ required: true, message: '请输入回复内容', trigger: 'blur' }],
            },
            father_comment_id:null,

        }
    },
    methods:{
        // 回复按钮
        replyComment(id){
            this.dialogVisibleReply = true;
            this.$nextTick(() => {
                this.$refs['formdataReply'].resetFields();
                this.father_comment_id = id;
            })
        },
        // 回复确定时间
        handleSaveReply(){
            this.$refs['formdataReply'].validate((valid) => {
                if (valid) {
                  ReplyComment({
                     comment:this.formdataReply.comment,
                     problem_id:this.id,
                     father_comment_id:this.father_comment_id
                  }).then(res => {
                      if(res.data.res_status_code == 0){
                        this.$message({
                            type: "success",
                            message: '回复成功！'
                        });
                        this.dialogVisibleReply = false;
                        // 重新刷新
                        this.$emit('handleEmitDetail');
                      }else{
                        this.$message({
                            type: "error",
                            message: res.data.res_message
                        });  
                      }
                  })
                }else{
                   return false; 
                }
            })
        },
        // 不停得emit，直到返回到最终得层级
        handleEmitDetail(){
            this.$emit('handleEmitDetail');
        }
    }
}
</script>

<style scoped>
    .repairList{
       margin:15px 0 15px 20px; 
    }
</style>