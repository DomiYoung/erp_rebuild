<template>
  <div class="app-container">
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :slot-del-ids="slotDelIds"
      :detail_lists="detail_list"
      doc-model-prop="GeneralUploadMap"
      custom-back-path="/bsc/commonList/toolBox/GeneralUploadMap"
      @getDocumentByIdData="getDocumentByIdData"
      @submitErrorCbData="submitErrorCbData"
    >
      <template slot="formTopLeftBtnSlots">
        <el-button
          size="mini"
          class="hasIcon-btn color333"
          type="default"
          icon="el-icon-back"
          @click="handleCloseCurrentPage">返回</el-button>
        <el-button
          v-if="+flagType == 3 "
          icon="el-icon-edit"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="handleEdit">去编辑</el-button>
        <el-button
          v-if="+flagType !== 3"
          :loading="submitLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="saveSubmit">保存</el-button>
      </template>
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" class="topSelectArea" label-width="100px" label-position="right">
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="模板名称" prop="template_id">
                <el-select
                  v-trim
                  v-model="formdata.template_id"
                  :remote-method="getTemplateInfoForCurrentUser"
                  :disabled="+flagType!==1"
                  class="filter-item w100"
                  filterable
                  clearable
                  remote
                  placeholder="请选择模板"
                  @change="handleQueryTemplateChange"
                >
                  <el-option
                    v-for="item in configList"
                    :key="item.template_id"
                    :label="item.template_name"
                    :value="item.template_id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="保存的表名" prop="table_name">
                <el-input v-trim :disabled="+flagType==3" v-model="formdata.table_name" clearable placeholder="请输入保存的表名" class="w100" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="唯一key的处理方式" prop="unique_process_mode" label-width="180px" >
                <el-select
                  v-trim
                  :disabled="+flagType==3"
                  v-model="formdata.unique_process_mode"
                  class="filter-item w100"
                  placeholder="选择"
                >
                  <el-option
                    v-for="item in uniqueList"
                    :key="item.value_int"
                    :label="item.name"
                    :value="item.value_int"
                  />
                </el-select>
            </el-form-item></el-col>
          </el-row>
        </el-form>
        <el-row class="import-opr-container">
          <el-row v-if="+flagType !== 3">
            <el-col :span="14">
              <el-button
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
              <el-button class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddConfig">新增</el-button>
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
            :list-loading="detailsListLoading"
            :field-conf="detailsFieldConf"
            :selection="+flagType!==3"
            :field-conf-method="detailsFieldConf.function_method"
            @getSelectionData="getSelectionData"
            @refresh="getDetailList"
          >
            <template slot="source_field" slot-scope="scope">
              <span v-if="+flagType===3 ">{{ scope.row.source_field }}</span>
              <el-form-item v-else :prop="'params.' + scope.index + '.source_field'" :rules="addJsonForm.addJsonRules.source_field">
                <el-input v-trim v-model="scope.row.source_field" clearable placeholder="请输入源字段名" class="w100" />
              </el-form-item>
            </template>
            <template slot="table_field" slot-scope="scope">
              <span v-if="+flagType===3 ">{{ scope.row.table_field }}</span>
              <el-form-item v-else :prop="'params.' + scope.index + '.table_field'" :rules="addJsonForm.addJsonRules.table_field">
                <el-input v-model.trim="scope.row.table_field" clearable placeholder="请输入保存的字段名" class="w100" />
              </el-form-item>
            </template>
            <template slot="is_unique" slot-scope="scope" :rules="addJsonForm.addJsonRules.is_unique">
              <span v-if="+flagType===3 ">{{ scope.row.is_unique ? '是' : '否' }}</span>
              <el-form-item v-else :prop="'params.'+scope.index+'.is_unique'">
                <el-select
                  v-trim
                  v-model="scope.row.is_unique"
                  class="filter-item w100"
                  placeholder="选择">
                  <el-option
                    v-for="item in is_uniqueList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </template>
          </CommonTable>
        </el-form>
      </template>
  </commonpage></div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
