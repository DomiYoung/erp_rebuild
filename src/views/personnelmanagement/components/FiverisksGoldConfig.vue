<template>
  <div >
    <div>
      <div class="filter-container">
        <el-input v-trim v-model="listQuery.city" placeholder="地区" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-select v-trim v-model="listQuery.company" clearable filterable placeholder="公司" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in companyList" :key="item.member_name" :label="item.member_name" :value="item.member_name"/>
        </el-select>
        <el-date-picker v-trim v-model="listQuery.start_month" type="month" placeholder="开始年月" value-format="yyyy-MM" class="filter-item" style="width: 200px;"/>
        <el-date-picker v-trim v-model="listQuery.end_month" type="month" placeholder="截止年月" value-format="yyyy-MM" class="filter-item" style="width: 200px;"/>
        <el-select v-trim v-model="listQuery.use_flag" clearable filterable placeholder="标记" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in use_flagList" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <el-button v-waves v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'" class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddBtn">新增</el-button>
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="tableKey"
        :data="list"
        border
        fit
        stripe
        :height="height-50" 
highlight-current-row 
style="width: 100%;"
        header-cell-class-name="headerstyle"
        @header-contextmenu="openHeaderMenu"
        @row-contextmenu="openMenu"
        @row-click="openMenu"
        @header-dragend="handleDragent">
        <template v-for="(item,index) in field_conf.field_list">
          <el-table-column v-if="item.field_code =='city'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" fixed sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.city }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='company'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" fixed sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.company }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='start_month'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" fixed sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.start_month }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='end_month'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" fixed sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.end_month }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='c_house_ratio'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.c_house_ratio | capitalize }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='c_social_birth_ratio'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.c_social_birth_ratio | capitalize }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='c_social_hurt_ratio'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.c_social_hurt_ratio | capitalize }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='c_social_medical_ratio'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.c_social_medical_ratio | capitalize }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='c_social_subsidiary_medical_ratio'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.c_social_subsidiary_medical_ratio | capitalize }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='c_social_old_ratio'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.c_social_old_ratio | capitalize }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='c_social_work_ratio'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.c_social_work_ratio | capitalize }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='p_house_ratio'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.p_house_ratio | capitalize }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='p_social_medical_ratio'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.p_social_medical_ratio | capitalize }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='p_social_old_ratio'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.p_social_old_ratio | capitalize }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='p_social_work_ratio'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.p_social_work_ratio | capitalize }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='use_flag'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <el-tag v-if="scope.row.use_flag === 1" type="success">在用</el-tag>
              <el-tag v-if="scope.row.use_flag === 0" type="danger">停用</el-tag>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='create_user_id'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.create_user_name }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='create_time'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.create_time) }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='update_user_id'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.update_user_name }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='update_time'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.update_time) }}</span>
            </template>
          </el-table-column>
        </template>
      </el-table>
      <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item
            v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'"
            :disabled="activeTableRow.use_flag === 0"
            size="mini"
            icon="el-icon-edit"
            @click.native="handleEdit(activeTableRow)"
          >
            <span>编辑</span>
          </el-dropdown-item>
          <el-dropdown-item
            v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'"
            :disabled="activeTableRow.use_flag === 1"
            size="mini"
            icon="el-icon-circle-check"
            @click.native="handleCheck(activeTableRow)"
          >
            <span>启用</span>
          </el-dropdown-item>
          <el-dropdown-item
            size="mini"
            icon="el-icon-document"
          >
            <Log :id="activeTableRow.id" show-type="text" type="PaymentRatio_Fiverisks_Onegold" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <!--五险一金模态框-->
      <el-dialog :title="titleName" :close-on-click-modal="false" :visible.sync="dialogFormVisible" :append-to-body="true" width="900px">
        <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="220px">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="地区" prop="city">
                <el-input v-trim :disabled="titleId == 2" v-model="formdata.city" placeholder="请输入地区"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公司" prop="company">
                <el-select v-trim :disabled="titleId == 2" v-model="formdata.company_no" clearable placeholder="请输入公司" style="width:100%">
                  <el-option v-for="item in companyList" :key="item.member_id" :label="item.member_name" :value="item.member_id"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="开始年月" prop="start_month">
                <el-date-picker v-trim :disabled="titleId == 2" v-model="formdata.start_month" type="month" placeholder="请输入开始年月" value-format="yyyy-MM" style="width:100%;"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="截止年月" prop="end_month">
                <el-date-picker v-trim v-model="formdata.end_month" type="month" placeholder="请输入截止年月" value-format="yyyy-MM" style="width:100%;"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公司月缴纳公积金比率(%)" prop="c_house_ratio">
                <el-input v-trim v-model="formdata.c_house_ratio" placeholder="请输入公司月缴纳公积金比率(%)"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公司月缴纳生育保险比率(%)" prop="c_social_birth_ratio">
                <el-input v-trim v-model="formdata.c_social_birth_ratio" placeholder="请输入公司月缴纳生育保险比率(%)"/>
                <el-input v-trim v-model="formdata.c_social_birth_ratio" placeholder="请输入公司月缴纳生育保险比率(%)"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公司月缴纳工伤保险比率(%)" prop="c_social_hurt_ratio">
                <el-input v-trim v-model="formdata.c_social_hurt_ratio" placeholder="请输入公司月缴纳工伤保险比率(%)"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公司月缴纳医疗保险比率(%)" prop="c_social_medical_ratio">
                <el-input v-trim v-model="formdata.c_social_medical_ratio" placeholder="请输入公司月缴纳医疗保险比率(%)"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公司月缴纳补充医疗保险比率(%)" prop="c_social_subsidiary_medical_ratio">
                <el-input v-trim v-model="formdata.c_social_subsidiary_medical_ratio" placeholder="请输入公司月缴纳补充医疗保险比率(%)"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公司月缴纳养老保险比率(%)" prop="c_social_old_ratio">
                <el-input v-trim v-model="formdata.c_social_old_ratio" placeholder="请输入公司月缴纳养老保险比率(%)"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公司月缴纳失业保险比率(%)" prop="c_social_work_ratio">
                <el-input v-trim v-model="formdata.c_social_work_ratio" placeholder="请输入公司月缴纳失业保险比率(%)"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="个人月缴纳公积金比率(%)" prop="p_house_ratio">
                <el-input v-trim v-model="formdata.p_house_ratio" placeholder="请输入个人月缴纳公积金比率(%)"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="个人月缴纳医疗保险比率(%)" prop="p_social_medical_ratio">
                <el-input v-trim v-model="formdata.p_social_medical_ratio" placeholder="请输入个人月缴纳医疗保险比率(%)"/>
              </el-form-item>
            </el-col>

            <el-col :span="12">
              <el-form-item label="个人月缴纳养老保险比率(%)" prop="p_social_old_ratio">
                <el-input v-trim v-model="formdata.p_social_old_ratio" placeholder="请输入个人月缴纳养老保险比率(%)"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="个人月缴纳失业保险比率(%)" prop="p_social_work_ratio">
                <el-input v-trim v-model="formdata.p_social_work_ratio" placeholder="请输入个人月缴纳失业保险比率(%)"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitApply('send')">保存</el-button>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import {
  PaymentRatioAdd, // 新增保存
  PaymentRatioQueryList, // 查询列表
  PaymentRatioUpdateById, // 五险一金修改
  SetupEnabledById, // 五险一金删除
  GetCompanyList // 获取公司名称
} from '@/api/personnelmanagement'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Log from './Log'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import HeaderContextmenu from '@/components/HeaderContextmenu'
export default {
  name: 'FiverisksGoldConfig',
  components: { Pagination, Log, Contextmenu, HeaderContextmenu },
  directives: { waves },
  filters: {
    capitalize(value) {
      if (!value) return '0'
      return value + '%'
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    secretKey: {
      type: String
    }
  },
  data() {
    return {
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        use_flag: 1
      }, // 搜索条件
      use_flagList: [
        {
          label: '停用',
          value: 0
        },
        {
          label: '在用',
          value: 1
        }
      ],
      list: [],
      dialogFormVisible: false, // 模态框
      formdata: {
        city: '', // 地区城市
        company: '', // 公司
        company_no: '', // 公司id
        start_month: '', // 开始年月
        end_month: '', // 截止年月
        c_house_ratio: '', // 公司月缴纳公积金比率
        c_social_birth_ratio: '', // 公司月缴纳生育保险比率
        c_social_hurt_ratio: '', // 公司月缴纳工伤保险比率
        c_social_medical_ratio: '', // 公司月缴纳医疗保险比率
        c_social_old_ratio: '', // 公司月缴纳养老保险比率
        c_social_work_ratio: '', // 公司月缴纳失业保险比率
        p_house_ratio: '', // 个人月缴纳公积金比率
        p_social_medical_ratio: '', // 个人月缴纳医疗保险比率
        p_social_old_ratio: '', // 个人月缴纳养老保险比率
        p_social_work_ratio: '' // 个人月缴纳失业保险比率
      },
      rules: {},
      titleName: '', // 新增或编辑
      titleId: null, // 区分新增编辑
      dialogVerifyVisible: false,
      companyList: [], // 公司list
      field_conf: {}
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    checkPermissionByMeta,
    parseTime,
    amountFormat,
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    getInfo() {
      GetCompanyList().then(res => {
        if (res.data.res_status_code == 0) {
          this.companyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (listQuery.use_flag !== 0 && listQuery.use_flag !== 1) {
        listQuery.use_flag = 2
      }
      PaymentRatioQueryList({
        ...listQuery,
        secret_key: this.secretKey
      }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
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
    handleFilter() {
      this.getList()
    },
    // 新增
    handleAddBtn() {
      this.dialogFormVisible = true
      this.titleName = '新增'
      this.titleId = 1
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
      })
    },
    // 编辑
    handleEdit(row) {
      this.dialogFormVisible = true
      this.titleName = '编辑'
      this.titleId = 2
      this.$nextTick(() => {
        this.formdata = Object.assign({}, row)
      })
    },
    // 启用
    handleCheck() {
      this.$confirm('确认启用该配置吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        SetupEnabledById({
          id: this.activeTableRow.id,
          secret_key: this.secretKey
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '启用成功！'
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
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消启用'
        })
      })
    },
    // 保存
    submitApply() {
      this.$refs['send'].validate((valid) => {
        if (valid) {
          this.companyList.forEach(item => {
            if (item.member_id === this.formdata.company_no) {
              this.formdata.company = item.member_name
            }
          })
          if (this.titleId == 1) {
            PaymentRatioAdd({
              ...this.formdata,
              secret_key: this.secretKey
            }).then(res => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.getList()
                this.dialogFormVisible = false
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
          } else {
            PaymentRatioUpdateById({
              ...this.formdata,
              secret_key: this.secretKey
            }).then(res => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.getList()
                this.dialogFormVisible = false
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
          }
        } else {
          return false
        }
      })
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
