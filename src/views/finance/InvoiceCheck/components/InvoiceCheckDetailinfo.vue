<template>
  <div class="flexboxContainer">
    <el-form ref="ruleForm" :model="formdata" class="rule-form pd0_10" label-width="110px" label-position="right">
      <el-row>
        <el-col :span="12">
          <el-form-item label="开票月份" prop="invoice_month">
            <el-date-picker
              v-model="formdata.invoice_month"
              style="width: 200px;"
              disabled
              type="month"
              placeholder="选择月"/>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="批次号" prop="batch_id">
            <el-input v-trim v-model="formdata.batch_id" disabled placeholder="请输入批次号" style="width:200px"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="税盘发票号" prop="original_invoice_no">
            <el-input v-trim v-model="formdata.original_invoice_no" disabled placeholder="请输入税盘发票号" style="width:200px"/>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="nc推送发票号" prop="nc_invoice_no">
            <el-input v-trim v-model="formdata.nc_invoice_no" disabled placeholder="请输入nc推送发票号" style="width:200px"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="处理状态">
            <el-select
              v-model="formdata.status"
              clearable
              disabled
              filterable
              placeholder="处理状态"
              style="width：200px"
              class="filter-item"
            >
              <el-option v-for="item in invoiceCheckList" :key="item.value" :label="item.name" :value="item.value"/>

            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="备注记录" prop="remarks">
            <el-input v-trim v-model="formdata.remarks" disabled placeholder="请输入备注记录" type="textarea" clearable filterable style="width: 200px;" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row >
        <el-col :span="22" style="margin-bottom:30px">
          <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
            <div slot="searchHeader">
              <el-select
                v-model="listQuery.status"
                filterable
                clearable
                placeholder="处理状态"
                class="filter-item"
              >
                <el-option v-for="item in invoiceCheckList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>

              <el-input
                v-trim
                v-model="listQuery.trade_no"
                placeholder="JY单号"
                clearable
                filterable
                class="filter-item"
                style="width: 250px;"
                @keyup.enter.native="handleFilter" />

            </div>
            <div slot="searchButton">
              <el-button class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
            </div>
            <div slot="searchList" class="filter-container">
            </div>
          </AdvancedSearch>
        </el-col>
        <el-col :span="22" >
          <!-- style="margin: 30px 0px" -->
          <CommonTable
            :list="list"
            :list-query="listQuery"
            :field-conf="field_conf"
            :total="total"
            :list-loading="listLoading"
            height="450px"

            @refresh="getDetailList"
            @rightMenuOperation="rightMenuOperation"

          />
          <Contextmenu ref="menu" :offset-y="220">
            <div slot="menuList">
              <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
                <span>编辑</span>
              </el-dropdown-item>
            </div>
          </Contextmenu>
          <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="编辑" width="500px">
            <el-form ref="dialogFormdata" :model="dialogFormdata" :rules="rules" label-position="right" label-width="120px">
              <el-form-item label="发票号" prop="trade_no">
                <el-input v-trim v-model="dialogFormdata.trade_no" placeholder="请输入发票号" disabled clearable filterable style="width: 300px;" />
              </el-form-item>
              <el-form-item label="处理状态" prop="status">
                <el-select
                  v-model="dialogFormdata.status"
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
                <el-input v-trim v-model="dialogFormdata.remarks" placeholder="请输入备注记录" type="textarea" clearable filterable style="width: 300px;" />
              </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
              <el-button @click="dialogVisible = false">取消</el-button>
              <el-button :loading="loading" type="primary" @click="handleSubmit()">确定</el-button>
            </div>
          </el-dialog>
        </el-col>
      </el-row>

    </el-form>
  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import { GetBaseDataByCodetypeInt } from '@/api/common'
