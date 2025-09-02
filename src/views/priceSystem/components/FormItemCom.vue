<template>
  <div>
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
          <el-form-item label="调整单号" prop="apply_no">
            <el-input
              v-model.trim="formdata.apply_no"
              disabled
              clearable
              placeholder="待生成"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="单据状态" prop="status">
            <el-select
              v-model="formdata.status"
              filterable
              disabled
              clearable
              placeholder="草稿"
              style="width: 100%"
              class="filter-item"
            >
              <el-option
                v-for="item in baseInfo.SuggestRetailStatusEnum || baseInfo.SaleStatusEnum"
                :key="item.value"
                :label="item.name"
                :value="+item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :md="6" :lg="6">
          <el-form-item label="所在部门" prop="apply_department_id">
            <el-select
              v-model="formdata.apply_department_id"
              filterable
              clearable
              placeholder="请选择"
              style="width: 100%"
              class="filter-item"
            >
              <el-option
                v-for="item in departmentList"
                :key="+item.id"
                :label="item.name"
                :value="+item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>

        <el-col v-if="['SalesGoodsSupplyPrice','SalesBrandDiscount'].includes(actionType)" :span="6">
          <el-form-item label="业务模式" prop="business_mode">
            <el-select v-model="formdata.business_mode" placeholder="请选择" style="width: 100%" @change="changeBusinessMode">
              <el-option
                v-for="item in baseInfo.purchase_mode"
                :key="item.value"
                :label="item.name"
                :value="+item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-else :span="6">
          <el-form-item label="业务类型" prop="business_type">
            <el-select
              v-model="formdata.business_type"
              filterable
              clearable
              :disabled="['SalesSuggestRetailPrice','SalesRetailPrice','DaboClassWarning'].includes(actionType)"
              placeholder="请选择"
              class="filter-item"
              style="width: 100%"
              @change="changeBusinessType"
            >
              <el-option
                v-for="item in businessTypeList"
                :key="item.value"
                :label="item.name"
                :value="+item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="12">
          <el-form-item label="调整标题" prop="title">
            <el-input
              v-model.trim="formdata.title"
              clearable
              placeholder="请填写"
            />
          </el-form-item>
        </el-col>
        <!-- 生效时间 -->
        <el-col v-if="actionType !== 'SalesCanSellerGood'" :span="6">
          <el-form-item label="生效时间" prop="effect_time">
            <el-date-picker
              v-model="formdata.effect_time"
              :picker-options="pickerOptionsStart"
              type="date"
              clearable
              placeholder="请选择"
              value-format="yyyy-MM-dd"
              format="yyyy-MM-dd"
              style="width: 100%"
              class="filter-item"
              @change="changeTime(formdata.effect_time,'effect_time')"
            />
          </el-form-item>
        </el-col>
        <!-- 失效时间 -->
        <el-col v-if="['RetailPriceWarning','DaboClassWarning','SalesBrandDiscount','SalesGoodsSupplyPrice'].includes(actionType)" :span="6">
          <el-form-item label="失效时间" prop="lose_effect_time">
            <el-date-picker
              v-model="formdata.lose_effect_time"
              type="date"
              clearable
              :picker-options="pickerOptionsStart"
              :disabled="formdata.business_type === 1 && actionType === 'RetailPriceWarning'"
              placeholder="请选择"
              value-format="yyyy-MM-dd"
              format="yyyy-MM-dd"
              style="width: 100%"
              class="filter-item"
              @change="changeTime(formdata.lose_effect_time,'lose_effect_time')"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="12">
          <el-form-item label="备注" prop="remark">
            <el-input
              v-model.trim="formdata.remark"
              type="textarea"
              placeholder="请填写备注，不超过200个字符"
              maxlength="200"
              clearable
              autosize
              show-word-limit
            />
          </el-form-item>
        </el-col>
        <el-col v-if="['SalesGoodsSupplyPrice','SalesBrandDiscount'].includes(actionType)" :span="6">
          <el-form-item :label="`${actionType === 'SalesGoodsSupplyPrice' ? '活动' : '折扣'}类型`" prop="business_type">
            <el-select
              v-model="formdata.business_type"
              filterable
              clearable
              placeholder="请选择"
              class="filter-item"
              style="width: 100%"
              @change="changeBusinessType"
            >
              <el-option
                v-for="item in businessTypeList"
                :key="item.value"
                :label="item.name"
                :value="+item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="18">
          <el-form-item label="附件" prop="file_list">
            <UploadFile
              id="logo2"
              :is-allow="flagType !== 3"
              :version="2"
              :files.sync="formdata.file_list"
              :max-files="5"
              :disabled="flagType == 3"
              class="uploadClas"
              @changeFileList="uploadFile"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import UploadFile from '@/components/UploadFile'
