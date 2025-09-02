<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-04-23 16:45:35
 * @LastEditors: WangQi
 * @LastEditTime: 2021-08-27 17:50:29
-->
<template>
  <div class="checkList app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.org_code" clearable filterable placeholder="选择公司" class="filter-item wth_150" @keyup.enter.native="handleFilter">
            <el-option v-for="item in companyList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.provider_name" placeholder="供应商名称" clearable filterable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.invoice_no" placeholder="请输入发票号" clearable filterable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.src_order_no" placeholder="请输入源单单号" clearable filterable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-trim v-model="listQuery.create_time"
            :picker-options="pickerOptions"
            :unlink-panels="false"
            type="daterange"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
            range-separator="-"
            start-placeholder="制单日期"
            end-placeholder="结束日期" />
          <el-select v-trim v-model="listQuery.check_status" clearable filterable placeholder="审批状态" class="filter-item wth_150" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.bpm_approval_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.invoice_status" clearable multiple collapse-tags filterable placeholder="单据状态" class="filter-item wth_150" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.purchase_settle_invoice_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves v-if="routeUrl==='purchaseInvoiceList'" class="filter-item primary-btn" round type="primary" icon="el-icon-plus" @click="createInvoice">新建</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="货品名称" prop="goods_name">
                  <el-input v-trim v-model="listQuery.goods_name" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="单据类型" prop="invoice_type">
                  <el-select v-trim v-model="listQuery.invoice_type" clearable filterable placeholder="单据类型" class="w100" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.invoice_type" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="货品编号" prop="goods_no">
                  <el-input v-trim v-model="listQuery.goods_no" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="发票金额" prop="invoice_amount_start">
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.invoice_amount_start"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.invoice_amount_end"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="币种" prop="currency_code">
                  <el-select v-trim v-model="listQuery.currency_code" class="w100" clearable placeholder="请选择">
                    <el-option v-for="item in baseInfo.currency" :key="item.value" :label="item.name + '(' + item.value +')'" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="差值金额" prop="diff_amount_start">
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.diff_amount_start"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.diff_amount_end"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="create_user">
                  <el-input
                    v-trim v-model="listQuery.create_user"
                    placeholder="请填写"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备注" prop="remark">
                  <el-input
                    v-trim v-model="listQuery.remark"
                    placeholder="请填写"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="修改人" prop="update_user">
                  <el-input
                    v-trim v-model="listQuery.update_user"
                    placeholder="请填写"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="修改日期">
                  <el-date-picker
                    v-trim v-model="listQuery.update_time"
                    value-format="yyyy-MM-dd"
                    style="width: 100%;vertical-align: middle;"
                    type="daterange"
                    range-separator="—"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"/>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-query="listQuery"
      :list-loading="listLoading"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation" >
      <!-- 发票号码 -->
      <template slot="invoice_no" slot-scope="slotProps">
        <div v-if="slotProps.row.invoice_no">
          <el-popover :width="slotProps.row.invoice_no.split(',').length>4?'270':'135'" placement="right" trigger="hover">
            <el-row :gutter="8">
              <el-col v-for="(item,index) in slotProps.row.invoice_no.split(',')" :key="index" :span="slotProps.row.invoice_no.split(',').length>4?12:24">{{ item }}</el-col>
            </el-row>
            <a v-show="slotProps.row.invoice_no&&slotProps.row.invoice_no.split(',').length>1" slot="reference" class="primarycolor cp" @click="handleOpenDetail(slotProps.row,'3')">({{ slotProps.row.invoice_no.split(',').length }}){{ slotProps.row.invoice_no.split(',')[0] }}</a>
          </el-popover>
          <a v-show="slotProps.row.invoice_no&&slotProps.row.invoice_no.split(',').length==1" class="primarycolor cp" @click="handleOpenDetail(slotProps.row,'3')">{{ slotProps.row.invoice_no.split(',')[0] }}</a>
        </div>
      </template>
      <!-- 源单单号 -->
      <template slot="src_order_no" slot-scope="slotProps">
        <div v-if="slotProps.row.src_order_no">
          <el-popover :width="slotProps.row.src_order_no.split(',').length>4?'270':'135'" placement="right" trigger="hover">
            <el-row :gutter="8">
              <el-col v-for="(item,index) in slotProps.row.src_order_no.split(',')" :key="index" :span="slotProps.row.src_order_no.split(',').length>4?12:24">{{ item }}</el-col>
            </el-row>
            <span v-show="slotProps.row.src_order_no&&slotProps.row.src_order_no.split(',').length>1" slot="reference" class="primarycolor cp">({{ slotProps.row.src_order_no.split(',').length }}){{ slotProps.row.src_order_no.split(',')[0] }}</span>
          </el-popover>
          <span v-show="slotProps.row.src_order_no&&slotProps.row.src_order_no.split(',').length==1" class="primarycolor cp">{{ slotProps.row.src_order_no.split(',')[0] }}</span>
        </div>
      </template>
      <!-- 单据状态 -->
      <template slot="invoice_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail(activeTableRow,'3')">
          <span>查看详情</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.invoice_status == '16'" size="mini" icon="el-icon-edit" @click.native="handleOpenDetail(activeTableRow,'2')">
          <span>编辑单据</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>
