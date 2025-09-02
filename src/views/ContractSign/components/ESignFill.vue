<template>
  <div>
    <el-form ref="formataFill" :model="config" class="ruleFormFill" label-position="top" label-width="130px">
      <div style="max-height:750px;overflow-y:auto">
        <div v-for="(item,index) in config.dynamicList" :key="index">
          <el-col v-if="item.type!=='bankList'" :span="8">
            <el-form-item :label="item.name" :key="item.type">
              <!-- 输入框|关联合同号 -->
              <el-input
                v-if="item.type=='text'||item.type=='esignNo'"
                :placeholder="'请输入'+item.name"
                v-trim v-model="item.value"
                class="w100"
                @change="handleUpdateTemplate" />
              <!-- 时间 -->
              <el-date-picker
                v-if="item.type=='datetime'"
                v-model="item.value"
                class="w100"
                type="date"
                placeholder="选择日期"
                value-format="yyyy-MM-dd"
                @change="handleUpdateTemplate" />
              <!-- 数字 -->
              <el-input-number
                v-if="item.type=='number'"
                v-model="item.value"
                :controls="false"
                controls-position="left"
                class="text-left w100"
                @change="handleUpdateTemplate" />
              <!-- 下拉框 |关联合同类型-->
              <el-select
                v-if="item.type=='select'||item.type=='esignRelation'"
                :disabled="item.type=='esignRelation'?true:false"
                v-model="item.value"
                placeholder="请选择"
                class="w100"
                @change="handleUpdateTemplate">
                <el-option v-for="a in item.dataList" :key="a.strValue" :label="a.strKey" :value="item.type=='esignRelation'?a.strValue:a.strKey" />
              </el-select>
              <!-- 合同固有字段 -->
              <el-input
                v-if="item.type=='esignField'"
                :placeholder="'请输入'+item.name"
                v-trim v-model="item.value"
                disabled
                class="w100"
                @change="handleUpdateTemplate" />
            </el-form-item>
          </el-col>
          <el-col v-if="item.type=='bankList'" :span="24">
            <el-button type="primary" icon="el-icon-plus" @click="add(index)">新增</el-button>
            <el-form-item :label="item.name" :key="item.type">
              <el-table
                v-if="item.type=='bankList'"
                ref="multipleTable"
                :key="0"
                :data="item.bankAcctlist"
                :height="300"
                border
                fit
                stripe
                highlight-current-row
                style="width: 100%;"
                header-cell-class-name="headerstyle2">
                <el-table-column label="操作" width="40">
                  <template slot-scope="scope">
                    <el-button
                      :disabled="item.bankAcctlist.length==1?true:false"
                      type="danger"
                      icon="el-icon-delete"
                      circle
                      @click="handleDelete(index,scope.$index)" />
                  </template>
                </el-table-column>
                <el-table-column
                  v-for="(item,index) in item.bankAcctTabName"
                  :key="index"
                  :prop="item.head_field"
                  :label="item.head_name"
                  align="left">
                  <template slot-scope="scope">
                    <el-input v-if="item.head_field!=='is_relation'" v-trim v-model="scope.row[item.head_field]" type="text" @change="handleUpdateTemplate" />
                    <el-select
                      v-if="item.head_field=='is_relation'"
                      v-model="scope.row[item.head_field]"
                      placeholder="请选择"
                      class="w100"
                      @change="handleUpdateTemplate">
                      <el-option v-for="a in baseList['company_relation']" :key="a.name" :label="a.name" :value="a.value" />
                    </el-select>
                  </template>
                </el-table-column>
              </el-table>
            </el-form-item>
          </el-col>

        </div>

      </div>
    </el-form>

  </div>
</template>

<script>
import {
  handleSetValue
} from '@/utils/contract'
import {
  GetBaseDataByEsignCodetype
} from '@/api/common'
import {
  EexcuteDataSource
} from '@/api/system'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'EsignFill',
  components: {

  },
  directives: {
    waves
  },
  props: {
    templateConf: {
      type: Object,
      required: true
    }, // 编辑回传数据
    contractInfo: {
      type: Object,
      required: true
    },
    signatoryList: {
      type: Array,
      required: true
    }

  },
  data() {
    return {
      config: {},
      bankItem: {},
      baseList: {}
    }
  },

  created() {

  },
  methods: {
    async getBaseList(data_source, index) {
      return await EexcuteDataSource({
        data_source_code: data_source
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.$set(this.config.dynamicList[index], 'dataList', response.data.res_content)
        } else {
          return this.$message.error(response.data.res_message)
        }
      })
    },
    // 获取关联关系下拉
    getRelation(codeType) {
      if (!this.baseList[codeType]) {
        GetBaseDataByEsignCodetype({
          codetype: codeType
        }).then(response => {
          if (response.data.res_status_code === '0') {
            this.$set(this.baseList, codeType, response.data.res_content)
          } else {
            return this.$message.error(response.data.res_message)
          }
        })
      }
    },
    // 解析数据
    getParseData() {
      this.config = JSON.parse(JSON.stringify(this.templateConf))
      this.config.dynamicList.forEach(async(element, index) => {
        if (element.type === 'select') {
          await this.getBaseList(element.datasource, index)
        }
        if (element.type === 'esignRelation') {
          if (!element.dataList) { await this.getBaseList('esignRelation', index) }
        }
        if (element.type === 'bankList') {
          this.getRelation('company_relation')
          const obj = {}
          element.bankAcctTabName.forEach(a => {
            obj[a.head_field] = ''
          })
          this.bankItem = obj
          if (!element.bankAcctlist) {
            element.bankAcctlist = []
            this.add(index)
          }
        }
        if (element.type === 'esignField') {
          element = this.handleSetValue(element, this.contractInfo, this.signatoryList)
        }
      })
    },
    // 添加
    add(index) {
      const bankItem = Object.assign({}, this.bankItem)
      this.config.dynamicList[index].bankAcctlist.push(bankItem)
    },
    // 删除
    handleDelete(index, listindex) {
      const config = Object.assign({}, this.config)
      const newlist = []
      config.dynamicList[index].bankAcctlist.forEach((a, b) => {
        if (b !== listindex) {
          newlist.push(a)
        }
      })
      config.dynamicList[index].bankAcctlist = newlist
      this.handleUpdateTemplate()
    },
    // 更新
    handleUpdateTemplate() {
      this.$emit('handleChangeTemplate', this.config)
    },
    handleSetValue
  }
}

</script>
