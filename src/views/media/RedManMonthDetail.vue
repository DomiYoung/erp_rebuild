<template>
    <div class="app-container advSystem">
        <div class="filter-container">  
            <span class="filter-item">红人：</span>
            <el-input  v-trim v-model='dObj.nick_name' clearable filterable style="width: 180px;" class="filter-item" disabled />
            <span class="filter-item">结算方式：</span>
            <el-select v-trim v-model='dObj.clearing_type' placeholder='' filterable style="width: 170px;" class="filter-item" disabled>
                <el-option v-for="item in clearing_typeList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <span class="filter-item">结算月份：</span>
            <el-date-picker type="month" v-trim v-model='dObj.clearing_month' placeholder='' value-format="yyyy-MM" disabled class="filter-item" style="width:180px;"></el-date-picker>
            <span class="filter-item">月范围：</span>
            <el-select v-trim v-model='dObj.month_range' filterable placeholder='' style="width: 180px;" disabled class="filter-item">
                <el-option v-for="item in month_rangeList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <span class="filter-item">结算状态：</span>
            <el-select v-trim v-model='dObj.is_pay_hr' clearable filterable disabled placeholder='' style="width: 180px;" class="filter-item">
                <el-option v-for="item in is_pay_hrList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleFinceBtn">导出</el-button>
        </div>
        <el-table v-loading="listLoading" class="tablestyleadv" @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" show-summary :summary-method="getSummaries" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height-50" header-cell-class-name="headerstyle">
            <template v-for="(item,index) in field_conf.field_list">
                <el-table-column v-if="item.field_code=='record_no'":fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span>{{ scope.row.record_no}}</span>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='contract_no'":fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{ scope.row.contract_no}}</span>
                        <el-tag v-if="scope.row.contract_status">{{scope.row.contract_status}}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='nick_name'" :show-overflow-tooltip='true':fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span>{{ scope.row.nick_name}}</span>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='ad_brand'" :show-overflow-tooltip='true':fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span>{{ scope.row.ad_brand}}</span>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='organization_name'" :show-overflow-tooltip='true':fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span>{{ scope.row.organization_name}}</span>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='agency_name'" :show-overflow-tooltip='true':fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span>{{ scope.row.agency_name}}</span>
                    <span v-if="scope.row.ad_agency">|
                    <span style="color:#4D939F">{{ scope.row.ad_agency }}</span>
                    </span>
                </template>
                </el-table-column>
                <!-- 推广总金额 -->
                <el-table-column v-else-if="item.field_code=='contract_amount'" :show-overflow-tooltip='true':fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span class="size18 conCps"><i v-if="scope.row.commission_flag == 'Y'" class="cps">c</i>{{ amountFormat(scope.row[item.field_code]) }}</span>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='quotation_amount'||item.field_code=='com_total_amount'||item.field_code=='hr_share_amount'||item.field_code=='unreceived_amount'||item.field_code=='unpaid_amount'" :show-overflow-tooltip='true':fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span class="size18">{{ amountFormat(scope.row[item.field_code]) }}</span>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='ad_put_plat_name'" :show-overflow-tooltip='true':fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span v-if="scope.row.ad_put_plat_img">
                    <a :href="scope.row.ad_href?scope.row.ad_href.split(',')[index]:'javascript:;'" v-for="(item,index) in scope.row.ad_put_plat_img.split(',')" :key="item+index" :target="scope.row.ad_href?(scope.row.ad_href.split(',')[index]?'_blank':''):''">
                        <img style="width:20px;vertical-align: middle;" :src="BASE_CDN_API+item" :alt="scope.row.ad_put_plat_name.split(',')[index]" :title="scope.row.ad_put_plat_name.split(',')[index]">
                    </a>
                    </span>
                    <span v-if="scope.row.cooperate_type">
                    <el-tag v-for="(a,index) in scope.row.cooperate_type.split(',')" :key="index+a">{{a}}</el-tag>
                    </span>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='ad_put_time'" :show-overflow-tooltip='true':fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span v-if="scope.row.ad_put_time != '0001-01-01T00:00:00'">
                    {{parseTime(scope.row.ad_put_time,'{y}-{m}-{d}')}}
                    </span>
                    <span v-if="scope.row.actual_put_date">| {{ scope.row.actual_put_date }}</span>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='screen_shot'" :show-overflow-tooltip='true':fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span v-if="scope.row.screen_shot" style="color: #4D939F;text-decoration:underline;cursor:pointer" @click="handleLookPic(scope.row.screen_shot)">查看截图</span>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='ad_owner_ispay'" :show-overflow-tooltip='true':fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span v-if="scope.row.ad_owner_ispay">
                    <el-tag type="success" v-if="scope.row.ad_owner_ispay == 'Y'">已收款</el-tag>
                    <el-tag type="danger" v-if="scope.row.ad_owner_ispay == 'N'">未收款</el-tag>
                    <el-tag type="primary" v-if="scope.row.ad_owner_ispay == 'P'">部分收款</el-tag>
                    </span>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='is_pay_hr'" :show-overflow-tooltip='true':fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span v-if="scope.row.is_pay_hr">
                    <el-tag type="success" v-if="scope.row.is_pay_hr == 'Y'">已付款</el-tag>
                    <el-tag type="danger" v-if="scope.row.is_pay_hr == 'N'">未付款</el-tag>
                    <el-tag type="primary" v-if="scope.row.is_pay_hr == 'P'">部分付款</el-tag>
                    <el-tag type="warning" v-if="scope.row.is_pay_hr == 'A'">付款审核中</el-tag>
                    </span>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='customer_invoice_status'" :show-overflow-tooltip='true':fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <el-tag type="danger" v-if="scope.row.customer_invoice_status == '09'">{{ scope.row.customer_invoice_status | parseInvoiceStatus }}</el-tag>
                    <el-tag type="primary" v-else>{{ scope.row.customer_invoice_status | parseInvoiceStatus }}</el-tag>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='customer_invoice_type'" :show-overflow-tooltip='true':fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <el-tag type='success' v-if="scope.row.customer_invoice_type==1">增值税专用发票(纸质)</el-tag>
                    <el-tag type='success' v-if="scope.row.customer_invoice_type==2">普通发票(纸质)</el-tag>
                    <el-tag type='success' v-if="scope.row.customer_invoice_type==3">INVOICE形式发票(电子)</el-tag>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='hr_invoice_status'":fixed="item.freeze_type==''?false:item.freeze_type" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <el-tag type='primary' v-if="scope.row.hr_invoice_status=='01'">待确认</el-tag>
                    <el-tag type='success' v-if="scope.row.hr_invoice_status=='02'">已归档</el-tag>
                    <el-tag type='success' v-if="scope.row.hr_invoice_status=='10'">部分归档</el-tag>
                    <el-tag type='danger' v-if="scope.row.hr_invoice_status=='08'">已驳回</el-tag>
                    <el-popover placement="right" width="600" trigger="click" v-if="scope.row.invoice_status == '08'">
                    <div style="max-height:600px;overflow-y:auto">
                        <span>{{ scope.row.reject_remark }}</span>
                        <div v-if="scope.row.reject_remark == 0">
                        <span style="min-height:300px;text-algin:center;">暂无数据</span>
                        </div>
                    </div>
                    <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
                        <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />查看原因</span>
                    </el-popover>
                    <el-tag type='success' v-if="scope.row.hr_invoice_type==1">增值税专用发票(纸质)</el-tag>
                    <el-tag type='success' v-if="scope.row.hr_invoice_type==2">普通发票(纸质)</el-tag>
                    <el-tag type='success' v-if="scope.row.hr_invoice_type==3">INVOICE形式发票(电子)</el-tag>
                </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='is_lock'" :show-overflow-tooltip='true' :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span v-if="scope.row.is_lock">
                    <el-tag type="primary" v-if="scope.row.is_lock == 'N'">执行中</el-tag>
                    <el-tag type="success" v-if="scope.row.is_lock == 'Y'">已完成</el-tag>
                    <el-tag type="info" v-if="scope.row.is_lock == 'C'">已取消</el-tag>
                    <el-tag type="success" v-if="scope.row.is_lock == 'S'">已验收</el-tag>
                    </span>
                </template>
                </el-table-column>
                <el-table-column v-else:fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name'  :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <span>{{ scope.row[item.field_code]}}</span>
                </template>
                </el-table-column>
            </template>
        </el-table>
        <HeaderContextmenu ref="headerMenu" :offsetY="20" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
        <!-- 查看截图 -->
        <el-dialog title="查看" :visible.sync="dialogFormVisibleLookPic" :append-to-body="true" width="700px">
            <div class="dia-content">
                <UploadFile :files="file_path" :acceptedFiles="'.jpg,.gif,.png,.pdf'" :maxFiles="100" :disabled="true" :isAllow="false"></UploadFile>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisibleLookPic = false">关闭</el-button>
            </div>
        </el-dialog>
        <div class="detail_bottom">
            <el-col :span="24" class="pd20_0 flex_center_center">
              <Back :t="parent_t" link="redManMonthKnot" />
            </el-col>
        </div>
        <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>  
