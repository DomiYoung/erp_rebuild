<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.status" clearable class="filter-item" style="width: 100px;" placeholder="状态" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-date-picker v-trim v-model="listQuery.time1" value-format="yyyy-MM-dd" clearable style="width: 250px;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="创建日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter"/>
      <el-select v-trim v-model="listQuery.biz_customer_id" class="filter-item" clearable placeholder="公司主体" style="width: 150px;">
        <el-option v-for="item in baseData.receive_company" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-input v-trim v-model="listQuery.bank_name" placeholder="银行/平台" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.company_body" placeholder="账户名称" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.account_no" placeholder="收款账号" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
      <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"/>
      <el-button type="primary" icon="el-icon-plus" class="filter-item" @click="handleAdd">新建账号</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :data="list"
      :height="height-50-summaryHeight"
      class="tablestyleadv"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @header-contextmenu="openHeaderMenu"
      @row-contextmenu="openMenu"
      @header-dragend="handleDragent"
      @sort-change="sortChange">
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='currency_list'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div v-if="scope.row.currency_list">
              <el-tag v-for="a in scope.row.currency_list" :key="a.id">{{ a.currency_name }}</el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='application_list'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div v-if="scope.row.application_list">
              <el-tag v-for="b in scope.row.application_list" :key="b.application_name">{{ b.application_name }}</el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='status'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <Mkstag v-if="scope.row.status === 0" :style-css="{'backgroundColor':'#daedce','color':'#5a7b42','border':'1px solid #5a7b42'}">正常</Mkstag>
            <Mkstag v-if="scope.row.status === 1" :style-css="{'backgroundColor':'#f9f1f2','color':'#945f64','border':'1px solid #945f64'}">被删除</Mkstag>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='create_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='update_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.update_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <HeaderContextmenu ref="headerMenu" :offset-y="20" :method="field_conf.function_method" @refresh="getList"/>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)"
        >
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleDelete(activeTableRow)"
        >
          <span v-if="activeTableRow.status !== 1">删除</span>
          <span v-if="activeTableRow.status !== 0">启用</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>

    <el-dialog :title="type=='create'?'新建账号':type=='edit'?'编辑账号':'查看账号'" :visible.sync="dialogFormVisible" :append-to-body="true" :close-on-click-modal="false" top="10vh" width="400px">
      <el-form v-loading="formLoading" ref="ruleForm" :model="formdata" :rules="rules" :disabled="type==='detail'" label-position="right" label-width="100px" class="demo-ruleForm">
        <el-row>
          <el-col :span="24">
            <el-form-item label="公司主体:" prop="biz_customer_id">
              <el-select v-trim v-model="formdata.biz_customer_id" :disabled="type==='edit'" clearable placeholder="请选择公司主体" style="width: 100%;" @change="customerCahange">
                <el-option v-for="item in baseData.receive_company" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="账号名称:" prop="company_body">
              <el-input v-trim v-model="formdata.company_body" :disabled="type==='edit'" placeholder="请填写账号名称" clearable/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="银行/平台:" prop="bank_name">
              <el-input v-trim v-model="formdata.bank_name" :disabled="type==='edit'" placeholder="请填写银行/平台" clearable/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="收款账号:" prop="account_no">
              <el-input v-trim v-model="formdata.account_no" :disabled="type==='edit'" placeholder="请填写收款账号" clearable/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="币种:" prop="currencyList">
              <el-select
                v-trim v-model="formdata.currencyList"
                multiple
                clearable
                placeholder="请选择币种"
                style="width: 100%;"
                class="filter-item">
                <el-option v-for="item in baseData.currency" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="收款范围:" prop="applicationList">
              <el-select v-trim v-model="formdata.applicationList" clearable placeholder="请选择收款范围" style="width: 100%;" class="filter-item">
                <el-option v-for="item in baseData.order_type" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button v-if="type!=='detail'" @click="dialogFormVisible = false">取 消</el-button>
        <el-button v-if="type!=='detail'" :loading="btnloading" class="primary-btn" type="primary" @click="handleSubmit('ruleForm')">保 存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetInnerFundAccountList, // 收款账户列表
  SaveInnerFundAccount,
  GetInnerFundAccountById,
  DisableInnerFundAccount
} from '@/api/finance'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import AdvancedSearch from '@/components/AdvancedSearch'
import Mkstag from '@/components/Mkstag'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'CollectionAccountList',
  components: {
    Pagination,
    AdvancedSearch,
    Mkstag,
    HeaderContextmenu,
    Contextmenu
  },
  directives: { waves },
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
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      summaryHeight: 0,
      field_conf: {},
      statusList: [
        {
          name: '正常',
          value: '0'
        },
        {
          name: '被删除',
          value: '1'
        }
      ], // 状态
      type: 'create',
      dialogFormVisible: false,
      formdata: {
        biz_customer_id: '',
        company_body: '',
        bank_name: '',
        account_no: '',
        currencyList: [],
        applicationList: []
      },
      rules: {
        biz_customer_id: [{ required: true, message: '请选择公司主体', trigger: 'change' }],
        company_body: [{ required: true, message: '请输入账号名称', trigger: 'blur' }],
        bank_name: [{ required: true, message: '请输入银行/平台', trigger: 'blur' }],
        account_no: [{ required: true, message: '请输入收款账号', trigger: 'blur' }],
        applicationList: [{ required: true, message: '请选择收款范围', trigger: 'change' }]
      },
      baseData: {},
      btnloading: false,
      formLoading: false,
      activeTableRow: {}
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    amountFormat,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getInfo() {
      // 公司主体 币种 收款范围
      GetBaseData({ codetypes: 'receive_company,currency,order_type' }).then(res => {
        if (res.data.res_status_code === '0') {
          this.baseData = res.data.res_content
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.create_time_from = this.listQuery.time1[0]
        listQuery.create_time_to = this.listQuery.time1[1]
      } else {
        listQuery.create_time_from = ''
        listQuery.create_time_to = ''
      }
      GetInnerFundAccountList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
          this.sum_data = res.data.res_content.sum_data
          this.$nextTick(() => {
            this.$refs['table'].doLayout()
          })
          this.$nextTick(() => {
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    customerCahange(val) {
      if (!val) return
      this.baseData.receive_company.filter(element => {
        if (element.value === val) {
          this.$set(this.formdata, 'company_body', element.name)
        }
      })
    },
    handleAdd() {
      this.type = 'create'
      this.formLoading = false
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields()
        this.formdata = {
          biz_customer_id: '',
          company_body: '',
          bank_name: '',
          account_no: '',
          currencyList: [],
          applicationList: []
        }
        console.log(this.formdata)
      })
    },
    handleEdit(row) {
      this.formLoading = true
      this.dialogFormVisible = true
      this.type = 'edit'
      this.$nextTick(() => {
        GetInnerFundAccountById({ id: row.id }).then(res => {
          this.formLoading = false
          if (res.data.res_status_code === '0') {
            this.formdata = res.data.res_content.info
            this.$set(this.formdata, 'biz_customer_id', this.formdata.biz_customer_id + '')
            this.$set(this.formdata, 'applicationList', this.formdata.application_list[0].application_type)
            this.$set(this.formdata, 'currencyList', [])
            this.formdata.currency_list.forEach(item => {
              this.formdata.currencyList.push(item.currency)
            })
          } else {
            return this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },
    handleSubmit() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.formdata.application_list = [{
            'master_id': 0,
            'application_type': this.formdata.applicationList,
            'business_cust_id': 11,
            'order_by': 1
          }]
          this.formdata.currency_list = []
          this.formdata.currencyList.forEach(element => {
            const data = {
              'master_id': 0,
              'currency': element
            }
            this.formdata.currency_list.push(data)
          })
          this.btnloading = true
          SaveInnerFundAccount(this.formdata).then(res => {
            this.btnloading = false
            if (res.data.res_status_code === '0') {
              this.dialogFormVisible = false
              this.getList()
              return this.$message({
                type: 'success',
                message: '保存成功'
              })
            } else {
              return this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    handleDelete(row) {
      const title = row.status ? '启用' : '删除'
      this.$confirm('确认' + title + '?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DisableInnerFundAccount({ id: row.id, isDelete: !row.status }).then(res => {
          if (res.data.res_status_code === '0') {
            this.getList()
            this.$message({
              type: 'success',
              message: `${title}成功!`
            })
          } else {
            return this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {})
    },
    sortChange(data) {
      const { prop, order } = data
      if (order === 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order === 'ascending') {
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
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    }
  }
}
</script>

<style scoped>

</style>
