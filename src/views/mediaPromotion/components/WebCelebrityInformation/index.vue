<template>
    <div>
        <!-- // 红人头像组件 todo 克帅 -->
        <div class="containbody">
            <div class="realcon">
                <!-- 红人平台信息上 -->
                <div class="realconTop">
                    <div>
                        <div class="fz-m inineBlock mr20 bold">红人平台信息</div>
                        <div class="fz-s inineBlock colorblue" @click="handleAddPlateform">新增</div>
                    </div>
                    <div class="realinfo clearfix">
                        <!-- 左侧头像 -->
                        <div class="floatleft realfirst">
                            <!-- head_img -->
                            <el-avatar style="display:inline-block;vertical-align:middle;" size="large">
                                <img v-if="head_img" :src="head_img"/>
                                <span v-else>{{avatarText}}</span>
                            </el-avatar>
                            <span class="textUnder fz-s">{{nick_name}}</span>
                            <i class="el-icon-edit-outline colorblue" @click="handleBasicInfo"></i>
                        </div>
                        <!-- 右侧动态 -->
                        <div class="floatleft">
                            <div class="clearfix">
                                <div class="realsecond floatleft" v-for="(item,index) in plateformInfoList">
                                    <!-- 主页链接 -->
                                    <div class="inineBlock c1 mr10">
                                        <a :href="item.link_url" target="_blank">
                                            <img class="img" :src="BASE_CDN_API+item.plateform_icon" :title="item.platform_name" alt=""><br/>
                                            <span class="linkspan inineBlock fz-s">主页链接</span>
                                        </a>
                                    </div>
                                    <!-- 粉丝数 -->
                                    <div class="inineBlock c2 mr10" style="cursor:pointer;" @click="handleBtnFans(item)">
                                        <span class="fz-m">{{item.fans_num | capitalize}}</span><br>
                                        <span class="gray fz-m">粉丝数</span>
                                    </div>
                                    <!-- 可投粉丝数 -->
                                    <div class="inineBlock c2 mr10" style="cursor:pointer;" v-if="item.platform_code == 'wb'" @click="handleBtnVoteFans(item)">
                                        <span class="fz-m">{{item.real_fans_num | capitalize}}</span><br>
                                        <span class="gray fz-m">可投粉丝</span>
                                    </div>
                                    <!-- 阶级 -->
                                    <div class="inineBlock c2 mr10">
                                        <span class="fz-m">{{item.level}}</span><br>
                                        <span class="gray fz-m">阶级</span>
                                    </div>
                                    <!-- 更新时间 -->
                                    <div class="inineBlock c2 mr10">
                                        <span class="fz-m">{{parseTime(item.update_time,'{y}-{m}-{d}')}}</span><br>
                                        <span class="gray fz-m">更新时间</span>
                                    </div>
                                    <!-- 操作 -->
                                    <div class="inineBlock c3 mr10">
                                        <span class="el-icon-edit-outline colorblue" @click="handleEditPlateform(item)"></span>
                                        <span class="el-icon-delete coloryellow" @click="handleDeleteBtnInfo(item)"></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- 合作效果下 -->
                <div class="realconBom">
                    <div class="fz-m bold title">
                        <div>合作记录</div>
                        <div>
                            <!-- 全部形式 -->
                            <el-select @change="handleLinkToRed" filterable clearable v-trim v-model="listQuery.cele_work_type">
                                <el-option v-for="item in workTypeList" :key="item.value" :label="item.name" :value="item.value">
                                </el-option>
                            </el-select>
                            <!-- 全部平台 -->
                            <el-select @change="handleLinkToRed" filterable clearable v-trim v-model="listQuery.cele_plateform_code">
                                <el-option v-for="item in plateformList" :key="item.value" :label="item.name" :value="item.value">
                                </el-option>
                            </el-select>
                        </div>
                    </div>
                    <!-- 表头 -->
                    <div class="thead">
                        <div class="t1">
                            <div class="t1_l plf">推广平台/形式/商品/日期</div>
                            <div class="t1_r plf">推广费用/佣金</div>    
                        </div>
                        <div class="t2 tc plf">合作状态</div>
                        <div class="t3 plf">推荐理由</div>
                        <div class="t4 tc plf">媒介专员打分</div>
                        <div class="t5 tc plf">媒介专员评价</div>
                        <div class="t6 tc plf">ROI</div>
                        <div class="t7 tc plf">店长评论</div>
                    </div>
                    <!-- 包 -->
                    <div class="box" v-loading="listLoading" :style="{maxHeight:height-200+'px',overflow:'auto'}">
                        <div class="package" v-for="item in list" :key="item.package_id">
                            <div class="p1">
                                <!-- 记录 -->
                                <div style="width:100%;">
                                    <div class="worklog" v-for="(a,ai) in item.work_detail" :key="ai">
                                        <div class="w_l p10">      
                                            <div>
                                                <div class="goodsdistop">
                                                    <div class="goodsdistopLeft">
                                                        <img class="image" :src="BASE_CDN_API+a.plateform_icon" alt=""> 
                                                        <span class="bold vm">{{a.work_type_name}}—{{a.promote_type_name}}</span>
                                                    </div>
                                                    <div class="goodsdistopRight">
                                                        <span class="pubTime">{{a.publish_time}}</span>
                                                    </div>
                                                </div>
                                                <div class="goodsdisbom">
                                                    <span v-for="(c,ic) in a.product_list" :key="ic">
                                                        {{c.goods_name}} <span v-if="ic !== a.product_list.length - 1">&nbsp;|&nbsp;</span>
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="w_r p10">
                                            <div>
                                                <div style="text-align:right" class="fz-l red94 bold">￥{{amountFormat(a.cost)}}</div>
                                                <div v-if="a.back_commission_money > 0" style="text-align:right">佣金<span class="fz-l red94 bold">￥{{amountFormat(a.back_commission_money)}}</span></div>
                                            </div>
                                        
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="p2 tc p10 just_c">
                                <span>{{item.work_status}}</span>
                            </div>
                            <div class="p3 p10">
                                <span class="lh5">{{item.remark}}</span>
                            </div>
                            <div class="p4 tc p10 just_c">
                                <span class="bold fz-l">{{item.media_person_score}}</span>
                            </div>
                            <div class="p5 p10 just_c">
                                <div class="lh5">
                                    <span>{{item.media_person_comment}}</span>
                                </div>
                            </div>
                            <div class="p6 tc p10 just_c">
                                <span class="bold fz-l">{{item.roi}}</span>
                            </div>
                            <div class="p7 p10 just_c">
                                <span class="lh5">{{item.manager_comment}}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="handleLinkToRed" />
            </div>
        </div>
        <!-- 平台信息新增编辑 -->
        <platformInfoAe ref="platformInfoAe" @handleReferPlate="handleReferPlate" :titleInfo="titleInfo" :nick_name="nick_name" :platefromObj="platefromObj" :celebrity_id="celebrity_id"></platformInfoAe>
        <!-- 粉丝数 -->
        <el-dialog :title="platformName+'粉丝'" :visible.sync="dialogTableVisibleFans" :append-to-body="true" width="1000px">
            <div style="margin-bottom:20px;">
                <el-date-picker type="date" placeholder='开始日期' @change="handleBtnFansCommon" v-trim v-model='listQueryFans.start_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
                <el-date-picker type="date" placeholder='结束日期' @change="handleBtnFansCommon" v-trim v-model='listQueryFans.end_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            </div>
            <FansEcharts :id="'echart_promotionPlan'" height="400px" :name="nickFans+'的粉丝'" :chartdata="chartdata"></FansEcharts>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogTableVisibleFans = false">关闭</el-button>
            </div>
        </el-dialog>
        <!-- 可投粉丝数 -->
        <el-dialog title="微博可投粉丝" :visible.sync="dialogTableVisibleVoteFans" :append-to-body="true" width="55%">
            <!-- 选择日期 -->
            <div style="margin-bottom:20px;">
                <el-date-picker type="date" placeholder='开始日期' @change="handleCommonVoteFans" v-trim v-model='listQueryVoteFans.start_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
                <el-date-picker type="date" placeholder='结束日期' @change="handleCommonVoteFans" v-trim v-model='listQueryVoteFans.end_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            </div>
            <FansVoteEcharts :id="'promotionPlan'" height="400px" :name="nickFans+'的粉丝'" :chartdata="chartdata"></FansVoteEcharts>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogTableVisibleVoteFans = false">关闭</el-button>
            </div>
        </el-dialog>
        <!-- 基础信息的编辑 -->
        <BasicInfoEditCommon ref="BasicInfoEditCommon"  :title="'编辑'" :titleName="1" :rowData="rowDataObj"></BasicInfoEditCommon>
    </div>
