<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: your name
 * @LastEditTime: 2021-05-11 09:54:39
-->
<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.dept_id" class="filter-item" clearable style="width: 150px;" placeholder="部门" @keyup.enter.native="handleFilter">
        <el-option v-for="item in deptList" :key="item.dept_id" :label="item.dept_name" :value="item.dept_id"/>
      </el-select>
      <el-select v-trim v-model="listQuery.use_id" class="filter-item" clearable style="width: 150px;" placeholder="用途" @keyup.enter.native="handleFilter">
        <el-option v-for="item in useSearchData" :key="item.use_id" :label="item.use" :value="item.use_id"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleCreate">新建</el-button>
      <el-button v-waves class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
    </div>
    <CommonTable :list="list" :total="total" :field-conf="fieldConf" :list-loading="listLoading" height="72vh" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="use" slot-scope="slotProps">
        <div v-if="slotProps.row.use">
          <el-popover :width="slotProps.row.use.length>4?'270':'135'" placement="left" trigger="hover">
            <el-row :gutter="8">
              <el-col v-for="(item,index) in slotProps.row.use" :key="index" :span="slotProps.row.use.length>4?12:24">{{ item }}</el-col>
            </el-row>
            <span v-show="slotProps.row.use&&slotProps.row.use.length>1" slot="reference" :class="[{'colord9': slotProps.row.use>0}, 'primarycolor', 'cp']">({{ slotProps.row.use.length }}){{ slotProps.row.use[0] }}</span>
          </el-popover>
          <span v-show="slotProps.row.use&&slotProps.row.use.length==1" class="primarycolor cp">{{ slotProps.row.use[0] }}</span>
        </div>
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
      <template slot="expense_rate_threshold" slot-scope="slotProps">
        <span>{{ slotProps.row.expense_rate_threshold + '%' }}</span>
      </template>
    </CommonTable>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="goods_sample_dept_use_config_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="titleName" :visible.sync="dialogFormVisible" :close-on-click-modal="false" :append-to-body="true" width="800px">
      <el-form ref="sendsure" :rules="rules" :model="formdata" label-position="right" label-width="100px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="部门" prop="dept_id">
              <el-cascader v-trim v-model="dept_ids" :props="defaultProps" :options="options" placeholder="请选择" clearable style="width: 650px;" @change="changeDept" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="费用率阈值" prop="expense_rate_threshold">
              <el-input v-trim v-model="formdata.expense_rate_threshold" placeholder="请输入费用率阈值" >
                <template slot="append">%</template>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="审核人" prop="auditor">
              <el-select
                v-trim v-model="formdata.auditor"
                :disabled="!formdata.dept_id"
                :remote-method="remoteMethodN"
                class="filter-item"
                filterable
                remote
                clearable
                multiple
                collapse-tags
                style="width: 100%;"
                placeholder="请选择审核人">
                <el-option v-for="item in auditList" :key="item.audit_id" :label="item.audit_name" :value="item.audit_id"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-form-item label="用途" prop="use_ids">
            <el-transfer
              v-trim v-model="formdata.use_ids"
              :titles="['用途', '已配置用途']"
              :data="useData"/>
          </el-form-item>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="submitSure()">保存</el-button>
      </div>
    </el-dialog>
  </div>

</template>