import { GetBaseData } from '@/api/common'
import Api from '@/api/platformRecharge/index'
export default {
  components: {
    UploadFile
  },
  props: {
    formData: {
      type: Object,
      default: () => {}
    },
    actionType: {
      type: String,
      default: ''
    },
    detailListLength: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      formdata: {
        apply_no: '',
        status: 0,
        apply_department_id: null,
        business_type: null,
        remark: '',
        effect_time: '',
        business_mode: null,
        title: '',
        file_list: []
      },
      baseInfo: {},
      businessTypeList: [],
      departmentList: [],
      flagType: +this.$route.query.type,
      previousBusinessType: null,
      // 必填：所在部门，业务类型，调整标题，生效时间
      rules: {
        apply_department_id: [{ required: true, message: '请选择所在部门', trigger: 'blur' }],
        business_type: [{ required: true, message: '请选择业务类型', trigger: 'blur' }],
        effect_time: [{ required: true, message: '请选择生效时间', trigger: 'blur' }],
        title: [{ required: true, message: '请填写调整标题', trigger: 'blur' }],
        business_mode: [{ required: true, message: '请选择业务模式', trigger: ['change', 'blur'] }]
      },
      pickerOptionsStart: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7 // 当天及未来不可选
        }
      }
    }
  },
  watch: {
    formData: {
      handler(val) {
        this.formdata = val
        // 申请部门
        const status = this.departmentList.some(v => v.id === this.formdata.apply_department_id)
        if (!status) {
          const { apply_department_id, department_name } = this.formdata
          const obj = {
            name: department_name,
            id: apply_department_id
          }
          this.$set(this.departmentList, this.departmentList.length, obj)
        }
      },
      deep: true
    }
  },
  created() {
    this.getInfo()
    this.getCurrentUserDeptList()
    // 生效时间
    if (['RetailPriceWarning', 'SalesBrandDiscount', 'SalesGoodsSupplyPrice'].includes(this.actionType)) {
      this.$set(this.formdata, 'lose_effect_time', '9999-12-31')
    }
    // 客户品牌折扣生效时间默认当前
    if (['SalesBrandDiscount', 'SalesGoodsSupplyPrice'].includes(this.actionType)) {
      this.$set(this.formdata, 'effect_time', new Date().toISOString().split('T')[0])
    }
  },
  methods: {
    // 初始化
    /**
     * @description: 基础数据源下拉数据
     * @param {type}
     * @return {type}
     */
    getCurrentUserDeptList() {
      // 申请部门
      Api.GetCurrentUserDeptList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.departmentList = response.data.res_content
          if (this.departmentList.length === 1) {
            this.$set(
              this.formdata,
              'apply_department_id',
              this.departmentList[0].id
            )
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    async getInfo() {
      // 配置映射表 - 维护不同操作类型对应的数据配置
      const BASE_DATA_CONFIG = {
        RetailPriceWarning: {
          codeTypes: 'warning_business_type,SuggestRetailStatusEnum',
          dataKey: 'warning_business_type'
        },
        DaboClassWarning: {
          codeTypes: 'live_business_type,SuggestRetailStatusEnum',
          dataKey: 'live_business_type'
        },
        // 销售建议价和销售零售价使用相同配置
        SalesSuggestRetailPrice: {
          codeTypes: 'sell_price_type,SuggestRetailStatusEnum',
          dataKey: 'sell_price_type'
        },
        SalesRetailPrice: {
          codeTypes: 'sell_price_type,SuggestRetailStatusEnum',
          dataKey: 'sell_price_type'
        },
        // 客户品牌折扣
        SalesBrandDiscount: {
          codeTypes: 'sell_customer_type,SuggestRetailStatusEnum,purchase_mode',
          dataKey: 'sell_customer_type'
        },
        // 客户供货价
        SalesGoodsSupplyPrice: {
          codeTypes: 'supply_business_type,SuggestRetailStatusEnum,purchase_mode',
          dataKey: 'supply_business_type'
        },
        // 客户可售
        SalesCanSellerGood: {
          codeTypes: 'sell_goods_type,SaleStatusEnum',
          dataKey: 'sell_goods_type'
        }
      }
      const { actionType } = this

      // 获取对应配置，不存在时给予友好提示
      const config = BASE_DATA_CONFIG[actionType]
      if (!config) {
        console.error(`未知的 actionType: ${actionType}`)
        return
      }

      try {
        // 请求基础数据
        const response = await GetBaseData({ codetypes: config.codeTypes })

        // 处理响应状态
        if (response.data.res_status_code !== '0') {
          throw new Error(response.data.res_message || '获取基础数据失败')
        }

        // 处理成功响应
        this.baseInfo = response.data.res_content
        this.businessTypeList = this.baseInfo[config.dataKey]

        // 安全设置默认业务类型
        const defaultValue = this.businessTypeList[0] && this.businessTypeList[0].value
        this.formdata.business_type = defaultValue ? Number(defaultValue) : null
        this.previousBusinessType = this.formdata.business_type
        // 如果是客户供货价，设置默认业务模式
        if (['SalesGoodsSupplyPrice', 'SalesBrandDiscount'].includes(actionType)) {
          this.formdata.business_mode = Number(this.baseInfo.purchase_mode[0].value)
        }
        this.$emit('changeBusinessType', this.formdata.business_type)
      } catch (error) {
        // 统一错误处理
        this.$message({
          type: 'error',
          message: `数据加载失败: ${error.message}`
        })
      }
    },

    uploadFile(fileList) {
      this.formdata.file_list = fileList
    },
    // 必填校验方法
    checkRequired() {
      return new Promise((resolve, reject) => {
        this.$refs.formSlots.validate((valid) => {
          if (valid) {
            resolve({
              valid: true,
              formData: this.formdata
            })
          } else {
            reject(new Error('表单校验不通过'))
          }
        })
      })
    },
    changeBusinessType(val) {
      // 处理客户品牌折扣的业务类型切换
      if (['SalesBrandDiscount', 'SalesCanSellerGood'].includes(this.actionType)) {
        if (this.detailListLength) {
          this.$confirm('切换业务类型将清空已选择的数据，是否继续?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            this.previousBusinessType = this.formdata.business_type
            // 通知父组件清空明细
            this.$emit('confirmClearDetail', val)
            this.handleBusinessTypeChange(val)
          }).catch(() => {
            // 取消切换，恢复之前的值
            this.formdata.business_type = this.previousBusinessType
          })
        } else {
          this.handleBusinessTypeChange(val)
        }
      } else {
        this.handleBusinessTypeChange(val)
      }
    },

    // 处理业务类型变更的具体逻辑
    handleBusinessTypeChange(val) {
      if (this.actionType === 'RetailPriceWarning') {
        if (val === 1) {
          this.$set(this.formdata, 'lose_effect_time', '9999-12-31')
        } else {
          this.$set(this.formdata, 'lose_effect_time', '')
        }
      }

      this.$emit('changeBusinessType', val)
    },

    // 日期选择器的change事件
    changeTime(val, type) {
      this.$emit('changeTime', {
        type,
        val
      })
    },
    changeBusinessMode(val) {
      this.$emit('changeBusinessMode', val)
    }
  }
}
</script>

<style>

</style>