import {
  TradeInvoiceCheckProcess,
  ChangeTradeInvoiceStatus
} from '@/api/InvoiceCheck'
import Apis from '@/api/commonPage/commonList.js'
import FormApis from '@/api/commonPage/commonForm.js'
import CommonTable from '@/components/CommonTable'
import { deepClone } from '@/utils/index'
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'

export default {
  name: 'InvoiceCheckDetailinfo',
  components: {
    CommonTable,
    Contextmenu,
    AdvancedSearch
  },
  directives: {
    waves
  },
  props: {

  },
  data() {
    return {
      detailloading: false,
      detailId: this.$route.query.id,
      formdata: {},
      invoiceCheckList: [],
      // 表格数据
      list: [],
      total: 0,
      listLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1

      },
      dialogVisible: false,
      dialogFormdata: {},
      field_conf: {},
      activeTableRow: {},
      loading: false,
      rules: {
        status: [{
          required: true,
          message: '请选择处理状态',
          trigger: 'change'
        }],
        remarks: [{
          required: true,
          message: '请填写备注记录',
          trigger: 'change'
        }]

      }

    }
  },
  computed: {},
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    const {
      id
    } = this.$route.query
    id && this.getDetailList()
    id && this.getDetailId()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    deepClone,
    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 查询发票核对结果，重置分页
     * @param {*} row
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getDetailList()
    },

    /**
     * @description: 请求详情明细列表
     * @param {type}
     * @return {type}
     */
    getDetailList() {
      this.listLoading = true
      const params = {
        docModel: 'NcInvoiceCheck',
        queryName: 'NcInvoiceCheckTrades',
        page_size: this.listQuery.page_size,
        page_no: this.listQuery.page_no,
        Query: {
          master_id: this.detailId,
          trade_no: this.listQuery.trade_no,
          status: this.listQuery.status
        }
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.listLoading = false
        if (+res.data.res_status_code === 0) {
          console.log('this', this)
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
          // this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 请求详情明细头表
     * @param {type}
     * @return {type}
     */

    getDetailId() {
      const params = {
        docModel: 'NcInvoiceCheck',
        queryName: 'NcInvoiceCheck',
        id: this.detailId,
        Query: {}
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      FormApis.GetDocumentById(paramsObj).then(response => {
        if (+response.data.res_status_code === 0) {
          const info = deepClone(response.data.res_content.info)
          this.$set(this, 'formdata', info)
          // this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 查询下拉数据源
     * @param {*} invoice_check_trade_status
     * @return {*}
     */

    async getInfo() {
      await this.handleGetBaseDataByCodetype('invoice_check_trade_status', 'invoiceCheckList')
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
     * @description: 刷新数据  对当前jy级别进行核对数据
     * @param {*}
     * @return {*}
     */

    handelRefreshData() {
      this.$emit('OpenHandelRefreshLoading', true)
      const params = {
        id: this.detailId
      }
      TradeInvoiceCheckProcess(params).then(response => {
        this.$emit('CloseHandelRefreshLoading', false)
        if (+response.data.res_status_code === 0) {
          this.getDetailList()
          this.getDetailId()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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
     * @description: 点击编辑
     * @param {*} row
     * @return {*}
     */
    handleEdit(row) {
      this.dialogFormdata = deepClone(row)
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs['dialogFormdata'].clearValidate()
      })
    },

    /**
     * @description: 点击确定
     * @param {*} row
     * @return {*}
     */

    handleSubmit() {
      this.$refs['dialogFormdata'].validate((valid) => {
        if (valid) {
          this.loading = true
          ChangeTradeInvoiceStatus(this.dialogFormdata).then(res => {
            this.loading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.dialogVisible = false
              this.getDetailList()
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
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
.flexboxContainer {
  min-height: 66vh;
  display: flex;
  flex-direction: column;
  .rule-form {
    margin-top:15px;
    flex: 1;
  }
}
.row_flex{
  display: flex;
  justify-content:space-evenly;

}
.row_flex span{
  flex: 1;
}
</style>

