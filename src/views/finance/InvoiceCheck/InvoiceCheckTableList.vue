<template>
  <div>
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-date-picker v-trim v-model="listQuery.financialPeriod" type="month" placeholder="开票月份" value-format="yyyy-MM" class="filter-item" style="width: 200px;"/>
            <el-select
              v-model="listQuery.status"
              filterable
              multiple
              clearable
              placeholder="处理状态"
              style="width: 250px;"
              class="filter-item"
            >
              <el-option v-for="item in invoiceCheckList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>

            <el-input v-trim v-model="listQuery.invoiceNO" placeholder="发票号" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
            <el-select
              v-model="listQuery.nc_customer_no"
              filterable
              clearable
              placeholder="购买方"
              class="filter-item"
            >
              <el-option v-for="item in customerCodeList" :key="item.value" :label="item.describe" :value="item.value"/>
            </el-select>
            <el-select
              v-model="listQuery.shop_no"
              filterable
              clearable
              placeholder="店铺"
              class="filter-item"
            >
              <el-option v-for="item in shopList" :key="item.value" :label="item.describe" :value="item.value"/>
            </el-select>
          </div>
          <div slot="searchButton">
            <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
            <el-button :loading="exportFlag" type="primary" round class="filter-item" @click="handleExport('head')" >导出</el-button>
            <el-button v-waves :loading="checkLoading" class="filter-item" type="primary" round @click="handleCheck()">核对</el-button>
          </div>
          <div slot="searchList" class="filter-container">
          </div>
        </AdvancedSearch>
      </div>

      <CommonTable
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        :height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'"
        @refresh="getList"
        @rowClick="rowClick"
        @rightMenuOperation="rightMenuOperation"

      />
    </div>

    <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
      <div slot="body" class="table-wrapper">
        <CommonTable
          ref="commonTable"
          :list="DetailList"
          :list-query="detailListQuery"
          :offset-y="clientHeight-80"
          :height="bottomPopoverHeight-80"
          :total="DetailTotal"
          :list-loading="detailsListLoading"
          :selection="false"
          :field-conf="detail_field_conf"
          @refresh="getDetailList"
        />
      </div>
    </BottomPopover>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-download" @click.native="handleExport('detail')">
          <span>导出明细</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="编辑" width="500px">
      <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="120px">
        <el-form-item label="发票号" prop="original_invoice_no">
          <el-input v-trim v-model="formdata.original_invoice_no" placeholder="请输入发票号" disabled clearable filterable style="width: 300px;" />
        </el-form-item>
        <el-form-item label="处理状态" prop="status">
          <el-select
            v-trim
            v-model="formdata.status"
            filterable
            clearable
            placeholder="处理状态"
            style="width: 300px;"
            class="filter-item"
          >
            <el-option v-for="item in invoiceCheckList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="备注记录" prop="remarks">
          <el-input v-trim v-model="formdata.remarks" placeholder="请输入备注记录" type="textarea" clearable filterable style="width: 300px;" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="handleSubmit()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import { deepClone, parseTime, exportBlob } from '@/utils/index'
import BottomPopover from '@/components/BottomPopover'
import { GetBaseDataByCodetypeInt } from '@/api/common'
import Apis from '@/api/commonPage/commonList.js'
import {
  ChangeInvoiceStatus,
  InvoiceCheckProcess,
  GetCustomerCodeList,
  GetShopList
} from '@/api/InvoiceCheck'

