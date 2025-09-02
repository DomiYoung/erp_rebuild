<!--
 * @Author: etong
 * @Date: 2023-03-21 17:11:33
 * @LastEditTime: 2023-05-29 15:01:23
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\TableComp.vue
 * Think first, Program later
-->
<template>
  <el-row>
    <el-row class="mg_bom_10">
      <el-col :span="14">
        <ButtonComp
          v-for="item in top_op_actions"
          :button-props="item"
          :key="item.key"
          @click.native="(event) => handleClick(event, item)"
        />
      </el-col>
      <el-col :span="10" class="text-right"/>
    </el-row>
    <el-row
      v-show="localList.length > 0"
      class="common_table-container">
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="tableKey"
        :data="localList"
        :height="tableCompConfig['height']"
        class-name="tableStyle2"
        stripe
        border
        fit
        is-show-summary
        highlight-current-row
        header-cell-class-name="headerstyle2"
        style="width: 100%;"
        @row-click="rowClick"
        @row-contextmenu="openMenu"
        @select="handleSelect"
        @select-all="handleSelectionChangeAll"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          :width="isShowSummary ? 50 : 26"
          type="selection"
        />
        <el-table-column
          v-if="isShowIndex"
          type="index"
          width="40"/>
        <el-table-column
          v-for="(item, index) in fieldList"
          :key="item.field_code"
          :fixed="item.freeze_type "
          :label="item.field_name"
          :sortable="item.is_sort> 0"
          :show-overflow-tooltip="item.show_tooltip > 0"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width || ''"
          :render-header="(h,obj)=>renderHeader(h,obj,index)"
        >
          <template slot-scope="scope">
            <template v-if="item.field_input_type==='text'">
              <TextComp
                v-if="!item.field_value_type || textTypeList.includes(item.field_value_type)"
                :scope-row="scope.row"
                :item="item" />
              <!-- 内外部链接 -->
              <Link v-else-if="/erLink/.test(item.field_type)&&scope.row[item.field_code]" />
              <template v-else-if="item.field_type==='pic'&&scope.row[item.field_code]">
                <span v-for="(temp,index) in filterBoolObj(scope.row[item.field_code])" :key="index">
                  <el-image
                    :src="BASE_CDN_API+temp"
                    :alt="scope.row[item.field_code]||''"
                    fit="scale-down"
                  />
                </span>
              </template>
              <!-- 查看多个上传文件 -->
              <template v-else-if="item.field_type==='files'&&scope.row[item.field_code]">
                <a @click="handleOpenDialog(filterBoolObj(scope.row[item.field_code]).join(','))">查看文件</a>
              </template>
              <template v-else-if="item.field_type==='multipletips'&&scope.row[item.field_code]&&(+convertStringToObj(item['memo'])['splitNum']===2)">
                <el-popover :width="filterBoolObj(scope.row[item.field_code]).length>4?'270':'135'" placement="left" trigger="hover">
                  <el-row :gutter="8">
                    <el-col
                      v-for="(temp,index) in filterBoolObj(scope.row[item.field_code])"
                      :key="index"
                      :span="scope.row[item.field_code]&&filterBoolObj(scope.row[item.field_code]).length>4?12:24"
                    >
                      {{ temp }}
                    </el-col>
                  </el-row>
                  <span
                    v-show="filterBoolObj(scope.row[item.field_code])&&filterBoolObj(scope.row[item.field_code]).length>1"
                    slot="reference"
                    :class="['primarycolor', 'cp']">
                    ({{ filterBoolObj(scope.row[item.field_code]).length }}){{ filterBoolObj(scope.row[item.field_code])[0] }}</span>
                </el-popover>
                <span
                  v-show="scope.row[item.field_code]&&filterBoolObj(scope.row[item.field_code]).length==1"
                  class="primarycolor cp">{{ filterBoolObj(scope.row[item.field_code])[0] }}</span>
              </template>
              <template v-else-if="item.field_type==='multipletips'&&scope.row[item.field_code]&&(+convertStringToObj(item['memo'])['splitNum']===4)">
                <MultiPop />
              </template>
              <tag
                v-else-if="item.field_type==='statusTag'&&(scope.row[item.field_code]!==undefined || scope.row[item.field_code]!==null)"
                :scene="scope.row[convertStringToObj(item['memo'])['tagStyle']]"
              >
                {{ scope.row[convertStringToObj(item['memo'])['tagName']] }}
              </tag>
              <span v-else>{{ scope.row[item.field_code] }}</span>
            </template>
            <DynamicParse
              v-else
              :unique-key="item.field_code+'_'+scope.$index"
              :item="processedItem(scope.row, item)"
              v-bind="processedItem(scope.row, item)"
              :component-type="item.field_input_type"
              @input="handleInput($event, item, scope, tableKey)"
            />
          </template>
        </el-table-column>
      </el-table>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item
            v-for="(item, index) in right_op_actions"
            :key="index"
            :size="item.size || 'mini'"
            :icon="item.icon"
            @click.native="handleRightClick($event, item)"
          >
            <Log
              v-if="item.action_type === 'openLog'"
              :id="item['log_config']['log_id']"
              :type="item['log_config']['log_type']"
              :show-type="item['log_config']['show_type']"
              title="操作日志" />
            <span v-else> {{ item.name }}</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <Recombination
        ref="Recombination"
        :is-allow-esc-close="false"
        :width="1400"
        :icon-flag="false"
        :is-show-log="false"
        top="2vh"
        height="650"
        title=""
        @handleBeforeClose="handleBeforeClose">
        <div slot="body">
          <transition
            name="animated"
            enter-active-class="animated fadeInLeft"
            leave-active-class="animated fadeOutRight">
            <RecursiveTemplateParse />
          </transition>
        </div>
      </Recombination>
      <HeaderContextmenu
        ref="headerMenu"
        :offset-x="offsetX"
        :offset-y="offsetY"
        :field-list="fieldList"
        @refresh="getList"
      />
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        @pagination="getList"
      />
      <!-- 查看多个上传文件弹框 -->
      <LookUploadFile ref="LookUploadFile" :upload-files="file_urls" />
    </el-row>
  </el-row>

