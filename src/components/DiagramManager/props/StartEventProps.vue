<!--
 * @Author: etong
 * @Date: 2021-04-29 18:18:47
 * @LastEditTime: 2021-05-13 13:18:25
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\DiagramManager\props\StartEventProps.vue
 * Think first, Program later
-->
<template>
  <div>
    <el-form
      :inline="true"
      label-width="120px"
      label-position="right"
      size="small"
    >
      <el-form-item v-show="true" label="节点ID">
        <el-input v-trim v-model="id" disabled/>
      </el-form-item>
      <el-form-item label="节点名称" required>
        <el-input v-trim v-model="name" />
      </el-form-item>
      <el-form-item v-show="true" label="备注">
        <el-input v-trim v-model="documentation" type="textarea" @change="updateDocumentation($event)"/>
      </el-form-item>
    </el-form>
  </div>
</template>
<script>
import bpmnHelper from '../js/helper/BpmnHelper'
export default {
  props: ['element'],
  inject: ['bpmnModeler'],
  data() {
    return {
      id: this.element.id || '',
      name: '',
      formKey: '',
      formFields: '',
      documentation: '',
      initiator: ''
    }
  },

  watch: {
    id(newVal, oldVal) {
      const bpmnModeler = this.bpmnModeler()
      const modeling = bpmnModeler.get('modeling')
      modeling.updateProperties(this.element, {
        id: newVal
      })
    },
    name(newVal, oldVal) {
      const bpmnModeler = this.bpmnModeler()
      const modeling = bpmnModeler.get('modeling')
      modeling.updateProperties(this.element, {
        name: newVal
      })
    },
    element: {
      deep: true,
      immediate: true,
      handler(newVal, oldVal) {
        if (newVal !== oldVal) {
          if (newVal.type === 'bpmn:StartEvent') { // 防止修改其他子组件的属性
            const businessObject = newVal.businessObject
            this.name = businessObject.name
            this.documentation = businessObject.documentation && businessObject.documentation[0] && businessObject.documentation[0].get('text') || ''
          }
        }
      }

    }
  },
  methods: {
    /**
     * @description: 更新备注
     * @param {*} value
     * @return {*}
     */
    updateDocumentation(value) {
      bpmnHelper.updateDocumentation(this.bpmnModeler(), this.element, value)
    }
  }
}
</script>
