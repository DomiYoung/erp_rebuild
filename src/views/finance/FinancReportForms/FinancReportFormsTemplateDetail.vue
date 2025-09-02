<template>
  <div class="app-container">
    <div class="btn-wrapper">
      <el-button :loading="submitBtnLoading" type="primary" @click="handleSubmit">保存</el-button>
      <el-button @click="handleCancel">取消</el-button>
      <el-divider/>
    </div>
    <el-form ref="form" :model="formdata" :rules="rules" label-width="80px">
      <el-row>
        <el-col :span="6">
          <el-form-item label="模板名称" prop="template_name">
            <el-input v-trim v-model="formdata.template_name" placeholder="请输入模板名称" clearable/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="模板类型" prop="time_type">
            <el-select v-trim v-model="formdata.time_type" clearable filterable placeholder="请选择模板类型" style="width:100%;">
              <el-option v-for="item in baseInfo.nc_report_time_type" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="备注" prop="remark">
            <el-input v-trim v-model="formdata.remark" :rows="1" placeholder="请输入备注" clearable type="textarea"/>
          </el-form-item>
        </el-col>
      </el-row>
      <div class="container">
        <el-main>
          <el-table
            ref="table"
            :key="tableShow"
            :data="formdata.tableDataList"
            :height="height-50"
            :cell-class-name="changeClassName"
            :header-cell-class-name="changeHeaderCellClassName"
            class="table tableStyle2"
            row-key="guid"
            stripe
            default-expand-all
            @cell-click="handleCellClick"
            @header-click="hdandleHeaderClick"
          >
            <columnItem v-for="(item,index) in formdata.tableHeaderList" :key="index" :col="item" />
          </el-table>
        </el-main>
        <el-aside width="380px">
          <div :style="{'margin-left': '20px', 'max-height': height -50+'px'}">
            <el-card class="box-card">
              <div slot="header" class="clearfix">
                <span>基础设置</span>
              </div>
              <div>
                <el-form ref="configForm" :model="configFormData" :rules="configRules" label-width="80px" label-position="top">
                  <el-collapse v-trim v-if="clickType" v-model="activeNames">
                    <el-collapse-item name="1">
                      <template slot="title">
                        单元格属性
                        <i class="header-icon el-icon-info"></i>
                      </template>
                      <div>
                        <el-form-item label="单元格ID" prop="id">
                          <el-input v-trim v-model="configFormData.id" placeholder="系统自动生成" clearable disabled />
                        </el-form-item>
                        <el-form-item label="单元格名称" prop="label">
                          <el-input v-trim v-model="configFormData.label" placeholder="单元格名称" clearable @blur="handleSaveCellObj" />
                        </el-form-item>
                        <el-form-item label="数据来源" prop="data_from">
                          <el-select v-trim v-model="configFormData.data_from" clearable filterable placeholder="数据来源" style="width:100%;" @change="handleSaveCellObj">
                            <el-option v-for="item in baseInfo.nc_report_data_from" :key="item.value" :label="item.name" :value="item.value" />
                          </el-select>
                        </el-form-item>
                        <el-form-item v-if="configFormData.data_from==='text'" label="数据值" prop="formula">
                          <el-input v-trim v-model="configFormData.formula" placeholder="数据值" clearable @blur="handleSaveCellObj" />
                        </el-form-item>
                        <el-form-item v-if="configFormData.data_from==='ref_cell'" label="公式" prop="formula">
                          <el-input v-trim v-model="configFormData.formula" placeholder="公式" clearable @blur="handleSaveCellObj" />
                        </el-form-item>
                        <el-form-item v-if="configFormData.data_from==='data_source'" label="数据源获取" prop="formula">
                          <el-input v-trim v-model="configFormData.formula" type="textarea" placeholder="数据源获取" clearable @change="handleSaveCellObj" />
                          <span style="display: block;margin-top:10px;">
                            <DataSource v-if="configFormData.data_from==='data_source'" @getDataSource="getDataSource"/>
                          </span>
                        </el-form-item>

                        <el-form-item label="数据类型" prop="data_type">
                          <el-select v-trim v-model="configFormData.data_type" clearable filterable placeholder="数据类型" style="width:100%;" @change="handleSaveCellObj">
                            <el-option v-for="item in baseInfo.nc_report_data_type" :key="item.value" :label="item.name" :value="item.value" />
                          </el-select>
                        </el-form-item>
                        <el-form-item label="入参" prop="param">
                          <el-input v-trim v-model="configFormData.param" type="textarea" placeholder="入参" clearable @blur="handleSaveCellObj" />
                        </el-form-item>
                      </div>
                    </el-collapse-item>
                    <el-collapse-item name="2">
                      <template slot="title">
                        单元格样式
                        <i class="header-icon el-icon-info"></i>
                      </template>
                      <div>
                        <el-form-item label="背景色" prop="backgroud_color">
                          <el-color-picker v-trim v-model="configFormData.backgroud_color" @change="handleSaveCellObj"/>
                        </el-form-item>
                        <el-form-item label="文字颜色" prop="text_color">
                          <el-color-picker v-trim v-model="configFormData.text_color" @change="handleSaveCellObj"/>
                        </el-form-item>
                        <el-form-item label="是否加粗" prop="bold">
                          <el-radio-group v-trim v-model="configFormData.bold" @change="handleSaveCellObj">
                                <el-radio label="0">不加粗</el-radio>
                            <el-radio label="1">加粗</el-radio>
                          </el-radio-group>
                        </el-form-item>
                        <el-form-item label="是否合并" prop="merge_cell">
                          <el-radio-group v-trim v-model="configFormData.merge_cell" @change="handleSaveCellObj">
                            <el-radio label="0">不合并</el-radio>
                            <el-radio label="1">合并</el-radio>
                          </el-radio-group>
                        </el-form-item>
                      </div>
                    </el-collapse-item>
                  </el-collapse>
                </el-form>
              </div>
            </el-card>
          </div>
        </el-aside>
      </div>
    </el-form>
  </div>
