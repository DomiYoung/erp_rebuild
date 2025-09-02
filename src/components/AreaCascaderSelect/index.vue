<template>
  <div>
    <el-cascader
      v-model="localSelectedValue"
      :props="lazyProps"
      :options="localOptions"
      placeholder="请选择省市区"
      class="w100"
      clearable
      @change="onChange"
    />
  </div>
</template>

<script>
import { GetRegionList } from '@/api/common'
import { deepClone, organizeRegions } from '@/utils/index'
export default {
  props: {
    selectedValue: {
      type: [Array, String],
      default: () => [] // 期望接收一个数组
    },

    // 如果用在头表的字段，就直接用内部的数据源，如果该组件用在明细表，就建议传入数据源，减少请求
    options: {
      type: Array,
      default: () => [] // 期望接收一个数组
    },

    // 是否使用外部数据源--- 当外部异步接口返回慢的时候，只用 options 判断会认为外部没有传入数据源，所以需要使用该属性
    usingExternalDataSources: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      localSelectedValue: this.selectedValue, // 本地选中的省市区
      localOptions: this.options, // 本地选中的省市区
      lazyProps: {
        expandTrigger: 'hover',
        value: 'region_id',
        label: 'region_name',
        children: 'children_list'
      }
    }
  },
  watch: {

    // 监听selectedValue变化
    selectedValue: {
      handler: function(newVal, oldVal) {
        if (Array.isArray(newVal)) {
          this.localSelectedValue = newVal // 如果 newVal 是数组，更新 localSelectedValue
        }
      },
      deep: true,
      immediate: true
    },

    // 监听options变化
    options: {
      handler: function(newVal, oldVal) {
        if (newVal.length > 0) {
          this.localOptions = deepClone(newVal)
        }
      },
      deep: true,
      immediate: true
    },

    // 监听是否使用外部数据源
    usingExternalDataSources: {
      handler: function(newVal, oldVal) {
        if (!newVal) {
          this.GetRegionList()
        }
      },
      deep: true,
      immediate: true
    }

  },
  created() {
  },
  mounted() {

  },
  methods: {
    /**
     * @description: 加载省全部数据
     * @return {*}
     */
    GetRegionList() {
      GetRegionList({ parent_id: -1 }).then(response => {
        if (response.data.res_status_code === '0') {
          this.localOptions = organizeRegions(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 触发选择
     * @param {*} value
     * @return {*}
     */
    onChange(value) {
      this.$emit('update:selectedValue', value)
      // 处理省市区的数据源
      this.$emit('changeAreaCascader', value)
    }
  }
}
</script>