</template>



<script>
import { 
   GetAdsAccountList,
   ExportAdsMonthInfo
} from '@/api/media'
import waves from "@/directive/waves"; // Waves directive
import { parseTime,amountFormat } from "@/utils/index";
import Back from "@/components/Back";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import UploadFile from "@/components/UploadFile";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
    name: "redManMonthDetail",
    components: { Pagination,HeaderContextmenu,Back,UploadFile },
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data(){
        return {
            BASE_CDN_API:process.env.BASE_CDN_API,
            activeTableRow:{},
            tableKey: 0,
            parent_t: this.$route.query.parent_t,
            total: 0,
            listLoading: true, //加载loading
            dObj:{}, // 请求
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
            }, //搜索条件
            list: [],
            sum_data:{},
            field_conf:{},
            clearing_typeList:[
                {
                    label:'按广告投放日期',
                    value:'1'
                },
                {
                    label:'按广告主打款日期',
                    value:'2'
                },

            ],
            month_rangeList:[
               {
                    label:'自然月',
                    value:'1'
                },
                {
                    label:'至15日',
                    value:'2'
                }, 
            ],
            is_pay_hrList:[
                {
                    label:'已付款',
                    value:'Y'
                },
                {
                    label:'部分付款',
                    value:'P'
                },  
                {
                    label:'未付款',
                    value:'N'
                },  
            ],
            dialogFormVisibleLookPic:false,
            file_path:'',
        }
    },
    created(){
        this.dObj = this.$route.query.dObj;
        this.listQuery = Object.assign(this.listQuery,this.dObj);
        this.getList();
    },
    filters: {
        parseInvoiceStatus(val) {
        switch (val) {
            case "01":
            return "待开票";
            break;
            case "02":
            return "已开票";
            break;
            case "03":
            return "已取票";
            break;
            case "04":
            return "已完成";
            break;
            case "08":
            return "已驳回";
            break;
            case "09":
            return "已红冲";
            break;
            default:
            return "未申请";
            break;
        }
        }
    },
    methods:{
        parseTime,
        amountFormat,
        handleFilter(){
            this.listQuery.page_no = 1;
            this.getList();
        },
        //查看截图
        handleLookPic(url) {
            this.dialogFormVisibleLookPic = true;
            this.file_path = url;
        },
        getList(){
            this.listLoading = true;
            let params = Object.assign({},this.listQuery);
            GetAdsAccountList(params).then(res => {
                this.listLoading = false;
                if(res.data.res_status_code == 0){
                    this.list = res.data.res_content.data_list;
                    this.total = res.data.res_content.total_count;
                    this.field_conf = res.data.res_content.field_conf;
                    this.sum_data = res.data.res_content.sum_data;
                    if (this.$refs.table) {
                        this.$refs.table.bodyWrapper.scrollTop = 0;
                    }
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        getSummaries(param) {
            const { columns, data } = param;
            const sums = [];
            columns.forEach((column, index) => {
                if (index === 0) {
                sums[index] = "合计：";
                return;
                }
                if (column.property == "contract_amount") {
                sums[index] = this.amountFormat(this.sum_data.sum_contract_amount); // 合同金额
                } else if (column.property == "hr_share_amount") {
                sums[index] = this.amountFormat(this.sum_data.sum_hr_share_amount); // 红人总收益
                } else if (column.property == "com_total_amount") {
                sums[index] = this.amountFormat(this.sum_data.sum_com_total_amount); // 公司总收益
                } else if (column.property == "unreceived_amount") {
                sums[index] = this.amountFormat(this.sum_data.sum_unreceived_amount); // 未收
                } else if (column.property == "unpaid_amount") {
                sums[index] = this.amountFormat(this.sum_data.sum_unpaid_amount); // 未付
                }
            });
            return sums;
        },
        handleFinceBtn() {
            ExportAdsMonthInfo(this.listQuery).then(res => {
                if (res.data.res_status_code == 0) {
                    window.open(res.data.res_content);
                } else {
                this.$message({
                    type: "error",
                    message: res.data.res_message
                });
            }
        });
        },
        //自定义表头
        openHeaderMenu(column, event) {
            this.$refs.headerMenu.openMenu(column, event);
        },
        handleDragent(newWidth, oldWidth, column, event) {
            this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
        },
        sortChange(data) {
        const { prop, order } = data;
            if (order == "descending") {
                this.listQuery.direction = "desc";
            } else if (order == "ascending") {
                this.listQuery.direction = "asc";
            } else {
                this.listQuery.direction = "";
            }
            this.listQuery.order_by = prop;
            this.getList();
        },
    }
}
</script>

<style scoped>
.size18 {
  font-size: 16px;
  font-weight: 700;
}
.redF {
  font-weight: 700;
  color: red;
  font-size: 18px;
}
.conCps{
  position: relative;
}
.cps{
  position:absolute;
  left: -20px;
  top:0;
  font-size:12px;
  width:14px;
  height:14px;
  border-radius:50%;
  border:1px solid red;
  color:red;
  text-align: center;
  line-height: 12px;
}
</style>