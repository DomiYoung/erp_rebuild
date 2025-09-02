<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item search" @clearQuery="clearQuery">
        <div slot="searchHeader" class="promotion-date">
          <el-input
            v-trim
            v-model="listQuery.goodsNo"
            placeholder="货品编码"
            clearable
            class="wth_150 filter-item"
            @keyup.enter.native="searcHandle" />
          <el-input
            v-trim
            v-model="listQuery.goodsName"
            placeholder="货品名称"
            clearable
            class=" wth_150 filter-item"
            @keyup.enter.native="searcHandle" />

          <el-select
            v-trim
            v-model="listQuery.brandIds"
            multiple
            clearable
            filterable
            placeholder="货品品牌"
            class="wth_180 filter-item">
            <el-option v-for="item in demandBrandList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.goodsLevel"
            multiple
            clearable
            filterable
            placeholder="货品层级"
            class="wth_180 filter-item ">
            <el-option v-for="item in demandLevelList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-checkbox v-model="listQuery.isDisabled" class="wth_180 filter-item ">显示停做商品</el-checkbox>
        </div>
        <div slot="searchButton" style="margin-left: 10px" class="searchButton">

          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="searcHandle">搜索</el-button>

          <div>
            <el-button
              v-waves
              icon="el-icon-setting"
              class="filter-item"
              @click="dialogColorRemarkVisible = true">颜色备注</el-button>
            <el-button
              v-waves
              :loading="refreshLoading"
              icon="el-icon-refresh"
              class="filter-item"
              @click="dataRefresh"
            >数据同步</el-button>
          </div>

        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="120px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="历史周销时间起" class="approval-time">
                  <el-date-picker
                    v-model="startWeek"
                    :clearable="false"
                    :picker-options="{ 'firstDayOfWeek': 1 }"
                    type="week"
                    class="filter-item width"
                    format="yyyy 第 WW 周"
                    placeholder="选择周"
                    @change="startWeekHandle" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="历史周销时间止" class="approval-time">
                  <el-date-picker
                    v-model="endWeek"
                    :clearable="false"
                    :picker-options="{ 'firstDayOfWeek': 1 }"
                    type="week"
                    format="yyyy 第 WW 周"
                    class="filter-item width"
                    placeholder="选择周"
                    @change="endWeekHandle" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="fcst时间起" class="approval-time">
                  <el-date-picker
                    v-model="startMouth"
                    :clearable="false"
                    :editable="false"
                    type="month"
                    class="filter-item width"
                    placeholder="选择月" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="fcst时间止" class="approval-time">
                  <el-date-picker
                    v-model="endMouth"
                    :clearable="false"
                    :editable="false"
                    type="month"
                    class="filter-item width"
                    placeholder="选择月" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="动态库存">
                  <el-input
                    v-trim
                    v-model="listQuery.StockMin"
                    type="number"
                    clearable
                    filterable
                    placeholder="动态库存"
                    style="width: 35%;"
                    class="filter-item" />
                  <span class="separator">-</span>
                  <el-input
                    v-trim
                    v-model="listQuery.StockMax"
                    type="number"
                    clearable
                    filterable
                    placeholder="动态库存"
                    style="width: 35%;"
                    class="filter-item" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="库存天数">
                  <el-input
                    v-trim
                    v-model="listQuery.StockDaysMin"
                    type="number"
                    clearable
                    filterable
                    placeholder="库存天数"
                    style="width: 35%;"
                    class="filter-item" />
                  <span class="separator">-</span>
                  <el-input
                    v-trim
                    v-model="listQuery.StockDaysMax"
                    type="number"
                    clearable
                    filterable
                    placeholder="库存天数"
                    style="width: 35%;"
                    class="filter-item" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="MTD">
                  <el-input
                    v-trim
                    v-model="listQuery.MtdMin"
                    type="number"
                    clearable
                    filterable
                    placeholder="MTD"
                    style="width: 35%;"
                    class="filter-item" />
                  <span class="separator">-</span>
                  <el-input
                    v-trim
                    v-model="listQuery.MtdMax"
                    type="number"
                    clearable
                    filterable
                    placeholder="MTD"
                    style="width: 35%;"
                    class="filter-item" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>

      </AdvancedSearch>
      <div v-loading="!showTable" :style="{height:windowHeight + 'px'}" class="loading-div">
        <ux-grid
          v-loading="listLoading"
          v-if="showTable"
          ref="table"
          :data="tableData"
          :height="tableHeight"
          :scroll-y="{ mode: 'wheel' }"
          :virtual-scroll="false"
          :cell-style="styleName"
          :header-cell-class-name="headerClass"
          :highlight-current-row="true"
          class="tableStyle2"
          style="width: 100%"
          stripe
          use-virtual
          width-resizes
          show-overflow
          show-summary
          border
          column-key
          @row-contextmenu="rightMenuOperation">
          <template v-for="(item, index) in headerData">
            <ux-table-column
              v-if="item.subColumns && !item.isHide"
              :title="item.name"
              :key="`day_${index}`"
              :fixed="item.key === 'sx' ? 'left' : ''"
              :width="item.key === 'sx' ? '400px' : ''"
              align="center">
              <!-- 有子级 -->
              <ux-table-column
                v-for="(val) in item.subColumns"
                :title="val.name"
                :width="val.width"
                :key="val.key"
                :field="val.key"
                class="sort_header"
                align="right"
                min-width="100">
                <template slot-scope="{column}" slot="header">
                  <th>
                    <span>{{ column.title }}</span>
                    <span v-if="val.sortable" :class="sortClass(val.key)" class="caret-wrapper">
                      <i class="sort-caret ascending" @click="sortHandle('asce',val)"></i>
                      <i class="sort-caret descending" @click="sortHandle('desc',val)"></i>
                    </span>
                  </th>
                </template>

                <template slot-scope="scope">
                  <!-- 数据之前有过备注信息 -->
                  <el-tooltip :content="scope.row[`${val.key}_color`]&& toolipHandle(scope.row[`${val.key}_color`])" :disabled="!(scope.row[`${val.key}_color`] && toolipHandle(scope.row[`${val.key}_color`]))" class="item" effect="dark">
                    <div>
                      <span :class="{ 'isRemake': scope.row[`${val.key}_isExistRemark`] }"></span>
                      <!-- 数据可编辑 -->
                      <el-input
                        v-if="val['isEdit'] && authorityInput"
                        v-model="scope.row[val.key]"
                        onkeyup="value=value.replace(/[^\d]/g,'')"
                        placeholder="请输入内容"
                        class="input_style"
                        @change="changeHandle"
                        @focus="focusHandle(val.key, scope.row, scope.rowIndex)"
                        @blur.stop="editHandle(val.key, scope.row, scope.rowIndex)" />
                      <!-- 数据只展示 -->
                      <span v-else>{{ scope.row[val.key] }} </span>
                    </div>
                  </el-tooltip>
                </template>

              </ux-table-column>
            </ux-table-column>
            <!-- 无子级 -->
            <ux-table-column
              v-if="!item.subColumns && !item.isHide"
              :title="item.name"
              :field="item.key"
              :key="`day1_${index}`"
              fixed="left"
              resizable
              show-overflow
              align="left"
              min-width="130">
              <template slot-scope="scope">
                {{ scope.row[item.key] }}
              </template>
            </ux-table-column>
          </template>
        </ux-grid>
        <pagination
          v-if="total>0 && showTable"
          :total="total"
          :page.sync="listQuery.pageNo"
          :limit.sync="listQuery.pageSize"
          @pagination="getList(false)"/>
      </div>
    </div>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item v-if="remarkStatus" size="mini" icon="el-icon-edit" @click.native="handleOperate(1)">
          <span>备注</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="colorStatus" size="mini" icon="el-icon-edit" @click.native="handleOperate(2)">
          <span>标注</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 备注弹框 -->
    <el-dialog
      v-if="dialogRemarkVisible"
      :title="remarktitle"
      :visible.sync="dialogRemarkVisible"
      :append-to-body="true"
      width="40%">
      <el-table :loading="remarkLoading" :data="remarkList" :class="{'table_bottom':!authorityRemark}" border>
        <el-table-column label="时间" prop="remarkTime" align="left" />
        <el-table-column label="备注" prop="remark" align="left">
          <template slot-scope="scope">
            <el-input
              v-if="scope.$index === remarkList.length - 1 && authorityRemark"
              v-model="remark"
              :autosize="{ minRows: 2, maxRows: 4 }"
              type="textarea"
              placeholder="请输入备注内容" />
            <span v-else>{{ scope.row.remark }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div v-if="authorityRemark" slot="footer" class="dialog-footer">
        <el-button @click="dialogRemarkVisible = false">取 消</el-button>
        <el-button :loading="okLoading" type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
    <!-- 颜色选择器 -->
    <el-dialog
      v-if="dialogColorVisible"
      :visible.sync="dialogColorVisible"
      :append-to-body="true"
      :before-close="handleSubmitColor"
      title="背景颜色"
      width="12%">
      <ColorPicker ref="ColorPicker" :color="color" :color-remark-list="colorRemarkList"/>
      <div slot="footer" class="botton">
        <el-button @click="updataColor(false)">取消颜色标识</el-button>
      </div>
    </el-dialog>
    <!-- 颜色提示 -->
    <el-dialog
      v-if="dialogColorRemarkVisible"
      :visible.sync="dialogColorRemarkVisible"
      :append-to-body="true"
      title="颜色备注"
      width="30%">
      <!-- 表格 -->
      <el-table :loading="colorRemarkLoading" :data="colorRemarkList" :class="{'table_bottom':!colorRemark}" border>
        <el-table-column label="颜色" prop="color" align="center" width="100">
          <template slot-scope="scope">
            <p :style="{ backgroundColor: scope.row['color'] }" class="color-selector"></p>
          </template>
        </el-table-column>
        <el-table-column label="备注" prop="name" align="center">
          <template slot-scope="scope">
            <el-input
              v-if="colorRemark"
              v-model="scope.row['name']"
              :autosize="{ minRows: 1, maxRows: 2 }"
              type="textarea"
              placeholder="请输入改颜色备注" />
            <span v-else>{{ scope.row['name'] }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div v-if="colorRemark" slot="footer" class="dialog-footer">
        <el-button @click="dialogColorRemarkVisible = false">取 消</el-button>
        <el-button :loading="colorLoading" type="primary" @click="handleColorRemarkSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetPageList,
  UpdateDemandPlanAsync,
  GetDemandRemarkList,
  AddDemandMark,
  UpdateDemandPlanColor,
  GetDemandPlanColorList,
  FeiShuBitableGroupSync,
  GetRunningStatus
} from '@/api/stockcontrol'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AdvancedSearch from '@/components/AdvancedSearch'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination'
import { parseTime, formattedDate, deepClone } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import Contextmenu from '@/components/Contextmenu'
import ColorPicker from './components/PSIComponents/ColorPicker.vue'
export default {
  components: {
    AdvancedSearch,
    Pagination,
    Contextmenu,
    ColorPicker
  },
  directives: { waves },
  data() {
    return {
      tableKey: 0,
      listQuery: {
        pageSize: 50,
        pageNo: 1
      },
      color: '',
      total: 0,
      tableData: [],
      headerData: [],
      remarkList: [],
      demandBrandList: [],
      demandLevelList: [],
      dialogRemarkVisible: false,
      dialogColorVisible: false,
      dialogColorRemarkVisible: false,
      colorRemarkList: [],
      colorRemarkLoading: false,
      remarktitle: '我是标题',
      remark: '',
      key: '',
      listLoading: false,
      remarkLoading: false,
      startWeek: formattedDate(),
      endWeek: new Date(new Date().getTime() - (3600 * 1000 * 24 * (new Date().getDay() == 0 ? 6 : new Date().getDay() - 1))),
      startMouth: new Date(new Date().getFullYear(), 0),
      endMouth: new Date(new Date().getFullYear(), 11),
      goodsNo: '',
      okLoading: false,
      changeInput: false,
      cellClickList: [],
      storageList: [],
      remarkStatus: false,
      colorStatus: false,
      colorLoading: false,
      sortKeyObj: {},
      showTable: true,
      refreshLoading: false,
      tableHeight: 0,
      windowHeight: document.documentElement.clientHeight, // 实时屏幕高度
      colorRemark: checkPermissionByMeta('colorRemark', this.$route.meta.page_functions) === '9',
      authorityInput: checkPermissionByMeta('authorityInput', this.$route.meta.page_functions) === '9',
      authorityRemark: checkPermissionByMeta('authorityRemark', this.$route.meta.page_functions) === '9'
    }
  },
  watch: {
    showTable(newVal) {
      if (newVal) {
        this.resizeTable()
      }
    }
  },
  created() {
    this.getList(false)
    this.getBaseData()
    this.getDemandPlanColorList()
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeTable)
  },
  methods: {
    resizeTable() {
      // 自适应高度的逻辑
      this.$nextTick(() => {
        if (this.$refs.table) {
          const table = this.$refs.table.$el
          const offsetTop = table.getBoundingClientRect().top
          this.tableHeight = window.innerHeight - offsetTop - 65
        }
      })
    },
    deepClone,
    checkPermissionByMeta,
    // 拿到下拉数据源
    getBaseData() {
      GetBaseData({
        codetypes:
          'demand_level,demand_brand'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          // 货品级别
          this.demandLevelList = response.data.res_content.demand_level
          // 货品品牌
          this.demandBrandList = response.data.res_content.demand_brand
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 数据刷新
    async dataRefresh() {
      const res = await GetRunningStatus()
      if (res.data) {
        this.$message({
          message: '正在同步中，请稍等',
          type: 'success'
        })
      } else {
        this.refreshLoading = true
        this.$message({
          message: '已发起同步，请稍等',
          type: 'success'
        })
        const params = {
          groupKey: 'demand'
        }
        FeiShuBitableGroupSync(params).then(res => {
          this.$alert(res.data, {
            confirmButtonText: '确定',
            showClose: false
          })
        }).finally(() => {
          this.refreshLoading = false
        })
      }
    },
    // 拿到列表数据
    getList(type) {
      this.showTable = false
      this.listLoading = true
      // 初始化日期格式
      this.dataInit()
      if (!type) {
        this.listQuery.Direction = ''
        this.listQuery.OrderBy = ''
      }
      const params = this.listQuery
      GetPageList(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.structureData(res.data.res_content.dataRows, res.data.res_content.columns, type)
          // 分页信息
          this.total = res.data.res_content.totalCount
          // 接口响应后清除loading
          this.listLoading = false
          this.showTable = true
        }
      })
    },
    // 拿到颜色列表接口
    getDemandPlanColorList() {
      GetDemandPlanColorList().then((res) => {
        if (+res.data.res_status_code === 0) {
          this.colorRemarkList = res.data.res_content
        }
      })
    },
    // 处理数据的函数
    structureData(dataRows, columns, type) {
      dataRows.forEach((element) => {
        element.items.forEach((item, index) => {
          // 数据千字符显示
          if (index > 3) {
            item.content = this.thousands_sep(item.content, 1)
          }
          // 处理表头数据
          columns.forEach(val => {
            if (val.subColumns) {
              //  将表头中可以编辑的状态isRemark存储到json数据中
              val.subColumns.forEach(v => {
                if (item.columnKey === v.key) {
                  item.isRemark = v.isRemark
                  item.isColor = v.isColor
                }
              })
            }
          })
        })
      })
      const list = columns.filter(v => v.key === 'sx')
      list[0].subColumns.forEach(v => {
        // 可排序
        v.sortable = true
        // 可编辑
        v.width = '100px'
        if (v.key === this.sortKeyObj.key) {
          v.sortStyle = type ? this.sortKeyObj.order : 'noSortStyle'
        }
      })
      // 表格信息
      this.storageList = deepClone(dataRows)
      const result = []
      dataRows.forEach(item => {
        const row = {}
        item.items.forEach(elem => {
          row[elem.columnKey] = elem.content
          row[`${elem.columnKey}_isExistRemark`] = elem.isExistRemark
          row[`${elem.columnKey}_isRemark`] = elem.isRemark
          row[`${elem.columnKey}_isColor`] = elem.isColor
          row[`${elem.columnKey}_color`] = elem.color
        })
        result.push(row)
      })
      // 表头信息
      this.headerData = columns
      this.tableData = result
      // 搜索后刷新页面
      this.$nextTick(() => {
        this.$refs.table && this.$refs.table.doLayout()
      })
    },
    // 鼠标悬浮 toolip
    toolipHandle(color) {
      const selectColor = this.colorRemarkList.filter(v => v.color === color)
      if (selectColor && selectColor[0] && selectColor[0].name) {
        return selectColor[0].name
      }
    },
    // 编辑
    editHandle(key, item, index) {
      // 首位是0的时候，转化千字符要去掉
      const str = item[key].replace(/^0+/gi, '') // 主要处理输入 00  的情况
      item[key] = str ? this.thousands_sep(item[key], 2) : '0'
      // 输入框的值没有变化，不进行保存
      if (!this.changeInput) return
      // 后端需要修改后的items作为入参,需要去除掉修改数据的千字符
      const itemList = this.storageList[index].items.find(v => v.columnKey === key)
      if (itemList) {
        itemList.content = item[key] ? item[key].replace(/,/g, '') : ''
      }
      const params = {
        updateColumnKey: key,
        items: this.storageList[index].items
      }
      UpdateDemandPlanAsync(params).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.changeInput = false
          this.$message({
            type: 'success',
            message: '编辑数据成功'
          })
        }
      })
    },
    // input框是否编辑
    changeHandle(val) {
      this.changeInput = true
    },
    styleName({ row, column, rowIndex, columnIndex }) {
      return row[`${column.property}_isColor`] ? `background-color: ${row[`${column.property}_color`]}` : ''
    },
    // 设置表头高度
    headerClass({ $rowIndex, column, columnIndex, $columnIndex }) {
      return 'headerClass headerstyle2'
    },
    // 输入框获取焦点去掉千字符
    focusHandle(key, item, index) {
      const val = item[key]
      item[key] = val ? val.replace(/,/g, '') : ''
    },
    // 清空数据
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.StockDaysMax = null
      this.listQuery.StockDaysMin = null
      this.listQuery.MtdMax = ''
      this.listQuery.MtdMin = ''
      this.listQuery.StockMax = ''
      this.listQuery.StockMin = ''
      this.getList(false)
    },
    // 备注弹框
    remakeHandle() {
      const title = this.key.split('.')
      this.remarktitle = title[0] + '  ' + title[1] + '  ' + this.goodsNo + '周销备注'
      // 获取编辑详情
      const params = {
        goodsNo: this.goodsNo,
        columnKey: this.key
      }
      GetDemandRemarkList(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.remarkList = res.data.res_content
          this.authorityRemark && this.remarkList.push({
            remark: '',
            remarkTime: ''
          })
          this.dialogRemarkVisible = true
        }
      })
    },
    // 保存备注
    handleSubmit() {
      // 备注不做必填，但是为空不调借口
      if (!this.remark) {
        this.dialogRemarkVisible = false
        return
      }
      const params = {
        columnKey: this.key,
        goodsNo: this.goodsNo,
        remark: this.remark
      }
      this.okLoading = true
      AddDemandMark(params).then(res => {
        this.$message({
          type: 'success',
          message: '保存备注成功'
        })
        this.remark = ''
        this.dialogRemarkVisible = false
        // 前端刷新页面显示
        this.cellClickList[`${this.key}_isExistRemark`] = true
      }).finally(() => {
        this.okLoading = false
      })
    },

    /**
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(row, column, event) {
      this.cellClickList = row
      this.remarkStatus = row[`${column.property}_isRemark`]
      this.colorStatus = row[`${column.property}_isColor`]
      this.key = column.property
      this.goodsNo = row['goods_no']
      this.color = row[`${column.property}_color`];
      (this.remarkStatus || this.colorStatus) && this.$refs.menu.openMenu(row, column, event)
    },
    // 颜色保存
    handleSubmitColor(done) {
      // 保存到后台
      this.updataColor(true)
      done()
    },
    // 颜色备注保存
    handleColorRemarkSubmit() {
      this.colorLoading = true
      UpdateDemandPlanColor(this.colorRemarkList).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '保存数据成功'
          })
          this.dialogColorRemarkVisible = false
        }
      }).finally(() => {
        this.colorLoading = false
      })
    },
    // 保存数据
    updataColor(type) {
      this.color = this.$refs.ColorPicker.selectedColor
      // 取消标识操作，并未做选中颜色操作
      if (!type && !this.cellClickList[`${this.key}_color`]) {
        this.dialogColorVisible = false
        this.color = null
        return
      }
      // 保存表示操作，并未更改颜色
      if (type && (this.color === this.cellClickList[`${this.key}_color`])) {
        return
      }
      const params = {
        columnKey: this.key,
        goodsNo: this.goodsNo,
        color: type ? this.color : '-'
      }
      AddDemandMark(params).then(res => {
        this.$message({
          type: 'success',
          message: `${type ? '保存' : '取消'}标识成功`
        })
        this.dialogColorVisible = false
        // 前端刷新页面显示
        this.cellClickList[`${this.key}_color`] = type ? this.color : '#ededed00'
        this.color = null
      })
    },
    // 右键弹框
    handleOperate(type) {
      type === 1 ? this.remakeHandle() : this.dialogColorVisible = true
    },
    sortHandle(order, item) {
      this.sortKeyObj = {
        key: item.key,
        order: order
      }
      this.listQuery.OrderBy = item.key
      this.listQuery.Direction = order
      this.getList(true)
    },
    // 根据 sortStyle 返回对应的样式类
    sortClass(sortStyle) {
      const list = this.headerData.filter(v => v.key === 'sx')[0]
      return list.subColumns.filter(v => v.key === sortStyle)[0].sortStyle || 'noSortStyle'
    },
    // 搜索
    searcHandle() {
      this.listQuery.pageSize = 50
      this.listQuery.pageNo = 1
      this.getList(false)
    },
    iconClick(key, order) {
      this.listQuery.OrderBy = key
      this.listQuery.Direction = order
      this.listQuery.Direction && this.getList(false)
    },
    thousands_sep(num, type) {
      if (num === null || num === '') {
        return ''
      }
      let formattedNum = type === 2 ? num.replace(/^0+/gi, '').replace(/,/g, '') : num.replace(/,/g, '')
      const reg = /(\d)(?=(?:\d{3})+$)/g
      if (reg.test(formattedNum)) {
        formattedNum = formattedNum.replace(reg, '$1,')
      }
      return formattedNum
    },
    // 初始化搜索项
    dataInit() {
      this.listQuery.startWeek = this.startWeek && parseTime(this.startWeek, '{y}-{m}-{d}')
      this.listQuery.endWeek = this.endWeek && parseTime(this.endWeek, '{y}-{m}-{d}')
      this.listQuery.startMouth = this.startMouth && parseTime(this.startMouth, '{y}-{m}')
      this.listQuery.endMouth = this.endMouth && parseTime(this.endMouth, '{y}-{m}')
    },
    // 历史周销时间起
    startWeekHandle() {
      this.startWeek = this.changHandle(this.startWeek)
    },
    // 历史周销时间止
    endWeekHandle() {
      this.endWeek = this.changHandle(this.endWeek)
    },
    // 改变了日期显示形式，周一放在第一列，导致默认选中日期变为了周二 做出的修复
    changHandle(date) {
      // 获取星期几，0 表示星期日，1 表示星期一，以此类推
      const dayOfWeek = date.getDay()
      // 计算与星期一相差的天数
      const diffDays = dayOfWeek === 0 ? 6 : dayOfWeek - 1
      // 计算选择的日期所在的星期一的日期
      const mondayDate = new Date(date.getTime() - diffDays * 24 * 60 * 60 * 1000)
      return mondayDate
    }
  }
}
</script>
<style lang="scss" scoped>
.isRemake {
  position: absolute;
  top: 0px;
  right: 0;
  height: 10px;
  width: 10px;
  background-color: #4d939f;
  clip-path: polygon(0 0, 100% 100%, 100% 0)
}

.search {
  padding: 5px 0px 15px 0px;
}

.width {
  width: 234px;
}

.botton {
  text-align: center;
}

.colorBg {
  background-color: #9EBBFE
}

.color-selector {
  width: 24px;
  height: 24px;
  display: inline-block;
  position: relative;
  margin-top: 0px;
  margin-bottom: -5px;
  color: var(--color);
}

.header_sort {
  display: flex;
}

.icon {
  display: flex;
  flex-direction: column;
}

.caret-wrapper {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  height: 12px;
  width: 15px;
  vertical-align: middle;
  cursor: pointer;
  overflow: initial;
  position: relative;
  top: 0;
}

.asce .sort-caret.ascending {
  border-bottom-color: #4d939f;
}

.desc .sort-caret.descending {
  border-top-color: #4d939f;
}

.noSortStyle .sort-caret.ascending{
  border-bottom-color: #c0c4cc !important;
}
.noSortStyle .sort-caret.descending{
  border-top-color: #c0c4cc !important;
}

.sort-caret.ascending {
  top: -5px;
  border-bottom-color: #c0c4cc;
}

.sort-caret.descending {
  top: 6px;
  border-top-color: #c0c4cc;
}

.sort-caret {
  width: 0;
  height: 0;
  border: 5px solid transparent;
  position: absolute;
}

.headerClass {
  height: 31px;
}
.loading-div {
  width: 97.5%;
  position: absolute;
}
/deep/ .elx-table .elx-header--column:not(.col--ellipsis) {
    padding: 6px 0px;
    border-bottom: 1px solid transparent;
  }
/deep/.elx-table .elx-body--column.col--right, .elx-table .elx-footer--column.col--right, .elx-table .elx-header--column.col--right{
  .el-input--mini .el-input__inner {
    text-align: right;
  }
}
.input_style {
  height: 29px;
}
.table_bottom {
  margin-bottom: 25px;
}

</style>
