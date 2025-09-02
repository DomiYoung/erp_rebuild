<!--
 * @Descripttion: 模板配置明细
 * @Author: etong
 * @Date: 2021-11-16 11:36:37
 * @LastEditors: WangQi
 * @LastEditTime: 2022-04-02 17:15:32
-->
<template>
  <div v-loading="loading">
    <!-- :slot-del-ids="[1,2]" -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :detail_list="detail_list"
      :slot-del-ids="slotDelIds"
      :custom-back-path="backPath"
      module-prop="nc"
      doc-model-prop="BillUploadRuleList"
      @getDocumentPageListData="getDocumentPageListData"
      @getDocumentByIdData="getDocumentByIdData"
      @handleInitCb="handleInitCb"
    >
      <template slot="formTopLeftBtnSlots">
        <el-button
          size="mini"
          class="hasIcon-btn color333"
          type="default"
          icon="el-icon-back"
          @click="handleCloseCurrentPage">返回</el-button>
        <el-button
          v-if="+flagType == 3"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="handleCopy">复制</el-button>
        <el-button
          v-if="+flagType == 3&&formdata.inuse==0"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="handleEdit">编辑</el-button>
        <el-button
          v-if="+flagType !== 3"
          :loading="submitLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="saveSubmit">保存</el-button>

      </template>
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" class="topSelectArea" label-width="100px">
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="平台" prop="platform">
                <el-select v-trim v-model="formdata.platform" :disabled="+flagType !=1" class="filter-item w100" clearable placeholder="选择平台" @change="handleChangePlatForm($event,'edit')">
                  <el-option v-for="item in baseInfo.nc_billupload_platform" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="sheet名称" prop="sheet_name">
                <el-select v-trim v-model="formdata.sheet_name" :disabled="+flagType !=1" class="filter-item w100" clearable placeholder="选择sheet名称">
                  <el-option v-for="item in sheet_name_list" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="备注" prop="remark">
                <el-input v-trim v-model="formdata.remark" :disabled="+flagType == 3" :row="3" type="textarea" clearable />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <el-row v-if="+flagType!=3 " class="import-opr-container">
          <el-row>
            <el-col :span="14">
              <el-button
                v-waves
                :disabled="!multipleSelection.length"
                class="filter-item"
                round
                type="default"
                icon="el-icon-close"
                @click="handleRemove"
              >删除
                <span
                  v-if="multipleSelection.length"
                >( {{ multipleSelection.length }} )</span
                >
              </el-button>
            </el-col>
            <el-col :span="10" class="text-right">
              <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddConfig">新增</el-button>
            </el-col>
          </el-row>
        </el-row>
      </template>
      <template slot="tableItemsSlots">
        <el-form ref="tableSlots" :model="addJsonForm" :show-message="false" label-width="0px">
          <CommonTable
            ref="commonTable"
            :list="addJsonForm.params"
            :total="total"
            :field-conf="detailsFieldConf"
            :list-loading="detailsListLoading"
            :selection="+flagType != 3"
            :cell-class-name="cellClassName"
            :table-class-name="+flagType==3?'tableStyle2':'tableStyle3'"
            @getSelectionData="getSelectionData">
            <template slot-scope="scope" slot="field">
              <span v-if="+flagType==3">{{ scope.row.field }}</span>
              <el-form-item
                v-else
                :prop="'params.' + scope.index + '.field'"
                :rules="addJsonForm.addJsonRules.field">
                <el-input v-trim v-model="scope.row.field" clearable size="mini" class="w100" @focus="focus($event)" />
              </el-form-item>
            </template>
            <template slot-scope="scope" slot="sign">
              <span v-if="+flagType==3">{{ scope.row.sign }}</span>
              <el-form-item
                v-else
                :prop="'params.' + scope.index + '.sign'"
                :rules="addJsonForm.addJsonRules.sign">
                <el-select v-trim v-model="scope.row.sign" class="w100" clearable placeholder="请选择" style="width:100%;">
                  <el-option v-for="item in sign_list" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </template>
            <template slot-scope="scope" slot="save_type">
              <span v-if="+flagType==3">{{ scope.row.save_name }}</span>
              <el-form-item
                v-else
                :prop="'params.' + scope.index + '.save_type'"
                :rules="addJsonForm.addJsonRules.save_type">
                <el-select v-trim v-model="scope.row.save_type" class="w100" clearable placeholder="请选择" style="width:100%;">
                  <el-option v-for="item in baseInfoInt.save_type" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </template>
          </CommonTable>
        </el-form>
      </template>
    </CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
import { GetBaseData, GetBaseDataInt } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, number_format, deepClone } from '@/utils/index'

