<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-11-11 14:48:09
 * @LastEditors: WangQi
 * @LastEditTime: 2023-10-19 11:44:00
-->
<template>
  <div class="app-container">
    <div class="filter-container flex_between_start">
      <div>
        <el-select v-trim v-model="listQuery.first_category" clearable filterable placeholder="一级分类" collapse-tags style="width:180px;" class="filter-item">
          <el-option v-for="item in GetBusinessProperty_first_list" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
        </el-select>
        <el-select v-trim v-model="listQuery.second_category" clearable filterable placeholder="二级分类" collapse-tags style="width:180px;" class="filter-item">
          <el-option v-for="item in GetBusinessProperty_second_list" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
        </el-select>
        <el-select v-trim v-model="listQuery.third_category" clearable filterable placeholder="三级分类" collapse-tags style="width:180px;" class="filter-item">
          <el-option v-for="item in GetBusinessProperty_third_list" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
        </el-select>
        <el-button
          type="primary"
          icon="el-icon-search"
          class="filter-item primary-btn hasIcon-btn"
          @click="getList(0)"/>
      </div>
      <div>
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          icon="el-icon-plus"
          @click="handleEdit('create',1)">
          新建一级分类
        </el-button>
        <el-button
          v-waves
          v-if="checkPermissionByMeta('exportPower',this.$route.meta.page_functions)=='9'"
          :loading="exportLoading"
          class="filter-item hasIcon-btn"
          round
          type="default"
          icon="el-icon-download"
          @click="handleExport">导出</el-button>
      </div>
    </div>

    <el-table
      v-loading="listLoading"
      ref="table"
      :key="999"
      :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
      :data="list"
      height="72vh"
      row-key="id"
      border
      fit
      highlight-current-row
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
    >
      <el-table-column label="淘宝平台货品ID分类" prop="property_value" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.property_value }}</span>
        </template>
      </el-table-column>
    </el-table>

    <Contextmenu ref="menu" :offset-y="30">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.property_level<=1" size="mini" icon="el-icon-plus" @click.native="handleEdit('create')">
          <span>{{ property_name }}</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit('edit')">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete()">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="titleName" :visible.sync="dialogFormVisible" :append-to-body="true" width="30%">
      <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="80px" >
        <el-form-item label="业务分类" prop="property_value">
          <el-input v-trim v-model="formdata.property_value" placeholder="业务分类"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import waves from '@/directive/waves'
import { GetProductCategoryListByCondition, SaveBusinessProperty, DelBusinessProperty } from '@/api/cstore/productBusinessProperty'
import Contextmenu from '@/components/Contextmenu'
import checkPermissionByMeta from '@/utils/permissionByMeta'
import {
  EexcuteDataSource
} from '@/api/system'
export default {
  name: 'ProductBusinessProperty',
  components: {
    Contextmenu
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      module: 'erp',
      total: 0,
      list: [],
      listLoading: false,
      exportLoading: false,
      activeTableRow: {},
      formdata: {},
      titleName: '',
      dialogFormVisible: false,
      listQuery: {

      },
      GetBusinessProperty_third_list: [],
      GetBusinessProperty_second_list: [],
      GetBusinessProperty_first_list: [],
      rules: {
        property_value: [
          { required: true, message: '请填写业务分类', trigger: 'blur' }
        ]
      }
    }
  },
  computed: {
    property_name() {
      let category_name = '二'
      const { property_level } = this.activeTableRow
      if (property_level === 0) {
        category_name = '二'
      } else {
        category_name = '三'
      }
      return `新增${category_name}级分类`
    }
  },
  created() {
    this.getInfo()
    this.getList(0)
  },
  methods: {
    checkPermissionByMeta,
    getInfo() {
      ['GetBusinessProperty_third', 'GetBusinessProperty_first', 'GetBusinessProperty_second'].map(code => {
        this.getSourceList(code)
      })
    },

    getSourceList(data_source_code) {
      EexcuteDataSource({ data_source_code }).then(response => {
        if (+response.data.res_status_code === 0) {
          this[data_source_code + '_list'] = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },

    getList(type) {
      type === 1 ? this.exportLoading = true : this.listLoading = true
      GetProductCategoryListByCondition({
        ...this.listQuery,
        export: type
      }).then(response => {
        if (response.data.res_status_code === '0') {
          type === 1 ? window.open(response.data.res_content) : this.list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).finally(() => {
        this.listLoading = false
        this.exportLoading = false
      })
    },

    handleExport() {
      this.getList(1)
    },

    handleEdit(type, child_level) {
      this.dialogFormVisible = true
      const { property_value, id, parent_id } = this.activeTableRow
      let data = {}
      if (type === 'create') {
        data = {
          property_value: '',
          id: 0,
          parent_id: child_level === 1 ? 0 : id,
          parent_level: child_level === 1 ? 0 : undefined
        }
      } else {
        data = {
          property_value,
          id,
          parent_id
        }
      }
      this.$nextTick(() => {
        this.$set(this, 'formdata', data)
        this.$refs.ruleForm.clearValidate()
      })
    },

    handleDelete() {
      this.$confirm('是否删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DelBusinessProperty({
            id: this.activeTableRow.id
          }).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '删除成功'
              })
              this.getInfo()
              this.getList(0)
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },

    submitApply() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          SaveBusinessProperty({
            ...this.formdata
          }).then(res => {
            if (res.data.res_status_code === '0') {
              this.dialogFormVisible = false
              this.getInfo()
              this.getList(0)
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    },

    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
