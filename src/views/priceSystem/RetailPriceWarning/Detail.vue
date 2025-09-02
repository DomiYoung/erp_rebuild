<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      :slot-del-ids="slotDelIds"
      :detail_lists="formdata.detail_list"
      custom-back-path="/sales/commonList/priceSystem/RetailPriceWarning"
      @getFilesListData="getFilesListData"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <!-- 表单插槽：因为存在级联搜索 -->
      <template slot="formItemsSlots">
        <FormItemCom ref="formItemCom" action-type="RetailPriceWarning" :form-data="transferObject" />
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
              <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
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
            field-conf-method="GetWarningRetailPriceAddEdit"
            @getSelectionData="getSelectionData"
            @refresh="getList"
          >
            <template slot="remark" slot-scope="scope">
              <el-input
                v-if="flagType !== 3"
                v-model="scope.row.remark"
                size="mini"
                placeholder="请输入"
              />
              <span v-else>{{ scope.row.remark }}</span>
            </template>
            <template
              v-for="item in headerList"
              :slot="item"
              slot-scope="scope"
            >
              <template v-if="flagType === 3">
                <div :key="item">
                  <span class="blue">{{ showContent(scope.row[item]) }}</span>
                  <br />
                  <span v-if="scope.row[`prev_${item}`] && scope.row[`prev_${item}`]!== '0%'" class="decoration">{{ scope.row[`prev_${item}`] }}</span>
                </div>
              </template>
              <template v-else>
                <div :key="item">
                  <el-form-item
                    :prop="'detail_list.' + scope.index + '.' + item"
                    :rules="rules[item]"
                  >
                    <!-- 价格 -->
                    <el-input
                      v-if="item.includes('price')"
                      v-model="scope.row[item]"
                      size="mini"
                      onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')"
                      placeholder="请输入"
                      @change="handleCellChange(scope.row, item, $event)"
                    />
                    <!-- 利率 -->
                    <el-input
                      v-else-if="item.includes('rate')"
                      v-model="scope.row[item]"
                      onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')"
                      placeholder="请输入"
                      @change="handleCellChange(scope.row, item, $event)"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-form-item>
                </div>

              </template>
            </template>
            <!-- 行备注 -->
            <template slot="remark" slot-scope="scope">
              <el-input
                v-if="flagType !== 3"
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
              <span v-else>{{ scope.row.remark }}</span>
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
import { deepClone, number_format } from '@/utils/index'
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { ImportWarning, GetRetailPriceWarningverifyData, GetEffectedRetailWarningPriceData } from '@/api/priceSystem'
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
        detail_list: []
      },
      templateCode: 'RetailPriceWarning',
      headerList: ['retail_live_warning_rate', 'retail_warning_price', 'retail_live_warning_price', 'retail_warning_rate'],
      multipleSelection: [],
      subjectOrCustomersList: [],
      pickerOptions: '',
      module: 'sales',
      docModel: 'RetailPriceWarning',
      flagType: +this.$route.query.type,
      baseInfo: {},
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除i
      type: '',
      rules: {
        retail_live_warning_rate: [{ required: true, message: '', trigger: 'blur' }],
        retail_warning_price: [{ required: true, message: '', trigger: 'blur' }],
        retail_live_warning_price: [{ required: true, message: '', trigger: 'blur' }],
        retail_warning_rate: [{ required: true, message: '', trigger: 'blur' }]
      },
      searchFields: [
        { prop: 'brand_no', label: '品牌', type: 'select', remote: true, remoteMethod: 'GetBrandListForRemote', remoteList: 'brandList' },
        { prop: 'wdt_goods_no', label: '货品编码', type: 'input', remote: false, disabled: false },
        { prop: 'goods_name', label: '货品名称', type: 'input', remote: false, disabled: false },
        { prop: 'spu_no', label: 'SPU编码', type: 'input', remote: false, disabled: false },
        { prop: 'spu_name', label: 'SPU名称', type: 'input', remote: false, disabled: false },
        { prop: 'status', label: '生效状态', type: 'select', remote: false, disabled: false, codeType: 'PriceStatusEnum' }
      ],
      apiConfig: {
        module: 'sales',
        docModel: 'SalesRetailPrice',
        queryName: 'GetRetailPriceChooseGoods'
      },
      baseDataTypes: 'PriceStatusEnum',
      initialQuery: {},
      transferObject: {}
    }
  },
  computed: {
    showContent() {
      return (value) => {
        if (value === null || value === undefined) {
          return ''
        } else if (typeof value === 'number') {
          return number_format(value)
        } else if (typeof value === 'string') {
          return value
        }
        return ''
      }
    }
  },
  created() {
  },
  methods: {
    parseFloat,
    number_format,

    /**
 * @description: 处理单元格变更事件
 * @param {Object} row - 当前行数据
 * @param {String} field - 当前字段名称
 * @param {String} value - 当前字段值
 */
    handleCellChange(row, field, value) {
      // 数值转换与基本验证
      const numValue = parseFloat(value)

      // 常量定义
      const PRICE_SUFFIX = '_price'
      const RATE_SUFFIX = '_rate'

      // 检查价格或折扣率字段
      const isPrice = field.includes(PRICE_SUFFIX)
      const isRate = field.includes(RATE_SUFFIX)

      if (isPrice) {
        // 价格变更时，计算对应的折扣率
        const rateField = field.replace(PRICE_SUFFIX, RATE_SUFFIX)
        if (numValue > 0 && row.recommended_retail_price > 0) {
          // 折扣率 = 实际价格 / 建议零售价 * 100
          const rate = ((numValue / row.recommended_retail_price) * 100).toFixed(2)
          this.updateField(row, rateField, rate)
        } else {
          this.updateField(row, field, null)
        }
      } else if (isRate) {
        // 折扣率变更时，计算对应的价格
        const priceField = field.replace(RATE_SUFFIX, PRICE_SUFFIX)
        if (numValue > 0 && row.recommended_retail_price > 0) {
          // 价格 = 建议零售价 / (折扣率 / 100)
          const price = (row.recommended_retail_price * (numValue / 100)).toFixed(2)
          this.updateField(row, priceField, price)
        } else {
          this.updateField(row, field, null)
        }
      }
    },

    // 辅助函数：更新字段值
    updateField(row, fieldName, newValue) {
      if (newValue !== undefined) {
        this.$set(row, fieldName, newValue)
      } else {
        this.$set(row, fieldName, null)
      }
    },
    /**
     * @description: 选中行数据
     * @param {type}
     * @return {type}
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
        docModel: 'RetailPriceWarning',
        queryName: 'GetWarningRetailPriceAddEdit',
        query: {
          id: this.$route.query.id
        },
        page_no: 1,
        page_size: 999
      }
      const res = await this.GetPageList(params)
      if (res) {
        const result = []
        res.forEach(channel => {
          // 拷贝除 id 和 line_no 之外的 channel 属性，并进行 _rate 转换
          const cleanedChannel = Object.entries(channel).reduce((acc, [key, value]) => {
            if (key !== 'id' && key !== 'line_no') {
              acc[key] = key.includes('_rate') ? parseFloat((value * 100).toFixed(2)) + (this.flagType === 3 ? '%' : '') : value
            }
            // 将status_name字段置空
            if (key === 'status_name' && this.flagType === 4) {
              acc[key] = ''
            }
            return acc
          }, {})

          result.push({ ...cleanedChannel })
        })
        this.$set(this.formdata, 'detail_list', result)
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
      ImportWarning({ file_path }).then((res) => {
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
      // 校验建议零售价data过滤出currency_code，wdt_goods_no字段
      const obj = this.$refs.formItemCom && this.$refs.formItemCom.formdata
      const list = data.map((item) => {
        return {
          currency_code: item.currency_code,
          wdt_goods_no: item.wdt_goods_no,
          id: this.$route.query.id || 0,
          business_type: obj.business_type,
          effect_time: obj.effect_time,
          lose_effect_time: obj.lose_effect_time
        }
      })
      GetRetailPriceWarningverifyData(list).then((res) => {
        if (res && res.data && res.data.res_content) {
          // 第一步，根据is_valid = false || true  过滤出两组数据
          const validList = res.data.res_content.filter((item) => item.is_valid)
          const invalidList = res.data.res_content.filter((item) => !item.is_valid)
          // is_valid = false 异常提示
          if (invalidList.length > 0) {
            const html = '<sapn>' + invalidList.map((item) => `[${item.wdt_goods_no}] 有待生效的单据 [${item.apply_no}] 请取消后再操作`).join('<br/>') + '</span>'
            this.$message.error({
              dangerouslyUseHTMLString: true,
              message: html
            })
          }
          // is_valid = true 正常数据处理
          if (validList.length > 0) {
            // 根据validList的wdt_goods_no从data中过滤出对应的数据
            const result = data.filter((item) => validList.map((item) => item.wdt_goods_no).includes(item.wdt_goods_no))
            this.getPriceHandle(result, type)
          }
        }
      })
    },

    // 获取生效中价格
    getPriceHandle(data, type) {
      const goods_list = data.map((item) => {
        return {
          wdt_goods_no: item.wdt_goods_no,
          currency_code: item.currency_code
        }
      })
      const obj = this.$refs.formItemCom && this.$refs.formItemCom.formdata
      const params = {
        business_type: obj.business_type,
        goods_list
      }
      GetEffectedRetailWarningPriceData(params).then((res) => {
        if (res && res.data && res.data.res_content) {
          const result = res.data.res_content
          // 将行状态初始化
          data.forEach((item) => {
            const tempItem = result.find((temp) => temp.wdt_goods_no === item.wdt_goods_no && temp.currency_code === item.currency_code)

            if (tempItem) {
              const cleanedChannel = Object.entries(tempItem).reduce((acc, [key, value]) => {
                if (key !== 'id' && key !== 'line_no') {
                  acc[key] = key.includes('_rate') ? parseFloat((value * 100).toFixed(2)) + (this.flagType === 3 ? '%' : '') : value
                }
                return acc
              }, {})
              // 合并后的属性赋值给item
              item.status_name = ''
              Object.assign(item, cleanedChannel)
            }
          })
          const list = type === 'upload' ? data : [...this.formdata.detail_list, ...data]
          this.$set(this.formdata, 'detail_list', list)
        }
      })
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
      // 先判断是否选择了生效日期和失效日期
      const obj = this.$refs.formItemCom && this.$refs.formItemCom.formdata
      if (!obj.effect_time) {
        this.$message.error('请选择生效日期')
        return
      }
      if (!obj.lose_effect_time) {
        this.$message.error('请选择失效日期')
        return
      }
      this.initialClearSelectPop()
      this.$refs.MultipleSelectPop.handleOpen()
    },

    initialClearSelectPop() {
      const list = []
      // 过滤已经选择的数据
      if (this.formdata.detail_list && this.formdata.detail_list.length > 0) {
        this.formdata.detail_list.forEach((item) => {
          list.push(item.suggest_price_detail_id)
        })
        // 去重
        const uniqueList = [...new Set(list)]
        const suggest_price_detail_ids = uniqueList.join(',')
        this.initialQuery.filter_ids = suggest_price_detail_ids
      } else {
        this.initialQuery.filter_ids = ''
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
      // 先判断是否选择了生效日期和失效日期
      const obj = this.$refs.formItemCom && this.$refs.formItemCom.formdata
      if (!obj.effect_time) {
        this.$message.error('请选择生效日期')
        return
      }
      if (!obj.lose_effect_time) {
        this.$message.error('请选择失效日期')
        return
      }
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
<style lang="scss" scoped>
  .el-table {
    width: 100%;
    margin-top: 15px;
  }
  /deep/.el-input-group__append, .el-input-group__prepend{
    padding: 0 2px !important;
  }
  </style>
