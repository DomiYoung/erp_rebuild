<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-13 11:39:13
 * @LastEditors: your name
 * @LastEditTime: 2021-08-16 20:04:13
-->
<script>
import { amountFormat, number_format, parseTime, deepClone } from '@/utils/index'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import CommonTableItem from './commonTableItem'

export default {
  name: 'CommonTable',
  components: { HeaderContextmenu, Pagination, CommonTableItem },
  props: {
    list: {
      type: Array
    },
    fieldConf: {
      type: Object,
      default: () => {}
    },
    tableKey: {
      type: [Number, String],
      default: 0
    },
    // 不显示该列数据 field_code
    noShowColumnArr: {
      type: Array,
      default: () => []
    },
    listLoading: {
      type: Boolean
    },
    selection: {
      // 是否显示复选框
      type: Boolean
    },
    isShowIndex: {
      // 是否显示复选框
      type: Boolean,
      default: false
    },
    rowKey: {
      // 回显的筛选字段
      type: String
    },
    cellClassName: {
      type: [Function, String]
    },
    selectInit: {
      type: Function
    },
    summaryMethod: {
      type: Function
    },
    total: {
      type: Number
    },
    height: {
      type: [Number, String]
    },
    offsetY: {
      type: Number,
      default: 40
    },
    offsetX: {
      type: Number,
      default: 20
    },
    tableClassName: {
      type: String,
      default: 'tableStyle2'
    },
    headerCellClassName: {
      type: String,
      default: 'headerstyle2'
    },
    listQuery: {
      type: Object,
      default: () => {
        return {
          page_size: 50,
          page_no: 1
        }
      }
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
    }
  },
  data() {
    return {
      routeName: '',
      multipleSelection: [],
      isShowSummary: false, // 是否显示合计
      visible: true, //
      BASE_CDN_API: process.env.BASE_CDN_API,
      editArray: [], // 修改数据行汇总数组 需要支持切换分页也保留之前页数据
      slotsArr: [] // 父级插槽合集
    }
  },
  watch: {
    list: function(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.$nextTick(() => {
          this.$refs.table.doLayout()
        })
      }
    }
  },
  created() {
  },
  mounted() {
    this.callMethod()
    this.bodyWrapper = this.$refs.table.bodyWrapper
    if (this.summaryMethod && !this.isEmptyFunction(this.summaryMethod)) {
      this.isShowSummary = true
    }
    this.$nextTick(() => {
    })
  },
  methods: {
    deepClone,
    parseTime,
    amountFormat,
    number_format,
    getList() {
      const data = {
        tableListQuery: this.listQuery
      }
      this.$emit('refresh', data)
    },
    typeOf(val) {
      return typeof val
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    /**
     * @description:
     * @param {*} row
     * @param {*} column
     * @param {*} event
     * @return {*}
     */
    openMenu(row, column, event) {
      // if( '_isDisabled' in row ) { // 含有_isDisabled 证明含有禁选选项
      //   row._isDisabled && this.$refs.table.toggleRowSelection(row, true); // 选中当前行 只选中 不能取消 改为false 即可实现 当前禁选的话不执行
      // }else{
      //   this.$refs.table.toggleRowSelection(row, true);
      // }
      this.$emit('rightMenuOperation', { row, column, event })
    },
    /**
     * @description: 多选
     * @param {*} val
     * @return {*}
     */
    handleSelectionChange(val) {
      this.multipleSelection = val
      this.$emit('getSelectionData', this.multipleSelection)
    },
    /**
     * @description: 全选
     * @param {*}
     * @return {*}
     */
    handleSelectionChangeAll(val) {
      this.$emit('handleSelectionChangeAll', val)
    },
    /**
     * @description: 重新布局
     * @param {*}
     * @return {*}
     */
    doLayout() {
      this.$refs.table.doLayout()
    },
    /**
     * @description:  CheckBox 是否可以勾选
     * @param {*}
     * @return {*}
     */
    selectStatusInit(row, index) {
      if (
        this.isFucntion(this.selectInit) &&
        !this.isEmptyFunction(this.selectInit)
      ) {
        const bol = this.selectInit(row, index)
        row['_isDisabled'] = bol
        return bol
      } else {
        return true
      }
    },
    /**
     * @description: 接收父组件的注册事件
     * @param {*}
     * @return {*}
     */
    callMethod() {
      this.$on('tableclearSelection', res => {
        this.multipleSelection = []
        this.tableclearSelection()
      })
    },
    /**
     * @description: 清除列表选中
     * @param {*}
     * @return {*}
     */
    tableclearSelection() {
      this.multipleSelection = []
      this.$refs.table.clearSelection() // 删除后清空之前选择的数据
    },
    /**
     * @description: 是否是函数
     * @param {*}
     * @return {*}
     */
    isFucntion(func) {
      if (Object.prototype.toString.call(func) !== '[object Function]') {
        return false
      }
      return true
    },
    /**
     * @description: 是否是空函数
     * @param {*} func
     * @return {*}
     */
    isEmptyFunction(func) {
      let str = func.toString().replace(/\s+/g, '')
      str = str.match(/{.*}/g)[0]
      return str === '{}'
    },
    /**
     * @description: 鼠标移入事件
     * @param {*} row
     * @param {*} column
     * @param {*} cell
     * @return {*}
     */
    cellMouseEnter(row, column, cell) {
      this.$emit('cellMouseEnter', { row, column, cell })
    },
    /**
     * @description: 鼠标移出事件
     * @param {*} row
     * @param {*} column
     * @param {*} cell
     * @return {*}
     */
    cellMouseLeave(row, column, cell) {
      this.$emit('cellMouseLeave', { row, column, cell })
    },
    /**
     * @description: 当前行点亮
     * @param {*} data
     * @return {*}
     */
    setCurrentRow(data) {
      if (data && Object.prototype.toString.call(data) !== '[object Array]') {
        this.$nextTick(() => {
          this.list && this.list.length > 0 && this.$refs.table.setCurrentRow(data)
        })
      }
    },
    /**
     * @description: 修改表单列表单行对应值
     * @param {*}
     * @return {*}
     */
    handleInput(val, key, item) {
      if (!this.isForm) return false
      Object.assign(item, { [key]: val })
      // 简陋版 不做对比diff 只要修改就进行保存
      this.editArray.push(item)
      this.$emit('getEditList', [...this.editArray])
      // todo 待做 升级版 比对原先数据 对比到字段 值修改后再保存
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
    $_handleChangePage(value) {
      this.$set(this.listQuery, 'page_no', value)
    },
    $_handleChangePageSize(value) {
      this.$set(this.listQuery, 'page_size', value)
    }
  },

  render: function(h) {
    const directives = [{ name: 'loading', value: this.listLoading }]
    return (
      <div class='common_table-container'>
        <el-table
          {
          ...{ directives }
          }
          ref='table'
          key={this.tableKey}
          data={this.list}
          row-key={this.rowKey}
          show-summary={this.isShowSummary}
          summary-method={this.summaryMethod}
          cell-class-name={this.cellClassName}
          height={this.height}
          class={this.tableClassName}
          header-cell-class-name={this.headerCellClassName}
          stripe
          border
          fit
          highlight-current-row
          style='width: 100%;'
          on-cell-mouse-enter={this.cellMouseEnter}
          on-cell-mouse-leave={this.cellMouseLeave}
          on-row-contextmenu={this.openMenu}
          on-row-click={this.openMenu}
          on-header-contextmenu={this.openHeaderMenu}
          on-header-dragend={this.handleDragent}
          on-select-all={this.handleSelectionChangeAll}
          on-selection-change={this.handleSelectionChange}
          on-doLayout={this.doLayout}>
          {this.selection && <el-table-column
            selectable={this.selectStatusInit}
            reserve-selection={!!this.rowKey}
            width={this.isShowSummary ? 40 : 26}
            type='selection'
          />}
          {this.isShowIndex && <el-table-column
            type='index'
            width='40'/>
          }
          {this.fieldConf && this.fieldConf['field_list'] && this.fieldConf['field_list'].map((item, index) => {
            return (
              !this.noShowColumnArr.includes(item.field_code) && item.is_show > 0 && <el-table-column
                fixed={item.freeze_type === '' ? false : item.freeze_type}
                label={item.field_name}
                key={index}
                sortable={item.is_sort > 0}
                show-overflow-tooltip={item.show_tooltip > 0}
                prop={item.field_code}
                align={item.text_align}
                min-width={item.field_width ? item.field_width : ''}
                {...{
                  scopedSlots: {
                    default: props => {
                      return <CommonTableItem item={item} scope-row={props} slotsArr={this.$scopedSlots} />
                    }
                  }
                }}
              >

              </el-table-column>
            )
          })
          }
        </el-table>
        <HeaderContextmenu
          ref='headerMenu'
          method={this.fieldConf.function_method}
          offset-x={this.offsetX}
          offset-y={this.offsetY}
          on-refresh={this.getList}
        />

        <pagination
          v-show={this.total > 0}
          total={this.total}
          page={this.listQuery.page_no}
          limit={this.listQuery.page_size}
          on={{
            'upadate:page': this.$_handleChangePage,
            'upadate:limit': this.$_handleChangePageSize,
            'pagination': this.getList
          }}
        />
      </div>
    )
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
