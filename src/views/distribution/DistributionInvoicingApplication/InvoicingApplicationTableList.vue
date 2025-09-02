<template>
  <div>
    <!-- 开票申请列表 -->
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch
          ref="advancedSearch"
          class="filter-item"
          @clearQuery="clearQuery"
        >
          <div slot="searchHeader">
            <el-input
              v-trim
              v-model="listQuery.invoice_no"
              placeholder="发票号"
              clearable
              filterable
              class="filter-item"
              style="width: 150px"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim
              v-model="listQuery.bill_No"
              placeholder="申请单号"
              clearable
              filterable
              class="filter-item"
              style="width: 150px"
              @keyup.enter.native="handleFilter"
            />
            <el-select
              v-model="listQuery.app_status"
              filterable
              clearable
              placeholder="申请单状态"
              style="width: 130px"
              class="filter-item"
            >
              <el-option
                v-for="item in baseInfo.invoice_application_status"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-select
              v-model="listQuery.bpm_approval_status"
              filterable
              clearable
              placeholder="审批状态"
              style="width: 130px"
              class="filter-item"
            >
              <el-option
                v-for="item in approvalStatusData"
                :key="item.strValue"
                :label="item.strKey"
                :value="item.strValue"
              />
            </el-select>
            <el-input
              v-trim
              v-model="listQuery.head_name"
              placeholder="发票抬头"
              clearable
              filterable
              class="filter-item"
              style="width: 150px"
              @keyup.enter.native="handleFilter"
            />
            <el-select
              v-model="listQuery.provider_company_code"
              filterable
              clearable
              placeholder="销方"
              style="width: 200px"
              class="filter-item"
            >
              <el-option
                v-for="item in ProviderList"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
            <el-select
              v-model="listQuery.invoice_type"
              filterable
              clearable
              placeholder="发票类型"
              style="width: 160px"
              class="filter-item"
            >
              <el-option
                v-for="item in baseInfo.erpa_customer_invoice_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>

            <el-select
              v-model="listQuery.invoice_status"
              filterable
              clearable
              placeholder="开票状态"
              style="width: 140px"
              class="filter-item"
            >
              <el-option
                v-for="item in baseInfo.blue_operation_status"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>

            <el-select
              v-model="listQuery.invoice_is_offline"
              filterable
              clearable
              placeholder="开票渠道"
              style="width: 140px"
              class="filter-item"
            >
              <el-option
                v-for="item in baseInfo.invoice_is_offline"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
          <div slot="searchButton">
            <el-button
              v-waves
              style="margin-left: 5px"
              type="primary"
            icon="el-icon-search"
            class="filter-item primary-btn hasIcon-btn"
              @click="handleFilter"
            />
            <el-button
              v-waves
              :loading="exportFlag"
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-download"
              @click="handleExport()"
            >导出</el-button
            >
          </div>
          <div slot="searchList" class="filter-container">
            <el-form
              ref="searchForm"
              :model="listQuery"
              label-position="right"
              label-width="100px"
            >
              <el-row>
                <el-col :span="12">
                  <el-form-item label="业务模块" prop="invoice_from">
                    <el-select
                      v-model="listQuery.invoice_from"
                      filterable
                      clearable
                      placeholder="业务模块"
                      class="filter-item w100"
                    >
                      <el-option
                        v-for="item in baseInfo.source_order_type"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="发票颜色" prop="red_rush">
                    <el-select
                      v-model="listQuery.red_rush"
                      filterable
                      clearable
                      placeholder="发票颜色"
                      class="filter-item w100"
                    >
                      <el-option
                        v-for="item in baseInfo.erpa_customer_invoice_red_rush"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="申请时间开始" prop="start_time">
                    <el-date-picker
                      v-model="listQuery.start_time"
                      value-format="yyyy-MM-dd 00:00:00"
                      style="vertical-align: middle; width: 100%"
                      type="date"
                      class="filter-item"
                      placeholder="申请时间开始"
                      @keyup.enter.native="handleFilter"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="申请时间结束" prop="end_time">
                    <el-date-picker
                      v-model="listQuery.end_time"
                      value-format="yyyy-MM-dd 23:59:59"
                      style="vertical-align: middle; width: 100%"
                      type="date"
                      class="filter-item"
                      placeholder="申请时间结束"
                      @keyup.enter.native="handleFilter"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </AdvancedSearch>
        <CommonTable
          ref="table"
          :list="list"
          :list-query="listQuery"
          :field-conf="field_conf"
          :total="total"
          :list-loading="listLoading"
          :height="tableHeight"
          style="padding-top: 10px"
          @rightMenuOperation="rightMenuOperation"
          @refresh="getList"
        >
          <template slot="invoice_status_name" slot-scope="scope">
            <span>
              {{ scope.row.invoice_status_name }}
              <el-tooltip
                v-if="scope.row.faild_remark"
                :content="scope.row.faild_remark"
                class="item"
                effect="dark"
                placement="top-start"
              >
                <i class="el-icon-warning fz-ll"></i>
              </el-tooltip>
            </span>
          </template>
          <template slot="red_rush_name" slot-scope="scope">
            <span>
              {{ scope.row.red_rush_name }}
              <span v-show="scope.row.is_tip" class="tip"><i class="el-icon-warning"></i></span>
            </span>
          </template>
        </CommonTable>
        <Contextmenu ref="menu">
          <div slot="menuList">
            <el-dropdown-item
              size="mini"
              icon="el-icon-view"
              @click.native="handleOpenDetail(activeTableRow)"
            >
              <span>查看详情</span>
            </el-dropdown-item>
            <el-dropdown-item
              v-if="+activeTableRow.status === 0"
              size="mini"
              icon="el-icon-delete"
              @click.native="handleDelOpr(activeTableRow)"
            >
              <span>删除</span>
            </el-dropdown-item>
            <!-- 审批状态【已完成】 开票状态为【开票失败】 开票渠道【线上】 -->
            <el-dropdown-item
              v-if="
                activeTableRow.status === 20 &&
                  activeTableRow.invoice_status === '07' &&
                  activeTableRow.is_offline === 0
              "
              size="mini"
              icon="el-icon-position"
              @click.native="handleReInvoice(activeTableRow)"
            >
              <span>重新开票</span>
            </el-dropdown-item>
            <!-- 审批状态【已完成】 开票状态为【待开票】开票渠道【线上】 -->
            <!-- <el-dropdown-item v-if="activeTableRow.status === 20 && activeTableRow.invoice_status === '01' && activeTableRow.is_offline === 0" size="mini" icon="el-icon-refresh" @click.native="handleRefresh(activeTableRow)" >
              <span>刷新</span>
            </el-dropdown-item> -->
            <!-- 设置发票号限制的开票状态：2023/06/29 迭代修改  状态是已完成右键显示设置发票号 -->
            <el-dropdown-item
              v-if="activeTableRow.status === 20"
              size="mini"
              icon="el-icon-edit"
              @click.native="handleAlreadyOpenInvoice(activeTableRow)"
            >
              <span>设置发票号</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
        <!-- 开票 -->
        <InvoicingCode
          ref="InvoicingCode"
          :invoice-id="activeTableRow.id"
          :show-invoice-amount="true"
          @handleGetList="handleGetList"
        />
      </div>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import { exportBlob } from '@/utils/index'
