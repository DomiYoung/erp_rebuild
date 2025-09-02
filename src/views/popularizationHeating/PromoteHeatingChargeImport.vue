<template>
  <!-- 推广加热费用导入 -->
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.file_type" class="filter-item" clearable filterable style="width: 100px;" placeholder="数据类型" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.celeb_promote_heatFile_type" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-date-picker
            v-trim
            v-model="listQuery.upload_date_begin"
            type="date"
            clearable
            style="width: 150px;"
            class="filter-item"
            unlink-panels
            range-separator="-"
            format="yyyy-MM-dd "
            value-format="yyyy-MM-dd"
            placeholder="导入日期起"
            @keyup.enter.native="handleFilter"/>
          <el-date-picker
            v-trim
            v-model="listQuery.upload_date_end"
            type="date"
            clearable
            style="width: 150px;"
            class="filter-item"
            unlink-panels
            range-separator="-"
            format="yyyy-MM-dd "
            value-format="yyyy-MM-dd"
            placeholder="导入日期止"
            @keyup.enter.native="handleFilter"/>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves :loading="listLoading" class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves class="filter-item hasIcon-btn" type="primary" icon="el-icon-upload2" @click="handleUpload">推广加热费用导入</el-button>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="table"
      :total="total"
      :list="list"
      :list-query="listQuery"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :height="tableHeight + 'px'"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"/>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleDownload(activeTableRow)">
          <span>下载明细</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" title="导入" width="30%">
      <el-form ref="formPaper" :model="formPaper" :rules="rulesPaper" class="ruleFormPaper" label-position="right" label-width="110px">
        <el-form-item label="数据类型" prop="file_type">
          <el-select v-trim v-model="formPaper.file_type" class="w100" clearable filterable placeholder="请选择数据类型">
            <el-option v-for="item in baseInfo.celeb_promote_heatFile_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="导入文件" prop="file_path">
          <UploadFile v-if="dialogFormVisible" id="logo" :files="formPaper.file_path" :accepted-files="'.xlsx,.xls,.csv'" :max-files="1" :disabled="true" @changeFileName="changeFileName" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">关闭</el-button>
        <el-button :loading="uploadLoading" type="primary" @click="submitSave()">提交</el-button>
      </div>
    </el-dialog>
  </div>

</template>

<script>
import Api from '@/api/mediaPromotion/promoteHeatingChargeImport'
import {
  GetBaseData
} from '@/api/common'
import { deepClone, parseTime } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'PromoteHeatingChargeImport',
  components: {
    Contextmenu,
    CommonTable,
    AdvancedSearch,
    UploadFile
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {},
  data() {
    return {
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      total: 0,
      activeTableRow: {},
      fieldConf: {},
      slotProps: {},
      baseInfo: {},
      BASE_CDN_API: process.env.BASE_CDN_API,
      dialogFormVisible: false, //
      formPaper: {
        file_type: '',
        file_path: '',
        file_name: ''
      },
      rulesPaper: {
        file_type: [
          { required: true, message: '请选择数据类型', trigger: 'change' }
        ],
        file_path: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      uploadLoading: false
    }
  },
  computed: {},
  watch: {
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    this.getList()
  },

  destroyed() {},
  methods: {
    deepClone,
    parseTime,
    checkPermissionByMeta,

    getInfo() {
      GetBaseData({
        codetypes:
          'celeb_promote_heatFile_type'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.handleFilter()
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      Api.GetPromoteHeatCostFileInfo({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    },
    /**
     * @description: 导入
     * @param {*}
     * @return {*}
     */
    handleUpload() {
      this.dialogFormVisible = true
      this.$refs['formPaper'].resetFields()
    },
    // 下载明细
    handleDownload(row) {
      window.open(this.BASE_CDN_API + row.file_path)
    },
    changeFile(i) {
      this.formPaper.file_path = i
    },
    changeFileName(i) {
      this.formPaper.file_name = i
    },
    // 保存
    submitSave() {
      this.$refs['formPaper'].validate(valid => {
        if (valid) {
          this.uploadLoading = true
          Api.ImportHeatCost(this.formPaper).then(response => {
            if (+response.data.res_status_code === 0) {
              console.log(response)
              this.$message({
                type: 'success',
                message: '导入成功'
              })
              this.dialogFormVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
        this.uploadLoading = false
      })
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped></style>
