<template>
  <div class="formula-container">
    <div class="flex_start_center">
      <CommonEditor
        ref="editor"
        :editor-value="localEditorValue"
        :type="type"
        :width="width"
        :default-props="defaultProps"
        :is-read-only="true"
        :valid-list="validList" />
      <span v-if="!isReadOnly" :class="{'bluepro' : constStatus}" @click="editorHandle">fx</span>
    </div>
    <DialogEditor
      v-if="dialogStatus"
      ref="DialogEditor"
      :editor-value="editorValue"
      :default-props="defaultProps"
      :valid-list="validList"
      :type="type"
      @submit="submitDialogHandle"/>
  </div>
</template>

<script>
import Border from './components/Border.vue'
import CommonEditor from './components/CommonEditor.vue'
import DialogEditor from './components/DialogEditor'
import Apis from '@/api/commonPage/lowcode.js'
import { parseContent } from './hooks/editorFactory'

export default {
  components: {
    Border,
    CommonEditor,
    DialogEditor
  },
  props: {
    // 控制编辑器样式的类型
    type: {
      type: String,
      default: ''
    },
    // 编辑器中显示的公式值
    editorValue: {
      type: String,
      default: ''
    },
    // 可用于公式中的变量列表
    validList: {
      type: Array,
      default: () => []
    },
    // 变量列表的树形结构属性配置
    defaultProps: {
      type: Object,
      default: () => {}
    },
    // 编辑器宽度
    width: {
      type: String,
      default: '140'
    },
    // 是否为只读模式
    // @values true: 只读模式, false: 编辑模式
    isReadOnly: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      fxStatus: true,
      constStatus: true,
      dialogStatus: false
    }
  },
  watch: {
    editorValue: {
      handler(newVal) {
        this.localEditorValue = newVal
        this.$nextTick(() => {
          this.$refs.editor && this.$refs.editor.clearEditorContent()
          this.$refs.editor && this.$refs.editor.detailHandle()
        })
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
  /**
     * @description: fx 点击弹框
     * @param {*}
     * @return {*}
     */
    editorHandle() {
      this.dialogStatus = true
      this.$nextTick(() => {
        this.$refs.DialogEditor.openHandle()
      })
    },

    /**
     * @description: 保存按钮
     * @param {String} value 公式
     * @return {*}
     */
    submitDialogHandle(value) {
      // 先将显示名称转换回变量名
      const originalValue = this.replaceDisplayNamesToVariables(value);
      
      const params = {
        formula: originalValue
      }
      if (originalValue === '') {
        this.$refs.DialogEditor.errorStatus = false
        return
      }
      Apis.ValidationFormula(params).then(res => {
        const { res_status_code, res_message } = res.data
        if (Number(res_status_code) === 0) {
          const list = parseContent(this.validList, originalValue, this.defaultProps)
          const isConst = list.every(item => item.type === 'string' || item.type === 'number');
          
          // 创建一个用于显示的值（替换为友好名称）
          const displayValue = this.replaceVariablesWithDisplayNames(originalValue);
          
          const resultObj = {
            value: originalValue,
            displayValue: displayValue,
            isConst: isConst,
            list: list.map(item => {
              if (item.type === 'function') {
                return { ...item, text: `@${item.text}` };
              }
              return item;
            })
          }
          this.$emit('submit', resultObj)
          this.$refs.DialogEditor.errorStatus = false
          this.$refs.DialogEditor.closeHandle()
          this.localEditorValue = displayValue // 使用显示值更新本地编辑器
          this.$emit('update:editorValue', originalValue) // 使用原始值更新父组件
          this.$nextTick(() => {
            this.$refs.editor && this.$refs.editor.detailHandle()
          })
        } else {
          this.$refs.DialogEditor.errorStatus = true
          this.$message.error(res_message || '公式验证失败')
        }
      })
    },

    /**
     * @description: 更新编辑器的值
     * @param {String} value 值
     * @return {*}
     */
    updateEditorValue(value) {
      this.$emit('update', value)
    },

    /**
     * @description: 替换变量名
     * @param {String} formula 公式
     * @return {String} 替换后的公式
     */
    replaceVariablesWithDisplayNames(formula) {
      const variableRegex = /\$\{([^}]+)\}/g;
      return formula.replace(variableRegex, (match, variableName) => {
        const variable = this.findVariableRecursively(this.validList, variableName);
        return variable ? `\${${variable.text}}` : match;
      });
    },

    /**
     * @description: 替换显示名称为变量名
     * @param {String} formula 公式
     * @return {String} 替换后的公式
     */
    replaceDisplayNamesToVariables(formula) {
      const displayNameRegex = /\$\{([^}]+)\}/g;
      return formula.replace(displayNameRegex, (match, displayName) => {
        const variable = this.findVariableByDisplayName(this.validList, displayName);
        return variable ? `\${${variable.value}}` : match;
      });
    },

    /**
     * @description: 递归查找变量
     * @param {Array} list 列表
     * @param {String} value 值
     * @return {Object} 变量对象
     */
    findVariableRecursively(list, value) {
      for (const item of list) {
        if (item.value === value) {
          return item;
        }
        if (item.child) {
          const found = this.findVariableRecursively(item.child, value);
          if (found) {
            return found;
          }
        }
      }
      return null;
    },

    /**
     * @description: 查找变量
     * @param {Array} list 列表
     * @param {String} displayName 显示名称
     * @return {Object} 变量对象
     */
    findVariableByDisplayName(list, displayName) {
      for (const item of list) {
        if (item.text === displayName) {
          return item;
        }
        if (item.child) {
          const found = this.findVariableByDisplayName(item.child, displayName);
          if (found) {
            return found;
          }
        }
      }
      return null;
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.cxd-FormulaEditor-content {
  border-radius: 4px;
  border: 1px solid #e8e9eb;
}

/deep/.cxd-FormulaEditor-header {
  width: 100%;
  height: 1.875rem;
  line-height: 1.875rem;
  padding: 0 0.625rem;
  box-sizing: border-box;
  background: #fafafa;
  border-radius: 4px 4px 0 0;
  border-bottom: 0;
  font-weight: 500;
}

.cxd-FormulaEditor-editor {
  padding: 5px;
  padding-right: 0;
}

.cxd-FormulaEditor-editor .CodeMirror {
  height: 100%;
}

/deep/.CodeMirror {
  height: 80px;
}
/deep/.cxd-FormulaEditor-body {
  overflow: auto;
  height: 170px;
}

.cxd-FormulaEditor-body::-webkit-scrollbar {
  width: 5px;
  height: 10px;
}

.cxd-FormulaEditor-body::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: rgba(0, 0, 0, .3);
}

.cxd-FormulaEditor-body::-webkit-scrollbar-track {
  background: #fff;
}

/deep/.cxd-FormulaEditor-description-body {
  overflow: auto;
  height: 195px;
}

.cxd-FormulaEditor-description-body::-webkit-scrollbar {
  width: 5px;
  height: 10px;
}

.cxd-FormulaEditor-description-body::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: rgba(0, 0, 0, .3);
}

