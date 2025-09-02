<template>
  <div class="app-container">
    <el-card v-loading="listLoading" shadow="never" :body-style="{ padding: '8px' }" style="margin-bottom:10px;">
      <div class="flex_between_start">
        <div>
          {{ formdata.report_name }}
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
        </div>
        <div>
          <el-button-group style="margin-left: 12px;">
            <el-button :disabled="btnPrev?false:true" size="mini" :class="[ btnPrev ? 'coloraaa' : 'colorda', 'special-mini-button' ]" @click="handleArrowUp">
              <el-tooltip class="item" :content="btnPrev?'[快捷键 ←] 上一个':'没有了'" effect="dark" placement="top-start">
                <i :class="['el-icon-arrow-left','fz-ll', btnPrev ? 'coloraaa' : 'colorda']"></i>
              </el-tooltip>
            </el-button>
            <el-button :disabled="btnNext?false:true" size="mini" :class="[ btnNext ? 'coloraaa' : 'colorda', 'special-mini-button' ]" @click="handleArrowDown">
              <el-tooltip class="item" :content="btnNext?'下一个 [快捷键→]':'没有了'" effect="dark" placement="top-start">
                <i :class="['el-icon-arrow-right','fz-ll', btnNext ? 'coloraaa' : 'colorda']"></i>
              </el-tooltip>
            </el-button>
          </el-button-group>
        </div>
      </div>
    </el-card>
    <el-table id="table" ref="table" :key="tableKey" :data="formdata.excel_rows" :height="height-50" row-key="id" default-expand-all highlight-current-row class="table tableStyle2" :cell-style="cellStyle" header-cell-class-name="headerstyle2" :span-method="objectSpanMethod">
      <ReportFormsColumn v-for="(item,index) in formdata.excel_headers" :key="index" :col="item" />
    </el-table>
  </div>
</template>

<script>
import { GetReportById } from '@/api/finance'
import XLSX from 'xlsx'
import FileSaver from 'file-saver'
import ReportFormsColumn from './components/ReportFormsColumn'
import AdvancedSearch from '@/components/AdvancedSearch';
import waves from '@/directive/waves';
export default {
  name: 'FinancReportFormsDetail',
  components: { AdvancedSearch, ReportFormsColumn },
  directives: {
    waves
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data () {
    return {
      listLoading: false,
      tableKey: Math.random(),
      spanArr: [], // 合并数
      pos: 0, // spanArr索引
      formdata: {
        excel_headers: [],
        excel_rows: [],
      },
      detailId: '',
      btnNext: false,
      btnPrev: false,
    }
  },
  mounted() {
    this.detailId = this.$route.query.report_id;
    this.getDetail(this.detailId);
  },
  methods: {
    clearQuery() {},
    getDetail(id, offset = 0) {
      this.listLoading = true
      GetReportById({ id: id, offset }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content
          // this.btnNext = res.data.res_content.enable_forward;
          // this.btnPrev = res.data.res_content.enable_backforward;
          // this.detailId = res.data.res_content.id;
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    cellStyle({ row, column, rowIndex, columnIndex }) {
      return `color: ${row[column.property].text_color ? row[column.property].text_color:'#000'};background: ${row[column.property].backgroud_color ? row[column.property].backgroud_color:'#fff'};fontWeight: ${row[column.property].bold == '1' ? 600 : 500}`
    },
    handleDownload() {
      var wb = XLSX.utils.table_to_book(document.querySelector('#table'), { raw: true })
      var wbout = XLSX.write(wb, {
        bookType: 'xlsx',
        bookSST: true,
        type: 'array'
      })
      try {
        const time = new Date().getTime()
        FileSaver.saveAs(
          new Blob([wbout], { type: 'application/octet-stream' }),
          `${this.formdata.report_name + this.formdata.report_sequence_no}.xlsx`
        )
      } catch (e) {
        if (typeof console !== 'undefined') console.log(e, wbout)
      }
      return wbout
    },
    getSpanArr(data) {
      // let data = list.flat(Infinity);
      for (let i = 0; i < data.length; i++) {
        const element = data[i]
        const prop = this.formdata.template_excel_headers[0].prop
        if (i === 0) {
          this.spanArr.push(1)
          this.pos = 0
        } else {
          if (element[prop].merge_cell == '1' && element[prop].value == data[i - 1][prop].value) {
            this.spanArr[this.pos] += 1
            this.spanArr.push(0)
          } else {
            this.spanArr.push(1)
            this.pos = i
          }
        }
      }
    },
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      return
      const _row = this.spanArr[rowIndex]
      const _col = _row > 0 ? 1 : 0
      console.log(`rowspan:${_row} colspan:${_col}`)
      return {
        // [0,0] 表示这一行不显示， [2,1]表示行的合并数
        rowspan: _row,
        colspan: _col
      }
    },
    handleArrowUp() {
      if (!this.btnPrev) {
        return this.$message({
          type: 'error',
          message: '没有上一条了'
        })
      }
      this.getDetail(this.detailId, -1)
    },
    handleArrowDown() {
      if (!this.btnNext) {
        return this.$message({
          type: 'error',
          message: '没有下一条了'
        })
      }
      this.getDetail(this.detailId, 1)
    }
  }
}
</script>

<style lang="scss" scoped>
/deep/.el-table thead th {
  background: #fff;
  padding: 0 !important;
  // height: auto !important;
}
/deep/.el-table th > .cell {
  padding: 0 !important;
  height: 100%;
}
</style>
