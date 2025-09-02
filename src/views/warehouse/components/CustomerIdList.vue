<template>
    <div>
        <div class="filter-container">
            <el-input placeholder='注册用户名' v-trim v-model='listQuery.login_id' clearable filterable style="width: 200px;" class="filter-item" />
            <el-select v-if="status == '00'" v-trim v-model='listQuery.operate_status' clearable filterable placeholder='操作' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in operationList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.cust_type' clearable filterable placeholder='帐户属性' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in accountAttrList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='注册时间' sortable="custom" width="140" prop='create_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.create_time) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='注册用户名' sortable="custom" width="100" prop='login_id' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.login_id }}</span>
                </template>
            </el-table-column>
            <el-table-column label='提交审核时间' sortable="custom" width="140" prop='apply_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.apply_time) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='审核状态' v-if="status == '00'" sortable="custom" width="100" prop='status' align="center">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.status == '00'">待业务审核</el-tag>
                    <el-tag type="success" v-if="scope.row.status == '10'">待财务审核</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='帐户属性' sortable="custom" width="100" prop='cust_type' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.cust_type == 1 ? '企业' : '个人' }}</span>
                </template>
            </el-table-column>
            <el-table-column label='企业类型' sortable="custom" width="100" prop='enterprice_type' align="center">
                <template slot-scope="scope">
                    <span v-if="scope.row.enterprice_type == '0'">境内</span>
                    <span v-if="scope.row.enterprice_type == '1'">境外</span>
                </template>
            </el-table-column>
            <el-table-column label='贸易类型' sortable="custom" width="100" prop='trade_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.trade_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='姓名' sortable="custom" width="100" prop='real_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.real_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='个人/法人身份证号' width="140" sortable="custom" prop='id_card' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.id_card }}</span>
                </template>
            </el-table-column>
            <el-table-column label='身份证/营业执照' width="140" sortable="custom" align="center">
                <template slot-scope="scope">
                    <span style="text-decoration:underline;cursor: pointer;color:#67c23a" @click="handleLookUpLoad(scope.row.id_images,scope.row.business_license)">查看</span>
                </template>
            </el-table-column>
            <el-table-column label='公司名称' width="160" sortable="custom" prop='enterprice_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.enterprice_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='结算帐户及店铺信息' width="320" sortable="custom" prop='pay_account_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.pay_account_no }}</span>
                    <el-popover placement="right" width="680" trigger="click" @show="handleAccountNo(scope.row.id)">
                        <div style="max-height:400px;overflow-y:auto">
                            <el-table :data="accountNoList">
                                <el-table-column property="account_no" width="120" label="结算账户">
                                    <template slot-scope="sgoods">
                                        <span>{{ sgoods.row.account_no }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column property="account_name" width="90" label="结算账户名">
                                    <template slot-scope="sgoods">
                                        <span>{{ sgoods.row.account_name }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column property="pay_account_no" width="150" label="虚拟打款账号">
                                    <template slot-scope="sgoods">
                                        <span>{{ sgoods.row.pay_account_no }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column property="shop_no" width="80" label="店铺编号">
                                    <template slot-scope="sgoods">
                                        <span>{{ sgoods.row.shop_no }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column property="shop_name" width="100" label="店铺名称">
                                    <template slot-scope="sgoods">
                                        <span>{{ sgoods.row.shop_name }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column property="shop_status" width="100" label="店铺状态">
                                    <template slot-scope="sgoods">
                                        <el-tag v-if="sgoods.row.shop_status == 1">合作中</el-tag>
                                        <el-tag type="info" v-if="sgoods.row.shop_status == 0">停用</el-tag>
                                    </template>
                                </el-table-column>
                            </el-table>
                        </div>
                        <span slot="reference" style="cursor: pointer;">
                            <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />
                        </span>
                    </el-popover>
                </template>
            </el-table-column>
            <el-table-column label='子账号' width="180" sortable="custom" prop='sub_login_id' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.sub_login_id }}</span>
                </template>
            </el-table-column>
            <el-table-column label='电子邮箱' width="180" sortable="custom" prop='email' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.email }}</span>
                </template>
            </el-table-column>
            <el-table-column label='联系姓名' width="100" sortable="custom" prop='contacts' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.contacts }}</span>
                </template>
            </el-table-column>
            <el-table-column label='联系人手机号' width="140" sortable="custom" prop='phone' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.phone }}</span>
                </template>
            </el-table-column>
            <el-table-column label='业务审核备注' width="140" sortable="custom" prop='business_confirm_memo' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.business_confirm_memo }}</span>
                </template>
            </el-table-column>
            <el-table-column label='业务审核人' sortable="custom" width="100" prop='business_confirm_man' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.business_confirm_man }}</span>
                </template>
            </el-table-column>
            <el-table-column label='财务审核备注' width="140" sortable="custom" prop='finance_confirm_memo' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.finance_confirm_memo }}</span>
                </template>
            </el-table-column>
            <el-table-column label='财务审核人' sortable="custom" width="120" prop='finance_confirm_man' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.finance_confirm_man }}</span>
                </template>
            </el-table-column>
        </el-table>
        <Contextmenu ref="menu" :offsetY="80" v-if="status == '00'">
            <div slot="menuList">
                <el-dropdown-item v-if="activeTableRow.status == '00'&&checkPermissionByMeta('businessReview',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-s-check" @click.native="handleAudit(activeTableRow)">
                    <span>业务审核</span>
                </el-dropdown-item>
                <el-dropdown-item v-if="activeTableRow.status == '10'&&checkPermissionByMeta('financialAudit',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-s-check" @click.native="handleAudit(activeTableRow)">
                    <span>财务审核</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <Contextmenu ref="menuPush" :offsetY="80" v-if="status == '20'">
            <div slot="menuList">
                <el-dropdown-item :disabled="activeTableRow.trade_type == '0,1' || activeTableRow.trade_type == '2'" size="mini" icon="el-icon-s-check" @click.native="handlePushAudit(activeTableRow)">
                    <span>手动推送</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <el-dialog title="查看" :visible.sync="dialogFormVisible" :append-to-body="true" width="700px">
            <div class="dia-content">
                <UploadFile :files="file_path" :acceptedFiles="'.jpg,.gif,.png,.pdf'" :maxFiles="100" :disabled="true" :isAllow="false"></UploadFile>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">关闭</el-button>
            </div>
        </el-dialog>
        <!-- 手动推送 -->
        <el-dialog title="人工推送合同" :visible.sync="dialogFormVisiblePush" :append-to-body="true" width="600px">
            <el-form ref="sendPush" :model="formdataPush" label-position="right" label-width="120px">
                <el-form-item prop="push_contract" label="手动推送合同" :rules="{required: true, message: '请选择推送类型',trigger: 'change'}">
                    <el-radio-group v-trim v-model="formdataPush.push_contract">
                        <el-radio :disabled="activeTableRow.trade_type == '0'" :label="0">一般贸易</el-radio>
                        <el-radio :disabled="activeTableRow.trade_type == '1'" :label="1">跨境境内交易贸易</el-radio>
                    </el-radio-group>
                </el-form-item>
                <div class="warning">
                    <p class="con">
                        注：已经签署合同的客户不能重复推送。
                    </p>
                </div>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisiblePush = false">取消</el-button>
                <el-button type="primary" @click="handleSureAuditPush">确认</el-button>
            </div>
        </el-dialog>
        <el-dialog title="审核" :visible.sync="dialogVisibleAudit" :append-to-body="true" width="600px">
            <el-form ref="sendAudit" :model="formdataAudit" label-position="right" label-width="120px">
                <el-form-item label="审核状态" prop="confirm_status" :rules="{required: true, message: '请选择审核状态',trigger: 'change'}">
                    <el-radio-group v-trim v-model="formdataAudit.confirm_status" @change="handleChangeAud">
                        <el-radio label="Y">审核通过</el-radio>
                        <el-radio label="N">审核驳回</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="备注" prop="confirm_memo" :rules="rulesAudit">
                    <el-input type="textarea" :rows="4" placeholder="请输入内容" v-trim v-model="formdataAudit.confirm_memo">
                    </el-input>
                </el-form-item>
                <!-- 财务审核不显示 企业并且境外得时候也不显示-->
                <div v-if="activeTableRow.status == '00' && (activeTableRow.cust_type != 1 || activeTableRow.enterprice_type != 1)">
                    <el-form-item label="手动推送合同">
                        <el-radio-group v-trim v-model="formdataAudit.push_contract">
                            <el-radio label="">空</el-radio>
                            <el-radio :label="0">一般贸易</el-radio>
                            <el-radio :label="1">跨境境内交易贸易</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <div class="warning">
                        <p class="con">
                            注：合同默认为空，以自动推送为准，若需手动推送，可直接选择对应贸易。
                        </p>
                    </div>
                </div>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogVisibleAudit = false">取消</el-button>
                <el-button type="primary" :disabled="disabledFlag" @click="handleSureAudit">确认</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import {
  GetAgencyCustApplyList, // 代发客户列表
  ExportAgencyCust, // 导出
  AuditAgencyCust, // 审核
  GetAgencyShopList, // 子店铺列表
  PushContract, //已审核进行推送
  GetAgencyPayAccountList // 获取打款账户
} from "@/api/warehouse";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
import Contextmenu from "@/components/Contextmenu";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: "CustomerIdentityList",
  components: { Pagination, Contextmenu, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    status: {
      type: String
    }
  },
  data() {
    return {
      disabledFlag: false, // 禁用
      file_path: "",
      shopCountList: [], // 店铺列表
      accountNoList: [], // 打款账号
      operationList: [
        {
          value: "00",
          label: "待业务审核"
        },
        {
          value: "10",
          label: "待财务审核"
        }
      ], // 操作
      accountAttrList: [
        {
          value: "0",
          label: "个人"
        },
        {
          value: "1",
          label: "企业"
        }
      ], // 账户属性
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      list: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      dialogFormVisible: false,
      dialogVisibleAudit: false,
      formdataAudit: {
        confirm_status: "Y",
        confirm_memo: "",
        push_contract: ""
      },
      rulesAudit: {},
      auditId: null, // id
      dialogFormVisiblePush: false, // 手动推送合同
      formdataPush: {
        push_contract: ""
      }
    };
  },
  created() {
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  methods: {
    parseTime,
    amountFormat,
    checkPermissionByMeta,
    getList() {
      this.listLoading = true;
      GetAgencyCustApplyList({
        ...this.listQuery,
        status: this.status
      }).then(response => {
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
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 导出
    handleDownload() {
      ExportAgencyCust({
        ...this.listQuery,
        status: this.status
      }).then(res => {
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
    // 排序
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
    // 审核
    handleChangeAud(val) {
      if (val == "N") {
        this.rulesAudit = {
          required: true,
          message: "请输入备注",
          trigger: "blur"
        };
      } else {
        this.rulesAudit = {};
      }
      this.$refs["sendAudit"].clearValidate();
    },
    // 审核按钮
    handleAudit(row) {
      this.dialogVisibleAudit = true;
      this.$nextTick(() => {
        this.$refs["sendAudit"].resetFields();
        this.$set(this.formdataAudit, "push_contract", "");
        this.auditId = row.id;
      });
    },
    // 审核确认
    handleSureAudit() {
      this.$refs["sendAudit"].validate(valid => {
        if (valid) {
          let audit_type = null;
          if (this.activeTableRow.status == "00") {
            audit_type = 0;
          } else if (this.activeTableRow.status == "10") {
            audit_type = 1;
          } else {
            audit_type = null;
          }
          this.disabledFlag = true;
          AuditAgencyCust({
            id: this.auditId,
            ...this.formdataAudit,
            audit_type
          }).then(res => {
            this.disabledFlag = false;
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "审核成功！"
              });
              this.dialogVisibleAudit = false;
              this.getList();
            } else {
              this.$message({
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
    // 查看身份证和执照
    handleLookUpLoad(id_images, business_license) {
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.file_path = id_images ? id_images : business_license;
      });
    },
    // 已审核打开手动推送弹出框
    handlePushAudit(row) {
      this.dialogFormVisiblePush = true;
      this.$nextTick(() => {
        this.$refs["sendPush"].resetFields();
      });
    },
    // 已审核手动推送确认按钮
    handleSureAuditPush() {
      const { push_contract } = this.formdataPush;
      this.$refs["sendPush"].validate(valid => {
        if (valid) {
          PushContract({
            id: this.activeTableRow.id,
            push_contract
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "推送成功！"
              });
              this.dialogFormVisiblePush = false;
              this.getList();
            } else {
              this.$message({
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
    // 打款账号展开
    handleAccountNo(id) {
      GetAgencyPayAccountList({ id }).then(res => {
        if (res.data.res_status_code == 0) {
          this.accountNoList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    openMenu(row, column, event) {
      if (this.status == "00") {
        this.$refs.menu.openMenu(row, column, event);
        this.activeTableRow = row;
      } else if (this.status == "20") {
        this.$refs.menuPush.openMenu(row, column, event);
        this.activeTableRow = row;
      } else {
        return false;
      }
    }
  }
};
</script>
<style scoped>
.warning {
  background-color: #fdf6ec;
  color: #e6a23c;
  padding: 8px 16px;
  box-sizing: border-box;
  border-radius: 4px;
}
.warning .con {
  line-height: 4px;
}
</style>