</template>

<script>
import { filterBoolObj } from './Table/util.js'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import LookUploadFile from '@/components/LookUploadFile'
import TextComp from './Table/Text'
import MultiPop from './Table/MultiPop'
import Contextmenu from '@/components/Contextmenu'
import DynamicParse from './DynamicParse'
import waves from '@/directive/waves' // Waves directive
import Log from '@/components/Log'
import { actions } from '@/components/LowCodeComponents/shared/actions.js'
import Recombination from '@/components/Recombination'
import { cloneDeep } from 'lodash'
import ButtonComp from '@/components/LowCodeComponents/v1.0/ButtonComp'

export default {
  name: 'TableComp',
  components: {
    HeaderContextmenu,
    Pagination,
    LookUploadFile,
    Contextmenu,
    TextComp,
    MultiPop,
    DynamicParse,
    Log,
    Recombination,
    ButtonComp,
    // 这里指定了组件名称为 "RecursiveTemplateParse"
    RecursiveTemplateParse: () => import('@/views/commonPage/template')
  },
  inject: ['vo_info'],
  directives: {
    waves
  },
  props: {
    // 数据源的初始值
    originValue: {
      type: Array,
      default: () => []
    },
    // 是否是可编辑型表格 开启后需要在动态表头进行配置
    // 用以区分编辑新增 查看
    isEditTypeTable: {
      type: Boolean,
      default: false
    },
    // 是否是表格嵌套表单
    isForm: {
      type: Boolean,
      default: false
    },
    total: {
      type: Number,
      default: 0
    },
    listLoading: {
      type: Boolean,
      default: false
    },
    // 全局禁止操作点击
    globalBtnDisable: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      localList: [],
      activeTableRow: {}, // 当前选中的数据行
      multipleSelection: [],
      isShowSummary: false, // 是否显示合计
      visible: true, //
      BASE_CDN_API: process.env.BASE_CDN_API,
      editArray: [], // 修改数据行汇总数组 需要支持切换分页也保留之前页数据
      file_urls: '', // 多个上传文件地址
      textTypeList: ['number', 'string', 'int', 'int4', 'int6', 'int8', 'datetime', 'time', 'percent'],
      offsetY: 40,
      offsetX: 20,
      tableClassName: 'tableStyle2',
      headerCellClassName: 'headerstyle2',
      selection: false,
      isShowIndex: false,
      noShowColumnArr: [],
      changedData: {}, // 存储修改过的数据
      deleteList: [], // 删除的数据
      changeData: [] // 变动数据
    }
  },
  computed: {
    attrs() {
      return this.$attrs
    },
    processedItem() {
      return (row, item) => this.typeToObject(item.field_input_type || 'input', row, item)
    },
    tableCompConfig() {
      return this.attrs ? this.attrs.item : undefined
    },
    // 新增行的初始数据
    initRow() {
      const field_list = (this.attrs && this.attrs.item && this.attrs.item.field_list) ? this.attrs.item.field_list : []
      return field_list.reduce((pre, cur) => {
        pre[cur['field_code']] = cur['value']
        return pre
      }, {})
    },

    fieldList() {
      const field_list = (this.attrs && this.attrs.item && this.attrs.item.field_list) ? this.attrs.item.field_list : []
      return field_list.filter(item => item.is_show)
    },

    tableKey() {
      return this.attrs ? this.attrs.key : undefined
    },

    list() {
      const { type } = this.vo_info
      return type() > 0 ? (this.attrs ? this.attrs.value : undefined) : (this.attrs ? this.attrs.list : undefined)
    },

    right_op_actions() {
      return this.attrs && this.attrs.item ? this.attrs.item.right_op_actions : undefined
    },

    table_actions() {
      return this.attrs && this.attrs.item ? this.attrs.item.table_actions : undefined
    },

    top_op_actions() {
      return this.attrs && this.attrs.item ? this.attrs.item.top_op_actions : undefined
    },

    listQuery() {
      return {
        page_size: this.attrs && this.attrs.item ? this.attrs.item.page_size : undefined,
        page_no: 1
      }
    }
  },
  watch: {
    list: function(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.updateLocalList()
      }
    }
  },
  created() {
  },
  mounted() {
    this.$nextTick(() => {
      this.updateLocalList()
    })
  },
  methods: {
    cloneDeep,
    filterBoolObj,
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    /**
     * @description: 鼠标单击事件处理函数
     * @param {*} row
     * @param {*} column
     * @param {*} event
     * @return {*}
     */
    rowClick(row, column, event) {
      if (this.globalBtnDisable) {
        event.preventDefault()
        event.stopPropagation()
        return
      }
      const { table_actions = [] } = this
      const rowClickConfig = table_actions.find(({ op_type }) => op_type === 'rowClick')
      if (rowClickConfig) {
        const len = rowClickConfig.length
        if (len <= 0) {
          return false
        } else {
          const { action_type, limit_options, vo_list } = rowClickConfig
        }
        this.$emit('rowClick', { row, column, event, rowClickConfig })
        if (window.outerWidth < 500) {
          this.$emit('rightMenuOperation', { row, column, event, rowClickConfig })
        }
      }
    },
    /**
     * @description: 右键打开
     * @param {*} row
     * @param {*} column
     * @param {*} event
     * @return {*}
     */
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    /**
     * @description: 右键点击事件操作
     * @param {*} params
     * @return {*}
     */
    handleRightClick(event, params) {
      if (this.globalBtnDisable) {
        event.preventDefault()
        event.stopPropagation()
        return
      }
      const { action_type, limit_options } = params
      // TODO:需要区分是列表还是表单的删除 需要区分是头部的 还是右键的
      let n_action_type = ''
      const { type } = this.vo_info
      n_action_type = action_type === 'delete' ? type() > 0 ? 'formDel' : 'listDel' : action_type
      this.$nextTick(() => {
        const action = actions[n_action_type].bind(this)
        if (!n_action_type) {
          throw new Error('Invalid type')
        }
        action(params, this.activeTableRow)
      })
    },
    /**
     * @description: 表头自定义info  memo格式：{"isHeaderInfo":true,"HeaderInfo":"xxxxx"}
     * @param {*}
     * @return {*}
     */
    renderHeader(h, { column, $index }, index) {
      const objData = this.fieldList[index]
      const isHeaderInfo = objData['memo'] && this.convertStringToObj(objData['memo'])['isHeaderInfo']
      const label = objData.field_name
      const content = objData['memo'] && this.convertStringToObj(objData['memo'])['HeaderInfo']
      if (objData['is_show']) {
        if (isHeaderInfo) {
          return (
            <el-tooltip
              class='item'
              effect='dark'
              content={content}
              placement='top-start'
            >
              <span>
                <span>{label}</span>
                <i class='el-icon-info' />
              </span>
            </el-tooltip>
          )
        } else {
          return (
            <span>{label}</span>
          )
        }
      }
    },
    getList() {
      this.$emit('refresh')
    },
    /**
     * @description: 活动商品
     * @param {*}
     * @return {*}
     */
    handleBeforeClose() {
      this.objData = {}
      this.recombinationShow = false
    },
    /**
     * @description: 将表单元素转换成form-item需要解析的对象
     * @param {*} type 类型 input 等
     * @param {*} row 当前行数据
     * @param {*} key 当前列配置
     * @return {*}
     */
    typeToObject(type, row, item) {
      if (item) {
        const { field_code, field_data_value } = item
        const temp = {}
        Object.assign(temp, {
          key: field_code,
          type,
          value: row[field_code],
          rules: []
        })

        type === 'text' && (temp['type'] = 'input')
        if (type === 'select') {
          temp['dataSourceCode'] = field_data_value
          temp['class'] = 'filter-item'
        }
        return temp
      }
    },
    /**
     * @description: 修改表单列表单行对应值
     * <!-- @input="handleInput({val: $event, key: item.field_code, origin_row: originValue[scope.$index], row: scope.row, tableKey, mainKey: []})" -->
     * @param {*}
     * @return {*}
     */
    handleInput(
      val, item, scope, tableKey, mainKey
    ) {
      // const origin_row = this.originValue[scope.$index]
      const row = scope.row
      const key = item.field_code
      // const originVal = origin_row[key]
      // const changeItem = this.changeData[scope.$index]
      // if (val !== originVal) {
      //   changeItem[key] = val
      // } else {
      //   delete changeItem[key]
      // }
      Object.assign(row, { [key]: val })
    },
    /**
     * @description: 事件回调
     * @return {*}
     */
    handleClick(event, params) {
      if (this.globalBtnDisable) {
        event.preventDefault()
        event.stopPropagation()
        return
      }
      const { action_type, limit_options } = params
      const action = actions[action_type].bind(this)
      if (!action_type) {
        throw new Error('Invalid type')
      }
      if (action_type === 'addRow') {
        action({
          params,
          key: this.attrs['item'].key,
          list: this.localList,
          row: this.initRow
        })
      } else if (action_type === 'formTopDelete') {
        action({
          params,
          list: this.localList,
          row: this.initRow,
          key: this.attrs['item'].key,
          rows: this.multipleSelection,
          primaryKeyFields: ['id_9'],
          deleteList: this.deleteList
        })
      } else {
        console.log(params, this.queryData)
        action(params, this.queryData)
      }
    },
    handleSelect(selection, row) {
      this.multipleSelection = selection
    },
    /**
     * @description: 多选
     * @param {*} val
     * @return {*}
     */
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    /**
     * @description: 全选
     * @param {*}
     * @return {*}
     */
    handleSelectionChangeAll(val) {
      this.$emit('handleSelectionChangeAll', val)
    },
    updateLocalList() {
      this.localList = [...this.list]
      if (this.$refs.table) {
        this.bodyWrapper = this.$refs.table.bodyWrapper
        this.$refs.table.doLayout()
      }
    }
  }
}

</script>

<style lang="scss" scoped>
  .recombination_body .pagination-container {
    margin-top: 6px;
  }
</style>
<style lang="scss">
  .el-tooltip__popper{ max-width:500px}
</style>
