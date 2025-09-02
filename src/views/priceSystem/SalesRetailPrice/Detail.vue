<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      :slot-del-ids="slotDelIds"
      :detail_lists="formdata.detail_list"
      custom-back-path="/sales/commonList/priceSystem/SalesRetailPrice"
      @getFilesListData="getFilesListData"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <!-- 表单插槽：因为存在级联搜索 -->
      <template slot="formItemsSlots">
        <FormItemCom ref="formItemCom" action-type="SalesSuggestRetailPrice" :form-data="transferObject" />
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
              >( {{ isShow }})</span>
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
          <MultiHeaderTable
            ref="MultiHeaderTable"
            :height="400"
            :list="formdata.detail_list"
            :headers-list="baseInfo.price_level_type"
            :total="0"
            :is-show-index="true"
            @selection-change="getSelectionData"
            @selectionAll-change="getAllSelectionData"
          />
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
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import commonMixin from '@/utils/mixins/commonMixin.js'
import { amountFormat, deepClone } from '@/utils/index'
import FormItemCom from '@/views/priceSystem/components/FormItemCom.vue'
// 选择弹框
import MultipleSelectPop from '@/components/MultipleSelectPop/index.vue'
import MultiHeaderTable from '@/views/priceSystem/SalesRetailPrice/components/MultiHeaderTable.vue'
import { ImportGoodsRetailPrice, GetSuggestRetailPriceVerifyDataRetailPrice, GetEffectedRetailPriceData } from '@/api/priceSystem'
// 上传模板
import UploadTemplate from '@/components/UploadTemplate'
import { number_format } from '@/utils/index'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    FormItemCom,
    MultipleSelectPop,
    MultiHeaderTable,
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
      multipleSelection: [],
      subjectOrCustomersList: [],
      pickerOptions: '',
      module: 'sales',
      docModel: 'SalesRetailPrice',
      templateCode: 'RetailPrice',
      flagType: +this.$route.query.type,
      baseInfo: {},
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除i
      type: '',
      rules: {
        amount: [{ required: true, message: '请输入金额', trigger: 'blur' }]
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
      transferObject: {},
      isAllSelect: false
    }
  },
  computed: {
    isShow() {
      return this.isAllSelect ? this.multipleSelection.length / 2 : this.multipleSelection.length
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    amountFormat,
    deepClone,
    number_format,

    /**
     * @description: 表格多选
     */
    getSelectionData(data) {
      this.multipleSelection = data
      this.isAllSelect = false
    },

    /**
     * @description: 表格全选
     */
    getAllSelectionData(data) {
      this.multipleSelection = data
      this.isAllSelect = true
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
        docModel: 'SalesRetailPrice',
        queryName: 'GetRetailPriceAddEdit',
        query: {
          id: this.$route.query.id
        },
        page_no: 1,
        page_size: 999
      }
      const res = await this.GetPageList(params)
      res && this.processVue2Data(res)
    },

    /**
     * @description: 处理数据
     * @param {type}
     * @return {type}
     */
    processVue2Data(originalData) {
      if (!Array.isArray(originalData)) return

      // 构建 channel_type 映射表
      const channelTypeMap = (this.baseInfo.price_channel_type || []).reduce((map, { value, name }) => {
        map[value] = name
        return map
      }, {})

      const result = []

      originalData.forEach((item, index) => {
        item.line_no = index + 1 // 设置行号
        const {
          id,
          wdt_goods_no,
          remark,
          recommended_retail_price,
          suggest_price_detail_id,
          line_no,
          goods_name,
          currency_code,
          currency_name,
          channel_price_list = []
        } = item

        channel_price_list.forEach(channel => {
          // 拷贝除 id 和 line_no 之外的 channel 属性，并进行 _rate 转换
          const cleanedChannel = Object.entries(channel).reduce((acc, [key, value]) => {
            if (key !== 'id' && key !== 'line_no') {
              acc[key] = key.includes('_rate') ? number_format((value * 100)) + (this.flagType === 3 ? '%' : '') : value
            }
            return acc
          }, {})

          const mergedItem = {
            id,
            wdt_goods_no,
            remark,
            line_no,
            recommended_retail_price,
            goods_name,
            currency_code,
            currency_name,
            suggest_price_detail_id,
            ...cleanedChannel,
            channel_name: channelTypeMap[channel.channel_type] || '',
            status_name: [1, 4].includes(this.flagType) ? '' : item.status_name
          }

          result.push(mergedItem)
        })
      })

      this.$set(this.formdata, 'detail_list', result)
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
      this.baseInfo = await this.fetchBaseInfo('price_channel_type,price_level_type')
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
      ImportGoodsRetailPrice({ file_path }).then((res) => {
        if (res.data.res_status_code === '0') {
          const { res_content } = res.data
          // 1. 将原数组的id获取，形成ids
          const ids = this.formdata.detail_list.map((item) => item.id)
          this.slotDelIds = ids.join(',')
          // 2. 将res_content的id获取，形成ids

          const list = deepClone(res_content)
          if (list) {
            this.processVue2Data(list)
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
    selectHandle(data) {
      // 校验建议零售价data过滤出currency_code，wdt_goods_no字段
      const list = data.map((item) => {
        return {
          currency_code: item.currency_code,
          wdt_goods_no: item.wdt_goods_no,
          apply_no: item.apply_no,
          id: this.$route.query.id || 0
        }
      })
      GetSuggestRetailPriceVerifyDataRetailPrice(list).then((res) => {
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
            // 一条数据复制成两条  根据渠道字段 channel 分为两条数据，一条是 品牌直营  一条是分销运营
            const result = data.filter((item) => validList.map((item) => item.wdt_goods_no).includes(item.wdt_goods_no))
            this.getPriceHandle(result)
          }
        }
      })
    },

    /**
     * @description: 处理数据
     * @param {type}
     * @return {type}
     */
    // 获取生效中价格
    getPriceHandle(data) {
      const goods_list = data.map((item) => {
        return {
          wdt_goods_no: item.wdt_goods_no,
          currency_code: item.currency_code
        }
      })
      GetEffectedRetailPriceData({ goods_list }).then((res) => {
        if (res && res.data && res.data.res_content) {
          const result = res.data.res_content
          // 将行状态初始化，根据priceCheckHistoryRecordItemVMs将每条数据分为2条
          const tempList = []
          result.forEach((item) => {
            item.priceCheckHistoryRecordItemVMs.forEach((channel) => {
              const newRow = { ...item, ...channel }
              tempList.push(newRow)
            })
          })
          const list = [...this.formdata.detail_list, ...this.convertTableDataByChannel(data)]
          // 根据currency_code + wdt_goods_no将list和tempList进行合并
          list.forEach((item) => {
            const tempItem = tempList.find((temp) => temp.wdt_goods_no === item.wdt_goods_no && temp.currency_code === item.currency_code && temp.channel_type === +item.channel_type)
            if (tempItem) {
              const cleanedChannel = Object.entries(tempItem).reduce((acc, [key, value]) => {
                if (key !== 'id' && key !== 'line_no') {
                  acc[key] = key.includes('_rate') ? number_format((value * 100)) + (this.flagType === 3 ? '%' : '') : value
                }
                return acc
              }, {})

              // 合并后的属性赋值给item
              Object.assign(item, cleanedChannel)
            }
          })
          // 转换数据
          this.$set(this.formdata, 'detail_list', list)
        }
      })
    },

    /**
     * 将单一数据按渠道拆分为多行数据
     * @param {Array} data - 原始表格数据
     * @returns {Array} - 按渠道拆分后的表格数据
     */
    convertTableDataByChannel(data) {
      const channels = this.baseInfo.price_channel_type || []
      const list = []
      // 遍历原始数据
      data.forEach((row, index) => {
        row.id = 0
        row.status_name = ''
        row.line_no = (this.formdata.detail_list.length / 2) + index + 1 // 重置行号
        // 为每个渠道创建一条记录
        channels.forEach(item => {
          // 创建新对象，包含原始对象的所有属性，并添加channel
          const obj = {
            daily_price: '',
            a_level_price: '',
            s_level_price: '',
            private_domain_price: '',
            channel_type: item.value,
            channel_name: item.name,
            remark: ''
          }

          const newRow = { ...row, ...obj }
          list.push(newRow)
        })
      })
      return list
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
      const list = []
      // 过滤已经选择的数据
      this.initialQuery = {}
      if (this.formdata.detail_list && this.formdata.detail_list.length > 0) {
        this.formdata.detail_list.forEach((item) => {
          list.push(item.suggest_price_detail_id)
        })
        // 去重
        const uniqueList = [...new Set(list)]
        const suggest_price_detail_ids = uniqueList.join(',')
        this.initialQuery.filter_ids = suggest_price_detail_ids
      }
    },

    /**
 * @description: 页面假删除（修改后）
 */
    handleRemove() {
      // 获取所有选中行的 id（假设合并行有相同的 id）
      const selectedIds = this.multipleSelection.map(item => item.suggest_price_detail_id) // 关键修改点

      // 过滤需要保留的数据（删除所有关联的 id）
      this.listRowDel(selectedIds)
    },

    /**
 * @description: 删除事件（修改后）
 * @param {Array} ids 需要删除的分组ID数组
 */
    listRowDel(ids) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const list = this.formdata.detail_list

        // 新数组：保留不需要删除的项
        const newList = list.filter(element => {
          const shouldDelete = ids.includes(element.suggest_price_detail_id) // 关键修改点

          if (shouldDelete && element.id !== 0 && this.flagType === 2) {
            this.deleteIds.push(element.id)
          }

          return !shouldDelete // 反向过滤
        })
        this.slotDelIds = [...new Set(this.deleteIds)].join(',') // 去重
        this.$set(this.formdata, 'detail_list', newList)
        this.initialClearSelectPop()
      }).catch(() => {
        this.$message({ type: 'info', message: '已取消' })
      })
    },

    // 导入数据
    importData() {
      // 提示会清空数据
      const list = deepClone(this.$refs.MultiHeaderTable.tableData)
      list.length > 0 ? (this.$confirm('导入数据会清空当前数据，是否继续？', '提示', {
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
            // 处理数据：根据wdt_goods_no判断，将wdt_goods_no相同的数据处理成一条数据，格式 list = [{id:'',wdt_goods_no:'',remark:'',currency_code:'',channel_price_list:[{channel_type:'1',daily_price:'',a_level_price:'',s_level_price:'',private_domain_price:''},{channel_type:'2',daily_price:'',a_level_price:'',s_level_price:'',private_domain_price:''}]}]
            const originalData = deepClone(this.$refs.MultiHeaderTable.tableData)
            if (originalData.length === 0) {
              return this.$message.error('请选择货品')
            }
            // 如果数据大于200条，需要提示
            if (originalData.length > 200) {
              return this.$message.error('货品数量不能超过200条')
            }
            const list = this.transformData(originalData)
            // 复制的时候，处理id=0
            if (list > 0 && this.flagType === 4) {
              list.forEach((item) => {
                item.id = 0
              })
            }

            const testTableDataCp = Object.assign(
              [],
              list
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

    transformData(originalData) {
      // 1. 按 wdt_goods_no 分组
      const grouped = originalData.reduce((acc, item) => {
        const key = item.suggest_price_detail_id
        if (!acc[key]) {
          acc[key] = {
            id: item.id, // 转换为字符串类型
            suggest_price_detail_id: key,
            wdt_goods_no: item.wdt_goods_no,
            currency_code: item.currency_code,
            remark: item.remark,
            channel_price_list: []
          }
        }

        // 2. 提取渠道价格信息
        acc[key].channel_price_list.push({
          channel_type: item.channel_type,
          daily_price: item.daily_price,
          a_level_price: item.a_level_price,
          s_level_price: item.s_level_price,
          private_domain_price: item.private_domain_price,
          remark: item.remark
        })

        return acc
      }, {})

      // 3. 转换为数组格式
      return Object.values(grouped)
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
