<template>
<!-- 直播KOL审核弹框 -->
    <div>
        <el-dialog :title="`直播推广——${messageGoodName}`" :close-on-click-modal="false" :visible.sync="dialogVisibleStar" top="2vh" width="80%" :append-to-body="true">
            <div class="firstLine mb-10">
                <el-row>
                    <el-col :span="4">
                        <span>所处审核状态：
                        <span style="font-weight:700">{{messageLevelCoput}}</span>
                        </span>
                    </el-col>
                    <el-col :span="4">
                        <span>编号：{{messageApplyNo}}</span>
                    </el-col>
                    <el-col :span="4">
                        <span>品牌：{{messageBrand}}</span>
                    </el-col>
                    <el-col :span="4">
                        <span>年月：{{messageYM}}</span>
                    </el-col>
                </el-row>
            </div>
            <el-table :key="0" ref="table" :data="list" border fit stripe @row-contextmenu="openMenu" @row-click="openMenu" highlight-current-row style="width: 100%;" :height="550" header-cell-class-name="headerstyle">
                <el-table-column label='红人' prop='nick_name' width="180" align="center">
                    <template slot-scope="scope">
                         <span v-if="scope.row.worked_before == 1" style="text-decoration:underline;cursor: pointer;" @click="handleLinkToRed(scope.row.celebrity_id,scope.row.nick_name)">{{ scope.row.nick_name }}</span>
                            <span v-else>{{ scope.row.nick_name }}</span>
                            <span v-if="scope.row.company_short_name">
                            <el-tag v-if="scope.row.company_id" type="success" size="mini">{{scope.row.company_short_name}}</el-tag>
                            <el-tag v-else type="primary" size="mini">{{scope.row.company_short_name}}</el-tag>
                        </span>
                        <el-popover
                            placement="top-start"
                            :title="scope.row.nick_name"
                            width="600"
                            trigger="hover"
                            >
                                <div style="line-height:22px;">
                                    <el-row :gutter="20">
                                        <el-col :span="12">
                                            <span>粉丝粘性：</span>
                                            <span>
                                                <el-rate style="display:inline-block" disabled v-trim v-model="scope.row.fans_sticky" show-text :texts="showTextfc" text-color="#ff9900"></el-rate>
                                            </span>     
                                        </el-col>
                                        <el-col :span="12">
                                            <span>内容质量：</span>  
                                            <span>
                                                <el-rate style="display:inline-block" disabled v-trim v-model="scope.row.content_quality" show-text :texts="showTextfc" text-color="#ff9900"></el-rate> 
                                            </span>
                                        </el-col> 
                                    </el-row>
                                    <el-row :gutter="20">
                                        <el-col :span="12">
                                           <span>肤质：</span> 
                                           <span>{{scope.row.skin_type}}</span>
                                        </el-col>
                                        <el-col :span="12">
                                           <span>曾合作品牌：</span>
                                           <span>{{scope.row.worked_brand}}</span>
                                        </el-col>
                                    </el-row>
                                    <el-row :gutter="20">
                                        <el-col :span="12">
                                            <span>彩妆诉求：</span>   
                                            <span>{{scope.row.cosmetics_request}}</span> 
                                        </el-col>
                                        <el-col :span="12">
                                            <span>红人优势：</span>
                                            <span>{{scope.row.content_type}}</span>
                                        </el-col>
                                    </el-row>
                                </div>
                            <i slot="reference" style="font-size:16px;vertical-align:text-bottom;" class="el-icon-info"></i>
                        </el-popover>
                    </template>
                </el-table-column>
                <el-table-column label='平台/粉丝数' prop='celebrity_extension_response.platform' width="120" align="center">
                    <template slot-scope="scope">
                        <a v-if="scope.row.celebrity_extension_response.plateform_logo"  target="_blank"  :href="scope.row.celebrity_extension_response.link_url ? scope.row.celebrity_extension_response.link_url : 'javascript:;'">
                            <img style="width:20px;vertical-align: middle;" :alt="scope.row.celebrity_extension_response.platform" :src="BASE_CDN_API+scope.row.celebrity_extension_response.plateform_logo"  :title="scope.row.celebrity_extension_response.platform">
                        </a>
                        <span v-if="scope.row.celebrity_extension_response.platform"> / </span>
                        <span>{{scope.row.celebrity_extension_response.fans_count | capitalizeV}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='红人佣金(%)' prop='commission_rate' width="100" align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.commission_rate}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='审核状态' width="100" prop='deleted' align="center">
                    <template slot-scope="scope">
                        <span v-if="scope.row.deleted == 0">未审核</span>
                        <span v-else-if="scope.row.deleted == 1">一级审核通过</span>
                        <span v-else-if="scope.row.deleted == -1">一级审核未通过</span>
                        <span v-else-if="scope.row.deleted == 2">二级审核通过</span>
                        <span v-else-if="scope.row.deleted == -2">二级审核未通过</span>
                        <span v-else-if="scope.row.deleted == 3">洽谈中</span>
                        <span v-else-if="scope.row.deleted == -3">三级审核未通过</span>
                        <span v-else-if="scope.row.deleted == 4">合同已签</span>
                        <span v-else-if="scope.row.deleted == 5">发布完成</span>
                        <span v-else-if="scope.row.deleted == -5">取消合作</span>
                    </template>
                </el-table-column>
                <el-table-column label='商品名称' prop='goods_name' :show-overflow-tooltip="true" width="200" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.goods_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='价格机制' prop='celebrity_extension_response.price_setting' width="100" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.celebrity_extension_response.price_setting}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='链接费' prop='celebrity_extension_response.link_price' width="100" align="right">
                    <template slot-scope="scope">
                        <span>{{ scope.row.celebrity_extension_response.link_price}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='税点税费(%)' prop='celebrity_extension_response.tax' width="100" align="right">
                    <template slot-scope="scope">
                        <span>{{ scope.row.celebrity_extension_response.tax}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='保ROI' prop='celebrity_extension_response.roi' width="100" align="right">
                    <template slot-scope="scope">
                        <span>{{ scope.row.celebrity_extension_response.roi}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='保ROI理由' prop='celebrity_extension_response.roi_reason' width="100" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.celebrity_extension_response.roi_reason}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='最低保本销量' prop='celebrity_extension_response.min_sales_volume' width="120" align="right">
                    <template slot-scope="scope">
                        <span>{{ scope.row.celebrity_extension_response.min_sales_volume}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='纯佣是否亏本' prop='celebrity_extension_response.is_loss' width="100" align="center">
                    <template slot-scope="scope">
                        <span v-if="scope.row.celebrity_extension_response.is_loss === 0">否</span>
                        <span v-if="scope.row.celebrity_extension_response.is_loss === 1">是</span>
                    </template>
                </el-table-column>
                <el-table-column label='直播时间' prop='celebrity_extension_response.live_date' width="140" align="left">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.celebrity_extension_response.live_date)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='适合品牌' prop='match_brands' width="120" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.match_brands}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='沟通记录' prop='recent_record' width="120" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.recent_record}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='推荐理由' prop='pick_view' width="120" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.pick_view}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='审核备注' prop='delete_view' width="120" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.delete_view}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='申请人' prop='create_name' width="100" align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.create_name}}</span>
                    </template>
                </el-table-column>
            </el-table>
            <Contextmenu ref="menu" append="dialog">
                <div slot="menuList">
                    <el-dropdown-item size="mini" :disabled="activeTableRow.cur_aud_level != 0 && activeTableRow.cur_aud_level != 3" icon="el-icon-edit-outline" @click.native="handleEditStar(activeTableRow)">
                        <span>编辑</span>
                    </el-dropdown-item>
                    <el-dropdown-item size="mini" :disabled="activeTableRow.deleted > 0?true:false" icon="el-icon-delete-solid" @click.native="handleDeleteStar(activeTableRow)">
                        <span>删除</span>
                    </el-dropdown-item>
                    <el-dropdown-item size="mini" icon="el-icon-edit-outline" :disabled="(activeTableRow.cur_aud_level == 0) || (activeTableRow.deleted < 0 || activeTableRow.aud_lv <= activeTableRow.deleted) || (activeTableRow.cur_aud_level == 3 ? false : (activeTableRow.cur_aud_level - activeTableRow.deleted != 1))" @click.native="handleCheckStar(activeTableRow)">
                        <span>通过</span>
                    </el-dropdown-item>
                    <el-dropdown-item size="mini" icon="el-icon-edit-outline" :disabled="(activeTableRow.cur_aud_level == 0) || (activeTableRow.deleted < 0 || activeTableRow.aud_lv <= activeTableRow.deleted) || (activeTableRow.cur_aud_level == 3 ? false : (activeTableRow.cur_aud_level - activeTableRow.deleted != 1))"  @click.native="handleRejectStar(activeTableRow)">
                        <span>驳回</span>
                    </el-dropdown-item>
                    <el-dropdown-item size="mini" icon="el-icon-edit-outline" :disabled="(activeTableRow.deleted == 0 || activeTableRow.deleted == 5) ? true : (activeTableRow.cur_aud_level == 3 ? false : (activeTableRow.cur_aud_level != Math.abs(activeTableRow.deleted)))" @click.native="handleRevoke(activeTableRow)">
                        <span>撤销审核</span>
                    </el-dropdown-item>
                    <el-dropdown-item size="mini" @click.native="handleKolSimple(activeTableRow)" icon="el-icon-document">
                        <span>审核记录</span>
                    </el-dropdown-item>
                    <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleBasicInfo(activeTableRow)">
                        <span>基础信息</span>
                    </el-dropdown-item>
                    <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenInfo(activeTableRow)">
                        <span>平台信息</span>
                    </el-dropdown-item>
                    <el-dropdown-item :disabled="activeTableRow.is_bd == 0" size="mini" icon="el-icon-document" @click.native="handleBD(activeTableRow)">
                        <span>BD信息</span>
                    </el-dropdown-item>
                </div>
            </Contextmenu>
        </el-dialog>
        <!-- 合作记录的模态框 -->
        <el-dialog :append-to-body="true" :title="'合作效果——'+resRedMan" :visible.sync="dialogTableVisible1" width="80%">
            <el-table :key="22" ref="table" :data="formdataResult" border fit stripe highlight-current-row style="width: 100%;" :height="400" header-cell-class-name="headerstyle">
                <el-table-column label='商品名称' width="200" prop='goods_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name}}</span>
                </template>
                </el-table-column>
                <el-table-column label='推广平台' width="100" prop='plateform' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.plateform}}</span>
                </template>
                </el-table-column>
                <el-table-column label='合作形式' width="120" prop='work_type' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.work_type}}</span>
                </template>
                </el-table-column>
                <el-table-column label='推广时间' width="140" prop='work_time' align="left">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.work_time)}}</span>
                </template>
                </el-table-column>
                <el-table-column label='合作价位' width="90" prop='price' align="left">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.price)}}</span>
                </template>
                </el-table-column>
                <el-table-column label='作品链接' width="120" prop='url' align="left">
                <template slot-scope="scope">
                    <a v-if="scope.row.pay_photo" target="view_window" :href="scope.row.url">
                    <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
                </template>
                </el-table-column>
                <el-table-column label='媒介专员评论' prop='comment_zy' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.comment_zy}}</span>
                </template>
                </el-table-column>
                <el-table-column label='旗舰店长评论' prop='comment_shoper' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.comment_shoper}}</span>
                </template>
                </el-table-column>
                <el-table-column label='数据专员评论' prop='comment_data' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.comment_data}}</span>
                </template>
                </el-table-column>
                <el-table-column label='媒介主管评论' prop='comment_master' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.comment_master}}</span>
                </template>
                </el-table-column>
            </el-table>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogTableVisible1 = false">关闭</el-button>
            </div>
        </el-dialog>
        <!-- 编辑直播内容 -->
        <EditLiveContent ref="EditLiveContent" :id="activeTableRow.id" @handleComplateUpdate="handleComplateUpdate"></EditLiveContent>
        <!-- 通过和驳回 -->
        <AdoptReject ref="AdoptReject" :apply_id="apply_id" :celebrity_id="celebrity_id" :price="price" @handleEmitAuit="handleEmitAuit"></AdoptReject>
        <!-- 审核记录 -->
        <AuditLogRecond ref="AuditLogRecond"></AuditLogRecond>
        <!-- 基础信息 -->
        <BasicInfoEditCommon ref="BasicInfoEditCommon" @handleComplateUpdate="handleComplateUpdate" :title="'编辑'" :titleName="1" :rowData="rowDataObj"></BasicInfoEditCommon>
        <!-- 平台信息 -->
        <InformationPlatform ref="InformationPlatform" :celebrityId="celebrity_id" :Name="activeTableRow.nick_name" :FansVoteEchartsId="'promotionPlan'"></InformationPlatform>
        <!-- BD信息 -->
        <BDInfo ref="BDInfo"></BDInfo>
      
    </div>  
