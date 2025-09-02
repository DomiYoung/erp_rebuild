<template>
  <div class="app-container">
    <div v-if="isupcheck" class="wrapper">
      <div class="filter-container">
        <el-input v-trim v-model="listQuery.staff_no" placeholder="工号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.staff_name" placeholder="员工姓名" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-date-picker v-trim v-model="listQuery.datetime_month" type="month" placeholder="选择月份" value-format="yyyy-MM" class="filter-item" style="width: 200px;"/>
        <el-select v-trim v-model="listQuery.category" clearable filterable placeholder="类目" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in categoryList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-cascader v-trim v-model="listQuery.last_dept" :props="defaultProps" :options="options" placeholder="部门" class="filter-item" style="width: 500px;" clearable/>
        <el-checkbox v-trim v-model="listQuery.filter_non_payers" :true-label="1" :false-label="0" label="过滤未缴纳人员" class="filter-item" />
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
      </div>
      <div class="claim_company">
        <el-table
          v-loading="listLoading"
          ref="table"
          :key="tableKey"
          :data="list"
          :show-summary="summary"
          :summary-method="getSummaries"
          :height="height-summaryHeight"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          header-cell-class-name="headerstyle"
          @sort-change="sortChange"
          @row-contextmenu="openMenu"
          @row-click="openMenu">
          <el-table-column label="类目" width="120" sortable="custom" prop="category" align="center">
            <template slot-scope="scope">
              <el-tag v-if="scope.row.category == '1'">前台</el-tag>
              <el-tag v-if="scope.row.category == '2'">中台</el-tag>
              <el-tag v-if="scope.row.category == '3'">后台</el-tag>
              <el-tag v-if="scope.row.category == '4'">高管</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="公司名称" width="160" sortable="custom" prop="company_name" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.company_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="一级部门" width="130" sortable="custom" prop="first_dept" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.first_dept }}</span>
            </template>
          </el-table-column>
          <el-table-column label="二级部门" width="130" sortable="custom" prop="second_dept" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.second_dept }}</span>
            </template>
          </el-table-column>
          <el-table-column label="三级部门" width="130" sortable="custom" prop="third_dept" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.third_dept }}</span>
            </template>
          </el-table-column>
          <el-table-column label="社保基数" width="100" sortable="custom" prop="social_security_base" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.social_security_base) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="radio_list.p_social_old_ratio ? '社保个人缴费-养老('+rideClac(radio_list.p_social_old_ratio,100)+'%)': '社保个人缴费-养老'" width="180" sortable="custom" prop="p_social_old" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.p_social_old) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="radio_list.p_social_medical_ratio ? '社保个人缴费-医疗('+rideClac(radio_list.p_social_medical_ratio,100)+'%)' : '社保个人缴费-医疗'" width="180" sortable="custom" prop="p_social_medical" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.p_social_medical) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="radio_list.p_social_work_ratio ? '社保个人缴费-失业('+rideClac(radio_list.p_social_work_ratio,100)+'%)' : '社保个人缴费-失业'" width="180" sortable="custom" prop="p_social_work" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.p_social_work) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="radio_list.p_social_old_ratio ? '社保个人缴费合计('+(rideClac((radio_list.p_social_old_ratio+radio_list.p_social_medical_ratio+radio_list.p_social_work_ratio),100)).toFixed(2)+'%)' : '社保个人缴费合计'" width="180" sortable="custom" prop="p_social_total" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.p_social_total) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="radio_list.c_social_old_ratio ? '社保公司缴费-养老('+rideClac(radio_list.c_social_old_ratio,100)+'%)' : '社保公司缴费-养老'" width="180" sortable="custom" prop="c_social_old" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.c_social_old) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="radio_list.c_social_medical_ratio ? '社保公司缴费-医疗('+rideClac(radio_list.c_social_medical_ratio,100)+'%)': '社保公司缴费-医疗'" width="180" sortable="custom" prop="c_social_medical" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.c_social_medical) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="radio_list.c_social_subsidiary_medical_ratio ? '社保公司缴费-补充医疗('+rideClac(radio_list.c_social_subsidiary_medical_ratio,100)+'%)': '社保公司缴费-补充医疗'" width="190" sortable="custom" prop="c_social_subsidiary_medical" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.c_social_subsidiary_medical) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="radio_list.c_social_work_ratio ? '社保公司缴费-失业('+rideClac(radio_list.c_social_work_ratio,100)+'%)':'社保公司缴费-失业'" width="180" sortable="custom" prop="c_social_work" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.c_social_work) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="radio_list.c_social_birth_ratio?'社保公司缴费-生育('+rideClac(radio_list.c_social_birth_ratio,100)+'%)': '社保公司缴费-生育'" width="180" sortable="custom" prop="c_social_birth" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.c_social_birth) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="radio_list.c_social_hurt_ratio?'社保公司缴费-工伤('+rideClac(radio_list.c_social_hurt_ratio,100)+'%)':'社保公司缴费-工伤'" width="190" sortable="custom" prop="c_social_hurt" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.c_social_hurt) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="radio_list.c_social_old_ratio?'社保公司缴费合计('+(rideClac((radio_list.c_social_old_ratio+radio_list.c_social_medical_ratio+radio_list.c_social_work_ratio+radio_list.c_social_birth_ratio+radio_list.c_social_hurt_ratio+radio_list.c_social_subsidiary_medical_ratio),100)).toFixed(2)+'%)' : '社保公司缴费合计'" width="180" sortable="custom" prop="c_social_total" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.c_social_total) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="公积金基数" width="120" sortable="custom" prop="housing_fund_base" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.housing_fund_base) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="radio_list.p_house_ratio ? '公积金个人缴费('+rideClac(radio_list.p_house_ratio,100).toFixed(0)+'%)' : '公积金个人缴费'" width="160" sortable="custom" prop="p_house" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.p_house) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="radio_list.c_house_ratio ? '公积金公司缴费('+rideClac(radio_list.c_house_ratio,100).toFixed(0)+'%)' : '公积金公司缴费'" width="160" sortable="custom" prop="c_house" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.c_house) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="公积金合计缴费" width="120" sortable="custom" prop="Total_house" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.Total_house) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="社保合计缴费" width="120" sortable="custom" prop="Total_social" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.Total_social) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="社保与公积金合计缴费" width="160" sortable="custom" prop="Total_house_social" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.Total_house_social) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="ID" fixed="left" sortable="custom" width="100" prop="id" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.id }}</span>
            </template>
          </el-table-column>
          <el-table-column label="工号" fixed="left" width="80" sortable="custom" prop="staff_no" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.personnelmanagement/FiverisksGold }}</span>
            </template>
          </el-table-column>
          <el-table-column label="月份" fixed="left" width="80" sortable="custom" prop="month" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.month }}</span>
            </template>
          </el-table-column>
          <el-table-column label="姓名" fixed="left" width="80" sortable="custom" prop="staff_name" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.staff_name }}</span>
            </template>
          </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <Contextmenu ref="menu">
          <div slot="menuList">
            <el-dropdown-item
              v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'"
              size="mini"
              icon="el-icon-edit"
              @click.native="handleEdit(activeTableRow)"
            >
              <span>编辑</span>
            </el-dropdown-item>
            <el-dropdown-item
              v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'"
              size="mini"
              icon="el-icon-edit"
              @click.native="handleReset(activeTableRow)"
            >
              <span>重置为0</span>
            </el-dropdown-item>
            <el-dropdown-item
              size="mini"
              icon="el-icon-document"
            >
              <Log :id="activeTableRow.id" show-type="text" type="StaffWages" />
            </el-dropdown-item>
          </div>
        </Contextmenu>
      </div>
      <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisible" :append-to-body="true" title="编辑" width="900px">
        <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="160px">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="社保基数" prop="basic_salary">
                <el-input v-trim v-model="formdata.social_security_base" placeholder="请输入社保基数"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="社保个人缴费-养老" prop="p_social_old">
                <el-input v-trim v-model="formdata.p_social_old" placeholder="请输入社保个人缴费-养老"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="社保个人缴费-医疗" prop="p_social_medical">
                <el-input v-trim v-model="formdata.p_social_medical" placeholder="请输入社保个人缴费-医疗"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="社保个人缴费-失业" prop="p_social_work">
                <el-input v-trim v-model="formdata.p_social_work" placeholder="请输入社保个人缴费-失业"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="社保个人缴费合计" prop="p_social_total">
                <el-input v-trim v-model="formdata.p_social_total" placeholder="请输入社保个人缴费合计"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="社保公司缴费-养老" prop="c_social_old">
                <el-input v-trim v-model="formdata.c_social_old" placeholder="请输入社保公司缴费-养老"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="社保公司缴费-医疗" prop="c_social_medical">
                <el-input v-trim v-model="formdata.c_social_medical" placeholder="请输入社保公司缴费-医疗"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="社保公司缴费-补充医疗" prop="c_social_subsidiary_medical">
                <el-input v-trim v-model="formdata.c_social_subsidiary_medical" placeholder="请输入社保公司缴费-补充医疗"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="社保公司缴费-失业" prop="c_social_work">
                <el-input v-trim v-model="formdata.c_social_work" placeholder="请输入社保公司缴费-失业"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="社保公司缴费-生育" prop="c_social_birth">
                <el-input v-trim v-model="formdata.c_social_birth" placeholder="请输入社保公司缴费-生育"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="社保公司缴费-工伤" prop="c_social_hurt">
                <el-input v-trim v-model="formdata.c_social_hurt" placeholder="请输入社保公司缴费-工伤"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="社保公司缴费合计" prop="c_social_total">
                <el-input v-trim v-model="formdata.c_social_total" placeholder="请输入社保公司缴费合计"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公积金基数" prop="housing_fund_base">
                <el-input v-trim v-model="formdata.housing_fund_base" placeholder="请输入公积金基数"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公积金个人缴费" prop="p_house">
                <el-input v-trim v-model="formdata.p_house" placeholder="请输入公积金个人缴费"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公积金公司缴费" prop="c_house">
                <el-input v-trim v-model="formdata.c_house" placeholder="请输入公积金公司缴费"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogFormVisible = false">取消</el-button>
          <el-button :disabled="disableSave" :icon="disableSave ? 'el-icon-loading' : ''" type="primary" @click="submitApply('send')">保存</el-button>
        </div>
      </el-dialog>
    </div>
    <VerifyPassword v-trim ref="VerifyPassword" v-model="isupcheck" @password="handlePassword"/>
  </div>
