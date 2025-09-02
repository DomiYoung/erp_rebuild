<template>
  <!-- 明细列表 -->
  <div>
    <div v-if="viewType === 'detail'" class="filter-container">
      <el-select
        v-trim
        v-model="listQuery.status"
        filterable
        placeholder="状态"
        style="width: 150px"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in status"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-date-picker
        v-trim
        v-model="detailDate"
        type="monthrange"
        unlink-panels
        value-format="yyyy-MM"
        range-separator="至"
        style="width: 380px; vertical-align: middle; margin-bottom: 10px"
        start-placeholder="制单日期开始"
        end-placeholder="制单日期结束"
      />
      <el-select
        v-trim
        v-model="listQuery.orgcode"
        clearable
        filterable
        placeholder="组织"
        style="width: 200px"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in orgcode"
          :key="item.value"
          :label="item.describe"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.stock_type"
        filterable
        placeholder="订单类型"
        style="width: 150px"
        class="filter-item"
        @change="changeStockType"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in order_type"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.business_type"
        multiple
        collapse-tags
        filterable
        placeholder="类型"
        style="width: 200px"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in arrType"
          :key="item.value"
          :label="item.memo"
          :value="item.value"
        />
      </el-select>
      <el-input
        v-trim
        v-model="listQuery.wdt_stockio_no"
        placeholder="旺店通单号"
        clearable
        filterable
        style="width: 150px"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        v-trim
        v-model="listQuery.stockio_no"
        placeholder="业务单号"
        clearable
        filterable
        style="width: 150px"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      >搜索</el-button
      >
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-upload2"
        @click="handleUpload"
      >导入</el-button
      >
      <el-button
        v-waves
        :loading="downLoadLoading"
        class="filter-item"
        type="primary"
        icon="el-icon-download"
        @click="handleDownload"
      >导出</el-button
      >
    </div>

    <CommonTable
      v-if="viewType === 'detail'"
      ref="table"
      :header-cell-class-name="headerCellClass"
      :list="list"
      :list-query="listQuery"
      :field-conf="splitDetailsFieldConf"
      :field-conf-method="splitDetailsFieldConf.function_method"
      :total="total"
      :list-loading="listLoading"
      height="72vh"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%"
      @refresh="getList"
    />
    <!-- 导入模态框 -->
    <UploadTemplate
      ref="uploadTemplate"
      :example-file-url="exampleFileUrl"
      :example-file-name="exampleFileName"
      @submitFile="submitFile"
    />
  </div>
