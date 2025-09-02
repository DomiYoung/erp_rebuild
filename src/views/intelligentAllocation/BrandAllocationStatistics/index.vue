<!-- 预调拨单 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more="false"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-input
            v-trim
            v-model="listQuery.brand_name"
            class="filter-item "
            style="width: 200px; margin-right: 10px; "
            filterable
            clearable
            placeholder="品牌"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-trim
            v-model="listQuery.warning_strategy"
            class="filter-item "
            style="width: 200px; margin-right: 10px; "
            filterable
            clearable
            placeholder="预警策略"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in currencyList"
              :key="item.value"
              :value="item.value"
              :label="item.name"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.dept_id"
            class="filter-item "
            style="width: 200px; margin-right: 10px; "
            filterable
            clearable
            placeholder="所属部门"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in department"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.reviewer_id"
            class="filter-item "
            style="width: 200px; margin-right: 10px; "
            filterable
            clearable
            placeholder="品牌审核人"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in UserList"
              :key="item.id"
              :label="item.user_name"
              :value="item.id"
            />
          </el-select>

          <div slot="searchList" class="searchList">
            <el-form
              ref="searchForm"
              :model="listQuery"
              label-position="right"
              label-width="100px"
            >
              <el-row/>
            </el-form>
          </div>
        </div>
        <div slot="searchButton">
          <el-button
            v-waves
            icon="el-icon-search"
            type="primary"
            class="filter-item"
            @click="handleFilter"
          >搜索</el-button
          >
          <el-button
            v-waves
            :disabled="multipleSelection > 0 ? false : true"
            class="filter-item test"
            type="primary"
            icon="el-icon-plus"
            @click="handleAdd(activeTableRow)"
          >批量更新</el-button
          >
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            icon="el-icon-download"
            @click="handleExport"
          >导出</el-button
          >
          <el-button
            v-waves
            :disabled="multipleSelection > 0 ? false : true"
            class="filter-item"
            type="primary"
            @click="handleBatchUpdateBrandReviewer()"
          >更新品牌审核人</el-button
          >
        </div>
      </AdvancedSearch>
    </div>
    <!-- 表格 -->
    <el-table
      v-loading="listLoading"
      ref="table"
      :data="list"
      :key="0"
      :height="height"
      class="tableStyle2"
      fit
      stripe
      highlight-current-row
      header-cell-class-name="headerstyle2"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @selection-change="handleSelectionChange"
    >
      >
      <el-table-column type="selection" width="55"/>
      <el-table-column label="品牌">
        <template slot-scope="scope">{{ scope.row.brand_name }}</template>
      </el-table-column>
      <el-table-column prop="name" label="预警策略">
        <template slot-scope="scope">
          <div
            :class="[
              scope.row.warning_strategy == 0 ? 'outOfStock' : 'constant'
            ]"
          >
            {{ scope.row.warning_strategy_name }}
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="address" label="所属部门" show-overflow-tooltip>
        <template slot-scope="scope">{{ scope.row.dept_name }}</template>
      </el-table-column>
      <el-table-column prop="address" label="品牌审核人" show-overflow-tooltip>
        <template slot-scope="scope">
          <el-popover :width="filterBoolObj(scope.row.reviewers_name).length>4?'270':'135'" placement="left" trigger="hover">
            <el-row :gutter="8">
              <el-col
                v-for="(temp,index) in filterBoolObj(scope.row.reviewers_name)"
                :key="index"
                :span="scope.row.reviewers_name&&filterBoolObj(scope.row.reviewers_name).length>4?12:24"
              >
                {{ temp }}
              </el-col>
            </el-row>
            <span
              v-show="filterBoolObj(scope.row.reviewers_name)&&filterBoolObj(scope.row.reviewers_name).length>1"
              slot="reference"
              :class="['primarycolor', 'cp']">
              ({{ filterBoolObj(scope.row.reviewers_name).length }}){{ filterBoolObj(scope.row.reviewers_name)[0] }}</span>
          </el-popover>
          <span
            v-show="scope.row.reviewers_name&&filterBoolObj(scope.row.reviewers_name).length==1"
            class="primarycolor cp">{{ filterBoolObj(scope.row.reviewers_name)[0] }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="address" label="更新人" show-overflow-tooltip>
        <template slot-scope="scope">{{ scope.row.update_name }}</template>
      </el-table-column>
      <el-table-column prop="address" label="更新时间" show-overflow-tooltip>
        <template slot-scope="scope">{{
          scope.row.update_time_yyyymmdd
        }}</template>
      </el-table-column>
    </el-table>
    <!-- 批量处理弹出框 -->
    <el-dialog
      :modal="true"
      :modal-append-to-body="false"
      :close-on-click-modal="false"
      :title="`${'批量更新(已选数量' + multipleSelection + ')'}`"
      :visible.sync="dialogVisible"
      width="30%"
    >
      <!-- <div style="margin-top:0px">批量更新</div> -->
      <div style="margin-top:30px">
        <span> <span style="color:red">*</span>选择预警策略：</span>
        <el-radio-group v-trim v-model="earlyWarning">
          <el-radio :label="1">恒定预警</el-radio>
          <el-radio :label="0">缺货预警</el-radio>
        </el-radio-group>
      </div>
      <div style="margin-top:50px;margin-bottom:50px">
        <span>
          <span style="color:red">*</span>
          选择所属部门：</span
          >
        <el-radio-group v-trim v-model="departmentRadio">
          <el-radio :label="1">品牌管理部采购组</el-radio>
          <el-radio :label="0">C店采购部</el-radio>
          <el-radio :label="2">其他</el-radio>
        </el-radio-group>
      </div>
      <p slot="footer" class="dialog-footer">
        <el-button @click="batchCancel">取 消</el-button>
        <el-button type="primary" @click="batchDetermination">确 定</el-button>
      </p>
    </el-dialog>
    <!-- 更新品牌审核人 -->
    <el-dialog :visible.sync="dialogUserVisible" :append-to-body="true" :close-on-click-modal="false" title="更新品牌审核人" width="700px">
      <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="120px">
        <el-form-item label="品牌审核人" prop="reviewers">
          <el-select
            v-trim
            v-model="formdata.reviewers"
            filterable
            clearable
            multiple
            placeholder="请选择品牌审核人"
            style="width: 400px;"
            class="filter-item">
            <el-option v-for="item in UserList" :label="item.user_name" :key="item.id" :value="item.id"/>
          </el-select>
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUserVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="handleSubmit()">确定</el-button>
      </div>
    </el-dialog>
    <!-- 右击组件Contextmenu -->
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          v-show="activeTableRow.warning_strategy == 0"
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="updateShortageAlert(activeTableRow, 1, 0)"
        >
          <span>更新为恒定预警</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-show="activeTableRow.warning_strategy == 1"
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="updateShortageAlert(activeTableRow, 0, 0)"
        >
          <span>更新为缺货预警</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-show="activeTableRow.dept_id != 0"
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="updateShortageAlert(activeTableRow, 0, 1)"
        >
          <span>更新至C店采购部</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-show="activeTableRow.dept_id != 1"
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="updateShortageAlert(activeTableRow, 1, 1)"
        >
          <span>更新至品牌管理部采购组</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-show="activeTableRow.dept_id != 2"
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="updateShortageAlert(activeTableRow, 2, 1)"
        >
          <span>更新至其他部门</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="handleUpdateBrandReviewer(activeTableRow)"
        >
          <span>更新品牌审核人</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline">
          <!-- <span>操作日志</span> -->
          <Log
            :id="activeTableRow.id"
            title="操作日志"
            show-type="text"
            type="pretransfer_brand_allocation_statistics_tbl"
          />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 分页 -->
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
  </div>
</template>
<script>
import {
  UpdatePretransferBrandAllocationStatistics, // 批量更新
  GetPretransferBrandAllocationStatisticsList, // 查询品牌调拨统计配置列表
  GetExportBrandAllocationStatistics // 导出品牌调拨统计配置
} from '@/api/intelligentAllocation/brandAllocationStatistics'
import AdvancedSearch from '@/components/AdvancedSearch'
import Pagination from '@/components/Pagination'
import Contextmenu from '@/components/Contextmenu'
import waves from '@/directive/waves'
import { parseTime } from '@/utils/index'
import { GetBaseDataByCodetype, GetUserList } from '@/api/common'

import Log from '@/components/Log'
export default {
  name: 'BrandAllocationStatistics',
  directives: {
    waves
  },
  components: {
    Pagination,
    Contextmenu,
    AdvancedSearch,
    Log
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      total: 1,
      earlyWarning: '', // 批量处理预警单选框
      departmentRadio: '', // 批量处理部门单选框
      dialogVisible: false, // 弹出框确认状态
      department: '', //  所属部门
      currencyList: '', // 预警策略
      activeTableRow: {},
      list: [],
      warehouseList: '', // 预警策略
      listLoading: false, // 加载
      listQuery: {
        brand_name: '',
        warning_strategy: '', // 预警策略 0 缺货预警 1 恒定预警
        dept_id: '', // 所属部门id 0 C店采购部 1 品牌管理部采购组 2 其他
        page_size: 50,
        page_no: 1
      },
      multipleSelection: 0, // 选中的数据
      currentlySelected: [], // 选中多少条
      UserList: [],
      dialogUserVisible: false,
      formdata: {},
      loading: false,
      isBatchUpdateUser: false,
      rules: {
        reviewers: [{
          required: true,
          message: '请选择品牌审核人',
          trigger: 'blur'
        }]

      }
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    this.getList()
    this.getInfo()
  },
  methods: {
    parseTime,
    filterBoolObj(obj) {
      // 字符串用逗号分隔
      return obj ? obj.indexOf(',') > 0 ? obj.split(',') : [obj] : []
    },
    /**
     * @description: 更新品牌审核人
     * @param {*} activeTableRow
     * @return {*}
     */
    handleUpdateBrandReviewer(activeTableRow) {
      this.isBatchUpdateUser = false
      this.dialogUserVisible = true
      const result = this.filterBoolObj(activeTableRow.reviewers).map(item => { return +item })
      this.$set(this.formdata, 'reviewers', result)
    },

    /**
     * @description: 批量更新
     * @return {*}
     */
    handleBatchUpdateBrandReviewer() {
      this.isBatchUpdateUser = true
      this.dialogUserVisible = true
      if (this.currentlySelected.length === 1) {
        const result = this.filterBoolObj(this.currentlySelected[0].reviewers).map(item => { return +item })
        this.$set(this.formdata, 'reviewers', result)
      }
      if (this.currentlySelected.length > 1) { this.$set(this.formdata, 'reviewers', []) }
    },

    /**
     * @description: 提交确定
     * @return {*}
     */
    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          this.loading = true
          if (this.isBatchUpdateUser) {
            var itemList = [... this.currentlySelected]
            itemList.forEach(item => {
              item.reviewers = this.formdata.reviewers.toString()
            })
          } else {
            var params = [{ ...this.activeTableRow, ...{ reviewers: this.formdata.reviewers.toString() }}]
          }
          UpdatePretransferBrandAllocationStatistics(this.isBatchUpdateUser ? itemList : params).then(res => {
            this.loading = false
            this.dialogUserVisible = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: res.data.res_content
              })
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

    // 主列表数据
    getList() {
      this.listLoading = true
      GetPretransferBrandAllocationStatisticsList(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 接口数据方法
    interfaceMethod(Arr) {
      UpdatePretransferBrandAllocationStatistics(Arr).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.dialogVisible = false
          this.$message({
            type: 'success',
            message: res.data.res_content
          })

          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
          this.dialogVisible = false
        }
      })
    },
    // 公共接口获取字段
    getInfo() {
      // 预警策略
      GetBaseDataByCodetype({ codetype: 'PreTransferWarningStrategy' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.currencyList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      //  所属部门
      GetBaseDataByCodetype({ codetype: 'PreTransferWarningDept' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.department = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      GetUserList().then(response => {
        if (response.data.res_status_code == 0) {
          this.UserList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 更改  activeTableRow:当前行参数  num：预警与所属部门状态  type：当前更改为预警或所属部门(0为预警，1)
    updateShortageAlert(activeTableRow, num, type) {
      this.listLoading = true
      const newObj = JSON.parse(JSON.stringify(activeTableRow))
      if (type == 0) {
        newObj.warning_strategy = num
      } else if (type == 1) {
        newObj.dept_id = num
      }
      var Arr = []
      Arr.push(newObj)
      this.interfaceMethod(Arr)
    },
    //  搜索
    handleFilter() {
      this.listLoading = true
      this.listQuery.page_no = 1
      this.getList()
    },
    //   批量更新
    handleAdd() {
      this.dialogVisible = true
    },
    // 批量取消按钮
    batchCancel() {
      this.dialogVisible = false
    },
    // 批量确定按钮
    batchDetermination(obj) {
      this.dialogVisible = true
      this.currentlySelected.forEach(a => {
        a.warning_strategy = this.earlyWarning
        a.dept_id = this.departmentRadio
      })
      this.interfaceMethod(this.currentlySelected)
    },
    // 导出
    handleExport() {
      // 导出;
      GetExportBrandAllocationStatistics({
        ...this.listQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 高级搜索
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    // 搜索按钮
    handleFilter() {
      this.listLoading = true
      this.listQuery.page_no = 1
      this.getList()
    },
    // 获取当前选中多少条数据
    handleSelectionChange(val) {
      this.multipleSelection = val.length
      this.currentlySelected = val
      // 将选中数据状态，赋值为默认第一个的单选框
      for (var li = 0; li <= val.length - 1; li++) {
        this.earlyWarning = 1
        this.departmentRadio = 1
      }
    },
    toggleSelection(rows) {
      if (rows) {
        rows.forEach(row => {
          this.$refs.multipleTable.toggleRowSelection(row)
        })
      } else {
        this.$refs.multipleTable.clearSelection()
      }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.outOfStock {
  color: #f56c6c;
}
/deep/.constant {
  color: #67c23a;
}
/deep/.tab_active {
  color: #67c23a;
}
</style>
