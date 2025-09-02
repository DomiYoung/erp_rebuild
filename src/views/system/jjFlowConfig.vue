<!--
 * @Author: etong
 * @Date: 2021-04-28 11:48:18
 * @LastEditTime: 2022-02-15 16:50:35
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\system\jjFlowConfig.vue
 * Think first, Program later
-->
<template>
  <div id="app-container" class="app-container">
    <el-container v-loading="renderDiagramLoading" style="width:100% ;">
      <el-tabs
        v-trim v-model="activeName"
        type="card"
        style="width:100% ;height:100%"
        @tab-click="handleClick"
      >
        <el-tab-pane
          label="流程设计"
          name="processDesign"
        >

          <div id="processDesign" ref="processDesign" class="processDesign">
            <el-header style="height: auto;">
              <designHeader
                v-if="bpmnModeler"
                id="designHeader"
                ref="designHeader"
                :bpmn-modeler.sync="bpmnModeler"
                :process-info.sync="processInfo"
                class="designHeader"
                @renderDiagram="renderDiagram"
                @queryList="queryList"
                @close="closeDiagramDialog"
                @saveCallBack="saveCallBack"
              />
            </el-header>
            <div class="centerClass">
              <el-container>
                <el-main width="80%" style="border: 1px solid #DCDFE6;width:100% ;height:100%">
                  <div
                    ref="content"
                    class="containers"
                  >
                    <div
                      ref="canvas"
                      class="canvas"
                    ></div>
                  </div>
                </el-main>
                <el-aside width="30%" style="min-width:350px">
                  <designRight
                    v-if="bpmnModeler"
                    id="designRight"
                    ref="designRight"
                    :process-info.sync="processInfo"
                    :bpmn-modeler.sync="bpmnModeler"
                    class="designRight"
                  />
                </el-aside>

              </el-container>
            </div>
          </div>

        </el-tab-pane>
        <el-tab-pane
          label="变量管理"
          name="bpmVariable"
        >
          <BpmVariableList name="bpmVariable" />
        </el-tab-pane>
        <el-tab-pane
          label="BPMNXML"
          name="bpmXml"
        >
        <bpmnXml v-if="showBpmn" ref="bpmnXml" :process-diagram-xml.sync="processDiagramXml" /></el-tab-pane>

      </el-tabs>

    </el-container>
  </div>
</template>
<script>
import Apis from '@/api/jjFlowModule/jjFlowConfig'
import designHeader from '@/components/DiagramManager/header.vue'
import designRight from '@/components/DiagramManager/right.vue'
import bpmnXml from '@/components/DiagramManager/bpmnxml.vue'
import BpmnModeler from '@/components/custom-modeler'

import customControlsModule from '@/components/custom-modeler/custom'
import minimapModule from './minimap'
import customTranslate from './i18n-bpmn/customTranslate'
import Ids from 'ids'
import { defaultDiagramXML } from '@/views/resources/diagram/newDiagram'

// 校验
import transactionBoundariesModule from 'bpmn-js-transaction-boundaries'
import lintModule from 'bpmn-js-bpmnlint'
import bpmnlintConfig from '../../../.bpmnlintrc'
import moddleDescriptor from '@/components/DiagramManager/js/flowable.json'
import EmbeddedComments from 'bpmn-js-embedded-comments'
import tokenSimulation from 'bpmn-js-token-simulation/lib/viewer'
import '@nm/bpmn-js/dist/assets/diagram-js.css'
import '@nm/bpmn-js/dist/assets/bpmn-font/css/bpmn.css'
import '@nm/bpmn-js/dist/assets/bpmn-font/css/bpmn-codes.css'
import '@nm/bpmn-js/dist/assets/bpmn-font/css/bpmn-embedded.css'
import '@nm/bpmn-js-bpmnlint/dist/assets/css/bpmn-js-bpmnlint.css'
/** 缩略图样式 */
import '@nm/diagram-js-minimap/assets/diagram-js-minimap.css'
import '@nm/bpmn-js-embedded-comments/assets/comments.css'
import '@nm/bpmn-js-token-simulation/assets/css/bpmn-js-token-simulation.css'
import BpmVariableList from './bpmVariableList.vue'

