<template>
  <div class="formula-container">
    <el-dialog
      v-if="dialogFormulaEditorVisible"
      :visible.sync="dialogFormulaEditorVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="公式编辑器"
      width="40%">
      <div class="cxd-FormulaEditor">
        <el-row class="top_home">
          <el-col :span="24">
            <Border title="公式">
              <div class="cxd-FormulaEditor-editor" style="position: relative;">
                <CommonEditor ref="editor" :editor-value="editorValue" :default-props="defaultProps" :is-read-only="false" :valid-list="validList" type="dialog"/>
              </div>
            </Border>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="7">
            <Border title="变量">
              <el-input
                v-model="variableText"
                placeholder="请选择变量"
                suffix-icon="el-icon-search"
                class="width"
                @input="inputHandle(1)" />
              <div class="cxd-FormulaEditor-body">
                <el-tree
                  ref="variableTree"
                  :data="validList"
                  :props="defaultProps"
                  :filter-node-method="filterNode"
                  @node-click="handleVariableClick"/>
              </div>
            </Border>
          </el-col>
          <el-col :span="7">
            <Border title="函数">
              <el-input
                v-model="funcText"
                class="width"
                placeholder="请选择函数"
                suffix-icon="el-icon-search"
                @input="inputHandle(0)" />
              <div class="cxd-FormulaEditor-body">
                <el-tree
                  ref="funcTree"
                  :data="mathList"
                  :props="mathProps"
                  :filter-node-method="filterNodeMath"
                  @node-click="handleMatchHandle"/>
              </div>
            </Border>
          </el-col>
          <el-col :span="10">
            <Border :title="funcObj.formulaName" >
              <div class="cxd-FormulaEditor-list description" style="position: relative;">
                <div v-if="funcObj.formulaCode" class="cxd-FormulaEditor-description-body">
                    <p v-for="(item,index) in descriptionItems" :key="index">
                      <span class="title">{{ item.title }}</span>
                      <span class="content">{{ item.content }}</span>
                    </p>
                </div>
              </div>
            </Border>
          </el-col>
        </el-row>
      </div>
      <div slot="footer" class="dialog-footer">
        <p v-if="errorStatus" class="cxd-Dialog-error">公式值校验错误，请校验后再次保存</p>
        <el-button @click="closeHandle">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="handleSubmit">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import Border from './Border.vue'
import CommonEditor from './CommonEditor.vue'
import Apis from '@/api/commonPage/lowcode.js'

