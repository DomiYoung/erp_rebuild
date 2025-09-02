<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      custom-back-path="/celeb/commonList/kolPurchase/CelebPlatformBrandLevelModule"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :rules="rules"
          :model="formdata"
          :disabled="flagType === 3"
          label-width="120px"
          class="form"
        >
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="品牌" prop="brand_code">
                <el-select
                  v-model="formdata.brand_code"
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 100%"
                  class="filter-item w100"
                >
                  <el-option
                    v-for="item in brandList"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="平台" prop="platform_code">
                <el-select
                  v-model="formdata.platform_code"
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 100%"
                  class="filter-item w100"
                >
                  <el-option
                    v-for="item in plateformCodeList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input
                  v-model.trim="formdata.remark"
                  clearable
                  type="textarea"
                  placeholder="请输入"
                  :rows="2"
                  class="filter-item w100"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
      <template slot="tableItemsSlots">
        <h4>红人量级配置-按金额</h4>
        <el-form
          ref="tableSlots"
          :model="formdata"
          :show-message="false"
          :rules="rules"
          label-width="0px"
        >
          <CommonTable
            ref="table"
            :height="300"
            :list="formdata.detail_list"
            :total="0"
            :list-loading="listLoading"
            :field-conf="field_conf"
          >
            <!-- 推广金额上限 -->
            <template slot="amount_lower_limit" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.amount_lower_limit
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.amount_lower_limit'"
                :rules="rules.amount_lower_limit"
              >
                <el-input
                  v-model="scope.row.amount_lower_limit"
                  v-trim
                  class="text-right w100"
                  size="mini"
                  onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')"
                  @change="ChannelMergerNode(scope.row,scope.index, 'amount_lower_limit')"
                />
              </el-form-item>
            </template>
            <!-- 推广金额上限 -->
            <template slot="amount_upper_limit" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.amount_upper_limit
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.amount_upper_limit'"
                :rules="rules.amount_upper_limit"
              >
                <el-input
                  v-model="scope.row.amount_upper_limit"
                  v-trim
                  class="text-right w100"
                  onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')"
                  size="mini"
                  @change="ChannelMergerNode(scope.row,scope.index, 'amount_upper_limit')"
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
import waves from '@/directive/waves' // Waves directive
import { deepClone } from '@/utils'
import { GetBaseData } from '@/api/common'
import { EexcuteDataSource } from '@/api/system'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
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
      formdata: {
        status: 0,
        detail_list: []
      },
      field_conf: {},
      taxRateList: [],
      type: '',
      rules: {
        brand_code: [{ required: true, message: '请选择品牌', trigger: 'change' }],
        platform_code: [{ required: true, message: '请选择平台', trigger: 'change' }],
        amount_lower_limit: [{ required: true, message: '请输入推广金额下限', trigger: 'blur' }],
        amount_upper_limit: [{ required: true, message: '请输入推广金额上限', trigger: 'blur' }]
      },
      listLoading: false,
      baseInfo: {},
      docModel: 'CelebPlatformBrandLevelModule',
      flagType: +this.$route.query.type,
      plateformCodeList: [],
      brandList: []
    }
  },
  created() {
    this.getInfo()
    if (this.flagType === 1) {
      this.getList(0)
    }
  },
  methods: {
    deepClone,
    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    getInfo() {
      // 基础数据源
      GetBaseData({
        codetypes:
          'cele_plateform_code'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          const { cele_plateform_code } = response.data.res_content
          this.plateformCodeList = cele_plateform_code || []
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      EexcuteDataSource({ data_source_code: 'GetBrandListAndSort', keyword_value: '' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },

    // 获取列表数据
    getList(id) {
      this.listLoading = true
      this.listLoading = true
      const PageInfo = {
        page_size: 50,
        page_no: 1
      }
      const paramsObj = {
        module: 'celeb',
        params: {
          DocModel: 'CelebPlatformBrandLevelModule',
          queryName: 'GetCelebPlatformBrandLevelDetailList',
          Query: {
            id
          },
          ...PageInfo
        }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list } = res.data.res_content
          this.$set(this.formdata, 'detail_list', data_list) // 详情表格数据
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
        .finally(() => {
          this.listLoading = false
        })
    },

    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', { ...data.formValue })
        this.getList(this.$route.query.id)
      }
    },

    // // 推广金额上限需要大于推广金额下限
    ChannelMergerNode(row, index, key) {
      // 根据 key 调用对应的校验函数
      if (key === 'amount_lower_limit') {
        this.validateLowerLimit(row, index)
      } else if (key === 'amount_upper_limit') {
        this.validateUpperLimit(row, index)
      }
    },

    // 校验推广金额下限
    validateLowerLimit(row) {
      if (row.amount_upper_limit && Number(row.amount_lower_limit) >= Number(row.amount_upper_limit)) {
        this.$message.error('推广金额下限不能大于推广金额上限')
        row.amount_lower_limit = ''
      }
    },
    validateUpperLimit(row) {
      if (row.amount_lower_limit && Number(row.amount_upper_limit) <= Number(row.amount_lower_limit)) {
        this.$message.error('推广金额上限不能小于推广金额下限')
        row.amount_upper_limit = ''
      }
    },
    /**
     * @description: 表格验证
     * @param {*}
     * @return {*}
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate((valid) => {
          if (valid) {
            const obj = deepClone(this.formdata)
            const testFormDataCp = { ...obj }
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject(new Error('表单校验不通过'))
          }
        })
      })
    },
    /**
     * @description: 明细表格必填校验
     * @param {*} indexArr
     * @return {*}
     */
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate((valid) => {
          if (valid) {
            // this.formdata['detail_list'] 按照数组的顺序，amount_lower_limit不能大于下一条的amount_lower_limit，amount_upper_limit不能大于下一条的amount_upper_limit
            if (this.validateTablePriceRanges(this.formdata['detail_list'])) {
              const testTableDataCp = Object.assign(
                [],
                this.formdata['detail_list']
              )
              resolve({
                type: 'table',
                valid,
                tableData: testTableDataCp
              })
            }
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
     * 校验整个表格的价格区间是否存在重叠，并统一提示错误信息
     * @param {Array} detail_list - 包含价格区间的数组
     * @returns {boolean} - 返回表格数据是否合法
     */
    validateTablePriceRanges(detail_list) {
      const errors = [] // 用于存储所有错误信息

      detail_list.forEach((row, index) => {
        // 校验当前下限是否小于上一层的上限
        if (index > 0 && Number(row.amount_lower_limit) < Number(detail_list[index - 1].amount_upper_limit)) {
          const level1 = detail_list[index - 1].level
          const level2 = row.level
          errors.push(`${level1} 和 ${level2} 的价格区间存在重叠，请调整价格区间; `)
        }

        // 校验当前上限是否大于下一层的下限
        if (index < detail_list.length - 1 && detail_list[index + 1].amount_lower_limit && Number(row.amount_upper_limit) > Number(detail_list[index + 1].amount_lower_limit)) {
          const level1 = row.level
          const level2 = detail_list[index + 1].level
          errors.push(`${level1} 和 ${level2} 的价格区间存在重叠，请调整价格区间; `)
        }
      })

      // 如果有错误，统一提示
      if (errors.length > 0) {
        // 去重并生成 HTML 消息
        const uniqueErrors = [...new Set(errors)]
        const message = uniqueErrors.map(item => `<span>${item}</span>`).join('<br>')

        // 提示错误信息
        this.$message.error({
          dangerouslyUseHTMLString: true,
          message
        })
        return false // 表格数据不合法
      }

      return true // 表格数据合法
    }
  }
}
</script>
<style lang='scss' scoped>
</style>