export default {
  name: 'JjFlowConfig',
  components: {
    designRight,
    designHeader,
    bpmnXml,
    BpmVariableList
    // varDictList,
  },
  props: {

  },
  data() {
    return {
      loading: false,
      processDetailId: null,
      bpmnModeler: null,
      container: null,
      canvas: null,
      processDiagramXml: '',
      renderDiagramLoading: true,
      activeName: 'processDesign',
      showBpmn: true,
      newProcessDiagramXml: null,
      processInfo: {},
      detailId: this.$route.query.id
    }
  },
  computed: {

  },
  beforeCreate() {

  },
  created() {
    this.getTemplateXml()
  },
  mounted() {
    // 获取到属性ref为“content”的dom节点
    this.container = this.$refs.content
    // 获取到属性ref为“canvas”的dom节点
    const canvas = this.$refs.canvas
    const customTranslateModule = {
      translate: ['value', customTranslate]
    }
    // 建模，官方文档这里讲的很详细
    this.bpmnModeler = new BpmnModeler({
      container: canvas,
      // 添加控制板
      propertiesPanel: {
        parent: '#js-properties-panel'
      },
      additionalModules: [
        customTranslateModule,
        // 左边
        customControlsModule,
        // 缩略图工具栏
        minimapModule,
        // 显示事务边界
        transactionBoundariesModule,
        lintModule,
        EmbeddedComments,
        tokenSimulation
        // // 自定义属性面板
        // customPropertiesProviderModule
      ],
      moddleExtensions: {
        flowable: moddleDescriptor

        // qa: moddleDescriptor
        // activiti: activitiModdleDescriptor
      },
      linting: {
        bpmnlint: bpmnlintConfig
      },
      keyboard: {
        bindTo: document.body
      }
    })
    // 去除LOGO
    const bjsIoLogo = document.querySelector('.bjs-powered-by')
    while (bjsIoLogo.firstChild) {
      bjsIoLogo.removeChild(bjsIoLogo.firstChild)
    }
    document.querySelector('.djs-palette').style.display = 'inline-block'

    this.renderDiagramLoading = false
  },
  methods: {
    /**
     * @description: 获取模板xml
     * @param {*}
     * @return {*}
     */
    getTemplateXml() {
      Apis.DegineBPMXMLDetail({ id: this.detailId }).then(response => {
        if (response.data.res_status_code == 0) {
          const {
            processXml,
            design_xml
          } = response.data.res_content
          this.newProcessDiagramXml = processXml || ''
          this.renderDiagram(this.newProcessDiagramXml)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    queryList() {
      this.$emit('queryList')
    },
    closeDiagramDialog() {
      this.$emit('closeDiagramDialog')
    },
    renderDiagram(xml) {
      if (xml === '') {
        xml = defaultDiagramXML
        xml = xml.replace(/Process_1/g, this.processInfo.processKey)
        xml = xml.replace(/Process_name_1/g, this.processInfo.processName)
        xml = xml.replace(/UserTask_Id/g, new Ids([32, 36, 1]).nextPrefixed('UserTask_'))
        xml = xml.replace(/SequenceFlow_Id/g, new Ids([32, 36, 1]).nextPrefixed('SequenceFlow_'))
      }

      this.bpmnModeler.importXML(xml, err => {
        if (err) {
          console.log('init diagram error' + err)
          window.alert(' 请选择正确的bpmn 或 XML 文件 ！' + err)
          return
        } else {
          // 让图能自适应屏幕
          this.bpmnModeler.get('canvas').zoom('fit-viewport')
          // 设置 流程图预览速度
          this.bpmnModeler.get('animation').setAnimationSpeed(1.5)
          document.getElementsByClassName('toggle-mode')[0].innerHTML = '流程模拟 <span class="toggle"><i class="fa fa-toggle-off"></i></span>'
          this.renderDiagramLoading = false
        }
      })
    },
    handleClick(tab, event) {
      if (tab.name === 'processDesign') {
        this.getProcessDiagramXML()
      } else if (tab.name === 'bpmXml') {
        this.getProcessDiagramXML()
        this.$refs.bpmnXml.codemirrorChange()
      } else if (tab.name === 'bpmVariable') {

      }
    },
    getProcessDiagramXML() {
      if (this.bpmnModeler._customElements != null && this.bpmnModeler._customElements.length > 0) {
      // 将自定义的元素 加入到 _definitions
        this.bpmnModeler._definitions.rootElements[0].flowElements = this.bpmnModeler._definitions.rootElements[0].flowElements.concat(this.bpmnModeler._customElements[0])
      }
      this.bpmnModeler.saveXML({ format: true }, (err, xml) => {
        if (err) {
          this.$message.error(err)
        } else {
          this.processDiagramXml = xml.replace(/ns0:/g, 'flowable:')
        }
      })
    },
    /**
     * @description: 保存回调事件 目前控制开启 关闭loading
     * @param {*} val
     * @return {*}
     */
    saveCallBack(val) {
      this.renderDiagramLoading = val
    }

  }
}
</script>
<style lang='scss'>
/*左边工具栏以及编辑节点的样式*/

* {
  box-sizing: border-box;
}

  .processDesign {
      border: solid 1px #cccccc;
      min-width: 1080px;
  }
  .centerClass{
     min-height: 600px;
     min-width: 600px;
     overflow-x: scroll;
 }
 .designHeader {
    //  height: 45px;
    //  line-height: 45px;
      margin: 0px auto;
    // border: solid 1px #666;
 }
 .designFooter {
     height: 100px;
    // border: solid 1px #666;
 }
 .designRight{
    min-height: 600px;
    position: relative;
    border-top: solid 1px #cccccc;
    border-bottom: solid 1px #cccccc;
    border-left: solid 1px #cccccc;
    margin-left: 10px;
}
 .designLeft{
    position: relative;
   // border: solid 1px #666;
}
.bjsl-button {
    top: 20px;
    height: 30px;
}
 //缩略图
.djs-minimap {
  position: absolute;
  top: 20px;
  right: 10px;
  overflow: hidden;
  background-color: rgba(255, 255, 255, 0.9);
  border: solid 1px #ccc;
  border-radius: 2px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  -webkit-user-select: none;
  cursor: pointer;
}
.djs-minimap .map {
    width: 250px;
    height: 150px;
}

.djs-minimap:not(.open) .toggle {
  width: 48px;
  height: 48px;
  line-height: 48px;
  text-align: center;
  background: url("../../assets/diagram_images/minmap.svg") 0 0 no-repeat;
}

.djs-minimap.open .toggle:before {
  content: "关闭";
}
.djs-minimap:not(.open) .toggle:before {
  content: "";
}

.content {
  position: relative;
  width: 100%;
  height: 100%;

  > .message {
    width: 100%;
    height: 100%;
    text-align: center;
    display: table;

    font-size: 16px;
    color: #111;

    .note {
      vertical-align: middle;
      text-align: center;
      display: table-cell;
    }

    &.error {
      .details {
        max-width: 500px;
        font-size: 12px;
        margin: 20px auto;
        text-align: left;
        color: #BD2828;
      }

      pre {
        border: solid 1px #BD2828;
        background: #fefafa;
        padding: 10px;
        color: #BD2828;
      }
    }
  }
  &:not(.with-error) .error,
  &.with-error .intro,
  &.with-diagram .intro {
    display: none;
  }

  .canvas {
    position: relative;
    float: left;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    min-height: 750px;
    border: 1px solid red;
  }

  .properties-panel-parent {
    display: none;
  }

  &.with-diagram {
    .canvas,
    .properties-panel-parent  {
      display: block;
    }
  }
}

.djs-container svg:nth-child(3){
  height: 100%;
  min-height: 600px;
  border: 1px solid  #cccccc;
  background: url('../../assets/diagram_images/bg.svg') #fff;
}

a:link {
  text-decoration: none;
}

.content {
  position: relative;
  width: 100%;
  height: 100%;
}

.io-zoom-controls {
    width: auto;
    position: absolute;
    bottom: 15px;
    right: 15px;
    z-index: 100;
    overflow: hidden;
    background-color: rgba(255,255,255,0.9);
    border: solid 1px #ccc;
    border-radius: 2px;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    -webkit-user-select: none;
    cursor: pointer;
}

.io-zoom-reset {
    margin-bottom: 10px;
}
.io-control-list {
    list-style: none;
    padding: 5px;
    margin: 0;
}

.bjs-powered-by, .cjs-powered-by, .djs-powered-by, .io-control {
    background: #FFF;
    border-radius: 2px;
    border: solid 1px #E0E0E0;
    padding: 5px;
}

ul {
    padding-left: 30px;
}
* {
    box-sizing: border-box;
}
ul {
    display: block;
    list-style-type: disc;
    margin-block-start: 1em;
    margin-block-end: 1em;
    margin-inline-start: 0px;
    margin-inline-end: 0px;
    padding-inline-start: 40px;
}

ul li button {
    cursor:pointer;
}

.io-editing-tools {
    width: auto;
    position: absolute;
    right: 5px;
    top: 5px;
    display: none;
    z-index: 100;
}

.fullscreenIcon  {
  cursor: pointer;
  background: url("../../assets/diagram_images/fullscreen.svg") 0 0 no-repeat;;

}

.keyboardIcon {
  cursor: pointer;
  background: url("../../assets/diagram_images/keyboard.svg")  0 0 no-repeat;;
}
.control button {
  padding: 0;
  outline: none;
  cursor: pointer;
  font-size: 22px;
  line-height: 26px;
  color: #555;
  background: none;
  border: none;
}

</style>
