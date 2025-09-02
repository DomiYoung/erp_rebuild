<template>
  <div>
    <el-form :inline="true" :rules="rules" :model="formNew" label-position="right" label-width="120px" size="small">
      <el-form-item v-show="show" label="节点id">
        <el-input v-trim v-model="id" disabled />
      </el-form-item>
      <el-form-item label="节点名称" required>
        <el-input v-trim v-model="name" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-trim v-model="documentation" :rows="3" type="textarea" @change="updateDocumentation($event)" />
      </el-form-item>
      <el-form-item v-show="needConditiona" label="跳线方式" required>
        <el-select v-trim v-model="conditiontype" filterable placeholder="请选择" @change="changeConditionType">
          <el-option v-for="item in baseInfo.JJFlowSequenceConditionTypeEnum" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
      </el-form-item>
      <el-form-item :rules="[{required: true, message:'优先级不能为空'}]" label="优先级" prop="priority">
        <el-input v-model.number="formNew.priority" />
      </el-form-item>
      <el-form-item v-if="conditiontype === '3'" label="远程方法获取" required>
        <el-select v-trim v-model="tempCondition" filterable placeholder="请选择" clearable>
          <el-option v-for="item in JJFlowTemplateRemoteInterface" :key="item.interfaceCode" :label="item.interfaceCodeName" :value="item.interfaceCode"/>
        </el-select>
      </el-form-item>
      <el-form-item v-if="conditiontype !== '3'" :required="conditiontype>0" label="设置跳转条件">
        <el-input v-trim :class="conditiontype == 1 ? 'w82' : ''" v-model="tempCondition" :placeholder="conditiontype>0?conditiontype>1?'请填写方法，如：checkAmount或者!checkAmount':'':''" :autosize="{minRows: 4, maxRows:10}" type="textarea" />
        <el-popover v-if="conditiontype == 1" :offset="10" title="tips" placement="top-start" width="700" trigger="hover">
          <el-table ref="table" :key="1" :data="baseInfo.flow_configuration_tips" height="311" border fit stripe highlight-current-row header-cell-class-name="headerstyle2">
            <el-table-column label="符号" prop="value" width="62">
              <template slot-scope="scope">
                <span>{{ scope.row.value }}</span>
              </template>
            </el-table-column>
            <el-table-column label="案例" prop="name" width="280">
              <template slot-scope="scope">
                <span>{{ scope.row.name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="备注" prop="memo" width="330">
              <template slot-scope="scope">
                <span>{{ scope.row.memo }}</span>
              </template>
            </el-table-column>
          </el-table>
          <div :class="baseInfo.flow_configuration_tips_word && baseInfo.flow_configuration_tips_word.length > 0 ? '' : 'mb10'" class="mt10">
            <span>eg:</span>
            <div style="margin-left:25px;margin-top:-19px">
              <div v-for="item in baseInfo.flow_configuration_tips_word" :key="item.value">{{ item.memo }}</div>
            </div>
          </div>
          <svg
            v-if="conditiontype == 1"
            slot="reference"
            style="margin-bottom:46px;margin-left:4px"
            t="1624605047711"
            class="icon"
            viewBox="0 0 1024 1024"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            p-id="514"
            width="30"
            height="30">
            <path d="M455.408941 794.925176h84.87153v-84.871529h-84.87153v84.871529z m130.168471-265.938823c-42.465882 28.310588-62.253176 62.223059-62.253177 99.026823v25.449412H455.378824v-31.111529c-2.831059-50.928941 22.648471-96.195765 67.915294-130.168471 50.898824-36.743529 76.378353-73.547294 70.716235-107.52-5.662118-50.898824-33.942588-79.209412-87.702588-82.04047-62.253176-2.831059-101.857882 33.972706-115.983059 110.351058l-76.408471-19.817411c22.648471-113.152 93.364706-166.912 206.546824-164.080941 99.026824 5.662118 149.955765 53.76 161.249882 147.124705 2.861176 56.591059-28.280471 107.52-96.165647 152.786824zM512 59.301647C263.017412 59.331765 59.331765 263.017412 59.331765 512c0 249.012706 203.685647 452.728471 452.668235 452.728471S964.668235 760.982588 964.668235 512 761.012706 59.331765 512 59.331765z m0 961.957647C231.905882 1021.289412 2.710588 792.094118 2.710588 512 2.710588 231.905882 231.905882 2.710588 512 2.710588S1021.289412 231.905882 1021.289412 512 792.094118 1021.289412 512 1021.289412z" fill="#707070" p-id="515"/>
          </svg>
        </el-popover>
      </el-form-item>
    </el-form>

  </div>
</template>
<script>
import bpmnHelper from '../js/helper/BpmnHelper'
import { GetBaseData } from '@/api/common'
import { GetDropDownListHandle } from '@/api/system'

export default {
  components: {},
  props: ['element'],
  inject: ['bpmnModeler'],
  data() {
    return {
      modeling: null,
      id: this.element.id || '',
      name: '',
      defaultflow: false,
      show: true,
      tempCondition: '',
      conditiontype: '', // 跳线方式
      // 时都需要条件
      needConditiona: false,
      baseInfo: {},
      documentation: '', // 备注
      formNew: {
        priority: 0
      },
      JJFlowTemplateRemoteInterface: [],
      rules: {
        // priority: {
        //   required: true,
        //   message: '请输入优先级',
        //   trigger: 'blur'
        // }
      }
    }
  },
  watch: {
    element: {
      deep: true,
      immediate: true,
      handler(element, oldVal) {
        const businessObject = element.businessObject
        this.name = businessObject.name
        this.conditiontype =
          businessObject.$attrs['conditiontype'] ||
          businessObject.conditiontype ||
          '0'
        this.formNew.priority = businessObject.$attrs['priority'] || 0
        // 显示条件配置选项
        this.needConditiona = true
        this.defaultflow = false
        // 获取source节点
        const sourceBo = bpmnHelper.getBo(element.source)
        if (!sourceBo) {
          return
        }
        // 获取source上的默认连线
        const defalutSequence = element.source.businessObject.get('default')
        if (defalutSequence && defalutSequence.id === element.id) {
          this.defaultflow = true
        }
        // 设置初始值
        const bpmnModeler = this.bpmnModeler()
        const modeling = bpmnModeler.get('modeling')
        modeling.updateProperties(this.element, {
          conditiontype: this.conditiontype
        })
        // 设置优先级

        modeling.updateProperties(this.element, {
          priority: this.formNew.priority
        })
        // 跳转条件
        const tempCondition =
          element.businessObject.conditionExpression !== undefined
            ? element.businessObject.conditionExpression.body
            : ''
        this.tempCondition = tempCondition
        var conditionExpression = this.element.businessObject.$model.create(
          'bpmn:FormalExpression',
          { body: tempCondition }
        )
        modeling.updateProperties(this.element, {
          conditionExpression: conditionExpression
        })

        // 备注
        this.documentation =
          (businessObject.documentation &&
            businessObject.documentation[0] &&
            businessObject.documentation[0].get('text')) ||
          ''
      }
    },
    name: {
      handler(newVal, oldVal) {
        this.modeling.updateProperties(this.element, {
          name: newVal
        })
      }
    },
    conditiontype: {
      handler(newVal, oldVal) {
        this.modeling.updateProperties(this.element, {
          conditiontype: newVal
        })
      }
    },
    condition: {
      handler(newVal, oldVal) {
        this.modeling.updateProperties(this.element, {
          condition: newVal
        })
      }
    },
    'formNew.priority': {
      handler(newVal, oldVal) {
        this.modeling.updateProperties(this.element, {
          priority: newVal
        })
      }
    },

    tempCondition: {
      handler(newVal, oldVal) {
        var conditionExpression = this.element.businessObject.$model.create(
          'bpmn:FormalExpression',
          { body: newVal }
        )
        this.modeling.updateProperties(this.element, {
          conditionExpression: conditionExpression
        })
      }
    },
    defaultflow(newVal, oldVal) {
      if (!this.element.source) {
        return
      }

      this.modeling.updateProperties(this.element.source, {
        default: this.element
      })
    }
  },
  created() {
    const bpmnModeler = this.bpmnModeler()
    this.modeling = bpmnModeler.get('modeling')
    this.getInfo()
  },
  mounted() {},

  methods: {
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes:
          'JJFlowSequenceConditionTypeEnum,flow_configuration_tips,flow_configuration_tips_word'
      }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await GetDropDownListHandle().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.JJFlowTemplateRemoteInterface = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 更新备注
     * @param {*} value
     * @return {*}
     */
    updateDocumentation(value) {
      bpmnHelper.updateDocumentation(this.bpmnModeler(), this.element, value)
    },
    /**
     * @description: 切换跳线方式
     * @param {*}
     * @return {*}
     */
    changeConditionType() {
      this.tempCondition = ''
      var conditionExpression = this.element.businessObject.$model.create(
        'bpmn:FormalExpression',
        { body: this.tempCondition }
      )
      this.modeling.updateProperties(this.element, {
        conditionExpression: conditionExpression
      })
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/ .w82.el-textarea {
  width: 82%;
}
.mt10 {
  margin-top: 10px;
}
.mb10 {
  margin-bottom: 10px;
}
</style>