import waves from '@/directive/waves' // Waves directive
export default {
  name: 'InvoiceCheckTableList',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    // Log,
    BottomPopover
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        financialPeriod: parseTime(new Date(new Date().getTime()), '{y}-{m}') },
      visible: false,
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailListQuery: {
        page_size: 50,
        page_no: 1
      },
      DetailList: [],
      DetailTotal: 0,
      detailsListLoading: false,
      detail_field_conf: {},
      activeTableRow: {},
      dialogVisible: false,
      formdata: {
        logistics_type: '',
        logistics_name: ''
      },
      loading: false,
      checkLoading: false,
      invoiceCheckList: [],
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      exportFlag: false,
      customerCodeList: [],
      shopList: [],
      rules: {
        status: [{
          required: true,
          message: '请选择处理状态',
          trigger: 'change'
        }],
        remark: [{
          required: true,
          message: '请填写备注记录',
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
    this.getList()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {
    // this.getList()
  },
  methods: {
    // 方法
    deepClone,
    parseTime,
    exportBlob,
    /**
     * @description: 查询发票核对结果，重置分页
     * @param {*} row
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 查询发票核对结果
     * @param {*} row
     * @return {*}
     */

    getList() {
      this.listLoading = true
      const params = {
        docModel: 'NcInvoiceCheck',
        queryName: 'NcInvoiceCheck',
        page_size: this.listQuery.page_size,
        page_no: this.listQuery.page_no,
        Query: {
          financialPeriod: this.listQuery.financialPeriod,
          status: this.listQuery.status ? this.listQuery.status.toString() : '',
          invoiceNO: this.listQuery.invoiceNO,
          nc_customer_no: this.listQuery.nc_customer_no,
          shop_no: this.listQuery.shop_no

        }
      }
      const paramsObj = {
        module: 'nc',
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

    /**
     * @description: 点击发票核对
     * @param {*} row
     * @return {*}
     */
    handleCheck() {
      if (!this.listQuery.financialPeriod) {
        return this.$message.error('请选择开票月份')
      }
      const params = {
        financialPeriod: this.listQuery.financialPeriod,
        invoiceNO: this.listQuery.invoiceNO
      }
      this.checkLoading = true
      InvoiceCheckProcess(params).then(res => {
        this.checkLoading = false
        console.log('这里成功不用做任何处理')
      })
    },

    /**
     * @description: 查询下拉数据源
     * @param {*} invoice_check_status
     * @return {*}
     */

    async getInfo() {
      this.GetCustomerCodeList()
      this.GetShopList()
      await this.handleGetBaseDataByCodetype('invoice_check_status', 'invoiceCheckList')
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetypeInt({ codetype }).then(res => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 购买方下拉框
     * @param {*}
     * @return {*}
     */
    GetCustomerCodeList() {
      GetCustomerCodeList().then(res => {
        if (res.data.res_status_code === '0') {
          this.customerCodeList = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 店铺下拉框
     * @param {*}
     * @return {*}
     */
    GetShopList() {
      GetShopList().then(res => {
        if (res.data.res_status_code === '0') {
          this.shopList = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 点击当前行操作
     * @param {*} childProps
     * @return {*}
     */
    rowClick(childProps) {
      console.log(childProps)
      const { row, column, event } = childProps
      this.activeTableRow = row
      this.visible = true
      this.getDetailList()
    },

    /**
     * @description: 查看发票明细
     * @param {*} row master_id
     * @return {*}
     */

    getDetailList() {
      this.detailsListLoading = true
      const params = {
        docModel: 'NcInvoiceCheck',
        queryName: 'NcInvoiceCheckDetails',
        page_size: this.detailListQuery.page_size,
        page_no: this.detailListQuery.page_no,
        Query: {
          master_id: this.activeTableRow.id
        }
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.detailsListLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.DetailList = list
          this.detail_field_conf = res.data.res_content.field_conf
          this.DetailTotal = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 查看详情
     * @param {*} row
     * @return {*}
     */

    handleOpenDetail(row) {
      // this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: 'invoiceCheckDetail',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          id: row.id,
          parent_t: this.$route.query.t,
          backUrl: 'invoiceCheckTableList'
        }
      })
    },

    /**
     * @description: 点击编辑
     * @param {*} row
     * @return {*}
     */
    handleEdit(row) {
      this.formdata = deepClone(row)
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
      })
    },

    /**
     * @description: 点击确定
     * @param {*} row
     * @return {*}
     */

    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          this.loading = true
          ChangeInvoiceStatus(this.formdata).then(res => {
            this.loading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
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

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 鼠标右键事件
     * @param {type}
     * @return {type}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport(type) {
      this.exportFlag = true
      this.exportParams = {}
      if (type === 'head') {
        this.exportParams = {
          docModel: 'NcInvoiceCheck',
          queryName: 'NcInvoiceCheck',
          Query: {
            financialPeriod: this.listQuery.financialPeriod,
            status: this.listQuery.status ? this.listQuery.status.toString() : '',
            invoiceNO: this.listQuery.invoiceNO
          }
        }
      } else if (type === 'detail') {
        this.exportParams = {
          docModel: 'NcInvoiceCheck',
          queryName: 'NcInvoiceCheckDetails',
          Query: {
            master_id: this.activeTableRow.id
          }
        }
      }

      const paramsObj = {
        module: 'nc',
        params: { ...this.exportParams }
      }

      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportFlag = false
        this.exportBlob(res)
      })
    }

  }
}
</script>
<style scoped lang="scss"></style>
