<template>
  <div class="finance-wrapper">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.level_1_id" clearable filterable placeholder="一级分类" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in classParentList" :key="item.id" :label="item.classification_name" :value="item.id"/>
      </el-select>
      <el-select v-trim v-model="listQuery.level_2_id" clearable filterable placeholder="二级分类" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in classChildList" :key="item.id" :label="item.classification_name" :value="item.id"/>
      </el-select>
      <el-select v-trim v-model="listQuery.is_approval_number" clearable filterable placeholder="需批文" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in approvalNumberList" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增一级分类</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
      :data="list"
      :height="height"
      row-key="id"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="业务分类" prop="classification_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.classification_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品数" prop="related_goods_num" align="right">
        <template slot-scope="scope">
          <el-link :disabled="scope.row.related_goods_num?false:true" :href="'#/product/brandFiles?level_1_id='+scope.row.parent_id+'&level_2_id='+scope.row.id">
            <span style="text-decoration: underline;color:#4D939F;">{{ scope.row.related_goods_num }}</span>
          </el-link>
        </template>
      </el-table-column>
      <el-table-column label="对应财务分类" prop="finance_property_value" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.finance_property_value }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否需要批文" prop="is_approval_number" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.is_approval_number === 0">否</span>
          <span v-if="scope.row.is_approval_number === 1">是</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.parent_id==0" size="mini" icon="el-icon-plus" @click.native="handleAddChild(activeTableRow)">
          <span>新增二级分类</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.related_goods_num>0||(activeTableRow.children&&activeTableRow.children.length>0)?true:false" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="title" :visible.sync="dialogFormVisible" :append-to-body="true" width="30%">
      <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="130px" class="demo-ruleForm">
        <el-row>
          <el-col :span="24">
            <el-form-item label="业务分类" prop="property_value">
              <el-input v-trim v-model="formdata.property_value" placeholder="分类"/>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.parent_id" :span="24">
            <el-form-item label="财务一级分类" prop="finance_level_1_property_id">
              <el-select v-trim v-model="formdata.finance_level_1_property_id" filterable placeholder="财务一级分类" style="width: 100%;" @change="getFinaceChildList">
                <el-option v-for="item in classFinanceParentList" :key="item.id" :label="item.classification_name" :value="item.id"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.parent_id" :span="24">
            <el-form-item label="财务二级分类" prop="finance_property_id">
              <el-select v-trim v-model="formdata.finance_property_id" clearable filterable placeholder="财务二级分类" style="width: 100%;">
                <el-option v-for="item in classFinanceChildList" :key="item.id" :label="item.classification_name" :value="item.id"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.parent_id" :span="24">
            <el-form-item label="是否需要批文" prop="is_approval_number">
              <el-select v-trim v-model="formdata.is_approval_number" clearable filterable placeholder="是否需要批文" style="width: 100%;">
                <el-option v-for="item in approvalNumberList" :key="item.value" :label="item.label" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.parent_id" :span="24">
            <el-form-item label="旺店通货品编码" prop="releted_goods">
              <el-input v-trim :rows="5" v-model="formdata.releted_goods" type="textarea" placeholder="关联旺店通的货品编号，可批量添加，中间以英文逗号隔开，如AA001,AA002"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>
    <!-- <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->
  </div>
