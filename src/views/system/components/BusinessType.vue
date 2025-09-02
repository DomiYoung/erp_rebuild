<!--
 * @Author: etong
 * @Date: 2021-04-28 13:16:57
 * @LastEditTime: 2021-05-12 16:24:51
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\system\components\BusinessType.vue
 * Think first, Program later
-->
<template>
  <div class="app-container padding-10-container">
    <el-row class="filter-container">
      <el-col :span="20">
        <el-input v-trim v-model="listQuery.modular_name" placeholder="业务类型名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.modular_key" placeholder="业务类型code" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.remark" placeholder="备注" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.todo_list_type" placeholder="待办类型" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-button v-waves class="filter-item hasIcon-btn primary-btn" type="primary" icon="el-icon-search" round @click="handleFilter">搜索</el-button>
      </el-col>
      <el-col :span="4">
        <el-row justify="end" type="flex">
          <el-button v-waves class="filter-item hasIcon-btn primary-btn" type="primary" round icon="el-icon-plus" @click="handleAdd">创建</el-button>
        </el-row>
      </el-col>
    </el-row>
    <CommonTable ref="commonTable" :list="list" :total="total" :field-conf="fieldConf" :list-loading="listLoading" :selection="true" row-key="id" height="300" @refresh="getList" @rightMenuOperation="rightMenuOperation" @handleSelectionChangeAll="handleSelectionChangeAll" @getSelectionData="getSelectionData" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="titleName" :visible.sync="dialogFormVisible" :close-on-click-modal="false" :append-to-body="true" width="500px">
      <el-form ref="sendsure" :rules="rules" :model="formdata" label-position="right" label-width="120px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="业务类型名称" prop="modular_name">
              <el-input v-trim v-model="formdata.modular_name" placeholder="请输入业务类型名称" clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="业务类型code" prop="modular_key">
              <el-input v-trim v-model="formdata.modular_key" placeholder="请输入业务类型code" clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="待办类型" prop="todo_list_type">
              <el-input v-trim v-model="formdata.todo_list_type" placeholder="请输入待办类型" clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark ">
              <el-input v-trim :rows="3" v-model="formdata.remark" type="textarea" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="submitSure">保存</el-button>
      </div>
    </el-dialog>
    <div slot="footer" class="dialog-footer" style="margin-top: 20px;text-align: right;">
      <el-button @click="closeModal">取消</el-button>
      <el-button type="primary" @click="submitBusinessType">保存</el-button>
    </div>
  </div>
</template>

<script>
import Apis from '@/api/jjFlowModule/businessTypeList'
import { GetShopByUser, GetBaseData, GetUserPower } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'

export default {
  name: 'BusinessType',
  components: {
    CommonTable,
    Contextmenu
  },
  directives: {
    waves
  },
  props: {
    objData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      activeTableRow: {},
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        template_name: '',
        modular_name: '',
        create_user_name: ''
      }, // 搜索条件
      fieldConf: {},
      list: [],
      dialogFormVisible: false,
      titleName: '新增',
      rules: {
        modular_name: [
          { required: true, message: '请输入业务类型名称', trigger: 'blur' }
        ],
        modular_key: [
          { required: true, message: '请选择业务类型code', trigger: 'blur' }
        ],
        todo_list_type: [
          { required: true, message: '请输入待办类型', trigger: 'blur' }
        ]
      },
      formdata: {
        modular_name: '',
        modular_key: '',
        remark: ''
      },
      submitLoading: false,
      ids: [],
      multipleSelection: []
    }
  },
  computed: {},
  watch: {
    objData: {
      handler: function (newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          const { modular_id } = newVal
          this.$nextTick(() => {
            console.log(121, newVal.modular_id)
            if (newVal.modular_id) {
              const ids = [modular_id].map((item) => item.id)
              this.ids = ids
            } else {
            }
          })
        }
      },
      deep: true,
      immediate: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  destroyed() {},
  methods: {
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
      console.log('tableQuery', tableQuery)
      this.listLoading = true
      const listQuery = Object.assign(
        {},
        this.listQuery,
        tableQuery['tableListQuery']
      )
      Apis.GetMappingPageList(listQuery).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const { data_list, total_count, field_conf } =
            response.data.res_content
          this.list = [...data_list]
          this.total = total_count
          this.fieldConf = field_conf
          const table = this.$refs.commonTable['$refs']['table']

          if (table) {
            const chooseData = this.list.reduce((pre, cur) => {
              if (this.ids.includes(cur.id)) {
                pre.push(cur)
              }
              return pre
            }, [])
            this.$nextTick(() => {
              chooseData.forEach((row) => {
                table.toggleRowSelection(row, true)
              })
              table.bodyWrapper.scrollTop = 0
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
    /**
     * @description: 新增
     * @param {*}
     * @return {*}
     */
    handleAdd() {
      this.dialogFormVisible = true
      this.formdata = {}
      this.titleName = '新增'
      this.$nextTick(() => {
        this.$refs.sendsure.clearValidate()
      })
    },
    /**
     * @description: 编辑
     * @param {*}
     * @return {*}
     */
    handleEdit(row) {
      const _row = { ...row }
      this.dialogFormVisible = true
      this.formdata = {}
      this.formdata = _row
      this.titleName = '编辑'
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 保存模板
     * @param {*}
     * @return {*}
     */
    submitSure() {
      this.$refs['sendsure'].validate((valid) => {
        if (valid) {
          this.submitLoading = true
          const formData = { ...this.formdata }

          Apis.SaveMapping(formData).then((response) => {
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
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleSelectionChangeAll(val) {
      this.multipleSelection = []
      this.multipleSelection = val
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    getSelectionData(val) {
      this.multipleSelection = []
      this.multipleSelection = val
    },
    /**
     * @description: 列表选中
     * @param {*}
     * @return {*}
     */
    submitBusinessType() {
      // console.log(77)
      if (this.multipleSelection.length > 1) {
        this.$message({
          type: 'error',
          message: '业务类型最多可选择一个'
        })
        return
      }
      this.$emit('getSelectionData', this.multipleSelection[0])
      this.closeModal()
    },
    /**
     * @description: 取消
     * @param {*}
     * @return {*}
     */
    closeModal() {
      this.$emit('handleCloseThat')
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
</style>
