<template>
    <div>
        <!-- 编辑直播状态 -->
        <el-dialog title="直播推广编辑" :close-on-click-modal="false" :visible.sync="dialogVisibleLive" top="2vh" width="1200px" :append-to-body="true">
            <el-form class="ruleForm"  :model="ruleForm" ref="ruleForm" :rules="rules" label-position="right" label-width="130px">
                <el-row :gutter="10" v-if="ruleForm.deleted >= 3 || ruleForm.deleted == '-5'">
                    <el-col :span="8">
                        <el-form-item label="合作状态" prop="deleted">
                            <el-select v-trim v-model="ruleForm.deleted" clearable filterable placeholder="合作状态" style="width:100%;">
                                <el-option v-for="item in deletedList" :key="item.key" :label="item.name" :value="item.key">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="10">
                    <el-col :span="8">
                        <el-form-item label="红人昵称" prop="celebrity_id">
                            <el-select disabled v-trim v-model="ruleForm.celebrity_id" style="width:100%" @change="handleChangeRed" filterable remote reserve-keyword placeholder="红人昵称" :remote-method="remoteMethodNoList" :loading="loadingNoList">
                                <el-option
                                v-for="item in redNameList"
                                :key="item.id"
                                :label="item.nick_name"
                                :value="item.id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="平台/粉丝数" prop="celebrity_extension_response.platform_code">
                            <el-select @change="handleChangeFens" disabled v-trim v-model="ruleForm.celebrity_extension_response.platform_code" clearable filterable placeholder="平台" style="width:55%;margin-right:2%;">
                                <el-option v-for="item in platformList" :key="item.value" :label="item.name" :value="item.value">
                                </el-option>
                            </el-select>
                            <el-input v-trim v-model="ruleForm.celebrity_extension_response.fans_count" disabled clearable filterable placeholder="粉丝数" style="width:41%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="红人佣金(%)" prop="commission_rate">
                            <el-input v-trim v-model="ruleForm.commission_rate" clearable filterable @keyup.native="handleKeyUp($event)" placeholder="红人佣金(%)" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="10">
                    <el-col :span="8">
                        <el-form-item label="保ROI" prop="celebrity_extension_response.roi">
                            <el-input v-trim v-model="ruleForm.celebrity_extension_response.roi" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="保ROI" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="保ROI理由" prop="celebrity_extension_response.roi_reason">
                            <el-input v-trim v-model="ruleForm.celebrity_extension_response.roi_reason" clearable filterable placeholder="保ROI理由" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="价格机制" prop="celebrity_extension_response.price_setting">
                            <el-input v-trim v-model="ruleForm.celebrity_extension_response.price_setting" clearable filterable placeholder="价格机制" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="10">
                    <el-col :span="8">
                        <el-form-item label-width="135px" label="最低保本销售数量" prop="celebrity_extension_response.min_sales_volume">
                            <el-input v-trim v-model="ruleForm.celebrity_extension_response.min_sales_volume" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="最低保本销售数量" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="纯佣是否亏本" prop="celebrity_extension_response.is_loss">
                            <el-select v-trim v-model="ruleForm.celebrity_extension_response.is_loss" clearable filterable placeholder="纯佣是否亏本" style="width:100%;">
                                <el-option v-for="item in isLossList" :key="item.value" :label="item.name" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="直播时间" prop="celebrity_extension_response.live_date">
                            <el-date-picker style="width:100%;" :clearable='false' type="date" placeholder='直播时间' v-trim v-model='ruleForm.celebrity_extension_response.live_date' value-format="yyyy-MM-dd"></el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-divider></el-divider>
                <el-row :gutter="10">
                    <el-col :span="8">
                        <el-form-item label="单周直播时长(h)" prop="celebrity_extension_response.live_timespan_weekly">
                            <el-input v-trim v-model="ruleForm.celebrity_extension_response.live_timespan_weekly" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="单周直播时长(h)" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="单次直播时长(h)" prop="celebrity_extension_response.live_timespan_once">
                            <el-input v-trim v-model="ruleForm.celebrity_extension_response.live_timespan_once" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="单次直播时长(h)" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="直播间风格质量" prop="celebrity_extension_response.live_style">
                            <el-input v-trim v-model="ruleForm.celebrity_extension_response.live_style" clearable filterable placeholder="直播间风格质量" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="10">
                    <el-col :span="8">
                        <el-form-item label="直播助理质量" prop="celebrity_extension_response.assistant_style">
                            <el-input v-trim v-model="ruleForm.celebrity_extension_response.assistant_style" clearable filterable placeholder="直播助理质量" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="主播类目爱好" prop="celebrity_extension_response.label">
                            <el-select multiple v-trim v-model='ruleForm.celebrity_extension_response.label' clearable filterable  style="width: 100%;">
                                <el-option v-for="item in labelList" :key="item.name" :label="item.name" :value="item.name">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="是否团队操作" prop="celebrity_extension_response.is_team">
                            <el-select v-trim v-model="ruleForm.celebrity_extension_response.is_team" clearable filterable placeholder="是否团队操作" style="width:100%;">
                                <el-option v-for="item in is_teamList" :key="item.value" :label="item.name" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-divider></el-divider>
                <el-row :gutter="10">
                    <el-col :span="8">
                        <el-form-item label-width="160px" label="近3场直播平均在线人数" prop="celebrity_extension_response.last_uv">
                            <el-input v-trim v-model="ruleForm.celebrity_extension_response.last_uv" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="近3场直播平均在线人数" style="width:100%;"></el-input>  
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label-width="160px" label="近3场直播平均成交件数" prop="celebrity_extension_response.last_sales_volume">
                            <el-input v-trim v-model="ruleForm.celebrity_extension_response.last_sales_volume" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="近3场直播平均成交件数" style="width:100%;"></el-input>  
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                         <el-form-item label-width="160px" label="近3场直播平均退货件数" prop="celebrity_extension_response.last_refund_volume">
                            <el-input v-trim v-model="ruleForm.celebrity_extension_response.last_refund_volume" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="近3场直播平均退货件数" style="width:100%;"></el-input>  
                        </el-form-item>   
                    </el-col>
                </el-row>
                <el-row :gutter="10">
                    <el-col :span="8">
                        <el-form-item label-width="160px" label="近3场直播平均成交单价" prop="celebrity_extension_response.last_price">
                            <el-input v-trim v-model="ruleForm.celebrity_extension_response.last_price" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="近3场直播平均成交单价" style="width:100%;"></el-input>  
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <el-row>
                <el-col :span="24" class="flex_end_center">
                    <el-button @click="dialogVisibleLive = false">取 消</el-button>
                    <el-button type="primary" @click="handleSure">保 存</el-button>
                </el-col>
            </el-row>
        </el-dialog>
    </div>
