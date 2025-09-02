<template>
  <div class="app-container padding-tabs">
    <div>
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-input v-trim v-model="form.nc_customer_no" placeholder="NC编码" class="filter-item" clearable filterable style="width: 150px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="form.company_name" placeholder="客户主体" class="filter-item" clearable filterable style="width: 150px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="form.seller_shop" placeholder="店铺名称" class="filter-item" clearable filterable style="width: 150px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="form.seller_nickname" class="filter-item" placeholder="客户网名" clearable filterable style="width: 150px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="form.contract_no" placeholder="合同号" class="filter-item" clearable filterable style="width: 150px" @keyup.enter.native="handleFilter" />
            <el-select v-trim v-model="audit_statusArr" class="filter-item" style="width: 200px" placeholder="状态" multiple clearable filterable @keyup.enter.native="handleFilter" >
              <el-option v-for="item in statusArr" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
            <el-select v-trim v-model="form.name_type" class="filter-item" style="width: 120px" placeholder="公司/个人" filterable clearable @keyup.enter.native="handleFilter" >
              <el-option v-for="item in name_typeArr" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </div>
          <div slot="searchList" class="filter-container">
            <el-form ref="form" :model="form" label-position="right" label-width="100px">
              <div class="row">
                <el-form-item label="平台" prop="platform">
                  <el-select v-trim v-model="form.platform" class="filter-item" placeholder="请选择" style="width: 320px" filterable clearable @keyup.enter.native="handleFilter" >
                    <el-option v-for="item in platformArr" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
                <el-form-item label="渠道" prop="currency_code">
                  <el-select v-trim v-model="form.chanel" class="filter-item" style="width: 320px" placeholder="请选择渠道" filterable clearable @keyup.enter.native="handleFilter" >
                    <el-option v-for="item in chanelArr" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </div>
              <div class="row">
                <el-form-item label="店铺等级" prop="receive_account">
                  <el-select v-trim v-model="form.shop_level_name" class="filter-item" placeholder="请选择" style="width: 320px" clearable filterable @keyup.enter.native="handleFilter" >
                    <el-option v-for="item in shop_levelArr" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
                <el-form-item label="境内外" prop="enterprises_type">
                  <el-select v-trim v-model="form.enterprises_type" class="filter-item" style="width: 320px" placeholder="请选择" filterable clearable @keyup.enter.native="handleFilter" >
                    <el-option v-for="item in enterprises_typeArr" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </div>
              <div class="row">
                <el-form-item label="授信状态" prop="credit_status">
                  <el-select v-trim v-model="form.credit_status" class="filter-item" placeholder="请选择授信状态" clearable style="width: 320px" filterable @keyup.enter.native="handleFilter" >
                    <el-option v-for="item in credit_statusArr" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
                <el-form-item label="合作状态" prop="currency_code">
                  <el-select v-trim v-model="form.cooperation_status" class="filter-item" style="width: 320px" placeholder="请选择合作状态" clearable filterable @keyup.enter.native="handleFilter" >
                    <el-option v-for="item in cooperation_statusArr" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </div>
              <div class="row">
                <el-form-item label="是否录入黑名单" prop="receive_account">
                  <el-select v-trim v-model="form.is_blacklist" class="filter-item" placeholder="请选择" style="width: 320px" filterable clearable @keyup.enter.native="handleFilter" >
                    <el-option v-for="item in is_blacklistArr" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
                <el-form-item label="联系电话" prop="contact_person_phone">
                  <el-input v-trim v-model="form.contact_person_phone" class="filter-item" placeholder="联系电话" clearable filterable style="width: 320px" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </div>
              <div class="row">
                <el-form-item label="跟单员" prop="salesman_name">
                  <el-input v-trim v-model="form.salesman_name" class="filter-item" placeholder="跟单员" clearable filterable style="width: 320px" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </div>
              <div class="row">
                <el-form-item label="最近下单时间" prop="trade_time_from_dateArr">
                  <el-date-picker v-trim v-model="trade_time_from_dateArr" value-format="yyyy-MM-dd" style="width: 330px; vertical-align: middle" type="daterange" range-separator="——" start-placeholder="最近下单时间始" end-placeholder="最近下单时间止" @change="handleFilter" />
                </el-form-item>
              </div>
              <div class="row">
                <el-form-item label="首次下单时间" prop="min_trade_time_from_dateArr">
                  <el-date-picker v-trim v-model="min_trade_time_from_dateArr" value-format="yyyy-MM-dd" style="width: 330px; vertical-align: middle" type="daterange" range-separator="——" start-placeholder="首次下单时间始" end-placeholder="首次下单时间止" @change="handleFilter" />
                </el-form-item>
              </div>
            </el-form>
          </div>
          <div slot="searchButton" style="margin-left: 10px">
            <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter" />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleCreate()" />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-edit" @click="handleLinkToSign">发起签署</el-button>
            <el-dropdown class="filter-item">
              <el-button type="primary">
                导出选项
                <i class="el-icon-arrow-down el-icon--right"></i>
              </el-button>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item>
                  <el-button v-waves :icon="csvFlag ? 'el-icon-loading' : 'el-icon-download'" :disabled="csvFlag" style="width: 100px; margin-bottom: 3px" type="primary" @click="handleDownload('1')">导出</el-button>
                </el-dropdown-item>
                <el-dropdown-item>
                  <el-button v-waves :icon="csvFlag1 ? 'el-icon-loading' : 'el-icon-download'" :disabled="csvFlag1" type="primary" @click="handleDownload('2')">导出列表</el-button>
                </el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </div>
        </AdvancedSearch>
      </div>
      <!-- 表格部分 -->
      <CommonTable
        ref="table"
        :list="list"
        :list-query="form"
        :field-conf="field_conf"
        :total="total"
        :select-init="selectInit"
        :list-loading="listLoading"
        :height="tableHeight"
        style="padding-top: 10px"
        header-cell-class-name="headerstyle"
        @rightMenuOperation="rightMenuOperation"
        @refresh="getList"
      >
        <template slot="company_name" slot-scope="scope">
          <div class="flex_between_center">
            <span>{{ scope.row.company_name }}</span>
            <div style="min-width: 60px" class="flex_end_center">
              <el-tag v-if="scope.row.name_type === 0" type="success">企业</el-tag>
              <el-tag v-if="scope.row.name_type === 1" type="primary">个人</el-tag>
              <i v-if="scope.row.already_verify" class="el-icon-success minuscolor" title="已审核"></i>
              <i v-if="scope.row.has_contract" class="el-icon-s-check minuscolor" title="签署中"></i>
              <i v-if="!scope.row.has_contract" class="el-icon-s-promotion addcolor" title="发起签署" @click="handleLinkToSign"></i>
            </div>
          </div>
        </template>
        <!-- 状态 -->
        <template slot="audit_status" slot-scope="scope">
          <el-tag v-if="scope.row.audit_status === 1" type="success">已审核</el-tag>
          <el-tag v-if="scope.row.audit_status === 2" type="primary">待审核</el-tag>
          <el-tag v-if="scope.row.audit_status === 3" type="danger">停用</el-tag>
          <el-tag v-if="scope.row.audit_status === 0" type="error">草稿</el-tag>
        </template>

        <!-- 合作状态 -->
        <template slot="cooperation_status" slot-scope="scope">
          <el-tag v-if="scope.row.cooperation_status === 1" type="success">已合作</el-tag>
          <el-tag v-if="scope.row.cooperation_status === 2" type="primary">停止合作</el-tag>
          <el-tag v-if="scope.row.cooperation_status === 0" type="error">未合作</el-tag>
        </template>

        <!-- 是否录入黑名当 -->
        <template slot="is_blacklist" slot-scope="scope">
          <el-tag v-if="scope.row.is_blacklist === 0" type="primary">否</el-tag>
          <el-tag v-if="scope.row.is_blacklist === 1" type="success">是</el-tag>
        </template>

        <!-- 店铺标签 -->
        <template slot="area" slot-scope="scope">
          <el-tag v-for="(item, index) in scope.row.area" :key="index">{{ item }}</el-tag>
        </template>

        <!-- 格式化时间 -->
        <!-- 首次下单日期 -->
        <template slot-scope="scope" slot="min_pay_time">
          <span v-if="scope.row.min_pay_time !== '0001-01-01T00:00:00'">{{ parseTime(scope.row.min_pay_time, "{y}-{m}-{d}") }}</span>
        </template>

        <!-- 最近下单时间 -->
        <template slot-scope="scope" slot="max_pay_time">
          <span v-if="scope.row.max_pay_time !== '0001-01-01T00:00:00'">{{ parseTime(scope.row.max_pay_time, "{y}-{m}-{d}") }}</span>
        </template>

        <!-- 创建时间 -->
        <template slot-scope="scope" slot="create_time">
          <span v-if="scope.row.create_time !== '0001-01-01T00:00:00'">{{ parseTime(scope.row.create_time, "{y}-{m}-{d}") }}</span>
        </template>

        <!-- 业务渠道 -->
        <template slot="chanel" slot-scope="scope">
          <span v-if="scope.row.chanel === '01'">分销</span>
          <span v-if="scope.row.chanel === '02'">平台</span>
        </template>

        <!-- 授信状态 -->
        <template slot="credit_status" slot-scope="scope">
          <span v-if="scope.row.credit_status === 0">未授信</span>
          <span v-if="scope.row.credit_status === 1">已授信</span>
        </template>

        <!-- 渠道 -->
        <template slot="fx_customers_chanel" slot-scope="scope">
          {{ scope.row.fx_customers_chanel }}
        </template>

        <!-- 合同号 -->
        <template slot-scope="scope" slot="contract_no">
          <ContractFile :contract-no="scope.row.contract_no" />
        </template>
      </CommonTable>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail(row)">
            <span>查看详情</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleDetailBtn('firstOrderdetail')">
            <span>首次下单详情</span>
          </el-dropdown-item>
          <el-dropdown-item v-if="row.audit_status === 3" size="mini" icon="el-icon-view" @click.native="handleOpen(row)">
            <span>启用</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-view" @click.native="openContractChangeLog(row)">
            <span>合同变更记录</span>
          </el-dropdown-item>
          <!-- 草稿和未合作状态可删除 -->
          <!-- <el-dropdown-item v-if="row.cooperation_status === 0&&row.audit_status === 0" size="mini" icon="el-icon-view" @click.native="handleDelete(row)">
            <span>删除</span>
          </el-dropdown-item> -->
          <el-dropdown-item size="mini" icon="el-icon-document">
            <Log :id="row.id" title="操作日志" show-type="text" type="fx_seller_info" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <!-- 合同变更记录的模态框 -->
      <el-dialog :visible.sync="dialogVisibleDetail" :append-to-body="true" title="合同变更记录" top="2vh" width="75%">
        <div class="contentDetail">
          <el-row :gutter="10">
            <el-table
              v-loading="changeLoglistLoading"
              ref="table"
              key="tableKey"
              :data="changeLogList"
              :height="300"
              border
              fit
              stripe
              highlight-current-row
              style="width: 100%;"
              header-cell-class-name="headerstyle">
              <el-table-column
                type="index"
                width="50"
              />
              <el-table-column label="合同号" width="140" prop="contract_no" align="left">
                <template slot-scope="scope">
                  <ContractFile :contract-no="scope.row.contract_no" />
                </template>
              </el-table-column>
              <el-table-column label="标签" min-width="200" prop="contract_tag_name" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.contract_tag_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="有效期" prop="stop_sign_time" align="left">
                <template slot-scope="scope">
                  <span>
                    {{ parseTime(scope.row.start_sign_time, '{y}-{m}-{d}') }} 至 {{ parseTime(scope.row.stop_sign_time, '{y}-{m}-{d}') }}
                  </span>
                </template>
              </el-table-column>
              <el-table-column label="银行账号" prop="min_pay_time" align="left">
                <template slot-scope="scope">
                  <div v-if="scope.row.account_info">
                    <p v-for="(item,index) in scope.row.account_info.split(',')" :key="index" style="margin: 4px;">
                      <span>{{ item }}</span>
                    </p>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="更新时间" width="140" prop="update_time " align="left">
                <template slot-scope="scope">
                  <span>{{ parseTime(scope.row.update_time , '{y}-{m}-{d} {h}:{m}:{s}') }}</span>
                </template>
              </el-table-column>
            </el-table>
          </el-row>
        </div>
        <span slot="footer" class="dialog-footer">
          <el-button @click="dialogVisibleDetail = false">关 闭</el-button>
        </span>
      </el-dialog>
    </div>
    <component :is="url" :rows="row" />
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive

