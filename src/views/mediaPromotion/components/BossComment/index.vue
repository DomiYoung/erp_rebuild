<template>
    <el-dialog title="评论" :close-on-click-modal="true" :visible.sync="dialogFormVisible"  :append-to-body="true" width="500px">  
        <el-form :model="ruleForm" ref="ruleForm" label-width="30px" class="demo-ruleForm">
            <el-form-item label="" :rules="[{ required: true, message: '请输入评论', trigger: 'blur' }]" prop="comment">
                <el-input type="textarea" :rows="3" v-trim v-model="ruleForm.comment" placeholder="输入评论"></el-input>
            </el-form-item> 
        </el-form>
        <span slot="footer" class="dialog-footer">
            <div>
                <el-button @click="dialogFormVisible = false">取 消</el-button>
                <el-button type="primary" :loading="saveLoading" @click="handleSure">确 定</el-button>
            </div>
        </span>
    </el-dialog>
</template>


<script>
import waves from "@/directive/waves"; // Waves directive
import Api from "@/api/mediaPromotion/promotionSchemeList";
export default {
    name:'BossComment',
    directives: { waves },
    props:{
        package_id:{
            type:[String,Number]
        },
        package_list:{
            type:Array,
            default:() => []
        },
        celeb_id:{
            type:[String,Number]
        }
    },
    data(){
        return {
            dialogFormVisible:false,
            ruleForm:{
                comment:''
            },
            saveLoading:false,
        }
    },
    methods:{
        handleOpen(){
            this.dialogFormVisible = true;
            this.$nextTick(() => {
                this.$refs['ruleForm'].resetFields();
            })
        },
        handleSure(){
            this.$refs['ruleForm'].validate((valid) => {
                if (valid) {
                    this.saveLoading = true;    
                    Api.AddCommentToApprove({
                    package_id:this.package_id,
                    comment:this.ruleForm.comment,
                    package_list:this.package_list,
                    celeb_id:this.celeb_id
                    }).then(res => {
                        this.saveLoading = false;
                        if(res.data.res_status_code == 0){
                            this.$message({
                                type:'success',
                                message:'评论成功'
                            })
                            let data = res.data.res_content; 
                            this.dialogFormVisible = false;
                            this.$emit('handleUpdateList',data);
                        }else{
                            this.$message({
                                type:'error',
                                message:res.data.res_message
                            })
                        }
                    })
                } else {
                    return false;
                }
            });
        },
    }
}
</script>