</template>

<script>
import {
    UpdateCelebrityToApply, // 删除
    CancelAuditOneInPromotionApply, // 撤销审核
    GetInternetCelebrityList, // 基础信息
    GetWorkResultById, // 直播编辑
    GetWorkListById, // 合作效果
} from "@/api/media";
import { GetSkuByBrand, GetBaseDataByCodetype } from "@/api/common";
import { parseTime, amountFormat } from "@/utils/index";
import waves from "@/directive/waves"; // Waves directive
import Contextmenu from "@/components/Contextmenu";
import EditLiveContent from "./EditLiveContent"; // 编辑直播内容
import AdoptReject from "./AdoptReject"; // 审核驳回通用组件
import AuditLogRecond from "./AuditLogRecond"; // 审核记录
import BDInfo from "./BDInfo"; // BD信息
import BasicInfoEditCommon from "./BasicInfoEditCommon"; // 基础信息通用组件
import InformationPlatform from "./InformationPlatform"; // 平台信息组件
export default {
    name:'LiveKolAudit',
    components:{
        Contextmenu,
        EditLiveContent,
        AdoptReject,
        AuditLogRecond,
        BDInfo,
        BasicInfoEditCommon,
        InformationPlatform
    },
    props:{
        apply_id:[String,Number],
        messageGoodName:[String,Number],
        messageLevelCoput:[String,Number],
        messageApplyNo:[String,Number],
        messageBrand:[String,Number],
        messageYM:[String,Number],
        list:{
            type:Array,
            default:() => []
        },
    },
    data(){
        return {
            BASE_CDN_API:process.env.BASE_CDN_API,
            dialogVisibleStar:false, // 直播KOL 审核
            activeTableRow:{},
            celebrity_id:null,
            price:'',
            rowDataObj:{}, // 基础信息
            liveObj:{}, // 直播信息
            showTextfc:["较差","不好","一般","好","很好"],
            dialogTableVisible1:false, // 合作效果
            resRedMan:'',//合作效果
            formdataResult:[], // 合作效果
        }
    },
    filters:{
        capitalizeV(val){
            if(val < 10000){
                return val;
            }else{
                return val / 10000 + '万';
            }
                
        }
    },
    methods:{
        parseTime,
        amountFormat,
        // 打开kol审核
        handleDiaOpen(){
            this.dialogVisibleStar = true;
        },
        openMenu(row, column, event) {
            this.$refs.menu.openMenu(row, column, event);
            this.activeTableRow = row;
        },
        // 直播编辑
        handleEditStar(row){
            this.$refs['EditLiveContent'].handleDiaOpenEditLive();
        },
        // 删除
        handleDeleteStar(row){
            this.$confirm("确定删除吗?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
        }).then(() => {
                row.celebrity_id = -1;
                UpdateCelebrityToApply(row).then(res => {
                    if (res.data.res_status_code == 0) {
                    this.$message({
                        type: "success",
                        message: "删除成功"
                    });
                    this.$emit('handleGetListBack')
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
        // 通过
        handleCheckStar(row){
            this.celebrity_id = row.celebrity_id;
            this.price = row.price;
            this.$refs['AdoptReject'].handleDiaOpenRemark();
        },
        // 驳回
        handleRejectStar(row){
            this.price = row.price;
            this.celebrity_id = row.celebrity_id;
            this.$refs['AdoptReject'].handleDiaOpenReject();
        },
        //!通过和驳回后查询
        handleEmitAuit(val){
            this.$emit('handleEmitAuit',val,true);
        },
        // 撤销审核
        handleRevoke(row){
            this.$confirm("是否撤销审核?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
        })
            .then(() => {
            this.celebrity_id = row.celebrity_id;
            this.price = row.price;
            CancelAuditOneInPromotionApply({
                apply_id: this.apply_id,
                celebrity_id: this.celebrity_id,
            }).then(res => {
                if(res.data.res_status_code == 0){
                this.$message({
                    type: "success",
                    message: '撤销成功！'
                });
                this.$emit('handleGetListBack')
                }else{  
                this.$message({
                    type: "error",
                    message: res.data.res_message
                });
                }
            })
            })
            .catch(() => {
            this.$message({
                type: "info",
                message: "已取消撤销操作"
            });
            }); 
        },
        //审核记录
        handleKolSimple(row){
            this.$refs['AuditLogRecond'].handleDiaOpenLog(row);
        },
        //!基础信息返回
        handleComplateUpdate(){
            this.$emit('handleComplateUpdate');
        },
        // 基础信息
        handleBasicInfo(row){
             GetInternetCelebrityList({
                nick_name: row.nick_name,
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
        // 平台信息
        handleOpenInfo(row){
            this.celebrity_id = row.celebrity_id;
            this.$refs["InformationPlatform"].handleGetPlateRequest(
                row.celebrity_id
            );
        },
        // BD信息
        handleBD(row){
            this.$refs["BDInfo"].handleBD(row);
        },
        // 合作效果调用
        handleLinkToRed(celebrity_id, resRedMan) {
            this.dialogTableVisible1 = true;
            this.resRedMan = resRedMan;
            GetWorkListById({
                celebrity_id
            }).then(res => {
                if (res.data.res_status_code == 0) {
                this.formdataResult = res.data.res_content.data_list;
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

<style scope>
.mb-10 {
  margin-bottom: 10px;
}
.mt-10 {
  margin-top: 10px;
}
</style>