</template>

<script>
import { SaveNcReportTemplateWithDynamic, GetTemplateExcel } from '@/api/finance'
import { GetBaseData } from '@/api/common'
import { mapState, mapMutations } from 'vuex'
import columnItem from './components/column-item'
import DataSource from '../TemConfList/components/DataSource'
import _ from 'lodash'
export default {
  name: 'FinancReportFormsTemplateDetail',
  components: { columnItem, DataSource },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    enterType: {
      type: String,
      default: 'create'
    }
  },
  mounted() {
    this.getInfo()
    this.initFormData(this.$route.query.template_id)
  },
  computed: mapState({
    financReportFormsTemplate: state => state.financReportFormsTemplate
  }),
  data() {
    return {
      listLoading: false,
      submitBtnLoading: false,
      formdata: {
        template_name: '',
        time_type: '',
        tableHeaderList: [],
        tableDataList: [],
        formula: ''
      },
      rules: {
        template_name: [{ required: true, message: '请填写模板名称', trigger: 'blur' }],
        time_type: [{ required: true, message: '请选择模板类型', trigger: 'change' }]
      },
      configFormData: {
        id: '', // 单元格id
        label: '名称',
        data_from: 'text', // 数据来源
        formula: '',
        data_type: 'string', // 数据类型
        bold: '0', // 是否加粗
        merge_cell: '0', // 是否合并
        backgroud_color: '#fff',
        text_color: '#000',
        param: ''
      },
      configRules: {},
      tableShow: true,
      activeNames: ['1', '2'],
      currentCellRowId: null,
      currentCellPrototype: '',
      timeTypeList: [],
      baseInfo: {},
      checkedRowData: {},
      currentHeaderCellPrototype: null,
      clickType: null,
      scrollTop: 0,
      scrollLeft: 0,
      tableDom: null
    }
  },
  watch: {
    formdata: {
      async handler(newVal, oldVal) {
        this.tableShow = false
        await this.$nextTick()
        this.$forceUpdate()
        setTimeout(() => {
          this.$refs.table.doLayout()
          this.addScrollEvent()
        })
        this.tableShow = true
      },
      immediate: true,
      deep: true
    },
    'configFormData.formula': {
      async handler(newVal, oldVal) {
        this.handleSaveCellObj()
      },
      deep: true
    },
    tableShow: {
      handler() {
        this.$nextTick(() => {
          setTimeout(() => {
            this.$refs.table.bodyWrapper.scrollTop = this.scrollTop
            this.$refs.table.bodyWrapper.scrollLeft = this.scrollLeft
            this.addScrollEvent()
          })
        })
      },
      immediate: false
    }
  },
  created() {
    // this.keepSave();
  },
  methods: {

    addScrollEvent() {
      this.tableDom = this.$refs.table.bodyWrapper
      this.tableDom.addEventListener('scroll', () => {
        this.scrollTop = this.tableDom.scrollTop
        this.scrollLeft = this.tableDom.scrollLeft
      })
    },
    getInfo() {
      GetBaseData({ codetypes: 'nc_report_time_type,nc_report_data_from,nc_report_data_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    initFormData(template_id) {
      if (!template_id) {
        const tableHeaderList = [{ prop: 'y0', label: '示例列', guid: 1 }]
        const tableDataList = [{ id: 1, guid: 1, y0: { label: '示例行' }}]
        this.setTableData({ tableHeaderList: tableHeaderList, tableDataList: tableDataList })
        this.$set(this.formdata, 'tableHeaderList', this.financReportFormsTemplate.tableHeaderList) // 获取表格头数据
        this.$set(this.formdata, 'tableDataList', this.financReportFormsTemplate.tableDataList) // 获取表格数据
      } else {
        // const template_id = this.$route.query.template_id
        GetTemplateExcel({ template_id: template_id }).then(res => {
          if (res.data.res_status_code == 0) {
            this.formdata = res.data.res_content
            this.formdata.tableHeaderList = this.formdata.template_excel_headers
            this.formdata.tableDataList = this.formdata.template_excel_rows
            this.setTableData({ tableHeaderList: this.formdata.template_excel_headers, tableDataList: this.formdata.template_excel_rows })
            this.setColumnIndex({ columnIndex: this.formdata.col_counts })
            console.log(this.formdata)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // 点击表格拷贝对象
    copyProperties(sourceObj, targetObj) { // sourceObj被拷贝对象
      for (const key in sourceObj) {
        if (Object.hasOwnProperty.call(sourceObj, key)) {
          const element = sourceObj[key]
          if (key !== 'id') {
            this.$set(targetObj, key, element)
          }
        }
      }
    },
    refreshTable() {
      // 使table重新渲染
      this.financReportFormsTemplate.tableHeaderList.push({})
      this.financReportFormsTemplate.tableHeaderList.pop()
      this.financReportFormsTemplate.tableDataList.push({})
      this.financReportFormsTemplate.tableDataList.pop()
    },
    // 保存单元格属性
    async handleSaveCellObj() {
      let list = []
      if (this.clickType === 'cell') {
        list = [...this.financReportFormsTemplate.tableDataList]
      } else {
        list = [...this.financReportFormsTemplate.tableHeaderList]
      }

      await this.$nextTick()
      while (list.length) {
        const tmp = list.shift()
        if (this.clickType === 'cell' && tmp.guid === this.checkedRowData.guid) {
          this.copyProperties(this.configFormData, tmp[this.currentCellPrototype])
          this.refreshTable()
          return
        } else if (this.clickType === 'headerCell' && tmp.prop === this.currentHeaderCellPrototype) {
          this.copyProperties(this.configFormData, tmp)
          this.refreshTable()
          return
        }

        if (this.clickType === 'cell') {
          list.push(...(tmp.children || []))
        } else if (this.clickType === 'headerCell') {
          list.push(...(tmp.head_children || []))
        }
      }
    },
    handleCellClick(row, column, cell, event) {
      this.clickType = 'cell'
      // 匹配选中cell，加class
      this.currentCellRowId = row.guid
      this.currentCellPrototype = column.property
      this.currentHeaderCellPrototype = null // 去掉表头选中样式
      this.checkedRowData = row
      this.tableShow = false
      // 点击cell给默认属性
      if (!row[column.property] || !row[column.property].data_from) { // cell没有属性，默认值给cell
        row[column.property] = {}
        this.configFormData = {
          id: '', // 单元格id
          label: '名称',
          data_from: 'text', // 数据来源
          formula: '',
          data_type: 'string', // 数据类型
          bold: '0', // 是否加粗
          merge_cell: '0', // 是否合并
          backgroud_color: '#fff',
          text_color: '#000',
          param: ''
        },
        this.copyProperties(this.configFormData, row[column.property])
      } else { // cell有属性，把cell属性给默认obj
        this.copyProperties(row[column.property], this.configFormData)
      }
      this.$nextTick(() => {
        this.$forceUpdate()
        this.tableShow = true
      })
    },
    async hdandleHeaderClick(column, event) {
      this.clickType = 'headerCell'
      this.currentCellPrototype = null
      this.currentCellRowId = null // 去掉表格选中样式
      this.currentHeaderCellPrototype = column.property

      const list = [...this.financReportFormsTemplate.tableHeaderList]
      this.tableShow = false
      await this.$nextTick()
      while (list.length) {
        const tmp = list.shift()

        if (tmp.prop === this.currentHeaderCellPrototype) {
          this.configFormData = {
            id: '', // 单元格id
            label: '名称',
            data_from: 'text', // 数据来源
            formula: '',
            data_type: 'string', // 数据类型
            bold: '0', // 是否加粗
            merge_cell: '0', // 是否合并
            backgroud_color: '#fff',
            text_color: '#000',
            param: ''
          }
          if (!tmp.data_from) { // cell没有属性，默认值给cell
            this.copyProperties(this.configFormData, tmp)
          } else { // cell有属性，把cell属性给默认obj
            this.copyProperties(tmp, this.configFormData)
          }
          this.tableShow = true
          return
        }
        list.push(...(tmp.head_children || []))
      }
    },
    // 选中单元格样式
    changeClassName({ row, column, rowIndex, columnIndex }) {
      if (column.property === this.currentCellPrototype && row.guid === this.currentCellRowId) {
        return 'selectedCellClass'
      } else {
        return ''
      }
    },
    // 选中表头单元格样式
    changeHeaderCellClassName({ row, column, rowIndex, columnIndex }) {
      if (column.property === this.currentHeaderCellPrototype) {
        return 'headerstyle2 selectedCellClass'
      } else {
        return 'headerstyle2'
      }
    },
    getDataSource(val) {
      const formula = this.configFormData.formula
      this.$set(this.configFormData, 'formula', `${formula}@${val}`)
    },
    handleSubmit() {
      console.info(JSON.stringify(this.formdata))
      const formdata = _.cloneDeep(this.formdata)
      formdata.template_excel_headers = formdata.tableHeaderList
      formdata.template_excel_rows = formdata.tableDataList
      delete formdata.tableHeaderList
      delete formdata.tableDataList
      this.$refs['form'].validate(valid => {
        if (valid) {
          this.submitBtnLoading = true
          SaveNcReportTemplateWithDynamic(formdata).then(res => {
            this.submitBtnLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              // this.handleBack();
              if (res.data.res_content) {
                this.editRoute(res.data.res_content)
                this.initFormData(res.data.res_content)
              }
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    editRoute(Id) {
      const route = Object.assign({}, this.$route)
      const linkStr = 'template_id=' + route.query.template_id
      const link = this.$route.fullPath.replace(linkStr, 'template_id=' + Id)
      console.log(link)
      route.query = {
        backPath: this.backPath,
        type: this.flagType,
        template_id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },
    handleCancel() {
      this.handleBack('cancel')
    },
    handleBack(type) {
      this.$router.push({
        name: 'temConfList',
        query: {
          t: type === 'cancel' ? this.$route.query.parent_t : +new Date()
        }
      })
    },
    keepSave() {
      setInterval(() => {
        this.handleSubmit()
      }, 1000 * 60 * 10)
    },
    ...mapMutations({
      setTableData: 'setTableData',
      setColumnIndex: 'setColumnIndex'
    })
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  width: 100%;
}
/deep/.el-table th .cell {
  width: 100%;
  // height: 100%;
}
/deep/.first-thead {
  width: 100%;
  height: 100%;
  position: relative;
}
.container {
  width: 100%;
  display: flex;
}
.btn {
  padding: 5px;
  cursor: pointer;
}
/deep/.selectedCellClass {
  border: 1px solid rgba(27, 204, 161, 1) !important;
  // background: rgba(27, 204, 161, 0.5) !important;
  box-sizing: border-box;
}

</style>
<style>
.el-table thead.is-group th {
  background: none;
}
.el-collapse-item__content {
  padding: 0;
}
.el-main {
  padding: 0;
}
</style>