<script>
import Apis from '@/api/ypOrder/baseConfig'
import {
  GetBaseData
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, addClac, deepClone } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'BmUseConfig',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Recombination,
    Log
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      total: 0,
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      baseInfo: {},
      titleName: '新增',
      dialogFormVisible: false,
      defaultProps: {
        value: 'dept_id',
        label: 'dept_name',
        children: 'children_list',
        checkStrictly: true
      },
      options: [],
      rules: {
        dept_id: [
          {
            required: true,
            message: '请选择部门',
            trigger: 'blur'
          }
        ],
        expense_rate_threshold: [
          {
            required: true,
            message: '请填写费用率阈值',
            trigger: 'blur'
          }
        ],
        auditor: [
          {
            required: true,
            message: '请选择审核人',
            trigger: ['blur', 'change']
          }
        ],
        use_ids: [
          {
            required: true,
            message: '请选择用途',
            trigger: ['blur', 'change']
          }
        ]
      },
      formdata: {
        dept_id: '',
        expense_rate_threshold: '',
        auditor: ''
      },
      dept_ids: [],
      submitLoading: false,
      useSearchData: [], // 查询条件 用途
      useData: [], // 用途
      deptList: [], // 部门列表
      auditList: [], // 审核人列表
      saveDeptList: [] // 保存的部门列表
    }
  },
  computed: {
    // _deptList() {
    //   return this.formdata.id ? this.deptList : this.saveDeptList
    // }
  },
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    this.getList()
    this.getListDep() // 获取首页部门的下拉菜单
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  destroyed() {},
  methods: {
    addClac,
    checkPermissionByMeta,
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.update_time = ''
      this.handleFilter()
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      Apis.GetGoodsSampleDeptUseConfigList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const { data_list, total_count, field_conf } = response.data.res_content
          this.list = [...data_list].map(item => {
            item['use'] = item['use'].split(',')
            item['auditor_name'] = item['auditor_name'] && item['auditor_name'].split(',') || []
            return item
          })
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
    // 获取部门
    getListDep(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      listQuery['page_size'] = 9999999
      Apis.GetGoodsSampleDeptUseConfigList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const { data_list, total_count, field_conf } = response.data.res_content
          this.deptList = response.data.res_content.data_list
          //   this.list = [...data_list].map(item => {
          //     item['use'] = item['use'].split(',')
          //     item['auditor_name'] = item['auditor_name'] && item['auditor_name'].split(',') || []
          //     return item
          //   })
          //   this.total = total_count
          //   this.fieldConf = field_conf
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
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes:
            'GoodsSampleFinancialEntryAccount'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await Apis.GetDeptList({
        is_query: 0
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.options = []
          this.options = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      await this.getSearchList()
    //   await this.getSaveDeptList()
    },

    // 部门下拉的级联菜单
    // lazyLoad(node, resolve) {
    //   setTimeout(() => {
    //     this.getProvence(node, resolve)
    //   }, 1000)
    // },

    // getProvence(node, resolve) {
    //   const params = {
    //     is_query: 1,
    //     dept_id: node.value
    //   }
    //   Apis.GetDeptList(params).then((json) => {
    //     console.log(json.data.res_content)
    //     if (Array.isArray(json.data.res_content)) {
    //       const nodes = json.data.res_content.map(item => ({
    //         value: item.dept_id, //
    //         // value: item.dwdm,
    //         label: item.dept_name
    //         // leaf: node.level >= 5 // 5层级
    //       }))
    //       resolve(nodes)
    //     } else {
    //       this.$message.error(json.data.res_content || json.data.error)
    //     }
    //   }).catch(error => this.$message.error(error))
    // },

    /**
     * @description: 获取全部用途列表
     * @param {*}
     * @return {*}
     */
    getSearchList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      listQuery['page_size'] = 9999999
      Apis.GetGoodsSampleUseConfigList({
        //   GetGoodsSampleDeptUseConfigList
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const { data_list, total_count, field_conf } = response.data.res_content
          const _data = [...data_list].map(item => {
            return {
              key: item.use_id,
              label: item.use,
              disabled: false
            }
          })

          this.useSearchData = [...data_list]
          this.useData = [..._data]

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
    /**
     * @description: 获取部门
     * @param {*}
     * @return {*}
     */

    // getSaveDeptList() {
    //   Apis.GetDeptList({
    //     is_query: 1
    //   }).then(response => {
    //     this.listLoading = false
    //     if (response.data.res_status_code == 0) {
    //       this.options = []
    //       this.options = response.data.res_content
    //     } else {
    //       this.$message({
    //         type: 'error',
    //         message: response.data.res_message
    //       })
    //     }
    //   })
    // },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    /**
     * @description: 下单
     * @param {*}
     * @return {*}
     */
    handleCreate() {
      this.dialogFormVisible = true
      this.formdata = {}
      this.dept_ids = []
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
      this.formdata = {}
      // _row['use_ids'] = _row['use_ids'].split(',').map(item => {
      //     return +item;
      // });
      if (_row['use_ids'].indexOf(',') > 0) {
        _row['use_ids'] = _row['use_ids'].split(',').map(item => {
          return +item
        })
      } else {
        _row['use_ids'] = [+_row['use_ids']]
      }

      if (_row['auditor'].indexOf(',') > 0) {
        _row['auditor'] = _row['auditor'].split(',').map(item => {
          return item
        })
      } else {
        _row['auditor'] = [_row['auditor']]
      }

      this.formdata = _row
      this.titleName = '编辑'
      // 回显部门的字段
      this.dept_ids = _row.parent_dept_ids ? _row.parent_dept_ids.split(',') : ''
      this.dept_ids = this.dept_ids.map(item => {
        return +item
      })
      this.formdata.dept_id = this.dept_ids

      this.dialogFormVisible = true
      this.getAuditor()
      this.$nextTick(() => {
        this.$refs.sendsure.clearValidate()
      })
    },
    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {
      Apis.ExportGoodsSampleDeptUseConfigList(this.listQuery).then(
        response => {
          if (response.data.res_status_code == 0) {
            setTimeout(window.open(response.data.res_content), 500)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    /**
     * @description: 更换部门获取审核人
     * @param {*}
     * @return {*}
     */
    changeDept() {
      this.formdata.dept_id = this.dept_ids
      console.log(this.formdata.dept_id)
      if (!this.formdata.dept_id) {
        return
      }
      this.auditList = []
      this.$set(this.formdata, 'auditor', '')
      this.getAuditor()
    },
    /**
    * @description: 网络红人
    * @param {*} query
    * @return {*}
    */
    remoteMethodN(query) {
      if (query !== '') {
        this.getAuditor(query)
      } else {
        this.auditList = []
      }
    },
    /**
     * @description: 获取审核人
     * @param {*}
     * @return {*}
     */
    getAuditor(audit_name) {
      const paramArr = deepClone(this.formdata.dept_id)
      Apis.GetAuditList({
        // 获取部门的最后一项
        dept_id: paramArr.shift(),
        audit_name
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.auditList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 创建用途
     * @param {*}
     * @return {*}
     */
    submitSure() {
      this.$refs['sendsure'].validate(valid => {
        if (valid) {
          this.submitLoading = true
          const formdata = { ...this.formdata }
          formdata['use_ids'] = formdata['use_ids'] && formdata['use_ids'].join(',')
          formdata['auditor'] = formdata['auditor'] && formdata['auditor'].join(',')
          //   formdata['dept_id'] = formdata['dept_id'] && formdata['dept_id'].join(',')
          const paramArr1 = deepClone(this.formdata.dept_id)
          formdata.dept_id = paramArr1.pop()
          formdata.parent_dept_ids = this.formdata.dept_id ? this.formdata.dept_id.toString() : ''
          Apis.SaveGoodsSampleDeptUseConfig(formdata).then(response => {
            this.submitLoading = false
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.handleFilter()
              this.getInfo()
            //   this.getSaveDeptList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>

</style>
