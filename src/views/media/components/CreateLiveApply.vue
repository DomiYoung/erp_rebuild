<template>
    <div>
        <el-dialog title="创建直播申请——直播推广" :close-on-click-modal="false" :visible.sync="dialogVisibleLive" top="2vh" width="1300px" :append-to-body="true">
            <el-alert title="一条直播推广仅可创建一条主播信息" type="warning"></el-alert>  
            <el-form class="ruleForm" style="margin-top:10px;" :model="ruleForm" ref="ruleForm" :rules="rules" label-position="right" label-width="130px">
                <el-row :gutter="20">
                    <el-col :span="12">
                        <el-form-item label="年" prop="year">
                            <el-date-picker style="width:100%;" :clearable='false' type="year" placeholder='年' v-trim v-model='ruleForm.year' value-format="yyyy"></el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="月" prop="month">
                            <el-date-picker style="width:100%;" :clearable='false' type="month" placeholder='月' v-trim v-model='ruleForm.month' value-format="MM"></el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <el-col :span="12">
                        <el-form-item label="品牌" prop="brands">
                            <el-select v-trim v-model="ruleForm.brands" @change="handleGoodsList" clearable filterable placeholder="请选择" style="width:100%;">
                                <el-option v-for="item in brandList" :key="item.brand_name" :label="item.brand_name" :value="item.brand_name">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="商品" prop="goods_no">
                            <el-select v-trim v-model="ruleForm.goods_no" clearable filterable placeholder="请选择" style="width:100%;">
                                <el-option v-for="item in goods_list" :key="item.goods_no" :label="item.goods_name" :value="item.goods_no">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-divider content-position="left">基础信息</el-divider>
                <el-row :gutter="10">
                    <el-col :span="6">
                        <el-form-item label="红人昵称" prop="basicInfo.celebrity_id">
                            <el-select v-trim v-model="ruleForm.basicInfo.celebrity_id" style="width:100%" @change="handleChangeRed" filterable remote reserve-keyword placeholder="红人昵称" :remote-method="remoteMethodNoList" :loading="loadingNoList">
                                <el-option
                                v-for="item in redNameList"
                                :key="item.id"
                                :label="item.nick_name"
                                :value="item.id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="平台/粉丝数" prop="basicInfo.platform_code">
                            <el-select @change="handleChangeFens" :disabled="!ruleForm.basicInfo.celebrity_id" v-trim v-model="ruleForm.basicInfo.platform_code" clearable filterable placeholder="平台" style="width:54%;margin-right:2%;">
                                <el-option v-for="item in platformList" :key="item.platform_code" :label="item.platform" :value="item.platform_code">
                                </el-option>
                            </el-select>
                            <el-input v-trim v-model="ruleForm.basicInfo.fans_count" disabled  filterable placeholder="粉丝数" style="width:41%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="红人佣金(%)" prop="basicInfo.commission_rate">
                            <el-input v-trim v-model="ruleForm.basicInfo.commission_rate" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="红人佣金(%)" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="链接费" prop="basicInfo.link_price">
                            <el-input v-trim v-model="ruleForm.basicInfo.link_price" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="链接费" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="10">
                    <el-col :span="6">
                        <el-form-item label="保ROI" prop="basicInfo.roi">
                            <el-input v-trim v-model="ruleForm.basicInfo.roi" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="保ROI" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="保ROI理由" prop="basicInfo.roi_reason">
                            <el-input v-trim v-model="ruleForm.basicInfo.roi_reason" clearable filterable placeholder="保ROI理由" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="价格机制" prop="basicInfo.price_setting">
                            <el-input v-trim v-model="ruleForm.basicInfo.price_setting" clearable filterable placeholder="价格机制" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="税点税费" prop="basicInfo.tax">
                            <el-input v-trim v-model="ruleForm.basicInfo.tax" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="税点税费" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="10">
                    <el-col :span="6">
                        <el-form-item label="纯佣是否亏本" prop="basicInfo.is_loss">
                            <el-select v-trim v-model="ruleForm.basicInfo.is_loss" clearable filterable placeholder="纯佣是否亏本" style="width:100%;">
                                <el-option v-for="item in isLossList" :key="item.value" :label="item.name" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="直播时间" prop="basicInfo.live_date">
                            <el-date-picker style="width:100%;" :clearable='false' type="date" placeholder='直播时间' v-trim v-model='ruleForm.basicInfo.live_date' value-format="yyyy-MM-dd"></el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label-width="135px" label="最低保本销售数量" prop="basicInfo.min_sales_volume">
                            <el-input v-trim v-model="ruleForm.basicInfo.min_sales_volume" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="最低保本销售数量" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="10">
                    <el-col :span="12">
                        <el-form-item label="推荐理由" prop="basicInfo.pick_view">
                            <el-input v-trim v-model="ruleForm.basicInfo.pick_view" type="textarea" clearable filterable placeholder="推荐理由" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-divider></el-divider>
                <el-row :gutter="10">
                    <el-col :span="6">
                        <el-form-item label="单周直播时长(h)" prop="basicInfo.live_timespan_weekly">
                            <el-input v-trim v-model="ruleForm.basicInfo.live_timespan_weekly" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="单周直播时长(h)" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="单次直播时长(h)" prop="basicInfo.live_timespan_once">
                            <el-input v-trim v-model="ruleForm.basicInfo.live_timespan_once" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="单次直播时长(h)" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="直播间风格质量" prop="basicInfo.live_style">
                            <el-input v-trim v-model="ruleForm.basicInfo.live_style" clearable filterable placeholder="直播间风格质量" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="主播口条质量" prop="basicInfo.enunciation">
                            <el-input v-trim v-model="ruleForm.basicInfo.enunciation" clearable filterable placeholder="主播口条质量" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="10">
                    <el-col :span="6">
                        <el-form-item label="直播助理质量" prop="basicInfo.assistant_style">
                            <el-input v-trim v-model="ruleForm.basicInfo.assistant_style" clearable filterable placeholder="直播助理质量" style="width:100%;"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="主播类目爱好" prop="basicInfo.label">
                            <el-select multiple v-trim v-model='ruleForm.basicInfo.label' clearable filterable  style="width: 100%;">
                                <el-option v-for="item in labelList" :key="item.name" :label="item.name" :value="item.name">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="是否团队操作" prop="basicInfo.is_team">
                            <el-select v-trim v-model="ruleForm.basicInfo.is_team" clearable filterable placeholder="是否团队操作" style="width:100%;">
                                <el-option v-for="item in is_teamList" :key="item.value" :label="item.name" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="私域流量规模" prop="basicInfo.private_zone">
                            <el-input v-trim v-model="ruleForm.basicInfo.private_zone" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="私域流量规模" style="width:100%;"></el-input>  
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-divider></el-divider>
                <el-row :gutter="10">
                    <el-col :span="8">
                        <el-form-item label-width="160px" label="近3场直播平均在线人数" prop="basicInfo.last_uv">
                            <el-input v-trim v-model="ruleForm.basicInfo.last_uv" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="近3场直播平均在线人数" style="width:100%;"></el-input>  
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label-width="160px" label="近3场直播平均成交件数" prop="basicInfo.last_sales_volume">
                            <el-input v-trim v-model="ruleForm.basicInfo.last_sales_volume" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="近3场直播平均成交件数" style="width:100%;"></el-input>  
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                         <el-form-item label-width="160px" label="近3场直播平均退货件数" prop="basicInfo.last_refund_volume">
                            <el-input v-trim v-model="ruleForm.basicInfo.last_refund_volume" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="近3场直播平均退货件数" style="width:100%;"></el-input>  
                        </el-form-item>   
                    </el-col>
                </el-row>
                <el-row :gutter="10">
                    <el-col :span="8">
                        <el-form-item label-width="160px" label="近3场直播平均成交单价" prop="basicInfo.last_price">
                            <el-input v-trim v-model="ruleForm.basicInfo.last_price" @keyup.native="handleKeyUp($event)" clearable filterable placeholder="近3场直播平均成交单价" style="width:100%;"></el-input>  
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <el-row style="margin-bottom:10px;">
                <el-checkbox v-trim v-model="saveAfterCheck">保存后继续创建下一条</el-checkbox>
            </el-row>
            <el-row>
                <el-col :span="24" class="flex_end_center">
                    <el-button @click="dialogVisibleLive = false">取 消</el-button>
                    <el-button type="primary" :loading="sureFlag" @click="handleSure">提 交</el-button>
                </el-col>
            </el-row>
        </el-dialog>
    </div>
