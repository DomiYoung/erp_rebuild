<template>
  <div :class="{'smile_editor': type === 'input' || isReadOnly}" :style="containerStyle">
    <div ref="editorContainer"></div>
  </div>
</template>

<script>
import CodeMirror from 'codemirror'
import 'codemirror/lib/codemirror.css'
import { parseContent } from '../hooks/editorFactory'

export default {
  name: 'CommonEditor',
  props: {
    isReadOnly: { type: Boolean, default: false },
    type: { type: String, default: '' },
    editorValue: { type: String, default: '' },
    validList: { type: Array, default: () => [] },
    defaultProps: { type: Object, default: () => ({}) },
    width: { type: String, default: '140' }
  },
  data() {
    return {
      editor: null
    }
  },
  computed: {
    containerStyle() {
      return this.type === 'input' ? { width: `${this.width}px` } : {};
    }
  },
  mounted() {
    this.initEditor();
    this.editor.on('change', () => {
      const value = this.editor.getValue();
      this.$emit('update', this.preventNestedVariables(value));
    });
  },
  methods: {
    /**
     * @description: 初始化编辑器
     * @param {*}
     * @return {*}
     */
    initEditor() {
      this.editor = CodeMirror(this.$refs.editorContainer, {
        value: this.editorValue || '',
        mode: 'htmlmixed',
        lineNumbers: false,
        autofocus: false,
        lineWrapping: true,
        cursorHeight: 0.8,
        matchBrackets: true,
        readOnly: this.isReadOnly ? 'nocursor' : false
      });

      this.editor.on("keydown", (cm, event) => {
        if (event.key === "Backspace") {
          event.preventDefault();
          this.handleDelete(cm);
        }
      });
    },

    /**
     * @description: 详细处理
     * @param {*}
     * @return {*}
     */
    detailHandle() {
      this.clearEditorContent();
      const list = parseContent(this.validList, this.editorValue, this.defaultProps);

      let formattedContent = '';
      list.forEach(item => {
        formattedContent += this.formatItem(item);
      });

      this.editor.setValue(formattedContent);
      this.reapplyMarks(formattedContent);
    },

    /**
     * @description: 格式化内容
     * @param {Object} item 内容对象
     * @return {String} 格式化后的内容
     */
    formatItem(item) {
      switch (item.type) {
        case 'variable':
          return `\${${item.name}}`;
        case 'function':
          return item.text; // 直接返回函数名，不添加 "@" 符号
        case 'punctuation':
        case 'operator':
        case 'number':
        case 'string':
          return item.text;
        default:
          return item.text;
      }
    },

    /**
     * @description: 清除编辑器内容
     * @param {*}
     * @return {*}
     */
    clearEditorContent() {
      this.editor.setValue('');
    },

    /**
     * @description: 插入内容
     * @param {*}
     * @return {*}
     */
    insertContent(value) {
      const { name, type } = value;
      const cursor = this.editor.getCursor();
      let insertedText = '';

      switch (type) {
        case 'variable':
          insertedText = this.insertVariable(value);
          break;
        case 'function':
          insertedText = this.insertFunction(value);
          return; // 函数插入后直接返回,不需要后续处理
        case 'symbol':
          insertedText = this.insertSymbol();
          break;
        default:
          insertedText = this.insertString(value);
          break;
      }

      if (type !== 'function') {
        this.editor.replaceRange(insertedText, cursor);
        const newCursor = this.editor.getCursor();

        if (type === 'variable') {
          this.markText(cursor, newCursor, name, 'cm-field');
        }
      }

      const newContent = this.preventNestedVariables(this.editor.getValue());
      if (newContent !== this.editor.getValue()) {
        this.editor.setValue(newContent);
      }

      this.$emit('update', newContent);
    },

    /**
     * @description: 插入变量
     * @param {Object} value 变量对象
     * @return {String} 插入的变量字符串
     */
    insertVariable(value) {
      return `\${${value.text}}`;
    },

    /**
     * @description: 插入函数
     * @param {Object} value 函数对象
     * @return {String} 插入的函数字符串
     */
    insertFunction(value) {
      const functionText = `${value.text}()`;
      const cursor = this.editor.getCursor();

      this.editor.replaceSelection(functionText);
      const to = this.editor.getCursor();

      // 标记整个函数为特定样式
      this.markText(cursor, { line: to.line, ch: to.ch - 2 }, value.text, 'cm-function');

      // 将光标移动到括号内
      const cursorPos = { line: to.line, ch: to.ch - 1 };
      this.editor.setCursor(cursorPos);

      // 确保光标可见并可编辑
      this.editor.focus();

      return functionText;
    },

    /**
     * @description: 插入符号
     * @param {*}
     * @return {*}
     */
    insertSymbol() {
      return '';
    },

    /**
     * @description: 插入字符串
     * @param {Object} value 字符串对象
     * @return {String} 插入的字符串
     */
    insertString(value) {
      return value.text || '';
    },

    /**
     * @description: 提交处理
     * @param {*}
     * @return {*}
     */
    submitHandle() {
      const content = this.editor.getValue();
      // 移除所有标记
      this.editor.getAllMarks().forEach(mark => mark.clear());
      // 重新应用标记
      this.reapplyMarks(content);
      // 确保函数前只有一个 '@' 符号，并为所有函数添加 '@' 符号
      const processedContent = this.formatFunctionsWithAtSymbol(content.replace(/@+(\w+)\(/g, '@$1('));
      return this.preventNestedVariables(processedContent);
    },

    /**
     * @description: 重新应用标记
     * @param {String} content 内容
     * @return {*}
     */
    reapplyMarks(content) {
      const variableRegex = /\$\{([^}]+)\}/g;
      const functionRegex = /(\w+)(?=\()/g; // 修改正则表达式以匹配函数名
      let match;

      while ((match = variableRegex.exec(content)) !== null) {
        const from = this.editor.posFromIndex(match.index);
        const to = this.editor.posFromIndex(match.index + match[0].length);
        this.markText(from, to, match[1], 'cm-field');
      }

      while ((match = functionRegex.exec(content)) !== null) {
        const from = this.editor.posFromIndex(match.index);
        const to = this.editor.posFromIndex(match.index + match[1].length);
        this.markText(from, to, match[1], 'cm-function');
      }
    },

    /**
     * @description: 标记文本
     * @param {Object} from 起始位置
     * @param {Object} to 结束位置
     * @param {String} label 标签
     * @param {String} className 类名
     * @return {*}
     */
    markText(from, to, label, className) {
      const textElement = document.createElement('span');
      textElement.className = className;
      textElement.innerText = label;
      const mark = this.editor.markText(from, to, {
        atomic: true,
        replacedWith: textElement
      });
      return mark;
    },

    /**
     * @description: 处理删除
     * @param {Object} cm CodeMirror 实例
     * @return {*}
     */
    handleDelete(cm) {
      const cursor = cm.getCursor();
      const line = cursor.line;
      const ch = cursor.ch;
      const lineContent = cm.getLine(line);

      const variableRegex = /\$\{[^}]*\}/g;
      let match;

      while ((match = variableRegex.exec(lineContent)) !== null) {
        if (ch > match.index && ch <= match.index + match[0].length) {
          cm.replaceRange('', { line: line, ch: match.index }, { line: line, ch: match.index + match[0].length });
          return;
        } else if (ch === match.index + match[0].length) {
          if (ch < lineContent.length) {
            cm.deleteH(1, 'char');
          } else if (line < cm.lineCount() - 1) {
            cm.deleteH(1, 'char');
          }
          return;
        }
      }

      if (ch > 0) {
        cm.deleteH(-1, 'char');
      } else if (line > 0) {
        cm.deleteH(-1, 'char');
      }

      const newContent = this.preventNestedVariables(cm.getValue());
      if (newContent !== cm.getValue()) {
        cm.setValue(newContent);
      }
      this.$emit('update', newContent);
    },

    /**
     * @description: 防止嵌套变量
     * @param {String} content 内容
     * @return {String} 处理后的内容
     */
    preventNestedVariables(content) {
      return content.replace(/\$\{\$\{([^}]*)\}\}/g, '${$1}');
    },

    /**
     * @description: 移动光标到末尾
     * @param {*}
     * @return {*}
     */
    moveCursorToEnd() {
      const lastLine = this.editor.lastLine();
      const lastCh = this.editor.getLine(lastLine).length;
      this.editor.setCursor(lastLine, lastCh);
      this.editor.focus();
    },

    formatFunctionsWithAtSymbol(content) {
      const functionRegex = /(\w+)(?=\()/g;
      return content.replace(functionRegex, '@$1');
    }
  }
}
</script>

<style scoped lang="scss">
/deep/.cm-field,
.cm-function {
  border-radius: 3px;
  color: #fff;
  margin: 0 1px;
  padding: 0 2px;
}

/deep/.cm-field {
  padding: 2px 3px;
  background: #4d939f;
}

/deep/.cm-function {
  color: #ae4597;
  font-weight: bold;
  line-height: 14px;
}

/deep/.smile_editor {
  /deep/.cm-field,
  .cm-function {
    border-radius: 3px;
    color: #fff;
  }

  /deep/.cm-field {
    background: #4d939f;
  }

  /deep/.cm-function {
    color: #ae4597;
    font-weight: bold;
  }

  /deep/.CodeMirror {
    position: inherit;
  }

  /deep/.CodeMirror-scroll {
    overflow: hidden !important;
  }
}
</style>