</template>
<script>
import {
  GetOtherStockInAndStockOutDetailPagelist,
  GetErpaBaseTblByCodeType,
  GetOtherStockNcOrgIndex,
  ExportOtherStockInAndStockOutPagelist, // 导出
  ImportToNcPost // 批量推送
} from '@/api/finance'
import CommonTable from '@/components/CommonTable'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import UploadTemplate from '@/components/UploadTemplate'
export default {
  name: 'InboundAndOutboundDetailList', // 其他出入库处理明细列表
  components: { UploadTemplate, CommonTable },
  directives: { waves },
  data() {
    return {
      tableKey: 0,
      total: 0,
      splitDetailsFieldConf: {
        function_method: 'Wdt.GetOtherInOut'
      },
      listLoading: true, // 加载loading
      headerCellClassName: {
        type: String,
        default: 'headerstyle2'
      },
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        stock_type: '1',
        business_type: ['10', '20', 'PYRK', 'QTRK', 'ZZRK'],
        status: null
      }, // 搜索条件
      list: [],
      order_type: [
        { label: '入库', value: '1' },
        { label: '出库', value: '2' }
      ],
      status: [
        { label: '状态(全部)', value: null },
        { label: '待推送', value: 0 },
        { label: '推送成功', value: 1 },
        { label: '无状态', value: -99 }
      ],
      detailDate: [
        parseTime(
          new Date(new Date().getTime() - 31 * 24 * 60 * 60 * 1000),
          '{y}-{m}'
        ),
        parseTime(new Date(new Date().getTime()), '{y}-{m}')
      ],
      orgcode: [],
      deptcode: [],
      exampleFileUrl:
        process.env.BASE_Download_API + 'Templates/其他出入库导入.xlsx', // 模板导入实例文件地址
      exampleFileName: '其他出入库导入模板', // 模板导入实例文件名称
      viewType: 'detail',
      downLoadLoading: false,
      dataSourceType: {},
      objType: {
        1: ['in_business_type', 'qtstockin_business_type'],
        2: 'out_business_type'
      },
      arrDifferent: [8, 12, 15, 18, 19, 20],
      detailTotal: 0
    }
  },
  computed: {
    arrType() {
      var arrBusinessType = []
      if (this.listQuery.stock_type === '1') {
        arrBusinessType = this.dataSourceType['in_business_type'] && this.dataSourceType['in_business_type'].concat(this.dataSourceType['qtstockin_business_type'])
      } else {
        arrBusinessType = this.dataSourceType['out_business_type'] && this.dataSourceType['out_business_type'].concat(this.dataSourceType['qtstockout_business_type'])
      }

      return arrBusinessType
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    // 明细列表筛选更改类型
    changeStockType() {
      // 类型默认赋值
      if (this.listQuery.stock_type === '1') {
        this.listQuery.business_type = ['10', '20', 'PYRK', 'QTRK', 'ZZRK']
      } else {
        this.listQuery.business_type = ['10', '20', '30', '40', '50', 'BFCK', 'PKCK', 'QTCK', 'YPCK', 'ZZCK']
      }
    },
    // 明细列表表头多颜色
    headerCellClass({ row, column, rowIndex, columnIndex }) {
      if (this.arrDifferent.includes(columnIndex)) {
        return 'special headerstyle'
      } else {
        return 'headerstyle'
      }
    },
    // 获取列表
    getList() {
      this.listLoading = true
      if (this.detailDate && this.detailDate.length > 0) {
        const s = this.detailDate[0]
        const t = this.detailDate[1]
        this.listQuery.start_month = s
        this.listQuery.end_month = t
      } else {
        this.listQuery.start_month = ''
        this.listQuery.end_month = ''
      }
      GetOtherStockInAndStockOutDetailPagelist(this.listQuery).then((response) => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetBaseData({
        codetypes: 'in_business_type,out_business_type,qtstockout_business_type,qtstockin_business_type'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.dataSourceType = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetErpaBaseTblByCodeType({
        iData: 'otherstock_in_and_out_dept'
      }).then((response) => {
        this.selectLoading1 = false
        if (response.data.res_status_code == 0) {
          this.deptcode = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 获取NC组织下拉数据源
      GetOtherStockNcOrgIndex().then(response => {
        this.selectLoading1 = false
        if (+response.data.res_status_code === 0) {
          this.orgcode = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 明细默认筛选
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    parseTime(row, column) {
      if (column.property === 'expire_date' || 'stock_time') return parseTime(row[column.property])
    },

    // 导出
    handleDownload() {
      this.downLoadLoading = true
      if (this.detailDate && this.detailDate.length > 0) {
        const s = this.detailDate[0]
        const t = this.detailDate[1]
        this.listQuery.start_month = s
        this.listQuery.end_month = t
      } else {
        this.listQuery.start_month = ''
        this.listQuery.end_month = ''
      }
      ExportOtherStockInAndStockOutPagelist(this.listQuery).then((res) => {
        this.downLoadLoading = false
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content.urlPath)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 打开导入弹框
     * @param {type}
     * @return {type}
     */
    handleUpload() {
      this.$refs.uploadTemplate.handleOpen()
    },
    /**
     * @description: 导入确认按钮
     * @param {type}
     * @return {type}
     */
    submitFile(file_path) {
      ImportToNcPost({
        path: file_path
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.$refs.uploadTemplate.handleClose()
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.btn-group {
  margin-bottom: 20px;
  button {
    width: 100px;
  }
}
  /deep/ .el-table__header-wrapper {
    .special {
      color: #4d939f;
      border-bottom: 1px solid #ebeefe !important;
    }
  }

</style>