</template>



<script>
import {
    GetUseableBrand, // 获取品牌的接口
    GetCelebrityByNick, // 根据nick获取红人
    GetCelebrityById, // change时候
    CreatePromotionApply, // 创建申请
    GetFansCountByIdAndPlatform, // 根据平台获取粉丝数
} from "@/api/media";
import { GetSkuByBrand, GetBaseDataByCodetype } from "@/api/common";
import { parseTime, amountFormat } from "@/utils/index";
import waves from "@/directive/waves"; // Waves directive
export default {
    name:'CreateLiveApply',
    directives: { waves },
    props:{

    },
    data(){
        return {
            sureFlag:false, // 直播提交
            loadingNoList:false, // loading
            dialogVisibleLive:false, // 直播推广
            brandList:[], // 品牌list
            goods_list:[], // 商品list
            redNameList:[], // 红人list
            platformList:[], // 直播平台
            labelList:[], // 类型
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
            saveAfterCheck:false, // 保存并创建下一条
            ruleForm:{
                year: parseTime(new Date(new Date().getTime()), "{y}"), // 年
                month: parseTime(new Date(new Date().getTime()), "{m}"), // 月
                brands:'', // 品牌
                goods_no:'', // 商品名称
                basicInfo:{
                    tax:'', // 税点税费
                    celebrity_id:'', 
                    platform_code:'',
                    commission_rate:'',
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
                }, // 基础信息
            },
            rules:{
                brands: [{ required: true, message: "请填写品牌名称", trigger: "change" }],
                year: [{ required: true, message: "请选择年份", trigger: "change" }],
                month: [{ required: true, message: "请选择月份", trigger: "change" }],
                goods_no: [{ required: true, message: "请选择商品", trigger: "change" }],
                "basicInfo.celebrity_id":[{ required: true, message: "请选择红人", trigger: "change" }],
                "basicInfo.platform_code":[{ required: true, message: "请选择平台", trigger: "change" }],
                "basicInfo.commission_rate":[{ required: true, message: "请填写红人佣金", trigger: "blur" }],
                "basicInfo.link_price":[{ required: true, message: "请填写链接费", trigger: "blur" }],
                "basicInfo.roi":[{ required: true, message: "请填写保ROI", trigger: "blur" }],
                "basicInfo.roi_reason":[{ required: true, message: "请填写保ROI理由", trigger: "blur" }],
                "basicInfo.price_setting":[{ required: true, message: "请填写价格机制", trigger: "blur" }],
                "basicInfo.min_sales_volume":[{ required: true, message: "请填写最低保本销售数量", trigger: "blur" }],
                "basicInfo.is_loss":[{ required: true, message: "请选择纯佣是否亏本", trigger: "change" }],
                "basicInfo.live_date":[{ required: true, message: "请选择直播时间", trigger: "change" }],
                "basicInfo.pick_view":[{ required: true, message: "请填写推荐理由", trigger: "blur" }],
                "basicInfo.tax":[{ required: true, message: "请填写税点税费", trigger: "blur" }]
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
                celebrity_id:this.ruleForm.basicInfo.celebrity_id,
                plateform:this.ruleForm.basicInfo.platform_code
            }).then(res => {
                if(res.data.res_status_code == 0){
                    this.$set(this.ruleForm.basicInfo,'fans_count',res.data.res_content)
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        // 打开直播申请的弹框
        handleDiaOpenLive(){
           this.dialogVisibleLive = true;
           this.$nextTick(() => {
               this.$refs["ruleForm"].resetFields();
           })
        },
        // 根据品牌获取商品数据
        handleGoodsList() {
            this.ruleForm.goods_no = '';
            let sBrand = this.ruleForm.brands;
            if (sBrand == "Elvis+Elvin") {
                sBrand = "Elvis%2BElvin";
            }
            GetSkuByBrand(sBrand).then(res => {
            if (res.data.res_status_code == 0) {
                this.goods_list = res.data.res_content;
            } else {
                return this.$message({
                    type: "error",
                    message: res.data.res_message
                });
            }
            });
        },
        //!选择红人
        handleChangeRed(){
            GetCelebrityById({
                id:this.ruleForm.basicInfo.celebrity_id
            }).then(res => {
                if(res.data.res_status_code == 0){
                    this.$set(this.ruleForm.basicInfo,'platform_code',''); // 清空平台
                    this.$set(this.ruleForm.basicInfo,'fans_count',''); // 清空粉丝数
                    this.platformList = res.data.res_content.platform_info_list;
                    let data = res.data.res_content.celebrity_extension;
                    this.ruleForm.basicInfo.live_timespan_weekly = data.live_timespan_weekly;
                    this.ruleForm.basicInfo.live_timespan_once = data.live_timespan_once;
                    this.ruleForm.basicInfo.live_style = data.live_style;
                    this.ruleForm.basicInfo.enunciatio = data.enunciatio;
                    this.ruleForm.basicInfo.assistant_style = data.assistant_style;
                    this.ruleForm.basicInfo.is_team = data.is_team;
                    this.ruleForm.basicInfo.private_zone = data.private_zone;
                    this.ruleForm.basicInfo.label = data.label ? data.label.split(','):[];
                     // 如果存在平台则再次请求粉丝数
                    // if(this.ruleForm.basicInfo.platform_code){
                    //     this.handleChangeFens();
                    // }
                }else{
                    return this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                }
            }) 
           
        },
        //!红人模糊搜索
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
        // 点击确定的按钮
        handleSure(){
            this.$refs['ruleForm'].validate((valid) => {
                if (valid) {
                    // 直播申请的按钮
                    let ruleForm = JSON.parse(JSON.stringify(this.ruleForm));
                    ruleForm.basicInfo.label = ruleForm.basicInfo.label.length > 0 ? ruleForm.basicInfo.label.join(',') : '';
                    let {year,month,goods_no,brands} = ruleForm;
                    let celebrity_list = [
                        {
                            celebrity_extension:ruleForm.basicInfo,
                            commission_rate:ruleForm.basicInfo.commission_rate,
                            pick_view:ruleForm.basicInfo.pick_view,
                            price:0
                        }
                    ];
                    let obj = {
                        year,
                        month,
                        goods_no,
                        brands,
                        type:1,
                        total_amount:0,
                        celebrity_list
                    }
                    this.sureFlag = true;
                    CreatePromotionApply(obj).then(res => {
                        this.sureFlag = false;
                        if(res.data.res_status_code == 0){
                            this.$message({
                                type: "success",
                                message: "创建成功！"
                            });
                            if(this.saveAfterCheck){
                                // 保存并创建下一条
                                this.ruleForm.basicInfo = {
                                    tax:'',
                                    celebrity_id:'', 
                                    platform_code:'',
                                    commission_rate:'',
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
                                };
                                this.$refs["ruleForm"].clearValidate();
                            }else{
                                this.dialogVisibleLive = false;
                                //返还父组件刷新列表
                                this.$emit('handleBackParentApply');
                            }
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
        }
    }
}
</script>


<style scoped>
    
</style>