export default {
  name: 'DialogEditor',
  components: {
    Border,
    CommonEditor
  },
  props: {
    editorValue: String,
    validList: Array,
    defaultProps: Object
  },
  data() {
    return {
      dialogFormulaEditorVisible: false,
      mathProps: { children: 'formulaList', label: 'formulaName' },
      funcText: '',
      variableText: '',
      funcObj: {},
      submitLoading: false,
      errorStatus: false,
      mathList: []
    }
  },
  computed: {
    descriptionItems() {
      return [
        { title: '语法', content: this.funcObj.description },
        { title: '参数', content: this.funcObj.formulaParams.map(param => `${param.name}: ${param.description}`).join(', ') },
        { title: '例子', content: this.funcObj.example },
        { title: '结果', content: this.funcObj.formulaResults.description }
      ]
    }
  },
  created() {
    this.funcListHandle();
  },
  methods: {
    /**
     * @description: 获取所有函数
     * @param {*}
     * @return {*}
     */
    funcListHandle() {
      Apis.GetAllFormulas().then(res => {
        if (+res.data.res_status_code === 0) {
          this.mathList = res.data.res_content;
        }
      });
    },

    /**
     * @description: 打开弹框
     * @param {*}
     * @return {*}
     */
    openHandle() {
      this.resetEditorData(); // 调用重置方法
      this.dialogFormulaEditorVisible = true;
      this.$nextTick(() => {
        this.$refs.editor && this.$refs.editor.detailHandle();
        // 添加以下代码以将光标移动到最后
        this.$refs.editor && this.$refs.editor.moveCursorToEnd();
      });
    },

    /**
     * @description: 关闭弹框
     * @param {*}
     * @return {*}
     */
    closeHandle() {
      this.dialogFormulaEditorVisible = false;
      this.resetEditorData(); // 调用重置方法
    },

    /**
     * @description: 重置编辑器数据
     * @param {*}
     * @return {*}
     */
    resetEditorData() {
      this.funcText = '';
      this.variableText = '';
      this.errorStatus = false;
      this.submitLoading = false;
      this.funcObj = {};
    },

    /**
     * @description: 提交处理
     * @param {*}
     * @return {*}
     */
    handleSubmit() {
      const value = this.$refs.editor.submitHandle();
      this.$emit('submit', value);
      this.dialogFormulaEditorVisible = false;
      this.resetEditorData();
    },

    /**
     * @description: 变量点击处理
     * @param {Object} data 数据
     * @param {Object} node 节点
     * @return {*}
     */
    handleVariableClick(data, node) {
      if (!node.childNodes.length) {
        // 只有当节点没有子节点时才触发点击事件
        this.handleClick(data[this.defaultProps.value], data[this.defaultProps.label], 'variable');
      }
    },

    /**
     * @description: 函数点击处理
     * @param {Object} data 数据
     * @return {*}
     */
    handleMatchHandle(data) {
      this.handleClick(data.formulaCode, data.formulaName, 'function');
      this.funcObj = data;
    },

    /**
     * @description: 点击处理
     * @param {String} value 值
     * @param {String} label 标签
     * @param {String} type 类型
     * @return {*}
     */
    handleClick(value, label, type) {
      if (value) {
        const cleanValue = type === 'function' ? value : value;
        this.$refs.editor.insertContent({ text: cleanValue, name: label, type });
      }
    },

    /**
     * @description: 输入处理
     * @param {Number} type 类型
     * @return {*}
     */
    inputHandle(type) {
      this.$nextTick(() => {
        const filterText = type ? this.variableText : this.funcText;
        const treeRef = type ? this.$refs.variableTree : this.$refs.funcTree;
        treeRef.filter(filterText);
      });
    },

    /**
     * @description: 过滤节点
     * @param {String} value 值
     * @param {Object} data 数据
     * @return {Boolean} 是否包含
     */
    filterNode(value, data) {
      return !value || data.name.includes(value);
    },

    /**
     * @description: 过滤节点
     * @param {String} value 值
     * @param {Object} data 数据
     * @return {Boolean} 是否包含
     */
    filterNodeMath(value, data) {
      return !value || data.formulaName.includes(value);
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
 height: 150px;
 padding: 5px;
 padding-right: 0;
}

.cxd-FormulaEditor-editor .CodeMirror {
 height: 100%;
}
.cxd-FormulaEditor-list {
 height: 233px;
 padding: 5px;
 padding-right: 0;
}

.cxd-FormulaEditor-list .CodeMirror {
 height: 100%;
}
/deep/.CodeMirror {
 height: 150px;
}
/deep/.cxd-FormulaEditor-body {
 overflow: auto;
 height: 200px;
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

.cxd-FormulaEditor-body::-webkit-scrollbar {
 width: 5px;
 height: 6px;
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
 height: 190px;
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

.cm-field,
.cm-func {
 border-radius: 3px;
 color: #fff;
 margin: 0 1px;
 padding: 0 2px;
}

.cm-field {
 padding: 3px 5px;
}

.cm-field {
 background: #4d939f;
}

.cm-func {
 color: #ae4597;
 font-weight: bold;
 line-height: 14px;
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

.footer {
 display: flex;
 justify-content: space-between;
}

.cxd-Dialog-error {
 color: #f23d3d;
 white-space: pre-wrap;
 font-size: 15px;
 margin-top: 10px;
}
.parameter_home {
  display: flex;
}
.parameter {
  width: 70px;
  margin-right: 10px;
  display: block;
}
.width {
  width: 98%;
}
</style>
