<template>
  <div>
    <!-- 生产计划 -->
    <div class="app-container">
      <div class="filter-container flex-container">
        <div>
          <el-select
            v-model.trim="providerArr"
            clearable
            filterable
            collapse-tags
            multiple
            placeholder="委外供应商"
            style="width: 200px"
            class="filter-item"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in providerList" :key="item.provider_id" :label="item.provider_name" :value="item.provider_id"/>
          </el-select>
          <el-input
            v-model="listQuery.process_no"
            placeholder="生产单号"
            clearable
            filterable
            class="filter-item"
            style="width: 180px"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-model="listQuery.wdt_spec_no"
            placeholder="产品编号"
            clearable
            filterable
            class="filter-item"
            style="width: 180px"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-model="listQuery.goods_name"
            placeholder="产品名称"
            clearable
            filterable
            class="filter-item"
            style="width: 200px"
            @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-model="dateArr"
            :clearable="false"
            value-format="yyyy-MM-dd"
            style="width: 250px;vertical-align: middle;margin-bottom: 10px;"
            type="daterange"
            range-separator="—"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            @keyup.enter.native="handleFilter"
            @change="changeTime"
          />
          <el-button v-waves :loading="!showTable" class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          <span class="filter-item">
            <el-dropdown>
              <el-button :loading="exportFlag" type="">
                导出<i class="el-icon-arrow-down el-icon--right"></i>
              </el-button>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item @click.native="handleExport">导出计划&达成</el-dropdown-item>
                <el-dropdown-item @click.native="handleExportPlan">导出计划</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </span>
          <el-button v-waves class="filter-item" @click="handleImport">导入计划</el-button>
        </div>
        <div>
        </div>
      </div>
      <div v-loading="!showTable" :style="{height:windowHeight + 'px'}" class="loading-div">
        <el-table
          v-loading="listTableLoading"
          v-if="showTable"
          ref="table"
          :header-cell-class-name="headerColumnClass"
          :cell-class-name="cellColumnClass"
          :height="tableHeight"
          :key="1"
          :data="list"
          border
          fit
          stripe
          highlight-current-row
          style="width:98%;"
          @row-contextmenu="openMenu"
          @row-click="openMenu"
        >
          <el-table-column sortable label="产品编号" align="center" width="100" prop="wdt_spec_no" fixed/>
          <el-table-column label="产品名称" align="left" width="230" prop="goods_name" fixed show-overflow-tooltip/>
          <el-table-column label="委外供应商" sortable align="center" width="110" prop="provider_name" fixed/>
          <el-table-column label="生产单号" sortable align="center" width="110" prop="process_no" fixed />
          <el-table-column :formatter="numberFormatter" label="未交订单" align="right" prop="un_instock_num" width="70" fixed/>
          <el-table-column :formatter="numberFormatter" label="未来已排产" align="right" prop="coming_plan_num" width="90" fixed/>
          <!-- v-if 和 v-for 循环结合使用，源码里v-for 的优先级大于 v-if ；必须分开写，先让 v-if 执行判断，否则非常浪费性能开销 -->
          <template v-for="(item, index) in headerData">
            <el-table-column
              :label="item.title"
              :key="`day_${index}`"
              align="center">
              <el-table-column
                :label="item.date"
                :key="`date_${index}`"
                align="center">
                <template slot-scope="{ row }">
                  <content-template
                    :row="row"
                    :item="item"
                    @input="handleInput"
                  />
                </template>
              </el-table-column>
            </el-table-column>
          </template>
        </el-table>
        <pagination
          v-show="total>0 && showTable"
          :total="total"
          :page.sync="listQuery.page_no"
          :limit.sync="listQuery.page_size"
          @pagination="getList"/>
      </div>

      <Contextmenu v-if="isShowContextmenu" ref="menu">
        <div slot="menuList">
          <el-dropdown-item
            v-if="isShowMaintenancePlanBtn"
            size="mini"
            icon="el-icon-edit"
            @click.native="handleMaintenancePlan(activeTableRow)">
            <span>维护计划</span>
          </el-dropdown-item>
          <el-dropdown-item
            v-if="isShowMaintenanceCapacityBtn"
            size="mini"
            icon="el-icon-edit"
            @click.native="handleMaintainCapacity(activeTableRow)">
            <span>维护产能</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>

      <el-dialog
        :visible.sync="dialogVisible"
        :append-to-body="true"
        :close-on-click-modal="false"
        title="维护计划"
        width="1000px" >
        <el-form ref="formdata" :model="formdata" label-position="right" label-width="100px" >
          <el-row>
            <el-col :span="6">
              <el-form-item label="生产单号:" >
                {{ formdata.process_no }}
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="产品编号:" >
                {{ formdata.wdt_spec_no }}
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="委外供应商:" >
                {{ formdata.provider_name }}
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="品牌:" >
                {{ formdata.brand_name }}
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label="计划开始日期:" >
                {{ parseTime(formdata.start_plan_date,"{y}-{m}-{d}") }}
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="计划完成日期:" >
                {{ parseTime(formdata.end_plan_date,"{y}-{m}-{d}") }}
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="单位:" >
                {{ formdata.unit_name }}
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="单班产能/日:" >
                {{ formdata.controller_num }}
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label="类型:">
                {{ formdata.capacity_type }}
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="料体库存:">
                <el-popover
                  placement="bottom"
                  width="400"
                  trigger="click">
                  <el-table v-loading="stockLoading" :data="stockListData" element-loading-spinner="el-icon-loading" element-loading-text="正在查询库存数据...">
                    <el-table-column property="wdt_spec_no" label="产品编码"/>
                    <el-table-column property="warehouse_name" label="仓库名称"/>
                    <el-table-column property="stock_num" label="库存量"/>
                  </el-table>
                  <div slot="reference"><a style="text-decoration:underline" @click="handleViewStock(formdata)"> {{ formdata.half_goods_stock_num }}</a></div>
                </el-popover>
              </el-form-item>
            </el-col>
          </el-row>
          <el-table
            v-loading="listLoading"
            ref="table2"
            :height="'72vh'"
            :key="2"
            :data="formdata.detail_list"
            class="tableStyle3"
            border
            fit
            stripe
            highlight-current-row
            max-height="430"
            style="width:100%;"
            header-cell-class-name="headerstyle2"
            @row-contextmenu="openMenu"
            @row-click="openMenu"
          >
            <template v-for="(item, index) in headerList" >
              <el-table-column :label="item.lable" :key="`week_${index}`" :prop="item.value" align="left">
                <template v-if="scope.row[`${item.value}`].date" slot-scope="scope">
                  <div> {{ scope.row[`${item.value}`].date_md }}</div>
                  <div>
                    <el-input
                      v-model.number="scope.row[`${item.value}`].num"
                      oninput ="value=value.replace(/[^\d]/g,'')"
                      size="mini"
                      placeholder="请输入"
                      @blur="blur(scope.row)"
                      @focus="focus($event)"
                    />
                  </div>
                </template>
              </el-table-column>
            </template>
          </el-table>
          <el-checkbox v-model="formdata.is_update_plan_date" class="el-check" size="medium" label="同步更新生产订单计划日期"/>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button :loading="loading" type="primary" @click="handleSubmit()">保存</el-button>
        </div>
      </el-dialog>

      <el-dialog :visible.sync="dialogCapacityVisible" :append-to-body="true" :close-on-click-modal="false" title="维护产能" width="400px" >
        <el-form ref="capacityFormdata" :model="capacityFormdata" :rules="rules" label-position="right" >
          <el-form-item prop="controller_num">
            <el-input v-model.number="capacityFormdata.controller_num" oninput ="value=value.replace(/[^\d]/g,'')" placeholder="请输入产能" clearable filterable style="width: 100%;" />
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogCapacityVisible = false">取消</el-button>
          <el-button :loading="capacityLoading" type="primary" @click="handleCapacitySubmit()">保存</el-button>
        </div>
      </el-dialog>

      <!-- 导入模态框 -->
      <UploadTemplate ref="uploadTemplate" template-code="ProductionPlanImport" @submitFile="submitFile" />
    </div>
  </div>

