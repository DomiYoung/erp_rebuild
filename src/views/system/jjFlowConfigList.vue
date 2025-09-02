<template>
  <div class="app-container padding-10-container">
    <div v-if="!isShowSelection" class="filter-container">
      <el-input v-trim v-model="listQuery.template_name" placeholder="审批单名称" clearable class="filter-item wth_200" @keyup.enter.native="handleFilter" />

      <el-input v-trim v-model="listQuery.biz_order_id" placeholder="业务单号" clearable class="filter-item wth_200" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.create_user_name" placeholder="创建人" clearable class="filter-item wth_200" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.current_user_name" placeholder="当前审批人" clearable class="filter-item wth_200" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item hasIcon-btn primary-btn" type="primary" round icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-row v-if="isShowSelection&&multipleSelection.length>0" type="flex" align="middle">
      <el-col :span="24" class="listChoose-floatHeader-container">
        <div class="left-choose-container">
          <i class="el-icon-close cp" @click="closeFloatHeader"></i>
        </div>
        <span class="choose-text-container">已选择 {{ multipleSelection.length }} 项</span>
        <div class="opr-button-container">
          <el-button v-waves class="filter-item hasIcon-btn" round @click="handleOpenDialog">批量转交</el-button>
        </div>
      </el-col>
    </el-row>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :selection="true"
      height="72vh"
      @rightMenuOperation="rightMenuOperation"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll"
      @refresh="getList"
    >
      <template slot="trade_no" slot-scope="slotProps">
        <a target="_blank" rel="noopener noreferrer" @click="handleLink(slotProps.row)">{{ slotProps.row.trade_no }}</a>
      </template>
      <template slot="auditor_name" slot-scope="slotProps">
        <div v-if="slotProps.row.auditor_name">
          <el-popover :width="slotProps.row.auditor_name.length>4?'270':'135'" placement="left" trigger="hover">
            <el-row :gutter="8">
              <el-col v-for="(item,index) in slotProps.row.auditor_name" :key="index" :span="slotProps.row.auditor_name.length>4?12:24">{{ item }}</el-col>
            </el-row>
            <span v-show="slotProps.row.auditor_name&&slotProps.row.auditor_name.length>1" slot="reference" :class="[{'colord9': slotProps.row.auditor_name>0}, 'primarycolor', 'cp']">({{ slotProps.row.auditor_name.length }}){{ slotProps.row.auditor_name[0] }}</span>
          </el-popover>
          <span v-show="slotProps.row.auditor_name&&slotProps.row.auditor_name.length==1" class="primarycolor cp">{{ slotProps.row.auditor_name[0] }}</span>
        </div>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleLook( activeTableRow )">
          <span>查看流程</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogFormVisible" :close-on-click-modal="false" :append-to-body="true" title="查看流程" width="600px">
      <StandardApproveTemplate v-if="dialogFormVisible" :id="activeTableRow.biz_order_id" :modular_key="activeTableRow.modular_key" :is-show-sp-btn="false" />
    </el-dialog>
    <el-dialog :visible.sync="dialogUserVisible" :close-on-click-modal="false" :append-to-body="true" title="批量转交" width="400px">
      <el-form ref="userForm" :model="formdata" :rules="rules" label-width="70px">
        <el-form-item label="转交给" prop="user_id">
          <el-select v-trim v-model="formdata.user_id" :remote-method="(query)=>remoteGetUser(query)" remote class="w100" clearable filterable placeholder="转交人">
            <el-option v-for="item in userList " :key="item.id" :label="item.user_name" :value="+item.id"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUserVisible = false">取消</el-button>
        <el-button type="primary" @click="handleClickTransferFlows()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import Apis from '@/api/jjFlowModule/jjFlowConfigList'
import waves from '@/directive/waves' // Waves directive
import permission from '@/directive/permission/index.js' // 权限判断指令
import AdvancedSearch from '@/components/AdvancedSearch'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
import Contextmenu from '@/components/Contextmenu'
import StandardApproveTemplate from '@/components/StandardApproveTemplate'
import { GetUserList } from '@/api/common'

import { parseTime } from '@/utils/index'

export default {
  name: 'JjFlowConfigList',
  components: { AdvancedSearch, CommonTable, Recombination, Contextmenu, StandardApproveTemplate },
  directives: { waves, permission },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        biz_order_id: '',
        create_user_name: '',
        template_name: '',
        modular_key: this.$route.query.key || ''
      }, // 搜索条件
      fieldConf: {},
      list: [],
      dialogFormVisible: false,
      dialogUserVisible: false,
      multipleSelection: [],
      userList: [],
      rules: {
        user_id: [
          { required: true, message: '请选择转交人', trigger: 'change' }
        ]
      },
      formdata: {}
    }
  },
  computed: {
    // 是否显示选中项顶部显示栏
    isShowSelection: function() {
      if (this.multipleSelection.length <= 0) {
        return false
      }
      return true
    }
  },
  created() {
    // 获取业务类型列表
    this.getList()
  },
  mounted() {

  },
  methods: {
    checkPermissionByMeta,
    parseTime,
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.handleFilter()
    },
    rightMenuOperation(rowData) {
      const { row, column, event } = rowData
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 获取列表
    getList(tableQuery = {}) {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery, tableQuery['tableListQuery'])
      Apis.GetInstancePageList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const {
            data_list,
            total_count,
            field_conf
          } = response.data.res_content
          this.list = Object.freeze([...data_list])
          this.total = Object.freeze(total_count)
          this.fieldConf = Object.freeze(field_conf)
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleLook(row) {
      const _row = { ...row }
      this.dialogFormVisible = true
      this.activeTableRow = Object.freeze(_row)
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleOpenDialog() {
      this.$set(this.formdata, 'user_id', '')
      this.dialogUserVisible = true
      this.$nextTick(() => {
        this.$refs.userForm.clearValidate()
      })
    },
    handleClickTransferFlows() {
      this.$refs.userForm.validate((valid) => {
        if (valid) {
          const instanceEmpIds = this.multipleSelection.map(item => item.instance_emp_id)
          Apis.TransferFlows({
            instanceEmpIds,
            handoverUserId: this.formdata.user_id
          }).then(response => {
            if (response.data.res_status_code === '0') {
              this.dialogUserVisible = false
              this.$message.success('操作成功')
              this.handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
            this.listLoading = false
          })
        }
      })
    },
    remoteGetUser(query) {
      GetUserList({ user_name: query }).then(response => {
        if (response.data.res_status_code === '0') {
          this.userList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 多选
    getSelectionData(data) {
      this.multipleSelection = data
    },
    // 全选
    handleSelectionChangeAll(data) {
      this.multipleSelection = data
    },
    /**
     * @description: 关闭头部浮窗事件
     * @param {*}
     * @return {*}
     */
    closeFloatHeader() {
      this.$refs.commonTable.$emit('tableclearSelection', '')
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.el-table .active-row {
  background-color: aquamarine;
}
/deep/.el-table .active-row td {
  background-color: #acd0ce !important;
}
</style>
