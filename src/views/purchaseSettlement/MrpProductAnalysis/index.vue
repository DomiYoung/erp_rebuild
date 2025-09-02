
<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        class="filter-item search"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-input
            v-trim
            v-model="listQuery.document_no"
            placeholder="请输入生产订单号"
            clearable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.wdt_spec_no"
            placeholder="订单成品/半成品编码"
            clearable
            class="filter-item wth_180"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.goods_name"
            placeholder="订单成品/半成品名称"
            clearable
            class="filter-item wth_180"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.wdt_spec_no_wl"
            placeholder="请输入物料编号"
            clearable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-model="listQuery.process_status"
            multiple
            class="filter-item wth_150"
            clearable
            filterable
            placeholder="单据状态"
          >
            <el-option
              v-for="item in baseInfo.process_status"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-model="listQuery.provider_id"
            class="filter-item wth_150"
            clearable
            filterable
            placeholder="委外供应商"
          >
            <el-option
              v-for="item in providerList"
              :key="item.provider_id"
              :label="item.provider_name"
              :value="item.provider_id"
            />
          </el-select>

          <el-select
            v-model="listQuery.status"
            class="filter-item wth_150"
            clearable
            filterable
            placeholder="是否缺货"
          >
            <el-option
              v-for="item in baseInfo.common_bool"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button
            v-waves
            class="filter-item search-btn"
            type="primary"
            icon="el-icon-search"
            @click="handleFilter"
          />
          <el-select
            v-model="listQuery.version"
            class="filter-item wth_180"
            clearable
            filterable
            @change="handleFilter"
          >
            <el-option
              v-for="item in versionList"
              :key="item.version"
              :label="item.version"
              :value="item.version"
            />
          </el-select>
          <el-button
            v-waves
            :loading="recalculateLoading"
            class="filter-item"
            type="primary"
            icon="el-icon-refresh"
            @click="handleRecalculate"
          >{{ recalculateLoading ? "计算中" : "重新计算" }}</el-button
          >
          <el-dropdown
            trigger="click"
            split-button
            type="primary"
            class="filter-item"
            placement="bottom-start"
          >
            <span class="el-dropdown-link"> 导出 </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item
                :disabled="exportExcelFlag1"
                :icon="
                  exportExcelFlag1 ? 'el-icon-loading' : 'el-icon-download'
                "
                @click.native="handleExportExcel(1)"
              >汇总导出</el-dropdown-item
              >
              <el-dropdown-item
                :disabled="exportExcelFlag2"
                :icon="
                  exportExcelFlag2 ? 'el-icon-loading' : 'el-icon-download'
                "
                @click.native="handleExportExcel(2)"
              >明细导出</el-dropdown-item
              >
            </el-dropdown-menu>
          </el-dropdown>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form
            ref="searchForm"
            :model="listQuery"
            label-position="right"
            label-width="130px"
          >
            <el-row>
              <el-col :span="12">
                <el-form-item
                  label="计划时间开始起"
                  prop="start_plan_date_start"
                >
                  <el-date-picker
                    v-model="listQuery.start_plan_date_start"
                    align="right"
                    type="date"
                    placeholder="选择日期"
                    value-format="yyyy-MM-dd HH:mm:ss"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="计划时间开始止" prop="start_plan_date_end">
                  <el-date-picker
                    v-model="listQuery.start_plan_date_end"
                    align="right"
                    type="date"
                    placeholder="选择日期"
                    value-format="yyyy-MM-dd HH:mm:ss"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="计划结束时间起" prop="end_plan_date_start">
                  <el-date-picker
                    v-model="listQuery.end_plan_date_start"
                    align="right"
                    type="date"
                    placeholder="选择日期"
                    value-format="yyyy-MM-dd HH:mm:ss"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="计划结束时间止" prop="end_plan_date_end">
                  <el-date-picker
                    v-model="listQuery.end_plan_date_end"
                    align="right"
                    type="date"
                    placeholder="选择日期"
                    value-format="yyyy-MM-dd HH:mm:ss"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="BOM编号" prop="bom_code">
                  <el-input
                    v-trim
                    v-model="listQuery.bom_code"
                    placeholder="请输入物料编号"
                    clearable
                    class="filter-item width_220"
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="是否到仓齐套" prop="is_complete">
                  <el-select
                    v-model="listQuery.is_complete"
                    class="filter-item width_220"
                    clearable
                    filterable
                    placeholder="是否到仓齐套"
                  >
                    <el-option
                      v-for="item in baseInfo.common_bool"
                      :key="item.value"
                      :label="item.name"
                      :value="+item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="预计齐套时间起" prop="complete_time_start">
                  <el-date-picker
                    v-model="listQuery.complete_time_start"
                    align="right"
                    type="date"
                    placeholder="预计齐套时间起"
                    value-format="yyyy-MM-dd 00:00:00"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="预计齐套时间止" prop="complete_time_end">
                  <el-date-picker
                    v-model="listQuery.complete_time_end"
                    align="right"
                    type="date"
                    placeholder="预计齐套时间止"
                    value-format="yyyy-MM-dd 23:59:59"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="table"
      :list="list"
      :total="total"
      :list-loading="listLoading"
      :field-conf-method="fieldConfMethod1"
      :height="tableHeight + 'px'"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot-scope="scope" slot="wdt_spec_no">
        <span
          class="back_url_color underline cp"
          @click="handleLinkTo(scope.row)"
        >{{ scope.row.wdt_spec_no }}</span
        >
      </template>
      <template slot-scope="scope" slot="document_no">
        <span
          class="back_url_color underline cp"
          @click="handleLookDetail(scope.row)"
        >{{ scope.row.document_no }}</span
        >
      </template>
    </CommonTable>

    <el-dialog
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :before-close="handleClose"
      width="70%"
    >
      <el-form
        ref="ruleFormInfo"
        label-position="right"
        label-width="130px"
        class="filter-container"
      >
        <el-input
          v-trim
          v-model="listQueryMrp.wdt_spec_no_wl"
          placeholder="请输入物料编号"
          clearable
          class="filter-item wth_150"
        />
        <el-checkbox
          v-model="listQueryMrp.status"
          true-label="1"
          false-label=""
        >只显示缺货</el-checkbox
        >
        <el-button
          v-waves
          class="filter-item search-btn"
          type="primary"
          icon="el-icon-search"
          @click="getDetailList"
        />
      </el-form>
      <CommonTable
        v-if="detailList"
        ref="detailcommonTable"
        :list="detailList"
        :total="detailTotal"
        :field-conf="fieldConf"
        :cell-class-name="cellClassName"
        height="50vh"
        @refresh="getDetailList"
      >
        <template
          v-for="item in warehouse_list"
          slot-scope="slotProps"
          :slot="'need_' + item.warehouse_no"
        >
          <div
            v-if="
              slotProps.row.warehouse_list &&
                slotProps.row.warehouse_list.length > 0
            "
          >
            <div
              v-for="(j, index) in slotProps.row.warehouse_list"
              :key="index"
            >
              <span
                v-if="
                  j.warehouse_no === item.warehouse_no && j.require_type === 0
                "
              >{{ j.total_num }}
              </span>
            </div>
          </div>
        </template>
        <template
          v-for="item in warehouse_list"
          slot-scope="slotProps"
          :slot="'num_' + item.warehouse_no"
        >
          <div
            v-if="
              slotProps.row.warehouse_list &&
                slotProps.row.warehouse_list.length > 0
            "
          >
            <div
              v-for="(j, index) in slotProps.row.warehouse_list"
              :key="index"
            >
              <span
                v-if="
                  j.warehouse_no === item.warehouse_no && j.require_type === 1
                "
              >{{ j.total_num }}</span
              >
            </div>
          </div>
        </template>
      </CommonTable>
    </el-dialog>
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogEditVisible"
      :append-to-body="true"
      :title="'修改' + dialogtitleName"
      width="400px"
    >
      <el-form
        ref="dialogForm"
        :model="dialogFormdata"
        :rules="dialogFormRules"
        :label-width="dialogtitleName === '备注' ? '50px' : '100px'"
        label-position="right"
      >
        <el-form-item
          v-if="dialogtitleName === '备注'"
          :label="dialogtitleName"
          prop="remark"
        >
          <el-input
            :rows="3"
            v-model.trim="dialogFormdata.remark"
            type="textarea"
            class="w100"
            placeholder="请输入备注"
          />
        </el-form-item>
        <div v-if="dialogtitleName === '计划时间'">
          <el-form-item label="计划开始时间">
            <el-date-picker
              v-model="dialogFormdata.start_plan_date"
              value-format="yyyy-MM-dd"
              class="filter-item w100"
              type="date"
              placeholder="计划开始日期"
            />
          </el-form-item>
          <el-form-item label="计划结束时间">
            <el-date-picker
              v-model="dialogFormdata.end_plan_date"
              :picker-options="timeOption"
              value-format="yyyy-MM-dd"
              class="filter-item w100"
              type="date"
              placeholder="计划开始日期"
            />
          </el-form-item>
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogEditVisible = false">取消</el-button>
        <el-button
          :loading="savebtnLoading"
          type="primary"
          @click="submitForm"
        >确认</el-button
        >
      </div>
    </el-dialog>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          v-if="isShowEditRemarkBtn"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEditRemark(activeTableRow)"
        >
          <span>修改备注</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEditTime(activeTableRow)"
        >
          <span>修改计划时间</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>
