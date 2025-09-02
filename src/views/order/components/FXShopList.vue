<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable placeholder="请选择仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouseNoList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.brand_name" clearable filterable placeholder="请选择品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brand_list" :key="item" :label="item" :value="item"/>
      </el-select>
      <el-input v-trim v-model="listQuery.goods_no" placeholder="请输入商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="请输入商品名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleImport">
        <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入商品库存
      </el-button>
      <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button> -->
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
      @sort-change="sortChange"
      @row-dblclick="handleGetOrderList">
      <el-table-column label="商品编码" prop="goods_no" align="left" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌" prop="brand_name" align="left" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="条形码" prop="barcode" align="left" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.barcode }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库" prop="warehouse_name" align="left" width="120">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品价格" prop="price" align="right" width="120">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.price) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="箱规" prop="quantity" align="left" width="120">
        <template slot-scope="scope">
          <span>{{ scope.row.quantity }}</span>
        </template>
      </el-table-column>
      <el-table-column label="可发库存" prop="avaliable_num" align="right" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.avaliable_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="占用库存" prop="order_num" align="right" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.order_num }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu" :offset-y="30">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 编辑商品 -->
    <el-dialog :title="titleType == 'edit' ? '修改商品' : '新增商品'" :visible.sync="dialogVisible" :append-to-body="true" width="800px">
      <el-form v-loading="dialogLoading" ref="ruleForm" :model="ruleForm" :rules="rules" class="ruleForm" label-position="right">
        <el-form-item label="商品编码" prop="goods_no" label-width="80px">
          <el-input
            v-trim
            v-model="ruleForm.goods_no"
            placeholder="请输入商品编码"
            disabled/>
        </el-form-item>
        <el-form-item label="仓库" prop="warehouse_name" label-width="80px">
          <el-input
            v-trim
            v-model="ruleForm.warehouse_name"
            placeholder="请输入仓库"
            disabled/>
        </el-form-item>
        <el-form-item label="占用库存" prop="order_num" label-width="80px">
          <el-input
            v-trim
            v-model="ruleForm.order_num"
            placeholder="请输入占用库存"
            disabled/>
        </el-form-item>
        <el-form-item label="商品名称" prop="goods_name" label-width="80px">
          <el-input
            v-trim
            v-model="ruleForm.goods_name"
            placeholder="请输入商品名称"
            disabled/>
        </el-form-item>
        <el-form-item label="箱规" prop="quantity" label-width="80px">
          <el-input
            v-trim
            v-model="ruleForm.quantity"
            placeholder="请输入箱规"/>
        </el-form-item>
        <el-form-item label="商品价格" prop="price" label-width="80px">
          <el-input
            v-trim
            v-model="ruleForm.price"
            placeholder="请输入商品价格"/>
        </el-form-item>
        <el-form-item label="可发库存" prop="avaliable_num" label-width="80px">
          <el-input
            v-trim
            v-model="ruleForm.avaliable_num"
            placeholder="请输入可发库存"
            disabled/>
        </el-form-item>
        <el-form-item label="调整库存" prop="adjust_num" label-width="80px">
          <el-input
            v-trim
            v-model="ruleForm.adjust_num"
            placeholder="请输入调整库存"/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">提交</el-button>
      </span>
    </el-dialog>
    <!-- 导入 -->
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" title="导入商品库存">
      <el-form ref="send" :model="formdata" :rules="formRules" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <!-- <el-form-item label="选择仓库" prop="warehouse_no">
          <el-select v-trim v-model='formdata.warehouse_no' clearable filterable placeholder='请选择仓库' style="width: 200px;" class="filter-item">
            <el-option v-for="item in warehouseNoList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
            </el-option>
          </el-select>
        </el-form-item> -->
        <el-form-item label="上传文件">
          <UploadFile v-if="dialogUploadVisible" id="logo" :files="formdata.file_path" :accepted-files="'.xlsx,'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
    <!-- 双击查看订单 -->
    <el-dialog :visible.sync="dialogOrderVisible" :append-to-body="true" title="订单详情" width="800px">
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="tableKey"
        :data="orderlist"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        height="400"
        header-cell-class-name="headerstyle"
        @row-contextmenu="openMenu"
        @row-click="openMenu"
        @sort-change="sortChange">
        <el-table-column label="原始单号" align="left" width="180" fixed>
          <template slot-scope="scope">
            <span>{{ scope.row.trade_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="数量" align="right" width="130">
          <template slot-scope="scope">
            <div>{{ scope.row.num }}</div>
          </template>
        </el-table-column>
        <el-table-column label="客户网名" align="left" width="280">
          <template slot-scope="scope">
            <div>{{ scope.row.buyer_nick }}</div>
          </template>
        </el-table-column>
        <el-table-column label="下单人" align="left" width="150">
          <template slot-scope="scope">
            <div>{{ scope.row.create_user_name }}</div>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="ordertotal>0" :total="ordertotal" :page.sync="orderListQuery.page_no" :limit.sync="orderListQuery.page_size" @pagination="getOrderList" />
      <span v-if="this.titleType !== 'detail'" slot="footer" class="dialog-footer">
        <el-button @click="dialogOrderVisible = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { GetManualStockList, GetManualOrderWarehouse, GetManualOrderBrand, ImportManualStock, EditManualStock, GetManualStockDetail } from '@/api/order'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
export default {
  name: 'DistributorManage',
  components: { Pagination, Contextmenu, UploadFile },
  directives: { waves },
  props: {
    tableHeight: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      tableKey: 0,
      tableKey1: 1,
      total: 0,
      total1: 0,
      ordertotal: 0,
      listLoading: true, // 加载loading
      listLoading1: true,
      listOrderLoading: true,
      dialogLoading: true, // 新增/编辑分销商loading
      titleType: 'create',
      dialogVisible: false,
      dialogOrderVisible: false,
      exampleFile: process.env.BASE_Download_API + 'Templates/FXShopTemplate.xlsx',
      dialogUploadVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      orderListQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      orderlist: [],
      activeTableRow: {},
      shop_type_list: [
        { label: '淘宝', value: '01' },
        { label: '天猫', value: '02' }
      ],
      shop_no_list: [], // 分销商平台list
      warehouseNoList: [], // 仓库list
      brand_list: [], // 品牌下拉
      ruleForm: {},
      rules: {
        warehouse_no: [{ required: true, message: '请输入客户网名', trigger: 'change' }]
      },
      formRules: {
        warehouse_no: [{ required: true, message: '请选择仓库', trigger: 'change' }]
      },
      formdata: {},
      nickname: '12312321'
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
    amountFormat,
    // 获取列表
    getList() {
      this.listLoading = true
      GetManualStockList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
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
    getInfo() {
      // 仓库下拉
      GetManualOrderWarehouse().then(response => {
        if (response.data.res_status_code == 0) {
          const content = response.data.res_content
          this.warehouseNoList = content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 品牌下拉
      GetManualOrderBrand().then(response => {
        if (response.data.res_status_code == 0) {
          this.brand_list = response.data.res_content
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 修改商品
    handleEdit(row) {
      this.dialogVisible = true
      this.dialogLoading = true
      this.titleType = 'edit'
      this.$nextTick(() => {
        this.ruleForm = row
        this.$set(this.ruleForm, 'action_code', 2) // 编辑code
        this.dialogLoading = false
      })
    },
    getOrderList() {
      GetManualStockDetail(this.orderListQuery).then(response => {
        this.listOrderLoading = false
        if (response.data.res_status_code == 0) {
          this.orderlist = response.data.res_content.data_list
          this.ordertotal = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 订单详情
    handleGetOrderList(row, column, event) {
      this.listOrderLoading = true
      this.dialogOrderVisible = true
      this.orderListQuery.goods_no = row.goods_no
      this.orderListQuery.warehouse_no = row.warehouse_no
      this.getOrderList()
    },
    handleSubmit() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          EditManualStock(this.ruleForm).then(response => {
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
        } else {
          return false
        }
      })
    },
    // handleDownload() {
    //   GetManualStockList({ ...this.listQuery, export_excel: 1 }).then(response => {
    //     if (response.data.res_status_code == 0) {
    //       setTimeout(window.open(response.data.res_content), 500);
    //     } else {
    //       this.$message({
    //         type: "error",
    //         message: response.data.res_message
    //       });
    //     }
    //   });
    // },
    handleImport() {
      this.dialogUploadVisible = true
      this.$set(this.formdata, 'file_path', '')
    },
    changeFile(i) {
      this.formdata.file_path = i
    },
    submitFile() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          ImportManualStock(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
              this.getInfo()
              this.getList()
              this.dialogUploadVisible = false
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    //! 列表删除
    handleDelete(row) {
      this.$confirm('是否删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          EditManualStock({
            action_code: -1, // 删除
            id: row.id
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
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    }
  }
}
</script>

<style lang="scss" scoped>
a {
  text-decoration: underline;
}
</style>
