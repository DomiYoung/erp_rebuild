<!--
 * @Author: etong
 * @Date: 2021-05-18 14:11:32
 * @LastEditTime: 2021-05-19 13:36:31
 * @LastEditors: your name
 * @Description: 
 * @FilePath: \oak\src\components\DiagramManager\props\ExclusiveGatewayProps.vue
 * Think first, Program later
-->
<template>
  <div>
    <el-form
      :inline="true"
      label-width="80px"
      size="small"
    >
      <el-form-item label="节点Id" required>
        <el-input v-trim v-model="id" disabled/>
      </el-form-item>
      <el-form-item label="节点名称" required>
        <el-input v-trim v-model="name" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-trim v-model="documentation" type="textarea" :rows="3" @change="updateDocumentation($event)" />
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
      process_order: '无连线顺序设置',
      formKey: '',
      documentation: '',
      dialogVisible: false,
      outgoingSequenceFlow: []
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
      handler(newVal, oldVal) {
        const businessObject = newVal.businessObject
        const sequenceFlowOrder = businessObject.get('sequenceFlowOrder')
        if (sequenceFlowOrder) {
          this.process_order = '连线排序设置'
        }
        // 防止修改其他子组件的属性
        this.name = businessObject.name;
        // 备注
        this.documentation = businessObject.documentation && businessObject.documentation[0] && businessObject.documentation[0].get('text') || '';
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    updateDocumentation(value) {
      bpmnHelper.updateDocumentation(this.bpmnModeler(), this.element, value)
    },
  }
}
</script>