<script>
import CommonTable from '@/components/CommonTable'
import { number_format, deepClone, parseTime, exportBlob } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import SearchApis from '@/api/commonPage/commonList.js'
import { GetUserListField } from '@/api/erpCommon'
import { GetBaseData } from '@/api/common'
import { GetOutProvider } from '@/api/baseInfo'
import {
  ExecMrpProductionMaterialShortageList,
  UpdateMrpProductionRemark,
  UpdateMrpProductionStartDate
} from '@/api/purchaseSettlement/mrpProductAnalysisList'
import AdvancedSearch from '@/components/AdvancedSearch'
import Apis from '@/api/commonPage/commonList.js'
import checkPermissionByMeta from '@/utils/permissionByMeta'
import Contextmenu from '@/components/Contextmenu'
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'MrpProductAnalysis',
  directives: { waves },
  components: {
    CommonTable,
    AdvancedSearch,
    Contextmenu
  },
  mixins: [resizableTableMixin],
  data() {
    return {
      recalculateLoading: false,
      dialogVisible: false,
      total: 0,
      detailTotal: 0,
      baseInfo: {},
      listLoading: false,
      storageData: {},
      exportExcelFlag1: false,
      exportExcelFlag2: false,
      providerList: [],
      versionList: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        working_area_code: '',
        wdt_spec_no: '',
        start_plan_date_start: null,
        start_plan_date_end: null,
        end_plan_date_start: null,
        end_plan_date_end: null
      },
      listQueryMrp: {
        wdt_spec_no_wl: null,
        status: null
      },
      activeTableRow: {},
      fieldConf: {},
      fieldConfMethod1: 'GetMapleMrpProductionSumList',
      fieldConfMethod2: 'GetMapleMrpProductionSumDetailList',
      originalFieldConf: {}, // 原始动态表头
      warehouse_list: [], // 仓库列表（以便循环动态表头）
      module: 'erp',
      docModel: 'MrpWorkingArea',
      queryName: 'GetMrpWorkAreaWarehouseList',
      detailQueryName: 'GetMapleMrpProductionSumDetailList',
      list: [],
      detailList: [],
      detailFieldConf: {},
      detailQuery: {
        page_size: 50,
        page_no: 1
      },
      dialogFormdata: {},
      dialogEditVisible: false,
      savebtnLoading: false,
      dialogtitleName: '',
      timeOption: {
        disabledDate: (date) => {
          const { start_plan_date } = this.dialogFormdata
          if (start_plan_date) {
            return date.getTime() <= new Date(start_plan_date).getTime()
          }
        }
      },
      saveApiList: [UpdateMrpProductionRemark, UpdateMrpProductionStartDate],
      dialogFormRules: {
        remark: [
          {
            required: true,
            message: '请选择备注',
            trigger: ['change', 'blur']
          }
        ]
      }
    }
  },

  computed: {
    isShowEditRemarkBtn() {
      return (
        checkPermissionByMeta('editRemark', this.$route.meta.page_functions) ==
        '9'
      )
    }
  },
  async created() {
    this.getInfo()
    await this.getVersion()
    this.getList()
    this.getMrpList()
  },

  methods: {
    number_format,
    deepClone,
    exportBlob,
    checkPermissionByMeta,
    parseTime,
    handleClose() {
      this.listQueryMrp = {
        wdt_spec_no_wl: null,
        status: null
      }
      this.detailList = []
      this.dialogVisible = false
    },

    /**
     * @description: 清空查询条件
     * @param {type}
     * @return {type}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },

    // 重新计算
    async handleRecalculate() {
      this.recalculateLoading = true
      ExecMrpProductionMaterialShortageList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.recalculateLoading = false
          this.updateVersion()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    async updateVersion() {
      await this.getVersion()
      this.getList()
    },

    getInfo() {
      GetBaseData({
        codetypes: 'process_status,common_bool'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 供应商
      GetOutProvider({
        is_outsource: 1 // 委外
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.providerList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    // 获取版本下拉数据源
    getVersion() {
      return new Promise((resolve, reject) => {
        const queryData = {
          DocModel: this.docModel,
          Query: {},
          queryName: 'GetMapleMrpProductionVersionList'
        }
        const params = {
          module: this.module,
          params: { ...queryData }
        }
        SearchApis.GetList({
          ...params
        }).then((res) => {
          if (res.data.res_status_code === '0') {
            this.$set(this, 'versionList', res.data.res_content)
            this.listQuery.version = res.data.res_content[0].version
            resolve(res)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },

    // 导出
    handleExportExcel(type) {
      const listQuery = this.deepClone(this.listQuery)
      this.listQuery['process_status'] &&
        (listQuery.process_status = this.listQuery['process_status'].join(','))
      const params = {
        docModel: 'MrpWorkingArea',
        queryName:
          type === 1
            ? 'GetMapleMrpProductionSumList'
            : 'GetMapleMrpProductionSumDetailListExport',
        query: { ...listQuery }
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      this['exportExcelFlag' + type] = true
      Apis.ExportDocumentList(paramsObj)
        .then((res) => {
          this.exportBlob(res)
        })
        .finally(() => {
          setTimeout(() => {
            this['exportExcelFlag' + type] = false
          }, 3000)
        })
    },

    getMrpList() {
      const list = [this.getFieldList()]
      Promise.all(list).then((res) => {
        this.getList()
      })
    },

    getFieldList() {
      GetUserListField({ function_method: this.fieldConfMethod2 }).then(
        (response) => {
          if (response.data.res_status_code === '0') {
            this.$set(this, 'originalFieldConf', response.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },

    getMrpFieldList() {
      const fieldList = [...this.originalFieldConf.field_list]
      const list = []
      const warehouse_list = this.warehouse_list
      warehouse_list &&
        warehouse_list.forEach((item) => {
          if (item.require_type === 0) {
            list.push({
              field_code: `need_${item.warehouse_no}`,
              field_name: `需求（${item.warehouse_name}）`,
              field_width: 125,
              field_sort: 0,
              field_type: 'string',
              is_show: 1,
              is_slot: 1
            })
          }
        })
      warehouse_list &&
        warehouse_list.forEach((item) => {
          if (item.require_type === 1) {
            list.push({
              field_code: `num_${item.warehouse_no}`,
              field_name: `可用数量（${item.warehouse_name}）`,
              field_width: 125,
              field_sort: 0,
              field_type: 'string',
              is_show: 1,
              is_slot: 1
            })
          }
        })
      const newFieldList = [...fieldList, ...list]
      this.$nextTick(() => {
        this.$set(this.fieldConf, 'field_list', [])
        this.$set(this.fieldConf, 'field_list', newFieldList)
      })
    },

    getList(data = {}) {
      if (data.tableListQuery) {
        const { page_size, page_no } = data.tableListQuery
        this.listQuery.page_size = page_size
        this.listQuery.page_no = page_no
      }
      const listQuery = this.deepClone(this.listQuery)
      this.listQuery['process_status'] &&
        (listQuery.process_status = this.listQuery['process_status'].join(','))
      this.listLoading = true
      const queryData = {
        DocModel: this.docModel,
        Query: { ...listQuery },
        queryName: 'GetMapleMrpProductionSumList',
        page_size: listQuery.page_size,
        page_no: listQuery.page_no
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      SearchApis.GetDocumentPageList({
        ...params
      }).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    getDetailList(data = {}) {
      const { tableListQuery = {}} = data
      const detailQuery = Object.assign(this.detailQuery, tableListQuery)

      const { document_no } = this.activeTableRow
      const queryData = {
        DocModel: this.docModel,
        Query: {
          version: this.listQuery.version,
          document_no: document_no,
          wdt_spec_no_wl: this.listQueryMrp.wdt_spec_no_wl,
          status: this.listQueryMrp.status
        },
        queryName: this.detailQueryName,
        page_no: detailQuery.page_no,
        page_size: detailQuery.page_size
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      SearchApis.GetDocumentPageList({
        ...params
      }).then((res) => {
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.detailList = data_list
          this.detailFieldConf = field_conf
          this.detailTotal = total_count
          this.warehouse_list =
            (data_list.length > 0 && data_list[0].warehouse_list) || []
          this.getMrpFieldList()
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

    // 详情
    handleOpenDetail(row, flag) {
      this.sessionData.activeTableRow = row
      sessionStorage.setItem(
        this.$route.name,
        JSON.stringify(this.sessionData)
      )
      this.$router.push({
        path: 'editCreditNoteInfo',
        query: {
          backUrl: 'creditNoteList',
          flag: flag, // 1 新增 2 修改 3 查看
          id: row.id,
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },

    handleEditRemark(row) {
      this.dialogtitleName = '备注'
      this.$set(this.dialogFormdata, 'remark', row.remark)
      this.dialogEditVisible = true
    },

    handleEditTime(row) {
      this.dialogtitleName = '计划时间'
      this.$set(
        this.dialogFormdata,
        'start_plan_date',
        this.parseTime(row.start_plan_date, '{y}-{m}-{d}')
      )
      this.$set(
        this.dialogFormdata,
        'end_plan_date',
        this.parseTime(row.end_plan_date, '{y}-{m}-{d}')
      )
      this.dialogEditVisible = true
    },

    submitForm() {
      this.$refs['dialogForm'] &&
        this.$refs['dialogForm'].validate((valid) => {
          if (valid) {
            const { remark, start_plan_date, end_plan_date } =
              this.dialogFormdata
            const { document_no } = this.activeTableRow
            const { version } = this.listQuery
            const params = {}

            if (this.dialogtitleName === '备注') {
              params.remark = remark
              params.version = version
            } else {
              if (!start_plan_date && !end_plan_date) {
                return false
              }

              if (
                new Date(start_plan_date).getTime() >
                new Date(end_plan_date).getTime()
              ) {
                return this.$message.warning(
                  '计划结束时间需要大于计划开始时间！'
                )
              }
              params.start_plan_date = start_plan_date
              params.end_plan_date = end_plan_date
            }
            this.savebtnLoading = true
            this.saveApiList[this.dialogtitleName === '备注' ? 0 : 1]({
              document_no,
              ...params
            })
              .then((res) => {
                this.loading = false
                if (+res.data.res_status_code === 0) {
                  this.$message({
                    type: 'success',
                    message: '操作成功'
                  })
                  this.dialogEditVisible = false
                  this.handleFilter()
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message
                  })
                }
              })
              .finally(() => {
                this.savebtnLoading = false
              })
          }
        })
    },

    cellClassName({ row, column }) {
      const flag = row.warehouse_list.some(
        (el) =>
          `num_${el.warehouse_no}` === column.property &&
          el.require_type === 1 &&
          el.total_num < 0
      )
      if (flag) {
        return 'Redbg'
      }
    },

    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.$refs.table.setCurrentRow(row)
      this.activeTableRow = row
    },

    handleLookDetail(row) {
      this.activeTableRow = row
      this.getDetailList(this.detailQuery)
      this.dialogVisible = true
    },

    handleLinkTo(row) {
      this.$router.push({
        path: '/supplyChainManagement/productionPlanTableList',
        query: {
          process_no: row.document_no,
          wdt_spec_no: row.wdt_spec_no,
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.wth_180 {
  width: 180px;
}
.search-btn {
  margin-left: 20px;
}
.red {
  color: #d9001b;
}
.width_220 {
  width: 220px;
}
</style>
