<template>
  <div id="code-editor-box">
    <codemirror
      ref="codeEditor"
      v-model="codeValue"
      :options="codemirrorOptions"
      @input="onCodeChange"
    />
  </div>
</template>

<script>
import { codemirror } from 'vue-codemirror'
import 'codemirror/lib/codemirror.css'
import 'codemirror/theme/eclipse.css'
import 'codemirror/mode/javascript/javascript.js'
import 'codemirror/addon/edit/matchbrackets.js'
import 'codemirror/addon/selection/active-line.js'
import 'codemirror/addon/fold/foldcode.js'
import 'codemirror/addon/fold/foldgutter.js'
import 'codemirror/addon/fold/brace-fold.js'
import 'codemirror/addon/fold/foldgutter.css'

export default {
  name: 'CodeEditor',
  components: {
    codemirror
  },
  props: {
    // 编辑器支持的文本格式
    types: {
      type: String,
      default: 'json'
    },
    // 名称
    name: {
      type: String,
      default: 'test'
    },
    editorOptions: {
      type: Object,
      default: function() {
        return {}
      }
    },
    codes: {
      type: String,
      default: function() {
        return ''
      }
    }
  },
  data() {
    return {
      codeValue: this.codes || '',
      isSave: true // 文件改动状态，是否保存
    }
  },
  computed: {
    codemirrorOptions() {
      const mode = this.types === 'json' ? 'application/json' : this.types
      return {
        tabSize: 2,
        mode: mode,
        theme: 'eclipse',
        lineNumbers: true,
        line: true,
        foldGutter: true,
        gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter'],
        matchBrackets: true,
        styleActiveLine: true,
        readOnly: false,
        ...this.editorOptions
      }
    }
  },
  watch: {
    codes: function(newValue) {
      if (newValue !== this.codeValue) {
        this.codeValue = newValue
      }
    }
  },
  methods: {
    onCodeChange(value) {
      this.isSave = false
      this.$emit('onCodeChange', value)
    }
  }
}
</script>

<style scoped>
#code-editor-box {
  width: 100%;
  height: 600px;
}
#code-editor-box .CodeMirror {
  height: 100%;
  font-size: 14px;
}
</style>
