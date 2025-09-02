<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-09-22 10:54:49
 * @LastEditors: etong
 * @LastEditTime: 2020-10-28 11:29:00
-->
<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <el-input
        v-trim
        v-model="listQuery.group_name"
        placeholder="请输入客户分组"
        clearable
        filterable
        class="filter-item"
        style="width: 200px;"
        @keyup.enter.native="handleFilter" />
      <el-input
        v-trim
        v-model="listQuery.create_user_name"
        placeholder="请输入创建人"
        clearable
        filterable
        class="filter-item"
        style="width: 200px;"
        @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">添加</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :data="list"
      :row-style="{ height: '40px' }"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @header-dragend="handleDragent">
      <el-table-column label="序号" align="left" type="index" width="40"/>
      <!-- 分组名称 -->
      <el-table-column label="分组名称" prop="group_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.group_name }}</span>
        </template>
      </el-table-column>
      <!-- 客商数量 -->
      <el-table-column label="客商数量" prop="num" align="left">
        <template slot-scope="scope">
          <a
            v-if="scope.row.num > 0"
            rel="noopener noreferrer"
            style="cursor: pointer;"
            @click="handleGotoPage(scope.row)">{{ scope.row.num }}</a>
        </template>
      </el-table-column>
      <!-- 创建人 -->
      <el-table-column label="创建人" prop="create_user_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <!-- 创建时间 -->
      <el-table-column label="创建时间" prop="create_time" align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.create_time) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <!-- <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->
    <!-- 新增编辑 -->
    <el-dialog
      :title="title"
      :visible.sync="dialogVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      width="500px">
      <el-form
        ref="ruleForm"
        :model="ruleForm"
        :rules="rules"
        class="ruleForm"
        label-position="right"
        label-width="120px">
        <el-form-item label="分组名称" prop="group_name">
          <el-input
            v-trim
            v-model="ruleForm.group_name"
            :rows="3"
            type="text"
            style="width:90%"
            placeholder="请输入分组名称"/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button icon="el-icon-circle-close" @click="dialogVisible = false">取消</el-button>
        <el-button
          :disabled="saveLoading"
          :loading="saveLoading"
          icon="el-icon-edit"
          type="primary"
          @click="handleSave">保存</el-button>
      </span>
    </el-dialog>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-video-play" @click.native="handleDel(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="tfx_customer_group_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>

<script>
import {
  GetTfxCustomerGroupList, // 客商分组列表
  UpdateTfxCustomerGroupById, // 新增编辑客商分组
  DeleteTfxCustomerGroupById // 删除
} from '@/api/taoDistribution/CustomBusinessGroup'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'CustomBusinessGroup',
  components: {
    Pagination,
    Contextmenu,
    AdvancedSearch,
    HeaderContextmenu,
    Log
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      total: 0,
      activeTableRow: {},
      list: [], // 列表数据
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      summaryHeight: 0,
      dialogVisible: false, // 新增弹框
      saveLoading: false, // 保存
      title: '', //
      ruleForm: {
        id: 0,
        group_name: '' // 分组名称
      },
      rules: {
        group_name: [
          { required: true, message: '请输入分组名称', trigger: 'blur' }
        ]

      }
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getList()
  },

  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() { },
  methods: {
    checkPermissionByMeta,
    parseTime,
    amountFormat,

    /**
         * @description: 清空查询条件
         * @param {type}
         * @return {type}
         */
    clearQuery() {
      this.listQuery.time1 = []
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
         * @description: 查询列表
         * @param {type}
         * @return {type}
         */
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      GetTfxCustomerGroupList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          const pageList = res.data.res_content
          this.list = pageList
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
    /**
         * @description: 新增
         * @param {type}
         * @return {type}
         */
    handleAdd(row) {
      this.title = '新建客户分组'
      this.dialogVisible = true
      this.ruleForm = {}
    },
    /**
         * @description: 修改
         * @param {type}
         * @return {type}
         */
    handleEdit(row) {
      this.title = '编辑客户分组'
      this.dialogVisible = true
      this.ruleForm = { ...row }
      const _obj = this.ruleForm
      Object.keys(_obj).forEach((key) => {
        this.$set(_obj, key, row[key])
      })
    },
    /**
         * @description: 删除
         * @param {type}
         * @return {type}
         */
    handleDel(row) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteTfxCustomerGroupById({ id: row.id }).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '删除成功'
            })
            this.handleFilter()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }).catch((err) => {
        this.$message({
          type: 'info',
          message: '已取消提交'
        })
      })
    },
    /**
         * @description: 打开右键
         * @param {type}
         * @return {type}
         */
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    /**
         * @description: 新建修改保存
         * @param {type}
         * @return {type}
         */
    handleSave(type) {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.$confirm('确认提交?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            this.saveLoading = true
            UpdateTfxCustomerGroupById(this.ruleForm).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.dialogVisible = false
                this.handleFilter()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
              this.saveLoading = false
            })
          }).catch((err) => {
            this.$message({
              type: 'info',
              message: '已取消提交'
            })
          })
        }
      })
    },

    /**
         * @description: 点击客商数量跳转
         * @param {type}
         * @return {type}
         */
    handleGotoPage(row) {
      this.$router.push({
        path: 'taoDistributionCustomerManagement',
        query: {
          group_id: row.id
        }
      })
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
a {
    color: rgb(66, 185, 131);
    text-decoration: underline;
}

/* 用来设置当前页面element全局table 选中某行时的背景色*/
/deep/.el-table__body tr.current-row>td {
    background-color: #f0f9eb !important;
}
</style>
