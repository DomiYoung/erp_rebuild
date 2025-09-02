<template>
  <div class="promotion-methods">
    <el-form ref="form" :model="form" :rules="rules" label-width="" :disabled="flagType === 3" class="form-container">
      <!-- 规则列表 -->
      <div v-for="(item, index) in form.rule_list" :key="index" class="condition-section">
        <!-- 规则类型1：显示门槛条件 -->
        <template v-if="promoteRuleType === 1">
          <div class="condition-header">
            <div class="threshold-input">
              <span class="label">门槛条件{{ index + 1 }}</span>
              <span class="prefix-text">满</span>
              <el-form-item
                :prop="`rule_list.${index}.full_num`"
                :rules="[{ required: true, message: '请输入门槛件数', trigger: 'blur' }]"
              >
                <el-input
                  v-model="item.full_num"
                  v-trim
                  oninput="value=value.replace(/^0|[^0-9]/g,'')"
                  :maxlength="19"
                  placeholder="请输入"
                  clearable
                  class="number-input"
                >
                  <template slot="append">件</template>
                </el-input>
              </el-form-item>
              <el-checkbox
                v-model="item.is_gift"
                :true-label="0"
                :false-label="1"
                class="gift-checkbox"
                @change="handleNoGiftChange($event, index)"
              >
                不赠送商品
              </el-checkbox>
            </div>
            <el-button
              v-if="form.rule_list.length > 1"
              type="text"
              size="small"
              class="delete-btn"
              @click="() => handleRemoveCondition(index)"
            >
              删除条件
            </el-button>
          </div>
        </template>

        <!-- 赠送商品部分 -->
        <div v-if="item.is_gift === 1" class="gift-section" :class="{ 'no-threshold': promoteRuleType === 2 }">
          <div class="gift-condition">
            <!-- 赠送条件标题栏 -->
            <div class="condition-title">
              <span class="label">{{ promoteRuleType === 1 ? '赠送条件' : `赠送条件${index + 1}` }}</span>
              <el-button
                v-if="form.rule_list.length > 1 && promoteRuleType === 2"
                type="text"
                size="small"
                class="delete-btn"
                @click="() => handleRemoveCondition(index)"
              >
                删除条件
              </el-button>
            </div>

            <!-- 赠送条件表单 -->
            <div class="gift-form">
              <div class="purchase-condition">
                <el-form-item
                  v-if="item.is_gift === 1"
                  :prop="`rule_list.${index}.purchase_type`"
                  :rules="[{ required: true, message: '请选择赠送条件', trigger: 'change' }]"
                  class="form-item-select"
                >
                  <el-select
                    v-model="item.purchase_type"
                    placeholder="请选择"
                    clearable
                    class="condition-select"
                  >
                    <el-option
                      v-for="val in purchaseTypeList"
                      :key="+val.value"
                      :label="val.name"
                      :value="+val.value"
                    />
                  </el-select>
                </el-form-item>

                <span class="prefix-text">{{ promoteRuleType === 1 ? '每满' : '满' }}</span>

                <el-form-item
                  v-if="item.is_gift === 1"
                  :prop="promoteRuleType === 1 ? `rule_list.${index}.every_full_num` : `rule_list.${index}.full_num`"
                  :rules="[{ required: true, message: '请输入件数', trigger: 'blur' }]"
                  class="form-item-input"
                >
                  <el-input
                    v-trim
                    :value="promoteRuleType === 1 ? item.every_full_num : item.full_num"
                    oninput="value=value.replace(/^0|[^0-9]/g,'')"
                    :maxlength="19"
                    placeholder="请输入"
                    clearable
                    class="number-input"
                    @input="val => handleFullNumInput(val, index)"
                  >
                    <template slot="append">件</template>
                  </el-input>
                </el-form-item>
              </div>
            </div>
          </div>

          <!-- 赠送商品选择部分 -->
          <div class="gift-goods">
            <div class="gift-type">
              <span class="label">赠送商品</span>
              <el-checkbox
                v-model="item.is_same_goods_gift"
                :true-label="1"
                :false-label="0"
                class="same-goods-checkbox"
                @change="(val) => handleSameGoodsChange(val, index)"
              >
                同货品赠送
              </el-checkbox>

              <el-tooltip
                v-if="!canAddGiftGoods(index)"
                :content="getAddGiftDisabledTip(index)"
                placement="top"
              >
                <el-button
                  v-if="!item.is_same_goods_gift && flagType !== 3"
                  class="add-gift-btn"
                  round
                  type="default"
                  icon="el-icon-plus"
                  disabled
                >
                  添加
                </el-button>
              </el-tooltip>

              <el-button
                v-if="!item.is_same_goods_gift && flagType !== 3"
                class="add-gift-btn"
                round
                type="default"
                icon="el-icon-plus"
                @click="() => handleAddGiftGoods(index)"
              >
                添加
              </el-button>
            </div>

            <!-- 同货品赠送表单 -->
            <div v-if="item.is_same_goods_gift === 1" class="same-goods-form">
              <el-form-item
                :prop="`rule_list.${index}.gift_num`"
                :rules="[{ required: true, message: '请输入赠送件数', trigger: 'blur' }]"
              >
                <span class="label">赠送</span>
                <el-input
                  v-model="item.gift_num"
                  v-trim
                  oninput="value=value.replace(/^0|[^0-9]/g,'')"
                  :maxlength="19"
                  placeholder="请输入"
                  clearable
                  class="number-input gift-num-input"
                >
                  <template slot="append">件</template>
                </el-input>
              </el-form-item>
            </div>

            <!-- 赠品列表表格 -->
            <el-table
              v-if="!item.is_same_goods_gift"
              v-loading="loading"
              :data="item.rule_goods_list"
              class="gift-table"
              row-key="webId"
              border
              fit
              default-expand-all
              type="tree"
              :tree-props="{children: 'replace_goods_list'}"
            >
              <el-table-column
                v-for="field in detailsFieldConf"
                :key="field.field_code"
                :prop="field.field_code"
                :label="field.field_name"
                :width="['goods_name','line_no'].includes(field.field_code)? field.field_width : null"
                :align="field.text_align"
              >
                <template slot-scope="scope">
                  <el-input
                    v-if="field.field_code === 'gift_num' && scope.row.replace_goods_list && flagType !== 3"
                    v-model="scope.row[field.field_code]"
                    v-trim
                    oninput="value=value.replace(/^0|[^0-9]/g,'')"
                    :maxlength="19"
                    placeholder="请输入"
                    clearable
                    :class="['table-input', { 'input-error': isTableInputError(scope.row) }]"
                  />
                  <span v-else>{{ scope.row[field.field_code] }}</span>
                </template>
              </el-table-column>

              <el-table-column v-if="flagType !== 3" label="操作" width="200" align="left">
                <template slot-scope="scope">
                  <div class="table-operations">
                    <el-button type="text" size="small" @click="() => handleRemoveGoodsRow(index, scope.row)">删除</el-button>
                    <el-button
                      v-if="scope.row.replace_goods_list && canAddGiftGoods(index)"
                      type="text"
                      size="small"
                      @click="() => handleGiftExchange(index, scope.row)"
                    >
                      可替换赠品
                    </el-button>
                    <el-tooltip v-if="!canAddGiftGoods(index)" :content="getAddGiftDisabledTip(index)" placement="top">
                      <el-button
                        v-if="scope.row.replace_goods_list"
                        type="text"
                        size="small"
                        disabled
                      >
                        可替换赠品
                      </el-button>
                    </el-tooltip>
                    <el-button
                      v-if="!scope.row.replace_goods_list"
                      type="text"
                      size="small"
                      @click="() => handleSetAsDefault(index, scope.row)"
                    >
                      设为默认
                    </el-button>
                  </div>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>

      <!-- 添加条件按钮 -->
      <div v-if="form.rule_list.length < 10" class="add-condition">
        <el-button type="text" size="small" icon="el-icon-plus" @click="handleAddCondition">添加条件</el-button>
        <span class="tip-text">最多10级，每级优惠不可重加。即消费达高级的优惠后,则不享受低级的优惠。</span>
      </div>

      <!-- 选择商品弹窗 -->
      <MultipleSelectPop
        ref="MultipleSelectPop"
        :dialog-title="'选择货品'"
        :search-fields="searchFields"
        :api-config="apiConfig"
        :base-data-types="baseDataTypes"
        :initial-query="initialQuery"
        @select="handleGoodsSelect"
      />
    </el-form>
  </div>
