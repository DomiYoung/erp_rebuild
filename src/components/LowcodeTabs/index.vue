<!--
 * @Descripttion: 广告列表
 * @Author: etong
 * @Date: 2022-04-22 10:39:10
 * @LastEditors: your name
 * @LastEditTime: 2022-05-13 18:09:19
-->
<template>
  <div class="app-container">
    <el-tabs v-model="activeName" type="card">
      <el-tab-pane v-for="(item, index) in list" :key="index" :label="item.tabName" :name="item.queryCode">
        <keep-alive>
          <CommonList
            v-if="activeName === item.queryCode"
            ref="commonList"
            :is-show-search-btn-details-by-tabs="isShowSearchBtnDetailsByTabs"
            :model-code="item.queryCode"
            :module-prop="moduleProp"
            :tabs-query="convertParams(item)"
          >
            <template :slot="item.queryCode + 'Tab' + moduleProp">
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
    </el-tabs>

  </div>
</template>
<script>

import CommonList from '@/views/commonPage/commonList'
import { optionsChain, number_format, deepClone } from '@/utils'
import waves from '@/directive/waves'
export default {
  name: 'LowcodeTabs',
  directives: { waves },
  components: {
    CommonList
  },
  props: {
    // tab标签展示时是否需要显示搜索按钮
    isShowSearchBtnDetailsByTabs: {
      type: Boolean,
      default: false
    },
    // 标签页数据
    list: {
      type: Array,
      required: true,
      default: () => []
    },
    // module名称
    moduleProp: {
      type: String,
      default: 'doc'
    },
    // 详情数据
    detailData: {
      type: Object,
      required: true,
      default: () => {}
    }
  },
  data() {
    return {
      defaultActiveName: '',
      tabsConfig: {}
    }
  },
  computed: {
    // 默认取传入的标签页list第一个
    activeName: {
      get() {
        const { defaultActiveName } = this
        return defaultActiveName
      },
      set(newVal) {
        this.defaultActiveName = newVal
      }
    }
  },
  watch: {
    list: {
      handler: function(newVal, oldVal) {
        this.defaultActiveName = ((newVal && newVal.length > 0) ? newVal[0].queryCode : '')
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.tabsConfig = {} // 页面初始化清空参数
  },
  methods: {
    convertParams(item) {
      const paramsStr = item.parametricRule
      const params = paramsStr && typeof paramsStr === 'string' ? eval('(' + paramsStr + ')') : {}
      const curKey = item.queryCode
      const APIPARAMS = Object.assign({}, params)
      /**
       * 主键用curKey 由于可能会有多个地方使用联动的关联key
       * 会导致关联key 不唯一
       */
      if (!(curKey in this.tabsConfig)) {
        this.tabsConfig[curKey] = {}
      }

      for (const key in params) {
        /**
       * 只记录第一次
       * 之后不做记录
       */
        if (!(key in this.tabsConfig[curKey])) {
          this.tabsConfig[curKey][key] = params[key]
        }
        /**
         * 循环配置参数中的属性，转换配置的参数为真实的值
         */
        this.convertConfigvalToValue({ source: params, result: APIPARAMS, key, val: this.tabsConfig[curKey][key] })
      }
      this.tabsConfig[curKey] = APIPARAMS
      return this.tabsConfig[curKey]
    },
    /**
 * @description: 转换对象配置的参数值到真实的值
 * @param source {Object} 参数数据源
 * @param key {string} 数据源中修改的Key
 * @param val {string|number} 数据源中修改的val
 * @return {*}
 */
    convertConfigvalToValue(configVal) {
      this.$nextTick(() => {
        const { source, result, key, val } = configVal
        if (typeof val === 'string') {
          const isFixValue = val.startsWith('$this.') // 判断是否是固定值 有$this的 都是需要特殊处理
          if (!isFixValue) {
            result[key] = val // 数值string类型,固定值
          } else if (val.startsWith('$this.route')) { // 应对从路由中取值的部分
            const childKey = val.replace('$this.route.', '')
            const query = this.$route.query
            result[key] = query[childKey]
          } else {
            const trueValue = eval(optionsChain(val.replace('$this.', 'this.'))) // 从表单实例对象中取到对应的数据值
            result[key] = trueValue
          }
        } else {
          result[key] = val // 数值number类型
        }
      })
    }
  }
}
</script>
