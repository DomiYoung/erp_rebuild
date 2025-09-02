<!--
 * @Descripttion: 红人广告验收
 * @Author: etong
 * @Date: 2022-04-27 15:38:25
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-10-27 15:31:57
-->
<template>
  <div >
    <CommonList
      ref="commonList"
      :module-prop="modules"
      :cell-class-name="cellClassName"
      :table-class-name="'tableStyle3 safety_stock_table'"
      :header-cell-class-name="headerCellClassName"
      doc-model-prop="QuartileSafetyStock"
      @handleGetListCb="handleGetListCb">

      <template slot="listTopRightOprSlots">
        <el-button
          v-waves
          :loading="refreshLoading"
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          icon="el-icon-refresh"
          @click="handleRefresh">
          重置
        </el-button>
      </template>
      <template
        v-for="element in slotColumnList"
        slot-scope="slotProps"
        :slot="element.field_code"
      >
        <div :key="element.field_code">
          <el-select
            v-if="element.field_code.indexOf('sla')>-1 || element.field_code.indexOf('z_score')>-1"
            v-model="slotProps.row[element.field_code]"
            filterable
            clearable
            class="w100"
            @change="changeScoreOrSla($event,slotProps.row,element.field_code)">
            <el-option
              v-for="item in stockplanSafetyFactorList"
              :key="getItemKey(element,item)"
              :label="getItemKey(element,item)"
              :value="getItemKey(element,item)"/>
          </el-select>
          <el-input-number v-else v-model="slotProps.row[element.field_code]" :precision="element.field_type==='int'?0:2" :min="0" :controls="false" clearable class="w100 inputNum " @change="changeAmount(slotProps.row,element.field_code)" />
        </div>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Api from '@/api/stockControl/quartileSafetyStock'
import waves from '@/directive/waves'

export default {
  name: 'QuartileSafetyStock',
  directives: { waves },
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      modules: 'erp',
      slotColumnList: [],
      slotFieldCodeList: [],
      stockplanSafetyFactorList: [],
      refreshLoading: false
    }
  },

  created() {
    this.getInfo()
  },

  methods: {
    getInfo() {
      Api.GetStockPlanSafetyFactorNoPercentList().then(res => {
        if (res.data.res_status_code === '0') {
          this.stockplanSafetyFactorList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    handleGetListCb(data) {
      const slotColumnList = data.fieldConf.field_list.filter(item => item.is_slot === 1)
      const slotFieldCodeList = slotColumnList.map(el => el.field_code)
      this.$set(this, 'slotColumnList', slotColumnList)
      this.$set(this, 'slotFieldCodeList', slotFieldCodeList)
    },

    getItemKey(element, item) {
      return element.field_code.indexOf('sla') > -1 ? item.name : item.value
    },

    changeScoreOrSla(val, row, field_code) {
      let result = ''
      // 遍历当前字段变更的联动字段，一组内的z_score和sla互相影响
      const fieldToProperty = {
        'sla': 'z_score',
        'quartiles_sla': 'quartiles_z_score',
        'custom_sla': 'custom_z_score',
        'z_score': 'sla',
        'quartiles_z_score': 'quartiles_sla',
        'custom_z_score': 'custom_sla'
      }
      const keyMap = {
        'sla': 'name',
        'z_score': 'value'
      }
      const key = keyMap[field_code.includes('sla') ? 'sla' : 'z_score']
      const filteredItem = this.stockplanSafetyFactorList.filter(el => el[key] === val)[0]
      if (filteredItem) {
        result = filteredItem[key === 'name' ? 'value' : 'name']
        row[fieldToProperty[field_code]] = result
        this.updateQuartileSafetyStock(row, field_code)
      }
    },

    changeAmount(row, field_code) {
      this.updateQuartileSafetyStock(row, field_code)
    },

    handleRefresh() {
      this.refreshLoading = true
      Api.QuartileSafetyStock([]).then(res => {
        if (res.data.res_status_code === '0') {
          this.$refs.commonList && this.$refs.commonList.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.refreshLoading = false
      })
    },

    updateQuartileSafetyStock(row, field_code) {
      // 遍历传参映射字段并进行分组
      const fieldMapping = {
        goodsNo: 'goods_no',
        config: {
          safetyDay: 'safety_day',
          Normal: {
            StockCycle: 'stock_cycle',
            ZScore: 'z_score',
            Sla: 'sla'
          },
          Quartile: {
            StockCycle: 'quartiles_stock_cycle',
            ZScore: 'quartiles_z_score',
            Sla: 'quartiles_sla',
            IqrCoefficient: 'quartiles_iqr_coefficient'
          },
          Custom: {
            StockCycle: 'custom_stock_cycle',
            ZScore: 'custom_z_score',
            Sla: 'custom_sla',
            IqrCoefficient: 'custom_iqr_coefficient'
          }
        }
      }
      // 判断字段是否在组内
      function isFieldInGroup(field, groupMapping) {
        for (const group in groupMapping) {
          if (typeof groupMapping[group] === 'object') {
            for (const key in groupMapping[group]) {
              if (field === groupMapping[group][key]) {
                return group
              }
            }
          }
        }
        return null
      }
      // 检查Normal、Quartile、Custom组内字段是否都有值
      function allFieldsExist(row, groupMapping) {
        for (const key in groupMapping) {
          if (typeof groupMapping[key] === 'string') {
            if (!row[key]) {
              return false
            }
          } else {
            // 判断组内是否存在字段缺失
            if (!allFieldsExist(row, groupMapping[key])) {
              return false
            }
          }
        }
        return true
      }
      // 转换字段映射
      function transformRow(row, mapping) {
        const result = {}
        for (const key in mapping) {
          if (typeof mapping[key] === 'string') {
            result[key] = row[mapping[key]]
          } else {
            result[key] = transformRow(row, mapping[key])
          }
        }
        return result
      }

      const params = transformRow(row, fieldMapping)
      const currentGroup = isFieldInGroup(field_code, fieldMapping.config)
      let flag = false
      if (field_code === 'safety_day') {
        flag = true
      } else if (currentGroup) {
        const groupMapping = fieldMapping.config[currentGroup]
        if (allFieldsExist(params.config[currentGroup], groupMapping)) {
          flag = true
        }
      }
      if (flag) {
        Api.UpdateQuartileSafetyStock({
          ...params
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$refs.commonList && this.$refs.commonList.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },

    cellClassName({ column }) {
      if (this.slotFieldCodeList.includes(column.property)) {
        return 'inputCell'
      }
    },

    /**
     * @description: 表头颜色处理
     * @param {*}data
     * @return {*}
     */
    headerCellClassName({ column }) {
      // 通过列表每列名称分组
      const labelColorMap = {
        '[1]': 'red',
        '[2]': 'blue',
        '[3]': 'yellow'
      }
      for (const key in labelColorMap) {
        if (column.label.includes(key)) {
          return labelColorMap[key]
        }
      }
      return '' // 返回默认颜色或错误情况处理
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.safety_stock_table.el-table th.red {
  background-color: #FBBFBC !important;
  color: #fff !important
}

/deep/.safety_stock_table.el-table th.yellow {
  background-color: #FEDDB6 !important;
  color: #fff !important;
}

/deep/.safety_stock_table.el-table th.blue {
  background-color: #CFDDFE !important;
  color: #fff !important;
}
</style>