</template>

<script>
import { GetUserListField } from '@/api/erpCommon'
// / 选择弹框
import MultipleSelectPop from '@/components/MultipleSelectPop/index.vue'
import { GetBaseData } from '@/api/common'
export default {
  name: 'PromotionMethods',
  components: {
    MultipleSelectPop
  },
  props: {
    // 规则列表
    list: {
      type: Array,
      default: () => []
    },
    // ProductRange组件的数据
    productRangeData: {
      type: Array,
      default: () => []
    },
    // 促销规则类型
    promoteRuleType: {
      type: Number,
      default: 1 // 默认值为1
    }
  },
  data() {
    return {
      loading: false,
      rule_list: [{
        purchase_type: 1,
        is_gift: 1,
        is_same_goods_gift: 0,
        full_num: null,
        every_full_num: null,
        gift_num: null,
        rule_goods_list: []
      }],
      flagType: Number(this.$route.query.type),
      purchaseTypeList: [],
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
      currentRuleIndex: 0,
      goodsIndex: null,
      detailsFieldConf: [],
      type: null,
      transferObject: {},
      row: {},
      index: null,
      form: {
        rule_list: [{
          purchase_type: 1,
          is_gift: 1,
          is_same_goods_gift: 0,
          full_num: null,
          every_full_num: null,
          gift_num: null,
          rule_goods_list: []
        }]
      },
      rules: {
        'rule_list': {
          type: 'array',
          defaultField: {
            type: 'object',
            required: true,
            fields: {} // 将在 watch 中动态设置
          }
        }
      },
      tableInputErrors: []
    }
  },
  watch: {
    // 监听 form.rule_list 的变化，动态更新校验规则
    'form.rule_list': {
      handler(newVal) {
        if (newVal) {
          newVal.forEach((_, index) => {
            this.$set(this.rules.rule_list.defaultField.fields, index, this.createRules(index))
          })
        }
      },
      deep: true,
      immediate: true
    },
    list: {
      handler(newVal) {
        if (newVal && newVal.length) {
          this.form.rule_list = JSON.parse(JSON.stringify(newVal))
          this.initializeWebIds()
        }
      },
      immediate: true
    },
    productRangeData: {
      handler(newVal) {
        // 当ProductRange数据变化时，重新计算是否可以添加
        this.$forceUpdate()
      },
      immediate: true
    },
    // 检测促销规则，当促销规则=2，需要排查form.rule_list中是否有is_gift = 0 的数据，有需要过滤掉
    promoteRuleType: {
      handler(newVal) {
        if (newVal === 2) {
          this.form.rule_list = this.form.rule_list.filter(rule => rule.is_gift !== 0)
        }
      },
      immediate: true
    }
  },
  created() {
    this.getFieldList()
    this.getInfo()
  },
  methods: {
    // 创建动态校验规则的方法
    createRules(index) {
      const currentRule = this.form.rule_list[index]
      const rules = {}

      // 只有在不勾选"不赠送商品"时，门槛件数才是必填的
      if (!currentRule || currentRule.is_gift !== 0) {
        rules.full_num = [{ required: true, message: '请输入门槛件数', trigger: 'blur' }]
      }

      // 只有在需要赠送商品时才添加赠送相关的校验规则
      if (currentRule && currentRule.is_gift === 1) {
        // 只有在不是同货品赠送时才校验赠送条件和每满件数
        if (currentRule.is_same_goods_gift === 0) {
          rules.purchase_type = [{ required: true, message: '请选择赠送条件', trigger: 'change' }]
          rules.every_full_num = [{ required: true, message: '请输入每满件数', trigger: 'blur' }]
        }

        // 只有在同货品赠送时才校验gift_num
        if (currentRule.is_same_goods_gift === 1) {
          rules.gift_num = [{ required: true, message: '请输入赠送件数', trigger: 'blur' }]
        }
      }

      return rules
    },
    // 检查是否可以添加赠品商品
    canAddGiftGoods(ruleIndex) {
      // 检查ProductRange是否有数据
      if (!this.productRangeData || this.productRangeData.length === 0) {
        return false
      }

      // 获取ProductRange中所有不重复的brand_code
      const productRangeBrandNames = [...new Set(this.productRangeData.map(item => item.brand_code).filter(Boolean))]

      // 如果ProductRange中没有brand_code，则不允许添加
      if (productRangeBrandNames.length === 0) {
        return false
      }

      // 如果ProductRange中有多个不同的brand_code，则不允许添加
      if (productRangeBrandNames.length > 1) {
        return false
      }

      return true
    },

    // 获取ProductRange中的brand_name作为默认筛选条件
    getProductRangeBrandName() {
      if (!this.productRangeData || this.productRangeData.length === 0) {
        return null
      }

      const brandNames = [...new Set(this.productRangeData.map(item => item.brand_name).filter(Boolean))]
      return brandNames.length === 1 ? brandNames[0] : null
    },

    // 获取ProductRange中的brand_code作为默认筛选条件
    getProductRangeBrandCode() {
      if (!this.productRangeData || this.productRangeData.length === 0) {
        return null
      }

      const brandCodes = [...new Set(this.productRangeData.map(item => item.brand_code).filter(Boolean))]
      return brandCodes.length === 1 ? brandCodes[0] : null
    },

    // 获取表头配置
    getFieldList() {
      this.loading = true
      GetUserListField({
        function_method: 'SalesPromoteActivityGoodsDetailList'
      }).then(response => {
        if (Number(response.data.res_status_code) === 0) {
          // 处理返回的字段配置
          this.detailsFieldConf = response.data.res_content.field_list.filter(item => {
            return item.is_show === 1
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).finally(() => {
        this.loading = false
      })
    },

    // 获取下拉数据
    getInfo() {
      // 获取下拉数据
      GetBaseData({ codetypes: 'purchase_type' }).then(response => {
        if (Number(response.data.res_status_code) === 0) {
          this.purchaseTypeList = response.data.res_content.purchase_type
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 处理不赠送商品变化
    handleNoGiftChange(val, index) {
      const currentRule = this.form.rule_list[index]
      if (val === 0) {
        // 选择不赠送商品时，清空相关字段
        currentRule.rule_goods_list = []
        currentRule.is_same_goods_gift = 0
        currentRule.purchase_type = undefined
        // 根据 promoteRuleType 清空不同的字段
        if (this.promoteRuleType === 1) {
          currentRule.every_full_num = undefined
        } else {
          currentRule.full_num = undefined
        }
        currentRule.gift_num = undefined
      }
    },

    // 处理同货品赠送变化
    handleSameGoodsChange(val, index) {
      const currentRule = this.form.rule_list[index]
      if (val === 1) {
        // 选择同货品赠送时，清空相关字段
        currentRule.rule_goods_list = []
      } else {
        // 取消同货品赠送时，清空gift_num
        currentRule.gift_num = undefined
      }
    },

    // 添加赠品
    handleAddGiftGoods(index) {
      // 检查是否可以添加
      if (!this.canAddGiftGoods(index)) {
        this.$message.warning('请先在货品范围中添加数据，且品牌名称必须一致')
        return
      }

      this.currentRuleIndex = index
      this.type = 'add' // 明确设置为添加模式
      this.goodsIndex = null // 重置商品索引
      this.initialClearSelectPop(index)
      this.$refs.MultipleSelectPop.handleOpen()
    },

    initialClearSelectPop(index) {
      const list = []

      // 获取当前规则下所有商品编码（包括主商品和替换商品）
      if (this.form.rule_list[index] && this.form.rule_list[index].rule_goods_list) {
        this.form.rule_list[index].rule_goods_list.forEach(item => {
          // 添加主商品编码
          if (item.wdt_goods_no) {
            list.push(item.wdt_goods_no)
          }
          // 添加替换商品编码
          if (item.replace_goods_list && item.replace_goods_list.length) {
            item.replace_goods_list.forEach(replaceItem => {
              if (replaceItem.wdt_goods_no) {
                list.push(replaceItem.wdt_goods_no)
              }
            })
          }
        })
      }

      // 去重并过滤空值
      const uniqueList = [...new Set(list.filter(item => item && item.trim() !== ''))]
      const wdt_goods_no_ids = uniqueList.join(',')
      this.initialQuery.filter_ids = wdt_goods_no_ids

      // 设置默认的品牌筛选条件
      const brandName = this.getProductRangeBrandName() || ''
      const brandCode = this.getProductRangeBrandCode() || ''
      this.initialQuery.brand_name = brandName
      this.initialQuery.brand_code = brandCode
      this.searchFields[0] = { prop: 'brand_name', label: '品牌', type: 'input', remote: false, disabled: true }
    },

    // 获取货品数据
    handleGoodsSelect(data) {
      const currentRule = this.form.rule_list[this.currentRuleIndex]
      if (!this.type || this.type === 'add') {
        // 检查新添加的商品是否有重复
        const existingGoodsNos = new Set()
        this.form.rule_list.forEach((rule, ruleIndex) => {
          if (rule.is_gift === 1 && !rule.is_same_goods_gift && rule.rule_goods_list) {
            rule.rule_goods_list.forEach(gift => {
              if (!gift.webId.toString().includes('_')) {
                existingGoodsNos.add(gift.wdt_goods_no)
              }
            })
          }
        })

        // 过滤掉重复的商品
        const newData = data.filter(item => {
          return true
        })

        if (newData.length === 0) {
          return
        }

        const startIndex = currentRule.rule_goods_list.length
        newData.forEach((item, index) => {
          item.id = 0
          item.webId = startIndex + index + 1
          item.line_no = startIndex + index + 1
          item.replace_goods_list = []
        })
        currentRule.rule_goods_list.push(...newData)
      } else {
        const parentGoods = currentRule.rule_goods_list[this.goodsIndex]
        const startIndex = parentGoods.replace_goods_list.length
        data.forEach((item, index) => {
          item.id = 0
          item.webId = `${parentGoods.webId}_${startIndex + index + 1}`
          item.line_no = startIndex + index + 1
        })
        parentGoods.replace_goods_list.push(...data)
      }
      // 重置type
      this.type = null
    },

    // 删除条件
    handleRemoveCondition(index) {
      this.$confirm('确定要删除这个门槛条件吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.form.rule_list.splice(index, 1)
        this.$message({
          type: 'success',
          message: '删除成功!'
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },

    // 删除商品行
    handleRemoveGoodsRow(ruleIndex, row) {
      this.$confirm('确定要删除这个商品吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const currentRule = this.form.rule_list[ruleIndex]

        // 判断是否为子级商品
        if (row.webId.toString().includes('_')) {
          // 子级商品，从父级的replace_goods_list中删除
          const parentWebId = row.webId.split('_')[0]
          const parentIndex = currentRule.rule_goods_list.findIndex(item => item.webId === Number(parentWebId))

          if (parentIndex > -1) {
            const parentGoods = currentRule.rule_goods_list[parentIndex]
            const childIndex = parentGoods.replace_goods_list.findIndex(item => item.webId === row.webId)

            if (childIndex > -1) {
              parentGoods.replace_goods_list.splice(childIndex, 1)
              // 重新计算子级的webId和line_no
              parentGoods.replace_goods_list.forEach((childItem, index) => {
                childItem.webId = `${parentGoods.webId}_${index + 1}`
                childItem.line_no = index + 1
              })
            }
          }
        } else {
          // 父级商品，从rule_goods_list中删除
          const goodsIndex = currentRule.rule_goods_list.findIndex(item => item.webId === row.webId)
          if (goodsIndex > -1) {
            currentRule.rule_goods_list.splice(goodsIndex, 1)
            // 重新计算webId
            this.recalculateWebIds(ruleIndex)
          }
        }

        this.$message({
          type: 'success',
          message: '删除成功!'
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },

    // 重新计算webId
    recalculateWebIds(ruleIndex) {
      const currentRule = this.form.rule_list[ruleIndex]
      currentRule.rule_goods_list.forEach((item, index) => {
        // 重新设置父级webId和line_no
        item.webId = index + 1
        item.line_no = index + 1
        // 重新设置子级webId和line_no
        if (item.replace_goods_list && item.replace_goods_list.length > 0) {
          item.replace_goods_list.forEach((childItem, childIndex) => {
            childItem.webId = `${item.webId}_${childIndex + 1}`
            childItem.line_no = childIndex + 1
          })
        }
      })
    },

    // 初始化webId
    initializeWebIds() {
      this.form.rule_list.forEach((rule, ruleIndex) => {
        if (rule.rule_goods_list && rule.rule_goods_list.length > 0) {
          rule.rule_goods_list.forEach((item, index) => {
            // 设置父级webId和line_no
            item.webId = index + 1
            item.line_no = index + 1
            // 设置子级webId和line_no
            if (item.replace_goods_list && item.replace_goods_list.length > 0) {
              item.replace_goods_list.forEach((childItem, childIndex) => {
                childItem.webId = `${item.webId}_${childIndex + 1}`
                childItem.line_no = childIndex + 1
              })
            }
          })
        }
      })
    },

    // 处理赠品替换
    handleGiftExchange(ruleIndex, row) {
      // 检查是否可以添加
      if (!this.canAddGiftGoods(ruleIndex)) {
        this.$message.warning('请先在货品范围中添加数据，且品牌名称必须一致')
        return
      }

      this.currentRuleIndex = ruleIndex
      // 如果是子级商品，需要找到父级商品的索引
      if (row.webId.toString().includes('_')) {
        const parentWebId = row.webId.split('_')[0]
        this.goodsIndex = this.form.rule_list[ruleIndex].rule_goods_list.findIndex(item => item.webId === Number(parentWebId))
      } else {
        this.goodsIndex = this.form.rule_list[ruleIndex].rule_goods_list.findIndex(item => item.webId === row.webId)
      }
      this.type = 'addChrildren' // 明确设置为添加子级模式
      this.initialClearSelectPop(ruleIndex)
      this.$refs.MultipleSelectPop.handleOpen()
    },

    // 设为默认赠品
    handleSetAsDefault(ruleIndex, row) {
      const currentRule = this.form.rule_list[ruleIndex]
      // 获取父级webId
      const parentWebId = row.webId.toString().split('_')[0]
      // 找到父级商品的索引
      const parentIndex = currentRule.rule_goods_list.findIndex(item => item.webId === Number(parentWebId))

      if (parentIndex > -1) {
        // 保存父级商品的赠送数量和原始数据
        const parentGiftNum = currentRule.rule_goods_list[parentIndex].gift_num
        const originalParentData = { ...currentRule.rule_goods_list[parentIndex] }

        // 从父级的replace_goods_list中移除当前行
        const updatedReplaceList = originalParentData.replace_goods_list.filter(
          item => item.webId !== row.webId
        )

        // 将原父级数据添加到替换列表
        const parentAsChild = {
          ...originalParentData,
          webId: row.webId,
          line_no: row.line_no
        }
        // 需要删除原父级的replace_goods_list字段
        delete parentAsChild.replace_goods_list
        delete parentAsChild.gift_num
        updatedReplaceList.push(parentAsChild)

        // 创建新的父级数据
        const newParentRow = {
          ...row,
          webId: Number(parentWebId),
          line_no: Number(parentWebId),
          gift_num: parentGiftNum,
          replace_goods_list: updatedReplaceList
        }

        // 更新表格数据
        this.$set(currentRule.rule_goods_list, parentIndex, newParentRow)
        // 重新计算webId
        this.recalculateWebIds(ruleIndex)
      }
    },

    // 添加条件
    handleAddCondition() {
      if (this.form.rule_list.length < 10) {
        const newRule = {
          purchase_type: 1,
          is_gift: 1,
          is_same_goods_gift: 0,
          full_num: null,
          gift_num: null,
          rule_goods_list: []
        }

        // 只在 promoteRuleType === 1 时添加 every_full_num 字段
        if (this.promoteRuleType === 1) {
          newRule.every_full_num = null
        }

        this.form.rule_list.push(newRule)
      }
    },

    // 提交表单
    handleSubmit() {
      return new Promise((resolve, reject) => {
        this.$refs.form.validate(valid => {
          if (!valid) {
            reject(false)
            return
          }

          // 验证表格输入
          if (!this.validateTableInputs()) {
            reject(false)
            return
          }

          // 校验表格数据的主赠品数据不能重复
          if (!this.validateMainGiftRepeat()) {
            reject(false)
            return
          }

          resolve(true)
        })
      })
    },

    // 校验表格数据的主赠品数据不能重复
    validateMainGiftRepeat() {
      let isValid = true

      // 遍历每个门槛条件
      this.form.rule_list.forEach((rule, ruleIndex) => {
        if (!isValid) return false

        // 如果不需要赠送商品，跳过检查
        if (rule.is_gift === 0) {
          return false
        }

        // 如果是同货品赠送，跳过检查
        if (rule.is_same_goods_gift === 1) {
          return false
        }

        // 如果没有商品列表，跳过检查
        if (!rule.rule_goods_list || rule.rule_goods_list.length === 0) {
          isValid = false
          return this.$message.warning(`门槛条件${ruleIndex + 1}中，请添加赠品商品`)
        }

        // 只检查需要赠送商品且不是同货品赠送的情况
        if (rule.is_gift === 1 && !rule.is_same_goods_gift && rule.rule_goods_list && rule.rule_goods_list.length > 0) {
          // 收集当前门槛条件中的主赠品
          const mainGifts = rule.rule_goods_list.filter(gift => !gift.webId.toString().includes('_'))
          const giftMap = new Map()

          // 检查主赠品是否重复
          for (const gift of mainGifts) {
            if (giftMap.has(gift.wdt_goods_no)) {
              this.$message.error(`门槛条件${ruleIndex + 1}中，商品 ${gift.goods_name}(${gift.wdt_goods_no}) 重复添加`)
              isValid = false
              break
            }
            giftMap.set(gift.wdt_goods_no, true)
          }
        }
      })

      return isValid
    },
    // 验证表格内的输入
    validateTableInputs() {
      this.tableInputErrors = []
      let valid = true

      this.form.rule_list.forEach((rule, ruleIndex) => {
        // 检查同货品赠送的情况
        if (rule.is_gift === 1 && rule.is_same_goods_gift === 1) {
          if (!rule.gift_num) {
            valid = false
            this.tableInputErrors.push({ webId: `rule_${ruleIndex}` })
          }
          return // 同货品赠送不需要检查表格
        }

        // 如果选择了不赠送商品，跳过表格验证
        if (rule.is_gift === 0) {
          return
        }

        // 只在需要赠送商品且不是同货品赠送的情况下检查表格
        if (rule.is_gift === 1 && rule.is_same_goods_gift === 0 && rule.rule_goods_list && rule.rule_goods_list.length > 0) {
          rule.rule_goods_list.forEach(row => {
            // 只检查主行的 gift_num
            if (!row.gift_num) {
              valid = false
              this.tableInputErrors.push({ webId: row.webId })
            }
          })
        }
      })

      if (!valid) {
        this.$message.error('请完善赠送数量')
      }
      return valid
    },

    // 获取提交数据
    handleSubmitData() {
      const data = JSON.parse(JSON.stringify(this.form.rule_list))

      // 如果 promoteRuleType 是 2，则移除 every_full_num 字段
      if (this.promoteRuleType === 2) {
        data.forEach(rule => {
          rule.every_full_num = null
        })
      }

      return data
    },

    // 检查表格输入是否有错误
    isTableInputError(row) {
      return this.tableInputErrors.some(err => err.webId === row.webId)
    },

    // 处理门槛件数输入
    handleFullNumInput(val, index) {
      const currentRule = this.form.rule_list[index]
      if (this.promoteRuleType === 1) {
        currentRule.every_full_num = val
      } else {
        currentRule.full_num = val
      }
    },

    // 获取添加赠品按钮的禁用提示
    getAddGiftDisabledTip(ruleIndex) {
      if (!this.canAddGiftGoods(ruleIndex)) {
        return '请先在货品范围中添加数据，且品牌名称必须一致'
      }
      return ''
    }
  }
}
</script>

<style lang="scss" scoped>
.promotion-methods {
  padding: 10px;

  .condition-section {
    margin-bottom: 10px;
    padding: 20px;
    background: #F5F7FA;
    border-radius: 4px;
    position: relative;
    transition: all 0.3s;

    &:hover {
      box-shadow: 0 2px 12px 0 rgba(0,0,0,.1);
    }
  }

  .condition-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 20px;
  }

  .threshold-input {
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 1;
  }

  .gift-section {
    margin-top: 20px;

    &.no-threshold {
      margin-top: 0;
    }

    .gift-condition {
      margin-bottom: 15px;

      .condition-title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
      }

      .gift-form {
        .purchase-condition {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: nowrap;

          .form-item-select {
            margin-bottom: 0;
            flex-shrink: 0;
          }

          .form-item-input {
            margin-bottom: 0;
            flex-shrink: 0;
          }

          .prefix-text {
            white-space: nowrap;
            margin: 0 5px;
          }
        }
      }
    }

    .gift-goods {
      .gift-type {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 15px;
      }

      .same-goods-form {
        margin: 15px 0;

        .gift-num-input {
          margin-left: 30px;
        }
      }
    }
  }

  .label {
    font-weight: 500;
    color: #606266;
  }

  .prefix-text {
    color: #606266;
  }

  .number-input {
    width: 120px;
  }

  .condition-select {
    width: 120px;
    margin: 0 10px 0 30px;
  }

  .add-gift-btn {
    &.is-disabled {
      color: #C0C4CC;
      background-color: #F5F7FA;
      border-color: #E4E7ED;
    }
  }

  .gift-table {
    margin-top: 15px;

    .table-input {
      width: 120px;

      &.input-error {
        /deep/ .el-input__inner {
          border-color: #F56C6C;
        }
      }
    }

    .table-operations {
      .el-button {
        padding: 0;
        margin-right: 10px;

        &:last-child {
          margin-right: 0;
        }
      }
    }
  }

  .add-condition {
    display: flex;
    align-items: center;
    padding: 10px 20px;
    background: #F5F7FA;
    border-radius: 4px;
    gap: 10px;

    .tip-text {
      color: #909399;
      font-size: 12px;
    }
  }

  /deep/ .el-form-item {
    margin-bottom: 0;
  }

  /deep/ .el-form-item__error {
    padding-top: 2px;
  }

  /deep/ .el-input-group__append {
    padding: 0 10px;
  }
}
</style>

