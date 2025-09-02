<!--
 * @Author: etong
 * @Date: 2021-04-29 18:18:47
 * @LastEditTime: 2021-05-13 13:18:32
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\DiagramManager\props\EndEventProps.vue
 * Think first, Program later
-->
<template>
  <div>
    <el-form
      :inline="true"
      label-width="120px"
      size="small"
    >
      <el-form-item v-show="show" label="节点ID">
        <el-input v-trim v-model="id" disabled/>
      </el-form-item>
      <el-form-item label="节点名称" required>
        <el-input v-trim v-model="name" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-trim v-model="documentation" :rows="3" type="textarea" @change="updateDocumentation($event)" />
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
      documentation: '',
      show: true
    }
  },

  watch: {
    id: function(newVal, oldVal) {
      const bpmnModeler = this.bpmnModeler()
      const modeling = bpmnModeler.get('modeling')
      modeling.updateProperties(this.element, {
        id: newVal
      })
    },
    name: function(newVal, oldVal) {
      const bpmnModeler = this.bpmnModeler()
      const modeling = bpmnModeler.get('modeling')
      modeling.updateProperties(this.element, {
        name: newVal
      })
    },
    element: {
      handler(newVal, oldVal) {
        if (newVal !== oldVal) {
          if (newVal.type === 'bpmn:EndEvent') {
            const businessObject = newVal.businessObject
            // 防止修改其他子组件的属性
            this.name = businessObject.name
            // 备注
            this.documentation = businessObject.documentation && businessObject.documentation[0] && businessObject.documentation[0].get('text') || ''
          }
        }
      },
      immediate: true,
      deep: true

    }
  },
  methods: {
    updateDocumentation(value) {
      bpmnHelper.updateDocumentation(this.bpmnModeler(), this.element, value)
    }
  }
}
</script>
