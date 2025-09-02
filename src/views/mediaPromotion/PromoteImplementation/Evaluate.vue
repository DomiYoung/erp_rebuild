<template>
<!-- 评价 -->   
    <el-dialog title="评论" :visible.sync="dialogFormVisible" :append-to-body="true" width="800px">
            <el-form ref="send" :model="formdata" label-position="right" label-width="130px">
                <el-row>
                    <el-col :span="12">
                        <!-- :disabled="checkPermissionByMeta('brandpromotion_comment',this.$route.meta.page_functions)=='9'?false:true" -->
                        <el-form-item label="媒介专员打分" prop="media_person_score">
                            <el-rate  v-trim v-model="formdata.media_person_score"></el-rate>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <!-- :disabled="checkPermissionByMeta('brandpromotion_comment',this.$route.meta.page_functions)=='9'?false:true" -->
                        <el-form-item label="媒介专员评论" prop="media_person_comment">
                            <el-input type="textarea" placeholder="媒介专员评论"  v-trim v-model="formdata.media_person_comment">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <!-- :disabled="checkPermissionByMeta('BrandManager_operator_comment',this.$route.meta.page_functions)=='9'?false:true" -->
                        <el-form-item label="店长/品牌经理打分" prop="manager_score">
                            <el-rate  v-trim v-model="formdata.manager_score"></el-rate>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <!-- :disabled="checkPermissionByMeta('BrandManager_operator_comment',this.$route.meta.page_functions)=='9'?false:true" -->
                        <el-form-item label="店长/品牌经理评论" prop="manager_comment">
                            <el-input type="textarea" placeholder="店长评论"  v-trim v-model="formdata.manager_comment">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <!-- :disabled="checkPermissionByMeta('BrandManager_operator_comment',this.$route.meta.page_functions)=='9'?false:true" -->
                        <el-form-item label="ROI" prop="roi">
                            <el-input  type="text" placeholder="ROI"  v-trim v-model="formdata.roi">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <!-- :disabled="checkPermissionByMeta('data_steward_comment',this.$route.meta.page_functions)=='9'?false:true" -->
                        <el-form-item label="3天UV" prop="uv_3d">
                            <el-input  type="text" placeholder="3天UV"  v-trim v-model="formdata.uv_3d">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <!-- :disabled="checkPermissionByMeta('data_steward_comment',this.$route.meta.page_functions)=='9'?false:true" -->
                        <el-form-item label="3小时UV" prop="uv_3h">
                            <el-input  type="text" placeholder="3小时UV"  v-trim v-model="formdata.uv_3h">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <!-- :disabled="checkPermissionByMeta('data_steward_comment',this.$route.meta.page_functions)=='9'?false:true" -->
                        <el-form-item label="1天UV" prop="uv_1d">
                            <el-input  type="text" placeholder="1天UV"  v-trim v-model="formdata.uv_1d">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <!-- :disabled="checkPermissionByMeta('data_steward_comment',this.$route.meta.page_functions)=='9'?false:true" -->
                        <el-form-item label="数据专员评分" prop="data_person_score">
                            <el-rate   v-trim v-model="formdata.data_person_score"></el-rate>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <!-- :disabled="checkPermissionByMeta('data_steward_comment',this.$route.meta.page_functions)=='9'?false:true" -->
                        <el-form-item label="数据专员评论" prop="data_person_comment">
                            <el-input  type="textarea" placeholder="数据专员评论"  v-trim v-model="formdata.data_person_comment">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <!-- :disabled="checkPermissionByMeta('promotion_master_comment',this.$route.meta.page_functions)=='9'?false:true" -->
                        <el-form-item label="主管评分" prop="director_person_score">
                            <el-rate  v-trim v-model="formdata.director_person_score"></el-rate>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <!-- :disabled="checkPermissionByMeta('promotion_master_comment',this.$route.meta.page_functions)=='9'?false:true" -->
                        <el-form-item label="主管评论" prop="director_person_comment">
                            <el-input type="textarea" placeholder="主管评论"  v-trim v-model="formdata.director_person_comment">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible=false">取消</el-button>
                <el-button type="primary " @click="submitApply()">确定</el-button>
            </div>
        </el-dialog>

</template>

<script>
import Api from "@/api/mediaPromotion/promoteImplementation"
import waves from "@/directive/waves"; // Waves directive
import UploadFile from "@/components/UploadFile";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
    name:'Evaluate',
    components: { 
      UploadFile 
    },
    directives: { waves },
    props:{
        arrList:{
            type:Array,
            default:()=>[]
        }
    },
    data(){
        return {
            dialogFormVisible: false,
            formdata: {},
        }
    },
    methods:{
        checkPermissionByMeta,
        // 打开弹框
        handleOpen(){
            this.dialogFormVisible = true;
        },
        // 获取评价数据
        handleGetCommentsData(){
            let package_id = this.arrList[0].package_id;
            Api.GetWorkComment({
                package_id
            }).then(res => {
                if(res.data.res_status_code == 0){
                    this.formdata = res.data.res_content;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        // 评价确定 
        submitApply(){
            let package_id = this.arrList[0].package_id;
            Api.WorkComment({
                package_id,
                ...this.formdata
            }).then(response => {
                if (response.data.res_status_code == 0) {
                    this.$message({
                        type:'success',
                        message:'评价成功'
                    })    
                    this.dialogFormVisible = false;
                    this.$emit('handleEmitList');
                } else {
                    this.$message({
                        type: "error",
                        message: response.data.res_message
                    });
                }
            });
        },
    },
    watch:{
        dialogFormVisible(newValue,oldValue){
            if(newValue){
               this.handleGetCommentsData();
            }   
        }
    }
}
</script>

<style scoped>
    
</style>