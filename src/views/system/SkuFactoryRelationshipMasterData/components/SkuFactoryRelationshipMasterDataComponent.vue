<template>
  <!-- SKU工厂关系主数据组件 -->
  <el-form
    ref="ruleForm"
    :model="formData"
    :rules="rules"
    :disabled="operation_type === 'view' && type === '2'"
    label-width="180px"
  >
    <el-row :gutter="10">
      <el-col :span="16">
        <el-form-item
          :class="calssCom('material_id')"
          label="SKU名称"
          prop="material_id"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('material_id')"
            @mouseleave="mouseleaveType('material_id')"
          >
            <div v-if="showFn('material_id')" class="tips">
              {{ changeObj["material_id"] }}
            </div>
            <el-select
              v-model="formData.material_id"
              :remote-method="remoteGoodsName"
              remote
              clearable
              :disabled="formData.status===40"
              class="w100"
              placeholder="选择物料编码/名称"
              filterable
              @change="handleSelectChange"
            >
              <el-option
                v-for="item in materialGoodsList"
                :key="item.material_id"
                :label="'【'+item.wdt_spec_no+'】'+item.goods_name"
                :value="item.material_id"
              >
                <!-- 动态绑定 Tooltip -->
                <el-tooltip
                  v-if="shouldShowTooltip(item)"
                  effect="dark"
                  :content="'【'+item.wdt_spec_no+'】'+item.goods_name"
                  placement="left"
                >
                  <div style="max-width: 600px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                    【{{ item.wdt_spec_no }}】{{ item.goods_name }}
                  </div>
                </el-tooltip>
                <!-- 不需要 Tooltip 的情况 -->
                <div v-else style="max-width: 600px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                  【{{ item.wdt_spec_no }}】{{ item.goods_name }}
                </div>
              </el-option>
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('status_name')" label="状态" prop="status_name">
          <div
            class="max-width"
            @mouseenter="mouseoverType('status_name')"
            @mouseleave="mouseleaveType('status_name')"
          >
            <div v-if="showFn('status_name')" class="tips">
              {{ changeObj["status_name"] }}
            </div>
            <el-input
              v-model="formData.status_name"
              disabled
              placeholder="状态"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>

    </el-row>
    <el-row :gutter="10">
      <el-col v-if="+type === 1" :span="16">
        <el-form-item :class="calssCom('provider_no_list')" label="协同委外供应商" prop="provider_no_list">
          <div
            class="max-width"
            @mouseenter="mouseoverType('provider_no_list')"
            @mouseleave="mouseleaveType('provider_no_list')"
          >
            <div v-if="showFn('provider_no_list')" class="tips">
              {{ changeObj["provider_no_list"] }}
            </div>
            <el-select
              v-model="formData.provider_no_list"
              clearable
              multiple
              placeholder="协同委外供应商"
              filterable
            >
              <el-option
                v-for="item in providerList"
                :key="item.provider_no"
                :label="item.provider_name"
                :value="item.provider_no"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col v-if="+type === 2" :span="16">
        <el-form-item :class="calssCom('provider_no')" label="协同委外供应商" prop="provider_no">
          <div
            class="max-width"
            @mouseenter="mouseoverType('provider_no')"
            @mouseleave="mouseleaveType('provider_no')"
          >
            <div v-if="showFn('provider_no')" class="tips">
              {{ changeObj["provider_no"] }}
            </div>
            <el-select
              v-model="formData.provider_no"
              clearable
              :disabled="formData.status===40"
              placeholder="协同委外供应商"
              filterable
            >
              <el-option
                v-for="item in providerList"
                :key="item.provider_no"
                :label="item.provider_name"
                :value="item.provider_no"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col v-if="+type === 1 && (formData.material_category === '001' || formData.material_category === '002')" :span="8">
        <el-form-item :class="calssCom('is_bom_expand')" prop="is_bom_expand">
          <div
            class="max-width"
            @mouseenter="mouseoverType('is_bom_expand')"
            @mouseleave="mouseleaveType('is_bom_expand')"
          >
            <div v-if="showFn('is_bom_expand')" class="tips">
              {{ changeObj["is_bom_expand"] }}
            </div>
            <el-checkbox v-model="formData.is_bom_expand" label="根据BOM展开" />
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="24">
        <el-form-item :class="calssCom('remark')" label="备注" prop="remark">
          <div
            class="max-width"
            @mouseenter="mouseoverType('remark')"
            @mouseleave="mouseleaveType('remark')"
          >
            <div v-if="showFn('remark')" class="tips">
              {{ changeObj["remark"] }}
            </div>
            <el-input
              v-model="formData.remark"
              v-trim
              :disabled="Object.keys(changeObj).includes('remark')"
              placeholder="请输入"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>
