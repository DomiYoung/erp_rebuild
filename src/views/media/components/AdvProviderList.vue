<template>
  <div>
    <div class="filter-container flex_between_center">
      <div>
        <el-input v-trim v-model="listQuery.company_name" placeholder="公司名称" clearable filterable class="filter-item wth_200" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.company_short_name" placeholder="简称" clearable filterable class="filter-item wth_200" @keyup.enter.native="handleFilter" />
        <el-select v-trim v-model="listQuery.status" clearable filterable placeholder="审核状态" class="filter-item wth_200" @keyup.enter.native="handleFilter">
          <el-option v-for="item in statusList" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
        <el-select v-trim v-model="listQuery.credit_status" clearable filterable placeholder="授信状态" class="filter-item wth_200" @keyup.enter.native="handleFilter">
          <el-option v-for="item in baseInfoInt.company_credit_status" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-button v-waves class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
      </div>
      <el-button v-waves class="filter-item primary-btn" round type="primary" icon="el-icon-plus" @click="linkTo">新增</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      :summary-method="getSummaries"
      :show-summary="summary"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="公司名称" width="240" sortable="custom" prop="company_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.company_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="客户类型" width="70" sortable="custom" prop="name_type" align="left">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.name_type == 0" type="primary">公司</el-tag>
          <el-tag v-if="scope.row.name_type == 1" type="success">个人</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="简称" width="180" sortable="custom" prop="company_short_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.company_short_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="企业类型" width="70" sortable="custom" prop="type" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.type">{{ scope.row.type == 'domestic' ? '境内' : '境外' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="社会统一信用代码" width="160" sortable="custom" prop="registration_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.registration_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="审核状态" width="90" sortable="custom" prop="status" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.status == 0">待业务审核</el-tag>
          <el-tag v-else-if="scope.row.status == 2" type="warning">待财务审核</el-tag>
          <el-tag v-else-if="scope.row.status == 5" type="success">验证通过</el-tag>
          <el-tag v-else-if="scope.row.status == 10" type="danger">审核不通过</el-tag>
          <span v-else>无客商信息</span>
        </template>
      </el-table-column>
      <el-table-column label="审核备注" width="180" sortable="custom" prop="audit_memo" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.audit_memo }}</span>
        </template>
      </el-table-column>
      <el-table-column label="广告代理方" width="85" sortable="custom" prop="ad_agency" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.ad_agency == 'brand'?'品牌方':(scope.row.ad_agency == 'agent'?'代理方':'渠道方') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="广告金额" width="90" sortable="custom" prop="contract_amount" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.contract_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="已开票张数" width="90" sortable="custom" prop="invoiced_count" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.invoiced_count }}</span>
        </template>
      </el-table-column>
      <el-table-column label="已开票金额" width="90" sortable="custom" prop="invoiced_amount" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.invoiced_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="授信状态" width="70" sortable="custom" prop="credit_status_name" />
      <el-table-column label="授信模式" width="70" sortable="custom" prop="credit_type_name" />
      <el-table-column label="授信金额" width="75" sortable="custom" prop="credit_amount" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.credit_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="授信时间" width="100" sortable="custom" prop="credit_month" />
      <el-table-column label="授信截止日期" width="100" sortable="custom" prop="end_time_format" />
      <el-table-column label="授信使用金额" width="100" sortable="custom" prop="credit_use_amount" align="right" >
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.credit_use_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="广告联系人" width="100" sortable="custom" prop="brand_relator" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_relator }}</span>
        </template>
      </el-table-column>
      <el-table-column label="联系电话" width="100" sortable="custom" prop="brand_tel" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_tel }}</span>
        </template>
      </el-table-column>
      <el-table-column label="微信" width="160" sortable="custom" prop="brand_wx" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_wx }}</span>
        </template>
      </el-table-column>
      <el-table-column label="联系地址" min-width="280" sortable="custom" prop="brand_addr" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_addr }}</span>
        </template>
      </el-table-column>

      <el-table-column label="创建人" width="60" sortable="custom" prop="create_user_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="创建时间" width="130" sortable="custom" prop="create_time" align="left"/>
      <el-table-column label="修改人" width="60" sortable="custom" prop="update_user_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="修改时间" width="130" sortable="custom" prop="update_time" align="left"/>
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEditBtn(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDeleteBtn(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.credit_status!==1" size="mini" icon="el-icon-position" @click.native="handleApplyForCredit(activeTableRow)">
          <span>申请授信</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleCreditHistory(activeTableRow)">
          <span>授信历史</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.credit_status===1" size="mini" icon="el-icon-document-remove" @click.native="handleCancelCredit(activeTableRow)">
          <span>取消授信</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status==0&&checkPermissionByMeta('providerApprove',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-s-check" @click.native="handleBusinessBth(activeTableRow)">
          <span>业务审核</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status==2&&checkPermissionByMeta('providerApprove',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-s-check" @click.native="handleFinanceBtn(activeTableRow)">
          <span>财务审核</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="vendor_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 新增/编辑 广告商 -->
    <el-dialog :title="titleName" :visible.sync="dialogFormVisible" :append-to-body="true" top="2vh" width="50%" class="h60">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="140px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="客商" prop="biz_customer_id">
              <ChooseMain :nc-id.sync="formdata.biz_customer_id" :is-check-link="false" :nc-name.sync="formdata.company_name" @select="selectHandle"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="客商简称" prop="company_short_name">
              <el-input v-trim v-model="formdata.company_short_name" type="text" placeholder="客商简称" clearable/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="广告代理方" prop="ad_agency">
              <el-select v-trim v-model="formdata.ad_agency" filterable style="width:100%" placeholder="选择广告代理方">
                <el-option v-for="item in agencyList" :key="item.value" :label="item.label" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="第三方分成比例" prop="third_share_rate">
              <el-input v-trim v-model="formdata.third_share_rate" type="text" placeholder="请输入第三方分成比例" clearable/>
            </el-form-item>
          </el-col>
        </el-row>
        <div>
          <el-divider content-position="left">银行账户</el-divider>
          <CommonTable
            ref="commonTable"
            :list-loading="CommonListLoading"
            :list="formdata.account_list"
            :total="0"
            field-conf-method="NoPlatformAccount"/>
        </div>
        <div>
          <el-divider content-position="left">联系人</el-divider>
          <el-button v-waves class="mg_10_0" type="primary" icon="el-icon-plus" @click="handleAddConnect">新增联系人</el-button>
          <el-table
            ref="table"
            :key="999"
            :data="formdata.connect_list"
            class="tableStyle2"
            style="width: 100%;"
            border
            fit
            highlight-current-row
            stripe
            header-cell-class-name="headerstyle2">
            <el-table-column label="操作" width="50">
              <template slot-scope="scope">
                <i class="el-icon-edit cp" @click="editCurrentInfo(scope.row,'dialogConnectFormVisible','connectType','connectInfoData')"></i>
                <i class="el-icon-delete cp redpre" @click="deleteCurrentInfo(scope.row,scope.$index,'connect_list')"></i>
              </template>
            </el-table-column>
            <el-table-column label="联系人" prop="contact" />
            <el-table-column label="电话" prop="phone" />
            <el-table-column label="联系地址" prop="address" />
            <el-table-column label="邮箱" prop="email" />
            <el-table-column label="微信号" prop="wechat" />
          </el-table>
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :loading="saveAdvLoading" type="primary" @click="submitApply">确认</el-button>
      </div>
    </el-dialog>
    <!-- 银行账号 -->
    <el-dialog
      :title="bankType == 0 ? '新增银行账户' : '编辑银行账户'"
      :visible.sync="dialogBankFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      top="10vh"
      width="35%">
      <el-form
        ref="bankInfoData"
        :model="bankInfoData"
        :rules="bankRule"
        label-width="100px"
        label-position="right" >
        <el-form-item label="开户名" prop="company_body">
          <el-input v-trim v-model="bankInfoData.company_body" type="text" placeholder="开户名"/>
        </el-form-item>
        <el-form-item label="开户银行" prop="open_bank_name">
          <el-select
            v-trim
            v-model="bankInfoData.open_bank_name"
            :remote-method="(query)=>{getAjaxOptions(query,a)}"
            style="width: 100%"
            remote
            filterable
            clearable
            placeholder="请选择"
          >
            <el-option v-for="item in baseInfo.company_fund_bank_tbl" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
          </el-select>
        </el-form-item>
        <el-form-item label="开户行支行" prop="bank_branch_name">
          <el-input v-trim v-model="bankInfoData.bank_branch_name" type="text" placeholder="开户行支行"/>
        </el-form-item>
        <el-form-item label="账号" prop="account_no">
          <el-input v-trim v-model="bankInfoData.account_no" type="text" placeholder="账号"/>
        </el-form-item>
        <el-form-item label="开户行地址" prop="bank_address">
          <el-input v-trim v-model="bankInfoData.bank_address" type="text" placeholder="开户行地址"/>
        </el-form-item>
        <el-form-item label="企业地址" prop="company_address">
          <el-input v-trim v-model="bankInfoData.company_address" type="text" placeholder="企业地址"/>
        </el-form-item>
        <el-form-item label="SWIFTCODE" prop="swift_code">
          <el-input v-trim v-model="bankInfoData.swift_code" type="text" placeholder="SWIFTCODE"/>
        </el-form-item>
        <el-form-item label="" prop="is_default">
          <el-checkbox v-trim v-model="bankInfoData.is_default" :true-label="1" :false-label="0">是否默认</el-checkbox>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogBankFormVisible = false">取消</el-button>
        <el-button v-waves type="primary" @click="submitSaveInfo('bankInfoData','account_list')">确定</el-button>
      </div>
    </el-dialog>
    <!-- 联系人 -->
    <el-dialog
      :title="connectType == 0 ? '新增联系人' : '编辑联系人'"
      :visible.sync="dialogConnectFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      top="10vh"
      width="35%">
      <el-form
        ref="connectInfoData"
        :model="connectInfoData"
        :rules="connectRule"
        label-width="100px"
        label-position="right" >
        <el-form-item label="联系人" prop="contact">
          <el-input v-trim v-model="connectInfoData.contact" type="text" placeholder="联系人"/>
        </el-form-item>
        <el-form-item label="电话" prop="phone">
          <el-input v-trim v-model="connectInfoData.phone" type="text" placeholder="电话"/>
        </el-form-item>
        <el-form-item label="联系地址" prop="address">
          <el-input v-trim v-model="connectInfoData.address" type="text" placeholder="联系地址"/>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-trim v-model="connectInfoData.email" type="text" placeholder="邮箱" />
        </el-form-item>
        <el-form-item label="微信号" prop="wechat">
          <el-input v-trim v-model="connectInfoData.wechat" type="text" placeholder="微信号"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogConnectFormVisible = false">取消</el-button>
        <el-button v-waves type="primary" @click="submitSaveInfo('connectInfoData','connect_list')">确定</el-button>
      </div>
    </el-dialog>
    <!-- 业务/财务 审核 -->
    <el-dialog :title="titleNameCheck" :visible.sync="dialogFormVisibleCheck" :append-to-body="true" width="600px">
      <el-form ref="sendCheck" :rules="rulesCheck" :model="formdataCheck" label-position="right" label-width="120px">
        <el-form-item label="审核状态" prop="confirm_status">
          <el-radio-group v-trim v-model="formdataCheck.confirm_status">
            <el-radio label="Y">审核通过</el-radio>
            <el-radio label="N">审核驳回</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注" prop="audit_memo">
          <el-input v-trim :rows="3" v-model="formdataCheck.audit_memo" type="textarea" placeholder="请输入备注"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleCheck = false">取消</el-button>
        <el-button type="primary" @click="submitApplyCheck">确认</el-button>
      </div>
    </el-dialog>
    <!-- 授信历史 -->
    <el-dialog v-if="dialogCreditHistoryVisible" :visible.sync="dialogCreditHistoryVisible" :append-to-body="true" title="授信历史" top="3vh" width="70%" @close="dialogCreditHistoryVisible = false">
      <CommonTable
        :height="700"
        :list="detailList"
        :total="detailTotal"
        :list-loading="detailListLoading"
        :field-conf="detailFieldConf"
        @refresh="handleGetCreditHistoryList"
      />
    </el-dialog>
  </div>
</template>
<script>
import { GetBaseDataInt } from '@/api/common'
import {
  GetKolCompanyList,
  UpdateKolCompany,
  DeleteKolCompany,
  KolCompanyDetail,
  AuditKolCompany,
  CancelVendorCredit,
  GetCompanyArchiveDetails
} from '@/api/media'
import detailApi from '@/api/commonPage/commonList.js'
import waves from '@/directive/waves' // Waves directive
import { parseTime, number_format, deepClone } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import ChooseMain from '@/components/ChooseMain' // 客商
import CommonTable from '@/components/CommonTable'
import resizableTableMixin from '@/utils/resizableTableMixin'
import {
  EexcuteDataSource
} from '@/api/system'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'AdvProviderList',
  components: { Pagination, Contextmenu, Log, ChooseMain, CommonTable },
  directives: { waves },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    var validateEmail = (rule, value, callback) => {
      if (value) {
        const reg = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/g
        if (!reg.test(value)) {
          callback(new Error('请输入正确的邮箱号'))
        } else {
          callback()
        }
      } else {
        callback()
      }
    }
    return {
      baseInfo: {},
      registJw: false, // 企业类型为境内无需填写
      activeTableRow: {},
      typeList: [
        {
          value: 'domestic',
          label: '境内'
        },
        {
          value: 'oversea',
          label: '境外'
        }
      ],
      agencyList: [
        {
          value: 'brand',
          label: '品牌方'
        },
        {
          value: 'agent',
          label: '代理方'
        },
        {
          value: 'channel',
          label: '渠道方'
        }
      ],
      // 审核状态
      statusList: [
        {
          value: 0,
          label: '待业务审核'
        },
        {
          value: 2,
          label: '待财务审核'
        },
        {
          value: 5,
          label: '验证通过'
        },
        {
          value: 10,
          label: '审核不通过'
        }
      ],
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      name_typeList: [
        {
          label: '个人',
          value: 1
        },
        {
          label: '公司',
          value: 0
        }
      ],
      dialogFormVisible: false,
      formdata: {
        id: null, // id
        company_name: '', // 公司名称，
        company_short_name: '', // 简称
        registration_no: '', // 社会统一代码
        type: '', // 公司类型
        name_type: 0, // 客户类型
        legal_person_id_card: '', // 身份证号码
        brand_relator: '', // 联系人
        brand_tel: '', // 联系电话
        brand_wx: '', // 微信
        brand_addr: '', // 联系地址
        third_share_rate: '0', // 第三方分成比例
        ad_agency: 'brand', // 默认品牌方
        account_list: [],
        deleted_account_list: []

      },
      bankInfoData: {
        bank_branch_name: '',
        open_bank_name: '',
        bank_name: '',
        company_body: '',
        account_no: '',
        company_address: '',
        bank_address: '',
        swift_code: '',
        is_default: 0
      },
      bankType: 0,
      rules: {
        biz_customer_id: [{ required: true, message: '请选择客商', trigger: 'change' }],
        ad_agency: [{ required: true, message: '请选择广告代理方', trigger: 'change' }]
      },
      bankRule: {
        company_body: [{ required: true, message: '请输入开户名', trigger: 'blur' }],
        open_bank_name: [{ required: true, message: '请选择开户银行名称', trigger: 'change' }],
        bank_branch_name: [{ required: true, message: '请输入开户支行', trigger: 'blur' }],
        account_no: [{ required: true, message: '请输入账号', trigger: 'blur' }]
      },
      connectRule: {
        contact: [{ required: true, message: '请输入联系人', trigger: 'blur' }],
        email: [{ required: true, validator: validateEmail, trigger: 'blur' }]

      },
      dialogBankFormVisible: false, // 银行账号
      dialogConnectFormVisible: false, // 联系人
      dialogCreditHistoryVisible: false, // 授信历史
      titleName: '',
      titleId: null, // 新增编辑区分0新增，1编辑
      baseInfoInt: {},
      titleNameCheck: '',
      dialogFormVisibleCheck: false, // 审核
      nameTypeFlag: true, // 为个人得时候不需要展示出来
      formdataCheck: {
        confirm_status: 'Y',
        audit_memo: ''
      },
      rulesCheck: {},
      summary: false,
      summaryHeight: 0,
      saveAdvLoading: false,
      connectType: 0,
      connectInfoData: {},
      detailListLoading: false,
      detailTotal: 0,
      detailList: [],
      detailFieldConf: {},
      CommonListLoading: false
    }
  },
  created() {
    this.getList()
    this.getInfo()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },

  methods: {
    number_format,
    deepClone,
    checkPermissionByMeta,
    // 客商选择
    selectHandle(val) {
      this.getCompanyArchiveDetails(val)
    },
    // 获取银行信息接口
    getCompanyArchiveDetails(val) {
      this.CommonListLoading = true
      GetCompanyArchiveDetails({
        biz_customer_id: val
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.formdata.account_list = response.data.res_content.bank_account_list
        }
      }).finally(() => {
        this.CommonListLoading = false
      })
    },
    parseTime(row, column) {
      if (column.property == 'create_time') return parseTime(row.create_time)
      if (column.property == 'update_time') return parseTime(row.update_time)
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getInfo() {
      GetBaseDataInt({ codetypes: 'company_credit_status' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfoInt = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      GetKolCompanyList(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
            this.summary = true
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 企业类型为境内无需填写信用代码
    handleChangeJw(val) {
      this.formdata.registration_no = ''
      if (val == 'oversea') {
        this.registJw = false
      } else {
        this.registJw = true
      }
    },
    // 选择客户类型
    handleNameType(val) {
      this.formdata.registration_no = ''
      this.formdata.type = ''
      if (val == 0) {
        this.nameTypeFlag = true
      } else {
        this.nameTypeFlag = false
      }
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    // 点击新增账户
    handleAddAccount() {
      this.bankType = 0
      this.bankInfoData = {
        open_bank_name: '',
        bank_branch_name: '',
        bank_name: '',
        company_body: '',
        account_no: '',
        company_address: '',
        bank_address: '',
        swift_code: '',
        is_default: 0
      }
      this.$nextTick(() => {
        this.dialogBankFormVisible = true
        this.$refs['bankInfoData'] && this.$refs['bankInfoData'].clearValidate()
      })
    },
    // 编辑当前行银行账号/联系人
    editCurrentInfo(row, visible, type, infoData) {
      this[type] = 1
      this[infoData] = deepClone(row)
      this.$nextTick(() => {
        this[visible] = true
        this.$refs[infoData] && this.$refs[infoData].clearValidate()
      })
    },
    // 删除当前行银行账号/联系人
    deleteCurrentInfo(row, i, detail_list) {
      this.$confirm('确认删除', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.formdata[detail_list].splice(i, 1)
          if (row.id) this.formdata['deleted_' + detail_list].push(row)
          this.bankAttrCode(detail_list)
        })
        .catch(() => {
        })
    },
    // 保存银行账号/联系人
    submitSaveInfo(infoData, detail_list) {
      this.$refs[infoData].validate(valid => {
        if (valid) {
          const list = []
          let newList = []
          if (infoData == 'bankInfoData') {
            const flag = this.formdata.account_list.length > 0 && this.formdata.account_list.some(item => {
              if (this.bankType === 1) {
                return item.id !== this.bankInfoData.id && item.account_no == this.bankInfoData.account_no
              } else {
                return item.account_no == this.bankInfoData.account_no
              }
            })
            if (flag) {
              return this.$message({
                type: 'error',
                message: '已存在相同银行账户，请确认后重试'
              })
            }
          }
          // 编辑
          if (this.bankType === 1 || this.connectType === 1) {
            this.formdata[detail_list].forEach((element, index) => {
              if (element.$index === this[infoData].$index) {
                this.formdata[detail_list][index] = this[infoData]
              }
            })
          }
          // 新增
          else {
            this[infoData].$index = this.formdata[detail_list].length
            list.push(this[infoData])
          }
          newList = [...this.formdata[detail_list], ...list]
          if (infoData == 'bankInfoData') {
            // 如设置当前账户为默认结算公司，其他置为否
            newList.forEach((item, j) => {
              if (this.bankInfoData.is_default === 1 && this.bankInfoData.$index != j) {
                this.$set(item, 'is_default', 0)
              }
            })
          }
          this.formdata[detail_list] = [...newList]
          this.bankAttrCode(detail_list)
          this.dialogBankFormVisible = false
          this.dialogConnectFormVisible = false
        }
      })
    },

    // 添加联系人
    handleAddConnect() {
      this.connectType = 0
      this.connectInfoData = {
        contact: '',
        phone: '',
        address: '',
        email: '',
        wechat: ''
      }
      this.$nextTick(() => {
        this.dialogConnectFormVisible = true
        this.$refs['connectInfoData'] && this.$refs['connectInfoData'].clearValidate()
      })
    },
    // 添加唯一标识
    bankAttrCode(detail_list) {
      this.formdata[detail_list] && this.formdata[detail_list].forEach((Element, index) => {
        Element['$index'] = index
      })
    },
    // 新增
    linkTo() {
      this.dialogFormVisible = true
      this.titleName = '新增'
      this.titleId = 0
      this.$nextTick(() => {
        this.$refs['send'].resetFields() // 打开之前清空一次
        this.formdata = {
          id: null, // id
          company_name: '', // 公司名称，
          company_short_name: '', // 简称
          registration_no: '', // 社会统一代码
          type: '', // 公司类型
          name_type: 0, // 客户类型
          brand_relator: '', // 联系人
          brand_tel: '', // 联系电话
          brand_wx: '', // 微信
          brand_addr: '', // 联系地址
          third_share_rate: '0', // 第三方分成比例
          ad_agency: 'brand', // 默认品牌方
          account_list: [], // 银行list
          deleted_account_list: [], // 删除list
          connect_list: [], // 联系人list
          deleted_connect_list: [] // 删除联系人list
        }
        this.registJw = false
        this.nameTypeFlag = true
      })
    },
    // 点击编辑
    handleEditBtn(row) {
      this.dialogFormVisible = true
      this.titleName = '编辑'
      this.titleId = 1
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
        KolCompanyDetail({
          id: row.id
        }).then(res => {
          if (res.data.res_status_code === '0') {
            const data = res.data.res_content
            data.account_list = data.account_list || []
            data.connect_list = data.connect_list || []
            if (data.name_type == 0) {
              this.nameTypeFlag = true
            } else {
              this.nameTypeFlag = false
            }
            if (data.type == 'oversea') {
              this.registJw = false
            } else {
              this.registJw = true
            }
            this.formdata = Object.assign({}, data)
            this.formdata.deleted_account_list = []
            this.formdata.deleted_connect_list = []
            this.bankAttrCode('account_list')
            this.bankAttrCode('connect_list')
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },
    // 确认
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          if (this.titleId == 0) {
            this.formdata.id = 0
          }
          const params = Object.assign({}, this.formdata)
          this.saveAdvLoading = true
          UpdateKolCompany(params).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.dialogFormVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
            this.saveAdvLoading = false
          })
        }
      })
    },
    // 申请授信
    handleApplyForCredit(row) {
      localStorage.setItem('applyCreditDetail', JSON.stringify({ vendor_id: row.id, biz_customer_id: row.biz_customer_id, company_name: row.company_name }))
      this.$router.push({
        path: '/hr/commonForm/advertising/applyCreditDetail',
        query: {
          isClearStorage: 'true', // 清空localStorage
          type: 1,
          t: +new Date()
        }
      })
    },
    // 取消授信
    handleCancelCredit(row) {
      this.$confirm('确认取消授信?', '确认取消授信', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          CancelVendorCredit({ vendor_id: row.id }).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '取消授信成功！'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    handleCreditHistory() {
      this.dialogCreditHistoryVisible = true
      const data = {
        tableListQuery: {
          page_size: 50,
          page_no: 1
        }
      }
      this.handleGetCreditHistoryList(data)
    },

    // 查看授信历史
    handleGetCreditHistoryList(data) {
      const listQueryData = {
        DocModel: 'VendorCreditList',
        queryName: 'GetCreditList',
        Query: {
          vendor_id: this.activeTableRow.id
        }
      }
      const queryData = Object.assign(listQueryData, data.tableListQuery)
      const params = {
        module: 'hr',
        params: { ...queryData }
      }
      this.detailListLoading = true
      detailApi.GetDocumentPageList({
        ...params
      }).then(response => {
        this.detailListLoading = false
        if (+response.data.res_status_code === 0) {
          const { data_list, total_count, field_conf } = response.data.res_content
          this.detailTotal = total_count
          this.detailList = data_list
          this.detailFieldConf = field_conf
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 业务审核
    handleBusinessBth(row) {
      this.titleNameCheck = '业务审核'
      this.dialogFormVisibleCheck = true
      this.$nextTick(() => {
        this.$refs['sendCheck'].resetFields() // 打开之前清空一次
      })
    },
    // 财务审核
    handleFinanceBtn(row) {
      this.titleNameCheck = '财务审核'
      this.dialogFormVisibleCheck = true
    },
    // 审核确认按钮
    submitApplyCheck() {
      AuditKolCompany({
        ...this.formdataCheck,
        id: this.activeTableRow.id,
        audit_type: this.activeTableRow.status
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.dialogFormVisibleCheck = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 点击删除
    handleDeleteBtn(row) {
      const id = row.id
      this.$confirm('确定删除该条数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteKolCompany({
            id
          }).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '删除成功！'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['contract_amount'] = data.map(item =>
        Number(item['contract_amount'])
      )
      values['invoiced_amount'] = data.map(item =>
        Number(item['invoiced_amount'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '单页合计：'
          return
        }
        switch (column.property) {
          case 'contract_amount':
            sums[index] = this.number_format(
              this.sum(values['contract_amount'])
            )
            break
          case 'invoiced_amount':
            sums[index] = this.number_format(
              this.sum(values['invoiced_amount'])
            )
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    /**
     * @description: 获取下拉或者复选框组数据源
     * @param {*}
     * @return {*}
     */
    getAjaxOptions(query, item) {
      EexcuteDataSource({ data_source_code: 'company_fund_bank_tbl', keyword_value: query || '' }).then(response => {
        if (+response.data.res_status_code === 0) {
          const listData = response.data.res_content
          this.$set(this.baseInfo, 'company_fund_bank_tbl', [...listData])
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.h60 {
  /deep/ .el-dialog__body {
    height: 60vh;
    overflow: hidden;
    overflow-y: auto;
  }
}
</style>