</template>


<script>
import {
    GetWorkListById, // 获取红人合作信息
    GetPlateformInfoById, // 获取平台信息
    InterUpdatePlatformInfo, // 删除平台信息
    GetPlateFollows, // 获取粉丝数
    GetFollowersCountByCondition, // 可投粉丝数的调用
    GetInternetCelebrityList, // 基础信息编辑
} from "@/api/media";
import Api from "@/api/mediaPromotion/promotionSchemeList"
import { GetBaseDataByCodetype } from "@/api/common"; // 公用接口
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import { parseTime, amountFormat } from "@/utils/index";
import platformInfoAe from "./platformInfoAe"; // 平台新增修改组件
import FansEcharts from "../../../media/components/FansEcharts"; // 粉丝数
import FansVoteEcharts from "../../../media/components/FansVoteEcharts"; // 可投粉丝数
import BasicInfoEditCommon from "../../../media/components/BasicInfoEditCommon"; // 可投粉丝数
export default {
    name:'WebCelebrityInformation',
    components:{
        platformInfoAe, // 平台新增修改组件
        FansEcharts, // 粉丝数
        FansVoteEcharts, // 可投粉丝数
        BasicInfoEditCommon, // 基础信息编辑
        Pagination, // 
    },
    props:{
        celebrity_id:{
            type:[Number,String],
        },
        nick_name:{
            type:String
        },
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data(){
        return {
           BASE_CDN_API:process.env.BASE_CDN_API,
           drawer:false, // 打开抽屉
           listLoading:false,
           list:[], // 合作效果
           plateformInfoList:[], // 平台信息
           titleInfo:'', // 平台信息新增或者编辑
           platefromObj:{}, // 编辑回显得信息
           dialogTableVisibleFans:false, // 粉丝
           dialogTableVisibleVoteFans: false, // 可投粉丝数
           nickFans: "", // 红人名称
           platformName: "", // 平台名称
           listQueryFans: {
                start_time: "",
                end_time: "",
                nick: "",
                platform_code: ""
            },
            chartdata: [],
            // 选择日期可投粉丝数粉丝变化
            listQueryVoteFans: {
                start_date: "",
                end_date: ""
            },
            rowDataObj:{}, // 基础信息编辑
            listQuery:{
                page_no:1,
                page_size:50,
                cele_work_type:'', // 形式
                cele_plateform_code:'', // 平台    
            },
            workTypeList:[], // 形式
            plateformList:[], // 平台
            total:30, // 总条数
            head_img: "",
        }
    },
    computed:{
        avatarText(){
            if(this.nick_name.length >= 2){
                return this.nick_name.slice(0,2);
            }else{
                return this.nick_name;
            }
        }
    },
    filters:{
        capitalize(val){
            if(val >= 10000){
                return val / 10000 + 'w';
            }else{
                return val;
            }
        }
    },
    created(){
        this.getInfo();
    },
    methods:{
        parseTime,
        amountFormat,
        // 公用请求
        handleCommonReauest(str, strList) {
            GetBaseDataByCodetype({ codetype: str }).then(response => {
                if (response.data.res_status_code == 0) {
                    this[strList] = response.data.res_content;
                } else {
                    this.$message({
                        type: "error",
                        message: response.data.res_message
                    });
                }
            });
        },
        getInfo(){
            this.handleCommonReauest("cele_plateform_code", "plateformList"); // 平台list
            this.handleCommonReauest("cele_work_type", "workTypeList"); // 形式list 
        },
        // 获取红人合作信息
        handleLinkToRed() {
            this.listLoading = true;
            Api.GetCelebWorkList({
                celeb_id:this.celebrity_id,
                ...this.listQuery
            }).then(res => {
                this.listLoading = false;
                if (res.data.res_status_code == 0) {
                    this.list = res.data.res_content.data_list;
                    this.total = res.data.res_content.total_count;
                } else {
                    this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                }
            });
        },
        // 获取平台信息
        handlePlateform(){
            Api.GetCelebInfoById({celebrity_id:this.celebrity_id}).then(res => {
                if(res.data.res_status_code == 0){
                    this.head_img = res.data.res_content.head_img;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
            GetPlateformInfoById({
                celebrity_id:this.celebrity_id
            }).then(res => {
                if(res.data.res_status_code == 0){
                    this.plateformInfoList= res.data.res_content.data_list;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        //!新增平台信息
        handleAddPlateform(){
            this.titleInfo = 1;
            this.$nextTick(() => {
                this.$refs.platformInfoAe.handleOpenPlateFromInfo();
            }) 
        },
        //!编辑平台信息
        handleEditPlateform(row){
            this.titleInfo = 2;
            this.platefromObj = row;
            this.$nextTick(() => {
                this.$refs.platformInfoAe.handleOpenPlateFromInfo();
            }) 
        },
        // 新增编辑确定后刷新
        handleReferPlate(){
            this.handlePlateform();
        },
        //平台信息的删除
        handleDeleteBtnInfo(row) {
            const { celebrity_id, platform_code } = row;
            this.$confirm("确定删除该条信息?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning"
            })
                .then(() => {
                    InterUpdatePlatformInfo({
                        celebrity_id,
                        platform_code,
                        action_code: -5
                    }).then(res => {
                        if (res.data.res_status_code == 0) {
                        this.$message({
                            type: "success",
                            message: "删除成功！"
                        });
                        this.handlePlateform();
                        } else {
                        this.$message({
                            type: "error",
                            message: res.data.res_message
                        });
                        }
                    });
                })
                .catch(() => {
                    this.$message({
                        type: "info",
                        message: "已取消删除"
                    });
                });
        },
       
        //!粉丝数公共方法
        handleBtnFansCommon() {
            GetPlateFollows(this.listQueryFans).then(res => {
                if (res.data.res_status_code == 0) {
                    let data = res.data.res_content;
                    this.chartdata = data ? data : [];
                } else {
                    this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                }
            });
        },
        // 点击粉丝折线图
        handleBtnFans(row) {
            this.nickFans = row.nick; // 红人
            this.platformName = row.platform_name;
            this.dialogTableVisibleFans = true;
            let localdate = new Date();
            let end_time = this.handleDayLastDay(localdate);
            let start_time = this.handleDayLastDay(
                new Date(localdate - 365 * 24 * 60 * 60 * 1000)
            );
            this.$set(this.listQueryFans, "start_time", start_time);
            this.$set(this.listQueryFans, "end_time", end_time);
            this.$set(this.listQueryFans, "nick", row.nick);
            this.$set(this.listQueryFans, "platform_code", row.platform_code);
            this.$set(this.listQueryFans, "platform_base_id", row.platform_base_id);
            this.handleBtnFansCommon();
        },
        // 点击可投粉丝数展示折线图
        handleBtnVoteFans(row) {
            this.nickFans = row.nick; // 红人
            this.dialogTableVisibleVoteFans = true;
            let localdate = new Date();
            let end_time = this.handleDayLastDay(localdate);
            let start_time = this.handleDayLastDay(
                new Date(localdate - 30 * 24 * 60 * 60 * 1000)
            );
            this.$set(this.listQueryVoteFans, "start_date", start_time);
            this.$set(this.listQueryVoteFans, "end_date", end_time);
            this.handleCommonVoteFans();
        },
        handleCommonVoteFans() {
            GetFollowersCountByCondition({
                celebrity_id: this.celebrity_id,
                ...this.listQueryVoteFans
            }).then(res => {
                if (res.data.res_status_code == 0) {
                let data = res.data.res_content.realfanscount;
                this.chartdata = data ? data : [];
                } else {
                this.$message({
                    type: "error",
                    message: res.data.res_message
                });
                }
            });
        },
        // 日期的处理
        handleDayLastDay(date) {
            let year = date.getFullYear();
            let month = date.getMonth() + 1;
            month = month < 10 ? "0" + month : month;
            let day = date.getDate();
            day = day < 10 ? "0" + day : day;
            return year + "-" + month + "-" + day;
        },
        //点击编辑基础信息
        handleBasicInfo(row) {
            GetInternetCelebrityList({
                nick_name:this.nick_name,
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
                worked_before: "-1", // 是否合作
                is_inside: "-1", // 是否内部
                price_level: "", // 适合价格
                fans_sticky: "-1", // 粉丝粘性
                content_quality: "-1", // 内容质量
                have_intention: "-5"
            }).then(res => {
                if (res.data.res_status_code == 0) {
                    let data = res.data.res_content.data_list[0];
                    let rowData = Object.assign({}, data);
                    this.rowDataObj = rowData;
                    this.$refs['BasicInfoEditCommon'].handleDiaOpen();
                } else {
                this.$message({
                    type: "error",
                    message: res.data.res_message
                });
                }
        });
        },
    },
}
</script>




<style lang="scss" scoped>
    .containbody{
        // padding-left:33px;
        background: #f1f2f5;
    }
   
    .mr20{
        margin-right:20px;
    }
    .mr10{
        margin-right:10px;
    }
    .inineBlock{
        display:inline-block;
    }
    .realconTop{
        padding:10px 10px 30px 20px;
        background:#fff;
        .realinfo{
            margin-top:10px;
            .realfirst{
                padding-top:20px;
                margin-right:90px;
                .textUnder{
                    text-decoration: underline;
                }
            } 
            .realsecond{
                margin-right:20px;
                margin-top: 10px;
                height:70px;
                border:1px solid #d7d7d7;
                padding:8px 20px;
                border-radius: 36px;
                .c1{
                    width: 68px;
                    text-align: center;
                    .linkspan{
                        padding:0px 6px;
                        background:#f2dbde;
                        color:#b81c29;
                        height:20px;
                        line-height: 20px;
                        border-radius:10px;
                    }
                }
                .c2{
                    text-align: center;
                }
                .c3{
                    vertical-align: super;
                }
            }  
        }
    }
    .img{
        width:26px;
        height:26px;
    }
    .gray{
        color:#7f7f7f
    }
    /deep/ .realinfo .el-avatar{
        background: #688cf5;
    }
    /deep/ .realinfo .el-avatar--large{
        width: 48px;
        height: 48px;
        line-height: 48px;
    }
    .colorblue{
        color:#67a0eb;
        cursor: pointer;
    }
    .coloryellow{
        color:#d28c69;
        cursor: pointer;   
    }
    // 下半部分
    .realconBom{
        font-size:12px;
        margin-top:10px;
        background:#fff;
        .tc{
            text-align: center;
        }
        .plf{
            padding:0 10px;
        }
        .title{
            padding:20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .thead{
            display: flex;
            align-items: stretch;
            background: #f2f2f2;
            padding:15px 0;
            .t1{
                flex:5;
                display: flex;
                .t1_l{
                    flex:2;
                }
                .t1_r{
                    flex:1;
                    text-align: right;
                }
            }
            .t2{
                flex:1;
            }
            .t3{
                flex:3;
            }
            .t4{
                flex:1;
            }
            .t5{
                flex:3;
            }
            .t6{
                flex:1;
            }
            .t7{
                flex:3;
            }
        }
        .box{
            background: #f2f2f2;
        }
        .package{
            .red94{
                color:#f56c6c; 
            } 
            display: flex;
            align-items: stretch;
            background: #fff;
            border-bottom:1px solid #eee;
            border-left:1px solid #eee;
            border-right:1px solid #eee;
            box-shadow: 0px 3px 3px #e7e7e7;
            margin-top:5px;
            &:first-child{
                margin-top:0;
            }
            .lh5{
                line-height: 1.5;
            }
            .p10{
                padding:10px;
            }
            .just_c{
                display:flex;
                justify-content: center;
                align-items: center;
            }
            .p1{
               flex:5;
               display: flex;
               align-items: center;
                .worklog{
                   display: flex;
                   align-items: center;
                   min-height:80px;
                   border-bottom:1px solid #eee;
                   &:last-child{
                       border-bottom:none;
                   }
                   .w_l{
                       flex:2;
                       .goodsdistop{
                            .goodsdistopLeft{
                                padding:2px 8px;
                                display: inline-block;
                                background:#f2f2f2;
                                border-radius:8px;
                                .image{
                                    width:20px;
                                    height:20px;
                                    vertical-align: middle;
                                }
                                
                            }
                            .goodsdistopRight{
                                margin-left:20px;
                                display: inline-block;
                                .pubTime{
                                    color:#9a9a9a;
                                }
                            } 
                        } 
                        .goodsdisbom{
                            line-height: 18px;
                        }
                   }
                   .w_r{
                       flex:1;
                       display: flex;
                       justify-content: flex-end;
                   }
                }
            }
            .p2{
               flex:1;
               border-left:1px solid #eee;
            }
            .p3{
               flex:3;
               display: flex;
               align-items: center;
               border-left:1px solid #eee;
            }
            .p4{
               flex:1;
               border-left:1px solid #eee;
            }
            .p5{
               flex:3;
               border-left:1px solid #eee;
            }
            .p6{
               flex:1;
               border-left:1px solid #eee;
            }
            .p7{
               flex:3;
               border-left:1px solid #eee;
            }
        }
    }
</style>
