<template>
  <div>
    <div class="filter-container">
      <el-select
        v-trim v-model="listQuery.invoice_status"
        clearable
        filterable
        placeholder="开票状态"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoiceStatusList"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        ></el-option>
      </el-select>
      <div class="dateStatus">
        <el-select
          v-trim v-model="listQuery.dateStatus"
          @change="handleSwitch"
          style="width:120px;font-size:14px;font-weight:700;"
          class="filter-item"
        >
          <el-option
            v-for="item in dateStatusList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </div>
      <div class="dateStatus" v-if="listQuery.dateStatus == '00'">
        <el-date-picker
          type="date"
          placeholder="上传时间始"
          v-trim v-model="listQuery.upload_time_start"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        ></el-date-picker>
        <span style="line-height: 28px;vertical-align: top;">-</span>
        <el-date-picker
          type="date"
          placeholder="上传时间止"
          v-trim v-model="listQuery.upload_time_end"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        ></el-date-picker>
      </div>
      <div class="dateStatus" v-if="listQuery.dateStatus == '01'">
        <el-date-picker
          type="date"
          placeholder="开票时间始"
          v-trim v-model="listQuery.open_time_start"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        ></el-date-picker>
        <span style="line-height: 28px;vertical-align: top;">-</span>
        <el-date-picker
          type="date"
          placeholder="开票时间止"
          v-trim v-model="listQuery.open_time_end"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        ></el-date-picker>
      </div>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      >搜索</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      ref="table"
      :data="list"
      border
      fit
      stripe
      highlight-current-row
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      style="width: 100%;"
      :height="height"
      header-cell-class-name="headerstyle"
    >
      <el-table-column
        label='发票号'
        prop='invoice_no'
        align="left"
        width="160"
      >
        <template slot-scope="scope">
          <span style="text-decoration:underline;cursor:pointer" @click="handleGoInvoiceNo(scope.row,scope.row.invoice_id)">{{ scope.row.invoice_no }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label='发票代码'
        prop='invoice_code'
        align="left"
        width="160"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_code}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label='开票单位'
        prop='biz_customer_company'
        align="left"
        :min-width="220"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.biz_customer_company}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label='发票金额'
        prop='trade_amount'
        align="right"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.trade_amount)}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label='开票日期'
        prop='open_time'
        align="center"
        width="160"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.open_time,'{y}-{m}-{d}')}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label='发票状态'
        prop='invoice_status'
        align="center"
        width="180"
      >
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.invoice_status=='01'">待确认</el-tag>
          <el-tag type='success' v-if="scope.row.invoice_status=='04'">已归档</el-tag>
          <el-tag type='danger' v-if="scope.row.invoice_status=='08'">已驳回</el-tag>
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
        </template>
      </el-table-column>
      <el-table-column
        label='查看发票'
        prop='invoice_url'
        align="center"
        width="120"
      >
        <template slot-scope="scope">
          <span v-if="scope.row.invoice_url" style="color: #4D939F;text-decoration:underline;cursor:pointer" @click="handleLookPic(scope.row.invoice_url)">查看发票</span>
        </template>
      </el-table-column>
      <el-table-column
        label='申请人'
        prop='upload_user'
        align="center"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{scope.row.upload_user}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label='发票上传时间'
        prop='upload_time'
        align="center"
        width="160"
      >
        <template slot-scope="scope">
          <span>{{parseTime(scope.row.upload_time,'{y}-{m}-{d}')}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label='审核人'
        prop='check_user'
        align="center"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{scope.row.check_user}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label='审核时间'
        prop='check_time'
        align="center"
        width="160"
      >
        <template slot-scope="scope">
          <span>{{parseTime(scope.row.check_time,'{y}-{m}-{d}')}}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          v-show="activeTableRow.invoice_status=='01'"
          @click.native="handleResolveInvoice(activeTableRow)"
        >
          <span>归档发票</span>
        </el-dropdown-item>

        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          v-show="activeTableRow.invoice_status=='01'"
          @click.native="handleRejectInvoice(activeTableRow)"
        >
          <span>驳回发票</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 查看发票详情 -->
    <el-dialog  title="查看发票详情" :visible.sync="dialogVisibleDetail" width="1000px" :append-to-body="true">
      <el-form
        :model="formDetail"
        ref="formDetail"
        label-position="right"
        label-width="90px"
      >
        <el-row :gutter="10">
            <el-col :span="12">
                <el-form-item label="开票单位" prop="biz_customer_company">
                    <el-input
                        type="text"
                        v-trim v-model="formDetail.biz_customer_company"
                        style="width: 100%;"
                        disabled
                    >
                    </el-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="10">
            <el-col :span="6">
                <el-form-item label="发票号" prop="invoice_no">
                    <el-input
                        type="text"
                        v-trim v-model="formDetail.invoice_no"
                        style="width: 100%;"
                        disabled
                    >
                    </el-input>
                </el-form-item>
            </el-col>
            <el-col :span="6">
                <el-form-item label="发票代码" prop="invoice_code">
                    <el-input
                        type="text"
                        v-trim v-model="formDetail.invoice_code"
                        style="width: 100%;"
                        disabled
                    >
                    </el-input>
                </el-form-item>
            </el-col>
            <el-col :span="6">
                <el-form-item label="发票金额" prop="trade_amount">
                    <el-input
                        type="text"
                        v-trim v-model="formDetail.trade_amount"
                        style="width: 100%;"
                        disabled
                    >
                    </el-input>
                </el-form-item>
            </el-col>
            <el-col :span="6">
                <el-form-item label="开票日期" prop="open_time">
                     <el-date-picker
                        type="date"
                        v-trim v-model="formDetail.open_time"
                        value-format="yyyy-MM-dd"
                        class="filter-item"
                        style="width: 100%;"
                        disabled
                    ></el-date-picker>
                </el-form-item>
            </el-col>
        </el-row>
      </el-form>
      <el-table
        v-loading="listLoadingDetail"
        ref="tablelook"
        :data="listDetail"
        max-height="300"
        border
        fit
        stripe
        highlight-current-row
        :header-cell-style="{background:'#f6f7fa'}"
        style="width: 100%;margin-top:10px;"
      >
        <el-table-column
          label='红人'
          prop='nick_name'
          align="center"
          width="260"
        >
          <template slot-scope="scope">
            <span>{{scope.row.nick_name}}</span>
          </template>
        </el-table-column>
        <el-table-column
          label='推广号'
          prop='tg_no'
          align="left"
        >
          <template slot-scope="scope">
            <span>{{scope.row.tg_no}}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleDetail = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 查看发票 -->
    <el-dialog title="查看" :visible.sync="dialogFormVisibleLookPic" :append-to-body="true" width="700px">
      <div class="dia-content">
        <UploadFile :files="file_path" :acceptedFiles="'.jpg,.gif,.png,.pdf'" :maxFiles="1" :disabled="true" :isAllow="false"></UploadFile>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleLookPic = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 驳回 -->
    <el-dialog  title="驳回发票申请" :visible.sync="dialogVisibleReject" width="700px" :append-to-body="true">
      <el-form
        :model="rejectFormData"
        ref="rejectForm"
        :rules="rejectRules"
        label-position="right"
        label-width="100px"
      >
        <el-form-item label="驳回原因" prop="reject_reason">
          <el-input
            type="textarea"
            placeholder="请输入驳回原因"
            :rows="4"
            v-trim v-model="rejectFormData.reject_reason"
          >
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleReject = false">取消</el-button>
        <el-button type="primary" :loading="rejectFlag" @click="submitRejectApply()">驳回</el-button>
      </div>
    </el-dialog> 
  </div>
</template>
    

<script>
import { 
    GetInvoiceListInfo, // 发票列表
    GetInvoiceDetailInfo, // 发票详情
    InvoiceApprove, // 审核通过
    InvoiceReject, // 审核驳回 
 } from "@/api/invoiceManagement";
import { GetBaseDataByCodetype } from "@/api/common"; // 公用接口
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
  name: "MediaInputInvoice",
  directives: { waves },
  components:{
    Pagination,
    Contextmenu,
    UploadFile
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      dialogVisibleReject: false, // 驳回发票
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        dateStatus:'00', // 上传时间或者开票时间
        upload_time_start:'', // 上传时间始
        upload_time_end:'', // 上传时间止
        open_time_start:'', // 开票时间始
        open_time_end:'', // 开票时间止
      }, //搜索条件
      invoiceStatusList:[], // 开票状态
      list: [],
      activeTableRow: {},
      rejectFormData: {},
      rejectRules: {
        reject_reason: [
          { required: true, message: "请输入驳回原因", trigger: "blur" }
        ]
      },
      dateStatusList: [
        {
          label: "上传时间",
          value: "00"
        },
        {
          label: "开票时间",
          value: "01"
        }
      ], // 选择互斥日期
      dialogFormVisibleLookPic:false, // 查看发票
      file_path:'',
      dialogVisibleDetail:false, // 查看发票详情
      formDetail:{},
      listLoadingDetail:false,
      listDetail:[], // 详情
      rejectFlag:false, // 驳回确定按钮
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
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
    // 开票时间与上传时间互斥
    handleSwitch(){
      this.listQuery.upload_time_start = "";
      this.listQuery.upload_time_end = "";
      this.listQuery.open_time_start = "";
      this.listQuery.open_time_end = "";
    },
    // 查看发票
    handleLookPic(url) {
      this.dialogFormVisibleLookPic = true;
      this.file_path = url;
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    getList(){
      this.listLoading = true;
      GetInvoiceListInfo(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.$refs.table.doLayout();
          })
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });      
    },
    getInfo(){
        this.handleCommonReauest('celeb_promote_invoice_status','invoiceStatusList'); // 结算状态base
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    handleRejectInvoice() {
      this.dialogVisibleReject = true;
      this.rejectFormData = {};
      this.$nextTick(() => {
        this.$refs["rejectForm"].clearValidate();
      })
    },
    // 点击驳回按钮
    submitRejectApply() {
      this.$refs["rejectForm"].validate(valid => {
        if(valid) {
          this.rejectFormData.invoice_id = this.activeTableRow.invoice_id;
          this.rejectFlag = true;
          InvoiceReject(this.rejectFormData).then(res => {
            this.rejectFlag = false;
            if (res.data.res_status_code == 0) {
              this.dialogVisibleReject = false;
              this.$message({
                type: "success",
                message: "驳回成功"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          })
        }else {
          return false;
        }
      })
    },
    // 归档发票
    handleResolveInvoice(row){
      this.$confirm("确定设置归档发票?", "提示", {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        InvoiceApprove({invoice_id: row.invoice_id}).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "设置成功"
            });
            this.getList();
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        })
      }).catch(() => {})
    },
    // 点击查看发票详情
    handleGoInvoiceNo(obj,invoice_id){
      this.formDetail = obj;
      this.listLoadingDetail = true;
      this.dialogVisibleDetail = true;
      GetInvoiceDetailInfo({
        invoice_id
      }).then(res => {
        if(res.data.res_status_code == 0){
          this.listLoadingDetail = false;
          this.listDetail = res.data.res_content;
        }else{
          this.$message({
            type:'error',
            message:res.data.res_message
          })
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
  }
};
</script>

<style lang="scss" scoped>
.dateStatus {
  display: inline-block;
  vertical-align: middle;
}
.dateClass {
  display: inline-block;
  vertical-align: middle;
  width: 340px;
}
.dateClass span {
  vertical-align: middle;
  width: 60px;
}
.dateClass >>> .el-input__inner {
  vertical-align: middle;
  line-height: 28px;
}
</style>