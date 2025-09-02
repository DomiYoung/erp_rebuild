<template>
  <div id="specificID" class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="请输入物料编码" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.working_area_code" class="filter-item wth_150" clearable filterable placeholder="活动区域">
        <el-option v-for="item in workingAreaList" :key="item.working_area_code" :label="item.working_area_name" :value="item.working_area_code"/>
      </el-select>
      <el-select v-trim v-model="listQuery.version" class="filter-item wth_180" clearable filterable @change="handleFilter">
        <el-option v-for="item in versionList" :key="item.version" :label="item.version" :value="item.version"/>
      </el-select>
      <el-button v-waves class="filter-item hasIcon-btn primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves :loading="exportFlag" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <div>
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span>货品名称</span>
        </div>
        <div>
          <el-row>
            <el-col :span="4"><strong>单位:</strong>{{ formdata.unit_name }}</el-col>
            <el-col :span="10"><strong>物料名称:</strong>{{ formdata.goods_name }}</el-col>
          </el-row>
        </div>
      </el-card>
    </div>
    <div>
      <p class="mg_bom_10">库存详情</p>
      <CommonTable
        ref="commonTable"
        :list="list1"
        :total="0"
        :field-conf-method="fieldConfMethod1"
      />
    </div>
    <div>
      <p>库存展望</p>
      <CommonTable
        v-if="list2"
        ref="CommonTable"
        :list="list2"
        :total="total"
        :field-conf="fieldConf"
        :cell-class-name="cellClassName"
        :height="'50vh'"
        @rowClick="rowClick"
        @refresh="getList">
        <template v-for="item in warehouse_list" slot-scope="slotProps" :slot="'need_'+item.warehouse_no">
          <div v-if="slotProps.row.warehouse_list && slotProps.row.warehouse_list.length>0">
            <div v-for="(j,index) in slotProps.row.warehouse_list" :key="index">
              <span v-if="j.warehouse_no === item.warehouse_no && j.require_type===0" >{{ j.total_num }} </span>
            </div>
          </div>
        </template>
        <template v-for="item in warehouse_list" slot-scope="slotProps" :slot="'num_'+item.warehouse_no">
          <div v-if="slotProps.row.warehouse_list && slotProps.row.warehouse_list.length>0">
            <div v-for="(j,index) in slotProps.row.warehouse_list" :key="index">
              <span v-if="j.warehouse_no === item.warehouse_no && j.require_type===1">{{ j.total_num }}</span>
            </div>
          </div>
        </template>
      </CommonTable>
      <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" width="80%">
        <CommonTable
          ref="commonTable2"
          :list="detailList"
          :total="detailTotal"
          :field-conf="detailFieldConf"
          height="50vh"
          @refresh="getDetailList"/>
      </el-dialog>
    </div>
  </div>
</template>
<script>
import Api from '@/api/purchaseSettlement/getMrpProductionMaterialShortageList'
import CommonTable from '@/components/CommonTable'
import { number_format, deepClone, exportBlob } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import SearchApis from '@/api/commonPage/commonList.js'
import { GetUserListField } from '@/api/erpCommon'

