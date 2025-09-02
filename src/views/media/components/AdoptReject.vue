<template>
    <div>
        <el-dialog title="驳回" :visible.sync="dialogVisibleReject" width="600px" :append-to-body="true">
            <el-form class="ruleFormReject" :model="ruleFormReject" ref="ruleFormReject" :rules="rulesReject" label-position="right" label-width="120px">
                <el-form-item label="驳回原因" prop="director_view">
                <el-input type="textarea" :rows="4" v-trim v-model="ruleFormReject.director_view"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisibleReject = false">取 消</el-button>
                <el-button type="primary" @click="handleDiaRejectSure">确定</el-button>
            </span>
            </el-dialog>
            <!-- 填写通过的备注 -->
        <el-dialog title="通过" :visible.sync="dialogVisibleRemark" width="600px" :append-to-body="true">
            <el-form class="ruleFormRemark" :model="ruleFormRemark" ref="ruleFormRemark" :rules="rulesRemark" label-position="right" label-width="120px">
                <el-form-item label="备注" prop="director_view">
                <el-input type="textarea" :rows="4" v-trim v-model="ruleFormRemark.director_view"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisibleRemark = false">取 消</el-button>
                <el-button type="primary" @click="handleDiaRemark">确定</el-button>
            </span>
        </el-dialog>
    </div>
</template>


<script>
import {
 AuditOneInPromotionApply, // kol审核驳回
} from "@/api/media";
import waves from "@/directive/waves"; // Waves directive
export default {
    name:'AdoptReject',
    directives: { waves },
    props:{
        apply_id:{
            type:[Number,String],
        },
        celebrity_id:{
            type:[Number,String],
        },
        price:{
            type:[String, Number],
        }
    },
    data(){
        return {
            dialogVisibleReject:false, // 驳回
            dialogVisibleRemark:false, // 审核通过
            ruleFormRemark: {
                director_view: "" // 通过的备注
            },
            rulesRemark: {},
            ruleFormReject: {
                director_view: "" // 驳回原因
            }, // 驳回
            rulesReject: {},
        }
    },
    methods:{
        // 打开驳回的弹框
        handleDiaOpenReject(){
            this.dialogVisibleReject = true;
            this.$nextTick(() => {
                this.$refs["ruleFormReject"].resetFields(); // 打开之前清空一次
            });
        },
        // 打开通过的弹框
        handleDiaOpenRemark(){
            this.dialogVisibleRemark = true;
        },
        // 驳回确定的接口
        handleDiaRejectSure(){
             this.$refs["ruleFormReject"].validate(valid => {
            if (valid) {
            this.$confirm("确定驳回吗?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning"
            })
                .then(() => {
                // this.getList();
                this.handleRejectAudit(
                    {
                    apply_id: this.apply_id,
                    celebrity_id: this.celebrity_id,
                    deleted: -1,
                    delete_view: this.ruleFormReject.director_view,
                    price: this.price
                    },
                    "驳回成功！"
                );
                })
                .catch(() => {
                this.$message({
                    type: "info",
                    message: "已取消驳回"
                });
                });
            } else {
                return false;
            }
        });
        },
        // 通过确定的接口
        handleDiaRemark(){
            this.$confirm("是否通过审核?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
        })
            .then(() => {
                this.handleRejectAudit(
                    {
                        apply_id: this.apply_id,
                        celebrity_id: this.celebrity_id,
                        deleted: 1,
                        delete_view: this.ruleFormRemark.director_view, // 备注信息
                        price: this.price
                    },
                    "审核成功！"
                );
            })
            .catch(() => {
                this.$message({
                    type: "info",
                    message: "已取消审核"
                });
            });
        },
        // 通过驳回的公用接口
        handleRejectAudit(obj, text) {
            AuditOneInPromotionApply(obj).then(res => {
                if (res.data.res_status_code == 0) {
                this.$message({
                    type: "success",
                    message: text
                });
                    let messageLevel = res.data.res_content;
                    this.dialogVisibleReject = false;
                    this.dialogVisibleRemark = false;
                    //!点击确定之后做的事情
                    this.$emit('handleEmitAuit',messageLevel)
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