</template>

<script>
import { GetStaffSocial, EditStaffSocial, GetRegisterOrgTree, ExportStaffSocial } from '@/api/personnelmanagement'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { amountFormat, rideClac } from '@/utils/index'
import Log from './components/Log'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import VerifyPassword from './components/VerifyPassword'
import md5 from '@/utils/md5' // md5进行加密
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'FiverisksGold',
  components: { Pagination, Log, Contextmenu, VerifyPassword },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      categoryList: [],
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        last_dept: [],
        filter_non_payers: 0
      }, // 搜索条件
      list: [{
        id: '1'
      }],
      sum_data: [], // 总计
      dialogFormVisible: false, // 模态框
      formdata: {},
      rules: {},
      radio_list: {},
      isupcheck: false,
      summary: false,
      summaryHeight: 0,
      options: [], // 各级部门
      defaultProps: {
        value: 'id',
        label: 'name',
        children: 'children',
        checkStrictly: true
      }, // 默认对应的键值
      secret_key: '',
      disableSave: false
    }
  },
  watch: {
    isupcheck(val) {
      if (val) {
        this.getList()
        this.$nextTick(() => {
          this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
            this.$refs.menu.closeMenu()
          })
        })
      }
    }
  },
  created() {
    // 获取信息
    this.getInfo()
  },
  methods: {
    rideClac,
    checkPermissionByMeta,
    md5, // md5加密
    // 获取密码
    handlePassword(password) {
      this.secret_key = this.md5(password)
    },
    // 处理数据
    tranKlTree(arr) {
      if (!arr || !arr.length) return
      return arr.map(item => ({
        id: item.id,
        name: item.name,
        children: this.tranKlTree(item.children)
      }))
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'category' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.categoryList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 获取各级部门
      GetRegisterOrgTree({ user_info_required: 0, show_header: 0 }).then(response => {
        if (response.data.res_status_code == 0) {
          this.options = JSON.parse(response.data.res_content)
          this.options = this.tranKlTree(this.options)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    amountFormat,
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (listQuery.last_dept.length > 0) {
        listQuery.last_dept = listQuery.last_dept[listQuery.last_dept.length - 1]
      } else {
        listQuery.last_dept = ''
      }
      GetStaffSocial({
        ...listQuery,
        secret_key: this.secret_key
      }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.sum_data = res.data.res_content.sum_data
          this.total = res.data.res_content.total_count
          this.radio_list = res.data.res_content.sum_data.social_ratio_dic
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
            this.summary = true
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else if (res.data.res_status_code == 50023) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 0,
            showClose: true
          })
          location.reload()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 0,
            showClose: true
          })
        }
      })
    },
    //! 导出
    handleDownload() {
      const listQuery = Object.assign({}, this.listQuery)
      if (listQuery.last_dept.length > 0) {
        listQuery.last_dept = listQuery.last_dept[listQuery.last_dept.length - 1]
      } else {
        listQuery.last_dept = ''
      }
      listQuery.export_excel = 1
      ExportStaffSocial({
        ...listQuery,
        secret_key: this.secret_key
      }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else if (res.data.res_status_code == 50023) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 0,
            showClose: true
          })
          location.reload()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 0,
            showClose: true
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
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
    handleEdit(row) {
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
        this.formdata = Object.assign({}, row)
      })
    },
    handleReset(row) {
      this.$confirm('确认重置?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.formdata = Object.assign({}, row)
          this.formdata.social_security_base = 0
          this.formdata.p_social_old = 0
          this.formdata.p_social_medical = 0
          this.formdata.p_social_work = 0
          this.formdata.p_social_total = 0
          this.formdata.c_social_old = 0
          this.formdata.c_social_medical = 0
          this.formdata.c_social_subsidiary_medical = 0
          this.formdata.c_social_work = 0
          this.formdata.c_social_birth = 0
          this.formdata.c_social_hurt = 0
          this.formdata.c_social_total = 0
          this.formdata.housing_fund_base = 0
          this.formdata.p_house = 0
          this.formdata.c_house = 0
          EditStaffSocial({
            ...this.formdata,
            secret_key: this.secret_key
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.dialogFormVisible = false
              this.$message({
                type: 'success',
                message: '保存成功！'
              })
              this.getList()
            } else if (res.data.res_status_code == 50023) {
              this.$message({
                type: 'error',
                message: res.data.res_message,
                duration: 0,
                showClose: true
              })
              location.reload()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message,
                duration: 0,
                showClose: true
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
    submitApply() {
      this.disableSave = true
      EditStaffSocial({
        ...this.formdata,
        secret_key: this.secret_key
      }).then(res => {
        this.disableSave = false
        if (res.data.res_status_code == 0) {
          this.dialogFormVisible = false
          this.$message({
            type: 'success',
            message: '保存成功！'
          })
          this.getList()
        } else if (res.data.res_status_code == 50023) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 0,
            showClose: true
          })
          location.reload()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 0,
            showClose: true
          })
        }
      })
    },
    // 合计
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计：'
          return
        }
        if (column.property == 'accumulated_basic_deduct') {
          sums[index] = amountFormat(
            this.sum_data.sum_accumulated_basic_deduct
          )
        } else if (column.property == 'accumulated_special_deduct') {
          sums[index] = this.amountFormat(
            this.sum_data.sum_accumulated_special_deduct
          )
        } else if (column.property == 'accumulated_taxable') {
          sums[index] = this.amountFormat(
            this.sum_data.sum_accumulated_taxable
          )
        } else if (column.property == 'accumulated_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_accumulated_wages)
        } else if (column.property == 'actual_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_actual_wages)
        } else if (column.property == 'aleardy_tax_deduct') {
          sums[index] = this.amountFormat(this.sum_data.sum_aleardy_tax_deduct)
        } else if (column.property == 'basic_salary') {
          sums[index] = this.amountFormat(this.sum_data.sum_basic_salary)
        } else if (column.property == 'c_house') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_house)
        } else if (column.property == 'c_social_birth') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_birth)
        } else if (column.property == 'c_social_hurt') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_hurt)
        } else if (column.property == 'c_social_medical') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_medical)
        } else if (column.property == 'c_social_old') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_old)
        } else if (column.property == 'c_social_total') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_total)
        } else if (column.property == 'c_social_work') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_work)
        } else if (column.property == 'housing_fund_base') {
          sums[index] = this.amountFormat(this.sum_data.sum_housing_fund_base)
        } else if (column.property == 'merit_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_merit_wages)
        } else if (column.property == 'monthly_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_monthly_wages)
        } else if (column.property == 'p_house') {
          sums[index] = this.amountFormat(this.sum_data.sum_p_house)
        } else if (column.property == 'p_social_medical') {
          sums[index] = this.amountFormat(this.sum_data.sum_p_social_medical)
        } else if (column.property == 'p_social_old') {
          sums[index] = this.amountFormat(this.sum_data.sum_p_social_old)
        } else if (column.property == 'p_social_total') {
          sums[index] = this.amountFormat(this.sum_data.sum_p_social_total)
        } else if (column.property == 'p_social_work') {
          sums[index] = this.amountFormat(this.sum_data.sum_p_social_work)
        } else if (column.property == 'payable_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_payable_wages)
        } else if (column.property == 'post_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_post_wages)
        } else if (column.property == 'social_security_base') {
          sums[index] = this.amountFormat(
            this.sum_data.sum_social_security_base
          )
        } else if (column.property == 'special_deductions') {
          sums[index] = this.amountFormat(this.sum_data.sum_special_deductions)
        } else if (column.property == 'tax_deduct') {
          sums[index] = this.amountFormat(this.sum_data.sum_tax_deduct)
        } else if (column.property == 'taxable_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_taxable_wages)
        } else if (column.property == 'total_cost') {
          sums[index] = this.amountFormat(this.sum_data.sum_total_cost)
        } else if (column.property == 'total_tax_deduct') {
          sums[index] = this.amountFormat(this.sum_data.sum_total_tax_deduct)
        } else if (column.property == 'Total_house') {
          sums[index] = this.amountFormat(this.sum_data.sum_total_house)
        } else if (column.property == 'Total_social') {
          sums[index] = this.amountFormat(this.sum_data.sum_total_social)
        } else if (column.property == 'Total_house_social') {
          sums[index] = this.amountFormat(this.sum_data.sum_total_house_social)
        } else if (column.property == 'c_social_subsidiary_medical') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_subsidiary_medical)
        }
      })
      return sums
    }
  }
}
</script>

<style lang="scss" scoped>
/deep/.el-table__footer-wrapper {
  font-weight: bold;
}
/deep/.el-table__footer-wrapper .cell {
  font-size: 14px;
}
.claim_company .el-table__body-wrapper {
  z-index: 3;
}
</style>