</template>


<script>
import {
    GetUseableBrand, // 获取品牌的接口
    GetCelebrityByNick, // 查询红人接口
    GetCelebrityById, // 红人change事件
    GetWorkResultById, // 直播请求
    UpdateWorkResultForLiveToApply, // 保存
    GetFansCountByIdAndPlatform, // 根据平台获取粉丝数
} from "@/api/media";
import { GetSkuByBrand, GetBaseDataByCodetype } from "@/api/common";
import { parseTime, amountFormat } from "@/utils/index";
import waves from "@/directive/waves"; // Waves directive
export default {
    name:'EditLiveContent',
    props:{
        id:{
            type:[Number,String],
        }
    }, 
    data(){
        return {
            dialogVisibleLive:false, // 直播推广
            brandList:[], // 品牌list
            goods_list:[], // 商品list
            redNameList:[], // 红人list
            platformList:[], // 直播平台
            labelList:[], // 类型
            loadingNoList:false,
            isLossList:[
                {
                    name:'否',
                    value:0
                },
                {
                    name:'是',
                    value:1
                },
            ], // 纯拥是否亏本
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
            deletedList: [
                {
                    name: "洽谈中",
                    key: "3"
                },
                {
                    name: "合同已签",
                    key: "4"
                },
                {
                    name: "发布完成",
                    key: "5"
                },
                {
                    name: "取消合作",
                    key: "-5"
                }
            ], // 合作状态
            ruleForm:{
                celebrity_id:'', 
                nick_name:'',
                commission_rate:'',
                deleted:'', 
                celebrity_extension_response:{
                    celebrity_id:'',
                    platform_code:'',
                    link_price:'',
                    roi:'',
                    roi_reason:'',
                    price_setting:'',
                    min_sales_volume:'',
                    is_loss:0,
                    live_date:'',
                    pick_view:'',
                    live_timespan_weekly:'',
                    live_timespan_once:'',
                    live_style:'',
                    enunciation:'',
                    assistant_style:'',
                    label:[],
                    is_team:1,
                    private_zone:'',
                    last_uv:'',
                    last_sales_volume:'',
                    last_refund_volume:'',
                    last_price:'',
                }
            },
            rules:{
                "deleted":[{ required: true, message: "请选择合作状态", trigger: "change" }],
                "celebrity_id":[{ required: true, message: "请选择红人", trigger: "change" }],
                "celebrity_extension_response.platform_code":[{ required: true, message: "请选择平台", trigger: "change" }],
                "celebrity_extension_response.commission_rate":[{ required: true, message: "请填写红人佣金", trigger: "change" }],
                "celebrity_extension_response.roi":[{ required: true, message: "请填写保ROI", trigger: "change" }],
                "celebrity_extension_response.roi_reason":[{ required: true, message: "请填写保ROI理由", trigger: "change" }],
                "celebrity_extension_response.price_setting":[{ required: true, message: "请填写价格机制", trigger: "change" }],
                "celebrity_extension_response.min_sales_volume":[{ required: true, message: "请填写最低保本销售数量", trigger: "change" }],
                "celebrity_extension_response.is_loss":[{ required: true, message: "请选择纯佣是否亏本", trigger: "change" }],
                "celebrity_extension_response.live_date":[{ required: true, message: "请选择直播时间", trigger: "change" }],
            },
        }
    },
    created(){
        GetUseableBrand().then(response => {
            if (response.data.res_status_code == 0) {
                this.brandList = response.data.res_content;
            } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
            }
        });
        // 平台
        GetBaseDataByCodetype({ codetype: "cele_plateform_code" }).then(
            response => {
                if (response.data.res_status_code == 0) {
                    this.platformList = response.data.res_content;
                } else {
                    this.$message({
                    type: "error",
                    message: response.data.res_message
                    });
                }
            }
        );
        // 类型
        // 类型请求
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
    methods:{
        //todos 输入数字和小数点
        handleKeyUp(e) {
            let reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
            if (reg.test(e.target.value)) {
                e.target.value = e.target.value.replace(reg, "$2$3$4");
            } else {
                e.target.value = "";
            }
        },
        // 根据平台请求粉丝数
        handleChangeFens(){
            GetFansCountByIdAndPlatform({
                celebrity_id:this.ruleForm.celebrity_id,
                plateform:this.ruleForm.celebrity_extension_response.platform_code
            }).then(res => {
                if(res.data.res_status_code == 0){
                    this.$set(this.ruleForm.celebrity_extension_response,'fans_count',res.data.res_content)
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        // 打开弹框
        handleDiaOpenEditLive(){
            this.dialogVisibleLive = true; 
        },
        // 选择红人
        handleChangeRed(){
            GetCelebrityById({
                id:this.ruleForm.celebrity_id
            }).then(res => {
                if(res.data.res_status_code == 0){
                    let data = res.data.res_content.celebrity_extension;
                    this.ruleForm.celebrity_extension_response.live_timespan_weekly = data.live_timespan_weekly;
                    this.ruleForm.celebrity_extension_response.live_timespan_once = data.live_timespan_once;
                    this.ruleForm.celebrity_extension_response.live_style = data.live_style;
                    this.ruleForm.celebrity_extension_response.enunciatio = data.enunciatio;
                    this.ruleForm.celebrity_extension_response.assistant_style = data.assistant_style;
                    this.ruleForm.celebrity_extension_response.is_team = data.is_team;
                    this.ruleForm.celebrity_extension_response.private_zone = data.private_zone;
                    this.ruleForm.celebrity_extension_response.label = data.label ? data.label.split(','):[];
                }else{
                    return this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                }
            }) 
        },
        // 红人模糊搜索
        remoteMethodNoList(query){
            if(query !== ''){
                this.loadingNoList = true;
                GetCelebrityByNick({
                    nick_name:query
                }).then(res => {
                    if(res.data.res_status_code == 0){
                        this.loadingNoList = false;
                        let arr = res.data.res_content;
                        this.redNameList = arr;
                    }else{
                        this.$message({
                            type:'error',
                            message:res.data.res_message
                        })
                    }
                })
            } 
        },
        // 保存
        handleSure(){
            this.$refs['ruleForm'].validate((valid) => {
                if (valid) {
                    let ruleForm = JSON.parse(JSON.stringify(this.ruleForm));
                    ruleForm.celebrity_extension_response.label = ruleForm.celebrity_extension_response.label.length > 0 ? ruleForm.celebrity_extension_response.label.join(',') : '';
                    let celebrity_list = {
                        id:this.id,
                        celebrity_id: ruleForm.celebrity_id,
                        deleted:ruleForm.deleted,
                        apply_id: ruleForm.apply_id,
                        celebrity_extension:ruleForm.celebrity_extension_response,
                        commission_rate:ruleForm.commission_rate,
                    };
                    UpdateWorkResultForLiveToApply(celebrity_list).then(res => {
                        if(res.data.res_status_code == 0){
                            this.$message({
                                type:'success',
                                message:'保存成功！'
                            })
                            this.dialogVisibleLive = false;
                            this.$emit('handleComplateUpdate');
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
        

    },
    watch:{
        dialogVisibleLive(newValue,oldValue){
            if(newValue){
                GetWorkResultById({
                    id:this.id
                }).then(res => {
                    if(res.data.res_status_code == 0){
                        this.ruleForm = res.data.res_content;
                        
                        let label = 
                        this.ruleForm.celebrity_extension_response.label ? 
                        this.ruleForm.celebrity_extension_response.label.split(',') : [];
                        this.redNameList = this.ruleForm.nick_name ? [{nick_name:this.ruleForm.nick_name,id:this.ruleForm.celebrity_id}] : [];
                        this.$set(this.ruleForm.celebrity_extension_response,'label',label);
                        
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