import Contextmenu from '@/components/Contextmenu'
import InvoicingCode from '@/views/invoice/components/InvoicingCode'
import { GetBaseData, GetUserPower } from '@/api/common'
import { EexcuteDataSource } from '@/api/system'
import {
  GetProviders, // 销方
  Delete,
  SetInvoiceRequest,
  QueryInvoiceStatus
} from '@/api/distributionStatement/distributionStatementTableList'
import waves from '@/directive/waves' // Waves directive
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'InvoicingApplicationTableList',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    InvoicingCode
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {
    // 父���向子辈传参
  },
  data() {
    // 获取当前日期作为结束日期
    const endDate = new Date()
    // 获取30天前的日期作为开始日期
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - 30)
    
    // 格式化日期
    const formatDate = (date) => {
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      return `${year}-${month}-${day}`
    }

    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        start_time: formatDate(startDate) + ' 00:00:00',
        end_time: formatDate(endDate) + ' 23:59:59'
      },
      activeTableRow: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      baseInfo: {},
      ProviderList: [],
      exportFlag: false,
      approvalStatusData: [],
      modular_key: 'erpa_invoice_application_jjflow'
    }
  },
  computed: {},
  watch: {
    // 监测变化
  },
  created() {},

  mounted() {
    // 页面进入时加载内容时干些事情
    this.getInfo()
    // this.getList()
    this.checkUserPermission()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {},
  methods: {
    // 方法
    exportBlob,

    /**
     * @description: 获取审批权限
     * @param {*}
     * @return {*}
     */
    checkUserPermission() {
      GetUserPower({
        modular_key: this.modular_key
      })
        .then((response) => {
          if (+response.data.res_status_code === 0) {
            // 如果有审核权限，默认选待审核
            if (response.data.res_content) {
              this.$set(this.listQuery, 'bpm_approval_status', 10)
            } else {
              this.$set(this.listQuery, 'bpm_approval_status', 30)
            }
            /** 拿到审批状态的默认值再查列表 */
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
        .catch((err) => {
          console.log(err)
        })
    },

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
      const paramsObj = {
        module: 'invoice',
        params: {
          DocModel: 'ErpaInvoiceApplication',
          queryName: '',
          Query,
          ...PageInfo
        }
      }
      Apis.GetDocumentPageList(paramsObj).then((res) => {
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
     * @description: 查看详情
     * @param {type}
     * @return {type}
     */
    handleOpenDetail(obj) {
      this.list.forEach((item, index) => {
        if (obj.id === item.id) {
          this.listindex = index
        }
      })
      const arr = this.$getMenuChangeToStatus(
        this.list.length,
        this.listQuery.page_no,
        this.listQuery.page_size,
        this.listindex,
        this.total
      );
      [this.btnPrev, this.btnNext] = arr
      const backPath = 'invoicingApplicationTableList'
      const { t: parentT } = this.$route.query
      const query = {
        id: obj.id,
        t: +new Date(),
        type: 3, // 1 新增 2 修改 3 ���看
        parent_t: parentT,
        backPath
      }
      const path = 'viewInvoicingApplicationDetail'
      this.$router.push({ path, query })
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} query
     * @return {*}
     */

    async getInfo() {
      GetBaseData({
        codetypes:
          'invoice_application_status,erpa_customer_invoice_type,erpa_customer_invoice_red_rush,blue_operation_status,source_order_type,invoice_is_offline'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      EexcuteDataSource({
        data_source_code: 'bpm_approval_status',
        keyword_value: ''
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.approvalStatusData = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })

      // 销方主体下拉
      const res = await GetProviders()
      this.ProviderList = res.data.res_status_code === '0' ? res.data.res_content : []
    },

    /**
     * @description: 右键打开菜单
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation({ row: tableRow, column, event }) {
      this.$refs.menu.openMenu(tableRow, column, event)
      this.activeTableRow = tableRow
    },

    /**
     * @description: 单据删除
     * @param {*}
     * @return {*}
     */
    handleDelOpr(row) {
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Delete({ id: row['id'] }).then((res) => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    },

    /**
     * @description: 重新开票
     * @param {*} row
     * @return {*}
     */
    handleReInvoice(row) {
      this.$confirm(`确定重新开票吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            SetInvoiceRequest({ id: row['id'] }).then((res) => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '重新开票成功！'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    },

    /**
     * @description: 刷新
     * @param {*} row
     * @return {*}
     */
    handleRefresh(row) {
      this.$confirm(`确定刷新吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            QueryInvoiceStatus({ id: row['id'] }).then((res) => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '刷新成功！'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    },

    /**
     * @description: 设置已开票
     * @return {*}
     */
    handleAlreadyOpenInvoice() {
      this.$refs.InvoicingCode.handleOpen()
    },

    /**
     * @description: 设置已开票的回调函数
     * @param {*} value
     * @return {*}
     */
    handleGetList(value) {
      this.getList()
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    async handleExport() {
      this.exportFlag = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const paramsObj = {
        module: 'invoice',
        params: {
          DocModel: 'ErpaInvoiceApplication',
          queryName: '',
          Query,
          ...PageInfo
        }
      }
      try {
        const res = await Apis.ExportDocumentList(paramsObj)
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
      } catch (err) {
        console.log(err)
      }
    }
  }
}
</script>
<style scoped lang="scss">
.tip {
  /deep/.el-icon-warning:before {
    color: #f56c6c;
  }
}
</style>