import {
  GetTemplateInfoForCurrentUser
} from '@/api/toolBox/GeneralFileUpload'
import {
  GetBaseDataByCodetype
} from '@/api/common'
import { GetList } from '@/api/toolBox/generalUploadMapDetail'
import { deepClone } from '@/utils/index'
export default {
  name: 'GeneralUploadMapDetail',
  components: {
    CommonPage,
    CommonTable
  },
  data() {
    return {
      formdata: {
        unique_process_mode: 0
      },
      submitLoading: false,
      detailsListLoading: false,
      multipleSelection: [],
      detail_list: [],
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除id
      uniqueList: [],
      is_uniqueList: [
        {
          name: '否',
          value: 0
        },
        {
          name: '是',
          value: 1
        }
      ],
      rules: {
        table_name: [{
          required: true,
          message: '保存的表名不能为空',
          trigger: ['change', 'blur']
        }],
        template_id: [{
          required: true,
          message: '模板名称不能为空',
          trigger: ['change', 'blur']
        }],
        id: [{
          required: true,
          message: '唯一key的处理方式不能为空',
          trigger: ['change', 'blur']
        }]
      },
      addJsonForm: {
        params: [],
        addJsonRules: {
          source_field: [
            { required: true, message: '', trigger: ['blur', 'change'] }
          ],
          table_field: [
            { required: true, message: '', trigger: ['blur', 'change'] }
          ],
          is_unique: [
            { required: true, message: '', trigger: ['blur', 'change'] }
          ]
        }
      },
      flagType: this.$route.query.type,
      detailsFieldConf: {
        function_method: 'GeneralUploadMap'
      },
      total: 0,
      configList: []
    }
  },
  created() {
    this.getInit()
  },
  methods: {
    /**
     * @description: 获取详情页面数据
     * @param {type}
     * @return {type}
     */
    getInit() {
      // 获取模板名称
      this.getTemplateInfoForCurrentUser()
      // 获取唯一key值
      this.GetBaseDataInt()
      // 详情获取明细列表
      if (+this.flagType !== 1) {
        const params = {
          docModel: 'GeneralUploadMap',
          queryName: 'GetDetailListById',
          query: {
            id: +this.$route.query.id
          }
        }
        this.getTemplateList(params)
      }
    },
    /**
     * @description: 获取唯一key值
     * @param {type}
     * @return {type} uniqueList 下拉数组
     */
    GetBaseDataInt() {
      GetBaseDataByCodetype({ codetype: 'general_upload_map_unique_process_mode' }).then(res => {
        if (res.data.res_status_code === '0') {
          this.uniqueList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 远程搜索模板
     * @param {*} query
     * @return {*}
     */
    getTemplateInfoForCurrentUser(query) {
      GetTemplateInfoForCurrentUser({ template_name: query }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.configList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 搜索模板改变
     * @param {type}
     * @return {type}
     */
    handleQueryTemplateChange(val) {
      if (!val) {
        this.getTemplateInfoForCurrentUser()
        this.formdata.template_id = ''
        return
      }
      this.$set(this.formdata, 'template_id', val)
      // 获取模板的源字段数据
      const params = {
        docModel: 'GeneralUploadMap',
        queryName: 'GetTemplateColumnList',
        query: {
          template_id: val
        }
      }
      this.getTemplateList(params)
    },
    /**
     * @description: 获取源字段列表数据
     * @param {type}
     * @return {type}
     */
    getTemplateList(params) {
      GetList(params).then(response => {
        if (+response.data.res_status_code === 0) {
          const array = response.data.res_content
          array.map((item) => { item['is_unique'] = item.is_unique || 0 })
          this.$set(this.addJsonForm, 'params', array)
        }
      })
    },
    /**
     * @description: 源字段列表勾选
     * @param {type}
     * @return {type}
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },
    /**
     * @description: 翻页后刷新列表页
     * @param {type}
     * @return {type}
     */
    getDetailList(data) {
      const formInstance = this.$refs['commonPage']
      formInstance && formInstance.getList(data)
    },
    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && this.flagType > 1) {
        this.loading = true
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
      }
    },
    /**
     * @description: 保存接口
     * @param {type}
     * @return {type}
     */
    saveSubmit() {
      this.submitLoading = true
      // 表单校验
      Promise.all([this.slotsFormValidate(), this.slotsTableValidate()]).then((res) => {
        const formInstance = this.$refs['commonPage']
        this.submitLoading = true
        formInstance.onSubmit({})
      }).catch(err => {
        return err
      })
      setTimeout(() => {
        this.submitLoading = false
      }, 3000)
    },
    /**
     * @description: formSlots表单校验
     * @param {type}
     * @return {type}
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate(valid => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.formdata)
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
            this.$message.error('表单校验不通过')
          }
        })
      })
    },
    /**
     * @description: tableSlots表格校验
     * @param {type}
     * @return {type}
     */
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate(valid => {
          if (valid) {
            const tableList = [...this.addJsonForm['params']]
            const testTableDataCp = []
            if (tableList && tableList.length > 0) {
              tableList.forEach(element => {
                testTableDataCp.push({
                  id: element.id || '0',
                  master_id: element.master_id || '0',
                  source_field: element.source_field,
                  table_field: element.table_field,
                  is_unique: element.is_unique,
                  update_time: element.update_time,
                  update_user_id: element.update_user_id
                })
              })
            } else {
              reject({
                valid: false,
                message: '请至少选择保存一条明细数据'
              })
              this.$message.error('请至少填写一条明细数据')
            }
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
    /**
     * @description: 去编辑
     * @param {type}
     * @return {type}
     */
    handleEdit() {
      const formInstance = this.$refs['commonPage']
      formInstance.toEdit()
      this.flagType = this.$route.query.type
    },
    /**
     * @description: 返回
     * @param {type}
     * @return {type}
     */
    handleCloseCurrentPage() {
      this.$refs['commonPage'].closeCurrentPage()
    },
    /**
     * @description: 明细的新增按钮
     * @param {type}
     * @return {type}
     */
    handleAddConfig() {
      const obj = {
        table_field: '',
        source_field: '',
        is_unique: 0
      }
      this.addJsonForm.params.push(obj)
    },
    /**
     * @description: 明细的删除按钮
     * @param {type}
     * @return {type}
     */
    handleRemove() {
      this.addJsonForm.params.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },
    /**
     * @description: 删除判断
     * @param {type}
     * @return {type}
     */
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
              if (item.id) {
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
    submitErrorCbData(data) {
      this.submitLoading = false
    }
  }
}
</script>
<style lang='scss' scoped>
/deep/ {
  .el-table tr td .cell .el-form-item--mini.el-form-item{
    margin-bottom: 0;
  }
}
</style>
