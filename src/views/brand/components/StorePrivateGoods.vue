<template>
  <div>
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.goods_no" clearable filterable placeholder="请输入商品编码" class="filter-item" style="width: 200px" @clear="handleFilter" @change="handleFilter" @keyup.enter.native="handleFilter"/>
      <el-select
        v-trim
        v-model="listQuery.shop_no"
        clearable
        filterable
        placeholder="店铺"
        style="width: 200px"
        class="filter-item"
        @change="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="linkTo">新增</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      border
      :height="height"
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="商品编码" width="100" prop="goods_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺编号" width="100" prop="shop_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺名" prop="shop_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" width="150" prop="create_user_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="创建时间" width="150" prop="create_time" align="left"/>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-tickets">
          <Log :id="activeTableRow.id" title="查看日志" show-type="text" type="private_shop_goods_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination
      v-if="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList" />
    <el-dialog :title="status=='0'?'新增':'修改'" :visible.sync="dialogFormVisible" :close-on-click-modal="false" :append-to-body="true" width="500px">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="100px">
        <el-form-item label="商品名称" prop="goods_no">
          <el-select
            v-trim
            v-model="formdata.goods_no"
            :remote-method="remoteMethod"
            :loading="selectLoading"
            clearable
            remote
            filterable
            placeholder="请输入商品名称/编码"
            class="filter-item"
            style="width: 100%"
            @clear="clearList">
            <el-option v-for="item in goodsList" :key="item.goods_no + item.goods_name" :label="'【'+item.goods_no+'】'+ item.goods_name" :value="item.goods_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="店铺" prop="shop_no">
          <el-select v-trim v-model="formdata.shop_no" clearable filterable style="width:100%" placeholder="选择店铺">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :loading="btnLoading" type="primary" @click="submitApply()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { QueryPrivateGoods, QueryGoods, AddPrivateGoodsByShop, DeletePrivateGoods } from '@/api/brand'
import { GetShopList, GetBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import Log from '@/components/Log'
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'StorePrivateGoods',
  components: { Pagination, Contextmenu, Log },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      selectLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        goods_no: ''
      }, // 搜索条件
      list: [],
      goodsList: [],
      shopList: [],
      dialogFormVisible: false,
      formdata: {
        goods_no: '',
        shop_no: ''
      },
      rules: {
        goods_no: [
          { required: true, message: '请输入商品名称/编码', trigger: 'change' }
        ],
        shop_no: [{ required: true, message: '请选择店铺', trigger: 'change' }]
      },
      btnLoading: false,
      status: 0 // 0新增，1修改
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
    parseTime(row, column) {
      if (column.property == 'create_time') return parseTime(row.create_time)
    },
    getInfo() {
      GetShopList().then((res) => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      QueryPrivateGoods(this.listQuery).then((res) => {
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
    // 商品模糊查询
    remoteMethod(query) {
      if (query !== '') {
        this.selectLoading = true
        QueryGoods({ keyword: query, page_size: 50 }).then((res) => {
          if (res.data.res_status_code == 0) {
            this.selectLoading = false
            this.goodsList = res.data.res_content.data_list
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.goodsList = []
        this.listQuery.goods_no = ''
      }
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 新增
    linkTo() {
      this.dialogFormVisible = true
      this.status = 0
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
        this.goodsList = []
        this.formdata = {
          goods_no: '',
          goods_name: ''
        }
      })
    },
    // 修改
    handleEdit(row) {
      this.formdata = Object.assign({}, row)
      const list = []
      const goods = { goods_name: row.goods_name, goods_no: row.goods_no }
      list.push(goods)
      this.goodsList = list
      this.dialogFormVisible = true
      this.status = 1
    },
    // 清空列表
    clearList() {
      this.goodsList = []
    },
    // 新增确认
    submitApply() {
      this.$refs['send'].validate((valid) => {
        if (valid) {
          this.btnLoading = true
          AddPrivateGoodsByShop(this.formdata).then((res) => {
            this.btnLoading = false
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功！'
              })
              this.getList()
              this.dialogFormVisible = false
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
    handleDelete(row) {
      this.$confirm('确定删除该条数据吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeletePrivateGoods(row).then((res) => {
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
        })
        .catch(() => {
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