import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import ContractFile from '@/components/ContractFile'
import resizableTableMixin from '@/utils/resizableTableMixin'
// import { deepClone } from '@/utils/index'
import {
  GetOptionGroup // 获取下拉菜单的数据
} from '@/api/distribution'
import {
  GetSellerListByCondition,
  StartFXSeller,
  DeleteSeller, // 删除分销客户
  GetChangeRecord
} from '@/api/sellerListNew'
import { parseTime } from '@/utils/index'
export default {
  name: 'SellerListNew',
  components: {
    // 组件的引用
    // 高级搜索
    AdvancedSearch,
    Contextmenu,
    Log,
    // Pagination,
    CommonTable,
    ContractFile
  },
  directives: { waves },
  mixins: [resizableTableMixin],
  props: {
    // 父辈向子辈传参
  },

  data() {
    return {
      form: {
        page_size: 50,
        page_no: 1,
        nc_customer_no: '',
        company_name: '',
        seller_shop: '',
        seller_nickname: '',
        contract_no: '',
        audit_status: '',
        name_type: null,
        // 平台
        platform: '',
        chanel: '',
        // 店铺等级
        shop_level_name: '',
        // 境内外
        enterprises_type: '',
        // 授信状态
        credit_status: '',
        // 合作状态
        cooperation_status: '',
        // 是否录入黑名单
        is_blacklist: '',
        // 联系电话/联系人
        contact_person_phone: '',
        // 业务员/跟单员
        salesman_name: '',
        // 最近下单时间
        trade_time_from: null,
        trade_time_to: null,
        // 首次下单时间
        min_trade_time_from: null,
        min_trade_time_to: null,

        time3: ''
      },
      audit_statusArr: [],
      // 首次下单时间数组
      trade_time_from_dateArr: null,
      min_trade_time_from_dateArr: null,
      fieldConf: {},
      total: 0,
      url: '',
      csvFlag: false, // 导出csv按钮控制
      csvFlag1: false,
      // 表格数据
      list: [],
      // 状态
      statusArr: [
        { label: '已审核', value: 1 },
        { label: '待审核', value: 2 },
        { label: '草稿', value: 0 },
        { label: '停用', value: 3 }
      ],
      name_typeArr: [
        { label: '公司', value: 0 },
        { label: '个人', value: 1 }
      ],
      chanelArr: [
        { value: 1, label: '拼多多' },
        { value: 2, label: '淘宝' },
        { value: 3, label: '京东' },
        { value: 4, label: '唯品会' },
        { value: 5, label: '小红书' }
      ],
      fx_account_typeArr: [
        { label: '测试1', value: 0 },
        { label: '测试2', value: 1 }
      ],
      enterprises_typeArr: [
        { value: '0', label: '境内' },
        { value: '1', label: '境外' }
      ],
      credit_statusArr: [
        { value: 0, label: '未授信' },
        { value: 1, label: '已授信' }
      ],
      // 合作状态
      cooperation_statusArr: [
        { value: '0', label: '未合作' },
        { value: '1', label: '已合作' },
        { value: '2', label: '停止合作' }
      ],
      is_blacklistArr: [
        { value: 1, label: '是' },
        { value: 0, label: '否' }
      ],

      // 平台下拉菜单
      platformArr: [
        { value: 1, label: '线上' },
        { value: 2, label: '线下' },
        { value: 3, label: '国际' },
        { value: 4, label: '其他' }
      ],
      shop_levelArr: [],
      listLoading: false,
      row: {},
      field_conf: {},
      dialogVisibleDetail: false, // 合同变更记录显示
      changeLoglistLoading: false, // 变更历史列表Loading
      changeLogList: [] // 变更历史数据
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
    this.handleGetInfo()
    this.getList()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {

    // 清空查询条件
    clearQuery() {
      this.form.platform = ''
      this.form.chanel = ''
      this.form.shop_level_name = ''
      this.form.enterprises_type = ''
      this.form.credit_status = ''
      this.form.cooperation_status = ''
      this.form.is_blacklist = ''
      this.trade_time_from_dateArr = null
      this.min_trade_time_from_dateArr = null
      this.$refs['form'].resetFields()
    },
    parseTime,
    // 方法
    handleFilter() {
      this.form.page_no = 1
      this.getList()
    },
    // 查询table表格信息
    // 列表查询
    getList() {
      this.listLoading = true
      // 处理最近下单时间
      if (this.trade_time_from_dateArr) {
        this.form.trade_time_from = this.trade_time_from_dateArr[0]
        this.form.trade_time_to = this.trade_time_from_dateArr[1]
      } else {
        this.form.trade_time_from = null
        this.form.trade_time_to = null
      }
      if (this.min_trade_time_from_dateArr) {
        this.form.min_trade_time_from = this.min_trade_time_from_dateArr[0]
        this.form.min_trade_time_to = this.min_trade_time_from_dateArr[1]
      } else {
        this.form.min_trade_time_from = null
        this.form.min_trade_time_to = null
      }

      if (this.audit_statusArr) {
        this.form.audit_status = this.audit_statusArr.toString()
      }

      const params = {
        page_size: this.form.page_size,
        page_no: this.form.page_no,
        order_by: '',
        nc_customer_no: this.form.nc_customer_no,
        company_name: this.form.company_name,
        seller_shop: this.form.seller_shop,
        seller_nickname: this.form.seller_nickname,
        contract_no: this.form.contract_no,
        // audit_status: this.form.audit_status ? this.form.audit_status : -1,
        audit_status: this.form.audit_status,
        name_type: this.form.name_type,
        platform: this.form.platform ? this.form.platform : -1,
        chanel: this.form.chanel ? this.form.chanel : -1,
        shop_level_name: this.form.shop_level_name ? this.form.shop_level_name : -1,
        enterprises_type: this.form.enterprises_type ? this.form.enterprises_type : -1,
        credit_status: this.form.credit_status ? this.form.credit_status : -1,
        cooperation_status: this.form.cooperation_status ? this.form.cooperation_status : -1,
        // is_blacklist: this.form.is_blacklist ? this.form.is_blacklist : -1,
        is_blacklist: this.form.is_blacklist,
        contact_person_phone: this.form.contact_person_phone,
        salesman_name: this.form.salesman_name,
        trade_time_from: this.form.trade_time_from,
        trade_time_to: this.form.trade_time_to,
        min_trade_time_from: this.form.min_trade_time_from,
        min_trade_time_to: this.form.min_trade_time_to,
        status: -1
      }
      // 如果公司/个人不传，值为 -1
      if (params.name_type === null || params.name_type === '') {
        params.name_type = -1
      }
      // 如果黑名单不传，值为 -1
      if (params.is_blacklist === null || params.is_blacklist === '') {
        params.is_blacklist = -1
      }
      if (params.audit_status === null || params.audit_status === '') {
        params.audit_status = -1
      }
      GetSellerListByCondition(params).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          list.forEach(item => {
            if (item.area) {
              item.area = item.area.split(',')
            } else {
              item.area = []
            }
          })
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 导出CSV
    handleDownload(type) {
      // 处理最近下单时间
      if (this.trade_time_from_dateArr) {
        this.form.trade_time_from = this.trade_time_from_dateArr[0]
        this.form.trade_time_to = this.trade_time_from_dateArr[1]
      } else {
        this.form.trade_time_from = null
        this.form.trade_time_to = null
      }
      if (this.min_trade_time_from_dateArr) {
        this.form.min_trade_time_from = this.min_trade_time_from_dateArr[0]
        this.form.min_trade_time_to = this.min_trade_time_from_dateArr[1]
      } else {
        this.form.min_trade_time_from = null
        this.form.min_trade_time_to = null
      }

      if (this.audit_statusArr) {
        this.form.audit_status = this.audit_statusArr.toString()
      }

      const params = {
        page_size: this.form.page_size,
        page_no: this.form.page_no,
        order_by: '',
        nc_customer_no: this.form.nc_customer_no,
        company_name: this.form.company_name,
        seller_shop: this.form.seller_shop,
        seller_nickname: this.form.seller_nickname,
        contract_no: this.form.contract_no,
        // audit_status: this.form.audit_status ? this.form.audit_status : -1,
        audit_status: this.form.audit_status,
        name_type: this.form.name_type,
        platform: this.form.platform ? this.form.platform : -1,
        chanel: this.form.chanel ? this.form.chanel : -1,
        shop_level_name: this.form.shop_level_name ? this.form.shop_level_name : -1,
        enterprises_type: this.form.enterprises_type ? this.form.enterprises_type : -1,
        credit_status: this.form.credit_status ? this.form.credit_status : -1,
        cooperation_status: this.form.cooperation_status ? this.form.cooperation_status : -1,
        // is_blacklist: this.form.is_blacklist ? this.form.is_blacklist : -1,
        is_blacklist: this.form.is_blacklist,
        contact_person_phone: this.form.contact_person_phone,
        salesman_name: this.form.salesman_name,
        trade_time_from: this.form.trade_time_from,
        trade_time_to: this.form.trade_time_to,
        min_trade_time_from: this.form.min_trade_time_from,
        min_trade_time_to: this.form.min_trade_time_to,
        status: -1
      }
      // 如果公司/个人不传，值为 -1
      if (params.name_type === null || params.name_type === '') {
        params.name_type = -1
      }
      // 如果黑名单不传，值为 -1
      if (params.is_blacklist === null || params.is_blacklist === '') {
        params.is_blacklist = -1
      }
      if (params.audit_status === null || params.audit_status === '') {
        params.audit_status = -1
      }
      params.export_excel = type
      if (type === '1') {
        this.csvFlag = true
      }
      if (type === '2') {
        this.csvFlag1 = true
      }

      GetSellerListByCondition(params).then(res => {
        // this.csvFlag = false
        if (type === '1') {
          this.csvFlag = false
        }
        if (type === '2') {
          this.csvFlag1 = false
        }
        if (res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 请求下拉菜单的数据
    handleGetInfo() {
      GetOptionGroup().then(res => {
        if (res.data.res_status_code === '0') {
          const data = res.data.res_content
          data.forEach(item => {
            if (item.name === 'platform') {
              // this.platformArr = item.options
            } else if (item.name === 'shop_level') {
              this.shop_levelArr = item.options
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 右键点击打开菜单
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.row = row
    },
    selectInit(row, index) {
      return true
    },

    // 发起签署
    handleLinkToSign() {
      // this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'initiatingSignature',
        query: {
          flowid: 0,
          status: '',
          t: +new Date(),
          parent_t: this.$route.query.t,
          parent_name: 'listofContracts'
        }
      })
    },

    // 点击添加按钮--弹出动态组件
    // add(url) {
    //   this.isShowtable = false
    //   this.row = {}
    //   this.url = resolve => require([`./SellerListNewComponents/${url}.vue`], resolve)
    // },
    // 点击路由跳转
    handleCreate() {
      this.$router.push({
        path: 'AddSellerListNew',
        query: {
          t: +new Date(),
          backUrl: 'sellerListNew'
        }
      })
    },

    // 首次下单详情
    handleDetailBtn(url) {
      this.url = resolve => require([`./SellerListNewComponents/${url}.vue`], resolve)
    },
    // 审批流停用之后启用
    handleOpen(row) {
      const params = {
        business_id: row.id,
        record_id: row.record_id,
        modular_key: 'fx_platform_customers_apply',
        remark: ''
      }
      StartFXSeller(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.getList()
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    // 删除分销客户
    handleDelete(row) {
      this.$confirm('请确定是否删除当前信息?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteSeller({ fx_seller_id: row.id }).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '删除成功'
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
        .catch(() => {})
    },
    // 点击查看详情
    handleOpenDetail(obj) {
      this.list.forEach((item, index) => {
        if (obj.id === item.id) {
          this.listindex = index
        }
      })
      const arr = this.$getMenuChangeToStatus(this.list.length, this.form.page_no, this.form.page_size, this.listindex, this.total)
        ;[this.btnPrev, this.btnNext] = arr
      /**
         *   根据不同的状态从动态组件进入到不同的页面
         *   在草稿状态下是默认进入到添加页面
         *   在1已审核；2待审核；3停用进入到默认展示的页面中
         */
      /**
         *  进入到详情页面
         */
      this.$router.push({
        path: 'sellerListNewDetail',
        query: {
          id: obj.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'sellerListNew'
        }
      })
    },
    /**
     * @description: 合同变更记录
     * @param {*}
     * @return {*}
     */
    openContractChangeLog(row) {
      this.dialogVisibleDetail = true
      this.changeLoglistLoading = true
      GetChangeRecord({ fx_id: row.id }).then(res => {
        if (res.data.res_status_code === '0') {
          const { res_content } = res.data
          this.changeLoglistLoading = false
          this.changeLogList = res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>
<style scoped lang='scss'>
.row {
  display: flex;
  justify-content: space-between;
}
.el-form-item__label {
  line-height: 28px;
}
</style>