.cxd-FormulaEditor-description-body::-webkit-scrollbar-track {
  background: #fff;
}

.top_home {
  margin-bottom: 15px;
}

.el-dialog__body {
  padding: 10px 20px 15px 20px
}

.el-input__inner {
  width: 98%;
  height: 25px;
  line-height: 25px;
}

.el-input__icon {
  line-height: 25px;
}

.description {
  padding-top: 8px;
}
.description p {
  display: flex;
  flex-direction: column;
  margin-top: 0px;
}

.title {
  font-size: 12px;
  color: #606266;
  font-weight: bold;
}

.content {
  font-size: 12px;
  color: #606266;
}
.height {
  height: 150px;
}
.editor_home {
  display: flex;
  /deep/.CodeMirror {
    height: 20px;
    width: 60px;
  }
}

.bluepro {
  font-size: 20px;
  cursor: pointer;
  white-space: nowrap; // 防止换行
  margin-left: 10px; // 与前面的内容保持一定间距
  display: flex;
  align-items: center; // 垂直居中对齐
}

/deep/.flex_start_center {
  display: flex; // 使用 flex 布局
  align-items: center; // 垂直居中对齐
}

/deep/.flex_start_center .smile_editor {
  flex-grow: 1; // 使其占满剩余空间
  min-width: unset;
  display: flex;
  align-items: center; // 垂直居中对齐
}

/deep/.flex_start_center .smile_editor > div {
  width: 100%; // 确保内部子元素占满宽度
}
</style>
