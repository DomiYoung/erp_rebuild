<template>
    <div>
        <el-dialog :title="title" :visible.sync="dialogVisibleAE" width="90%" top="1vh" min-height="500px;" :append-to-body="true">
            <el-form class="ruleFormAE" :model="ruleFormAE" ref="ruleFormAE" :rules="rulesAE" label-position="right" label-width="140px">
                <el-row :gutter="10" style="padding:10px;">
                    <el-col :span="12" style="padding-right:30px;border-right:1px solid #DCDFE6">
                        <el-row :gutter="10">
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="昵称" prop="nick_name">
                                <el-input v-trim v-model="ruleFormAE.nick_name"></el-input>
                            </el-form-item> 
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="真实姓名" prop="real_name">
                                <el-input v-trim v-model="ruleFormAE.real_name"></el-input>
                            </el-form-item> 
                        </el-col>
                        </el-row>
                        <!-- 2019/9/3新增字段需求 -->
                        <el-row :gutter="10">
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="年龄" prop="age">
                                <el-input v-trim v-model="ruleFormAE.age"></el-input>
                            </el-form-item> 
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="出生日期" prop="birthday">
                                <el-date-picker
                                    style="width:100%;"
                                    v-trim v-model="ruleFormAE.birthday"
                                    type="date"
                                    value-format="yyyy-MM-dd"
                                    placeholder="选择日期">
                                </el-date-picker>
                            </el-form-item> 
                        </el-col>
                        </el-row>
                        <el-row :gutter="10">
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="微信号" prop="wx">
                                <el-input v-trim v-model="ruleFormAE.wx"></el-input>
                            </el-form-item> 
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="职业" prop="job">
                                <el-input v-trim v-model="ruleFormAE.job"></el-input>
                            </el-form-item> 
                        </el-col>
                        </el-row>
                        <el-row :gutter="10">
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="学历" prop="education">
                                <el-select v-trim v-model='ruleFormAE.education' clearable filterable  style="width: 100%;" class="filter-item">
                                    <el-option v-for="item in educationList" :key="item.name" :label="item.name" :value="item.name">
                                    </el-option>
                                </el-select>
                            </el-form-item> 
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="毕业院校" prop="college">
                                <el-input v-trim v-model="ruleFormAE.college"></el-input>
                            </el-form-item> 
                        </el-col>
                        </el-row>
                        <el-row :gutter="10">
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="专业" prop="major">
                                <el-input v-trim v-model="ruleFormAE.major"></el-input>
                            </el-form-item> 
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="类型" prop="label">
                                <el-select multiple v-trim v-model='ruleFormAE.label' clearable filterable  style="width: 100%;" class="filter-item">
                                    <el-option v-for="item in labelList" :key="item.name" :label="item.name" :value="item.name">
                                    </el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        </el-row>
                        <!-- 2019/9/3新增字段需求End -->
                        <el-row :gutter="10">
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="是否正在BD" prop="is_bd">
                            <el-radio-group v-trim v-model="ruleFormAE.is_bd" @change="handleChangeBd">
                                <el-radio :label="1">是</el-radio>
                                <el-radio :label="0">否</el-radio>
                            </el-radio-group>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="更新频率" prop="update_frequency">
                                <el-input v-trim v-model="ruleFormAE.update_frequency"></el-input>
                            </el-form-item>
                        </el-col> 
                        </el-row>
                        <el-row :gutter="10">
                            <el-col :span="12">
                            <el-form-item label-width="100px" label="全职/兼职博主" prop="is_fulltime">
                                <el-radio-group v-trim v-model="ruleFormAE.is_fulltime">
                                    <el-radio :label="1">全职</el-radio>
                                    <el-radio :label="0">兼职</el-radio>
                                </el-radio-group>
                            </el-form-item>
                            </el-col>
                            <el-col :span="12">
                            <el-form-item label-width="100px" label="适合品牌" prop="match_brands">
                                <el-select multiple
                                    v-trim v-model="ruleFormAE.match_brands" clearable filterable placeholder="请选择" style="width:100%;">
                                    <el-option v-for="item in brandList" :key="item.brand_short_name" :label="item.brand_name" :value="item.brand_short_name">
                                    </el-option>
                                </el-select>
                            </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="10">
                        <el-col :span="12">  
                            <el-form-item label-width="100px" label="是否内部" prop="is_inside">
                                <el-radio-group v-trim v-model="ruleFormAE.is_inside">
                                    <el-radio :label="1">是</el-radio>
                                    <el-radio :label="0">否</el-radio>
                                </el-radio-group>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">  
                            <el-form-item label-width="100px" label="是否参与结算" prop="is_hr_account">
                                <el-radio-group v-trim v-model="ruleFormAE.is_hr_account">
                                    <el-radio label="Y">是</el-radio>
                                    <el-radio label="N">否</el-radio>
                                </el-radio-group>
                                <span style="color:red">(该字段仅用于缙添广告系统)</span>
                            </el-form-item>
                        </el-col>
                        </el-row>
                        <el-row :gutter="10">
                        <el-col :span="12"> 
                            <el-form-item label-width="100px" label="手机号" prop="phone">
                                <el-input v-trim v-model.number="ruleFormAE.phone"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="详细地址" prop="address">
                                <el-input v-trim v-model="ruleFormAE.address"></el-input>
                            </el-form-item>
                        </el-col>
                        </el-row> 
                        <el-row :gutter="10">
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="公司/个人" prop="is_cp">
                                <el-radio-group v-trim v-model="ruleFormAE.is_cp" @change="handleChangeCp">
                                    <el-radio :label="1">公司</el-radio>
                                    <el-radio :label="0">个人</el-radio>
                                </el-radio-group>
                            </el-form-item>
                            <el-form-item label-width="100px" v-if="isCpFlag" label="" prop="company_id">
                                <el-col :span="22">
                                    <el-select 
                                    v-trim v-model="ruleFormAE.company_id" clearable filterable placeholder="请选择" style="margin-top:10px;width:100%;">
                                    <el-option v-for="item in companyList" :key="item.id" :label="item.company_short_name" :value="item.id">
                                    </el-option>
                                    </el-select>
                                </el-col>
                                <el-col :span="2">
                                    <el-button @click="handleOpenAddCompany" style="margin-top:10px;" type="primary">+</el-button>
                                </el-col>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="所在地" prop="lacation">
                                <el-input v-trim v-model="ruleFormAE.lacation"></el-input>
                            </el-form-item>
                        </el-col>
                        </el-row>
                        <el-row :gutter="10">
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="店铺名称" prop="shop">
                                <el-input v-trim v-model="ruleFormAE.shop"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="适合价格" prop="price_level">
                                <el-select v-trim v-model='ruleFormAE.price_level' filterable  style="width: 100%;" class="filter-item">
                                    <el-option v-for="item in price_level" :key="item.value" :label="item.name" :value="item.value">
                                    </el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        </el-row>
                        <el-row :gutter="10">
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="粉丝粘性" prop="fans_sticky">
                                <el-rate v-trim v-model="ruleFormAE.fans_sticky" show-text :texts="showTextfc" text-color="#ff9900">
                                </el-rate>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="内容质量" prop="content_quality">
                                <el-rate v-trim v-model="ruleFormAE.content_quality" show-text :texts="showTextfc" text-color="#ff9900">
                                </el-rate>
                            </el-form-item>
                        </el-col>
                        </el-row>
                        <el-row :gutter="10">
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="肤质" prop="skin_type">
                                <el-input type="textarea" :rows="3" v-trim v-model="ruleFormAE.skin_type"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="彩妆诉求" prop="cosmetics_request">
                                <el-input type="textarea" :rows="3" v-trim v-model="ruleFormAE.cosmetics_request"></el-input>
                            </el-form-item>
                        </el-col> 
                        </el-row>
                        <el-row :gutter="10">
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="红人优势" prop="content_type">
                                <el-input type="textarea" :rows="3" v-trim v-model="ruleFormAE.content_type"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="曾合作品牌" prop="worked_brand">
                                <el-input type="textarea" :rows="3" v-trim v-model="ruleFormAE.worked_brand"></el-input>
                            </el-form-item>
                            </el-col>
                        </el-row>
                        <!-- end -->
                    </el-col>
                    <el-col :span="12" v-if="isBdFlag" style="padding-left:10px;">
                        <el-row :gutter="10">
                            <el-col :span="12">
                            <el-form-item label="初次接触时间" prop="first_contact_time">
                                <el-input disabled v-trim v-model="ruleFormAE.first_contact_time"></el-input>
                            </el-form-item> 
                        </el-col>
                        </el-row>
                        <el-row :gutter="10">
                            <!-- 2019-09-03新加 -->
                            <el-col :span="12">
                                <el-form-item label="签约状态" prop="contractual_status">
                                    <el-select v-trim v-model='ruleFormAE.contractual_status' clearable  filterable  style="width: 100%;" class="filter-item">
                                        <el-option v-for="item in contrstatusList" :key="item.value" :label="item.name" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="合同编号" prop="contract_no">
                                    <el-input v-trim v-model="ruleFormAE.contract_no"></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="10">
                        <el-col :span="12">
                                <el-form-item label="合同进展" prop="contract_progress">
                                    <el-select v-trim v-model='ruleFormAE.contract_progress' clearable  filterable  style="width: 100%;" class="filter-item">
                                        <el-option v-for="item in contractProList" :key="item.value" :label="item.name" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="合同日期" prop="agree_date">
                                <el-date-picker
                                style="width:49%;"
                                v-trim v-model="ruleFormAE.agree_date"
                                type="date"
                                value-format="yyyy-MM-dd"
                                placeholder="选择日期">
                                </el-date-picker>
                                <el-date-picker
                                style="width:49%;"
                                v-trim v-model="ruleFormAE.date_due"
                                type="date"
                                value-format="yyyy-MM-dd"
                                placeholder="选择日期">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>
                        </el-row>
                        <!-- 添加是否授信 -->
                        <el-row :gutter="10">
                            <el-col :span="12">
                            <el-form-item label="是否授信" prop="credit_flag">
                                <el-radio-group v-trim v-model="ruleFormAE.credit_flag">
                                        <el-radio label="Y">是</el-radio>
                                        <el-radio label="N">否</el-radio>
                                </el-radio-group>
                            </el-form-item> 
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="授信金额" prop="credit_amount">
                                <el-input :disabled="ruleFormAE.credit_flag == 'N'" type="text" v-trim v-model="ruleFormAE.credit_amount"></el-input>
                            </el-form-item> 
                        </el-col>
                        </el-row>
                        <el-row :gutter="10">
                            <el-col :span="12">
                                <el-form-item label="BD状态" prop="bd_status">
                                    <el-select v-trim v-model='ruleFormAE.bd_status'  filterable  style="width: 100%;" class="filter-item" @change="handleBDStatusChange">
                                        <el-option v-for="item in bdStatusList" :key="item.value" :label="item.name" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                            <el-form-item label="原始报价" prop="first_price">
                                <el-input v-trim v-model="ruleFormAE.first_price"></el-input>
                            </el-form-item> 
                        </el-col>
                        </el-row>
                        <el-row :gutter="10">
                            <el-col :span="12">
                                <el-form-item label="孵化部门内部评估" prop="internal_evaluation">
                                    <el-select v-trim v-model='ruleFormAE.internal_evaluation' clearable  filterable  style="width: 100%;" class="filter-item">
                                        <el-option v-for="item in internalEvaList" :key="item.value" :label="item.name" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="已交接给孵化小组" prop="to_hatch_group">
                                    <el-radio-group v-trim v-model="ruleFormAE.to_hatch_group">
                                        <el-radio :label="1">是</el-radio>
                                        <el-radio :label="0">否</el-radio>
                                    </el-radio-group>
                                </el-form-item> 
                            </el-col>
                        </el-row>
                        <el-row :gutter="10">
                            <el-col :span="12">
                                <el-form-item label="是否有签约意愿" prop="have_intention">
                                    <el-radio-group v-trim v-model="ruleFormAE.have_intention">
                                        <el-radio :label="1">是</el-radio>
                                        <el-radio :label="0">否</el-radio>
                                    </el-radio-group>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="是否愿意来上海发展" prop="will_to_sh">
                                    <el-radio-group v-trim v-model="ruleFormAE.will_to_sh">
                                        <el-radio :label="1">是</el-radio>
                                        <el-radio :label="0">否</el-radio>
                                    </el-radio-group>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="10">
                            <el-col :span="12">
                                <el-form-item label="特长爱好" prop="skill">
                                <el-input type="textarea" :rows="3" v-trim v-model="ruleFormAE.skill"></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="红人诉求" prop="request">
                                <el-input type="textarea" :rows="3" v-trim v-model="ruleFormAE.request"></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="10">
                            <el-col v-if="refuseFlag" :span="12">
                                <el-form-item label="拒绝签约原因" prop="refuse_reason">
                                <el-input type="textarea" :rows="3" v-trim v-model="ruleFormAE.refuse_reason"></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <!-- 沟通记录 -->
                        <div class="contracLog" >
                            <el-row class="mt-10" :gutter="10">
                                <el-col :span="4" style="text-align:center;font-weight:700;">  
                                <span> 沟通记录：</span>
                                </el-col>
                                <el-col :span="10">
                                <el-input type="textarea" :rows="4" v-trim v-model="ruleFormAE.last_records"></el-input>
                                </el-col>
                            </el-row>
                            <div class="commData" v-if="titleName == 1">
                                <el-table
                                :height="320"
                                :data="commData"
                                stripe
                                border
                                style="width: 100%">
                                <el-table-column
                                label="序号"
                                type="index"
                                width="80">
                                </el-table-column>
                                <el-table-column
                                prop="operation_log"
                                label="沟通记录"
                                align="left"
                                >
                                </el-table-column>
                                <el-table-column
                                prop="user_name"
                                label="沟通人"
                                align="center"
                                width="120"
                                >
                                </el-table-column>
                                <el-table-column
                                prop="operation_date_time"
                                align="center"
                                width="220"
                                label="沟通时间">
                                    <template slot-scope="scope">
                                        <span>{{ parseTime(scope.row.operation_date_time) }}</span>
                                    </template>
                                </el-table-column>
                                </el-table>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </el-form>
            <el-row>
                <el-col :span="12" style="text-align:center;margin-top:40px;">
                    <el-button @click="dialogVisibleAE = false">取 消</el-button>
                    <el-button type="primary" @click="handleDiaSure">确 定</el-button>
                </el-col>
            </el-row>
        </el-dialog>
        <!-- 新增公司 -->
        <el-dialog title="新增" :visible.sync="dialogFormVisibleCompany" :append-to-body="true" width="700px">
             <el-form ref="sendCompany" :model="formdataCompany" :rules="formdataCompanyRules" label-position="right" label-width="150px">
                <el-form-item label="公司名称（全称）" prop="company_name">
                     <el-input type="text" v-trim v-model="formdataCompany.company_name" placeholder='请输入公司名称（全称）' clearable></el-input>    
                </el-form-item>
                <el-form-item label="公司简称" prop="company_short_name">
                     <el-input type="text" v-trim v-model="formdataCompany.company_short_name" placeholder='公司简称' clearable></el-input>    
                </el-form-item>
                <el-form-item label="企业类型" prop="enterprises_type">
                    <el-select v-trim v-model='formdataCompany.enterprises_type' filterable style="width:100%" placeholder='请选择选择企业类型'>
                        <el-option v-for="item in enterprises_typeList" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>    
                </el-form-item>
                <el-form-item label="联系人" prop="relator">
                     <el-input type="text" v-trim v-model="formdataCompany.relator" placeholder='请输入联系人' clearable></el-input>    
                </el-form-item>
                <el-form-item label="联系电话" prop="contact_tel">
                     <el-input type="text" v-trim v-model="formdataCompany.contact_tel" placeholder='请输入联系电话' clearable></el-input>    
                </el-form-item>
                <el-form-item label="微信" prop="contact_wx">
                     <el-input type="text" v-trim v-model="formdataCompany.contact_wx" placeholder='请输入微信' clearable></el-input>    
                </el-form-item>
                <el-form-item label="联系地址" prop="address">
                     <el-input type="text" v-trim v-model="formdataCompany.address" placeholder='请输入联系地址' clearable></el-input>    
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisibleCompany = false">取消</el-button>
                <el-button type="primary" @click="submitApplyCompany">确认</el-button>
            </div>
        </el-dialog>
    </div>
