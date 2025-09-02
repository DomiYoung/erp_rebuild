<!--
 * @Author: etong
 * @Date: 2021-06-30 14:15:30
 * @LastEditTime: 2023-07-04 17:59:17
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\JJForm\item.vue
 * Think first, Program later
-->
<template>
  <el-form-item
    :ref="itemRef"
    :rules="Rules"
    :label="item.label"
    :prop="item.key"
    :class="{'block':item.block}"
    :key="item.key"
  >
    <el-input
      v-if="item.type==='input' || item.type==='textarea'"
      v-bind="$attrs"
      :type="item.subtype"
      style="width: 100%"
      v-on="$listeners"

    />
    <BasicCodeEditor
      v-else-if="item.type==='codeEditor'"
      v-bind="$attrs"
      :type="item.subtype"
      :codes="textarea"
      style="width: 100%"
      types="text"
      v-on="$listeners"
      @onCodeChange="excelTextChanged"
    />
    <el-input-number
      v-else-if="item.type==='number'"
      v-bind="$attrs"
      :controls="false"
      style="width: 100%"
      class="inputNum"
      v-on="$listeners"
    />
    <!-- <input-number
      v-else-if="item.type==='number'"
      v-bind="$attrs"
      v-on="$listeners"
    /> -->
    <el-checkbox
      v-else-if="item.type==='switch' && item.appearance==='checkbox'"
      v-bind="$attrs"
      v-on="$listeners"
    />
    <el-switch
      v-else-if="item.type==='switch'"
      v-bind="$attrs"
      v-on="$listeners"
    />
    <el-radio-group
      v-else-if="item.type==='radio'"
      v-bind="$attrs"
      v-on="$listeners"
    >
      <component
        v-for="o in item.options||ajaxOptions"
        :is="item.button?'el-radio-button':'el-radio'"
        :key="o.value"
        :label="o.value"
        :disabled="o.disabled"
        :border="item.border"
      >{{ o.label }}</component>
    </el-radio-group>

    <el-checkbox-group
      v-else-if="item.type==='checkbox'"
      v-bind="$attrs"
      v-on="$listeners"
    >
      <component
        v-for="o in item.options||ajaxOptions"
        :is="item.button?'el-checkbox-button':'el-checkbox'"
        :key="o.value"
        :disabled="o.disabled"
        :label="o.value"
        :border="item.border"
      >{{ o.label }}</component>
    </el-checkbox-group>
    <el-select
      v-else-if="item.type==='select'"
      v-bind="$attrs"
      :class="item.class"
      :remote="item.remote?true:false"
      :remote-method="item.remote?(query)=>{getAjaxOptions(query,item)}:()=>{}"
      popper-class="common-select-popper"
      style="width: 100%"
      v-on="$listeners"
      @change="(val) => itemChange(item,val)"
    >
      <el-option
        v-for="o in selectOptions"
        :key="o.strValue"
        :label="o.strKey"
        :value="o.strValue"
        :disabled="o.disabled || false"
      >
        <el-tooltip v-if="getStrLength(o.strKey) > 30" :content="o.strKey" placement="top">
          <span>{{ o.strKey }}</span>
        </el-tooltip>
        <span v-else>{{ o.strKey }}</span>
      </el-option>
    </el-select>
    <el-time-picker
      v-else-if="item.type==='time'"
      :format="item.valueFormat"
      v-bind="$attrs"
      range-separator="至"
      start-placeholder="开始时间"
      end-placeholder="结束时间"
      style="width: 100%"
      v-on="$listeners"

    />
    <el-date-picker
      v-else-if="item.type==='date'"
      :type="item.subtype"
      :format="item.viewFormat||item.valueFormat"
      v-bind="$attrs"
      range-separator="至"
      start-placeholder="开始时间"
      end-placeholder="结束时间"
      style="width: 100%"
      v-on="$listeners"

    />
    <UploadFile
      v-else-if="item.type==='file'"
      v-bind="$attrs"
      :version="version"
      v-on="$listeners"
      @changeFileList="changeFileList"
    />

    <el-input
      v-else-if="item.type==='hidden'"
      v-bind="$attrs"
      type="hidden"
      style="display:none"
      v-on="$listeners"
    />

    <span v-else>未知控件类型</span>
  </el-form-item>
</template>
<script>
import UploadFile from '@/components/UploadFile'
import { BasicCodeEditor } from '@/components/codeEditor'
import {
  EexcuteDataSource
} from '@/api/system'

