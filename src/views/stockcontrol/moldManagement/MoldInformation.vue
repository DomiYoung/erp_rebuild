<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.mould_code" placeholder="模具编码" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.mould_name" placeholder="模具名称" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
          <el-select
            v-trim
            v-model="listQuery.provider_no"
            :remote-method="remoteMethodCust"
            :loading="loadingCust"
            style="width: 250px"
            class="filter-item"
            clearable
            filterable
            remote
            reserve-keyword
            placeholder="供应商"
          >
            <el-option
              v-for="item in logistics_company_custList"
              :key="item.provider_no"
              :label="item.provider_name"
              :value="item.provider_no"
            />
          </el-select>
          <el-select
            v-model="listQuery.company_nc_org_no"
            filterable
            clearable
            placeholder="请选择所属公司"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in companyList" :key="item.org_code" :label="item.org_short_name" :value="item.org_code"/>
          </el-select>

          <el-input v-trim v-model="listQuery.create_user_name" placeholder="创建人" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
          <el-button v-waves class="filter-item" icon="el-icon-plus" type="primary" @click="handleAdd()">新增</el-button>
          <el-button v-waves :loading="exportFlag" icon="el-icon-download" class="filter-item" type="primary" @click="handleExport()">导出</el-button>
        </div>
        <div slot="searchList" class="filter-container">

        </div>
      </AdvancedSearch>
      <CommonTable
        ref="table"
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        :height="tableHeight + 'px'"
        style="padding-top: 10px"
        @rightMenuOperation="rightMenuOperation"
        @refresh="getList"
      >
        <template slot="status" slot-scope="scope">
          <el-switch v-model="scope.row.status" :active-value="1" :inactive-value="0" active-text="正常" inactive-text="禁用" @change="changeSwitch(scope.row)"/>
        </template>

      </CommonTable>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-edit" loading @click.native="handleEdit(activeTableRow)">
            <span>修改</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenLog(activeTableRow)">
            <Log
              :is-custom="isCustom"
              :is-low-code-tablelist="isCustom"
              :is-low-code-type="true"
              :custom-data="logData"
              show-type="text"
              title="操作日志" />
          </el-dropdown-item>
        </div>
      </Contextmenu>

      <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" :title="title" width="500px">
        <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="120px">
          <el-form-item label="模具名称" prop="mould_name">
            <el-input v-trim v-model="formdata.mould_name" placeholder="请填写模具名称" clearable filterable style="width: 250px" />
          </el-form-item>

          <el-form-item label="供应商" prop="provider_no">
            <el-select
              v-trim
              v-model="formdata.provider_no"
              :remote-method="remoteMethodCust"
              :loading="loadingCust"
              style="width: 250px"
              class="filter-item"
              clearable
              filterable
              remote
              reserve-keyword
              placeholder="供应商"
            >
              <el-option
                v-for="item in logistics_company_custList"
                :key="item.provider_no"
                :label="item.provider_name"
                :value="item.provider_no"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="所属公司" prop="company_nc_org_no">
            <el-select
              v-model="formdata.company_nc_org_no"
              filterable
              clearable
              placeholder="请选择所属公司"
              style="width: 250px"
              class="filter-item"
            >
              <el-option v-for="item in companyList" :key="item.org_code" :label="item.org_name" :value="item.org_code"/>
            </el-select>
          </el-form-item>

        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button :loading="loading" type="primary" @click="handleSubmit()">确定</el-button>
        </div>
      </el-dialog>

    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import {
  GetProviderListByCondition
} from '@/api/stockcontrol'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import { exportBlob } from '@/utils/index'
import {
  getCreatePaymentOrgList
} from '@/utils/purchaseSettlement'
import {
  SaveMouldConfig
} from '@/api/moldInformation'
import waves from '@/directive/waves' // Waves directive
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'MoldInformation',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    Log
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1

      },
      companyList: [],
      logistics_company_custList: [],
      loadingCust: false,
      activeTableRow: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      dialogVisible: false,
      formdata: {
        id: null,
        status: 1
      },
      title: '新增',
      loading: false,
      logData: {},
      isCustom: true,
      exportFlag: false,
      rules: {
        mould_name: [{
          required: true,
          message: '请填写模具名称',
          trigger: 'blur'
        }],
        provider_no: [{
          required: true,
          message: '请选择供应商',
          trigger: 'blur'
        }],

        company_nc_org_no: [{
          required: true,
          message: '请选择所属公司',
          trigger: 'change'
        }]

      }
    }
  },
  computed: {

  },
  watch: {
    // 监测变化
  },
  created() {
  },

  mounted() {
    // 页面进入时加载内容时干些事情
    this.getInfo()
    this.handleFilter()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {
  },
  methods: {
    // 方法
    exportBlob,
    /**
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    getList() {
      this.listLoading = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'MouldConfig',
        queryName: 'GetMouldConfigPageList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} query
     * @return {*}
     */

    getInfo() {
      // 获取所属公司
      getCreatePaymentOrgList({ code_type: 'paid_account_pay' }).then(data => {
        this.companyList = data
      })
    },

    /**
     * @description:  开关
     * @param {*} val
     * @return {*}
     */
    changeSwitch(params) {
      // type 用于后端对数据进行校验，防止提交重复数据
      params.type = true
      SaveMouldConfig(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message.success('修改成功')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.getList()
      })
    },

    /**
     * @description: 获取供应商下拉
     * @return {*}
     */
    remoteMethodCust(query) {
      if (query !== '') {
        this.loadingCust = true
        const params = {
          provider_name: query,
          status: -1
        }
        GetProviderListByCondition(params).then(res => {
          if (res.data.res_status_code === '0') {
            this.loadingCust = false
            const arr = res.data.res_content.data_list
            this.logistics_company_custList = [...arr]
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.logistics_company_custList = []
      }
    },

    /**
     * @description: 新增
     * @return {*}
     */
    handleAdd() {
      this.dialogVisible = true
      this.title = '新增'
      this.$nextTick(() => {
        this.formdata = {
          id: null,
          status: 1
        }
        this.$refs['formdata'].resetFields()
      })
    },

    /**
     * @description: 右键打开菜单
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 修改
     * @param {*} row
     * @return {*}
     */
    handleEdit(row) {
      this.dialogVisible = true
      this.title = '编辑'
      this.disabled = true
      this.formdata = { ...this.activeTableRow }
      // 远程搜索下拉回显
      this.remoteMethodCust(this.formdata.provider_name)
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
      })
    },

    // 保存
    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          const params = Object.assign({}, this.formdata)
          this.loading = true
          SaveMouldConfig(params).then(res => {
            this.loading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '新增成功'
              })
              this.dialogVisible = false
              this.getList()
            } else if (+res.data.res_status_code === 99099) {
              console.log('回调失败')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).catch(err => {
            console.log(err)
          })
        }
      })
    },

    /**
     * @description: 操作日志
     * @param {*}
     * @return {*}
     */

    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.id,
          table: 'mould_config_tbl',
          serviceCode: 'doc'
        }
      }
    },

    /**
     * @description: 导出
     * @return {*}
     */
    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport() {
      this.exportFlag = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'MouldConfig',
        queryName: 'GetMouldConfigPageList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportFlag = false
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
    }

  }
}
</script>
<style scoped lang="scss"></style>
