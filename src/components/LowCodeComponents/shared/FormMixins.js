/*
 * @Author: etong
 * @Date: 2023-03-13 16:07:15
 * @LastEditTime: 2023-04-06 17:20:00
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\FormMixins.js
 * Think first, Program later
 */
import numberPrecision from 'number-precision'
import { amountFormat, number_format, parseTime, deepClone } from '@/utils/index'
import { cloneDeep, isArray } from 'lodash'

export default {
  props: {
    // 全局的表单项配置
    globalConfig: {
      type: Object,
      default: () => ({})
    },
    // 第几个子表单（下标）
    childFormIndex: {
      type: Number,
      default: -1
    },
    // 父key
    parentKey: {
      type: String,
      default: ''
    },
    item: {
      type: Object,
      default: () => ({})
    },
    value: [String, Number, Array],
    allDisabled: {
      type: Boolean,
      default: false
    },
    randomId: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      compTypeDict: []
    }
  },
  inject: [],
  computed: {
    // 扩展属性，直接将属性配置，传到表单组件内部（即 Element UI 上）
    // 忽略属性【key、size】
    bindOptions() {
      const obj = Object.assign({}, this.item)
      // delete obj.key
      // delete obj.size
      // delete obj.type
      // delete obj.label
      // delete obj.readonly
      // delete obj.rules
      // delete obj.placeholder
      // delete obj.prepend
      // delete obj.append
      // delete obj.defaultValue
      return obj
    },
    // 获取禁用状态
    getDisabled() {
      // 如果全部都被禁用了
      if (this.allDisabled) {
        return true
      }
      // 否则，非禁用
      return false
    },
    val: {
      get() {
        return this.value
      },
      set(v) {
        this.$emit('input', v)
      }
    },
    // 是否采用文字模式
    getTextModel() {
      if (this.item.isText) {
        return true
      }
      // if (this.changeData.textModel) {
      //   return true
      // }
      return false
    }

  },
  methods: {
    cloneDeep,
    /**
     * @description: 当聚集焦点
     * @param {*} item
     * @param {*} e
     * @return {*}
     */
    onFocus(item, e) {
      // 表单要素有 onFocus 事件，那么则触发
      if (item.onFocus) {
        item.onFocus(e, this.formData)
      }
    },
    /**
     * @description: 当取消焦点
     * @return {*}
     */
    onBlur(item, e) {
      // 表单要素有 onBlur 事件，那么则触发
      if (item.onBlur) {
        item.onBlur(e, this.formData)
      }
    },

    /**
     * @description: 获取下拉框Clearable属性的值
     * @param {*} defaultValue
     * @return {*}
     */
    getClearableStatus(defaultValue) {
      if (this.bindOptions.clearable !== undefined) {
        return this.bindOptions.clearable
      } else if (this.globalConfig.clearable !== undefined) {
        return this.globalConfig.clearable
      } else {
        return defaultValue
      }
    },
    /**
        * @description: 获取下拉框 placeholder
        * @param {*} formItem
        * @return {*}
        */
    getSelectPlaceholder(formItem) {
      // // 如果已禁用，那么不显示 placeholder
      // if (formItem.disable) {
      //   return ''
      // }
      // 如果有 placeholder，则直接返回
      if (formItem.placeholder !== undefined && formItem.placeholder !== null) {
        return formItem.placeholder
      }
      // 否则返回默认的
      return `请选择${formItem.label}`
    },
    /**
     * @description: 获取输入框的 placeholder
     * @return {*}
     */
    getPlaceholder(formItem) {
      console.log('formItem', formItem) // debug only 控制台输出参数。formItem是在 addToForm 时传递过
      // todo 这里可能还要加一个全部 disable 的判断
      // 如果已禁用，那么不显示 placeholder
      // if (formItem.disable) {
      //   return ''
      // }
      // 如果有 placeholder，则直接返回
      if (formItem.placeholder) {
        return formItem.placeholder
      }
      // 否则返回默认的
      return `请输入${formItem.label}`
    }
  }
}