<script>
import { getBaseData } from '@/utils/paymentOrder'
import { GetPurchaseInvoiceList } from '@/api/finance'
import waves from '@/directive/waves' // Waves directive
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import { GetUserPower } from '@/api/common'
import { deepClone } from '@/utils/index'

export default {
  name: 'PaymentList',
  components: { Contextmenu, AdvancedSearch, CommonTable },
  directives: { waves },
  props: {
    routeUrl: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        invoice_status: ['16', '17', '18', '19'],
        create_time: [],
        update_time: [],
        goods_name: '',
        invoice_type: '',
        goods_no: '',
        invoice_no: '',
        invoice_amount_start: undefined,
        currency_code: '',
        diff_amount_start: undefined,
        create_user: '',
        remark: '',
        update_user: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      baseInfo: {},
      pickerOptions: [],
      sessionData: {
        query: {}
      }, // sessionStorage存储数据
      storageData: {},
      fieldConf: {},
      companyList: [],
      detailRouter: ''
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    deepClone,
    async getInfo() {
      await getBaseData().then((data) => {
        this.baseInfo = data
        if (this.routeUrl === 'purchaseInvoiceList') {
          this.$set(this, 'companyList', this.baseInfo.paid_account_pay)
          this.modular_key = 'po_invoice_apply'
          this.detailRouter = 'editPurchaseInvoice'
        } else if (this.routeUrl === 'redManInvoiceList') {
          this.$set(this, 'companyList', this.baseInfo.paid_account_kol)
          this.modular_key = 'kol_settlement_invoice_approval'
          this.detailRouter = 'editRedManInvoice'
        }
      })
      await GetUserPower({ modular_key: this.modular_key }).then((response) => {
        if (response.data.res_status_code === '0') {
          // 如果有审核权限，默认选待审核
          if (response.data.res_content) {
            this.$set(this.listQuery, 'check_status', '10')
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).catch(err => {
        console.log(err)
      })
      this.storageData = JSON.parse(sessionStorage.getItem(this.$route.name))
      if (this.storageData) {
        this.listQuery = this.storageData.query
      }
      this.getList()
    },
    // 获取列表
    getList(data = {}) {
      if (data.tableListQuery) var tableListQuery = data.tableListQuery
      this.sessionData.query = Object.assign(this.listQuery, tableListQuery)
      const listQuery = deepClone(this.sessionData.query)
      // 建单起止日期
      if (this.listQuery.create_time && this.listQuery.create_time.length > 0) {
        listQuery.create_time_start = this.listQuery.create_time[0]
        listQuery.create_time_end = this.listQuery.create_time[1] + ' 23:59:59 '
      } else {
        listQuery.create_time_start = ''
        listQuery.create_time_end = ''
      }
      // 修改起止日期
      if (this.listQuery.update_time && this.listQuery.update_time.length > 0) {
        listQuery.update_time_start = this.listQuery.update_time[0]
        listQuery.update_time_end = this.listQuery.update_time[1] + ' 23:59:59 '
      } else {
        listQuery.update_time_start = ''
        listQuery.update_time_end = ''
      }
      this.listQuery['invoice_status'] && (listQuery.invoice_status = this.listQuery['invoice_status'].join(','))
      delete listQuery.update_time
      delete listQuery.create_time
      if (this.routeUrl === 'redManInvoiceList') listQuery.invoice_from = '14'
      this.listLoading = true
      GetPurchaseInvoiceList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.fieldConf = response.data.res_content.field_conf
          if (this.storageData && this.storageData.activeTableRow && this.list.length > 0) {
            this.list.forEach(element => {
              if (element.id === this.storageData.activeTableRow.id) {
                this.$refs.commonTable.setCurrentRow(element) // 循环list，点亮进入 详情页前的数据
              }
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.purchase_settle_invoice_status &&
        this.baseInfo.purchase_settle_invoice_status.forEach(element => {
          if (element.value === row.invoice_status) {
            if (row.approver_user_name && row.invoice_status === '17') {
              const approverList = row.approver_user_name.split(',')
              if (approverList.length > 1) {
                row.name = approverList[0] + '等' + approverList.length + '人审核中'
              } else {
                row.name = approverList[0] + '审核中'
              }
            } else {
              row.name = element.name
            }
            returnVal.push(row.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 清空查询条件
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.$set(this.listQuery, 'invoice_amount_end', undefined)
      this.$set(this.listQuery, 'diff_amount_end', undefined)
      this.listQuery.update_time = []
      this.handleFilter()
    },
    // 新建
    createInvoice() {
      this.$router.push({
        path: 'createPurchaseInvoice',
        query: {
          backUrl: this.routeUrl,
          flag: 1,
          modular_key: 'po_invoice_apply',
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    handleOpenDetail(row, flag) {
      this.sessionData.activeTableRow = row
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.sessionData))
      this.$router.push({
        path: this.detailRouter,
        query: {
          backUrl: this.routeUrl,
          flag: flag, // 1 新增 2 修改 3 查看
          id: row.id,
          modular_key: this.modular_key,
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.$refs.commonTable.setCurrentRow(row)
      this.activeTableRow = row
    }

  }
}
</script>
