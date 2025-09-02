// 完善直播间信息mks
<template>
     <el-dialog title="完善直播间信息" :close-on-click-modal="false" top="8vh" :visible.sync="dialogFormVisible" :append-to-body="true" width="800px">
        <el-form :model="ruleForm" ref="ruleForm" label-position="right" label-width="120px"> 
            <el-row :gutter="20">
                <el-col :span="12">
                    <el-form-item label="单次直播时长" prop="live_timespan_once">
                        <el-input v-trim v-model="ruleForm.live_timespan_once" type="text" placeholder="(选填)小时" style="width:90%;"></el-input>
                    </el-form-item> 
                </el-col>
                <el-col :span="12">
                    <el-form-item label="单周直播时长" prop="live_timespan_weekly">
                        <el-input v-trim v-model="ruleForm.live_timespan_weekly" type="text" placeholder="(选填)小时" style="width:90%;"></el-input>
                    </el-form-item> 
                </el-col>
                <el-col :span="12">
                    <el-form-item label="直播间风格" prop="live_style">
                        <el-input v-trim v-model="ruleForm.live_style" type="text" placeholder="(选填)描述" style="width:90%;"></el-input>
                    </el-form-item> 
                </el-col>
                <el-col :span="12">
                    <el-form-item label="直播口条质量" prop="enunciation">
                        <el-input v-trim v-model="ruleForm.enunciation" type="text" placeholder="(选填)描述" style="width:90%;"></el-input>
                    </el-form-item> 
                </el-col>
                <el-col :span="12">
                    <el-form-item label="直播助理质量" prop="assistant_style">
                        <el-input v-trim v-model="ruleForm.assistant_style" type="text" placeholder="(选填)描述" style="width:90%;"></el-input>
                    </el-form-item> 
                </el-col>
                <el-col :span="12">
                    <el-form-item label="主播类目爱好" prop="live_category_hobby">
                        <el-select filterable v-trim v-model="ruleForm.live_category_hobby" multiple style="width:90%;" clearable placeholder="(选填)">
                            <el-option v-for="item in labelList" :key="item.name" :label="item.name" :value="item.name">
                            </el-option>
                        </el-select>
                    </el-form-item> 
                </el-col>
                <el-col :span="12">
                    <el-form-item label="是否团队操作" prop="is_team">
                        <el-select filterable v-trim v-model="ruleForm.is_team" style="width:90%;" clearable placeholder="(选填)">
                            <el-option v-for="item in is_teamList" :key="item.value" :label="item.name" :value="item.value">
                            </el-option>
                        </el-select>
                    </el-form-item> 
                </el-col>
                <el-col :span="12">
                    <el-form-item label="私域流量规模" prop="private_zone">
                        <el-input v-trim v-model="ruleForm.private_zone" type="text" placeholder="(选填)" style="width:90%;"></el-input>
                    </el-form-item> 
                </el-col>
            </el-row> 
            <el-divider></el-divider>   
            <el-row :gutter="20"> 
                <el-col :span="12">
                    <el-form-item label="近3场直播平均在线人数" prop="last_uv">
                        <el-input v-trim v-model="ruleForm.last_uv" type="text" placeholder="(选填)数量" style="width:90%;"></el-input>
                    </el-form-item> 
                </el-col>
                <el-col :span="12">
                    <el-form-item label="近3场直播平均成交件数" prop="last_sales_volume">
                        <el-input v-trim v-model="ruleForm.last_sales_volume" type="text" placeholder="(选填)数量" style="width:90%;"></el-input>
                    </el-form-item> 
                </el-col>
                <el-col :span="12">
                    <el-form-item label="近3场直播平均退货件数" prop="last_refund_volume">
                        <el-input v-trim v-model="ruleForm.last_refund_volume" type="text" placeholder="(选填)数量" style="width:90%;"></el-input>
                    </el-form-item> 
                </el-col>
                <el-col :span="12">
                    <el-form-item label="近3场直播平均成交单价" prop="last_price">
                        <el-input v-trim v-model="ruleForm.last_price" type="text" placeholder="(选填)数量" style="width:90%;"></el-input>
                    </el-form-item> 
                </el-col>
            </el-row>
        </el-form> 
        <span slot="footer" class="dialog-footer">
            <el-button @click="dialogFormVisible = false">取 消</el-button>
            <el-button type="primary" @click="handleSure">保 存</el-button>
        </span>
    </el-dialog>