export default {
  name: 'GetMrpProductionMaterialShortageList',
  directives: { waves },
  components: {
    CommonTable
  },
  data() {
    return {
      total: 0,
      detailTotal: 0,
      baseInfo: {},
      listLoading: false,
      storageData: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        working_area_code: '',
        wdt_spec_no: ''
      },
      exportFlag: false,
      activeTableRow: {},
      fieldConfMethod1: 'GetMapleMrpProductionStockNumList',
      fieldConfMethod2: 'GetMapleMrpProductionMaterialShortageList',
      originalFieldConf: {}, // 原始动态表头
      fieldConf: {},
      warehouse_list: [], // 仓库列表（以便循环动态表头）
      module: 'erp',
      docModel: 'MrpWorkingArea',
      queryName: 'GetMrpWorkAreaWarehouseList',
      detailQueryName: 'GetMapleMrpProductionMaterialShortageDetailList',
      workingAreaList: [],
      list1: [],
      list2: [],
      detailList: [],
      dialogVisible: false,
      detailFieldConf: {},
      detailQuery: {
        page_size: 50,
        page_no: 1
      },
      formdata: {},
      versionList: []
    }
  },
  created() {
    this.getVersion()
    this.getMrpList()
  },
  methods: {
    exportBlob,
    number_format,
    deepClone,
    getInfo() {
      const queryData = {
        DocModel: this.docModel,
        Query: {
          version: this.listQuery.version
        },
        queryName: this.queryName
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      SearchApis.GetList({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$set(this, 'workingAreaList', res.data.res_content)
          this.listQuery.working_area_code = this.workingAreaList[0].working_area_code
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getMrpList() {
      const list = [this.getFieldList()]
      Promise.all(list).then(res => {
        this.getList()
      })
    },
    getFieldList() {
      GetUserListField({ function_method: this.fieldConfMethod2 }).then(response => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'originalFieldConf', response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getMrpFieldList() {
      const fieldList = [...this.originalFieldConf.field_list]
      const list = []
      const warehouse_list = this.unique(this.warehouse_list)
      warehouse_list && warehouse_list.forEach(item => {
        list.push(
          {
            field_code: `need_${item.warehouse_no}`,
            field_name: `需求（${item.warehouse_name}）`,
            field_width: 125,
            field_sort: 0,
            field_type: 'string',
            is_show: 1,
            is_slot: 1
          },
          {
            field_code: `num_${item.warehouse_no}`,
            field_name: `可用数量（${item.warehouse_name}）`,
            field_width: 125,
            field_sort: 0,
            field_type: 'string',
            is_show: 1,
            is_slot: 1
          })
      })
      const newFieldList = [...fieldList, ...list]
      this.$nextTick(() => {
        this.$set(this.fieldConf, 'field_list', [])
        this.$set(this.fieldConf, 'field_list', newFieldList)
      })
    },
    getList(data = {}) {
      const { tableListQuery = {}} = data
      const listQuery = Object.assign(this.listQuery, {})
      const { working_area_code, wdt_spec_no } = listQuery
      if (!working_area_code || !wdt_spec_no) {
        return this.$message.warning('请填写完整物料编码和活动区域')
      }
      this.listLoading = true
      Api.GetMrpProductionMaterialShortageList({ ...listQuery, ...tableListQuery }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.formdata = res.data.res_content
          const contentData = res.data.res_content
          this.list1 = contentData.stock_list
          this.list2 = [...contentData.main_list.data_list]
          this.warehouse_list = this.list2.length > 0 && this.list2[0].warehouse_list || []
          this.total = contentData.main_list.total_count
          this.getMrpFieldList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.listLoading = false
      })
    },
    // 导出
    handleDownload(data = {}) {
      const { tableListQuery = {}} = data
      const listQuery = Object.assign(this.listQuery, {})
      const { working_area_code, wdt_spec_no } = listQuery
      if (!working_area_code || !wdt_spec_no) {
        return this.$message.warning('请填写完整物料编码和活动区域')
      }
      this.exportFlag = true
      Api.ExportMrpProductionMaterialShortageList({ ...listQuery, ...tableListQuery }).then((res) => {
        this.exportBlob(res)
      }).finally(() => {
        setTimeout(() => {
          this.exportFlag = false
        }, 2000)
      })
    },
    getDetailList(data = {}) {
      const { tableListQuery = {}} = data
      const detailQuery = Object.assign(this.detailQuery, tableListQuery)
      const queryData = {
        DocModel: this.docModel,
        Query: {
          master_guid: this.activeTableRow.guid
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
      }).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.detailList = data_list
          this.detailFieldConf = field_conf
          this.detailTotal = total_count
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
    // 清空查询条件
    clearQuery() {
      this.$set(this.listQuery, 'surplus_amount_end ', undefined)
      this.$set(this.listQuery, 'used_amount_end', undefined)
      this.$refs['searchForm'].resetFields()
      this.listQuery.update_time = []
      this.listQuery.create_time = []
      this.handleFilter()
    },
    // 详情
    handleOpenDetail(row, flag) {
      this.sessionData.activeTableRow = row
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.sessionData))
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
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$set(this, 'versionList', res.data.res_content)
            this.listQuery.version = res.data.res_content[0].version
            this.getInfo()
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
    // 去重相同仓库
    unique(arr1) {
      const res = new Map()
      return arr1.filter((item) => !res.has(item.warehouse_no) && res.set(item.warehouse_no, 1))
    },
    cellClassName({ row, column }) {
      const flag = row.warehouse_list.some(el => `num_${el.warehouse_no}` === column.property && el.require_type === 1 && el.total_num < 0)
      if (flag) {
        return 'Redbg'
      }
    },
    rowClick(childProps) {
      const { row } = childProps
      this.activeTableRow = row
      this.dialogVisible = true
      this.getDetailList(this.detailQuery)
    }

  }
}
</script>
<style lang="scss" scoped>
  #specificID {
    padding: 10px;
    height: calc(100vh - 90px);
    overflow: auto;
    background-color: #ffffff !important;
  }
</style>