</template>

<script>
import CommonTable from '@/components/CommonTable'
import {
  GetOutProvider
} from '@/api/baseInfo'
import { exportBlob } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { deepClone, parseTime, number_format } from '@/utils/index'
import {
  GetProcessPlanList,
  GetProcessPlanTrendsTitleByDateList,
  GetProcessPlanCapcityList,
  SavePlanNum,
  SaveMapleProcessPlan,
  UpdateMapleProcessControllerCapacity,
  GetProcessStockList,
  ExportProcessPlanList,
  ExportProcessPlan,
  ImportProcessPlanCapacity
} from '@/api/stockControl/productionPlanList'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Contextmenu from '@/components/Contextmenu'
import waves from '@/directive/waves' // Waves directive
import UploadTemplate from '@/components/UploadTemplate'
import ContentTemplate from '@/views/stockcontrol/components/ContentTemplate.vue'

export default {
  name: 'ProductionPlanList',
  components: {
    // 组件的引用
    CommonTable,
    Contextmenu,
    Pagination,
    UploadTemplate,
    ContentTemplate
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },

  data() {
    const oneWeekInMillis = 7 * 24 * 60 * 60 * 1000 // 一周的毫秒数
    const nowInMillis = new Date().getTime()
    return {
      windowHeight: document.documentElement.clientHeight, // 实时屏幕高度
      listQuery: {
        page_size: 50,
        process_no: '',
        page_no: 1,
        process_plan_type: 0
      },
      providerArr: [],
      activeTableRow: {},
      list: [],
      total: 0,
      listTableLoading: false,
      listLoading: false,
      exportFlag: false,
      dialogVisible: false,
      formdata: {
        is_update_plan_date: false,
        detail_list: []
      },
      loading: false,
      showTable: false,
      headerData: [],
      headerList: [
        { value: 'monday', lable: '周一' },
        { value: 'tuesday', lable: '周二' },
        { value: 'wednesday', lable: '周三' },
        { value: 'thursday', lable: '周四' },
        { value: 'friday', lable: '周五' },
        { value: 'saturday', lable: '周六' },
        { value: 'sunday', lable: '周日' }
      ],
      dialogCapacityVisible: false,
      capacityFormdata: {},
      capacityLoading: false,
      stockListData: [],
      stockLoading: false,
      providerList: [],
      dateArr: [parseTime(new Date(nowInMillis - oneWeekInMillis), '{y}-{m}-{d}'), // 当前时间减去一周
        parseTime(new Date(nowInMillis + oneWeekInMillis), '{y}-{m}-{d}')], // 当前时间加上一周],
      rules: {
        controller_num: [{
          required: true,
          message: '产能不能为空',
          trigger: 'blur'
        }]
      },
      tableHeight: 0 // 初始高度

    }
  },

  computed: {
    isShowMaintenancePlanBtn() {
      return checkPermissionByMeta('handleMaintenancePlan', this.$route.meta.page_functions) == '9'
    },
    isShowMaintenanceCapacityBtn() {
      return checkPermissionByMeta('handleMaintainCapacity', this.$route.meta.page_functions) == '9'
    },
    isShowContextmenu() {
      return this.isShowMaintenancePlanBtn || this.isShowMaintenanceCapacityBtn
    }
  },
  created() {},

  async mounted() {
    // 页面进入时加载内容时干些事情
    const { process_no, wdt_spec_no } = this.$route.query
    if (wdt_spec_no) {
      this.listQuery.wdt_spec_no = wdt_spec_no
      this.listQuery.process_no = process_no
    }
    await this.getheaderData(this.listQuery.process_plan_type)
    await this.handleFilter()
    this.getInfo()

    this.$nextTick(() => {
      this.showTable && this.resizeTable()
    })
    // 监听窗口调整大小事件
    this.showTable && window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },
  activated() {
    // 解决 切换菜单栏fixed表头渲染不同步问题
    this.$refs.table && this.$refs.table.doLayout()
  },
  methods: {
    // 方法
    exportBlob,
    parseTime,
    checkPermissionByMeta,
    number_format,

    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.table.$el
      const offsetTop = table.getBoundingClientRect().top
      this.tableHeight = window.innerHeight - offsetTop - 65
    },

    /**
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */
    async handleFilter() {
      this.showTable = false
      this.listQuery.page_no = 1
      await this.getList()
    },

    /**
     * @description:
     * @return {*}
     */
    async changeTime() {
      this.showTable = false
      await this.getheaderData(this.listQuery.process_plan_type)
      await this.handleFilter()
    },

    /**
     * @description: 把所有数据为 "" 的数据转为 null
     * @param {*} data
     * @return {*}
     */
    transformNumToNull(data) {
      return data.map(item => {
        const newItem = {}
        Object.keys(item).forEach(key => {
          if (item[key].num === '') {
            newItem[key] = { ...item[key], num: null }
          } else {
            newItem[key] = item[key]
          }
        })
        return newItem
      })
    },

    /**
       * @description: 点击确定
       * @return {*}
       */
    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          this.loading = true
          const detail_list = deepClone(this.formdata.detail_list)
          const formData = {
            is_update_plan_date: !!this.formdata.is_update_plan_date,
            process_order_id: this.formdata.process_order_id,
            date: this.transformNumToNull(detail_list)
          }
          SaveMapleProcessPlan(formData).then(res => {
            this.loading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.dialogVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).catch(err => {
            console.log(err)
          })
        }
      })
    },

    /**
     * @description: 查看库存
     * @param {*} formdata
     * @return {*}
     */
    handleViewStock(formdata) {
      this.getStockList(formdata)
    },

    /**
     * @description: 查询库存接口
     * @return {*}
     */
    getStockList(formdata) {
      this.stockLoading = true
      GetProcessStockList({ process_order_id: formdata.process_order_id }).then(res => {
        this.stockLoading = false
        if (res.data.res_status_code === '0') {
          this.stockListData = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
       * @description: 维护产能点击确定
       * @return {*}
       */
    handleCapacitySubmit() {
      this.$refs['capacityFormdata'].validate((valid) => {
        if (valid) {
          this.capacityLoading = true
          const formData = {
            provider_id: this.capacityFormdata.provider_id,
            oak_spec_no: this.capacityFormdata.oak_spec_no,
            controller_num: this.capacityFormdata.controller_num
          }
          UpdateMapleProcessControllerCapacity(formData).then(res => {
            this.capacityLoading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.dialogCapacityVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).catch(err => {
            console.log(err)
          })
        }
      })
    },

    async getList() {
      if (this.providerArr.length > 0) {
        this.listQuery.provider_id = this.providerArr.join(',')
      } else {
        this.listQuery.provider_id = ''
      }
      const [startDate, endDate] = this.dateArr
      this.listQuery.start_date = startDate
      this.listQuery.end_date = endDate
      await GetProcessPlanList(this.listQuery).then(res => {
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = this.handleTransformList(list) // 格式化数据格式
          this.total = res.data.res_content.total_count
          this.$nextTick(() => {
            this.$refs.table && this.$refs.table.doLayout()
          })
        } else {
          this.$message.error(res.data.res_message)
        }
      }).finally(() => {
        this.showTable = true
      })
    },

    getInfo() {
      /**
       * @description: 查询客商
       * @return {*}
       */
      GetOutProvider({
        is_outsource: 1 // 委外
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.providerList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    /**
     * @description: 查询动态表头
     * @return {*}
     */
    async getheaderData(val) {
      const [startDate, endDate] = this.dateArr
      const params = {
        start_date: startDate,
        end_date: endDate,
        process_plan_type: val
      }
      await GetProcessPlanTrendsTitleByDateList(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.headerData = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 转换list
     * @return {*}
     */
    handleTransformList(list) {
      const result = list.map((item) => {
        const newObj = item.obj_list.reduce((acc, obj) => {
          acc[obj.key] = { num: obj.num }
          return acc
        }, {})
        return { ...item, ...newObj }
      })
      return result
    },

    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 维护产能
     * @param {*} row
     * @return {*}
     */
    handleMaintainCapacity(row) {
      this.dialogCapacityVisible = true
      this.capacityFormdata = deepClone(row)
    },

    /**
     * @description: 维护计划
     * @param {*} row
     * @return {*}
     */
    handleMaintenancePlan(row) {
      this.dialogVisible = true
      this.formdata = deepClone(row)
      this.$set(this.formdata, 'is_update_plan_date', false)
      this.getPlanCapcityList(row)
    },

    /**
     * @description: 查询计划产能
     * @return {*}
     */
    getPlanCapcityList(row) {
      this.listLoading = true
      const [startDate, endDate] = this.dateArr
      const params = {
        start_date: startDate,
        end_date: endDate,
        process_order_id: row.process_order_id
      }
      GetProcessPlanCapcityList(params).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.formdata.detail_list = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
       * @description:表格内容填写
       * @param {type}
       * @return {type}
       */

    focus(event) {
      event.currentTarget.select()
    },

    /**
     * @description: 鼠标失焦事件
     * @param {*} row
     * @return {*}
     */
    blur(row) {
      console.log('row', row)
    },

    columnKey(index) {
      return this.listQuery.process_plan_type === 0 ? `day_${index}` : `month_${index}`
    },

    handleInput(data) {
      const { row, plan_num, plan_date, key } = data
      const { process_order_id } = row
      this.listTableLoading = true
      SavePlanNum({ process_order_id, plan_date, plan_num }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$set(row[key], 'num', plan_num)
          this.$set(row, 'coming_plan_num', res.data.res_content.coming_plan_num || 0)
          this.$message({
            type: 'success',
            message: '操作成功'
          })
        } else {
          this.$set(row[key], 'num', null)
          this.$message.error(res.data.res_message)
        }
      }).finally(_ => {
        this.listTableLoading = false
      })
    },

    headerColumnClass({ columnIndex, row, rowIndex, column }) {
      let classes = 'headerstyle2' // 默认类
      if (rowIndex === 0 && columnIndex < 6) {
        return classes // 对于前6列，直接返回空样式
      }
      // 假设你的 headerData 是可访问的
      const adjustedIndex = rowIndex === 0 ? columnIndex - 6 : columnIndex
      const item = this.headerData[adjustedIndex]
      if (item && (item.title === '六' || item.title === '日')) {
        classes += ' red-background'
      }
      return classes
    },
    cellColumnClass({ rowIndex, columnIndex, row, column }) {
      if (columnIndex < 6) {
        return '' // 对于前6列，直接返回空样式
      }
      // 假设你的 headerData 是可访问的
      const adjustedIndex = columnIndex - 6
      const item = this.headerData[adjustedIndex]
      if (item && (item.title === '六' || item.title === '日')) {
        return 'red-background'
      }
      return ''
    },
    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    async handleExport() {
      this.exportFlag = true
      try {
        if (this.providerArr.length > 0) {
          this.listQuery.provider_id = this.providerArr.join(',')
        } else {
          this.listQuery.provider_id = ''
        }
        const res = await ExportProcessPlanList(this.listQuery)
        this.exportFlag = false
        if (res.data.res_status_code && res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        }
      } catch (err) {
        console.log(err)
      }
    },

    /**
     * @description: 导出计划
     * @return {*}
     */
    async handleExportPlan() {
      this.exportFlag = true
      try {
        if (this.providerArr.length > 0) {
          this.listQuery.provider_id = this.providerArr.join(',')
        } else {
          this.listQuery.provider_id = ''
        }
        const res = await ExportProcessPlan(this.listQuery)
        this.exportFlag = false
        if (res.data.res_status_code && res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        }
      } catch (err) {
        console.log(err)
      }
    },

    // 导入
    handleImport() {
      this.$refs.uploadTemplate.handleOpen()
    },

    /**
     * @description: 导入确定按钮
     * @param {*} file_path
     * @return {*}
     */
    submitFile(file_path) {
      ImportProcessPlanCapacity({
        file_path
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.getList()
          this.$refs.uploadTemplate.handleClose()
        } else {
          if (res.data.res_message) {
            const formattedMessage = res.data.res_message.replace(/\r\n/g, '<br>')
            this.$message({
              type: 'error',
              dangerouslyUseHTMLString: true,
              message: formattedMessage,
              duration: '5000'
            })
          }
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        }
      })
    },

    /**
     * @description: 格式化千分符
     * @param {*} row
     * @param {*} column
     * @param {*} cellValue
     * @param {*} index
     * @return {*}
     */
    numberFormatter(row, column, cellValue, index) {
    //  格式化千分符
      return number_format(cellValue, 0)
    }

  }
}
</script>
<style scoped lang="scss">
.flex-container{
  display: flex;
  justify-content:space-between
}
.loading-div {
  width: 100%;
  position: absolute;
}
.el-check{
  margin-top:10px;
}

/deep/ .red-background {
    background-color: #FDF6EC !important;
}

/deep/ .red-background .cell {
  background-color: #FDF6EC !important;
}

/deep/ .red-background .el-table__header .cell {
  background-color: #FDF6EC !important;
}

/deep/ .el-table__body tr.current-row > td.red-background.el-table__cell {
   background: #FDF6EC !important
}

::v-deep .el-table--striped .el-table__body tr:nth-child(odd) td.red-background {
   background: #FDF6EC !important;
}
::v-deep .el-table--striped .el-table__body tr:nth-child(even) td.red-background {
   background: #FDF6EC !important;
}

::v-deep .el-table .el-table__body tr:hover>td.red-background {
  background:  #FDF6EC !important;

}
</style>
