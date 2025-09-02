<template>
  <!-- 虚拟仓管理 -->
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable placeholder="仓库" style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in warehourseList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.big_warehouse_no" clearable filterable placeholder="供货大仓" style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in supplyCommodityList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <div style="width: 220px;" class="filter-item">
            <ChooseMain :nc-id.sync="listQuery.nc_org_id" :nc-name.sync="listQuery.org_name" :nc-code.sync="listQuery.nc_org_no" :is-check-link="false"/>
          </div>
          <!-- <el-select v-trim v-model="listQuery.nc_org_no" clearable filterable placeholder="公司主体" style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in companySubList" :key="item.org_code" :label="item.org_name" :value="item.org_code"/>
          </el-select> -->
          <el-select v-trim v-model="listQuery.is_disabled" clearable filterable placeholder="状态" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button :loading="listLoading" icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
            <el-button icon="el-icon-plus" class="filter-item hasIcon-btn primary-btn" type="primary" @click="handleOpereate(0)"/>
            <el-button :loading="disabledLoading" :disabled="multipleSelection.length < 1" class="filter-item" type="" @click="handleEnableOrDisable">禁用/启用</el-button>
          </div>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="CommonTable"
      :list="list"
      :list-query="listQuery"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :selection="true"
      :select-init="selectInit"
      height="70vh"
      @rightMenuOperation="rightMenuOperation"
      @refresh="getList"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll"/>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpereate(1,activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" :close-on-click-modal="false" :title="titleName" width="40%">
      <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="80px">
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="仓库编码" prop="warehouse_no">
              <el-input
                v-trim v-model="formdata.warehouse_no"
                :disabled="+type===1"
                clearable
                placeholder="仓库编码"
                class="w100"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="仓库名称" prop="warehouse_name">
              <el-input
                v-trim v-model="formdata.warehouse_name"
                clearable
                placeholder="仓库名称"
                class="w100"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="客户主体" prop="nc_org_no">
              <!-- <el-select
                v-trim v-model="formdata.nc_org_no"
                :disabled="+type===1"
                filterable
                clearable
                placeholder="公司主体"
                class="w100">
                <el-option v-for="item in companySubList" :label="item.org_name" :key="item.org_code" :value="item.org_code"/>
              </el-select> -->
              <ChooseMain :nc-id.sync="formdata.nc_org_id" :nc-name.sync="formdata.org_name" :nc-code.sync="formdata.nc_org_no" :is-can-edit="!type" :is-check-link="false"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="供货大仓" prop="big_warehouse_no">
              <el-select
                v-trim v-model="formdata.big_warehouse_no"
                filterable
                clearable
                placeholder="供货大仓"
                class="w100">
                <el-option v-for="item in supplyCommodityList" :label="item.name" :key="item.value" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="handleSubmit()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import ChooseMain from '@/components/ChooseMain' // 客户主体
import Api from '@/api/shareInventory/virtualWarehouseManagement'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { deepClone } from '@/utils/index'

export default {
  name: 'VirtualWarehouseManagement',
  directives: {
    waves
  },
  components: {
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    ChooseMain
  },
  props: {
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        request_type: 1
      }, // 搜索条件
      tableKey: 0,
      total: 0,
      list: [],
      fieldConf: {},
      activeTableRow: {},
      dialogFormVisible: false,
      formdata: {
        warehouse_no: '',
        warehouse_name: '',
        nc_org_no: '',
        big_warehouse_no: ''
      },
      rules: {
        warehouse_no: [{
          required: true,
          message: '请输入仓库编码',
          trigger: 'change'
        }],
        warehouse_name: [{
          required: true,
          message: '请输入仓库名称',
          trigger: 'change'
        }],
        nc_org_no: [{
          required: true,
          message: '请选择公司主体',
          trigger: 'change'
        }],
        big_warehouse_no: [{
          required: true,
          message: '请选择供货大仓',
          trigger: 'change'
        }]
      },
      listLoading: false,
      loading: false,
      multipleSelection: [],
      titleName: '',
      type: null,
      warehourseList: [],
      companySubList: [],
      supplyCommodityList: [],
      statusList: [],
      disabledLoading: false
    }
  },
  watch: {
    'listQuery.nc_org_id': {
      handler(val) {
        if (!val) {
          this.$set(this.listQuery, 'org_name', '')
          this.$set(this.listQuery, 'nc_org_no', '')
        }
      }
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    deepClone,
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    async getInfo() {
      await this.handleGetBaseDataByCodetype('warehouse_tbl.is_disabled', 'statusList')
      // 仓库
      Api.GetWarehouseInfo({ type: 0 }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.warehourseList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 供货大仓
      Api.GetWarehouseInfo({ type: 1 }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.supplyCommodityList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // Api.GetErpaOrganizationList().then(res => {
      //   if (+res.data.res_status_code === 0) {
      //     this.companySubList = res.data.res_content
      //   } else {
      //     this.$message({
      //       type: 'error',
      //       message: res.data.res_message
      //     })
      //   }
      // })
    },
    async handleGetBaseDataByCodetype(codetype, arr) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (+res.data.res_status_code === 0) {
          this[arr] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign(this.listQuery, {})
      Api.GetWarehouseFullList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.$nextTick(() => {
            this.list = response.data.res_content.data_list
            this.fieldConf = response.data.res_content.field_conf
            this.total = response.data.res_content.total_count
            if (this.$refs.CommonTable.doLayout) {
              this.$refs.CommonTable.doLayout()
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      if (!this.$refs.menu || !this.$refs.menu.openMenu) {
        return
      }
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 新增/编辑
    handleOpereate(type) {
      this.type = type
      this.dialogFormVisible = true
      this.titleName = type ? '编辑' : '新增'
      this.$nextTick(() => {
        this.formdata = {
          warehouse_no: '',
          warehouse_name: '',
          nc_org_no: '',
          big_warehouse_no: ''
        }
        this.$refs.formdata.resetFields()
        if (type) this.formdata = deepClone(this.activeTableRow)
      })
    },
    // 禁用/启用
    handleEnableOrDisable() {
      this.disabledLoading = true
      const warehouse_nos = this.multipleSelection.map(item => item.warehouse_no)
      const is_disabled = +this.multipleSelection[0].is_disabled ? '0' : '1'
      Api.ChangedWarhouseStatus({ warehouse_no: warehouse_nos, is_disabled: is_disabled }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.disabledLoading = false
      })
    },
    handleSubmit() {
      this.$refs['formdata'].validate(valid => {
        if (valid) {
          this.loading = true
          Api.SaveWarehouseInfo({ ...this.formdata, SavedStatus: this.type }).then(res => {
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
            this.loading = false
          })
        } else {
          return false
        }
      })
    },
    selectInit(row, index) {
      return this.multipleSelection.length < 1 || (this.multipleSelection.length > 0 && row.is_disabled === this.multipleSelection[0].is_disabled)
    },
    getSelectionData(data) {
      data && this.callbackData(data)
    },
    handleSelectionChangeAll(data) {
      if (data && data.length > 0 && data.find(item => item.is_disabled != data[0].is_disabled)) {
        this.$message.warning('请选择相同状态')
        this.$refs.CommonTable.tableclearSelection()
      } else {
        data && this.callbackData(data)
      }
    },
    callbackData(data) {
      let cpData = [] // 子组件返回数据
      cpData = deepClone(data)
      this.multipleSelection = cpData
    }
  }
}
</script>
<style lang='scss' scoped>

</style>
