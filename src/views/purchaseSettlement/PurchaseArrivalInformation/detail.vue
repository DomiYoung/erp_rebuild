<template>
  <div class="">
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      module-prop="erp"
      doc-model-prop="PurchaseArrivalInformation"
      custom-back-path="/purchaseSettlement/PurchaseArrivalInformation"
      @getDocumentPageListData="getDocumentPageListData"
      @getDocumentByIdData="getDocumentByIdData"

    >
      <template slot="formTopLeftBtnSlots">
        <el-button
          size="mini"
          class="hasIcon-btn color333"
          type="default"
          icon="el-icon-back"
          @click="HandleCloseCurrentPage">返回</el-button>
        <el-button
          v-if="+flagType == 2"
          :loading="submitLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="submit">保存</el-button>
        <el-button
          v-if="+flagType == 3 "
          :disabled="!formdata.editmark"
          size="mini"
          class=" primary-btn"
          type="primary"
          @click="handleEdit">去编辑</el-button>
        <el-button
          v-if="+flagType == 3 "
          :loading="BatchLoading"
          :disabled="!(formdata.editmark&&formdata.spiltmark)"
          size="mini"
          class="hasIcon-btn primary-btn"
          @click="handleSplitDoc()">拆分至新到货单</el-button>
      </template>

      <template slot="formItemsSlots">
        <el-form ref="formSlots" :model="formdata" :disabled="+flagType===3" label-width="100px">
          <el-row>
            <el-col :span="7">
              <el-form-item label="到货单号" >
                <el-input v-trim v-if="editType!=='split'" v-model="formdata.aog_no" clearable placeholder="" class="w100" disabled=""/>
                <el-input v-trim v-if="editType==='split'" value="待生成" clearable placeholder="" class="w100" disabled=""/>
              </el-form-item>
            </el-col>
            <el-col :span="7">
              <el-form-item label="引用单据" >
                <el-input v-trim v-model="formdata.cite_no" clearable placeholder="" class="w100" disabled=""/>
              </el-form-item>
            </el-col>
            <el-col :span="7">
              <el-form-item label="引用单据类型" >
                <el-input v-trim v-model="formdata.document_type_name" clearable placeholder="" class="w100" disabled />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="7">
              <el-form-item label="入库仓库" >
                <el-input v-trim v-model="formdata.warehouse_name" clearable placeholder="" class="w100" disabled/>
              </el-form-item>
            </el-col>
            <el-col :span="7">
              <el-form-item
                :rules="[
                  { required: true, message: '请输入到货单时间', trigger: 'blur' },
                ]"
                label="到货单时间"
                prop="aog_time"

              >
                <el-date-picker
                  v-trim
                  v-model="formdata.aog_time"
                  :picker-options="setDisabled"
                  type="date"
                  placeholder=""
                  style="width:100%;"
                  value-format="yyyy-MM-dd"
                />
              </el-form-item>

              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="21">
              <el-form-item label="备注" >
                <el-input v-trim v-model="formdata.remark" clearable placeholder="" class="w100" />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
      <template slot="tableItemsSlots">
        <el-form ref="tableSlots" :model="addJsonForm" :show-message="false" label-width="0px">
          <el-row v-if="+flagType<3&&editType==='split' " class="mg_bom_10">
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
              <el-button
                v-waves
                class="filter-item "
                round
                type="default"
                @click="getDetailList()">还原</el-button>
            </el-col>
            <el-col :span="10" class="text-right"/>
          </el-row>
          <CommonTable
            v-if="editType==='split'"
            ref="commonTable"
            :list="addJsonForm.params"
            :total="0"
            :selection="true"
            :list-loading="splitDetailsListLoading"
            :field-conf="splitDetailsFieldConf"
            :field-conf-method="splitDetailsFieldConf.function_method"
            @getSelectionData="getSelectionData"
            @handleSelectionChangeAll="handleSelectionChangeAll"
          >
            <!-- 拆分数量 -->
            <template slot-scope="scope" slot="splitnum">
              <el-form-item
                :prop="'params.' + scope.index + '.splitnum'"
                :rules="addJsonForm.addJsonRules.splitnum"
              >
                <el-input-number
                  v-trim
                  :controls="false"
                  :precision="0"
                  :min="1"
                  :max="scope.row.usable_num"
                  v-model="scope.row.splitnum"
                  clearable
                  @input="onInputChange(scope)"
                />

              </el-form-item>
            </template>
          </CommonTable>
          <CommonTable
            v-if="editType!=='split'"
            ref="commonTable"
            :list="addJsonForm.params"
            :total="0"
            :selection="false"
            :list-loading="detailsListLoading"
            :field-conf="detailsFieldConf"
            :field-conf-method="detailsFieldConf.function_method"
          />
          <el-form/>

        </el-form>

      </template>
    </CommonPage>
  </div>
