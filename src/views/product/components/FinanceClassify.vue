<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select
            v-trim
            v-model="listQuery.level_1_id"
            clearable
            filterable
            placeholder="一级分类"
            style="width: 200px;"
            class="filter-item"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in classParentList" :key="item.id" :label="item.classification_name" :value="item.id"/>
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.level_2_id"
            clearable
            filterable
            placeholder="二级分类"
            style="width: 200px;"
            class="filter-item"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in classChildList" :key="item.id" :label="item.classification_name" :value="item.id"/>
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.has_code"
            filterable
            placeholder="是否有税收分类编码"
            style="width: 200px;"
            class="filter-item"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in has_code" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.code"
            placeholder="税收分类编码"
            clearable
            filterable
            style="width: 200px;"
            class="filter-item"
            @keyup.enter.native="handleFilter" />
          <el-select
            v-trim
            v-model="listQuery.accrual_type"
            clearable
            filterable
            placeholder="计提方式"
            style="width: 120px;"
            class="filter-item"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in financial_property_value_accrual_type" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>

        </div>
        <div slot="searchButton" class="searchButton" >
          <div>
            <el-button v-waves class="filter-item primary-btn hasIcon-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
          </div>
          <div>
            <el-button v-waves class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleAdd">新增一级分类</el-button>
            <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-download" @click="handleDownload">导出</el-button>
          </div>
        </div>
      </AdvancedSearch>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
      :data="list"
      :height="tableHeight"
      row-key="id"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="财务分类" prop="classification_name" align="left">
        <template slot-scope="scope">
          <span style="display: inline-flex;justify-content: space-between;align-items: center">
            <span>{{ scope.row.classification_name }}</span>
            <i v-if="scope.row.approval_result==1" class="el-icon-success minuscolor" title="已审核并推送nc"></i>
          </span>
        </template>
      </el-table-column>
      <el-table-column label="对应业务分类" prop="classification_name" align="left">
        <template slot-scope="scope">
          <el-popover
            v-if="scope.row.parent_property_id"
            placement="right"
            width="500"
            height="500"
            trigger="click"
            @show="handleGetFinanceClassify(scope.row)">
            <el-table v-loading="financeLoading" :data="financeClassify_list">
              <el-table-column label="业务分类" prop="property_id" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.property_id }}</span>
                </template>
              </el-table-column>
            </el-table>
            <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
            <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" ></i>查看</span>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="商品数" prop="related_goods_num" align="right">
        <template slot-scope="scope">
          <span v-if="scope.row.property_level==1">{{ scope.row.goods_count }}</span>
        </template>
      </el-table-column>
      <el-table-column label="税收分类编码" prop="tax_classification_code" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.tax_classification_code }}</span>
        </template>
      </el-table-column>
      <el-table-column label="税率" prop="tax_rate" align="right">
        <template slot-scope="scope">
          <span v-if="scope.row.tax_rate">{{ scope.row.tax_rate }}%</span>
        </template>
      </el-table-column>
      <el-table-column label="税收分类名" prop="tax_classification_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.tax_classification_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="计提方式" prop="accrual_type_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.accrual_type_name }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item
          v-if="activeTableRow.parent_property_id==0"
          size="mini"
          icon="el-icon-plus"
          @click.native="handleAddChild(activeTableRow)">
          <span>新增二级分类</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item
          :disabled="activeTableRow.approval_result==1?true:false"
          size="mini"
          icon="el-icon-check"
          @click.native="handleCheck(activeTableRow)">
          <span>审核</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="title" :visible.sync="dialogFormVisible" :append-to-body="true" width="30%">
      <el-form ref="ruleForm" :model="formdata" :rules="dynamicRules" label-width="130px" class="demo-ruleForm">
        <el-row>
          <el-col :span="24">
            <el-form-item label="分类" prop="property_value">
              <el-input v-trim v-model="formdata.property_value" placeholder="分类"/>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.parent_property_id" :span="24">
            <el-form-item label="税收分类编码" prop="tax_classification_code">
              <el-input v-trim v-model="formdata.tax_classification_code" placeholder="税收分类编码"/>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.parent_property_id" :span="24">
            <el-form-item label="税率" prop="tax_rate">
              <el-input v-trim v-model="formdata.tax_rate" placeholder="税率">
                <template slot="append">%</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.parent_property_id" :span="24">
            <el-form-item label="税收分类名" prop="tax_classification_name">
              <el-input v-trim v-model="formdata.tax_classification_name" placeholder="税收分类名"/>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.parent_property_id" :span="24">
            <el-form-item label="计提方式" prop="accrual_type">
              <el-select v-trim v-model="formdata.accrual_type" class="w100" filterable placeholder="计提方式">
                <el-option v-for="item in financial_property_value_accrual_type" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>

        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import {
  GetFinancialCategory,
  GetFinancialCategoryListByCondition,
  AddOneLevelFinancialCategory,
  EditOneLevelFinancialCategory,
  AddFinancialCategory,
  EditFinancialCategory,
  DelFinancialCategoryById,
  GetCategoryByFinancialCategory,
  PushFinancialCategoryToNc,
  FinancialCategoryApproval
} from '@/api/product'
import {
  GetBaseDataByCodetypeInt,
  GetBaseData
} from '@/api/common'
import resizableTableMixin from '@/utils/resizableTableMixin'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'FinanceClassify',
  components: {
    Pagination,
    Contextmenu,
    AdvancedSearch
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        has_code: -1
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      type: 'create',
      title: '新增一级分类',
      dialogFormVisible: false,
      financeLoading: false,
      formdata: {},
      rules: {
        property_value: [{
          required: true,
          message: '请填写分类',
          trigger: 'change'
        }],
        tax_classification_code: [{
          required: true,
          message: '请填写税收分类编码',
          trigger: 'change'
        }]

      },
      classParentList: [],
      classChildList: [],
      has_code: [{
        value: 1,
        label: '税收分类编码：有'
      },
      {
        value: 0,
        label: '税收分类编码：无'
      },
      {
        value: -1,
        label: '税收分类编码：全部'
      }
      ],
      financeClassify_list: [],
      financial_property_value_accrual_type: [],
      baseInfo: {}
    }
  },
  computed: {
    dynamicRules() {
      const newRules = {
        ...this.rules,
        tax_classification_code: [{ required: !this.specialCondition, message: '请填写税收分类编码', trigger: 'blur' }],
        tax_rate: [{ required: !this.specialCondition, message: '请填写税率', trigger: 'blur' }],
        tax_classification_name: [{ required: !this.specialCondition, message: '请填写税收分类名', trigger: 'blur' }],
        accrual_type: [{ required: !this.specialCondition, message: '请填写计提方式', trigger: 'change' }]
      }
      // property_value 规则保持不变
      return newRules
    },

    specialCondition() {
      const { property_level, parent_property_id } = this.activeTableRow

      let label = ''
      if (property_level > 0) {
        const parentItem = this.list.find(item => item.id === parent_property_id)
        label = parentItem ? parentItem.property_value : ''
      } else {
        label = this.activeTableRow.property_value
      }

      return this.baseInfo && this.baseInfo.IndirectProcurementCategory && this.baseInfo.IndirectProcurementCategory.map(item => item.value).includes(label)
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    /**
     * @description: 清空查询条件
     * @param {type}
     * @return {type}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    // 获取列表
    getList() {
      this.listLoading = true
      GetFinancialCategoryListByCondition(this.listQuery).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content
          this.total = response.data.res_content.length
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    getChildList() {
      if (this.listQuery.level_1_id === '') return
      GetFinancialCategory({
        parent_id: this.listQuery.level_1_id
      }).then(
        response => {
          if (+response.data.res_status_code === 0) {
            this.classChildList = response.data.res_content
            this.$set(this.listQuery, 'level_2_id', '')
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },

    getInfo() {
      GetFinancialCategory({
        parent_id: 0
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.classChildList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseData({
        codetypes:
          'IndirectProcurementCategory'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseDataByCodetypeInt({
        codetype: 'financial_property_value_accrual_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.financial_property_value_accrual_type = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    sortChange(data) {
      const {
        prop,
        order
      } = data
      if (order === 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order === 'ascending') {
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
      this.formdata = Object.assign({}, {})
      this.dialogFormVisible = true
      this.type = 'create'
      this.title = '新增一级分类'
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },

    handleAddChild() {
      this.formdata = Object.assign({}, {
        parent_property_id: this.activeTableRow.id,
        parent_id: this.activeTableRow.id
      })
      this.dialogFormVisible = true
      this.type = 'create'
      this.title = '新增二级分类'
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },

    // 编辑
    handleEdit() {
      this.formdata = Object.assign({}, this.activeTableRow)
      this.dialogFormVisible = true
      this.type = 'edit'
      if (this.formdata.parent_property_id) {
        this.title = '编辑二级分类'
      } else {
        this.title = '编辑一级分类'
      }
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },

    // 删除
    handleDelete() {
      this.$confirm('是否删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DelFinancialCategoryById(this.activeTableRow).then(response => {
            if (+response.data.res_status_code === 0) {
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

    setAddCategory(data) {
      AddFinancialCategory(data).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.dialogFormVisible = false
          this.getList()
        } else if (+response.data.res_status_code === -10000) {
          this.$confirm(response.data.res_message, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              data.already_notice = 1
              this.setAddCategory(data)
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消操作'
              })
            })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    setEditCategory(data) {
      EditFinancialCategory(data).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.dialogFormVisible = false
          this.getList()
        } else if (+response.data.res_status_code === -10000) {
          this.$confirm(response.data.res_message, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              data.already_notice = 1
              this.setEditCategory(data)
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消操作'
              })
            })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 提交
    submitApply() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          const formdata = Object.assign({}, this.formdata)
          //   区分新增和编辑，一级分类或者二级分类
          //   AddOneLevelFinancialCategory 新增一级分类,
          //   EditOneLevelFinancialCategory 编辑一级分类,
          //   AddFinancialCategory 新增二级分类,
          //   EditFinancialCategory 编辑二级分类,
          formdata.already_notice = 0
          // 判断是对1级分类操作还是2级分类
          if (formdata.parent_property_id) {
            if (this.type == 'create') {
              this.setAddCategory(formdata)
            } else {
              this.setEditCategory(formdata)
            }
          } else {
            if (this.type === 'create') {
              AddOneLevelFinancialCategory(formdata).then(response => {
                if (+response.data.res_status_code === 0) {
                  this.$message({
                    type: 'success',
                    message: '保存成功'
                  })
                  this.dialogFormVisible = false
                  this.getList()
                  this.getInfo()
                } else {
                  this.$message({
                    type: 'error',
                    message: response.data.res_message
                  })
                }
              })
            } else {
              EditOneLevelFinancialCategory(formdata).then(response => {
                if (+response.data.res_status_code === 0) {
                  this.$message({
                    type: 'success',
                    message: '保存成功'
                  })
                  this.dialogFormVisible = false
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
        } else {
          return false
        }
      })
    },

    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    handleDownload() {
      const listQuery = Object.assign({}, this.listQuery)
      listQuery.export = 1
      GetFinancialCategoryListByCondition(listQuery).then(response => {
        if (+response.data.res_status_code === 0) {
          window.open(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleGetFinanceClassify(row) {
      this.financeLoading = true
      GetCategoryByFinancialCategory({
        id: row.id
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.financeLoading = false
          this.financeClassify_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleCheck() {
      this.$confirm('确认审核通过并推送NC?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          FinancialCategoryApproval({
            id: this.activeTableRow.id,
            approval_result: 1
          }).then(
            response => {
              if (+response.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '审核成功'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            }
          )
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    handlePushNc() {
      this.$confirm('确认推送NC?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          PushFinancialCategoryToNc({
            id: this.activeTableRow.id
          }).then(
            response => {
              if (+response.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '推送成功'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            }
          )
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    }

  }
}

</script>

<style lang="scss" scope>
  .finance-wrapper {
    padding-top: 10px;
    padding-bottom: 150px;
  }

</style>
