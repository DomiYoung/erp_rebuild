<!--
 * @Author: etong
 * @Date: 2021-06-30 14:15:22
 * @LastEditTime: 2023-05-29 11:17:47
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\FormComp.vue
 * Think first, Program later
-->
<template>
  <el-form
    ref="ruleForm"
    :model="value"
    class="jj-dynamic-form"
    label-position="right"
    label-width="100px"
    v-on="$listeners"
  >
    <el-row :gutter="4" class="form-main-body-class">
      <el-col
        v-for="item in formItemList"
        :key="item.key"
        :span="+item.span || 24">
        <el-form-item
          :rules="Rules"
          :label="item.label"
          :prop="item.key"
          :class="{'block':item.block}"
        >
          <DynamicParse
            :component-type="item.type"
            :key="item.key"
            :origin-value="$attrs['originFormValue'][item.key]"
            :value="value[item.key]"
            :item="item"
            @input="handleInput($event, item)"
            @add-items="handleAddItems"
            @delete-items="handleDeleteItems"
          />
        </el-form-item>
      </el-col>
    </el-row>
    <slot></slot>
  </el-form>
</template>

<script>
import DynamicParse from './DynamicParse'
import { cloneDeep, isArray } from 'lodash'

export default {
  name: 'FormComp',
  components: {
    DynamicParse
  },
  inject: ['vo_info'],
  props: {
    // 搜索组件值
    value: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      formItemLinkConfig: {} // 表单元素联动配置对象
    }
  },
  computed: {
    Rules() {
      // const { item: { rules }} = this
      // if (rules === undefined) return undefined

      const R = []

      // rules.forEach(rule => {
      //   R.push(rule)
      // })

      return R
    },
    formItemList() {
      return this.$attrs.itemList
    }
  },
  watch: {

  },
  mounted() {
    this.$nextTick(() => {
      this.$refs['ruleForm'].clearValidate()
    })
  },
  methods: {
    cloneDeep,
    handleInput(e, item) {
      const { key } = item
      this.$emit('input', { ...this.value, [key]: e })
    },
    /**
     * @description: 删除明细数据的操作
     * @param {*} rows 选中的数据
     * @param {*} key 选中的数据的table的key值
     * @param {*} primaryKeyFields 数据主键合集
     * @return {*}
     */
    handleDeleteItems({ rows, key, primaryKeyFields }) {
      this.$emit('delete-items', { rows, key, primaryKeyFields })
    },
    /**
     * @description: 新增明细行数据
     * @param {*} row 新增的初始化数据
     * @param {*} key 选中的数据的table的key值
     * @return {*}
     */
    handleAddItems({ row, key }) {
      this.$emit('add-items', { row, key })
    }
  }
}
</script>
<style lang='scss' scoped>

</style>
