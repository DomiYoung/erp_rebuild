<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.rule_desc" placeholder="账单类型" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.bill_type" placeholder="规则描述" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.financialType" clearable filterable class="filter-item" placeholder="用途" style="width: 200px;" @keyup.enter.native="handleFilter">
        <el-option v-for="item in baseInfo.bill_data_financial_type" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-button v-waves type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter">搜索</el-button>
      <el-button v-waves type="primary" icon="el-icon-plus" class="filter-item" @click="handleAdd">新增</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="账单类型" width="200" sortable="custom" prop="rule_desc" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.rule_desc }}</span>
        </template>
      </el-table-column>
      <el-table-column label="规则描述" sortable="custom" prop="bill_type" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.bill_type }}</span>
        </template>
      </el-table-column>
      <el-table-column label="用途" sortable="custom" prop="bill_type" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.financial_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" sortable="custom" prop="update_user_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" width="200" sortable="custom" prop="update_time_yyyymmdd" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.update_time_yyyymmdd }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" sortable="custom" prop="create_user_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" width="200" sortable="custom" prop="create_time_yyyymmdd	" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_time_yyyymmdd	}}</span>
        </template>
      </el-table-column>
    </el-table>
    <!-- 新增或编辑 -->
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogVisible" :append-to-body="true" top="10vh" width="70%">
      <el-form ref="send" :model="formdata" :rules="rules" label-width="130px" label-position="right">
        <el-row :gutter="16">
          <el-col :span="8">
            <el-form-item label="账单类型" prop="rule_desc">
              <el-input v-trim v-model="formdata.rule_desc" placeholder="请输入账单类型"/>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="规则描述" prop="bill_type">
              <el-input v-trim v-model="formdata.bill_type" placeholder="请输入规则描述"/>
            </el-form-item>
          </el-col>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddDetail">添加明细</el-button>
        </el-row>
        <ux-grid
          v-loading="listLoading"
          ref="plxTable"
          :key="tableKey"
          :data="detailList"
          :tree-config="treeConfig"
          :edit-config="{trigger: 'click', mode: 'cell'}"
          height="500px"
          row-id="id"
          beautify-table
          border
          use-virtual
          fit
          stripe
          fixed-columns-roll
          header-drag-style
          highlight-current-row
          style="width: 100%;"
          header-cell-class-name="headerstyle"
          @cell-click="handleCellClick"
        >
          <ux-table-column :tree-node="true" :edit-render="{autofocus: '.el-input__inner'}" title="字段名" width="250" field="field_name" align="left">
            <template slot-scope="scope">
              <span>{{ getCurrentTaxrateName(scope.row,'field_name') }}</span>
            </template>
            <template slot="edit" slot-scope="scope">
              <el-select v-trim v-model="scope.row.field_name" :ref="'field_name'+scope.row.id" clearable filterable placeholder="字段名">
                <el-option v-for="item in field_name_list" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </template>
          </ux-table-column>
          <ux-table-column :edit-render="{autofocus: '.el-input__inner'}" title="规则" field="rules_type" align="left">
            <template slot-scope="scope">
              <span>{{ getCurrentTaxrateName(scope.row,'rules_type') }}</span>
            </template>
            <template slot="edit" slot-scope="scope">
              <el-select v-trim v-model="scope.row.rules_type" :ref="'rules_type'+scope.row.id" clearable filterable placeholder="规则">
                <el-option v-for="item in rules_type_list" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </template>
          </ux-table-column>
          <ux-table-column :edit-render="{autofocus: '.el-input__inner'}" title="值" field="source_key" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.source_key }}</span>
            </template>
            <template slot="edit" slot-scope="scope">
              <el-input v-trim v-model="scope.row.source_key" size="mini"/>
            </template>
          </ux-table-column>
          <ux-table-column :edit-render="{autofocus: '.el-input__inner'}" title="目标值" field="target_value" align="left">
            <template slot-scope="scope">
              <span>{{ getCurrentTaxrateName(scope.row,'target_value') }}</span>
            </template>
            <template slot="edit" slot-scope="scope">
              <div class="flex_between_center">
                <el-select v-trim v-model="scope.row.target_value" :ref="'target_value'+scope.row.id" clearable filterable placeholder="目标值">
                  <el-option v-for="item in target_value_list" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              <el-button v-if="+FinancialType === 0" circle icon="el-icon-plus" type="success" size="mini" @click="handleAddBase"/></div>
            </template>
          </ux-table-column>
          <ux-table-column :edit-render="{autofocus: '.el-input__inner'}" title="优先级" field="rules_priority" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.rules_priority }}</span>
            </template>
            <template slot="edit" slot-scope="scope">
              <el-input v-trim v-model="scope.row.rules_priority" size="mini"/>
            </template>
          </ux-table-column>
          <ux-table-column title="操作" field="operation" align="right">
            <template slot-scope="scope">
              <el-button v-if="scope.row.is_childList" size="mini" @click="handleAddSon(scope.$index, scope.row)">添加子集</el-button>
              <el-button type="danger" @click="handleDeleteCol(scope.$index,scope.row)">删除</el-button>
            </template>
          </ux-table-column>
        </ux-grid>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">保存</el-button>
      </div>
    </el-dialog>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleDetail(activeTableRow)">
          <span>编辑/明细</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDel(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetBillDataList, GetBillDataListById, DeleteBillData, AddBillData, UpdateBillData, TargetValue, IncomeConfigField } from '@/api/systemOperation'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import { GetBaseDataByCodetype, AddBaseType, GetBaseData } from '@/api/common'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'CStoreBillType',
  components: { Pagination, Contextmenu },
  directives: { waves },
  mixins: [resizableTableMixin],
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      is_childList: [], // 是否含有子级明细
      field_name_list: [], // 字段名
      rules_type_list: [], // 规则
      type: 'create',
      activeTableRow: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        master_id: ''
      },
      baseInfo: {},
      FinancialType: null,
      rules: {
        rule_desc: [
          { required: true, message: '请输入账单类型', trigger: 'blur' }
        ],
        bill_type: [
          { required: true, message: '请输入规则描述', trigger: 'blur' }
        ]
      },
      list: [],
      formdata: {

      },
      detailList: [],
      target_value_list: [],
      dialogVisible: false,
      treeConfig: { children: 'is_childList', expandAll: false, hasChildren: 'hasChildren' }
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getList()
    this.getInfo()
  },
  methods: {
    parseTime,
    amountFormat,

    // 下拉框
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'bill_data_convert_rules' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.rules_type_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseData({ codetypes: 'bill_data_financial_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 获取列表
    getList() {
      this.listLoading = true
      GetBillDataList(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.listLoading = false
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 编辑或查看明细
    getBillDetailDataList() {
      GetBillDataListById({ id: this.activeTableRow.id }).then(response => {
        if (response.data.res_status_code == 0) {
          const { res_content } = response.data
          this.formdata = res_content
          this.$set(this, 'formdata', res_content)
          if (res_content.detailList) {
            res_content.detailList.forEach(item => {
              this.$set(item, 'id_str', String(item.id))
            })
            this.$set(this, 'detailList', res_content.detailList)
          }
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    recursion(arr, id) {
      if (arr && arr.length > 0) {
        arr.forEach((item) => {
          if (item.id === id) {
            const index = arr.indexOf(item)
            if (index != -1) {
              arr.splice(index, 1)
            }
          } else {
            this.recursion(item.is_childList, id)
          }
        })
      }
    },

    recursion2(arr) {
      if (arr && arr.length > 0) {
        arr.forEach((item) => {
          if (item.id.toString().length > 10) {
            item.id = 0
          }
          this.recursion2(item.is_childList)
        })
      }
    },

    // 保存
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          var data = {}
          data = this.formdata
          data.financial_type = this.FinancialType
          data.detailList = this.detailList
          this.recursion2(data.detailList)
          if (this.type == 'create') {
            AddBillData(data).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.$set(
                  this.listQuery,
                )
                this.dialogVisible = false
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          } else if (this.type == 'edit') {
            UpdateBillData(data).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.dialogVisible = false
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }
        }
      })
    },

    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },

    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    // 新增
    handleAdd() {
      if (this.listQuery.financialType) {
        this.TargetValue(this.listQuery.financialType)
        this.IncomeConfigField(this.listQuery.financialType)
        this.FinancialType = this.listQuery.financialType
      } else {
        return this.$message.error('请先选择用途')
      }
      this.dialogVisible = true
      this.type = 'create'
      this.$nextTick(() => {
        this.formdata = {
          bill_type: '',
          rule_desc: ''
        }
        this.detailList = [
          {
            id: Date.now(),
            field_name: '',
            rules_type: '',
            target_value: '',
            is_childList: []
          }]
      })
    },

    // 添加明细
    handleAddDetail() {
      const record = {
        id: Date.now(),
        rules_type: '',
        field_name: '',
        source_key: '',
        target_value: '',
        rules_priority: '',
        is_childList: []
      }
      this.detailList.push(record)
      this.$refs.plxTable.insertRow(record, -1)
    },

    // 添加子集
    handleAddSon(index, row) {
      const rowId = 'id' // row-id="id"  如同你上面设置的

      const children = [{
        id: Date.now(),
        rules_type: '',
        field_name: '',
        source_key: '',
        is_childList: null
      }]

      // 1.查找节点其实就是一个遍历的过程，遍历到满足条件的节点则返回，遍历完成未找到则返回null。
      // 2.类似数组的find方法，传入一个函数用于判断节点是否符合条件
      // 3. 符合条件就添加节点信息
      const rowNode = this.treeFind(this.detailList, this.func, row, rowId, children)
      // 上面treeFind方法难理解吗？你看看这个getTreeItem
      // 获取之前已经展开的
      const eExpand = this.$refs.plxTable.getTreeExpandRecords()
      // 获取之前滚动的位置
      const scrollTop = this.$refs.plxTable.tableExample().scrollTop
      // 添加完数据了，你可能需要重新载入数据
      this.$refs.plxTable.reloadData(this.detailList).then(() => {
        // 获取之前已经展开的
        // 在你重新reloadData后，因为是虚拟表格，树结构是不存在的，只有同级的概念，你看见的树其实是算法算出来的！
        // 所以在你重新赋值数据，你可能需要重新展开之前展开过的，且 this.$refs.plxTable.getTreeExpandRecords()方法
        // 需要在reloadData方法之前调用，然后把之前展开的用变量保存起来！
        // 遍历吧之前的展开回去
        eExpand.forEach(row => {
          this.$refs.plxTable.setTreeExpand(row, true)
        })
        // 如果你添加完了，需要展开当前添加的节点，上面是展开之前展开过的，这个是展开当前添加的，是不一样的概念
        this.$refs.plxTable.setTreeExpand(rowNode, true)
        // 如果不调用滚动到之前的表格位置，那么你会感觉到当你重新赋值数据的时候，会滚动到顶部!
        // 如果这里直接传scrollTop会给你感觉效果不太舒服，因为你节点添加了感觉看不见，因为你的表格高度高了点。
        // 你可以吧scrollTop加上你新增的一个行高，行高多少你比我清楚吧，row-height
        // 注意树表格改变数据源滚动条滚动到顶部，你设置dataChangesScrollTop为false是一样滚动到顶部的，所以你还是用下面的方式滚动回去吧！
        this.$refs.plxTable.pagingScrollTopLeft(scrollTop + 60)
        // 好了是不是感觉虚拟树表格添加节点很简单啦？嘻嘻嘻！其实我并没有改表格代码，
        // 对于这样的功能都可以自己结合表格的方法自行实现！其实ux的树实现道理也是类似的！
      })
    },

    // tree就是数据源表格的数据，
    treeFind(tree, func, row, rowId, children) {
      for (const data of tree) {
        // 这个意思就是如果存在当前节点就返回当前的row
        if (func(data, row, rowId, children)) return data
        // 如果不存在，且存在children子节点就继续遍历
        if (data[this.treeConfig.children]) {
          // 下面这样写是错误的。除非你知道你子节点key值属性名是'children'，不然请根据你的配置表来
          // const res = this.treeFind(data.children, func, row, rowId, children)
          // 你得这样写
          const res = this.treeFind(data[this.treeConfig.children], func, row, rowId, children)
          // 如果执行返回了，就直接返回
          if (res) return res
        }
      }
      return null
    },

    func(data, row, rowId, children) {
      // data就是tree表格数据源的row, 如果跟你点击添加节点的row的roeId一样，你就把你需要添加的数据放到他节点下面！
      if (data[rowId] === row[rowId]) {
        // 如果存在子节点children就直接push
        if (data[this.treeConfig.children]) {
          data[this.treeConfig.children].push(...children)
        } else {
          // 如果不存在子节点，就直接创建子节点
          data[this.treeConfig.children] = children
        }
        return true
      }
      return false
    },

    // 编辑明细
    handleDetail(item) {
      this.getBillDetailDataList()
      this.TargetValue(item.financial_type)
      this.IncomeConfigField(item.financial_type)
      this.FinancialType = item.financial_type
      this.dialogVisible = true
      this.type = 'edit'
    },

    // 删除明细
    handleDeleteCol(index, item) {
      this.recursion(this.detailList, item.id)
      this.$refs.plxTable.reloadData(this.detailList)
    },

    // 删除
    handleDel(row) {
      this.$confirm('是否删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteBillData({
            id: row.id
          }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} financialType
     * @return {*}
     */
    TargetValue(financialType) {
      TargetValue({ financialType }).then(response => {
        if (response.data.res_status_code == 0) {
          this.target_value_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取下拉数据源---字段名
     * @param {*} financialType
     * @return {*}
     */
    IncomeConfigField(financialType) {
      IncomeConfigField({ financialType }).then(response => {
        if (response.data.res_status_code == 0) {
          this.field_name_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleAddBase() {
      this.$prompt('请输入类型', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPattern: /\S/,
        inputErrorMessage: '请输入类型'
      }).then(({ value }) => {
        AddBaseType({
          code_type: 'platform_payment_type',
          name: value,
          value_type: 'int'
        }).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '新增成功'
            })
            // this.getInfo()
            this.TargetValue(0) // 用途重新调用接口
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '取消输入'
        })
      })
    },

    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = Object.assign({}, row)
    },

    handleCellClick(row, column) {
      if (column.property == 'field_name' || column.property == 'rules_type' || column.property == 'target_value') {
        this.$nextTick(() => {
          this.$refs[column.property + row.id] && this.$refs[column.property + row.id].toggleMenu()
        })
      }
    },

    getCurrentTaxrateName(row, prop) {
      const item = this[prop + '_list'] && this[prop + '_list'].filter(item => item.value === row[prop])[0]
      return item ? item.name : ''
    }
  }
}
</script>