</template>


<script>
import Api from "@/api/mediaPromotion/newPromotionPlan"
import { GetBaseDataByCodetype } from "@/api/common"; // 公用接口
import waves from "@/directive/waves"; // Waves directive
export default {
    name:'LiveRoomInfo',
    directives: { waves },
    props:{
        liveObj:{
            type:Object,
            default:() => {}
        },
        indexData:{
            type:Number
        }
    },   
    created(){
        this.getInfo();
    },
    data(){
        return {
            dialogFormVisible:false,
            ruleForm:{
                live_timespan_once:'',
                live_timespan_weekly:'',
                live_style:'',
                enunciation:'',
                assistant_style:'',
                is_team:'',
                private_zone:'',
                last_uv:'',
                last_sales_volume:'',
                last_refund_volume:'',
                last_price:'',
                live_category_hobby:[], // 主播类目爱好
            },
            labelList:[], // 主播类目爱好
            is_teamList:[
                {
                    name:'否',
                    value:0
                },
                {
                    name:'是',
                    value:1
                },
            ], // 是否团队操作
        }
    },
    methods:{
        getInfo(){
            // 直播类目爱好
            GetBaseDataByCodetype({ codetype: "cele_label" }).then(
                response => {
                    if (response.data.res_status_code == 0) {
                        this.labelList = response.data.res_content;
                    } else {
                        this.$message({
                            type: "error",
                            message: response.data.res_message
                        });
                    }
                }
            );
        },
        handleOpen(){
            this.dialogFormVisible = true;
        },
        // 保存
        handleSure(){
            // 关闭直播弹窗，完善直播信息
            let ruleForm = JSON.parse(JSON.stringify(this.ruleForm));
            ruleForm.live_category_hobby = ruleForm.live_category_hobby.join(',');
            this.$emit('handleBackLiveInfo',ruleForm,this.indexData);
            this.dialogFormVisible = false;
        }
    },
    watch:{
        dialogFormVisible(newValue,oldValue){
            if(newValue){
                let obj = JSON.parse(JSON.stringify(this.liveObj)); 
                obj.live_category_hobby = obj.live_category_hobby ? obj.live_category_hobby.split(',') : [];
                this.ruleForm.live_timespan_once = obj.live_timespan_once || ''; // 单次直播时长
                this.ruleForm.live_timespan_weekly = obj.live_timespan_weekly || ''; // 单周直播时长
                this.ruleForm.live_style = obj.live_style || ''; // 直播间风格质量
                this.ruleForm.enunciation = obj.enunciation || ''; // 直播间口条质量
                this.ruleForm.assistant_style = obj.assistant_style || ''; // 直播间助理质量
                this.ruleForm.live_category_hobby = obj.live_category_hobby; // 直播间类目爱好
                this.ruleForm.is_team = obj.is_team; // 是否团队操作
                this.ruleForm.private_zone = obj.private_zone || ''; // 私域流量规模
                this.ruleForm.last_uv = obj.last_uv || ''; // 最近直播在线人数
                this.ruleForm.last_sales_volume = obj.last_sales_volume || ''; // 最近销量
                this.ruleForm.last_refund_volume = obj.last_refund_volume || ''; // 最近退货
                this.ruleForm.last_price = obj.last_price || ''; // 成交单价
            }
        }
    }
}
</script>

<style lang="scss" scoped>
    
</style>