</template>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import { addClac } from '@/utils/index'
import { deepClone } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
import commonApi from '@/api/commonPage/commonList'
import FormApis from '@/api/commonPage/commonForm.js'
import waves from '@/directive/waves' // Waves directiveimport waves from '@/directive/waves' // Waves directive
export default {
  name: 'StockInOrder',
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
      baseInfo: {},
      testFormData: {},
      slotsFormData: {}, // testFormData副本
      flagType: null,
      formdata: {},
      docModel: 'PurchaseArrivalInformation',
      submitLoading: false, // 保存loading
      BatchLoading: false,
      detailsFieldConf: {
        function_method: 'GetPurchaseArrivalInformationDetailGetPageList'
      },
      splitDetailsFieldConf: {
        function_method: 'PurchaseArrivalInformationEditDetailGetPageList'
      },

      multipleSelection: [],
      detailList: [],
      detailsListLoading: false,
      splitDetailsList: [],
      splitDetailsListLoading: false,
      total: 0,
      editType: '',
      delArr: [],
      setDisabled: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7 // 可选当前天、不可选历史天
        }
      },
      addJsonForm: {
        params: [],
        addJsonRules: {
          splitnum: [
            { required: true, message: '请输入拆分数量', trigger: ['blur', 'change'] }
          ]
        }
      },
      spiltmark: false,
      editmark: false
    }
  },
  computed: {

  },
  watch: {},
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.flagType = this.$route.query.type
    this.editType = ''
  },

  destroyed() {},
  methods: {
    addClac,
    onInputChange(scope) {
      scope.row.num = scope.row.splitnum
    },
    disabledGetTime(time) {
      return time.getTime() < Date.now()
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
            }
          })
          this.$set(this.addJsonForm, 'params', [])
          this.$set(this.addJsonForm, 'params', newArr)
          this.$forceUpdate()
          this.$refs.commonTable.tableclearSelection()
          this.$refs.tableSlots.clearValidate()
        })
        .catch(() => {

        })
    },
    getSelectionData(val) { this.multipleSelection = val },
    handleSelectionChangeAll(val) { this.multipleSelection = val },
    getDocumentPageListData(data) {
      if (data) {
        this.detailsListLoading = true
        this.addJsonForm.params = data.list
        this.total = data.total
        this.detailsListLoading = false
      }
    },
    // 获取拆分明细
    getDetailList() {
      const queryData = {
        module: 'erp',
        params: {
          docModel: 'PurchaseArrivalInformation',
          queryName: 'GetPurchaseArrivalInformationEditDetail',
          query: {
            'id': this.formdata.id

          }
        }
      }
      this.splitDetailsListLoading = true
      commonApi.GetDocumentPageList(queryData).then(response => {
        this.splitDetailsListLoading = false
        if (+response.data.res_status_code === 0) {
          this.splitDetailsFieldConf = response.data.res_content.field_conf
          const newArr = response.data.res_content.data_list
          this.$set(this.addJsonForm, 'params', [])
          this.$set(this.addJsonForm, 'params', newArr)
          this.$forceUpdate()
          this.$refs.tableSlots.clearValidate()
        } else {
          this.splitDetailsListLoading = false
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getDocumentByIdData(data) {
      this.formdata = deepClone(data.formValue)
    },
    handleEdit() {
      const formInstance = this.$refs['commonPage']
      formInstance.toEdit()
      this.flagType = this.$route.query.type
    },
    handleSplitDoc() {
      this.editType = 'split'
      this.flagType = 2
      this.formdata.remark = ''
      this.getDetailList()
    },

    async validateTable() {
      await this.$nextTick()
      this.$refs['tableSlots'].validate(valid => {
        if (valid) {
          this.handleSubmit()
        } else {
          return false
        }
      })
    },
    submit() {
      if (this.editType === 'split') {
        this.validateTable()
      } else {
        this.handleSubmit()
      }
    },
    handleSubmit() {
      this.$refs['formSlots'].validate(valid => {
        if (valid) {
          if (new Date(this.formdata.aog_time).getTime() < Date.now() - 8.64e7) {
            this.$message.error('到货时间不能早于当前时间')
            return
          }
          const paramsFormData = { ...this.formdata }
          const tmpDetailList = this.addJsonForm.params.concat()
          if (this.editType === 'split') {
            paramsFormData.split_main_id = this.formdata.id
            paramsFormData.id = 0
            paramsFormData.aog_no = ''
            tmpDetailList.forEach(item => {
              item.id = 0
              item.aog_id = 0
            })
            paramsFormData.create_time = new Date()
            paramsFormData.create_user_id = this.$store.getters.userinfo.user_id
          }
          const formData = {
            DocModel: this.docModel,
            FormData: JSON.stringify({ ...paramsFormData, 'detail_list': tmpDetailList })
          }
          // 若其他参数为空则不传递
          const params = {
            module: 'erp',
            params: { ...formData }
          }
          this.submitLoading = true
          FormApis.SaveDocument({ ...params }).then(res => {
            this.submitLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              const formInstance = this.$refs['commonPage']
              formInstance.closeCurrentPage()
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

    HandleCloseCurrentPage() {
      const formInstance = this.$refs['commonPage']
      formInstance.closeCurrentPage()
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
