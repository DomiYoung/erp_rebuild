<template>
  <div>
    <!-- 红人签约机构 -->
    <div class="filter-container flex_between_center">
      <div>
        <el-input v-trim v-model="listQuery.company_name" placeholder="公司名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.company_short_name" placeholder="简称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.nick_name" placeholder="红人昵称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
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
      <el-table-column label="公司名称" sortable="custom" prop="company_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.company_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="公司简称" sortable="custom" prop="company_short_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.company_short_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="企业类型" width="70" sortable="custom" prop="enterprises_type" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.enterprises_type">{{ scope.row.enterprises_type == '0' ? '境内':'境外' }}</span>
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
      <el-table-column label="审核备注" width="160" show-overflow-tooltip sortable="custom" prop="audit_memo" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.audit_memo }}</span>
        </template>
      </el-table-column>
      <el-table-column label="联系人" width="100" sortable="custom" prop="relator" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.relator }}</span>
        </template>
      </el-table-column>
      <el-table-column label="联系人电话" width="110" sortable="custom" prop="contact_tel" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.contact_tel }}</span>
        </template>
      </el-table-column>
      <el-table-column label="微信" width="140" show-overflow-tooltip sortable="custom" prop="contact_wx" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.contact_wx }}</span>
        </template>
      </el-table-column>
      <el-table-column label="联系地址" show-overflow-tooltip sortable="custom" prop="address" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.address }}</span>
        </template>
      </el-table-column>
      <el-table-column label="签约红人" show-overflow-tooltip sortable="custom" prop="signed_hr" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.signed_hr }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" width="70" sortable="custom" prop="create_user_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEditBtn(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status==0" size="mini" icon="el-icon-s-check" @click.native="handleBusinessBth(activeTableRow)">
          <span>业务审核</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status==2" size="mini" icon="el-icon-s-check" @click.native="handleFinanceBtn(activeTableRow)">
          <span>财务审核</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDeleteBtn(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="celebrity_company_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog :title="titleName" :visible.sync="dialogFormVisible" :append-to-body="true" width="800px">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="140px">
        <el-form-item label="公司名称" prop="company_name">
          <el-input v-trim v-model="formdata.company_name" type="text" placeholder="请输入公司名称" clearable/>
        </el-form-item>
        <el-form-item label="公司简称" prop="company_short_name">
          <el-input v-trim v-model="formdata.company_short_name" type="text" placeholder="请输入简称" clearable/>
        </el-form-item>
        <el-form-item label="企业类型" prop="enterprises_type">
          <el-select v-trim v-model="formdata.enterprises_type" filterable style="width:100%" placeholder="请选择选择企业类型">
            <el-option v-for="item in enterprises_typeList" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="联系人" prop="relator">
          <el-input v-trim v-model="formdata.relator" type="text" placeholder="请输入联系人" clearable/>
        </el-form-item>
        <el-form-item label="联系电话" prop="contact_tel">
          <el-input v-trim v-model="formdata.contact_tel" type="text" placeholder="请输入联系电话" clearable/>
        </el-form-item>
        <el-form-item label="微信" prop="contact_wx">
          <el-input v-trim v-model="formdata.contact_wx" type="text" placeholder="请输入微信" clearable/>
        </el-form-item>
        <el-form-item label="联系地址" prop="address">
          <el-input v-trim v-model="formdata.address" type="text" placeholder="请输入联系地址" clearable/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply">确认</el-button>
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
import { GetBaseDataByCodetype } from '@/api/common'
import {
  GetCelebrityCompanyList, // 列表
  CelebrityCompanyDetail, // 编辑回显
  SaveCelebrityCompany, // 保存
  DeleteCelebrityCompany, // 删除
  AuditCelebrityCompany // 审核
} from '@/api/media'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
export default {
  name: 'RedOrganization',
  components: { Pagination, Contextmenu, Log },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableHeight: 0, // 初始高度
      activeTableRow: {},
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
      dialogFormVisible: false,
      formdata: {
        id: null,
        company_name: '', // 公司名称
        company_short_name: '', // 简称
        enterprises_type: '', // 企业类型
        relator: '', // 联系人
        contact_tel: '', // 联系电话
        contact_wx: '', // 微信
        address: '' // 地址
      },
      rules: {
        company_name: [{ required: true, message: '请输入公司名称', trigger: 'change' }],
        company_short_name: [{ required: true, message: '请输入公司简称', trigger: 'change' }],
        enterprises_type: [{ required: true, message: '请选择企业类型', trigger: 'change' }]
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
      titleNameCheck: '',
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
      ]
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
    parseTime,
    amountFormat,

    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.table.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 60
    },

    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getInfo() {
    },
    getList() {
      this.listLoading = true
      const params = Object.assign({}, this.listQuery)
      GetCelebrityCompanyList(params).then(res => {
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

    // 新增按钮
    handleAddBtn() {
      this.dialogFormVisible = true
      this.titleName = '新增'
      this.titleId = 0
      this.$nextTick(() => {
        this.$refs['send'].resetFields() // 打开之前清空一次
        this.formdata = {
          id: null,
          company_name: '', // 公司名称
          company_short_name: '', // 简称
          enterprises_type: '', // 企业类型
          relator: '', // 联系人
          contact_tel: '', // 联系电话
          contact_wx: '', // 微信
          address: '' // 地址
        }
      })
    },
    // 编辑按钮
    handleEditBtn(row) {
      this.dialogFormVisible = true
      this.titleName = '编辑'
      this.titleId = 1
      this.$nextTick(() => {
        this.$refs['send'].resetFields() // 打开之前清空一次
        CelebrityCompanyDetail({
          id: row.id
        }).then(res => {
          if (res.data.res_status_code == 0) {
            const data = res.data.res_content
            this.formdata = Object.assign({}, data)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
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
      AuditCelebrityCompany({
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
        DeleteCelebrityCompany({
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
          SaveCelebrityCompany(params).then(res => {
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
          })
        } else {
          return false
        }
      })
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
    }
  }
}
</script>
<style scoped>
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
</style>
