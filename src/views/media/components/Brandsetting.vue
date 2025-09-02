<template>
  <div class="redParamsSet">
    <!-- 功能栏 -->
    <div class="filter-container flex_between_center">
      <div>
        <el-input
          v-trim
          v-model="brand_code"
          placeholder="品牌编号"
          clearable
          filterable
          style="width: 200px;"
          class="filter-item"
          @keyup.enter.native="handleFilter"
        />
        <el-input
          v-trim
          v-model="brand_name"
          placeholder="品牌名称"
          clearable
          filterable
          style="width: 200px;"
          class="filter-item"
          @keyup.enter.native="handleFilter"
        />
        <el-button
          v-waves
          class="filter-item primary-btn"
          type="primary"
          icon="el-icon-search"
          @click="handleFilter"
        />
      </div>
      <el-button
        v-waves
        class="filter-item primary-btn"
        type="primary"
        round
        icon="el-icon-plus"
        @click.native="handleEditBtn(activeTableRow)"
      >新增</el-button
      >
    </div>
    <!-- 主列表 -->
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
      style="width:100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange"
    >
      <el-table-column
        sortable="custom"
        prop="brand_code"
        fixed="left"
        label="品牌编号"
      >
        <template slot-scope="scope">
          <div>
            {{ scope.row.brand_code }}
          </div>
        </template>
      </el-table-column>
      <el-table-column
        fixed="left"
        sortable="custom"
        prop="brand_name"
        label="品牌名称"
      >
        <template slot-scope="scope">
          <div>
            {{ scope.row.brand_name }}
          </div>
        </template>
      </el-table-column>
      <el-table-column
        fixed="left"
        sortable="custom"
        prop="create_user_name"
        label="创建人"
      >
        <template slot-scope="scope" height="150">
          <div>
            {{ scope.row.create_user_name }}
          </div>
        </template>
      </el-table-column>
      <el-table-column
        :formatter="parseTime"
        fixed="left"
        sortable="custom"
        prop="create_time"
        label="创建时间"
      />
      <el-table-column
        fixed="left"
        sortable="custom"
        prop="update_user_name"
        label="更新人"
      >
        <template slot-scope="scope">
          <div>
            {{ scope.row.update_user_name }}
          </div>
        </template>
      </el-table-column>
      <el-table-column
        :formatter="parseTime"
        fixed="left"
        sortable="custom"
        prop="update_time"
        label="更新时间"
      />
    </el-table>
    <!-- 右击组件Contextmenu -->
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="neweditorBtn(activeTableRow)"
        >
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
          @click.native="deleteBtn(activeTableRow)"
        >
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 新增弹窗 -->
    <BrandAddition ref="BrandAddition" @brandHandle="brandHandleHandle"/>
    <!-- 编辑弹窗 -->
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="editpopup"
      :append-to-body="true"
      title="编辑"
      width="443px"
    >
      <el-form ref="send" label-position="left" label-width="120px">
        <el-form-item label="品牌编码">
          <el-input
            v-trim
            v-model="Editbrandcode"
            :disabled="true"
            style="margin-left:-40px"
            placeholder="品牌编码"
          />
        </el-form-item>
        <span style="margin-left:-9px">
          <span style="color:red">* </span>
          <span style="font-weight:bold;">品牌名称</span>
          <span
            class="inputwight"
          ><el-input v-trim v-model="editbrandname"/></span>
        </span>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="editpopup = false">取消</el-button>
        <el-button
          type="primary"
          @click="editsave(activeTableRow)"
        >保存</el-button
        >
      </div>
    </el-dialog>
    <!-- 删除弹出框删除  -->
    <el-dialog
      v-show="status_code == true"
      :close-on-click-modal="false"
      :visible.sync="deletedialogFormVisible"
      :append-to-body="true"
      title="确认删除"
      width="443px"
    >
      <div slot="footer" class="dialog-footer">
        <el-button @click="deletedialogFormVisible = false">取消</el-button>
        <el-button
          type="primary"
          @click="deletahandleSure(activeTableRow)"
        >确定</el-button
        >
      </div>
    </el-dialog>
    <!-- 删除弹出框合并  -->
    <el-dialog
      v-show="status_code == false"
      :close-on-click-modal="false"
      :visible.sync="deletedialogFormVisibletwo"
      :append-to-body="true"
      title="确认合并"
      width="443px"
    >
      <el-form ref="send" label-position="left" label-width="120px">
        <h4>
          此品牌已在广告系统使用，如需合并，请输入合并品牌编号
          <span style="color:red">*</span>
        </h4>
        <el-input v-trim v-model="deletabrandname" height="38px"/>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="deletedialogFormVisibletwo = false">取消</el-button>
        <el-button
          type="primary"
          @click="deletahandleSuretwo(activeTableRow)"
        >确定</el-button
        >
      </div>
    </el-dialog>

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
  getBrandinformationlist, // 获取品牌信息列表(分页)
  postBrandcodemerging, // 品牌编码合并
  postKeepbrandinformation, // 保存品牌信息
  postModifybrandinformation, // 修改品牌信息
  postDeletebrandinformation, // 删除品牌信息
  getBrandcodemergestatus // 获取品牌编码是否合并状态
} from '@/api/media'
import waves from '@/directive/waves'
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination'
import Contextmenu from '@/components/Contextmenu'
import BrandAddition from '@/components/BrandAddition'
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'Brandsetting',
  directives: {
    waves
  },
  components: {
    Pagination,
    Contextmenu,
    waves,
    BrandAddition
  },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      total: 0,
      tableKey: 0,
      brand_code: '',
      brand_name: '',
      bugetType: 'create',
      activeTableRow: {},
      drawer: false,
      visible: false,
      deletedialogFormVisible: false,
      deletedialogFormVisibletwo: false,
      editpopup: false,
      deletabrandname: '', // 合并品牌名称
      newbrandname: '', // 新增品牌名称
      Deleteparameter: '', // 删除状态码接口参数
      status_code: '', // 删除状态码
      deparameter: '',
      deparametertwo: '',
      editbrandname: '',
      Editbrandcode: ''
    }
  },
  created() {
    this.getList()
  },

  methods: {
    parseTime(row, column) {
      if (column.property == 'create_time') return parseTime(row.create_time)
      if (column.property == 'update_time') return parseTime(row.update_time)
    },
    // 列表数据
    getList() {
      this.listLoading = true
      const params = Object.assign({}, this.listQuery)
      getBrandinformationlist(this.listQuery).then(res => {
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

    // 弹框
    handleEdit(row) {
      // this.listLoading = true;
      this.bugetType = 'create'
      this.$refs.PromotionBudgets.handleVisible()
    },
    // 搜索按钮
    handleFilter() {
      this.listLoading = true
      this.listQuery = {
        brand_code: this.brand_code,
        brand_name: this.brand_name,
        page_size: 50,
        page_no: 1
      }
      this.getList()
    },
    sortChange(data) {
      const { prop, order } = data
      console.log(data, order)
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 新增
    handleEditBtn() {
      this.$refs.BrandAddition.openDialog()
    },
    // 关闭
    brandHandleHandle() {
      this.getList()
    },
    // 编辑  修改
    neweditorBtn(obj) {
      this.editpopup = true
      this.Editbrandcode = obj.brand_code
      this.editbrandname = obj.brand_name
    },
    // 编辑保存
    editsave(obj) {
      this.listLoading = true
      var lo = {
        id: obj.id,
        brand_code: obj.brand_code,
        brand_name: this.editbrandname
      }
      postModifybrandinformation(lo).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '编辑成功！'
          })
          this.getList()
          this.editbrandname = ''
          this.editpopup = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
          this.getList()
          this.editpopup = false
        }
      })
    },
    // 删除
    deletahandleSure(obj) {
      postDeletebrandinformation(obj).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '删除成功！'
          })
          this.getList()
          this.deletedialogFormVisible = false
        } else {
          this.$message({
            type: 'error',
            message: '删除失败！'
          })
        }
      })
    },
    // 合并
    deletahandleSuretwo(obj) {
      this.deparametertwo = {
        brand_code: obj.brand_code,
        change_brand_code: this.deletabrandname
      }
      postBrandcodemerging(this.deparametertwo).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '合并成功！'
          })
          this.getList()
          this.deletedialogFormVisibletwo = false
        } else {
          this.$message({
            type: 'error',
            message: '合并失败！'
          })
        }
      })
    },
    // 右击删除按钮
    deleteBtn(obj) {
      this.Deleteparameter = {
        brand_code: obj.brand_code
      }
      getBrandcodemergestatus(this.Deleteparameter).then(res => {
        this.status_code = res.data.res_content.delete_state
        if (this.status_code == true) {
          this.deletedialogFormVisible = true
        } else {
          this.deletedialogFormVisibletwo = true
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.el-button + .newlyadded {
  float: right;
}
/deep/ .inputwight .el-input__inner {
  width: 283px;
  float: left;
  margin-top: -38px;
  margin-left: 81px;
}
</style>
