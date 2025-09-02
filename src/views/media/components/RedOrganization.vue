<template>
  <div>
    <!-- 红人结算公司 -->
    <div class="filter-container flex_between_center">
      <div>
        <el-input v-trim v-model="listQuery.name" placeholder="公司名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.name_short" placeholder="简称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-select v-trim v-model="listQuery.hr_ids" :remote-method="remoteMethod" remote clearable filterable placeholder="红人资源" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in redList" :key="item.id" :label="item.nick_name" :value="item.id"/>
        </el-select>
        <el-select v-trim v-model="listQuery.currency" clearable filterable placeholder="结算币种" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-select v-trim v-model="listQuery.status" clearable filterable placeholder="审核状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in statusList" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
        <el-button v-waves class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
      </div>
      <el-button v-waves class="filter-item primary-btn" round type="primary" icon="el-icon-plus" @click="handleAddBtn">新增</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="公司名称" sortable="custom" show-overflow-tooltip width="200" prop="name" align="left"/>
      <el-table-column label="客户类型" sortable="custom" width="70" prop="name_type" align="left">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.name_type == 1" type="success">个人</el-tag>
          <el-tag v-if="scope.row.name_type == 0" type="primary">公司</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="公司简称" width="200" sortable="custom" prop="name_short" align="left"/>
      <el-table-column label="企业类型" width="70" sortable="custom" prop="enterprises_type" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.enterprises_type">{{ scope.row.enterprises_type == '0' ? '境内':'境外' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="社会统一信用代码" width="160" sortable="custom" prop="registration_no" align="left"/>
      <!-- 审核状态修改 -->
      <el-table-column label="审核状态" width="90" sortable="custom" prop="status" align="center">
        <template slot-scope="scope">
          <el-tag v-if="approveSpan(scope.row.status)" :type="approveStatus(scope.row.status)">{{ approveName(scope.row.status) }}</el-tag>
          <span v-else>无客商信息</span>
        </template>
      </el-table-column>
      <el-table-column label="审核备注" width="100" show-overflow-tooltip sortable="custom" prop="audit_memo" align="left"/>
      <el-table-column label="红人资源" sortable="custom" prop="hr_names" align="left"/>
      <el-table-column label="结算币种" sortable="custom" width="70" prop="currency" align="left"/>
      <el-table-column label="付款方" sortable="custom" width="160" prop="pay_company" align="left"/>
      <el-table-column label="创建人" width="70" sortable="custom" prop="create_user_name" align="left"/>
      <el-table-column :formatter="parseTime" label="创建时间" width="130" sortable="custom" prop="create_time" align="left"/>
      <el-table-column label="修改人" width="70" sortable="custom" prop="update_user_name" align="left"/>
      <el-table-column :formatter="parseTime" label="修改时间" width="130" sortable="custom" prop="update_time" align="left"/>
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEditBtn(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status==0" size="mini" icon="el-icon-s-check" @click.native="handleBusinessBth(activeTableRow)">
          <span>业务审核</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status==2 && financeStatus" size="mini" icon="el-icon-s-check" @click.native="handleFinanceBtn(activeTableRow)">
          <span>财务审核</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDeleteBtn(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="HrOrgan" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog :title="titleName" :visible.sync="dialogFormVisible" :append-to-body="true" width="900px">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="120px">
        <el-row type="flex" class="row-bg" justify="center">
          <el-col :span="10">
            <el-form-item label="客商" prop="biz_customer_id">
              <ChooseMain :nc-id.sync="formdata.biz_customer_id" :is-check-link="false" :nc-name.sync="formdata.company_name" type-com="RedOrganization" @select="selectHandle"/>
            </el-form-item>
            <el-form-item label="红人资源" prop="hr_ids">
              <el-select v-trim v-model="formdata.hr_ids" :remote-method="remoteMethod" remote multiple filterable style="width:100%" placeholder="请选择红人资源">
                <el-option v-for="item in redList" :key="item.id" :label="item.nick_name" :value="item.id"/>
              </el-select>
            </el-form-item>
            <el-form-item label="汇率日期" prop="rate_date">
              <el-input v-trim v-model.number="formdata.rate_date" class="filter-item wth_200 " type="text" placeholder="请填写约定汇率日期" clearable/>
              <p style="margin:0;color:red;">（“如约定每月15号请填写15”）</p>
            </el-form-item>
            <el-form-item label="是否为平台充值" prop="is_platform_recharge">
              <el-switch
                v-trim
                v-model="formdata.is_platform_recharge"
                :active-value="1"
                :inactive-value="0"
                active-color="#13ce66"
                active-text="是"
                inactive-text="否"/>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- sr银行表格 -->
        <el-divider content-position="left">银行账户信息</el-divider>
        <CommonTable
          ref="commonTable"
          :list-loading="CommonListLoading"
          :list="formdata.account_list"
          :total="0"
          field-conf-method="BankAccountInformation"
        >
          <template slot="platform_account" slot-scope="slotProps">
            <el-input
              v-if="formdata.is_platform_recharge === 1"
              v-model="slotProps.row.platform_account"
              placeholder="请输入内容"
            />
            <span v-else>{{ slotProps.row.platform_account }}</span>
          </template>
        </CommonTable>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :loading="submitBtnLoading" type="primary" @click="submitApply">确认</el-button>
      </div>
    </el-dialog>
    <!-- 业务审核和财务审核 -->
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
  </div>
</template>
<script>
import { GetBaseDataByCodetype, GetCelebrityByCondition } from '@/api/common'
import CommonTable from '@/components/CommonTable'
import {
  GetCompanyArchiveDetails
} from '@/api/media'
import {
  GetHrOrganList,
  EditHrOrgan, // 编辑回显
  SaveHrOrgan, // 保存
  DelHrOrgan, // 删除
  AuditHrOrgan, // 审核
  HasBaseConfigRole
} from '@/api/media'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import ChooseMain from '@/components/ChooseMain' // 客商
import Log from '@/components/Log'
import {
  EexcuteDataSource
} from '@/api/system'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'RedOrganization',
  components: { Pagination, Contextmenu, Log, ChooseMain, CommonTable },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    var checkRedId = (rule, value, callback) => {
      if (this.formdata.hr_ids && this.formdata.hr_ids.length < 1) {
        return callback(new Error('请选择红人资源'))
      } else {
        callback()
      }
    }
    return {
      baseInfo: {},
      registJw: false, // 如果是境外则无企业代码
      activeTableRow: {},
      redList: [],
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      CommonListLoading: false,
      submitBtnLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      dialogFormVisible: false,
      formdata: {
        organ_status: 0,
        id: null,
        name: '', // 公司名称
        name_short: '', // 简称
        name_type: 0, // 客户类型
        enterprises_type: '', // 企业类型
        legal_person_id_card: '', // 身份证号码
        registration_no: '', // 社会统一代码
        hr_ids: [], // 红人id，隔开
        account_list: [], // 账号信息
        currency: 'CNY', // 结算币种
        rate_date: '', // 汇率日期
        pay_company: '', // 付款方
        is_third_party: 0 // 是否为服务公司
      },
      rules: {
        name: [{ required: true, message: '请输入公司名称(全称)', trigger: 'blur' }],
        // name_short:[{ required: true, message: '请输入简称', trigger: 'blur' }],
        // registration_no:[{ required: true, message: '请输入社会统一信用代码', trigger: 'blur' }],
        redIds: [{ required: true, validator: checkRedId, trigger: 'change' }],
        legal_person_id_card: [
          { required: true, message: '请填写身份证号码', trigger: 'change' }
        ]
        // name_type:[{ required: true, message: '请选择客户类型', trigger: 'change' }],
        // enterprises_type:[{ required: true, message: '请选择企业类型', trigger: 'change' }],
        // currency:[{ required: true, message: '请选择结算币种', trigger: 'change' }],
      },
      titleName: '',
      titleId: null, // 新增编辑区分0新增，1编辑
      enterprises_typeList: [
        {
          label: '境内',
          value: '0'
        },
        {
          label: '境外',
          value: '1'
        }
      ], // 企业类型
      currencyList: [], // 币种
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
      titleNameCheck: '',
      nameTypeFlag: true, // 为个人得时候不需要展示出来
      dialogFormVisibleCheck: false, // 审核
      formdataCheck: {
        confirm_status: 'Y',
        audit_memo: ''
      },
      rulesCheck: {

      },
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
      tableHeight: 0, // 初始高度
      financeStatus: false,
      paid_accountList: [] // 付款方
    }
  },
  computed: {
    approveName() {
      return function(value) {
        const obj = {
          0: '待业务审核',
          2: '待财务审核',
          5: '验证通过',
          10: '审核不通过'
        }
        return obj[value]
      }
    },
    approveStatus() {
      return function(value) {
        const obj = {
          0: '',
          2: 'warning',
          5: 'success',
          10: 'danger'
        }
        return obj[value]
      }
    },
    approveSpan() {
      return function(value) {
        const obj = [0, 2, 5, 10]
        return obj.includes(value)
      }
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },

  methods: {
    checkPermissionByMeta,
    parseTime(row, column) {
      if (column.property == 'create_time') return parseTime(row.create_time)
      if (column.property == 'update_time') return parseTime(row.update_time)
    },
    amountFormat,
    // 客商选择
    selectHandle(val) {
      this.getCompanyArchiveDetails(val)
    },

    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.table.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 60
    },

    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    // 获取银行信息接口
    getCompanyArchiveDetails(val) {
      console.log('this.formdata.biz_customer_id', val)
      this.CommonListLoading = true
      GetCompanyArchiveDetails({
        biz_customer_id: val
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          response.data.res_content.bank_account_list.forEach(item => {
            item.platform_account = ''
          })
          this.formdata.account_list = response.data.res_content.bank_account_list
          console.log(' this.formdata.account_list', this.formdata.account_list)
        }
      }).finally(() => {
        this.CommonListLoading = false
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    async getInfo() {
      GetBaseDataByCodetype({ codetype: 'currency' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currencyList = response.data.res_content
          this.currencyList.forEach(item => { item.account = '' })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'paid_account_kol' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.paid_accountList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      HasBaseConfigRole({ code_type: 'hr_company_approve_role' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.financeStatus = response.data.res_content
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
      const params = Object.assign({}, this.listQuery)
      GetHrOrganList(params).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    remoteMethod(query) {
      if (query !== '') {
        GetCelebrityByCondition({
          nick_name: query
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$set(this, 'redList', res.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // 选择企业类型是境外得时候无企业代码
    handleChangeJw(val) {
      this.formdata.registration_no = ''
      if (val == 1) {
        this.registJw = false
      } else {
        this.registJw = true
      }
    },
    // 选择客户类型
    handleNameType(val) {
      this.formdata.registration_no = ''
      if (val == 0) {
        this.nameTypeFlag = true
      } else {
        this.nameTypeFlag = false
      }
    },
    // 新增按钮
    handleAddBtn() {
      this.dialogFormVisible = true
      this.titleName = '新增'
      this.titleId = 0
      this.$nextTick(() => {
        this.$refs['send'].resetFields() // 打开之前清空一次
        this.formdata = {
          id: null,
          name: '', // 公司名称
          name_short: '', // 简称
          name_type: 0, // 客户类型
          registration_no: '', // 社会统一代码
          hr_ids: [], // 红人id，隔开
          account_list: [], // 账号信息
          currency: 'CNY', // 结算币种
          rate_date: '', // 汇率日期
          is_third_party: 0, // 是否为服务公司
          deleted_account_list: [] // 删除list
        }
        this.$set(this, 'redList', [])
        this.registJw = false
        this.nameTypeFlag = true
      })
    },
    // 编辑按钮
    handleEditBtn(row) {
      this.dialogFormVisible = true
      this.titleName = '编辑'
      this.titleId = 1
      EditHrOrgan({
        id: row.id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content
          if (data.name_type == 0) {
            this.nameTypeFlag = true
          } else {
            this.nameTypeFlag = false
          }
          if (data.enterprises_type == 1) {
            this.registJw = false
          } else {
            this.registJw = true
          }
          const redList = []
          if (data.hr_ids) {
            data.hr_ids = data.hr_ids.split(',').map(Number)
            const hr_names = data.hr_names.split(',')
            data.hr_ids.forEach(i => {
              redList.push({
                id: i
              })
            })
            redList.forEach((item, j) => {
              item['nick_name'] = hr_names[j]
            })
          }
          this.$set(this, 'redList', redList)
          data.account_list = data.account_list || []
          data.account_list.forEach(item => {
            item.key = Date.now()
          })
          this.formdata = Object.assign({}, data)
          this.formdata.deleted_account_list = []
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      this.$nextTick(() => {
        this.$refs['send'].resetFields() // 打开之前清空一次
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
    handleFinanceBtn() {
      this.titleNameCheck = '财务审核'
      this.dialogFormVisibleCheck = true
    },
    // 审核确认按钮
    submitApplyCheck() {
      AuditHrOrgan({
        ...this.formdataCheck,
        id: this.activeTableRow.id,
        audit_type: this.activeTableRow.status
      }).then(res => {
        if (res.data.res_status_code == 0) {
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
    // 删除按钮
    handleDeleteBtn(row) {
      const id = row.id
      this.$confirm('确定删除该条数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DelHrOrgan({
          id
        }).then(res => {
          if (res.data.res_status_code == 0) {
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
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },
    // 新增确认按钮
    submitApply() {
      this.$refs['send'].validate((valid) => {
        if (valid) {
          if (this.titleId == 0) {
            this.formdata.id = 0
          }
          const params = Object.assign({}, this.formdata)
          console.log('params', params)
          params.hr_ids = params.hr_ids ? params.hr_ids.join(',') : params.hr_ids
          this.submitBtnLoading = true
          SaveHrOrgan(params).then(res => {
            if (res.data.res_status_code == 0) {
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
            this.submitBtnLoading = false
          })
        } else {
          return false
        }
      })
    },
    // 新增账户信息按钮按钮
    handleAddAccount() {
      this.formdata.account_list.push({
        id: 0,
        company_body: '', // 主体
        open_bank_name: '', // 开户行
        bank_branch_name: '', // 开户支行
        account_no: '', // 账号
        currency: '', // 币种
        key: Date.now()
      })
    },
    // 删除账户信息
    handleDeleteAccount(a) {
      var index = this.formdata.account_list.indexOf(a)
      if (index !== -1) {
        this.formdata.deleted_account_list.push(this.formdata.account_list[index])
        this.formdata.account_list.splice(index, 1)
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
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
    .account{
        border-top:1px solid #DCDFE6;
    }
    .maxAccount{
        max-height: 260px;
        overflow: auto;
    }
    .listAcc{
        border-bottom:1px solid #DCDFE6;
    }
    /deep/.text-left .el-input__inner {
        text-align: left !important;
    }
</style>
