<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable multiple placeholder="选择仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouse_list" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker
        v-trim
        v-model="value1"
        type="daterange"
        unlink-panels
        value-format="yyyy-MM-dd"
        range-separator="至"
        style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;"
        start-placeholder="价格生效时间始"
        end-placeholder="价格生效时间止"/>
      <el-date-picker
        v-trim
        v-model="value2"
        type="daterange"
        unlink-panels
        value-format="yyyy-MM-dd"
        range-separator="至"
        style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;"
        start-placeholder="价格失效时间始"
        end-placeholder="价格失效时间止"/>
      <el-select v-trim v-model="listQuery.activity_state" clearable filterable placeholder="活动状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in activity_state" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="linkTo">新增</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleOpen">
      <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :row-class-name="tableRowClassName"
      :height="height"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="店铺名称" sortable="custom" prop="shop_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品编码" width="100" sortable="custom" prop="goods_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" width="480" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="100" prop="activity_state" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.activity_state==1" type="primary">未生效</el-tag>
          <el-tag v-if="scope.row.activity_state==2" type="success">活动中</el-tag>
          <el-tag v-if="scope.row.activity_state==3" type="info">已失效</el-tag>
          <el-tag v-if="scope.row.activity_state==4" type="primary">已删除</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="仓库名称" sortable="custom" prop="warehouse_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺价格" width="100" sortable="custom" prop="price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="价格类型" width="100" sortable="custom" prop="price_type" align="center">
        <template slot-scope="scope">
          <span>{{ changeType(scope.row.price_type) }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="价格生效时间" sortable="custom" prop="start_date_time" align="center"/>
      <el-table-column :formatter="parseTime" label="价格失效时间" sortable="custom" prop="end_date_time" align="center"/>
      <el-table-column :formatter="parseTime" label="维护时间" sortable="custom" prop="last_update_time" align="center"/>
      <!-- <el-table-column label="操作" fixed="left" align="center" width="180" class-name="small-padding ">
                <template slot-scope="scope">
                    <div v-if="scope.row.deleted==0">

                        <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleEdit(scope.row)">修改</el-button>
                        <el-button type="danger" size="mini" icon="el-icon-delete" @click="handleDelete(scope.row)">删除</el-button>
                    </div>
                    <div v-if="scope.row.deleted==1">
                        <span>已删除</span>
                    </div>
                </template>
            </el-table-column> -->
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item :disabled="activeTableRow.deleted==0?false:true" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.deleted==0?false:true" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type==1?'新增':'修改'" :visible.sync="dialogFormVisible" :rules="rules" :append-to-body="true" width="40%">
      <el-form ref="send" :model="formdata" :rules="rules" label-position="left" label-width="130px">
        <el-row>

          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="商品编码" prop="goods_no">
              <el-input v-trim :disabled="type==1?false:true" v-model="formdata.goods_no" type="text" placeholder="商品编码"/>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="店铺" prop="shop_no">
              <el-select v-trim v-model="formdata.shop_no" clearable filterable style="width:100%" placeholder="选择店铺">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="仓库" prop="warehouse_no">
              <el-select v-trim v-model="formdata.warehouse_no" clearable filterable style="width:100%" placeholder="仓库">
                <el-option v-for="item in warehouse_list" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="店铺价格" prop="price">
              <el-input v-trim v-model="formdata.price" type="text" placeholder="店铺价格"/>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="价格类型" prop="price_type">
              <el-select v-trim v-model="formdata.price_type" clearable filterable style="width:100%" placeholder="价格类型">
                <el-option v-for="item in price_type" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="价格生效时间" prop="start_date_time">
              <el-date-picker v-trim v-model="formdata.start_date_time" type="datetime" placeholder="价格生效时间" value-format="yyyy-MM-dd HH:mm:ss"/>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="价格失效时间" prop="end_date_time">
              <el-date-picker v-trim v-model="formdata.end_date_time" type="datetime" placeholder="价格失效时间" value-format="yyyy-MM-dd HH:mm:ss"/>
            </el-form-item>
          </el-col>

        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">确定</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" title="上传">
      <el-form ref="send" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件">
          <UploadFile v-if="dialogUploadVisible" id="logo" :files="file_url" :accepted-files="'.xlsx,'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  ShopProductPriceList,
  SaveShopProductPriceInfo,
  ImportXlsFileForShopPriceSetup,
  ExportProductPriceList
} from '@/api/product'
import {
  GetShopByUser,
  GetBaseDataByCondition,
  GetWarehouseList
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import UploadFile from '@/components/UploadFile'
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'ProductPriceList',
  components: { Pagination, UploadFile, Contextmenu },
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
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      shopList: [],
      price_type: [],
      warehouse_list: [],
      dialogFormVisible: false,
      formdata: {},
      type: 1,
      dialogUploadVisible: false,
      file_url: '',
      exampleFile:
        process.env.BASE_Download_API +
        'Templates/productAgencyPromotionPrice_import.xlsx',
      activity_state: [
        { label: '未生效', value: 1 },
        { label: '活动中', value: 2 },
        { label: '已失效', value: 3 },
        { label: '已删除', value: 4 }
      ],
      value1: [],
      value2: []
    }
  },
  computed: {
    rules: function() {
      const rules = {
        goods_no: [
          {
            required: true,
            message: '请输入商品编码',
            trigger: 'blur'
          }
        ],
        price: [
          {
            required: true,
            message: '请输入店铺价格',
            trigger: 'blur'
          }
        ],
        price_type: [
          {
            required: true,
            message: '请选择价格类型',
            trigger: 'blur'
          }
        ],
        start_date_time: [
          {
            required: true,
            message: '请选择价格生效时间',
            trigger: 'blur'
          }
        ],
        end_date_time: [
          {
            required: true,
            message: '请选择价格失效时间',
            trigger: 'blur'
          }
        ]
      }
      return rules
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleOpen() {
      this.dialogUploadVisible = true
    },
    changeFile(i) {
      this.file_url = i
    },
    submitFile() {
      ImportXlsFileForShopPriceSetup({ filePath: this.file_url }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '导入成功'
            })
            this.dialogUploadVisible = false
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 获取列表
    getList() {
      this.listLoading = true
      var query = Object.assign({}, this.listQuery) // copy obj
      if (query.warehouse_no) {
        query.warehouse_no = query.warehouse_no.join(',')
      }
      if (this.value1 && this.value1.length > 0) {
        const s = this.value1[0]
        const t = this.value1[1]
        query.effect_start_date_time = s
        query.effect_end_date_time = t
      } else {
        query.effect_start_date_time = ''
        query.effect_end_date_time = ''
      }
      if (this.value2 && this.value2.length > 0) {
        const s = this.value2[0]
        const t = this.value2[1]
        query.invalid_start_date_time = s
        query.invalid_end_date_time = t
      } else {
        query.invalid_start_date_time = ''
        query.invalid_end_date_time = ''
      }
      ShopProductPriceList(query).then(response => {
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
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCondition({
        code_type: 'product_price_description'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.price_type = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouse_list = response.data.res_content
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
    handleEdit(item) {
      this.dialogFormVisible = true
      this.type = 2
      this.formdata = Object.assign({}, item) // copy obj
      console.log(this.formdata)
    },
    // 跳转
    linkTo() {
      this.dialogFormVisible = true
      this.type = 1
      this.formdata = Object.assign({}, {}) // copy obj
      if (this.shopList.length > 0) { this.$set(this.formdata, 'shop_no', this.shopList[0].shop_no) }
      if (this.warehouse_list.length > 0) {
        this.$set(
          this.formdata,
          'warehouse_no',
          this.warehouse_list[0].warehouse_no
        )
      }
      if (this.price_type.length > 0) { this.$set(this.formdata, 'price_type', this.price_type[0].value) }
    },
    parseTime(row, column) {
      if (column.property == 'start_date_time') {
        row.start_date_time = parseTime(row.start_date_time)
        return parseTime(row.start_date_time)
      }
      if (column.property == 'end_date_time') {
        row.end_date_time = parseTime(row.end_date_time)
        return parseTime(row.end_date_time)
      }
      if (column.property == 'last_update_time') { return parseTime(row.last_update_time) }
    },
    changeType(type) {
      var trueValue = ''
      this.price_type.forEach(element => {
        if (element.value == type) {
          trueValue = element.name
        }
      })
      return trueValue
    },
    submitApply(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          var formdata = Object.assign(this.formdata, {})
          SaveShopProductPriceInfo(formdata).then(response => {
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
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    handleDelete(item) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          item.deleted = 1
          SaveShopProductPriceInfo(item).then(response => {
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
            message: '已取消'
          })
        })
    },
    handleDownload() {
      ExportProductPriceList(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content.urlPath), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    tableRowClassName({ row, rowIndex }) {
      if (row.deleted == 1) {
        return 'delete-row'
      }
      return ''
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.el-table .delete-row {
  background-color: aquamarine;
  text-decoration: line-through;
}
/deep/.el-table .delete-row td {
  background-color: #9d9e9e !important;
  text-decoration: line-through;
  color: white;
}
</style>

