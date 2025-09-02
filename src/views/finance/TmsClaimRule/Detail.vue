<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formData"
      :is-custom-back-path="true"
      :slot-del-ids="slotDelIds"
      :detail_lists="detail_list"
      :doc-model-prop="docModel"
      custom-back-path="/nc/commonList/finance/TmsClaimRuleList"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :model="formData"
          :rules="rules"
          label-width="0px"
        >
          <el-form-item label="业务类型" label-width="80px" prop="business_no">
            <el-select
              v-model.trim="formData.business_no"
              class="filter-item"
              style="width: 200px"
              clearable
              :disabled="flagType === 3"
              filterable
              placeholder="业务类型"
              @change="typeChange"
            >
              <el-option
                v-for="item in tmsBusinessTypeList"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-form>
      </template>
      <template slot="tableItemsSlots">
        <el-form
          ref="tableSlots"
          :model="formData"
          :show-message="false"
          :rules="rules"
          label-width="0px"
        >
          <el-row v-if="flagType < 3" class="mg_bom_10">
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
                  >( {{ multipleSelection.length }} )</span>
                </el-button>
              </el-col>
              <el-col :span="10" class="text-right">
                <el-button
                  v-waves
                  :disabled="!formData.business_no"
                  class="filter-item hasIcon-btn"
                  round
                  type="default"
                  icon="el-icon-plus"
                  @click="handleAddConfig"
                >添加辅助核算项</el-button>
              </el-col>
            </el-row>
          </el-row>
          <CommonTable
            ref="commonTable"
            :list="formData.detail_list"
            :list-loading="detailsListLoading"
            :field-conf-method="fieldConfMethod"
            :selection="flagType !== 3"
            :total="0"
            :height="650"
            @getSelectionData="getSelectionData"
            @refresh="getDetailList"
          >
            <!-- 款项 -->
            <template slot="payment_item" slot-scope="scope">
              <span v-if="flagType === 3">{{ scope.row.payment_item }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.payment_item'"
                :rules="rules.payment_item"
              >
                <el-input
                  v-model="scope.row.payment_item"
                  disabled
                  clearable
                  placeholder="请输入"
                  class="w100"
                />
              </el-form-item>
            </template>
            <!-- 辅助核算项 -->
            <template slot="calculate_item" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.caculate_item_name
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.calculate_item'"
                :rules="rules.calculate_item"
              >
                <el-select
                  v-model.trim="scope.row.calculate_item"
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  filterable
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in baseInfo.GetIncomeCaculateItems"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue"
                  />
                </el-select>
              </el-form-item>
            </template>
            <!-- 取值项 -->
            <template slot="tms_item" slot-scope="scope">
              <span v-if="flagType === 3">{{ scope.row.tms_item_name }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.tms_item'"
                :rules="scope.row.calculate_item === '0' ?[ {required:false}] :rules.tms_item"
              >
                <el-select
                  v-model.trim="scope.row.tms_item"
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  filterable
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in baseInfo.tms_identify_condition"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </template>
            <!-- 逻辑关系 -->
            <template slot="relationship" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.relationship_name
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.relationship'"
                :rules="scope.row.calculate_item === '0' ?[ {required:false}] :rules.relationship"
              >
                <el-select
                  v-model.trim="scope.row.relationship"
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  filterable
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in baseInfo.tms_relationship"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </template>
            <!-- mapping表 -->
            <template slot="source_data" slot-scope="scope">
              <span v-if="flagType === 3">{{ scope.row.source_data_name }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.source_data'"
                :rules="scope.row.calculate_item === '0' ?[ {required:false}] :rules.source_data"
              >
                <el-select
                  v-model.trim="scope.row.source_data"
                  remote
                  :remote-method="
                    (query) => {
                      remoteSource(query, scope.row);
                    }
                  "
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  filterable
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in sourceObj[scope.row.uuid]"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue"
                  />
                </el-select>
              </el-form-item>
            </template>
            <!-- 取值对象 -->
            <template slot="source_field" slot-scope="scope">
              <span v-if="flagType === 3">{{ scope.row.source_field }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.source_field'"
                :rules="scope.row.calculate_item === '0' ?[ {required:false}] :rules.source_field"
              >
                <el-input
                  v-model="scope.row.source_field"
                  v-trim
                  clearable
                  placeholder="请输入"
                  class="w100"
                />
              </el-form-item>
            </template>
            <!-- 辅助对象 -->
            <template slot="source_condition" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.source_condition
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.source_condition'"
                :rules="scope.row.calculate_item === '0' ?[ {required:false}] :rules.source_condition"
              >
                <el-input
                  v-model="scope.row.source_condition"
                  v-trim
                  clearable
                  placeholder="请输入"
                  class="w100"
                />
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
import waves from '@/directive/waves' // Waves directive
import { GetBaseData } from '@/api/common'
import { GetTmsBusinessClassification } from '@/api/finance'
import { EexcuteDataSource } from '@/api/system'
import { deepClone } from '@/utils'
import { createUuid } from '@/utils/index'
import { debounce } from 'lodash'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    CommonTable
  },
  directives: {
    waves
  },
  data() {
    return {
      detailId: +this.$route.query.id,
      submitLoading: false,
      submitApproveLoading: false,
      detailsListLoading: false,
      fieldConfMethod: 'GetTmsClaimRule',
      multipleSelection: [],
      detail_list: [],
      activeTableRow: {},
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除id
      rules: {
        business_no: [
          {
            required: true,
            message: '请选择业务类型',
            trigger: ['blur', 'change']
          }
        ],
        payment_item: [
          { required: true, message: '请选择', trigger: ['blur', 'change'] }
        ],
        calculate_item: [
          { required: true, message: '请选择', trigger: ['blur', 'change'] }
        ],
        tms_item: [
          { required: true, message: '请选择', trigger: ['blur', 'change'] }
        ],
        relationship: [
          { required: true, message: '请选择', trigger: ['blur', 'change'] }
        ],
        source_data: [
          { required: true, message: '请选择', trigger: ['blur', 'change'] }
        ],
        source_field: [
          { required: true, message: '请选择', trigger: ['blur', 'change'] }
        ],
        source_condition: [
          { required: true, message: '请选择', trigger: ['blur', 'change'] }
        ]
      },
      sourceObj: {},
      formData: {
        detail_list: []
      },
      flagType: +this.$route.query.type,
      docModel: 'TmsClaimRule',
      baseInfo: [],
      tmsBusinessTypeList: [],
      sourceDataList: []
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    getInfo() {
      GetBaseData({
        codetypes:
          'ApproveType,tms_identify_condition,tms_relationship,GetMappingList'
      }).then((response) => {
        if (Number(response.data.res_status_code) === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      EexcuteDataSource({ data_source_code: 'GetIncomeCaculateItems' }).then(
        (response) => {
          if (+response.data.res_status_code === 0) {
            this.baseInfo.GetIncomeCaculateItems = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )

      GetTmsBusinessClassification({
        types: '0,1'

      }
      ).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.tmsBusinessTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    remoteSource(query, row) {
      if (query) {
        this.GetSourceList(query, row)
      } else {
        this.$set(this.sourceObj, row.uuid, [])
      }
    },

    GetSourceList: debounce(async function(query, row) {
      try {
        const res = await EexcuteDataSource({
          data_source_code: 'GetMappingList',
          keyword_value: query || ''
        })
        if (+res.data.res_status_code === 0) {
          this.$set(this.sourceObj, row.uuid, res.data.res_content)
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 源字段列表勾选
     * @param {type}
     * @return {type}
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },

    /**
     * @description: 页面假删除
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      this.formData.detail_list.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },

    /**
     * @description: 删除事件
     * @param {*} indexArr
     * @return {*}
     */
    listRowDel(indexArr) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const list = this.formData.detail_list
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
          this.$set(this.formData, 'detail_list', newList)
          this.$forceUpdate()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    handleAddConfig() {
      this.typeChange(this.formData.business_no, 1)
    },

    typeChange(val, type) {
      const payment_item = this.tmsBusinessTypeList.find((v) => v.code === val)
      const obj = {
        uuid: createUuid(8, 16),
        payment_item: payment_item.name,
        calculate_item: '',
        tms_item: '',
        relationship: '',
        source_data: '',
        source_field: '',
        source_condition: ''
      }
      const list = type ? deepClone(this.formData.detail_list) : []
      list.push(obj)
      this.$set(this.formData, 'detail_list', list)
    },
    getDetailList() {},
    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && this.flagType > 1) {
        this.loading = true
        this.$set(this, 'formData', Object.assign({}, data.formValue))
        this.formData.detail_list.forEach((v) => {
          v.uuid = createUuid(8, 16)
          this.remoteEchoMethod(v)
        })
      }
    },

    /**
     * @description: 远程搜索下拉数据源回显
     * @param {type}
     * @return {type}
     */
    remoteEchoMethod(data) {
      const { uuid, source_data, source_data_name } = data
      const brandList = source_data
        ? [
          this.createListItem(
            source_data_name,
            source_data,
            'strKey',
            'strValue'
          )
        ]
        : []
      this.$set(this.sourceObj, uuid, brandList)
    },

    /**
     * @description: 远程搜索下拉数据源回显-通用方法
     * @param {type}
     * @return {type}
     */
    createListItem(key, value, keyField = 'strKey', valueField = 'strValue') {
      const item = {}
      item[keyField] = key
      item[valueField] = value
      return item
    },

    // 表单校验
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate((valid) => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.formData)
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
        this.$refs['tableSlots'].validate((valid) => {
          if (valid) {
            const testTableDataCp = Object.assign(
              [],
              this.formData['detail_list']
            )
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
          }
        })
      })
    }
  }
}
</script>
<style lang='scss' scoped>
</style>