</template>


<script>
import waves from "@/directive/waves"; // Waves directive
import { logList } from "@/api/log"; // 沟通记录
import { parseTime, amountFormat } from "@/utils/index";
import {
  GetCelebrityCompanyList, // 公司option接口
  SaveCelebrityCompany, // 新增公司确定
  GetInnerBranddList, // 红人适合品牌
  InterUpdateCelebrityInfo, // 新增编辑确定的按钮
} from "@/api/media";
import { GetBaseDataByCodetype,GetInternalBrandList } from "@/api/common";
export default {
    name: "BasicInfoEditCommon",
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
        title:{
            type:String,
            default:'新增'
        },
        titleName:{
            type:Number,
            default:0 // 0代表新增,1代表编辑
        },
        rowData:{
            type:Object,
            default:() => {}
        }
    },

    data(){
        return {
            dialogFormVisibleCompany:false,
            formdataCompany:{
                id:null,
                company_name:'', // 公司名称
                company_short_name:'', //简称 
                enterprises_type:'', // 企业类型
                relator:'', // 联系人
                contact_tel:'', // 联系电话
                contact_wx:'', // 微信
                address:'', // 地址
            },
            formdataCompanyRules:{
                company_name:[{ required: true, message: '请输入公司名称', trigger: 'change' }],
                company_short_name:[{ required: true, message: '请输入公司简称', trigger: 'change' }],
                enterprises_type:[{ required: true, message: '请选择企业类型', trigger: 'change' }],
            },
            enterprises_typeList:[
                {
                    label:'境内',
                    value:'0'
                },
                {
                    label:'境外',
                    value:'1'
                }
            ], // 企业类型
            dialogVisibleAE:false,
            showTextfc:["较差","不好","一般","好","很好"],
            showTextprice:["低","一般","中","高","极高"],
            companyList:[], // 公司下拉框
            isCpFlag:false, // 公司个人框显示或隐藏
            isBdFlag:false, // 是否BD显示填写内容
            educationList:[
                {
                    name:'中专及以下'
                },
                {
                    name:'本科'
                },
                {
                    name:'硕士'
                },
                {
                    name:'博士及以上'
                }
            ], // 学历
            labelList:[], // 类型
            price_level: [], // 适合价格
            brandList:[], // 适合品牌
            // 正在BD下拉框
            bdStatusList:[
                {name:"跟进中",value:"0"},
                {name:"已签约",value:"1"},
                {name:"已拒绝",value:"2"},
            ], // BD状态
            contrstatusList:[], // 签约状态
            contractProList:[], // 合同进展
            internalEvaList:[], // 孵化部门内部评估 
            commData:[], // 沟通记录
            refuseFlag:false, // 新增编辑拒绝框得展示
            ruleFormAE:{
                id: null, // 需要传的id
                nick_name: "", // 昵称
                is_inside: 0, // 是否内部
                is_hr_account:'N', // 是否参与结算
                phone: "", // 联系方式
                address:"", // 联系地址
                is_cp:0, // 公司个人
                company_id: null, // 公司/个人
                shop: "", // 店铺名称
                price_level: null, // 适合价格
                fans_sticky: null, // 粉丝粘性
                content_quality: null, // 内容质量
                cosmetics_request: "", // 彩妆诉求
                content_type: "", // 内容类型
                skin_type: "", // 肤质，
                match_brands:null, //适合品牌 
                label:null, // 标签 
                lacation:'', // 所在地
                content:'', // 内容
                is_bd:0, // 是否红人BD
                update_frequency:'', // 更新频率
                is_fulltime:null, // 全职兼职/博主
                // 2019-09-03新增字段
                first_contact_time:'', // 初次接触时间 
                real_name:'', // 真实姓名必填
                age:'', // 年龄必填
                birthday:'',//出生日期必填
                wx:'',// 微信非必填
                job:'', // 职业，必填
                education:'',// 学历必填
                major:'', // 必填专业
                college:'', // 毕业院校必填
                worked_brand:'',// 曾合作品牌
                // BD表单数据
                bd_status:'', // BD状态
                first_price:'',// 原始报价必填
                contract_progress:'', // 合同进展
                internal_evaluation:'', // 孵化部门内部评估
                to_hatch_group:null,// 已交接给孵化小组
                have_intention:null,// 是否有签约意愿
                will_to_sh:null, // 是否愿意来上海发展
                refuse_reason:'', // 拒绝签约原因
                request:'', // 红人诉求
                skill:'', // 特长爱好
                // 2019-09-03新增字段
                contractual_status:'',//签约状态
                agree_date:'', // 合同签约日期
                date_due:'',// 合同到期日
                // ----
                last_records:'', // 沟通记录
                credit_flag:'',// 是否授信
                credit_amount:'', // 授信金额
                contract_no:'', // 合同编号
            },
            rulesAE:{}
        }
    },
    created(){
        this.handleCompanyOption(); // 公司options接口
        // BD内部评估
        GetBaseDataByCodetype({ codetype: "cele_in_eva" }).then(
            response => {
            if (response.data.res_status_code == 0) {
                this.internalEvaList = response.data.res_content;
            } else {
                this.$message({
                type: "error",
                message: response.data.res_message
                });
            }
            }
        );
        // 合同进展
        GetBaseDataByCodetype({ codetype: "cele_con_pro" }).then(
            response => {
            if (response.data.res_status_code == 0) {
                this.contractProList = response.data.res_content;
            } else {
                this.$message({
                type: "error",
                message: response.data.res_message
                });
            }
            }
        );
        // 签约状态
        GetBaseDataByCodetype({ codetype: "cele_con_status" }).then(
            response => {
            if (response.data.res_status_code == 0) {
                this.contrstatusList = response.data.res_content;
            } else {
                this.$message({
                type: "error",
                message: response.data.res_message
                });
            }
            }
        );
        // 适合价格
        GetBaseDataByCodetype({ codetype: "cele_price_lv" }).then(
            response => {
                if (response.data.res_status_code == 0) {
                    this.price_level = response.data.res_content;
                } else {
                    this.$message({
                    type: "error",
                    message: response.data.res_message
                    });
                }
            }
        );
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
        // 适合品牌
        GetInnerBranddList().then(response => {
            if (response.data.res_status_code == 0) {
                this.brandList = response.data.res_content;
            } else {
            this.$message({
                type: "error",
                message: response.data.res_message
            });
            }
        });
    },
    methods:{
        parseTime,
        amountFormat,
        //!打开弹框的方法
        handleDiaOpen(){
            this.dialogVisibleAE = true;
        },
        // 拒绝原因
        handleBDStatusChange(val){
            this.ruleFormAE.refuse_reason = ''
            if(val == 2){
                this.refuseFlag = true;
            }else{
                this.refuseFlag = false;
            }
        },
        // 点击是否bd切换
        handleChangeBd(val){
            if(val == 1){
                this.isBdFlag = true;
            }else{
                this.isBdFlag = false;
            }
        },
        // 公司个人
        handleChangeCp(val){
            if(val == 1){
                this.isCpFlag = true;
                this.ruleFormAE.company_id = null
            }else{
                this.isCpFlag = false;
                // 将公司id置为0
                this.ruleFormAE.company_id = null
            }
        },
        // 公司option接口
        handleCompanyOption(){
            GetCelebrityCompanyList().then(response => {
                if (response.data.res_status_code == 0) {
                    this.companyList = response.data.res_content.data_list;
                } else {
                    this.$message({
                        type: "error",
                        message: response.data.res_message
                    });
                }
            });
        },
        // 公司确认的接口
        handleOpenAddCompany(){
            this.dialogFormVisibleCompany = true;
            this.$nextTick(() => {
                this.$refs['sendCompany'].resetFields(); // 打开之前清空一次
            })
        },
        // 新增公司确定按钮
        submitApplyCompany(){
            this.$refs['sendCompany'].validate((valid) => {
                if (valid) {
                    this.formdataCompany.id = 0;
                    SaveCelebrityCompany(this.formdataCompany).then(res => {
                    if(res.data.res_status_code == 0){
                        this.$message({
                            type:'success',
                            message:'操作成功！'
                        })
                        this.dialogFormVisibleCompany = false;
                        this.handleCompanyOption(); // 刷新公司option
                    }else{
                        this.$message({
                            type:'error',
                            message:res.data.res_message
                        })
                    }
                })
                }else{
                return false;
                }
            })
        },
         // 点击新增编辑确定按钮
        handleDiaSure() {
        this.$refs["ruleFormAE"].validate(valid => {
            if (valid) {
                if (this.titleName == 0) {
                    // 新增确定
                    this.ruleFormAE.id = 0;
                }
                let arr = this.ruleFormAE.match_brands;
                let arrlabel = this.ruleFormAE.label;
                this.ruleFormAE.match_brands = arr ? arr.join(',') : '';
                this.ruleFormAE.label = arrlabel ? arrlabel.join(','):'';
                // 选择如果是个人则companyId 为0
                if(this.ruleFormAE.is_cp == 0){
                    this.ruleFormAE.company_id = '0';
                }
                if(this.ruleFormAE.is_bd == 0){
                    this.ruleFormAE.bd_status = '';
                    this.ruleFormAE.contract_progress = '';
                    this.ruleFormAE.internal_evaluation = '';
                    this.ruleFormAE.to_hatch_group = '';
                    this.ruleFormAE.have_intention = null;
                    this.ruleFormAE.will_to_sh = null;
                    this.ruleFormAE.refuse_reason = '';
                    this.ruleFormAE.request = '';
                    this.ruleFormAE.skill = '';
                    this.ruleFormAE.last_records = '';
                    this.ruleFormAE.contractual_status = '';
                    this.ruleFormAE.agree_date = '';
                    this.ruleFormAE.date_due = '';
                    this.ruleFormAE.credit_flag = '';
                    this.ruleFormAE.credit_amount = '';
                    this.ruleFormAE.contract_no = '';
                }
                InterUpdateCelebrityInfo({ ...this.ruleFormAE }).then(res => {
                    if (res.data.res_status_code == 0) {
                    // 查询接口
                    this.$message({
                        type: "success",
                        message: res.data.res_message
                    });
                        this.dialogVisibleAE = false;
                        // 确定按钮进行更新列表
                        this.$emit('handleComplateUpdate');
                    } else {
                    return this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                    }
                });
                } else {
                return false;
                }
            });
        },
    },
    watch:{
        dialogVisibleAE(newValue,oldValue){
            if(newValue){
                if(this.titleName === 0){
                // 新增
                this.$nextTick(() => {
                    this.$refs["ruleFormAE"].resetFields(); // 打开之前清空一次
                    this.isCpFlag = false; // 默认个人
                    this.isBdFlag = false; // 默认BD
                    this.refuseFlag = false; // 拒绝原因
                    if(this.educationList.length > 0) this.$set(this.ruleFormAE, 'education', this.educationList[0].name);
                    if(this.price_level.length > 0) this.$set(this.ruleFormAE, 'price_level', this.price_level[0].value);
                });
            }else{
                // 编辑回显
                let rowData = Object.assign({}, this.rowData);
                this.$nextTick(() => {
                    this.$refs["ruleFormAE"].resetFields(); // 打开之前清空一次
                    this.ruleFormAE.id = rowData.id;
                    this.ruleFormAE.is_inside = rowData.is_inside;
                    this.ruleFormAE.is_hr_account = rowData.is_hr_account; // 是否参与结算
                    this.ruleFormAE.nick_name = rowData.nick_name;
                    this.ruleFormAE.phone = rowData.phone;
                    this.ruleFormAE.shop = rowData.shop;
                    this.ruleFormAE.price_level = rowData.price_level; // 适合价格
                    this.ruleFormAE.fans_sticky = rowData.fans_sticky;
                    this.ruleFormAE.content_quality = rowData.content_quality;
                    this.ruleFormAE.cosmetics_request = rowData.cosmetics_request;
                    this.ruleFormAE.content_type = rowData.content_type;
                    this.ruleFormAE.skin_type = rowData.skin_type;
                    this.ruleFormAE.match_brands = rowData.match_brands ? rowData.match_brands.split(','): [] // 编辑适合品牌
                    this.ruleFormAE.address = rowData.address; // 详细地址
                    this.ruleFormAE.label = rowData.label ? rowData.label.split(','):[] // 标签
                    this.ruleFormAE.content = rowData.content; //内容
                    this.ruleFormAE.lacation = rowData.lacation; // 所在地
                    this.ruleFormAE.update_frequency = rowData.update_frequency; // 更新频率
                    this.ruleFormAE.is_fulltime = rowData.is_fulltime; // 是否全职兼职
                    // 2019-09-03新增字段
                    this.ruleFormAE.real_name = rowData.real_name;// 真实姓名
                    this.ruleFormAE.age = rowData.age; // 年龄必填
                    this.ruleFormAE.birthday = rowData.birthday; // 出生日期必填
                    this.ruleFormAE.wx = rowData.wx;// 微信
                    this.ruleFormAE.phone = rowData.phone;//手机号
                    this.ruleFormAE.job = rowData.job; // 职业
                    this.ruleFormAE.education = rowData.education; // 学历
                    this.ruleFormAE.major = rowData.major; // 专业
                    this.ruleFormAE.college = rowData.college; // 毕业院校
                    this.ruleFormAE.worked_brand = rowData.worked_brand; // 曾合作品牌
                    this.ruleFormAE.contractual_status = rowData.contractual_status; // 签约状态
                    this.ruleFormAE.agree_date = rowData.agree_date; // 合同签约日期
                    this.ruleFormAE.date_due = rowData.date_due; // 合同到期日
                    // 公司个人
                    if(rowData.company_id == 0){
                    this.ruleFormAE.is_cp = 0;
                    this.isCpFlag = false;
                    }else{
                    this.ruleFormAE.is_cp = 1;
                    this.isCpFlag = true;
                    this.ruleFormAE.company_id = rowData.company_id;
                    }
                    // bd
                    if(rowData.is_bd == 0){
                    this.ruleFormAE.is_bd = 0;
                    this.isBdFlag = false;
                    }else{
                    this.ruleFormAE.is_bd = 1;
                    this.isBdFlag = true;
                    this.ruleFormAE.bd_status = rowData.bd_status; // bd状态
                    this.ruleFormAE.first_price = rowData.first_price; // 原始报价
                    this.ruleFormAE.contract_progress = rowData.contract_progress;// 合同状态
                    this.ruleFormAE.internal_evaluation = rowData.internal_evaluation;// 孵化部门内部评估
                    this.ruleFormAE.to_hatch_group = rowData.to_hatch_group;// 已交接给孵化小组
                    this.ruleFormAE.have_intention = rowData.have_intention;// 是否有签约意愿
                    this.ruleFormAE.will_to_sh = rowData.will_to_sh;// 是否愿意来上海发展
                    this.ruleFormAE.request = rowData.request; // 红人诉求
                    this.ruleFormAE.skill = rowData.skill;// 特长爱好
                    this.ruleFormAE.last_records = '';// 沟通记录
                    this.ruleFormAE.first_contact_time = this.parseTime(rowData.first_contact_time); // 初次接触时间
                    this.ruleFormAE.credit_flag = rowData.credit_flag; // 是否授信
                    this.ruleFormAE.credit_amount = rowData.credit_amount; // 授信金额
                    this.ruleFormAE.contract_no = rowData.contract_no; // 合同编号
                    // 沟通记录的调用
                    logList({
                        page_no:1,
                        page_size:50,
                        key:rowData.id,
                        operation_name:'bd_communicate'
                    }).then(res=>{
                        if(res.data.res_status_code == 0){
                            this.commData = res.data.res_content.data_list;
                        }else{
                            this.$message({
                            type:'error',
                            message:res.data.res_message
                            })
                        }
                    })
                    // 拒绝原因
                    if(rowData.bd_status == 2){
                        this.ruleFormAE.refuse_reason = rowData.refuse_reason;// 拒绝签约原因
                        this.refuseFlag = true;
                    }else{
                        this.refuseFlag = false;
                    }
                    }
                })
            }
            }
            
        }
    }
}
</script>

<style scoped>
.star .el-rate__icon {
  margin: 0 !important;
}
.ruleFormAE .el-rate {
  line-height: 2;
}
.line{
  width:1px;
  height:100%;
  background:#ccc;
}
.mt-10{
  margin-top:10px;
}
.contracLog{
  border-top:1px solid #ccc;
}
.commData{
  margin-top:20px;
} 
</style>