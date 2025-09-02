<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item">
        <div slot="searchHeader">
          <el-input
            v-model="listQuery.bursar_bill_no"
            v-trim
            placeholder="付款申请单号"
            clearable
            filterable
            class="wth_300 filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-model="listQuery.serial_no_erp"
            v-trim
            placeholder="付款流水单号"
            clearable
            filterable
            class="wth_300 filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-if="checkPermissionByMeta('company_name',$route.meta.page_functions)=='9'"
            v-model="listQuery.company_name"
            v-trim
            placeholder="供应商"
            clearable
            filterable
            class="wth_300 filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-date-picker
            v-model="listQuery.trans_time"
            v-trim
            placeholder="日期"
            clearable
            filterable
            class="wth_300 filter-item"
            @keyup.enter.native="handleFilter"
          />
        </div>
        <div slot="searchButton">
          <el-button
            v-waves
            class="filter-item ml-10"
            type="primary"
            icon="el-icon-search"
            @click="handleFilter"
          >查询</el-button>
          <el-link
            type="danger"
            target="_blank"
            class="fz-ll underline-link"
            href="https://fk5i1eajro.feishu.cn/wiki/EJy6wvB4DifX7TkPLHJcPjE1nBh"
          >操作说明<i class="el-icon-view el-icon--right"></i></el-link>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form
            ref="searchForm"
            :model="listQuery"
            label-position="right"
            label-width="100px"
          />
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :list-query="listQuery"
      :list-loading="listLoading"
      field-conf-method="BankElectronicReceipList"
      height="72vh"
      @refresh="getList"
    />
    <!-- <div class="downLoad_btn">
      <span><a @click="handleDownloadClick">下载</a></span> |
      <span><a @click="handlePreviewClick">预览</a></span>
    </div> -->

  </div>
</template>
<script>
import { GetElecBankReceipt } from '@/api/finance'
import waves from '@/directive/waves' // Waves directive
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { parseTime } from '@/utils/index'

export default {
  name: 'PaymentElectronicReceipt',
  components: { AdvancedSearch, CommonTable },
  directives: { waves },
  data() {
    return {
      tableKey: 0,
      listLoading: false, // 加载loading
      listQuery: {

      }, // 搜索条件
      list: [],
      total: 0,
      exportExcelFlag: false
    }
  },
  created() {

  },
  methods: {
    parseTime,
    checkPermissionByMeta,
    handleFilter() {
      // 1. 使用解构获取查询参数，让代码更整洁
      const { serial_no_erp, bursar_bill_no, company_name, trans_time } = this.listQuery

      // 2. 校验规则一：核心条件校验
      // 检查三个关键字段是否都为空
      if (!serial_no_erp && !bursar_bill_no && !company_name) {
        this.$message({
          message: '付款流水单号、付款申请单号或供应商，请至少填写一项。',
          type: 'warning'
        })
        return // 不满足条件，提前退出
      }

      // 3. 校验规则二：联动条件校验
      // 如果输入了供应商，则必须同时指定日期
      if (company_name && !trans_time) {
        this.$message({
          message: '按供应商查询时，必须指定日期。',
          type: 'warning'
        })
        return // 不满足条件，提前退出
      }

      // --- 所有校验通过后，才执行以下操作 ---

      // 4. 数据准备：格式化日期
      // 只要日期字段是一个有效的Date对象，就对其进行格式化
      if (trans_time instanceof Date) {
        this.listQuery.trans_time = parseTime(trans_time, '{y}-{m}-{d}')
      }

      // 5. 执行查询
      // 重置页码到第一页并发起API请求
      this.listQuery.page_no = 1
      this.getList()
    },

    // 获取列表
    getList() {
      this.listLoading = true
      GetElecBankReceipt({
        'DocModel': 'BankElectronicReceipt',
        'queryName': 'GetList',
        query: this.listQuery,
        'page_no': this.listQuery.page_no,
        'page_size': this.listQuery.page_size
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
        .finally(() => {
          this.listLoading = false
        })
    },

    downloadBase64(base64, fileName) {
      const binaryData = atob(base64)
      const bytes = new Uint8Array(binaryData.length)
      for (let i = 0; i < binaryData.length; i++) {
        bytes[i] = binaryData.charCodeAt(i)
      }
      const blob = new Blob([bytes.buffer], { type: 'application/pdf' }) // 注意这里的MIME类型已经改为PDF的类型
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = fileName
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    },

    previewBase64(base64) {
      const binaryData = atob(base64)
      const bytes = new Uint8Array(binaryData.length)
      for (let i = 0; i < binaryData.length; i++) {
        bytes[i] = binaryData.charCodeAt(i)
      }
      const blob = new Blob([bytes.buffer], { type: 'application/pdf' }) // 注意这里的MIME类型已经改为PDF的类型
      const url = URL.createObjectURL(blob)
      const pdfWindow = window.open('')
      pdfWindow.document.write(
        `<iframe width='100%' height='100%' src='${url}'></iframe>`
      )
    },

    handleDownloadClick() {
      if (this.list.length > 0 && this.list[0].pictureData) {
        this.downloadBase64(this.list[0].pictureData, this.list[0].billNo + '-' + parseTime(new Date(), '{y}-{m}-{d} {h}:{i}:{s}'))
      } else {
        this.$message({
          type: 'warning',
          message: '没有PDF数据!'
        })
      }
    },

    handlePreviewClick() {
      if (this.list.length > 0 && this.list[0].pictureData) {
        this.previewBase64(this.list[0].pictureData)
      } else {
        this.$message({
          type: 'warning',
          message: '没有PDF数据!'
        })
      }
    }

  }
}
</script>
<style scoped lang="scss">
.wth_300 {
  width: 300px;
}
.downLoad_btn{
  text-align: center;
  margin: 10px 0px;
  a{
    color: #6a59ec;
  }
}
.downLoad_btn a:hover {
  cursor: pointer;
  text-decoration: underline;  // 如果你想要鼠标悬停时出现下划线效果
}
.underline-link {
  text-decoration: underline;
  &:hover {
    text-decoration: underline;
  }
}
.ml-10 {
  margin-left: 10px;
}
.filter-container {
  position: relative;
}
.operation-guide {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 1;
}
</style>