export default {
  name: 'BillUploadRuleDetail',
  components: {
    CommonPage,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      flagType: this.$route.query.type,
      formdata: {

      },
      detailId: 0,
      baseInfo: {},
      baseInfoInt: {},
      loading: false,
      detail_list: [],
      multipleSelection: [],
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除id
      filter_lists: [],
      filter_query: {},
      failList: [],
      detailsFieldConf: {
        function_method: 'BillUploadRuleDetailQueryListByPage'
      },
      detailsListLoading: false,
      dialogDetailVisible: false,
      total: 0,
      rules: {
        platform: [{ required: true, message: '请选择平台', trigger: ['blur', 'change'] }],
        sheet_name: [{ required: true, message: '请选择sheet名称', trigger: ['blur', 'change'] }]
      },
      addJsonForm: {
        addJsonRules: {
          field: [{ required: true, message: '', trigger: ['blur', 'change'] }],
          sign: [{ required: true, message: '', trigger: 'change' }],
          save_type: [{ required: true, message: '', trigger: 'change' }]
        }
      },
      sheet_name_list: [],
      sign_list: [
        { value: 1, name: 1 },
        { value: -1, name: -1 }
      ],
      submitLoading: false,
      backPath: '/nc/commonList/toolBox/BillUploadRuleList'
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    parseTime,
    number_format,
    async getInfo() {
      await GetBaseData({
        codetypes:
          'nc_billupload_platform'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await GetBaseDataInt({
        codetypes:
          'save_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfoInt = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getDocumentPageListData(data) {
      if (data && this.flagType > 1) {
        this.detailsListLoading = true
        this.$set(this.addJsonForm, 'params', data.list)
        this.closeLoading()
      }
    },
    getDocumentByIdData(data) {
      if (data && this.flagType > 1) {
        this.loading = true
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
        this.detailId = this.formdata.id
        if (this.flagType == 2) this.handleChangePlatForm(this.formdata.platform)
        this.closeLoading()
      }
    },
    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.addJsonForm, 'params', [])
        data.formValue = this.formdata
      }
    },
    closeLoading() {
      this.$nextTick(() => {
        this.loading = !this.formdata.id && !this.addJsonForm.params
        this.detailsListLoading = !this.addJsonForm.params
      })
    },
    // 明细列表
    getSelectionData(data) {
      this.multipleSelection = data
    },
    // 获取sheet下拉列表
    handleChangePlatForm(val, type) {
      if (type) this.$set(this.formdata, 'sheet_name', '')
      const codetype = val + '_platform_sheetname_relationship'
      GetBaseData({ codetypes: codetype }).then(response => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'sheet_name_list', response.data.res_content[codetype])
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 新增
    handleAddConfig() {
      this.addJsonForm.params.push({
        field: '',
        sign: '',
        save_type: ''
      })
    },
    /**
     * @description: 页面假删除
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      this.addJsonForm.params.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },
    listRowDel(indexList) {
      const _list = deepClone(this.addJsonForm.params)
      if (_list.length <= 0) {
        return
      }
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const newArr = []
          _list.forEach((item, index) => {
            if (indexList.indexOf(index) < 0) {
              newArr.push(item)
            } else {
              if (item.id && this.flagType == 2) {
                this.deleteIds.push(item.id)
              }
            }
          })
          this.slotDelIds = this.deleteIds.join(',')
          this.$set(this.addJsonForm, 'params', [])
          this.$set(this.addJsonForm, 'params', newArr)
          this.$refs.commonTable.tableclearSelection()
          this.$refs.formSlots.clearValidate()
        })
        .catch(() => {

        })
    },
    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (this.flagType < 3 && (
        column.property === 'field' || column.property === 'sign' || column.property === 'save_type'
      )) {
        return 'inputCell'
      }
    },

    // 表单校验
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate(valid => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.formdata)
            if (+this.flagType === 4)testFormDataCp.id = 0 // 复制时主表id为0
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表单校验不通过'
            })
            this.$message.error('表格校验不通过')
          }
        })
      })
    },
    // 表格校验
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate(valid => {
          if (valid) {
            const tableList = [...this.addJsonForm['params']]
            if (tableList && tableList.length > 0) {
              if (+this.flagType === 4) { tableList.forEach((item) => { item.id = 0 }) } // 复制时明细列表id为0
            } else {
              reject({
                valid: false,
                message: '请至少选择保存一条明细数据'
              })
              this.$message.error('请至少选择保存一条明细数据')
            }
            const testTableDataCp = Object.assign([], tableList)
            resolve({
              type: 'table',
              valid,
              tableData: testTableDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表格校验不通过'
            })
            this.$message.error('表格校验不通过')
          }
        })
      })
    },
    // 编辑
    handleEdit() {
      const formInstance = this.$refs['commonPage']
      formInstance.toEdit()
      this.flagType = this.$route.query.type
    },
    // 关闭页面
    handleCloseCurrentPage() {
      this.$refs['commonPage'].closeCurrentPage()
    },
    // 复制
    handleCopy() {
      const { path, query: { id, backPath }} = this.$route
      this.$router.push({
        path,
        query: {
          id,
          type: '4',
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath
        }
      })
    },
    saveSubmit() {
      const formInstance = this.$refs['commonPage']
      this.submitLoading = true
      formInstance.onSubmit({
        successFn: this.handleCloseCurrentPage
      })
      setTimeout(() => {
        this.submitLoading = false
      }, 3000)
    }

  }
}
</script>
<style lang='scss' scoped>
/deep/.tableStyle3 {
  th:first-child .cell span{
    padding: 0;
  }
  .el-table__cell:first-child .cell{
    padding-left: 5px !important;
  }
}
</style>