<script>
import '@/styles/baseData/index.scss'
import { mouseoverType, mouseleaveType, filterObjKeys, getMasterBaseData, getChangeApplyCurrentFiled, getLockInfo } from '@/components/CommonMasterData/goodsFile.js'
import { GetManufacureProviders } from '@/api/baseInfo'
import {
  QueryMaterialByName // 远程搜索
} from '@/api/systemApi/skuFactoryRelationshipMasterData'
import { debounce } from 'lodash'
export default {
  name: 'SkuFactoryRelationshipMasterDataComponent',
  components: {
  },
  props: {
    type: {
      type: [String, Number],
      default: ''
    },
    // eslint-disable-next-line vue/prop-name-casing
    operation_type: {
      type: [String],
      default: ''
    },
    applyId: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {
      redList: [], // 红色标识
      changeObj: {},
      changeObjRed: {},
      changeObjYellow: {},
      baseInfo: {},
      formData: {
        status_name: '草稿',
        status: 20
      },
      visible: {}, // 用于存储哪些字段应当显示
      materialGoodsList: [],
      providerList: [],
      rules: {
        material_id: [
          { required: true, message: '请选择成品', trigger: 'blur' }
        ],
        provider_no_list: [
          { required: true, message: '请选择', trigger: 'blur' }
        ],
        provider_no: [
          { required: true, message: '请选择', trigger: 'blur' }
        ]

      },
      arrTransferInt: []

    }
  },
  computed: {
    calssCom() {
      return function(key) {
        const class1 = this.redList.includes(key) ? 'red' : ''
        const class2 = (this.operation_type !== 'view' && Object.keys(this.changeObj).includes(key)) ? 'yellow' : ''
        return [class1, class2]
      }
    }

  },

  watch: {
    operation_type: {
      handler: function(newVal, oldVal) {
        if (newVal === 'view' && this.type === '2') {
          this.changeObj = this.changeObjRed
        }
        if (newVal === 'edit') {
          this.changeObj = this.filterObjKeys(this.changeObjYellow, this.redList)
        }
      },
      immediate: true,
      deep: true
    }

  },

  created() {
    this.initInfo()
  },
  methods: {
    mouseoverType,
    mouseleaveType,
    filterObjKeys,
    getMasterBaseData,
    getChangeApplyCurrentFiled,
    getLockInfo,
    showFn(type, status) {
      return this.visible[type] || false
    },

    /**
     * @description: 判断字符长度
     * @param {*} item
     * @return {*}
     */
    shouldShowTooltip(item) {
      const text = `【${item.wdt_spec_no}】${item.goods_name}`
      return text.length > 70 // 超过 70 个字符时返回 true
    },

    /**
     * @description: 触发物料名称的选择
     * @return {*}
     */
    handleSelectChange(value) {
      if (value) {
        // 此时的 selectedOption 是完整的选中的 option 对象
        const selectedOption = this.materialGoodsList.find(option => option.material_id === value)
        // 提取所需字段
        const { material_id, wdt_spec_no, oak_spec_no, material_category } = selectedOption
        this.formData = { ...this.formData, material_id, wdt_spec_no, oak_spec_no, material_category }
      }
    },

    /**
     * @description: 初始化数据
     * @return {*}
     */
    initInfo() {
      this.GetManufacureProviders()
    },

    /**
     * @description: 初始化数据Int类型
     * @return {*}
     */
    GetManufacureProviders() {
      // 协同委外供应商
      GetManufacureProviders().then(response => {
        if (response.data.res_status_code === '0') {
          // 筛选出 is_support 为 1 的数据 且【勾选】支持协同的委外加工商
          this.providerList = response.data.res_content.filter(item => item.is_support === 1)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 物料名称远程搜素
     * @param {*} query
     * @return {*}
     */
    remoteGoodsName(query) {
      if (query) {
        this.QueryMaterialByName(query)
      } else {
        this.materialGoodsList = []
      }
    },

    QueryMaterialByName: debounce(async function(query) {
      try {
        const res = await QueryMaterialByName({ name: query })
        if (res.data.res_status_code === '0') {
          this.materialGoodsList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    async initFormData(formData) {
      const obj = {}
      getLockInfo(formData.id, 9).then(res => {
        const changeArr = res.data.res_content
        changeArr.forEach(item => {
          const key = item.value
          this.changeObjYellow[key] = item.title
        })
        if (this.applyId) {
        // 查询当前变更字段
          this.getChangeApplyCurrentFiled(this.applyId)
            .then(res => {
              this.redList = res.data.res_content.map(item => item.value)
              const changeArr = res.data.res_content
              changeArr.forEach(item => {
                const key = item.value
                obj[key] = item.current_value
                // if (key === 'outsource_provider') {
                //   obj.outsource_provider_name = item.current_value_text
                // }
                // if (key === 'business_type') {
                //   obj.business_type = Number(item.current_value)
                // }
                this.changeObjRed[key] = item.title
              })
              // 根据变更字段更新
              this.formData = { ...formData, ...obj }
              this.formatData()
            }).catch(function(err) {
              console.log(err)
            })
        } else {
          this.formData = formData
          this.formatData()
        }
      })
    },

    formatData() {
      this.arrTransferInt.forEach(key => {
        if (this.formData[key] && this.formData[key] !== null) {
          this.formData[key] = Number(this.formData[key])
        }
      })
      // 回显 sku 数据
      this.remoteGoodsName(this.formData.goods_name)
      this.$emit('finish')
    },

    /**
     * @description: 保存
     * @return {*}
     */
    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.$emit('saveCmtDetail', this.formData)
        } else {
          return false
        }
      })
    }

  }
}
</script>
<style lang="scss" scoped>
.yellow {
  ::v-deep .el-textarea.is-disabled .el-textarea__inner {
    border-color: #f59a23 !important;
    & .el-textarea.is-disabled .el-textarea__inner {
      border-color: #f59a23;
    }
  }
}
.max-width {
  width: 100%;
  /deep/ .el-select{
    width:100%
  }
    /deep/ .el-input-number{
       width:100%
    }
}
.tipsIcon{
   font-size:10px;
   color:#aaa
}
.pad_bottom10{
  margin-bottom: 10px;
}

</style>
