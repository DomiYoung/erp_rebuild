<template>
  <div class="app-container padding-10-container" style="padding: 0;">
    <el-row class="filter-container">
      <el-col :span="12">
        <el-input v-trim v-model="listQuery.dictcode_name" placeholder="变量名称" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.dictcode_key" placeholder="变量key" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-button v-waves class="filter-item hasIcon-btn primary-btn" type="primary" round icon="el-icon-search" @click="handleFilter">搜索</el-button>
      </el-col>
      <el-col :span="12">
        <el-row justify="end" type="flex" >
          <el-button v-waves class="filter-item hasIcon-btn primary-btn" type="primary" round icon="el-icon-plus" @click="handleAdd">创建</el-button>
        </el-row>
      </el-col>
    </el-row>
    <!-- 表格得查询条件 -->
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      height="72vh"
      @rightMenuOperation="rightMenuOperation"
      @refresh="getList">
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
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDel(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog
      :visible.sync="dialogFormVisible"
      :title="titleName"
      :close-on-click-modal="false"
      :append-to-body="true"
      :closed="closeModal"
      width="600px">
      <el-form v-loading="detailLoading" ref="sendsure" :rules="rules" :model="formdata" label-position="right" label-width="140px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="变量名称" prop="dictcode_name">
              <el-input
                v-trim
                v-model="formdata.dictcode_name"
                placeholder="请输入变量名称"
                clearable/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="变量key" prop="dictcode_key">
              <el-input
                v-trim
                v-model="formdata.dictcode_key"
                placeholder="请输入变量key"
                clearable/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="推送飞书" prop="is_push_feishu">
              <el-checkbox
                v-model="formdata.is_push_feishu"
                true-label="true"
                false-label="false"
                @change="changePushFeishu"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="formdata.is_push_feishu">
          <el-col :span="24">
            <el-form-item label="排序号" prop="sort_number">
              <el-input
                :value="formdata.sort_number"
                placeholder="请输入排序号"
                clearable
                @input="handleInput"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark ">
              <el-input v-trim :rows="3" v-model="formdata.remark" type="textarea"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="closeModal">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="submitSure">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import Apis from '@/api/jjFlowModule/bpmVariableList'
import { GetShopByUser, GetBaseData, GetUserPower, GetBaseDataInt } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import permission from '@/directive/permission/index.js' // 权限判断指令
import AdvancedSearch from '@/components/AdvancedSearch'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import CommonTable from '@/components/CommonTable'
import BusinessType from './components/BusinessType'
import Recombination from '@/components/Recombination'
import Contextmenu from '@/components/Contextmenu'
import { parseTime, amountFormat, addClac, deepClone } from '@/utils/index'

export default {
  name: 'BpmVariableList',
  components: { AdvancedSearch, CommonTable, Recombination, BusinessType, Contextmenu },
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
        dictcode_key: '',
        dictcode_name: '',
        template_id: ''
      }, // 搜索条件
      fieldConf: {},
      list: [],
      dialogFormVisible: false,
      businessTypeList: [], // 业务类型
      titleName: '新增',
      rules: {
        dictcode_name: [
          { required: true, message: '请输入变量名称', trigger: 'blur' }
        ],
        dictcode_key: [
          { required: true, message: '请输入变量key', trigger: 'blur' }
        ],
        is_push_feishu: [
          { required: true, message: '请选择', trigger: 'change' }
        ],
        sort_number: [
          { required: true, message: '请输入排序号', trigger: 'blur' }
        ]
      },
      formdata: {
        'id': 0,
        'dictcode_name': '',
        'dictcode_key': '',
        'remark': '',
        'is_push_feishu': false,
        'sort_number': null, //
        'template_id': ''
      },
      submitLoading: false,
      objData: {},
      recombinationShow: false, //
      detailLoading: false //
    }
  },
  computed: {},
  created() {
    // 获取业务类型列表
    this.getList()
  },
  mounted() {},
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
    changePushFeishu(val) {
      this.formdata.is_push_feishu = val === 'true'
      this.formdata.sort_number = this.formdata.is_push_feishu ? this.formdata.sort_number : null
      this.$nextTick(() => {
        this.$refs.sendsure && this.$refs.sendsure.clearValidate()
      })
    },
    handleInput(value) {
      // 正则表达式匹配0, 正整数和负整数
      const regex = /^-?[0-9]\d*$/
      if (regex.test(value) || value === '' || value === '-') {
        this.formdata.sort_number = value
      }
    },
    rightMenuOperation(rowData) {
      const { row, column, event } = rowData
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    /**
     * @description: 获取列表
     * @param {*} tableQuery
     * @return {*}
     */
    getList(tableQuery = {}) {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery, tableQuery)
      listQuery['template_id'] = this.$route && this.$route.query && this.$route.query.id
      Apis.GetDictCodePageList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const {
            data_list,
            total_count,
            field_conf
          } = response.data.res_content
          this.list = [...data_list]
          this.total = total_count
          this.fieldConf = field_conf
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
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 删除
     * @param {*}
     * @return {*}
     */
    handleDel(row) {
      this.$confirm(`确定删除?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Apis.DeleteDictCodeById(row.id).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                this.handleFilter()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    },
    /**
     * @description: 新增
     * @param {*}
     * @return {*}
     */
    handleAdd() {
      this.dialogFormVisible = true
      this.detailLoading = false
      this.titleName = '新增'
      this.formdata = this.$options.data().formdata
      this.$set(this.formdata, 'template_id', this.$route && this.$route.query && this.$route.query.id)

      this.$nextTick(() => {
        this.$refs.sendsure && this.$refs.sendsure.clearValidate()
      })
    },
    /**
     * @description: 编辑
     * @param {*}
     * @return {*}
     */
    handleEdit(row) {
      this.dialogFormVisible = true
      Apis.GetDictCodeDetail({ id: row.id }).then(response => {
        this.detailLoading = false
        if (response.data.res_status_code == 0) {
          const { res_content } = response.data
          this.formdata = Object.assign({}, res_content)
          this.$nextTick(() => {
            this.$refs.sendsure && this.$refs.sendsure.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      this.titleName = '编辑'
    },
    /**
     * @description: 打开业务类型
     * @param {*}
     * @return {*}
     */
    openBusinessType() {
      this.objData = {}
      // this.objData = row;
      this.$refs.Recombination.handleOpenDialog()
      this.recombinationShow = true
    },
    /**
     * @description: 保存模板
     * @param {*}
     * @return {*}
     */
    submitSure() {
      this.$refs['sendsure'].validate(valid => {
        if (valid) {
          this.submitLoading = true
          const formData = { ...this.formdata }
          if (!('template_id' in formData)) {
            formData['template_id'] = this.$route && this.$route.query.id
          }
          if (!('id' in formData)) {
            formData['id'] = 0
          }
          Apis.SaveDictCode(formData).then(response => {
            this.submitLoading = false
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false
              this.formdata = {}
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    },
    handleBeforeClose() {

    },
    handleCloseThat() {

    },
    /**
     * @description: 关闭弹框
     * @param {*}
     * @return {*}
     */
    closeModal() {
      this.dialogFormVisible = false
      this.detailLoading = false
      this.formdata = {}
      this.$nextTick(() => {
        this.$refs.sendsure && this.$refs.sendsure.clearValidate()
      })
    }
  }
}
</script>
