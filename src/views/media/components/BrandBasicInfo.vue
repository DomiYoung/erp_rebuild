<template>
  <div>
    <div class="filter-container flex_between_center">
      <div>
        <el-select v-trim v-model="listQuery.brand_code" clearable filterable placeholder="品牌/计划名" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
        </el-select>
        <el-input v-trim v-model="listQuery.skin_type" placeholder="肤质" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-select v-trim v-model="listQuery.price_level" clearable filterable placeholder="价位" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option
            v-for="item in optionPrice"
            :key="item.value"
            :label="item.label"
            :value="item.value"/>
        </el-select>
        <el-select v-trim v-model="listQuery.type" clearable filterable placeholder="彩妆/护肤/个护" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option value="彩妆">彩妆</el-option>
          <el-option value="护肤">护肤</el-option>
          <el-option value="个护">个护</el-option>
        </el-select>
        <el-button v-waves class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
      </div>
      <el-button v-waves class="filter-item primary-btn" round type="primary" icon="el-icon-plus" @click="handleAddBtn">新增</el-button>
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
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="品牌/计划名" sortable="custom" width="180" prop="brand_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="肤质" sortable="custom" width="240" prop="skin_type" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.skin_type }}</span>
        </template>
      </el-table-column>
      <el-table-column label="价位" sortable="custom" width="120" prop="price_level" align="center">
        <template slot-scope="scope">
          <el-rate v-trim :max="3" :texts="textRate" v-model="scope.row.price_level" disabled text-color="#ff9900" show-text/>
        </template>
      </el-table-column>
      <el-table-column label="彩妆/护肤/个护" width="120" sortable="custom" prop="type" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.type }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="操作" fixed="left" align="center" width="250" class-name="small-padding ">
                <template slot-scope="scope">
                    <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleEditBtn(scope.row)">编辑</el-button>
                    <el-button type="danger" size="mini" icon="el-icon-delete" @click="handleDeleteBtn(scope.row)">删除</el-button>
                </template>
            </el-table-column> -->
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEditBtn(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDeleteBtn(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 新增和编辑的模态框 -->
    <el-dialog
      :title="title"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      width="600px"
    >
      <el-form ref="ruleForm" :model="ruleForm" :rules="rules" class="ruleForm" label-position="right" label-width="120px">
        <el-form-item label="品牌" prop="brand_code">
          <el-select v-trim :disabled="flag" v-model="ruleForm.brand_code" clearable filterable placeholder="请选择" style="width:100%;">
            <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
          </el-select>
        </el-form-item>
        <el-form-item label="肤质" prop="skin_type">
          <el-input v-trim :rows="3" v-model="ruleForm.skin_type" type="textarea" />
        </el-form-item>
        <el-form-item label="价位" prop="price_level">
          <el-rate v-trim :max="3" :texts="textRate" v-model="ruleForm.price_level" text-color="#ff9900" show-text/>
        </el-form-item>
        <el-form-item label="彩妆/护肤/个护" prop="type">
          <el-select v-trim v-model="ruleForm.type" clearable filterable placeholder="请选择" style="width:100%;">
            <el-option value="彩妆">彩妆</el-option>
            <el-option value="护肤">护肤</el-option>
            <el-option value="个护">个护</el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleDiaSure">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { GetBrandBaseInfo, UpdateBrandBaseInfo } from '@/api/media'
import { GetInternalBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'BrandBasicInfo',
  components: { Pagination, Contextmenu },
  directives: { waves },
  mixins: [resizableTableMixin],
  data() {
    return {
      tableHeight: 0, // 初始高度
      activeTableRow: {},
      brandList: [],
      optionPrice: [
        {
          label: '低',
          value: '1'
        },
        {
          label: '中',
          value: '2'
        },
        {
          label: '高',
          value: '3'
        }
      ],
      textRate: ['低', '中', '高'], // 星星的辅助文字
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      list: [],
      // 新增编辑
      dialogVisible: false,
      flag: false,
      title: '',
      titleName: null,
      ruleForm: {
        id: null,
        brand_code: '', // 品牌名
        skin_type: '', // 肤质
        price_level: null, // 价位
        type: null // 彩妆
      },
      rules: {
        brand_code: [
          { required: true, message: '请填写品牌名称', trigger: 'change' }
        ]
      }
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },

  methods: {

    // 获取品牌列表
    getInfo() {
      GetInternalBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      GetBrandBaseInfo(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 排序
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
    // 新增
    handleAddBtn() {
      this.title = '新增'
      this.flag = false
      this.titleName = 0
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields() // 打开之前清空一次
        this.ruleForm.id = 0
      })
    },
    // 编辑
    handleEditBtn(row) {
      const rowData = Object.assign({}, row)
      this.title = '编辑'
      this.flag = true
      this.titleName = 1
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields() // 打开之前清空一次
        this.ruleForm.id = rowData.id
        this.ruleForm.brand_code = rowData.brand_code
        this.ruleForm.skin_type = rowData.skin_type
        this.ruleForm.price_level = Number(rowData.price_level)
        this.ruleForm.type = rowData.type
      })
    },
    // 新增编辑确定按钮
    handleDiaSure() {
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          UpdateBrandBaseInfo({ ...this.ruleForm }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.dialogVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 删除
    handleDeleteBtn(row) {
      this.$confirm('是否删除该条数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        UpdateBrandBaseInfo({
          id: row.id,
          action_code: -5
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '删除成功！'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
<style scoped>
    .ruleForm .el-rate{
        line-height:2;
    }
</style>
