<!--
 * @Author: etong
 * @Date: 2021-04-29 12:32:48
 * @LastEditTime: 2024-08-20 15:34:11
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\components\DiagramManager\bpmnxml.vue
 * Think first, Program later
-->
<template>
  <div id="app-container" class="app-container" style="padding: 0;">
    <div id="bpmnxml" ref="bpmnxml">
      <div class="showBPMNXML">
        <codemirror
          id="codemirror "
          ref="codemirror"
          :value="diagramXml"
          :v-model="diagramXml"
          :options="cmOptions"
          class="code"
          @changes="codemirrorChange"
        />
      </div>
    </div>
  </div>
</template>
<script>

import { codemirror } from 'vue-codemirror'
import 'codemirror/lib/codemirror.css'
import 'codemirror/mode/xml/xml.js'
import 'codemirror/mode/javascript/javascript' // 这js模式必须引入的
import 'codemirror/keymap/sublime' // sublime编辑器效果
// theme css
import 'codemirror/theme/base16-dark.css'
import 'codemirror/addon/selection/active-line'
// 格式化字符串格式 并高亮显示
import vkbeautify from 'vkbeautify'

export default {
  name: 'BpmnXml',
  components: {
    codemirror
  },
  props: {
    processDiagramXml: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      diagramXml: '',
      cmOptions: {
        value: '',
        mode: 'application/xml',
        readOnly: true,
        styleActiveLine: true, // 当前行背景高亮
        lineNumbers: true, // 显示行数
        line: true,
        lineWrapping: true, // 自动换行
        indentUnit: 4, // 缩进单位为4
        tabSize: 4, // tab字符的宽度，默认为4,
        autoRefresh: true,
        smartIndent: true, // 智能缩进
        theme: 'base16-dark'
      }
    }
  },
  computed: {

  },
  watch: {
    processDiagramXml: {
      handler(newValue, oldValue) {
        this.$nextTick(() => {
          this.diagramXml = vkbeautify.xml(newValue.replace(/ns0:/g, 'flowable:'))
        })
      },
      deep: true
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.diagramXml = vkbeautify.xml(this.processDiagramXml.replace(/ns0:/g, 'flowable:'))
    })
  },
  methods: {
    codemirrorChange() {
      // 解决  codemirror点击一下才显示的BUG
      setTimeout(() => {
        this.$refs.codemirror.refresh()
      }, 10)
    }
  }
}
</script>

<style lang="scss" scoped>
.showBPMNXML {
  border: solid 1px #cccccc;
  font-size: 16px;
  min-height: 700px;
}
/deep/.CodeMirror {
  font-family: Consolas, 'Courier New', monospace;
  min-height: 700px;
  color: black;
  direction: ltr;
}
</style>

