<template>
  <div id="app-container">
    <div id="right" ref="right">

      <el-tabs v-model="activeName" type="border-card">
        <el-tab-pane name="second">
          <span slot="label"><i class="el-icon-setting"></i> 基础设置</span>

          <div>
            <el-form label-width="auto" size="mini">
              <component :is="propsComponent" :key="key" :element="element" />
            </el-form>
          </div>
        </el-tab-pane>
      </el-tabs>

    </div>
  </div>
</template>
<script>
import deepClone from 'clone-deep'
import bpmnHelper from './js/helper/BpmnHelper'
import StartEventProps from './props/StartEventProps.vue'
import EndEventProps from './props/EndEventProps.vue'
import ExclusiveGatewayProps from './props/ExclusiveGatewayProps.vue'
import UserTaskProps from './props/UserTaskProps.vue'
import SendTaskProps from './props/SendTaskProps.vue'
import SequenceFlowProps from './props/SequenceFlowProps.vue'

export default {
  name: 'DesignRight',
  components: {
    StartEventProps,
    EndEventProps,
    ExclusiveGatewayProps,
    UserTaskProps,
    SendTaskProps,
    SequenceFlowProps
  },
  provide: function() {
    return {
      bpmnModeler: this.getBpmnModeler,
      params: this.params
    }
  },
  props: {
    bpmnModeler: {
      type: Object,
      required: true
    },
    processInfo: {
      type: Object,
      require: true,
      default: null
    }
  },
  data() {
    return {
      propsComponent: '',
      nodeActiveNames: ['process', 'node'],
      element: {},
      process: {},
      params: '',
      key: '1',
      defaultData: {

      },
      elementName: '',
      activeName: 'second'
    }
  },
  computed: {
    userTask() {
      if (!this.element) {
        return
      }
      return this.element.type === 'bpmn:UserTask'
    },
    sequenceFlow() {
      if (!this.element) {
        return
      }
      return this.element.type === 'bpmn:SequenceFlow'
    },
    selectNode() {
      if (!this.element || this.element.id === undefined) {
        return
      }
      return true
    },
    bpmnProcess() {
      if (!this.element) {
        return
      }
      return this.element.type === 'bpmn:Process'
    }
  },
  watch: {
    processInfo: {
      handler(newValue, oldValue) {
        this.process = deepClone(newValue)
      },
      deep: true
    }
  },
  created() {
    this.process = deepClone(this.processInfo)
  },
  mounted() {
    this.handleModeler()
    var _this = this
    const eventBus = _this.bpmnModeler.get('eventBus')
    eventBus.on('diagram.init', function() {
    })
    var prefix = 'tokenSimulation'
    var simulationModeActive = true
    eventBus.on(prefix + '.toggleMode', function() {
      if (simulationModeActive) {
        document.getElementsByClassName('toggle-mode')[0].innerHTML = '流程模拟 <span class="toggle"><i class="fa fa-toggle-on"></i></span>'
        document.querySelector('.djs-palette').style.display = 'none'
      } else {
        document.getElementsByClassName('toggle-mode')[0].innerHTML = '流程模拟 <span class="toggle"><i class="fa fa-toggle-off"></i></span>'
        document.querySelector('.djs-palette').style.display = 'inline-block'
      }
      simulationModeActive = !simulationModeActive
    })

    // 监听流程图事件
    const events = [
      'shape.added',
      'shape.move.end',
      'connection.removed',
      'shape.removed',
      'connection.added'
    ]
    events.forEach(function(event) {
      eventBus.on(event, function(e) {
        var elementRegistry = _this.bpmnModeler.get('elementRegistry')
        var shape = e.element ? elementRegistry.get(e.element.id) : e.shape

        switch (event) {
        case 'shape.added':
          // 展示新增图形的属性
          _this.key = e.element.id.replace('_label', '')
          _this.propsComponent = bpmnHelper.getComponentByEleType(shape.type)
          _this.element = e.element

          break
        case 'shape.move.end':
          // 展示新增图形的属性
          _this.key = shape.id
          _this.propsComponent = bpmnHelper.getComponentByEleType(shape.type)
          _this.element = e.shape
          break
        case 'connection.added':
          break
        case 'shape.removed':
          // 展示默认的属性
          _this.propsComponent = ''

          break
        case 'connection.removed':

          break
        default:
          break
        }
      })
    })
  },
  methods: {
    idChange(id) {
      const modeling = this.modeler.get('modeling')
      modeling.updateProperties(this.element, { id: id })
    },
    getBpmnModeler() {
      return this.bpmnModeler
    },
    // 属性面板名称，更新回流程节点
    nameChange(name) {
      const modeling = this.bpmnModeler.get('modeling')
      modeling.updateLabel(this.element, name)
    },

    handleModeler() {
      // 监听节点选择变化,不会监听流程图的变化
      // 监听 element

      const that = this
      that.element = that.bpmnModeler.get('canvas').getRootElement()

      const eventBus = that.bpmnModeler.get('eventBus')
      const eventTypes = ['element.click', 'element.changed', 'selection.changed']

      eventTypes.forEach(function(eventType) {
        eventBus.on(eventType, function(e) {
          if (eventType === 'element.changed') {
            that.elementChanged(e)
          } else if (eventType === 'selection.changed') {
            const element = e.newSelection[0]
            if (!element || element === undefined) return
            that.element = element
          } else if (eventType === 'element.click') {
            if (!e || e.element.type === 'bpmn:Process') {
            // if (!e) {
              that.key = '1'
              that.propsComponent = ''
              that.element = e.element
            } else {
              // 展示新增图形的属性
              that.key = e.element.id
              that.propsComponent = bpmnHelper.getComponentByEleType(e.element.type)
              that.element = e.element
            }
          }
        })
      })
    },
    elementChanged(e) {
      const id = e.element.id.replace('_label', '')
      var shape = this.getShape(id)
      const that = this
      if (!shape) {
        // 若是shape为null则表示删除, 无论是shape还是connect删除都调用此处
        // 上面已经用 shape.removed 检测了shape的删除, 要是删除shape的话这里还会被再触发一次
        return
      }
      const { element } = e
      if (!element || element === undefined) return

      element.businessObject.name
      if (element.type === 'bpmn:SequenceFlow') {
        that.elementName = element.name
      } else {
        that.elementName = element.businessObject.name
      }
      if (!that.isInvalid(shape.type)) {
        that.element = e.element

        if (that.isSequenceFlow(shape.type)) {
        } else {
          that.setDefaultProperties()
        }
      }
    },
    isInvalid(param) { // 判断是否是无效的值
      return param === null || param === undefined || param === ''
    },
    isSequenceFlow(type) { // 判断是否是线
      return type === 'bpmn:SequenceFlow'
    }, getShape(id) {
      var elementRegistry = this.bpmnModeler.get('elementRegistry')
      return elementRegistry.get(id)
    },
    setDefaultProperties() {
      const that = this
      const { element } = that
      if (element) {
        // 这里可以拿到当前点击的节点的所有属性
        const { type, businessObject } = element
        const { name } = businessObject
        if (that.verifyIsEvent(type)) {
          const eventType = businessObject.eventDefinitions ? businessObject.eventDefinitions[0]['$type'] : ''
        } else if (that.verifyIsTask(type)) {
          const taskType = type
        }
        that.element['name'] = name || that.defaultData[element.type]
      }
    },
    verifyIsEvent(type) {
      return type.includes('Event')
    },
    verifyIsTask(type) {
      return type.includes('Task')
    },
    setSessionStorage(key, value) {
      window.sessionStorage.setItem(key, value)
    }
  }
}
</script>

<style lang="scss" scoped>
.designRight {
  /deep/.el-form-item--small {
    width: 100%;
  }
  /deep/.el-form-item__content {
      width: 72%;
      .el-select--small {
        width: 100%;
      }
  }
}

</style>