export default {
  name: 'JJFormItem',
  components: {
    UploadFile,
    BasicCodeEditor
  },
  directives: {
  },
  props: {
    itemRef: {
      type: String,
      default: ''
    },
    // 当前元素实例
    item: {
      type: Object,
      default: () => {},
      required: true
    },
    // jj-form 实例
    jjFormInstance: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      ajaxOptions: [],
      timer: '',
      textarea: ''
    }
  },
  computed: {
    Rules() {
      const { item: { rules }} = this
      if (rules === undefined) return undefined

      const R = []

      rules.forEach(rule => {
        R.push(rule)
      })

      return R
    },
    selectOptions() {
      const { item, ajaxOptions } = this
      if (!('options' in item)) {
        item.options = []
      }
      const result = (item.options.length > 0 && item.options) || (ajaxOptions.length > 0 && ajaxOptions) || []
      return result
    },
    version() {
      return this.item.maxFiles > 1 ? 2 : 1
    }
  },
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    // this.getAjaxOptions()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    const { key, type, dataSourceCode, remote, value, options, isSelectLinked } = this.item

    // 如果下拉框有默认值 或者 不是远程搜索 会调用获取数据源接口
    if ((!remote && !isSelectLinked) || (remote && (value || options))) {
      this.timer = setTimeout(this.getAjaxOptions, 200)
    }
  },
  destroyed() {
    clearTimeout(this.timer)
  },
  methods: {
    // changeFile(i) {
    //   this.$emit('fileCallBack', {
    //     key: this.item['key'],
    //     val: i
    //   })
    // },
    excelTextChanged(text) {
      const { key } = this.item
      // this.textarea = text
      this.$emit('excelTextCallBack', {
        key,
        val: text
      })
    },
    changeFileList(arr) {
      const { maxFiles, key } = this.item
      this.$emit('fileListCallBack', {
        key,
        val: maxFiles > 1 ? arr : arr[0].file_url
      })
    },
    /**
     * @description: 获取下拉或者复选框组数据源
     * @param {*}
     * @return {*}
     */
    getAjaxOptions(query) {
      const { key, type, dataSourceCode, remote, options } = this.item
      const optionsSource = JSON.parse(sessionStorage.getItem(dataSourceCode))
      // 远程搜索 获取缓存的下拉列表
      if (remote && options && options.length > 0) {
        this.$set(this, 'ajaxOptions', [...options])
      }
      // 如果是远程搜索 且传递的query为空 接口不调用
      if (remote && !query) {
        return false
      }
      // dataSourreId 数据源id 用于获取数据源 测试环境建的数据 在正式环境id会被更新掉
      // dataSourceCode 数据源code 用于取数据源
      if (!remote && optionsSource && Object.keys(optionsSource).length > 0) {
        this.$set(this, 'ajaxOptions', [...optionsSource])
        return false
      }
      if (dataSourceCode) {
        EexcuteDataSource({ data_source_code: dataSourceCode, keyword_value: query || '' }).then(response => {
          if (+response.data.res_status_code === 0) {
            const listData = response.data.res_content
            !remote && sessionStorage.setItem(dataSourceCode, JSON.stringify([...listData]))
            this.$set(this.item, 'options', [])
            this.$set(this, 'ajaxOptions', [...listData])
            this.$set(this.item, 'options', [...listData])
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },
    /**
     * @description: select change事件
     * @param {*} item
     * @param {*} val
     * @return {*}
     */
    itemChange(item, val) {
      if (val) {
        const { key } = item
        const options = this.ajaxOptions.length > 0 && this.ajaxOptions || item.options || []
        //
        // 用来将下拉框数据name值
        if (options.length > 0 && key) {
          const optionsArr = options.filter(item => item.strValue == val)
          item[key + '_keyNameValue'] = optionsArr.length > 0 ? optionsArr[0]['strKey'] : ''
        }
      }

      const itemEvents = item['events']
      // 有自定义change事件 继续执行
      if (itemEvents && Object.keys(itemEvents).length > 0 && 'changeEvent' in itemEvents) {
        const { change } = itemEvents
        if (change) {
          change(val, {
            itemInstance: item,
            formInstance: this.jjFormInstance
          })
        }
        return
      }
    },
    /**
     * @description: 区分中英文
     * @param {*} str
     * @return {*}
     */
    getStrLength(str) {
      let len = 0
      for (let i = 0; i < str.length; i++) {
        if (str.charCodeAt(i) > 127 || str.charCodeAt(i) == 94) {
          len += 2
        } else {
          len++
        }
      }
      return len
    }

  }
}
</script>