</template>
<script>
import {
  GetStair,
  GetSecond,
  GetCategoryListByCondition,
  AddOneLevelCategory,
  EditOneLevelCategory,
  AddCategory,
  EditCategory,
  DelClassificationById,
  GetFinancialCategory
} from '@/api/product'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'BusinessClassify',
  components: { Pagination, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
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
      approvalNumberList: [
        { label: '否', value: 0 },
        { label: '是', value: 1 }
      ],
      formdata: {
        is_approval_number: 1
      },
      rules: {
        property_value: [
          { required: true, message: '请填写业务分类', trigger: 'blur' }
        ],
        finance_level_1_property_id: [
          { required: true, message: '请选择财务分类', trigger: 'change' }
        ],
        finance_property_id: [
          { required: true, message: '请选择财务分类', trigger: 'change' }
        ],

        is_approval_number: [
          { required: true, message: '请选择是否需要批文', trigger: 'change' }
        ]

      },
      classParentList: [],
      classChildList: [],
      has_code: [
        { value: 1, label: '税收分类编码：有' },
        { value: 0, label: '税收分类编码：无' },
        { value: -1, label: '税收分类编码：全部' }
      ],
      classFinanceParentList: [],
      classFinanceChildList: []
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
    // 获取列表
    getList() {
      this.listLoading = true
      GetCategoryListByCondition(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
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
    // getChildList() {
    //   if(this.listQuery.level_1_id == "") return;
    //   GetSecond({ parent_id: this.listQuery.level_1_id }).then(response => {
    //     if (response.data.res_status_code == 0) {
    //       this.classChildList = response.data.res_content;
    //       this.$set(this.listQuery,"level_2_id",'');
    //     } else {
    //       this.$message({
    //         type: "error",
    //         message: response.data.res_message
    //       });
    //     }
    //   });
    // },
    getFinaceChildList() {
      if (this.formdata.finance_level_1_property_id == '') return
      GetFinancialCategory({ parent_id: this.formdata.finance_level_1_property_id }).then(response => {
        if (response.data.res_status_code == 0) {
          this.classFinanceChildList = response.data.res_content
          this.$set(this.formdata, 'finance_property_id', '')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetStair().then(response => {
        if (response.data.res_status_code == 0) {
          this.classParentList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetSecond({ parent_id: this.listQuery.level_1_id }).then(response => {
        if (response.data.res_status_code == 0) {
          this.classChildList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetFinancialCategory({ parent_id: 0 }).then(response => {
        if (response.data.res_status_code == 0) {
          this.classFinanceParentList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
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
      this.formdata = Object.assign({}, {})
      this.dialogFormVisible = true
      this.type = 'create'
      this.title = '新增一级分类'
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },
    handleAddChild() {
      this.formdata = Object.assign({}, { parent_id: this.activeTableRow.id })
      // 默认展示需要批文
      this.formdata.is_approval_number = 1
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
      if (this.formdata.parent_id) {
        this.title = '编辑二级分类'
        GetFinancialCategory({ parent_id: this.activeTableRow.finance_level_1_property_id }).then(response => {
          if (response.data.res_status_code == 0) {
            this.classFinanceChildList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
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
          DelClassificationById(this.activeTableRow).then(response => {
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
    setAddCategory(data) {
      AddCategory(data).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.dialogFormVisible = false
          this.getList()
        } else if (response.data.res_status_code == -10000) {
          this.$confirm(response.data.res_message, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            data.already_notice = 1
            this.setAddCategory(data)
          }).catch(() => {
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
      EditCategory(data).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.dialogFormVisible = false
          this.getList()
        } else if (response.data.res_status_code == -10000) {
          this.$confirm(response.data.res_message, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            data.already_notice = 1
            this.setEditCategory(data)
          }).catch(() => {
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
          //   AddOneLevelCategory 新增一级分类,
          //   EditOneLevelCategory 编辑一级分类,
          //   AddCategory 新增二级分类,
          //   EditCategory 编辑二级分类,
          formdata.already_notice = 0
          // 判断是对1级分类操作还是2级分类
          if (formdata.parent_id) {
            if (this.type == 'create') {
              this.setAddCategory(formdata)
            } else {
              this.setEditCategory(formdata)
            }
          } else {
            if (this.type == 'create') {
              AddOneLevelCategory(formdata).then(response => {
                if (response.data.res_status_code == 0) {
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
              EditOneLevelCategory(formdata).then(response => {
                if (response.data.res_status_code == 0) {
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
      GetCategoryListByCondition(listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scope>
.finance-wrapper{
  padding-bottom: 150px;
}
</style>
