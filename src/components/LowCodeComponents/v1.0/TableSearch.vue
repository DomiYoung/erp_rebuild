<!--
 * @Author: etong
 * @Date: 2021-07-02 15:46:33
 * @LastEditTime: 2023-04-21 18:06:16
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\TableSearch.vue
 * Think first, Program later
-->
<template>
  <div class="filter-container">
    <AdvancedSearch ref="advancedSearch" v-bind="searchConfig" class="filter-item" @clearQuery="clearQuery">
      <div slot="searchHeader">
        <DynamicParse
          v-for="item in searchConfig['searchHeaderList']"
          :key="item.key"
          :component-type="item.type"
          :item="item"
          v-bind="item"
          :value="value[item.key]"
          :style="{'min-width':columnMinWidth}"
          @input="handleInput($event, item)"
          @keyup.enter.native="handleFilter" />
      </div>
      <div slot="searchButton" class="searchButton" >
        <div v-if="searchConfig['searchHeaderList']&&searchConfig['searchHeaderList'].length>0&&isShowSearchBtnDetailsByTabs">
          <el-button
            type="primary"
            icon="el-icon-search"
            class="filter-item primary-btn hasIcon-btn"
            @click="handleFilter"/>
          <el-tooltip
            :content="searchConfig['tips']"
            effect="dark"
            placement="top-start"
          >
            <i class="el-icon-info" ></i>
          </el-tooltip>
        </div>
        <div>
          <ButtonComp
            v-for="item in searchConfig['top_op_actions']"
            :button-props="item"
            :key="item.key"
            @click.native="(event) => handleClick(event, item)"
          />
        </div>
      </div>
      <!-- 表格得查询条件 -->
      <div slot="searchList" class="filter-container lowcodeSearchList" >
        <FormComp
          v-if="searchFormList"
          ref="searchForm"
          v-bind="searchFormList"
          v-model="searchListValue" />
      </div>
    </AdvancedSearch>
  </div>

</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import waves from '@/directive/waves' // Waves directive
import Apis from '@/api/commonPage/commonList.js'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { cloneDeep, isArray } from 'lodash'
import DynamicParse from './DynamicParse'
import FormComp from './FormComp'
import ButtonComp from './ButtonComp'
import { actions } from '../shared/actions.js'

export default {
  name: 'TableSearch',
  components: {
    AdvancedSearch,
    DynamicParse,
    FormComp,
    ButtonComp
  },
  directives: {
    waves
  },
  props: {
    // 外部传进来的code
    modelCode: {
      type: String,
      default: ''
    },
    // 搜索组件配置
    // 主配置 继承advancedSearch属性
    // searchHeader <Array> 外部展示搜索条件
    // searchButton 目前支持 搜索 导出 新建
    // searchButton {isCreateCheck} 是否可以新建 新建的条件
    // searchButton {isShowExport} 是否可以导出
    // searchList <Object> 收缩起来的搜索条件
    searchConfig: {
      type: Object,
      required: true
    },
    // 搜索组件值
    value: {
      type: Object,
      required: true
    },
    // 最小的宽度
    columnMinWidth: {
      type: String
    },
    // 外部传进来的docmodel
    docModelProp: {
      type: String,
      default: ''
    },
    // 外部传递进来的module
    moduleProp: {
      type: String,
      default: ''
    },
    // 导出loading状态
    exportLoading: {
      type: Boolean,
      default: false
    },
    // 多标签页是否显示搜索按钮
    isShowSearchBtnDetailsByTabs: {
      type: Boolean,
      default: false
    },
    // 全局禁止操作点击
    globalBtnDisable: {
      type: Boolean,
      default: false
    },
    queryData: {
      type: Object
    }
  },
  data() {
    return {
      searchListValue: {}, // 下拉框搜索的筛选数据
      queryName: ''
    }
  },
  computed: {
    // 是否采用 code代替docModel
    isCodeVersion: function() {
      const { path } = this.$route
      return path && path.indexOf('V2') >= 0
    },
    searchFormList: function() {
      const { searchList } = this.searchConfig
      return {
        formItemConfigArr: searchList && searchList['formItemList']
      }
    }
  },
  watch: {
    value: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          Object.assign(this.searchListValue, newVal)
        }
      },
      deep: true,
      immediate: true
    },
    searchListValue: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          this.$emit('input', { ...this.value, ...newVal })
        }
      },
      deep: true,
      immediate: true
    },
    $route: {
      handler: function(newVal, oldVal) {
        const { path } = newVal
      },
      immediate: true,
      deep: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.setDefaultValue()
  },
  destroyed() {},
  methods: {
    checkPermissionByMeta,
    /**
     * @description: 事件回调
     * @return {*}
     */
    handleClick(event, params) {
      if (this.globalBtnDisable) {
        event.preventDefault()
        event.stopPropagation()
        return
      }
      const { action_type, limit_options } = params
      const action = actions[action_type].bind(this)
      if (!action_type) {
        throw new Error('Invalid type')
      }
      if (action_type === 'insert') {
        this.$emit('handleImport', params)
      } else {
        console.log(params, this.queryData)
        action(params, this.queryData)
      }
    },
    /**
     * @description: 清空搜索条件
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$emit('clearQuery')
    },
    /**
     * @description: 将查询参数值传递出去
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.$emit('handleFilter')
    },
    /**
     * @description: 往外部抛值
     * @param {*} val
     * @param {*} key
     * @return {*}
     */
    handleInput(val, item) {
      const { key, type } = item
      this.$emit('input', { ...this.value, [key]: type === 'input' ? val.trim() : val })
    },
    /**
     * @description: 设置默认值
     * @param {*}
     * @return {*}
     */
    setDefaultValue() {
      // 设置默认值
      if (this.searchConfig) {
        this.searchConfig['searchHeaderList'] && this.deepValue(this.searchConfig['searchHeaderList'])
        this.searchConfig['searchList'] && this.searchConfig['searchList']['formItemList'] &&
        this.deepValue(this.searchConfig['searchList']['formItemList'])
        // 设置默认值结束
        this.$emit('setDefaultValueCallBack')
      }
    },
    deepValue(Arr) {
      const formData = this.value
      Arr && Arr.forEach(item => {
        const { key, value } = item
        if (formData[key] === undefined || formData[key] === null) {
          formData[key] = isArray(value) ? value : ('' + value).trim()
        }
      })
      const formDataCp = cloneDeep(formData)
      this.$emit('input', { ...formDataCp })
    }

  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
.advancedBtn {
  .filter-item:not(:last-child) {
    margin-right: 5px;
  }
}

.lowcodeSearchList {
  /deep/.el-form-item--mini.el-form-item {
    margin-bottom: 10px;
    width: 100%;
  }
}
</style>
