<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      :slot-del-ids="slotDelIds"
      :detail_lists="formdata.detail_list"
      custom-back-path="/sales/commonList/priceSystem/SalesSuggestRetailPrice"
      @getFilesListData="getFilesListData"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <!-- 表单插槽：因为存在级联搜索 -->
      <template slot="formItemsSlots">
        <FormItemCom ref="formItemCom" action-type="SalesRetailPrice" :form-data="transferObject" />
      </template>
      <template slot="tableItemsSlots">
        <el-row v-if="flagType !== 3" class="mg_bom_10">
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
              >( {{ multipleSelection.length }} )</span>
            </el-button>
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="referenceDocuments()"
            >添加</el-button>
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="importData()"
            >导入</el-button>
          </el-col>
        </el-row>
        <el-form
          ref="tableSlots"
          :model="formdata"
          :show-message="false"
          :rules="rules"
          label-width="0px"
        >
          <CommonTable
            ref="table"
            :height="400"
            :list="formdata.detail_list"
            :total="0"
            :is-show-index="true"
            :list-loading="listLoading"
            :selection="flagType !== 3"
            field-conf-method="GetSuggestRetailPriceAddEdit"
            @getSelectionData="getSelectionData"
            @refresh="getList"
          >
            <!-- 系统余额 -->
            <template slot="recommended_retail_price" slot-scope="scope">
              <div v-if="flagType === 3">
                <span class="blue">{{ amountFormat(scope.row.recommended_retail_price) }}</span><br />
                <span v-if="scope.row.prev_recommended_retail_price" class="decoration">{{ amountFormat(scope.row.prev_recommended_retail_price) }}</span>
              </div>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.recommended_retail_price'"
                :rules="rules.recommended_retail_price"
              >
                <el-input
                  v-model="scope.row.recommended_retail_price"
                  v-trim
                  placeholder="请输入"
                  onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')"
                  class="text-right w100"
                  size="mini"
                />
              </el-form-item>
            </template>
            <!-- 币种 -->
            <template slot="currency_name" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.currency_name
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.currency_code'"
                :rules="rules.currency_code"
              >
                <el-select
                  v-model="scope.row.currency_code"
                  :controls="false"
                  class="text-right w100"
                  placeholder="请选择"
                  size="mini"
                >
                  <el-option
                    v-for="item in baseInfo.currency"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </template>
            <!-- 备注 -->
            <template slot="remark" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.remark
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.remark'"
                :rules="rules.remark"
              >
                <el-input
                  v-model="scope.row.remark"
                  v-trim
                  class="text-right w100"
                  size="mini"
                  type="textarea"
                  maxlength="200"
                  placeholder="请输入"
                  clearable
                  autosize
                />
              </el-form-item>
            </template>
          </CommonTable>
        </el-form>
      </template>
    </CommonPage>
    <MultipleSelectPop
      ref="MultipleSelectPop"
      :dialog-title="'选择货品'"
      :search-fields="searchFields"
      :api-config="apiConfig"
      :base-data-types="baseDataTypes"
      :initial-query="initialQuery"
      @select="selectHandle"
    />
    <!-- 导入模态框 -->
    <UploadTemplate
      ref="uploadTemplate"
      :template-code="templateCode"
      @submitFile="submitFile"
    />
  </div>
