<template>
    <div>
        <el-dialog :title="`直播效果——${messageId}+${messageInfo}`" :close-on-click-modal="false" :visible.sync="dialogVisibleLive" top="2vh" width="1200px" :append-to-body="true">
            <el-row>
                <span>推广号：</span><span>{{ruleForm.apply_no}}</span>
            </el-row> 
            <el-form class="ruleForm" style="margin-top:20px;" :model="ruleForm" ref="ruleForm" label-position="right" label-width="100px">  
                <el-row :gutter="15">
                    <el-col :span="12">
                        <el-form-item label="主播" prop="nick_name">
                            <el-input v-trim v-model="ruleForm.nick_name" disabled clearable filterable placeholder="主播" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="直播时间" prop="live_date">
                            <el-date-picker style="width:100%;" :clearable='false' type="datetime" placeholder='直播时间' v-trim v-model='ruleForm.live_date' value-format="yyyy-MM-dd HH:mm:ss"></el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="15">
                    <el-col :span="12">
                        <el-form-item label="观看人数" prop="audience_number">
                            <el-input v-trim v-model="ruleForm.audience_number" type="number" clearable filterable placeholder="观看人数" style="width:100%;">
                        <template slot="append">万</template></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="在线人数" prop="online_number">
                            <el-input v-trim v-model="ruleForm.online_number"  type="number" clearable filterable placeholder="在线人数" style="width:100%;">  <template slot="append">万</template></el-input>
                        
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="15">
                    <el-col :span="12">
                        <el-form-item label="在线人数截图" prop="online_number_picture_path">
                            <UploadFile :files="ruleForm.online_number_picture_path" id="logo" :acceptedFiles="'.jpg,.gif,.png'" :maxFiles="9999" :disabled='true' @changeFile="changeFile"></UploadFile>
                        </el-form-item>     
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="备注" prop="memo">
                            <el-input v-trim v-model="ruleForm.memo" type="textarea" :rows="5" clearable filterable placeholder="备注" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-divider content-position="left">直播商品价格</el-divider>
                <el-table :key="0" ref="table" :data="ruleForm.cost_tbl" border fit stripe highlight-current-row style="width: 100%;" :height="130" header-cell-class-name="headerstyle">
                    <el-table-column label='商品ID' width="90" prop='oak_spec_no' align="center">
                        <template slot-scope="scope">
                            <span>{{ scope.row.oak_spec_no}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column label='商品名称' min-width="120" prop='oak_spec_name' align="left">
                        <template slot-scope="scope">
                            <span>{{ scope.row.oak_spec_name}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column label='C店零售价' width="100" prop='retail_price' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.retail_price" type="number"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='旗舰店日常价' width="100" prop='daily_price' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.daily_price" type="number"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='旗舰店S级价格' width="100" prop='s_class_price' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.s_class_price" type="number"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='直播时活动价' width="100" prop='activity_price' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.activity_price"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='直播间到手价' width="100" prop='finnal_price' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.finnal_price" type="number"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='成本价' width="90" prop='cost_price' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.cost_price" type="number"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='邮费' width="90" prop='freight_amount' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.freight_amount" type="number"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='税费' width="90" prop='tax_amount' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.tax_amount" type="number"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='天猫佣金(%)' width="90" prop='tb_service_fee' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.tb_service_fee" type="number"></el-input>
                        </template>
                    </el-table-column>
                </el-table>
                <el-divider content-position="left">效果数据</el-divider>
                <el-table :key="1" ref="table1" :data="ruleForm.sales_tbl" border fit stripe highlight-current-row style="width: 100%;" :height="100" header-cell-class-name="headerstyle">
                    <el-table-column label='主播佣金比例(%)' width="120" prop='live_commission' align="center">
                        <template slot-scope="scope">
                            <span>{{ scope.row.live_commission}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column label='主播佣金金额' width="110" prop='live_amount' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.live_amount" type="number"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='直播间总成本' min-width="115" prop='live_total_cost' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.live_total_cost" type="number"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='直播盈/亏' width="100" prop='live_profit' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.live_profit" type="number"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='实际销售数量' width="100" prop='sales_num' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.sales_num" type="number" ></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='实际销售金额' width="100" prop='sales_amount' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.sales_amount" type="number"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='销售利润' width="100" prop='sales_profit' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.sales_profit" type="number"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='链接费' width="100" prop='link_price' align="center">
                        <template slot-scope="scope">
                            <span v-if="scope.row.link_price">{{ amountFormat(scope.row.link_price) }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column label='实际利润' width="100" prop='actual_profit' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.actual_profit" type="number" ></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='实际ROI' width="100" prop='actual_roi' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.actual_roi"  type="number"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label='7天退货金额' width="110" prop='return_amount' align="center">
                        <template slot-scope="scope">
                            <el-input v-trim v-model="scope.row.return_amount" type="number"></el-input>
                        </template>
                    </el-table-column>
                </el-table>
            </el-form>
            <el-row style="margin-top:20px;">
                <el-col :span="24" class="flex_end_center">
                    <el-button @click="dialogVisibleLive = false">取 消</el-button>
                    <el-button type="primary" :loading="saveFlag" @click="handleSave">保 存</el-button>
                </el-col>
            </el-row>
        </el-dialog>
    </div>
</template>    
<script>
import {
    GetUseableBrand, // 获取品牌的接口
    GetCommentInfo, // 回显
    UpdateCommentInfo, // 保存
} from "@/api/media";
import { GetBaseDataByCodetype } from "@/api/common";
import UploadFile from "@/components/UploadFile";
import { parseTime, amountFormat } from "@/utils/index";
export default {
    name:'LiveEffectReview',
    components:{UploadFile},
    props:{
        id:{
            type:Number
        },
        messageId:{
            type:String
        },
        messageInfo:{
            type:String
        },
    },
    data(){
        return {
            ruleForm:{
                cost_tbl:[], // 直播成本
                sales_tbl:[], // 实际销售
            },
            dialogVisibleLive:false,
            saveFlag:false,
        }
    },
    methods:{
        amountFormat,
        parseTime,
        // 在线人数截图上传
        changeFile(i){
            this.ruleForm.online_number_picture_path = i;
        },
        handleDiaOpenLiveEffect(){
            this.dialogVisibleLive = true;
            this.$nextTick(() => {
                this.ruleForm = {
                    cost_tbl:[], // 直播成本
                    sales_tbl:[], // 实际销售
                }; 
            })
        },
        // 保存接口
        handleSave(){
           this.saveFlag = true;
           UpdateCommentInfo(this.ruleForm).then(res => {
               this.saveFlag = false;
               if(res.data.res_status_code == 0){
                    this.$message({
                       type:'success',
                       message:'保存成功！'
                    })
                    this.dialogVisibleLive = false;
                    this.$emit('handleCloseUpdate')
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
        dialogVisibleLive(newValue,oldValue){
            if(newValue){
                GetCommentInfo({
                    celebrity_work_id:this.id
                }).then(res => {
                    if(res.data.res_status_code == 0){
                        let ruleForm = res.data.res_content;
                        ruleForm.audience_number =  ruleForm.audience_number == 0 ? '' : ruleForm.audience_number;
                        ruleForm.online_number =  ruleForm.online_number == 0 ? '' : ruleForm.online_number;
                        this.ruleForm = ruleForm;
                    }else{
                        this.$message({
                            type:'error',
                            message:res.data.res_message
                        })
                    }
                })
            }
        }
    }

}
</script>


<style scoped>
    
</style>