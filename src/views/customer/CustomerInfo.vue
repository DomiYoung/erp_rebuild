<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input placeholder='姓名' v-trim v-model='listQuery.name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='身份证号' v-trim v-model='listQuery.customer_id' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.status' clearable filterable placeholder='选择状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.valid_flag' filterable placeholder='是否有效' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in valid_flag" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-input placeholder='平台ID' v-trim v-model='listQuery.platform_id' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='手机号' v-trim v-model='listQuery.mobile_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleCreate">新建</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-upload2" @click="handleUpload">上传</el-button>
      <el-button v-if="checkPermission(['admin','service_manager','developer'])" v-waves class="filter-item" type="primary" @click="handleLink">
        <svg-icon style="margin:0 5px 0 0 " class-name="link" icon-class="link" />姓氏管理</el-button>
      <span class="filter-item">{{idNumber}}</span>

    </div>
    <HelpDoc v-if=" checkPermissionByMeta(
            'helpDoc',
            this.$route.meta.page_functions
          ) == '9'" href="https://www.yuque.com/yz3c36/zkbcxx/fw13z5"></HelpDoc>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" @row-contextmenu="openMenu" @row-click="openMenu" header-cell-class-name="headerstyle">
      <el-table-column label='平台类型' sortable="custom" prop='platform_type_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.platform_type_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='平台ID' sortable="custom" prop='platform_id' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.platform_id}}</span>
        </template>
      </el-table-column>
      <el-table-column label='姓名' sortable="custom" prop='name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='身份证号码' sortable="custom" prop='customer_id' align="center">
        <template slot-scope="scope">
          <span v-if="checkPermission(['admin'])" style="text-decoration: underline;  cursor: pointer;" @click="handleDetail(scope.row,'id')">{{scope.row.customer_id}}</span>
          <span v-else style="text-decoration: underline;  cursor: pointer;" @click="handleDetail(scope.row,'id')">{{formatterID(scope.row)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='手机号' sortable="custom" prop='mobile_no' align="center">
        <template slot-scope="scope">
          <span v-if="checkPermission(['admin'])" style="text-decoration: underline;  cursor: pointer;" @click="handleDetail(scope.row,'phone')">{{scope.row.mobile_no}}</span>
          <span v-else style="text-decoration: underline;  cursor: pointer;" @click="handleDetail(scope.row,'phone')">{{ formatterPhone(scope.row)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='验证状态' sortable="custom" prop='status' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.status=='N'">待验证</el-tag>
          <el-tag type='warning' v-if="scope.row.status=='Q'">质疑</el-tag>
          <el-tag type='success ' v-if="scope.row.status=='T'">验证通过</el-tag>
          <el-tag type='danger' v-if="scope.row.status=='F'">验证失败</el-tag>
          <el-tag type='info' v-if="scope.row.status=='D'">已删除</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='导入日期' sortable="custom" prop='add_date' align="center" :formatter="parseTime">
      </el-table-column>
      <!-- <el-table-column label='来源' sortable="custom" prop='add_by' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.add_by}}</span>
        </template>
      </el-table-column> -->
      <el-table-column label='备注' sortable="custom" prop='memo' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.memo}}</span>
          <span v-if="IdCard(scope.row.customer_id)>80||IdCard(scope.row.customer_id)<12">此身份证年龄为{{IdCard(scope.row.customer_id)}},{{IdCard(scope.row.customer_id)>80?'大于80岁':'小于12岁'}}</span>
        </template>
      </el-table-column>
      <el-table-column label='年使用次数' sortable="custom" prop='yearly_payment' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.yearly_payment}}</span>
        </template>
      </el-table-column>
      <el-table-column label='关联是否有效' sortable="custom" prop='flag_name' align="center">
        <template slot-scope="scope">
          <el-tag :type="scope.row.color_flag==1?'danger':'success'">{{scope.row.flag_name}}</el-tag>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" v-if="activeTableRow.can_edit" :icon="activeTableRow.valid_flag?'el-icon-close':'el-icon-check'" @click.native="handleUpdate(activeTableRow)">
          <span v-if="!activeTableRow.valid_flag&&activeTableRow.can_edit">设为有效</span>
          <span v-if="activeTableRow.valid_flag&&activeTableRow.can_edit">设为无效</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-check" @click.native="handleCheck(activeTableRow)">
          <span>验证通过</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-question" @click.native="handleSetQuestion(activeTableRow)" v-if="activeTableRow.status === 'T'">
          <span>设为质疑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-money" @click.native="handleOver(activeTableRow)">
          <span>标记超额</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleHistory(activeTableRow)">
          <span>验证记录</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log title='修改日志' showType="text" type="customer_mobile_tbl" :id="activeTableRow.customer_id" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type==1?'新增':'修改'" :visible.sync="dialogFormVisible" :append-to-body="true" width="500px" :close-on-click-modal="false">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="120px">
        <el-form-item label="平台类型" prop="platform_type">
          <el-select v-trim v-model='formdata.platform_type' clearable filterable placeholder='平台类型' style="width: 100%;">
            <el-option v-for="item in platform_type" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="订单号" prop="trade_no">
          <el-input placeholder="请输入订单号" v-trim v-model="formdata.trade_no" @change="getTradeInfo">
          </el-input>
        </el-form-item>
        <el-form-item label="平台id" prop="platform_id">
          <el-input v-if="type==2" placeholder="请输入平台id" v-trim v-model="formdata.platform_id" @change="handleChange" @keyup.enter.native="handleSelect">
          </el-input>
          <el-autocomplete class="w100" v-if="type==1" placeholder="请输入平台id" value-key="buyer_nick" v-trim v-model="formdata.platform_id" :fetch-suggestions="querySearch" :trigger-on-focus="false" @select="handleSelect" :select-when-unmatched="true"></el-autocomplete>
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input placeholder="请输入姓名" v-trim v-model="formdata.name">
          </el-input>
        </el-form-item>
        <el-form-item label="身份证号" prop="customer_id">
          <el-input placeholder="请输入身份证号" v-trim v-model="formdata.customer_id">
          </el-input>
        </el-form-item>
        <el-form-item label="姓名+身份证号" prop="name_id">
          <el-input placeholder="请输入姓名+身份证号" @change="changeName" v-trim v-model="formdata.name_id">
          </el-input>
        </el-form-item>
        <el-form-item label="手机号" prop="mobile_no">
          <el-input placeholder="请输入手机号" v-trim v-model="formdata.mobile_no">
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" :loading="saveFlag" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog title="查看订单" :visible.sync="dialogTableVisible" :append-to-body="true" width="85%">
      <el-table v-loading="listLoading1" :key="tableKey" ref="table" :data="detaillist" border fit stripe highlight-current-row @sort-change="sortChange1" style="width: 100%;" :height="500" header-cell-class-name="headerstyle">
        <el-table-column label='店铺' sortable="custom" prop='shop_name' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.shop_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='订单号' sortable="custom" prop='trade_no' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.trade_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='交易订单号' sortable="custom" prop='reference_no' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.reference_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='买家昵称' sortable="custom" prop='buyer_nick' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.buyer_nick}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="type=='phone'" label='身份证号' sortable="custom" prop='id_no' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.id_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='收件人姓名' sortable="custom" prop='receiver_name' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='收件人手机号码' sortable="custom" prop='receiver_mobile' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_mobile}}</span>
          </template>
        </el-table-column>
        <el-table-column label='收货人省份' sortable="custom" prop='receiver_province' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_province}}</span>
          </template>
        </el-table-column>
        <el-table-column label='收货人地址' sortable="custom" prop='receiver_address' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_address}}</span>
          </template>
        </el-table-column>
        <el-table-column label='支付方式' sortable="custom" prop='pay_type' align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.pay_type=='AliPay'">支付宝</span>
            <span v-if="scope.row.pay_type=='TP'">微信支付</span>
            <span v-if="scope.row.pay_type=='WYP'">网易支付</span>
            <span v-if="scope.row.pay_type=='ICBC'">工商银行</span>
          </template>
        </el-table-column>
        <el-table-column label='创建时间' sortable="custom" prop='create_time' align="center" :formatter="parseTime">
        </el-table-column>
      </el-table>
      <pagination v-show="total1>0" :total="total1" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="getDetailList" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">取消</el-button>
      </div>
    </el-dialog>
    <el-dialog title="上传" :visible.sync="dialogFormVisible1" :append-to-body="true" width="55%">
      <el-form ref="send" label-position="left" label-width="180px">
        <el-form-item label="上传文件">
          <UploadFile :files="file_url" v-if="dialogFormVisible1" id="logo" :acceptedFiles="'.xlsx'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
        <el-form-item label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible1 = false">关闭</el-button>
        <el-button type="primary" @click="submitSave()">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog title="验证记录" :visible.sync="dialogTableVisible1" :append-to-body="true" width="85%">
      <el-table v-loading="listLoading2" :key="tableKey" ref="table" :data="detaillist1" border fit stripe highlight-current-row @sort-change="sortChange2" style="width: 100%;" :height="500" header-cell-class-name="headerstyle">
        <el-table-column label='验证姓名' prop='name' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='验证身份证' prop='calling_request' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.calling_request}}</span>
          </template>
        </el-table-column>
        <el-table-column label='验证结果' prop='message' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.message}}</span>
          </template>
        </el-table-column>
        <el-table-column label='验证时间' prop='calling_time' align="center" :formatter="parseTime">
        </el-table-column>
      </el-table>
      <pagination v-show="total2>0" :total="total2" :page.sync="listQuery2.page_no" :limit.sync="listQuery2.page_size" @pagination="getIdVerifyLogList" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible1 = false">取消</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  QueryCustomerList,
  AddCustomer,
  ValidCustomerRelation,
  ProcessUploadSummaryData,
  GetIdVerifyLog,
  GetOrderListByMobileNo,
  GetTotalNumberOfId,
  SetCustomerIdToVerifiedStatus,
  SetCustomerIdToQuestionStatus,
  SetCustomerIdToExceedAnuualPurchaseLimit,
  GetCustomerByTradeNo,
  GetCustomerByNick
} from "@/api/customer";
import { GetOrderListByIdNo } from "@/api/order";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import checkPermission from "@/utils/permission"; // 权限判断函数
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
import Log from "@/components/Log"; // 修改日志
import Contextmenu from "@/components/Contextmenu";
import HelpDoc from "@/components/HelpDoc";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: "customerInfo",
  components: { Pagination, UploadFile, Log, Contextmenu, HelpDoc },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      saveFlag: false, // 保存loading
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      total1: 0,
      total2: 0,
      listLoading: false, //加载loading
      listLoading1: false,
      listLoading2: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        valid_flag: -1
      }, //搜索条件
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      },
      listQuery2: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      },
      list: [],
      status: [
        {
          label: "待验证",
          value: "N"
        },
        {
          label: "验证通过",
          value: "T"
        },
        {
          label: "验证失败",
          value: "F"
        },
        {
          label: "已删除",
          value: "D"
        }
      ],
      valid_flag: [
        {
          label: "全部",
          value: -1
        },
        {
          label: "有效",
          value: 1
        },
        {
          label: "无效",
          value: 0
        },
        {
          label: "身份证绑定超过五个手机",
          value: 2
        }
      ],
      formdata: {},
      dialogFormVisible: false,
      dialogTableVisible: false,
      dialogTableVisible1: false,
      dialogFormVisible1: false,
      type: 1,
      file_url: "",
      exampleFile:
        process.env.BASE_Download_API +
        "Templates/customer_id_upload_template.xlsx",
      detaillist: [],
      detaillist1: [],
      platform_type: [],
      idNumber: 0 //身份证数量
    };
  },
  computed: {
    rules: function() {
      var checkIdcard = (rule, value, callback) => {
        setTimeout(() => {
          if (
            !/(^\d{17}$)|(^\d{18}$)|(^\d{19}$)|(^\d{18}(\d|X|x)$)|(^\d{17}(\d|X|x)$)|(^\d{16}(\d|X|x)$)/.test(
              value
            )
          ) {
            callback(new Error("身份证号格式不对"));
          } else {
            callback();
          }
        }, 100);
      };
      const rules = {
        platform_type: [
          {
            required: true,
            message: "请选择平台类型",
            trigger: "change"
          }
        ],
        platform_id: [
          {
            required: true,
            message: "请输入平台id",
            trigger: "change"
          }
        ],
        name: [
          {
            required: true,
            message: "请输入姓名",
            trigger: "change"
          }
        ],
        customer_id: [
          {
            required: true,
            message: "请输入身份证号",
            trigger: "change"
          },
          { validator: checkIdcard, trigger: "blur" }
        ],
        mobile_no: [
          {
            required: true,
            message: "请输入姓名",
            trigger: "change"
          }
        ]
      };
      return rules;
    }
  },
  created() {
    // 获取信息
    this.getInfo();
    // this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  methods: {
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      this.list = [];
      QueryCustomerList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      GetTotalNumberOfId().then(response => {
        if (response.data.res_status_code == 0) {
          this.idNumber = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "platform_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.platform_type = response.data.res_content;
          this.$set(this.formdata, "platform_type", "Taobao");
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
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
    sortChange1(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery1.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery1.direction = "asc";
      } else {
        this.listQuery1.direction = "";
      }
      this.listQuery1.order_by = prop;
      this.getDetailList();
    },
    sortChange2(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery2.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery2.direction = "asc";
      } else {
        this.listQuery2.direction = "";
      }
      this.listQuery2.order_by = prop;
      this.getIdVerifyLogList();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    parseTime(row, column) {
      if (column.property == "add_date") return parseTime(row.add_date);
      if (column.property == "create_time") return parseTime(row.create_time);
      if (column.property == "calling_time") return parseTime(row.calling_time);
    },
    formatterID(row) {
      return (
        row.customer_id.substr(0, 6) +
        "********" +
        row.customer_id.substr(14, 4)
      );
    },
    formatterPhone(row) {
      return row.mobile_no.substr(0, 3) + "****" + row.mobile_no.substr(7, 4);
    },
    handleCreate() {
      this.dialogFormVisible = true;
      this.type = 1;
      this.formdata = Object.assign({}, {}); // copy obj
      this.$set(this.formdata, "platform_type", "Taobao");
      this.$set(this.formdata, "platform_id", this.listQuery.platform_id);
      this.handleSelect();
    },
    handleEdit(item) {
      this.dialogFormVisible = true;
      this.type = 2;
      this.formdata = Object.assign({}, item); // copy obj
      this.$set(this.formdata, "platform_id_copy", item.platform_id);
    },
    handleUpdate(item) {
      this.formdata = Object.assign({}, item);
      if (this.formdata.valid_flag == 1) this.formdata.valid_flag = 0;
      else this.formdata.valid_flag = 1;
      this.$confirm("确认修改状态?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          ValidCustomerRelation(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "修改成功"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消"
          });
        });
    },
    handleCheck(item) {
      this.$confirm("确认验证通过?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.formdata = Object.assign({}, item);
          SetCustomerIdToVerifiedStatus({ id: this.formdata.customer_id }).then(
            response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "修改成功"
                });
                this.getList();
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
              }
            }
          );
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消"
          });
        });
    },
    // 设为质疑
    handleSetQuestion(item) {
      this.$confirm("确认设为质疑?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.formdata = Object.assign({}, item);
          SetCustomerIdToQuestionStatus({
            id: this.formdata.customer_id
          }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "修改成功"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消"
          });
        });
    },
    handleOver(item) {
      this.$confirm("确认标记超额?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.formdata = Object.assign({}, item);
          SetCustomerIdToExceedAnuualPurchaseLimit({
            id: this.formdata.customer_id
          }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "修改成功"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消"
          });
        });
    },
    handleUpload() {
      this.dialogFormVisible1 = true;
    },
    // 上传文件
    changeFile(i) {
      this.file_url = i;
    },
    submitSave() {
      ProcessUploadSummaryData({ file_path: this.file_url }).then(response => {
        this.dialogFormVisible1 = false;
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功",
            showClose: true
          });
          this.file_url = "";
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    changeName() {
      var i = this.formdata.name_id.split("+");
      this.$set(this.formdata, "name", i[0]);
      this.$set(this.formdata, "customer_id", i[1]);
    },
    submitApply() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          this.saveFlag = true;
          AddCustomer(this.formdata).then(response => {
            this.saveFlag = false;
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false;
              if (response.data.res_content.is_updated == 1) {
                this.$message({
                  type: "success",
                  message:
                    "输入身份证有误，系统已尝试" +
                    response.data.res_content.attempts_num +
                    "次后自动纠正，纠正身份证号为" +
                    response.data.res_content.new_customer_id,
                  duration: 10000,
                  showClose: true
                });
                this.$set(
                  this.listQuery,
                  "platform_id",
                  this.formdata.platform_id
                );
              } else if (response.data.res_content.is_updated == 0) {
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
                this.$set(
                  this.listQuery,
                  "platform_id",
                  this.formdata.platform_id
                );
              } else if (response.data.res_content.is_updated == 2) {
                this.$message({
                  type: "error",
                  message: response.data.res_content.message,
                  duration: 10000,
                  showClose: true
                });
                this.$set(
                  this.listQuery,
                  "platform_id",
                  this.formdata.platform_id
                );
              }

              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        }
      });
    },
    handleDetail(row, type) {
      this.type = type;
      this.dialogTableVisible = true;
      if (type == "id") {
        this.listQuery1.id_no = row.customer_id;
        this.listQuery1.receiver_mobile = "";
        this.getDetailList();
      } else {
        this.listQuery1.receiver_mobile = row.mobile_no;
        this.listQuery1.id_no = "";
        this.getDetailList2();
      }
    },
    getDetailList() {
      this.listLoading1 = true;
      GetOrderListByIdNo(this.listQuery1).then(response => {
        if (response.data.res_status_code == 0) {
          this.listLoading1 = false;
          this.detaillist = response.data.res_content.data_list;
          this.total1 = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getDetailList2() {
      this.listLoading1 = true;
      GetOrderListByMobileNo(this.listQuery1).then(response => {
        if (response.data.res_status_code == 0) {
          this.listLoading1 = false;
          this.detaillist = response.data.res_content.data_list;
          this.total1 = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleHistory(i) {
      this.formdata = i;
      this.dialogTableVisible1 = true;
      this.getIdVerifyLogList(i);
    },
    getIdVerifyLogList(i) {
      this.listQuery2.id = this.formdata.customer_id;
      GetIdVerifyLog(this.listQuery2).then(response => {
        if (response.data.res_status_code == 0) {
          this.listLoading2 = false;
          this.detaillist1 = response.data.res_content.data_list;
          this.total2 = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleLink() {
      this.$router.push({
        path: "/customer/surnamesList"
      });
    },
    getTradeInfo() {
      if (this.formdata.trade_no) {
        GetCustomerByTradeNo({ trade_no: this.formdata.trade_no }).then(
          response => {
            if (response.data.res_status_code == 0) {
              this.$set(
                this.formdata,
                "platform_type",
                response.data.res_content.platform_type
              );
              this.$set(
                this.formdata,
                "platform_id",
                response.data.res_content.buyer_nick
              );
              this.$set(this.formdata, "name", response.data.res_content.name);
              this.$set(
                this.formdata,
                "customer_id",
                response.data.res_content.cid
              );
              this.$set(
                this.formdata,
                "name_id",
                response.data.res_content.cs_remark
              );
              this.$set(
                this.formdata,
                "mobile_no",
                response.data.res_content.receiver_mobile
              );
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          }
        );
      }
    },
    querySearch(queryString, cb) {
      if (queryString)
        GetCustomerByNick({
          buyer_nick: queryString,
          page_size: 20,
          page_no: 1
        }).then(response => {
          if (response.data.res_status_code == 0) {
            // 调用 callback 返回建议列表的数据
            cb(response.data.res_content.data_list);
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
    },
    IdCard(UUserCard) {
      //获取年龄
      var myDate = new Date();
      var month = myDate.getMonth() + 1;
      var day = myDate.getDate();
      var age = myDate.getFullYear() - UUserCard.substring(6, 10) - 1;
      if (
        UUserCard.substring(10, 12) < month ||
        (UUserCard.substring(10, 12) == month &&
          UUserCard.substring(12, 14) <= day)
      ) {
        age++;
      }

      return age;
    },
    handleSelect() {
      if (this.formdata.platform_id) {
        GetCustomerByTradeNo({ buyer_nick: this.formdata.platform_id }).then(
          response => {
            if (response.data.res_status_code == 0) {
              this.$set(
                this.formdata,
                "platform_type",
                response.data.res_content.platform_type
              );
              this.$set(this.formdata, "name", response.data.res_content.name);
              this.$set(
                this.formdata,
                "customer_id",
                response.data.res_content.cid
              );
              this.$set(
                this.formdata,
                "name_id",
                response.data.res_content.cs_remark
              );
              this.$set(
                this.formdata,
                "mobile_no",
                response.data.res_content.receiver_mobile
              );
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          }
        );
      }
    },
    handleChange(val) {
      if (val !== this.formdata.platform_id_copy) {
        this.$message({
          type: "error",
          message: "平台id不能修改"
        });
        this.$set(this.formdata, "platform_id", this.formdata.platform_id_copy);
      }
    },
    checkPermission,
    checkPermissionByMeta
  }
};
//{"search":[{"type":"input","placeholder":"姓名","model":"name"},{"placeholder":"身份证号","type":"input","model":"customer_id"},{"type":"input","placeholder":"平台ID","model":"platform_id"},{"type":"input","placeholder":"手机号","model":"mobile_no"}],"add":{"show":false,"link":""},"table":[{"label":"平台ID","type":"text","prop":"platform_id","content":"platform_id"},{"label":"姓名","type":"text","prop":"name","content":"name"},{"label":"身份证号码","type":"text","prop":"customer_id","content":"customer_id"},{"label":"手机号","type":"text","prop":"mobile_no","content":"mobile_no"},{"label":"验证状态","type":"tag","enum":[{"status_code":"N","type":"primary","status":"待验证"},{"status_code":"T","type":"success ","status":"验证通过"},{"type":"danger","status_code":"F","status":"验证失败"},{"status_code":"D","type":"info","status":"已删除"}],"prop":"status","content":"status"},{"label":"导入日期","type":"time","prop":"add_date","content":"add_date"},{"label":"来源","type":"text","prop":"add_by","content":"add_by"},{"label":"备注","type":"text","prop":"memo","content":"memo"},{"label":"年使用次数","type":"text","prop":"yearly_payment","content":"yearly_payment"},{"label":"关联是否有效","type":"tag","enum":[{"type":"success ","status_code":"1","status":"有效"},{"type":"info","status_code":"0","status":"无效"}],"prop":"valid_flag","content":"valid_flag"}],"name":"customerInfo","file":"customer","pagesize":"20","port":"QueryCustomerList"}
</script>