</template>
<script>
import { amountFormat, deepClone } from '@/utils/index'
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { ImportGoods } from '@/api/priceSystem'
// 选择弹框
import MultipleSelectPop from '@/components/MultipleSelectPop/index.vue'
import FormItemCom from '@/views/priceSystem/components/FormItemCom.vue'
// 上传模板
import UploadTemplate from '@/components/UploadTemplate'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    CommonTable,
    FormItemCom,
    MultipleSelectPop,
    UploadTemplate
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  data() {
    return {
      formdata: {
        'detail_list': [],
        'status': '',
        'delete_ids': ''
      },
      multipleSelection: [],
      subjectOrCustomersList: [],
      pickerOptions: '',
      module: 'sales',
      docModel: 'SalesSuggestRetailPrice',
      flagType: +this.$route.query.type,
      baseInfo: {},
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除i
      type: '',
      rules: {
        recommended_retail_price: [{ required: true, message: '请输入金额', trigger: 'blur' }]
      },
      searchFields: [
        { prop: 'brand_code', label: '品牌', type: 'select', remote: true, remoteMethod: 'GetBrandListForRemote', remoteList: 'brandList' },
        { prop: 'wdt_goods_no', label: '货品编码', type: 'input', remote: false, disabled: false },
        { prop: 'goods_name', label: '货品名称', type: 'input', remote: false, disabled: false },
        { prop: 'spu_no', label: 'SPU编码', type: 'input', remote: false, disabled: false },
        { prop: 'spu_name', label: 'SPU名称', type: 'input', remote: false, disabled: false },
        { prop: 'goods_stage', label: '货品阶段', type: 'select', remote: false, disabled: false, codeType: 'goods_stage' }
      ],
      apiConfig: {
        module: 'sales',
        docModel: 'SalesSuggestRetailPrice',
        queryName: 'GetSuggestRetailPriceChooseGoods'
      },
      baseDataTypes: 'goods_stage',
      initialQuery: {},
      templateCode: 'SuggestRetailPrice',
      transferObject: {}
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    amountFormat,
    deepClone,

    /**
     * @description: 表格多选
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    async getList() {
      // 获取品牌数据
      const params = {
        module: 'sales',
        docModel: 'SalesSuggestRetailPrice',
        queryName: 'GetSuggestRetailPriceAddEdit',
        query: {
          id: this.$route.query.id
        },
        page_no: 1,
        page_size: 999
      }
      const res = await this.GetPageList(params)
      if (res) {
        // 复制的时候，初始化行状态
        if (this.flagType === 4) {
          res.forEach((item) => {
            item.status_name = ''
          })
        }
        this.$set(this.formdata, 'detail_list', res)
      }
    },

    /**
     * @description: 提醒框切换导致的明细表删除，需要记录ids
     * @param {type}
     * @return {type}
     */
    deleteldHandle() {
      const status = this.formdata.detail_list.every((v) => v.id === 0)
      if (!status && this.flagType === 2) {
        this.deleteIds = []
        this.formdata.detail_list.forEach((element) => {
          if (element.id !== 0) {
            this.deleteIds.push(element.id)
          }
        })
        this.slotDelIds = this.deleteIds.join(',')
      }
    },

    /**
     * @description: 上传文件处理
     * @param {type}
     * @return {type}
     */
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
      this.$refs.formSlots.validateField('file_list')
    },

    /**
     * @description: 基础数据源下拉数据
     * @param {type}
     * @return {type}
     */
    async getInfo() {
      // 获取下拉数据元
      this.baseInfo = await this.fetchBaseInfo('currency')
    },

    /**
     * @description: 选中输入框内容
     * @param {*} i
     * @return {*}
     */
    focus(event) {
      event.currentTarget.select()
    },

    /* @description: 导入确定按钮
     * @param {*} file_path
     * @return {*}
     */
    submitFile(file_path) {
      ImportGoods({ file_path }).then((res) => {
        if (res.data.res_status_code === '0') {
          const { res_content } = res.data
          // 1. 将原数组的id获取，形成ids
          const ids = this.formdata.detail_list.map((item) => item.id)
          this.slotDelIds = ids.join(',')
          // 2. 将res_content的id获取，形成ids

          const list = deepClone(res_content)
          if (list) {
            this.selectHandle(list, 'upload')
            this.$refs.uploadTemplate.handleClose()
          }
        } else {
          const { res_content } = res.data
          if (!res_content) return this.$message.error(res.data.res_message)
          const html = '<sapn>' + res_content.map((item) => item.type_name).join('<br/>') + '</span>'
          this.$message.error({
            dangerouslyUseHTMLString: true,
            message: html
          })
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        }
      })
    },

    /**
     * @description: 引用货品选择确认弹框
     * @param {*} query
     * @return {*}
     */
    selectHandle(data, type) {
      // 循环处理，如果currency_code为空，赋值默认值 CNY currency_name=人民币
      data.forEach((item) => {
        if (!item.currency_code) {
          item.currency_code = 'CNY'
          item.currency_name = '人民币'
        }
        // 建议零售价=0 时，赋值为null
        if (item.recommended_retail_price === 0) {
          item.recommended_retail_price = null
        }

        item.status_name = ''
      })
      const list = type === 'upload' ? data : [...this.formdata.detail_list, ...data]
      this.$set(this.formdata, 'detail_list', list)
    },

    /**
     * @description: 附件出来
     * @param {type}
     * @return {type}
     */
    getFilesListData(data) {
      this.$set(this.formdata, 'file_list', data.formValue.file_list)
    },

    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
        // 表单组件赋值， 去掉detail_list
        this.transferObject = Object.assign({}, data.formValue)
        delete this.transferObject.detail_list
        // 明细获取
        this.getList()
      }
    },

    /**
     * @description:  打开引用系统账户弹框
     * @param {type}
     * @return {type}
     */
    referenceDocuments() {
      this.initialClearSelectPop()
      this.$refs.MultipleSelectPop.handleOpen()
    },

    initialClearSelectPop() {
      // 清空选择弹框的查询条件
      const list = []
      // 过滤已经选择的数据
      if (this.formdata.detail_list && this.formdata.detail_list.length > 0) {
        this.formdata.detail_list.forEach((item) => {
          list.push(item.wdt_goods_no)
        })
        const wdt_goods_no_ids = list.join(',')
        this.initialQuery.filter_ids = wdt_goods_no_ids
      } else {
        this.initialQuery = {}
      }
    },

    /**
     * @description: 页面假删除
     */
    handleRemove() {
      this.formdata.detail_list.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },

    /**
     * @description: 删除事件
     * @param {*} indexArr
     */
    listRowDel(indexArr) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const list = this.formdata.detail_list
          const newList = []
          list.forEach((element, index) => {
            if (indexArr.indexOf(index) < 0) {
              newList.push(element)
            } else {
              if (element.id !== 0 && this.flagType === 2) {
                this.deleteIds.push(element.id)
              }
            }
          })
          this.slotDelIds = this.deleteIds.join(',')
          this.$set(this.formdata, 'detail_list', newList)
          this.initialClearSelectPop()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    // 导入数据
    importData() {
      // 提示会清空数据
      const length = this.formdata.detail_list.length
      length > 0 ? (this.$confirm('导入数据会清空当前数据，是否继续？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.$refs.uploadTemplate.handleOpen()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })) : this.$refs.uploadTemplate.handleOpen()
    },

    /**
     * @description: form表单必填校验
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        // 调用子组件的校验方法
        this.$refs.formItemCom.checkRequired()
          .then((childResult) => {
            if (childResult.valid) {
              // 合并父组件和子组件的表单数据
              const testFormDataCp = {
                ...this.formdata, // 父组件的表单数据
                ...childResult.formData // 子组件的表单数据
              }

              resolve({
                type: 'form',
                valid: true,
                formData: testFormDataCp // 返回合并后的表单数据
              })
            } else {
              reject(childResult.message) // 校验不通过，返回错误
            }
          })
          .catch((error) => {
            reject(error) // 校验不通过，返回错误
          })
      })
    },

    /**
     * @description: 明细表格必填校验
     */
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate((valid) => {
          if (valid) {
            // 如果没有数据，需要提示
            if (this.formdata.detail_list.length === 0) {
              return this.$message.error('请选择货品')
            }
            // 如果数据大于200条，需要提示
            if (this.formdata.detail_list.length > 200) {
              return this.$message.error('货品数量不能超过200条')
            }
            // 不能存在不同品牌brand_name
            const brandName = this.formdata.detail_list.map((item) => item.brand_name)
            const brandNameSet = new Set(brandName)
            if (brandNameSet.size > 1) {
              return this.$message.error('货品品牌不一致，请重新选中')
            }
            // 复制的时候，处理id=0
            if (this.formdata.detail_list.length > 0 && this.flagType === 4) {
              this.formdata.detail_list.forEach((item) => {
                item.id = 0
              })
            }

            const testTableDataCp = Object.assign(
              [],
              this.formdata['detail_list']
            )
            // 复制的时候，处理id=0
            if (this.formdata.detail_list.length > 0 && this.flagType === 4) {
              this.formdata.detail_list.forEach((item) => {
                item.id = 0
              })
            }
            resolve({
              type: 'table',
              valid,
              tableData: testTableDataCp
            })
          } else {
            reject({
              valid: false,
              message: '明细校验不通过'
            })
          }
        })
      })
    },

    /**
     * @description: 详情页面初始化
     * @param {*}
     * @return {*}
     */
    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.formdata, 'status', 0)
        data.formValue = this.formdata
      }
    }
  }
}
</script>
<style lang='scss' scoped>

</style>
